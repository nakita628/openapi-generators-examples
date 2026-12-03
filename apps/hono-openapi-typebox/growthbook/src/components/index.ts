import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ScheduleRuleSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description: 'Whether the rule should be enabled or disabled at the specified timestamp.',
    }),
    timestamp: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'ISO timestamp when the rule should activate.',
    }),
  },
  { ref: 'ScheduleRule', additionalProperties: false },
)

export type ScheduleRule = Static<typeof ScheduleRuleSchema>

export const FeatureForceRuleSchema = Type.Intersect(
  [
    Type.Object(
      {
        description: Type.String({ maxLength: 10000 }),
        condition: Type.Optional(Type.String()),
        id: Type.String(),
        enabled: Type.Boolean(),
        scheduleRules: Type.Optional(
          Type.Array(ScheduleRuleSchema, {
            description:
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            deprecated: true,
          }),
        ),
        scheduleType: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('schedule'), Type.Literal('ramp')], {
            description:
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          }),
        ),
        rampScheduleId: Type.Optional(
          Type.String({
            description:
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
          }),
        ),
        savedGroupTargeting: Type.Optional(
          Type.Array(
            Type.Object(
              {
                matchType: Type.Union([
                  Type.Literal('all'),
                  Type.Literal('any'),
                  Type.Literal('none'),
                ]),
                savedGroups: Type.Array(Type.String()),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        prerequisites: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({ description: 'Feature ID of the prerequisite' }),
                condition: Type.String(),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        allProjects: Type.Optional(
          Type.Boolean({
            description:
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
          }),
        ),
        projects: Type.Optional(
          Type.Array(Type.String(), {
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
    Type.Object(
      {
        type: Type.Literal('force'),
        value: Type.String(),
        sparse: Type.Optional(
          Type.Boolean({
            description:
              "JSON features only. When true, `value` is a partial object merged onto the feature's default value instead of replacing it.",
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'FeatureForceRule' },
)

export type FeatureForceRule = Static<typeof FeatureForceRuleSchema>

export const FeatureRolloutRuleSchema = Type.Intersect(
  [
    Type.Object(
      {
        description: Type.String({ maxLength: 10000 }),
        condition: Type.Optional(Type.String()),
        id: Type.String(),
        enabled: Type.Boolean(),
        scheduleRules: Type.Optional(
          Type.Array(ScheduleRuleSchema, {
            description:
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            deprecated: true,
          }),
        ),
        scheduleType: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('schedule'), Type.Literal('ramp')], {
            description:
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          }),
        ),
        rampScheduleId: Type.Optional(
          Type.String({
            description:
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
          }),
        ),
        savedGroupTargeting: Type.Optional(
          Type.Array(
            Type.Object(
              {
                matchType: Type.Union([
                  Type.Literal('all'),
                  Type.Literal('any'),
                  Type.Literal('none'),
                ]),
                savedGroups: Type.Array(Type.String()),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        prerequisites: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({ description: 'Feature ID of the prerequisite' }),
                condition: Type.String(),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        allProjects: Type.Optional(
          Type.Boolean({
            description:
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
          }),
        ),
        projects: Type.Optional(
          Type.Array(Type.String(), {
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
    Type.Object(
      {
        type: Type.Literal('rollout'),
        value: Type.String(),
        sparse: Type.Optional(
          Type.Boolean({
            description:
              "JSON features only. When true, `value` is a partial object merged onto the feature's default value instead of replacing it.",
          }),
        ),
        coverage: Type.Number({ minimum: 0, maximum: 1 }),
        hashAttribute: Type.String(),
        fallbackAttribute: Type.Optional(
          Type.String({
            description:
              'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
          }),
        ),
        seed: Type.Optional(
          Type.String({
            description: 'Optional seed for the hash function; defaults to the rule id',
          }),
        ),
        hashVersion: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(2)], {
            description:
              'Hash algorithm version for bucketing. Defaults to 2 (preferred) when not specified.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'FeatureRolloutRule' },
)

export type FeatureRolloutRule = Static<typeof FeatureRolloutRuleSchema>

export const FeatureExperimentRuleSchema = Type.Intersect(
  [
    Type.Object(
      {
        description: Type.String({ maxLength: 10000 }),
        condition: Type.Optional(Type.String()),
        id: Type.String(),
        enabled: Type.Boolean(),
        scheduleRules: Type.Optional(
          Type.Array(ScheduleRuleSchema, {
            description:
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            deprecated: true,
          }),
        ),
        scheduleType: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('schedule'), Type.Literal('ramp')], {
            description:
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          }),
        ),
        rampScheduleId: Type.Optional(
          Type.String({
            description:
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
          }),
        ),
        savedGroupTargeting: Type.Optional(
          Type.Array(
            Type.Object(
              {
                matchType: Type.Union([
                  Type.Literal('all'),
                  Type.Literal('any'),
                  Type.Literal('none'),
                ]),
                savedGroups: Type.Array(Type.String()),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        prerequisites: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({ description: 'Feature ID of the prerequisite' }),
                condition: Type.String(),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        allProjects: Type.Optional(
          Type.Boolean({
            description:
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
          }),
        ),
        projects: Type.Optional(
          Type.Array(Type.String(), {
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
    Type.Object(
      {
        type: Type.Literal('experiment'),
        trackingKey: Type.Optional(Type.String()),
        hashAttribute: Type.Optional(Type.String()),
        fallbackAttribute: Type.Optional(Type.String()),
        disableStickyBucketing: Type.Optional(Type.Boolean()),
        bucketVersion: Type.Optional(Type.Number()),
        minBucketVersion: Type.Optional(Type.Number()),
        namespace: Type.Optional(
          Type.Object(
            {
              enabled: Type.Boolean(),
              name: Type.String(),
              range: Type.Array(Type.Number(), { minItems: 2, maxItems: 2 }),
            },
            { additionalProperties: false },
          ),
        ),
        coverage: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
        value: Type.Optional(
          Type.Array(
            Type.Object(
              { value: Type.String(), weight: Type.Number(), name: Type.Optional(Type.String()) },
              { additionalProperties: false },
            ),
            { description: 'Variation values with weights' },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'FeatureExperimentRule' },
)

export type FeatureExperimentRule = Static<typeof FeatureExperimentRuleSchema>

export const FeatureExperimentRefRuleSchema = Type.Intersect(
  [
    Type.Object(
      {
        description: Type.String({ maxLength: 10000 }),
        condition: Type.Optional(Type.String()),
        id: Type.String(),
        enabled: Type.Boolean(),
        scheduleRules: Type.Optional(
          Type.Array(ScheduleRuleSchema, {
            description:
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            deprecated: true,
          }),
        ),
        scheduleType: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('schedule'), Type.Literal('ramp')], {
            description:
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          }),
        ),
        rampScheduleId: Type.Optional(
          Type.String({
            description:
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
          }),
        ),
        savedGroupTargeting: Type.Optional(
          Type.Array(
            Type.Object(
              {
                matchType: Type.Union([
                  Type.Literal('all'),
                  Type.Literal('any'),
                  Type.Literal('none'),
                ]),
                savedGroups: Type.Array(Type.String()),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        prerequisites: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({ description: 'Feature ID of the prerequisite' }),
                condition: Type.String(),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        allProjects: Type.Optional(
          Type.Boolean({
            description:
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
          }),
        ),
        projects: Type.Optional(
          Type.Array(Type.String(), {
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
    Type.Object(
      {
        type: Type.Literal('experiment-ref'),
        variations: Type.Array(
          Type.Object(
            { value: Type.String(), variationId: Type.String() },
            { additionalProperties: false },
          ),
        ),
        experimentId: Type.String(),
        sparse: Type.Optional(
          Type.Boolean({
            description:
              "JSON features only. When true, each variation `value` is a partial object merged onto the feature's default value instead of replacing it.",
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'FeatureExperimentRefRule' },
)

export type FeatureExperimentRefRule = Static<typeof FeatureExperimentRefRuleSchema>

export const FeatureContextualBanditRefRuleSchema = Type.Intersect(
  [
    Type.Object(
      {
        description: Type.String({ maxLength: 10000 }),
        condition: Type.Optional(Type.String()),
        id: Type.String(),
        enabled: Type.Boolean(),
        scheduleRules: Type.Optional(
          Type.Array(ScheduleRuleSchema, {
            description:
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            deprecated: true,
          }),
        ),
        scheduleType: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('schedule'), Type.Literal('ramp')], {
            description:
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          }),
        ),
        rampScheduleId: Type.Optional(
          Type.String({
            description:
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
          }),
        ),
        savedGroupTargeting: Type.Optional(
          Type.Array(
            Type.Object(
              {
                matchType: Type.Union([
                  Type.Literal('all'),
                  Type.Literal('any'),
                  Type.Literal('none'),
                ]),
                savedGroups: Type.Array(Type.String()),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        prerequisites: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({ description: 'Feature ID of the prerequisite' }),
                condition: Type.String(),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        allProjects: Type.Optional(
          Type.Boolean({
            description:
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
          }),
        ),
        projects: Type.Optional(
          Type.Array(Type.String(), {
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
    Type.Object(
      {
        type: Type.Literal('contextual-bandit-ref'),
        variations: Type.Array(
          Type.Object(
            { value: Type.String(), variationId: Type.String() },
            { additionalProperties: false },
          ),
        ),
        contextualBanditId: Type.String(),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'FeatureContextualBanditRefRule' },
)

export type FeatureContextualBanditRefRule = Static<typeof FeatureContextualBanditRefRuleSchema>

export const FeatureSafeRolloutRuleSchema = Type.Intersect(
  [
    Type.Object(
      {
        description: Type.String({ maxLength: 10000 }),
        condition: Type.Optional(Type.String()),
        id: Type.String(),
        enabled: Type.Boolean(),
        scheduleRules: Type.Optional(
          Type.Array(ScheduleRuleSchema, {
            description:
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            deprecated: true,
          }),
        ),
        scheduleType: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('schedule'), Type.Literal('ramp')], {
            description:
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          }),
        ),
        rampScheduleId: Type.Optional(
          Type.String({
            description:
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
          }),
        ),
        savedGroupTargeting: Type.Optional(
          Type.Array(
            Type.Object(
              {
                matchType: Type.Union([
                  Type.Literal('all'),
                  Type.Literal('any'),
                  Type.Literal('none'),
                ]),
                savedGroups: Type.Array(Type.String()),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        prerequisites: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({ description: 'Feature ID of the prerequisite' }),
                condition: Type.String(),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        allProjects: Type.Optional(
          Type.Boolean({
            description:
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
          }),
        ),
        projects: Type.Optional(
          Type.Array(Type.String(), {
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
    Type.Object(
      {
        type: Type.Literal('safe-rollout'),
        controlValue: Type.String(),
        variationValue: Type.String(),
        seed: Type.Optional(Type.String()),
        hashAttribute: Type.Optional(Type.String()),
        trackingKey: Type.Optional(Type.String()),
        safeRolloutId: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([
            Type.Literal('running'),
            Type.Literal('released'),
            Type.Literal('rolled-back'),
            Type.Literal('stopped'),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'FeatureSafeRolloutRule' },
)

export type FeatureSafeRolloutRule = Static<typeof FeatureSafeRolloutRuleSchema>

export const FeatureRuleV1Schema = Type.Union(
  [
    FeatureForceRuleSchema,
    FeatureRolloutRuleSchema,
    FeatureExperimentRuleSchema,
    FeatureExperimentRefRuleSchema,
    FeatureContextualBanditRefRuleSchema,
    FeatureSafeRolloutRuleSchema,
  ],
  { ref: 'FeatureRuleV1' },
)

export type FeatureRuleV1 = Static<typeof FeatureRuleV1Schema>

export const FeatureEnvironmentV1Schema = Type.Object(
  {
    enabled: Type.Boolean(),
    defaultValue: Type.String(),
    rules: Type.Array(FeatureRuleV1Schema),
    definition: Type.Optional(
      Type.String({
        description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
      }),
    ),
    draft: Type.Optional(
      Type.Object(
        {
          enabled: Type.Boolean(),
          defaultValue: Type.String(),
          rules: Type.Array(FeatureRuleV1Schema),
          definition: Type.Optional(
            Type.String({
              description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'FeatureEnvironmentV1', additionalProperties: false },
)

export type FeatureEnvironmentV1 = Static<typeof FeatureEnvironmentV1Schema>

export const FeatureV1Schema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    archived: Type.Boolean(),
    description: Type.String({ maxLength: 10000 }),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    project: Type.String(),
    targetingAllProjects: Type.Optional(Type.Boolean()),
    targetingProjects: Type.Optional(Type.Array(Type.String())),
    valueType: Type.Union([
      Type.Literal('boolean'),
      Type.Literal('string'),
      Type.Literal('number'),
      Type.Literal('json'),
    ]),
    defaultValue: Type.String(),
    baseConfig: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Key of the config backing this flag ("Config mode"), or null. The config supplies the base JSON and schema. The internal `@config:` directive is scrubbed from values; `@const:` references are preserved. (v2 additionally exposes per-rule config fields.)',
        }),
        Type.Null(),
      ]),
    ),
    defaultValueConfig: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Config within `baseConfig`'s family that the default value resolves to (a descendant), or null when the default uses `baseConfig` directly.",
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Array(Type.String()),
    environments: Type.Record(Type.String(), FeatureEnvironmentV1Schema, {
      propertyNames: Type.String(),
    }),
    prerequisites: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Feature IDs. Each feature must evaluate to `true`',
      }),
    ),
    revision: Type.Object(
      {
        id: Type.Optional(
          Type.String({ description: "Stable id of the feature's live revision." }),
        ),
        version: Type.Integer(),
        comment: Type.String(),
        date: Type.String({ format: 'date-time' }),
        createdBy: Type.String(),
        publishedBy: Type.String(),
      },
      { additionalProperties: false },
    ),
    customFields: Type.Optional(
      Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
    ),
    holdout: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.String({ description: 'Holdout ID' }),
            value: Type.String({
              description: 'The feature value assigned to users in the holdout treatment group',
            }),
          },
          { additionalProperties: false },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FeatureV1', additionalProperties: false },
)

export type FeatureV1 = Static<typeof FeatureV1Schema>

export const PaginationFieldsSchema = Type.Object(
  {
    limit: Type.Integer(),
    offset: Type.Integer(),
    count: Type.Integer(),
    total: Type.Integer(),
    hasMore: Type.Boolean(),
    nextOffset: Type.Union([Type.Integer(), Type.Null()]),
  },
  { ref: 'PaginationFields', additionalProperties: false },
)

export type PaginationFields = Static<typeof PaginationFieldsSchema>

export const FeatureRevisionV1Schema = Type.Object(
  {
    id: Type.String({
      description:
        'Stable revision id. Newer revisions carry opaque ids; older ones a derived `frev_<version>_<featureId>` form. Both work wherever revision ids are accepted.',
    }),
    featureId: Type.String({ description: 'The feature this revision belongs to' }),
    baseVersion: Type.Integer(),
    version: Type.Integer(),
    comment: Type.String(),
    date: Type.String({ format: 'date-time' }),
    status: Type.String(),
    createdBy: Type.Optional(Type.String()),
    publishedBy: Type.Optional(Type.String()),
    defaultValue: Type.Optional(
      Type.String({ description: 'The default value at the time this revision was created' }),
    ),
    rules: Type.Record(Type.String(), Type.Array(FeatureRuleV1Schema), {
      propertyNames: Type.String(),
    }),
    definitions: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
        }),
        { propertyNames: Type.String() },
      ),
    ),
    environmentsEnabled: Type.Optional(
      Type.Record(Type.String(), Type.Boolean(), {
        propertyNames: Type.String(),
        description:
          'Per-environment enabled state captured in this revision (only present when kill-switch gating is enabled)',
      }),
    ),
    envPrerequisites: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(
          Type.Object(
            { id: Type.String({ description: 'Feature ID' }), condition: Type.String() },
            { additionalProperties: false },
          ),
        ),
        {
          propertyNames: Type.String(),
          description:
            'Per-environment prerequisites captured in this revision (only present when prerequisite gating is enabled)',
        },
      ),
    ),
    prerequisites: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String({ description: 'Feature ID' }), condition: Type.String() },
          { additionalProperties: false },
        ),
        {
          description:
            'Feature-level prerequisites captured in this revision (only present when prerequisite gating is enabled)',
        },
      ),
    ),
    metadata: Type.Optional(
      Type.Object(
        {
          description: Type.Optional(Type.String({ maxLength: 10000 })),
          owner: Type.Optional(
            Type.String({
              description:
                'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
            }),
          ),
          project: Type.Optional(Type.String()),
          tags: Type.Optional(Type.Array(Type.String())),
          neverStale: Type.Optional(Type.Boolean()),
          valueType: Type.Optional(Type.String()),
          jsonSchema: Type.Optional(
            Type.Object(
              {
                schemaType: Type.Optional(
                  Type.Union([Type.Literal('schema'), Type.Literal('simple')]),
                ),
                schema: Type.Optional(Type.String()),
                simple: Type.Optional(
                  Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                ),
                date: Type.Optional(Type.String({ format: 'date-time' })),
                enabled: Type.Optional(Type.Boolean()),
              },
              { additionalProperties: false },
            ),
          ),
          customFields: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
          baseConfig: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        },
        {
          additionalProperties: false,
          description:
            'Metadata fields captured in this revision (only present when metadata gating is enabled)',
        },
      ),
    ),
    rampActions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object(
            {
              mode: Type.Literal('create'),
              name: Type.Optional(Type.String()),
              environment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              templateId: Type.Optional(Type.String()),
              startActions: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      targetType: Type.Optional(Type.Literal('feature-rule')),
                      targetId: Type.Optional(Type.String()),
                      patch: Type.Object(
                        {
                          ruleId: Type.Optional(Type.String()),
                          coverage: Type.Optional(
                            Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          savedGroups: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  {
                                    match: Type.Union([
                                      Type.Literal('all'),
                                      Type.Literal('none'),
                                      Type.Literal('any'),
                                    ]),
                                    ids: Type.Array(Type.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          prerequisites: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  { id: Type.String(), condition: Type.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          allEnvironments: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                          environments: Type.Optional(
                            Type.Union([Type.Array(Type.String()), Type.Null()]),
                          ),
                          force: Type.Optional(
                            Type.Any({
                              description:
                                'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                            }),
                          ),
                          enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                          hashAttribute: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          seed: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Hash seed for a promoted force rule. Defaults to the rule id.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          hashVersion: Type.Optional(
                            Type.Union(
                              [Type.Union([Type.Literal(1), Type.Literal(2)]), Type.Null()],
                              {
                                description:
                                  'Hash algorithm version for a promoted force rule. Defaults to 2.',
                              },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              steps: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      interval: Type.Union([Type.Number({ exclusiveMinimum: 0 }), Type.Null()]),
                      actions: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              targetType: Type.Optional(Type.Literal('feature-rule')),
                              targetId: Type.Optional(Type.String()),
                              patch: Type.Object(
                                {
                                  ruleId: Type.Optional(Type.String()),
                                  coverage: Type.Optional(
                                    Type.Union(
                                      [Type.Number({ minimum: 0, maximum: 1 }), Type.Null()],
                                      {
                                        description:
                                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                      },
                                    ),
                                  ),
                                  condition: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  savedGroups: Type.Optional(
                                    Type.Union([
                                      Type.Array(
                                        Type.Object(
                                          {
                                            match: Type.Union([
                                              Type.Literal('all'),
                                              Type.Literal('none'),
                                              Type.Literal('any'),
                                            ]),
                                            ids: Type.Array(Type.String()),
                                          },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                  prerequisites: Type.Optional(
                                    Type.Union([
                                      Type.Array(
                                        Type.Object(
                                          { id: Type.String(), condition: Type.String() },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                  allEnvironments: Type.Optional(
                                    Type.Union([Type.Boolean(), Type.Null()]),
                                  ),
                                  environments: Type.Optional(
                                    Type.Union([Type.Array(Type.String()), Type.Null()]),
                                  ),
                                  force: Type.Optional(
                                    Type.Any({
                                      description:
                                        'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                    }),
                                  ),
                                  enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                                },
                                { additionalProperties: false },
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      approvalNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      monitored: Type.Optional(Type.Boolean()),
                      holdConditions: Type.Optional(
                        Type.Object(
                          {
                            minSampleSize: Type.Optional(Type.Integer({ exclusiveMinimum: 0 })),
                            requiresApproval: Type.Optional(Type.Boolean()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              endActions: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      targetType: Type.Optional(Type.Literal('feature-rule')),
                      targetId: Type.Optional(Type.String()),
                      patch: Type.Object(
                        {
                          ruleId: Type.Optional(Type.String()),
                          coverage: Type.Optional(
                            Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          savedGroups: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  {
                                    match: Type.Union([
                                      Type.Literal('all'),
                                      Type.Literal('none'),
                                      Type.Literal('any'),
                                    ]),
                                    ids: Type.Array(Type.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          prerequisites: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  { id: Type.String(), condition: Type.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          allEnvironments: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                          environments: Type.Optional(
                            Type.Union([Type.Array(Type.String()), Type.Null()]),
                          ),
                          force: Type.Optional(
                            Type.Any({
                              description:
                                'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                            }),
                          ),
                          enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              startDate: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                }),
              ),
              cutoffDate: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                }),
              ),
              ruleId: Type.String(),
              monitoringConfig: Type.Optional(
                Type.Object(
                  {
                    datasourceId: Type.String(),
                    guardrailMetricIds: Type.Array(Type.String(), { minItems: 1 }),
                    signalMetricIds: Type.Optional(Type.Array(Type.String())),
                    updateScheduleMinutes: Type.Optional(
                      Type.Union([Type.Number({ minimum: 10 }), Type.Null()]),
                    ),
                    monitoringMode: Type.Optional(
                      Type.Union([Type.Literal('auto'), Type.Literal('manual')]),
                    ),
                    autoUpdate: Type.Optional(Type.Boolean()),
                    srmAction: Type.Optional(
                      Type.Union([
                        Type.Literal('rollback'),
                        Type.Literal('hold'),
                        Type.Literal('warn'),
                      ]),
                    ),
                    noTrafficAction: Type.Optional(
                      Type.Union([
                        Type.Literal('rollback'),
                        Type.Literal('hold'),
                        Type.Literal('warn'),
                      ]),
                    ),
                    noTrafficGracePeriodHours: Type.Optional(
                      Type.Union([Type.Number({ exclusiveMinimum: 0 }), Type.Null()], {
                        description:
                          'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                      }),
                    ),
                    multipleExposureAction: Type.Optional(
                      Type.Union([
                        Type.Literal('rollback'),
                        Type.Literal('hold'),
                        Type.Literal('warn'),
                      ]),
                    ),
                    exposureQuery: Type.Object(
                      {
                        id: Type.String({
                          description: "The ID of one of the data source's assignment queries.",
                        }),
                        identifierType: Type.Union([
                          Type.String({
                            description:
                              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                          }),
                          Type.Null(),
                        ]),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'The assignment query, grouping its ID with the identifier type analyzed on.',
                      },
                    ),
                    exposureQueryId: Type.String({
                      description: 'Deprecated: use `exposureQuery`.',
                      deprecated: true,
                    }),
                  },
                  { additionalProperties: false },
                ),
              ),
              lockdownConfig: Type.Optional(
                Type.Object(
                  { mode: Type.Union([Type.Literal('none'), Type.Literal('locked')]) },
                  { additionalProperties: false },
                ),
              ),
              requiresStartApproval: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.Optional(Type.String()),
              environment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              templateId: Type.Optional(Type.String()),
              startActions: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      targetType: Type.Optional(Type.Literal('feature-rule')),
                      targetId: Type.Optional(Type.String()),
                      patch: Type.Object(
                        {
                          ruleId: Type.Optional(Type.String()),
                          coverage: Type.Optional(
                            Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          savedGroups: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  {
                                    match: Type.Union([
                                      Type.Literal('all'),
                                      Type.Literal('none'),
                                      Type.Literal('any'),
                                    ]),
                                    ids: Type.Array(Type.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          prerequisites: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  { id: Type.String(), condition: Type.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          allEnvironments: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                          environments: Type.Optional(
                            Type.Union([Type.Array(Type.String()), Type.Null()]),
                          ),
                          force: Type.Optional(
                            Type.Any({
                              description:
                                'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                            }),
                          ),
                          enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                          hashAttribute: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          seed: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Hash seed for a promoted force rule. Defaults to the rule id.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          hashVersion: Type.Optional(
                            Type.Union(
                              [Type.Union([Type.Literal(1), Type.Literal(2)]), Type.Null()],
                              {
                                description:
                                  'Hash algorithm version for a promoted force rule. Defaults to 2.',
                              },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              steps: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      interval: Type.Union([Type.Number({ exclusiveMinimum: 0 }), Type.Null()]),
                      actions: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              targetType: Type.Optional(Type.Literal('feature-rule')),
                              targetId: Type.Optional(Type.String()),
                              patch: Type.Object(
                                {
                                  ruleId: Type.Optional(Type.String()),
                                  coverage: Type.Optional(
                                    Type.Union(
                                      [Type.Number({ minimum: 0, maximum: 1 }), Type.Null()],
                                      {
                                        description:
                                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                      },
                                    ),
                                  ),
                                  condition: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  savedGroups: Type.Optional(
                                    Type.Union([
                                      Type.Array(
                                        Type.Object(
                                          {
                                            match: Type.Union([
                                              Type.Literal('all'),
                                              Type.Literal('none'),
                                              Type.Literal('any'),
                                            ]),
                                            ids: Type.Array(Type.String()),
                                          },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                  prerequisites: Type.Optional(
                                    Type.Union([
                                      Type.Array(
                                        Type.Object(
                                          { id: Type.String(), condition: Type.String() },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                  allEnvironments: Type.Optional(
                                    Type.Union([Type.Boolean(), Type.Null()]),
                                  ),
                                  environments: Type.Optional(
                                    Type.Union([Type.Array(Type.String()), Type.Null()]),
                                  ),
                                  force: Type.Optional(
                                    Type.Any({
                                      description:
                                        'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                    }),
                                  ),
                                  enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                                },
                                { additionalProperties: false },
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      approvalNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      monitored: Type.Optional(Type.Boolean()),
                      holdConditions: Type.Optional(
                        Type.Object(
                          {
                            minSampleSize: Type.Optional(Type.Integer({ exclusiveMinimum: 0 })),
                            requiresApproval: Type.Optional(Type.Boolean()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              endActions: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      targetType: Type.Optional(Type.Literal('feature-rule')),
                      targetId: Type.Optional(Type.String()),
                      patch: Type.Object(
                        {
                          ruleId: Type.Optional(Type.String()),
                          coverage: Type.Optional(
                            Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          savedGroups: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  {
                                    match: Type.Union([
                                      Type.Literal('all'),
                                      Type.Literal('none'),
                                      Type.Literal('any'),
                                    ]),
                                    ids: Type.Array(Type.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          prerequisites: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  { id: Type.String(), condition: Type.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          allEnvironments: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                          environments: Type.Optional(
                            Type.Union([Type.Array(Type.String()), Type.Null()]),
                          ),
                          force: Type.Optional(
                            Type.Any({
                              description:
                                'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                            }),
                          ),
                          enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              startDate: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                }),
              ),
              cutoffDate: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                }),
              ),
              ruleId: Type.String(),
              monitoringConfig: Type.Optional(
                Type.Object(
                  {
                    datasourceId: Type.String(),
                    guardrailMetricIds: Type.Array(Type.String(), { minItems: 1 }),
                    signalMetricIds: Type.Optional(Type.Array(Type.String())),
                    updateScheduleMinutes: Type.Optional(
                      Type.Union([Type.Number({ minimum: 10 }), Type.Null()]),
                    ),
                    monitoringMode: Type.Optional(
                      Type.Union([Type.Literal('auto'), Type.Literal('manual')]),
                    ),
                    autoUpdate: Type.Optional(Type.Boolean()),
                    srmAction: Type.Optional(
                      Type.Union([
                        Type.Literal('rollback'),
                        Type.Literal('hold'),
                        Type.Literal('warn'),
                      ]),
                    ),
                    noTrafficAction: Type.Optional(
                      Type.Union([
                        Type.Literal('rollback'),
                        Type.Literal('hold'),
                        Type.Literal('warn'),
                      ]),
                    ),
                    noTrafficGracePeriodHours: Type.Optional(
                      Type.Union([Type.Number({ exclusiveMinimum: 0 }), Type.Null()], {
                        description:
                          'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                      }),
                    ),
                    multipleExposureAction: Type.Optional(
                      Type.Union([
                        Type.Literal('rollback'),
                        Type.Literal('hold'),
                        Type.Literal('warn'),
                      ]),
                    ),
                    exposureQuery: Type.Object(
                      {
                        id: Type.String({
                          description: "The ID of one of the data source's assignment queries.",
                        }),
                        identifierType: Type.Union([
                          Type.String({
                            description:
                              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                          }),
                          Type.Null(),
                        ]),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'The assignment query, grouping its ID with the identifier type analyzed on.',
                      },
                    ),
                    exposureQueryId: Type.String({
                      description: 'Deprecated: use `exposureQuery`.',
                      deprecated: true,
                    }),
                  },
                  { additionalProperties: false },
                ),
              ),
              lockdownConfig: Type.Optional(
                Type.Object(
                  { mode: Type.Union([Type.Literal('none'), Type.Literal('locked')]) },
                  { additionalProperties: false },
                ),
              ),
              requiresStartApproval: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
              mode: Type.Literal('update'),
              rampScheduleId: Type.String(),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              mode: Type.Literal('detach'),
              rampScheduleId: Type.String(),
              ruleId: Type.String(),
              deleteScheduleWhenEmpty: Type.Optional(Type.Boolean()),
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
  { ref: 'FeatureRevisionV1', additionalProperties: false },
)

export type FeatureRevisionV1 = Static<typeof FeatureRevisionV1Schema>

export const FeatureWithRevisionsV1Schema = Type.Intersect(
  [
    FeatureV1Schema,
    Type.Object(
      { revisions: Type.Optional(Type.Array(FeatureRevisionV1Schema)) },
      { additionalProperties: false },
    ),
  ],
  { ref: 'FeatureWithRevisionsV1' },
)

export type FeatureWithRevisionsV1 = Static<typeof FeatureWithRevisionsV1Schema>

export const FeatureBaseRuleSchema = Type.Object(
  {
    description: Type.String({ maxLength: 10000 }),
    condition: Type.Optional(Type.String()),
    id: Type.String(),
    enabled: Type.Boolean(),
    scheduleRules: Type.Optional(
      Type.Array(ScheduleRuleSchema, {
        description:
          'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
        deprecated: true,
      }),
    ),
    scheduleType: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('schedule'), Type.Literal('ramp')], {
        description:
          'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
      }),
    ),
    rampScheduleId: Type.Optional(
      Type.String({
        description:
          'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
      }),
    ),
    savedGroupTargeting: Type.Optional(
      Type.Array(
        Type.Object(
          {
            matchType: Type.Union([Type.Literal('all'), Type.Literal('any'), Type.Literal('none')]),
            savedGroups: Type.Array(Type.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    prerequisites: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.String({ description: 'Feature ID of the prerequisite' }),
            condition: Type.String(),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    allProjects: Type.Optional(
      Type.Boolean({
        description:
          'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
      }),
    ),
    projects: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
      }),
    ),
  },
  { ref: 'FeatureBaseRule', additionalProperties: false },
)

export type FeatureBaseRule = Static<typeof FeatureBaseRuleSchema>

export const FeatureRuleV2Schema = Type.Intersect(
  [
    Type.Union([
      Type.Intersect([
        FeatureForceRuleSchema,
        Type.Object(
          {
            config: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ]),
      Type.Intersect([
        FeatureRolloutRuleSchema,
        Type.Object(
          {
            config: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ]),
      FeatureExperimentRuleSchema,
      Type.Intersect([
        FeatureBaseRuleSchema,
        Type.Object(
          {
            type: Type.Literal('experiment-ref'),
            variations: Type.Array(
              Type.Object(
                {
                  value: Type.String(),
                  variationId: Type.String(),
                  config: Type.Optional(
                    Type.Union([
                      Type.String({
                        description:
                          'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            experimentId: Type.String(),
            sparse: Type.Optional(
              Type.Boolean({
                description:
                  "JSON features only. When true, each variation `value` is a partial object merged onto the feature's default value instead of replacing it.",
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ]),
      Type.Intersect([
        FeatureBaseRuleSchema,
        Type.Object(
          {
            type: Type.Literal('contextual-bandit-ref'),
            variations: Type.Array(
              Type.Object(
                {
                  value: Type.String(),
                  variationId: Type.String(),
                  config: Type.Optional(
                    Type.Union([
                      Type.String({
                        description:
                          'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            contextualBanditId: Type.String(),
          },
          { additionalProperties: false },
        ),
      ]),
      FeatureSafeRolloutRuleSchema,
    ]),
    Type.Object(
      {
        allEnvironments: Type.Boolean({
          description:
            'When true the rule applies to all environments. When false only the environments listed in `environments` receive the rule.',
        }),
        environments: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The environment IDs this rule is active in. Populated when `allEnvironments` is false.',
          }),
        ),
        pendingRamp: Type.Optional(
          Type.Union([Type.Literal('create'), Type.Literal('detach')], {
            description:
              'Present on draft revisions only. "create" means a ramp schedule will be created for this rule on publish. "detach" means an existing live ramp schedule will be removed on publish. Use PUT/DELETE .../rules/{ruleId}/ramp-schedule to modify.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'FeatureRuleV2' },
)

export type FeatureRuleV2 = Static<typeof FeatureRuleV2Schema>

export const FeatureEnvironmentV2Schema = Type.Object(
  {
    enabled: Type.Boolean(),
    defaultValue: Type.String(),
    definition: Type.Optional(
      Type.String({
        description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
      }),
    ),
  },
  { ref: 'FeatureEnvironmentV2', additionalProperties: false },
)

export type FeatureEnvironmentV2 = Static<typeof FeatureEnvironmentV2Schema>

export const EventUserSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('dashboard'), Type.Literal('api_key'), Type.Literal('system')], {
      description:
        '`dashboard` (signed-in member), `api_key` (API key or personal access token) or `system`',
    }),
    id: Type.Optional(
      Type.String({ description: "The member's user ID. Absent for an organization API key" }),
    ),
    apiKey: Type.Optional(
      Type.String({ description: "The API key's ID, when the action came through one" }),
    ),
    name: Type.Optional(
      Type.String({ description: "The member's name, or the organization API key's name" }),
    ),
    email: Type.Optional(
      Type.String({ description: "The member's email. Absent for an organization API key" }),
    ),
    requestedBy: Type.Optional(
      Type.Object(
        { id: Type.String(), name: Type.String(), email: Type.String() },
        {
          additionalProperties: false,
          description: 'The member named with `X-GrowthBook-Requested-By`',
        },
      ),
    ),
    assumedRole: Type.Optional(
      Type.Boolean({ description: "Whether the key assumed the named member's role" }),
    ),
  },
  { ref: 'EventUser', additionalProperties: false, description: 'Who performed an action' },
)

export type EventUser = Static<typeof EventUserSchema>

export const FeatureRevisionSummarySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: "Stable id of the feature's live revision." })),
    version: Type.Integer(),
    comment: Type.String(),
    date: Type.String({ format: 'date-time' }),
    createdBy: Type.Optional(EventUserSchema),
    publishedBy: Type.Optional(EventUserSchema),
  },
  { ref: 'FeatureRevisionSummary', additionalProperties: false },
)

export type FeatureRevisionSummary = Static<typeof FeatureRevisionSummarySchema>

export const FeatureV2Schema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    archived: Type.Boolean(),
    description: Type.String({ maxLength: 10000 }),
    owner: Type.String({
      description:
        'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
    }),
    project: Type.String(),
    targetingAllProjects: Type.Optional(Type.Boolean()),
    targetingProjects: Type.Optional(Type.Array(Type.String())),
    valueType: Type.Union([
      Type.Literal('boolean'),
      Type.Literal('string'),
      Type.Literal('number'),
      Type.Literal('json'),
    ]),
    defaultValue: Type.String(),
    baseConfig: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Key of the config backing this flag ("Config mode"). Requires `valueType: "json"` and a live config. The config supplies the base JSON and schema; `defaultValue` and rule values are override patches on top. null or omitted for a plain flag.',
        }),
        Type.Null(),
      ]),
    ),
    defaultValueConfig: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Array(Type.String()),
    rules: Type.Array(FeatureRuleV2Schema, {
      description:
        'Unified rules array. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
    }),
    environments: Type.Record(Type.String(), FeatureEnvironmentV2Schema, {
      propertyNames: Type.String(),
      description:
        'Per-environment enabled state and SDK payload. Rules are on the top-level `rules` field.',
    }),
    prerequisites: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Feature IDs. Each feature must evaluate to `true`',
      }),
    ),
    revision: FeatureRevisionSummarySchema,
    customFields: Type.Optional(
      Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
    ),
    holdout: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.String({ description: 'Holdout ID' }),
            value: Type.String({
              description: 'The feature value assigned to users in the holdout treatment group',
            }),
          },
          { additionalProperties: false },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FeatureV2', additionalProperties: false },
)

export type FeatureV2 = Static<typeof FeatureV2Schema>

export const FeatureRevisionV2Schema = Type.Object(
  {
    id: Type.String({
      description:
        'Stable revision id. Newer revisions carry opaque ids; older ones a derived `frev_<version>_<featureId>` form. Both work wherever revision ids are accepted.',
    }),
    featureId: Type.String({ description: 'The feature this revision belongs to' }),
    baseVersion: Type.Integer(),
    version: Type.Integer(),
    comment: Type.String(),
    date: Type.String({ format: 'date-time' }),
    status: Type.String(),
    createdBy: Type.Optional(EventUserSchema),
    publishedBy: Type.Optional(EventUserSchema),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value at the time this revision was created. When the feature is in Config mode, this is the JSON override patch merged on top of the config (its own keys win); otherwise it is the full value.',
      }),
    ),
    defaultValueConfig: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
        }),
        Type.Null(),
      ]),
    ),
    rules: Type.Array(FeatureRuleV2Schema, {
      description:
        'Unified rules array. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
    }),
    definitions: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
        }),
        { propertyNames: Type.String() },
      ),
    ),
    environmentsEnabled: Type.Optional(
      Type.Record(Type.String(), Type.Boolean(), {
        propertyNames: Type.String(),
        description:
          'Per-environment enabled state captured in this revision (only present when kill-switch gating is enabled)',
      }),
    ),
    envPrerequisites: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(
          Type.Object(
            { id: Type.String({ description: 'Feature ID of the prerequisite boolean flag' }) },
            { additionalProperties: false },
          ),
        ),
        {
          propertyNames: Type.String(),
          description:
            'Per-environment prerequisites captured in this revision (only present when prerequisite gating is enabled)',
        },
      ),
    ),
    prerequisites: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String({ description: 'Feature ID of the prerequisite boolean flag' }) },
          { additionalProperties: false },
        ),
        {
          description:
            'Feature-level prerequisites captured in this revision. Each entry is a boolean flag ID that must evaluate to true for this flag to be active for a given user.',
        },
      ),
    ),
    metadata: Type.Optional(
      Type.Object(
        {
          description: Type.Optional(Type.String({ maxLength: 10000 })),
          owner: Type.Optional(
            Type.String({
              description:
                'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
            }),
          ),
          project: Type.Optional(Type.String()),
          tags: Type.Optional(Type.Array(Type.String())),
          neverStale: Type.Optional(Type.Boolean()),
          valueType: Type.Optional(Type.String()),
          jsonSchema: Type.Optional(
            Type.Object(
              {
                schemaType: Type.Optional(
                  Type.Union([Type.Literal('schema'), Type.Literal('simple')]),
                ),
                schema: Type.Optional(Type.String()),
                simple: Type.Optional(
                  Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                ),
                date: Type.Optional(Type.String({ format: 'date-time' })),
                enabled: Type.Optional(Type.Boolean()),
              },
              { additionalProperties: false },
            ),
          ),
          customFields: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
          baseConfig: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        },
        {
          additionalProperties: false,
          description:
            'Metadata fields captured in this revision (only present when metadata gating is enabled)',
        },
      ),
    ),
    rampActions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object(
            {
              mode: Type.Literal('create'),
              name: Type.Optional(Type.String()),
              environment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              templateId: Type.Optional(Type.String()),
              startActions: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      targetType: Type.Optional(Type.Literal('feature-rule')),
                      targetId: Type.Optional(Type.String()),
                      patch: Type.Object(
                        {
                          ruleId: Type.Optional(Type.String()),
                          coverage: Type.Optional(
                            Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          savedGroups: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  {
                                    match: Type.Union([
                                      Type.Literal('all'),
                                      Type.Literal('none'),
                                      Type.Literal('any'),
                                    ]),
                                    ids: Type.Array(Type.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          prerequisites: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  { id: Type.String(), condition: Type.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          allEnvironments: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                          environments: Type.Optional(
                            Type.Union([Type.Array(Type.String()), Type.Null()]),
                          ),
                          force: Type.Optional(
                            Type.Any({
                              description:
                                'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                            }),
                          ),
                          enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                          hashAttribute: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          seed: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Hash seed for a promoted force rule. Defaults to the rule id.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          hashVersion: Type.Optional(
                            Type.Union(
                              [Type.Union([Type.Literal(1), Type.Literal(2)]), Type.Null()],
                              {
                                description:
                                  'Hash algorithm version for a promoted force rule. Defaults to 2.',
                              },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              steps: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      interval: Type.Union([Type.Number({ exclusiveMinimum: 0 }), Type.Null()]),
                      actions: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              targetType: Type.Optional(Type.Literal('feature-rule')),
                              targetId: Type.Optional(Type.String()),
                              patch: Type.Object(
                                {
                                  ruleId: Type.Optional(Type.String()),
                                  coverage: Type.Optional(
                                    Type.Union(
                                      [Type.Number({ minimum: 0, maximum: 1 }), Type.Null()],
                                      {
                                        description:
                                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                      },
                                    ),
                                  ),
                                  condition: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  savedGroups: Type.Optional(
                                    Type.Union([
                                      Type.Array(
                                        Type.Object(
                                          {
                                            match: Type.Union([
                                              Type.Literal('all'),
                                              Type.Literal('none'),
                                              Type.Literal('any'),
                                            ]),
                                            ids: Type.Array(Type.String()),
                                          },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                  prerequisites: Type.Optional(
                                    Type.Union([
                                      Type.Array(
                                        Type.Object(
                                          { id: Type.String(), condition: Type.String() },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                  allEnvironments: Type.Optional(
                                    Type.Union([Type.Boolean(), Type.Null()]),
                                  ),
                                  environments: Type.Optional(
                                    Type.Union([Type.Array(Type.String()), Type.Null()]),
                                  ),
                                  force: Type.Optional(
                                    Type.Any({
                                      description:
                                        'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                    }),
                                  ),
                                  enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                                },
                                { additionalProperties: false },
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      approvalNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      monitored: Type.Optional(Type.Boolean()),
                      holdConditions: Type.Optional(
                        Type.Object(
                          {
                            minSampleSize: Type.Optional(Type.Integer({ exclusiveMinimum: 0 })),
                            requiresApproval: Type.Optional(Type.Boolean()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              endActions: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      targetType: Type.Optional(Type.Literal('feature-rule')),
                      targetId: Type.Optional(Type.String()),
                      patch: Type.Object(
                        {
                          ruleId: Type.Optional(Type.String()),
                          coverage: Type.Optional(
                            Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          savedGroups: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  {
                                    match: Type.Union([
                                      Type.Literal('all'),
                                      Type.Literal('none'),
                                      Type.Literal('any'),
                                    ]),
                                    ids: Type.Array(Type.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          prerequisites: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  { id: Type.String(), condition: Type.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          allEnvironments: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                          environments: Type.Optional(
                            Type.Union([Type.Array(Type.String()), Type.Null()]),
                          ),
                          force: Type.Optional(
                            Type.Any({
                              description:
                                'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                            }),
                          ),
                          enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              startDate: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                }),
              ),
              cutoffDate: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                }),
              ),
              ruleId: Type.String(),
              monitoringConfig: Type.Optional(
                Type.Object(
                  {
                    datasourceId: Type.String(),
                    guardrailMetricIds: Type.Array(Type.String(), { minItems: 1 }),
                    signalMetricIds: Type.Optional(Type.Array(Type.String())),
                    updateScheduleMinutes: Type.Optional(
                      Type.Union([Type.Number({ minimum: 10 }), Type.Null()]),
                    ),
                    monitoringMode: Type.Optional(
                      Type.Union([Type.Literal('auto'), Type.Literal('manual')]),
                    ),
                    autoUpdate: Type.Optional(Type.Boolean()),
                    srmAction: Type.Optional(
                      Type.Union([
                        Type.Literal('rollback'),
                        Type.Literal('hold'),
                        Type.Literal('warn'),
                      ]),
                    ),
                    noTrafficAction: Type.Optional(
                      Type.Union([
                        Type.Literal('rollback'),
                        Type.Literal('hold'),
                        Type.Literal('warn'),
                      ]),
                    ),
                    noTrafficGracePeriodHours: Type.Optional(
                      Type.Union([Type.Number({ exclusiveMinimum: 0 }), Type.Null()], {
                        description:
                          'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                      }),
                    ),
                    multipleExposureAction: Type.Optional(
                      Type.Union([
                        Type.Literal('rollback'),
                        Type.Literal('hold'),
                        Type.Literal('warn'),
                      ]),
                    ),
                    exposureQuery: Type.Object(
                      {
                        id: Type.String({
                          description: "The ID of one of the data source's assignment queries.",
                        }),
                        identifierType: Type.Union([
                          Type.String({
                            description:
                              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                          }),
                          Type.Null(),
                        ]),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'The assignment query, grouping its ID with the identifier type analyzed on.',
                      },
                    ),
                    exposureQueryId: Type.String({
                      description: 'Deprecated: use `exposureQuery`.',
                      deprecated: true,
                    }),
                  },
                  { additionalProperties: false },
                ),
              ),
              lockdownConfig: Type.Optional(
                Type.Object(
                  { mode: Type.Union([Type.Literal('none'), Type.Literal('locked')]) },
                  { additionalProperties: false },
                ),
              ),
              requiresStartApproval: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.Optional(Type.String()),
              environment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              templateId: Type.Optional(Type.String()),
              startActions: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      targetType: Type.Optional(Type.Literal('feature-rule')),
                      targetId: Type.Optional(Type.String()),
                      patch: Type.Object(
                        {
                          ruleId: Type.Optional(Type.String()),
                          coverage: Type.Optional(
                            Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          savedGroups: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  {
                                    match: Type.Union([
                                      Type.Literal('all'),
                                      Type.Literal('none'),
                                      Type.Literal('any'),
                                    ]),
                                    ids: Type.Array(Type.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          prerequisites: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  { id: Type.String(), condition: Type.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          allEnvironments: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                          environments: Type.Optional(
                            Type.Union([Type.Array(Type.String()), Type.Null()]),
                          ),
                          force: Type.Optional(
                            Type.Any({
                              description:
                                'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                            }),
                          ),
                          enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                          hashAttribute: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          seed: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Hash seed for a promoted force rule. Defaults to the rule id.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          hashVersion: Type.Optional(
                            Type.Union(
                              [Type.Union([Type.Literal(1), Type.Literal(2)]), Type.Null()],
                              {
                                description:
                                  'Hash algorithm version for a promoted force rule. Defaults to 2.',
                              },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              steps: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      interval: Type.Union([Type.Number({ exclusiveMinimum: 0 }), Type.Null()]),
                      actions: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              targetType: Type.Optional(Type.Literal('feature-rule')),
                              targetId: Type.Optional(Type.String()),
                              patch: Type.Object(
                                {
                                  ruleId: Type.Optional(Type.String()),
                                  coverage: Type.Optional(
                                    Type.Union(
                                      [Type.Number({ minimum: 0, maximum: 1 }), Type.Null()],
                                      {
                                        description:
                                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                      },
                                    ),
                                  ),
                                  condition: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  savedGroups: Type.Optional(
                                    Type.Union([
                                      Type.Array(
                                        Type.Object(
                                          {
                                            match: Type.Union([
                                              Type.Literal('all'),
                                              Type.Literal('none'),
                                              Type.Literal('any'),
                                            ]),
                                            ids: Type.Array(Type.String()),
                                          },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                  prerequisites: Type.Optional(
                                    Type.Union([
                                      Type.Array(
                                        Type.Object(
                                          { id: Type.String(), condition: Type.String() },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                  allEnvironments: Type.Optional(
                                    Type.Union([Type.Boolean(), Type.Null()]),
                                  ),
                                  environments: Type.Optional(
                                    Type.Union([Type.Array(Type.String()), Type.Null()]),
                                  ),
                                  force: Type.Optional(
                                    Type.Any({
                                      description:
                                        'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                    }),
                                  ),
                                  enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                                },
                                { additionalProperties: false },
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      approvalNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      monitored: Type.Optional(Type.Boolean()),
                      holdConditions: Type.Optional(
                        Type.Object(
                          {
                            minSampleSize: Type.Optional(Type.Integer({ exclusiveMinimum: 0 })),
                            requiresApproval: Type.Optional(Type.Boolean()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              endActions: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      targetType: Type.Optional(Type.Literal('feature-rule')),
                      targetId: Type.Optional(Type.String()),
                      patch: Type.Object(
                        {
                          ruleId: Type.Optional(Type.String()),
                          coverage: Type.Optional(
                            Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          savedGroups: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  {
                                    match: Type.Union([
                                      Type.Literal('all'),
                                      Type.Literal('none'),
                                      Type.Literal('any'),
                                    ]),
                                    ids: Type.Array(Type.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          prerequisites: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Object(
                                  { id: Type.String(), condition: Type.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              Type.Null(),
                            ]),
                          ),
                          allEnvironments: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                          environments: Type.Optional(
                            Type.Union([Type.Array(Type.String()), Type.Null()]),
                          ),
                          force: Type.Optional(
                            Type.Any({
                              description:
                                'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                            }),
                          ),
                          enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              startDate: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                }),
              ),
              cutoffDate: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                }),
              ),
              ruleId: Type.String(),
              monitoringConfig: Type.Optional(
                Type.Object(
                  {
                    datasourceId: Type.String(),
                    guardrailMetricIds: Type.Array(Type.String(), { minItems: 1 }),
                    signalMetricIds: Type.Optional(Type.Array(Type.String())),
                    updateScheduleMinutes: Type.Optional(
                      Type.Union([Type.Number({ minimum: 10 }), Type.Null()]),
                    ),
                    monitoringMode: Type.Optional(
                      Type.Union([Type.Literal('auto'), Type.Literal('manual')]),
                    ),
                    autoUpdate: Type.Optional(Type.Boolean()),
                    srmAction: Type.Optional(
                      Type.Union([
                        Type.Literal('rollback'),
                        Type.Literal('hold'),
                        Type.Literal('warn'),
                      ]),
                    ),
                    noTrafficAction: Type.Optional(
                      Type.Union([
                        Type.Literal('rollback'),
                        Type.Literal('hold'),
                        Type.Literal('warn'),
                      ]),
                    ),
                    noTrafficGracePeriodHours: Type.Optional(
                      Type.Union([Type.Number({ exclusiveMinimum: 0 }), Type.Null()], {
                        description:
                          'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                      }),
                    ),
                    multipleExposureAction: Type.Optional(
                      Type.Union([
                        Type.Literal('rollback'),
                        Type.Literal('hold'),
                        Type.Literal('warn'),
                      ]),
                    ),
                    exposureQuery: Type.Object(
                      {
                        id: Type.String({
                          description: "The ID of one of the data source's assignment queries.",
                        }),
                        identifierType: Type.Union([
                          Type.String({
                            description:
                              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                          }),
                          Type.Null(),
                        ]),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'The assignment query, grouping its ID with the identifier type analyzed on.',
                      },
                    ),
                    exposureQueryId: Type.String({
                      description: 'Deprecated: use `exposureQuery`.',
                      deprecated: true,
                    }),
                  },
                  { additionalProperties: false },
                ),
              ),
              lockdownConfig: Type.Optional(
                Type.Object(
                  { mode: Type.Union([Type.Literal('none'), Type.Literal('locked')]) },
                  { additionalProperties: false },
                ),
              ),
              requiresStartApproval: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
              mode: Type.Literal('update'),
              rampScheduleId: Type.String(),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              mode: Type.Literal('detach'),
              rampScheduleId: Type.String(),
              ruleId: Type.String(),
              deleteScheduleWhenEmpty: Type.Optional(Type.Boolean()),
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
    autoPublishOnApproval: Type.Optional(
      Type.Boolean({
        description:
          'When true, the revision is armed to publish automatically once governance allows (immediately on approval, or on `scheduledPublishAt` if set).',
      }),
    ),
    scheduledPublishAt: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          'Target date for a deferred (scheduled) publish. Null/absent means publish as soon as approved.',
      }),
    ),
    scheduledPublishLockEdits: Type.Optional(
      Type.Boolean({
        description:
          'When true, content edits to this draft are frozen while the schedule is pending (rebasing is still allowed).',
      }),
    ),
    scheduledPublishLockOthers: Type.Optional(
      Type.Boolean({
        description:
          'When true, publishing other drafts of this feature is blocked while the schedule is pending.',
      }),
    ),
    scheduledPublishBypassApproval: Type.Optional(
      Type.Boolean({
        description:
          'Whether the schedule was created for an unapproved draft by a caller with Bypass draft approvals access. This kind of schedule cannot be edited; cancel it and create a new schedule instead. Anyone with Publish access can cancel it.',
      }),
    ),
    scheduledPublishLastError: Type.Optional(
      Type.String({
        description:
          'Set when a due scheduled publish keeps failing (e.g. still awaiting approval, merge conflict). Indicates the schedule is stuck and retrying.',
      }),
    ),
    autoPublishEnabledBy: Type.Optional(
      Type.String({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      }),
    ),
    autoPublishEnabledByUser: Type.Optional(EventUserSchema),
    scheduledPublishAttempts: Type.Optional(
      Type.Integer({
        description:
          'How many times the poller has tried to publish this revision. Read with `scheduledPublishGaveUpAt` to tell a schedule that is still retrying from one that has been parked.',
      }),
    ),
    scheduledPublishGaveUpAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      }),
    ),
    reviews: Type.Optional(
      Type.Array(
        Type.Object(
          {
            userId: Type.String({
              description:
                "Who reviewed: a member's user ID, or an API key's ID when it reviewed as itself",
            }),
            user: Type.Optional(EventUserSchema),
            status: Type.Union([
              Type.Literal('approved'),
              Type.Literal('changes-requested'),
              Type.Literal('approved-stale'),
              Type.Literal('changes-requested-stale'),
            ]),
            timestamp: Type.String({ format: 'date-time' }),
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
  { ref: 'FeatureRevisionV2', additionalProperties: false },
)

export type FeatureRevisionV2 = Static<typeof FeatureRevisionV2Schema>

export const FeatureWithRevisionsV2Schema = Type.Intersect(
  [
    FeatureV2Schema,
    Type.Object(
      { revisions: Type.Optional(Type.Array(FeatureRevisionV2Schema)) },
      { additionalProperties: false },
    ),
  ],
  { ref: 'FeatureWithRevisionsV2' },
)

export type FeatureWithRevisionsV2 = Static<typeof FeatureWithRevisionsV2Schema>

export const TargetingRuleSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Short note on why the rule exists (e.g. `Beta testers only`).' }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    condition: Type.Optional(Type.String()),
    savedGroups: Type.Optional(
      Type.Array(
        Type.Object(
          {
            match: Type.Union([Type.Literal('all'), Type.Literal('none'), Type.Literal('any')]),
            ids: Type.Array(Type.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    prerequisites: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String(), condition: Type.String() },
          { additionalProperties: false },
        ),
      ),
    ),
    allEnvironments: Type.Optional(
      Type.Boolean({
        description:
          'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
      }),
    ),
    environments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('force'), Type.Literal('rollout')], {
        description:
          'Use "force" for a standard targeting rule, or "rollout" for a percentage rollout (coverage < 1). Defaults to "force". Both are functionally equivalent; a force rule with coverage < 1 behaves as a rollout.',
      }),
    ),
    value: Type.String({ description: 'The value to serve when this rule matches.' }),
    config: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
        }),
        Type.Null(),
      ]),
    ),
    sparse: Type.Optional(
      Type.Boolean({
        description:
          "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
      }),
    ),
    coverage: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'Percentage of users to include (0–1). Defaults to 1. When less than 1, hashAttribute is required.',
      }),
    ),
    hashAttribute: Type.Optional(
      Type.String({
        description: 'Attribute to hash on for consistent assignment. Required when coverage < 1.',
      }),
    ),
    fallbackAttribute: Type.Optional(
      Type.String({
        description:
          'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
      }),
    ),
    seed: Type.Optional(Type.String()),
    hashVersion: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2)], {
        description:
          'Hash algorithm version for bucketing. Defaults to 2 (preferred) when not specified.',
      }),
    ),
  },
  {
    ref: 'Targeting Rule',
    additionalProperties: false,
    description:
      'A targeting rule that serves a specific value to users matching the conditions. Set coverage < 1 for a percentage rollout.',
  },
)

export type TargetingRule = Static<typeof TargetingRuleSchema>

export const ExperimentRuleSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Short note on why the rule exists (e.g. `Beta testers only`).' }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    condition: Type.Optional(Type.String()),
    savedGroups: Type.Optional(
      Type.Array(
        Type.Object(
          {
            match: Type.Union([Type.Literal('all'), Type.Literal('none'), Type.Literal('any')]),
            ids: Type.Array(Type.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    prerequisites: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String(), condition: Type.String() },
          { additionalProperties: false },
        ),
      ),
    ),
    allEnvironments: Type.Optional(
      Type.Boolean({
        description:
          'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
      }),
    ),
    environments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
      }),
    ),
    type: Type.Literal('experiment-ref', {
      description: 'Must be "experiment-ref" for an experiment rule.',
    }),
    experimentId: Type.String({ description: 'ID of the linked experiment.' }),
    variations: Type.Array(
      Type.Object(
        {
          variationId: Type.Optional(Type.String()),
          value: Type.String(),
          config: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Key of a config to back this variation value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    sparse: Type.Optional(
      Type.Boolean({
        description:
          "JSON features only. When true, each variation value is a partial object merged onto the feature's default value instead of replacing it.",
      }),
    ),
  },
  {
    ref: 'Experiment Rule',
    additionalProperties: false,
    description: 'An experiment rule that links a feature value to an existing experiment.',
  },
)

export type ExperimentRule = Static<typeof ExperimentRuleSchema>

export const SafeRolloutRuleSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Short note on why the rule exists (e.g. `Beta testers only`).' }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    condition: Type.Optional(Type.String()),
    savedGroups: Type.Optional(
      Type.Array(
        Type.Object(
          {
            match: Type.Union([Type.Literal('all'), Type.Literal('none'), Type.Literal('any')]),
            ids: Type.Array(Type.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    prerequisites: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String(), condition: Type.String() },
          { additionalProperties: false },
        ),
      ),
    ),
    allEnvironments: Type.Optional(
      Type.Boolean({
        description:
          'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
      }),
    ),
    environments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
      }),
    ),
    type: Type.Literal('safe-rollout', {
      description: 'Must be "safe-rollout" for a safe rollout rule.',
    }),
    controlValue: Type.String(),
    variationValue: Type.String(),
    hashAttribute: Type.String(),
    trackingKey: Type.Optional(Type.String()),
    seed: Type.Optional(Type.String()),
    safeRolloutFields: Type.Object(
      {
        datasourceId: Type.String(),
        exposureQuery: Type.Optional(
          Type.Object(
            {
              id: Type.String({
                description: "The ID of one of the data source's assignment queries.",
              }),
              identifierType: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      "The identifier type to analyze on, which the query must declare. Required when selecting a different assignment query that declares several. Otherwise defaults to the current identifier type, or the query's only one. Null is treated as omitted, so a response's value can be sent back.",
                  }),
                  Type.Null(),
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
        exposureQueryId: Type.Optional(
          Type.String({
            description:
              'Deprecated: use `exposureQuery`. Rejected when selecting a different assignment query that declares several identifier types; set `exposureQuery.identifierType` instead.',
            deprecated: true,
          }),
        ),
        guardrailMetricIds: Type.Array(Type.String(), { minItems: 1 }),
        maxDuration: Type.Object(
          {
            amount: Type.Number({ exclusiveMinimum: 0 }),
            unit: Type.Union([
              Type.Literal('weeks'),
              Type.Literal('days'),
              Type.Literal('hours'),
              Type.Literal('minutes'),
            ]),
          },
          { additionalProperties: false },
        ),
        autoRollback: Type.Optional(Type.Boolean()),
        rampUpSchedule: Type.Optional(
          Type.Object(
            {
              enabled: Type.Boolean(),
              steps: Type.Optional(
                Type.Array(
                  Type.Object(
                    { percent: Type.Number({ minimum: 0, maximum: 1 }) },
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
    ref: 'Safe Rollout Rule',
    additionalProperties: false,
    description:
      'A safe rollout rule with automated guardrail monitoring and optional auto-rollback.',
  },
)

export type SafeRolloutRule = Static<typeof SafeRolloutRuleSchema>

export const ArchetypeSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String(),
    dateUpdated: Type.String(),
    name: Type.String(),
    description: Type.Optional(Type.String({ maxLength: 10000 })),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    isPublic: Type.Boolean(),
    attributes: Type.Record(Type.String(), Type.Any(), {
      propertyNames: Type.String(),
      description: 'The attributes to set when using this Archetype',
    }),
    projects: Type.Optional(Type.Array(Type.String())),
    environments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Limit this Archetype to specific environments. Omit or leave empty to apply to all environments.',
      }),
    ),
  },
  { ref: 'Archetype', additionalProperties: false },
)

export type Archetype = Static<typeof ArchetypeSchema>

export const LookbackOverrideSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('date'), Type.Literal('window')]),
    value: Type.Union(
      [
        Type.Number({
          description:
            'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
        }),
        Type.String({
          format: 'date-time',
          description:
            'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
        }),
      ],
      {
        description:
          'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
      },
    ),
    valueUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('minutes'),
          Type.Literal('hours'),
          Type.Literal('days'),
          Type.Literal('weeks'),
        ],
        { description: 'Used when type is "window". Defaults to "days".' },
      ),
    ),
  },
  {
    ref: 'LookbackOverride',
    additionalProperties: false,
    description:
      'Controls the lookback override for the experiment. For type "window", value must be a non-negative number and valueUnit is required.',
  },
)

export type LookbackOverride = Static<typeof LookbackOverrideSchema>

export const ExperimentDecisionFrameworkSettingsSchema = Type.Object(
  {
    decisionCriteriaId: Type.Optional(Type.String()),
    decisionFrameworkMetricOverrides: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.String({ description: 'ID of the metric to override settings for.' }),
            targetMDE: Type.Optional(
              Type.Number({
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
    ref: 'ExperimentDecisionFrameworkSettings',
    additionalProperties: false,
    description:
      'Controls the decision framework and metric overrides for the experiment. Replaces the entire stored object on update (does not patch individual fields).',
  },
)

export type ExperimentDecisionFrameworkSettings = Static<
  typeof ExperimentDecisionFrameworkSettingsSchema
>

export const ExperimentMetricOverrideEntrySchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the metric to override settings for.' }),
    windowType: Type.Optional(
      Type.Union([Type.Literal('conversion'), Type.Literal('lookback'), Type.Literal('')]),
    ),
    windowHours: Type.Optional(Type.Number()),
    delayHours: Type.Optional(Type.Number()),
    properPriorOverride: Type.Optional(
      Type.Boolean({
        description:
          'Must be true for the override to take effect. If true, the other proper prior settings in this object will be used if present.',
      }),
    ),
    properPriorEnabled: Type.Optional(Type.Boolean()),
    properPriorMean: Type.Optional(Type.Number()),
    properPriorStdDev: Type.Optional(Type.Number()),
    regressionAdjustmentOverride: Type.Optional(
      Type.Boolean({
        description:
          'Must be true for the override to take effect. If true, the other regression adjustment settings in this object will be used if present.',
      }),
    ),
    regressionAdjustmentEnabled: Type.Optional(Type.Boolean()),
    regressionAdjustmentDays: Type.Optional(Type.Number()),
  },
  {
    ref: 'ExperimentMetricOverrideEntry',
    additionalProperties: false,
    description:
      'Per-metric analysis overrides stored on the experiment (matches internal metricOverrides).',
  },
)

export type ExperimentMetricOverrideEntry = Static<typeof ExperimentMetricOverrideEntrySchema>

export const ExperimentMetricSchema = Type.Object(
  {
    metricId: Type.String(),
    overrides: Type.Object(
      {
        delayHours: Type.Optional(Type.Number()),
        windowHours: Type.Optional(Type.Number()),
        window: Type.Optional(
          Type.Union([Type.Literal('conversion'), Type.Literal('lookback'), Type.Literal('')]),
        ),
        properPriorOverride: Type.Optional(Type.Boolean()),
        properPriorEnabled: Type.Optional(Type.Boolean()),
        properPriorMean: Type.Optional(Type.Number()),
        properPriorStdDev: Type.Optional(Type.Number()),
        regressionAdjustmentOverride: Type.Optional(Type.Boolean()),
        regressionAdjustmentEnabled: Type.Optional(Type.Boolean()),
        regressionAdjustmentDays: Type.Optional(Type.Number()),
        winRiskThreshold: Type.Optional(
          Type.Number({ description: 'No longer used. Never returned.', deprecated: true }),
        ),
        loseRiskThreshold: Type.Optional(
          Type.Number({ description: 'No longer used. Never returned.', deprecated: true }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'ExperimentMetric', additionalProperties: false },
)

export type ExperimentMetric = Static<typeof ExperimentMetricSchema>

export const ExperimentAnalysisSettingsSchema = Type.Object(
  {
    datasourceId: Type.String(),
    assignmentQuery: Type.Object(
      {
        id: Type.String({ description: "The ID of one of the data source's assignment queries." }),
        identifierType: Type.Union([
          Type.String({
            description:
              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
          }),
          Type.Null(),
        ]),
      },
      {
        additionalProperties: false,
        description: 'The assignment query, grouping its ID with the identifier type analyzed on.',
      },
    ),
    assignmentQueryId: Type.String({
      description: 'Deprecated: use `assignmentQuery`.',
      deprecated: true,
    }),
    isClusterExperiment: Type.Optional(
      Type.Boolean({
        description:
          "Whether this is a cluster-randomized experiment (randomized on the assignment query's identifier type, analyzed on clusterSubUnitIdentifier).",
      }),
    ),
    clusterSubUnitIdentifier: Type.Optional(
      Type.String({
        description:
          'For cluster experiments, the nested sub-unit identifier type analyzed within each cluster (e.g. user_id).',
      }),
    ),
    experimentId: Type.String(),
    segmentId: Type.String(),
    queryFilter: Type.String(),
    inProgressConversions: Type.Union([Type.Literal('include'), Type.Literal('exclude')]),
    attributionModel: Type.Union(
      [
        Type.Literal('firstExposure'),
        Type.Literal('experimentDuration'),
        Type.Literal('lookbackOverride'),
      ],
      {
        description:
          'Setting attribution model to `"experimentDuration"` is the same as selecting "Ignore Conversion Windows" for the Conversion Window Override. Setting it to `"lookbackOverride"` requires a `lookbackOverride` object to be provided.',
      },
    ),
    lookbackOverride: Type.Optional(LookbackOverrideSchema),
    statsEngine: Type.Union([Type.Literal('bayesian'), Type.Literal('frequentist')]),
    regressionAdjustmentEnabled: Type.Optional(Type.Boolean()),
    sequentialTestingEnabled: Type.Optional(Type.Boolean()),
    sequentialTestingTuningParameter: Type.Optional(Type.Number()),
    postStratificationEnabled: Type.Optional(
      Type.Union(
        [
          Type.Boolean({ description: 'When null, the organization default is used.' }),
          Type.Null({ description: 'When null, the organization default is used.' }),
        ],
        { description: 'When null, the organization default is used.' },
      ),
    ),
    decisionFrameworkSettings: Type.Optional(ExperimentDecisionFrameworkSettingsSchema),
    metricOverrides: Type.Optional(
      Type.Array(ExperimentMetricOverrideEntrySchema, {
        description:
          'Per-metric analysis overrides; also reflected in goals/secondaryMetrics/guardrails overrides when applicable. On create/update, this replaces the entire stored array (it does not patch individual entries).',
      }),
    ),
    goals: Type.Array(ExperimentMetricSchema),
    secondaryMetrics: Type.Array(ExperimentMetricSchema),
    guardrails: Type.Array(ExperimentMetricSchema),
    activationMetric: Type.Optional(ExperimentMetricSchema),
  },
  { ref: 'ExperimentAnalysisSettings', additionalProperties: false },
)

export type ExperimentAnalysisSettings = Static<typeof ExperimentAnalysisSettingsSchema>

export const ScheduledStopPlanSchema = Type.Object(
  {
    mode: Type.Union([
      Type.Literal('notify'),
      Type.Literal('auto-ship'),
      Type.Literal('force-ship'),
      Type.Literal('stop'),
    ]),
    tiebreakerMetricId: Type.Optional(Type.String()),
    fallback: Type.Optional(
      Type.Union([Type.Literal('notify'), Type.Literal('force-ship')], {
        description:
          'What to do at the scheduled end when there is no clear winner. Required when `mode` is `"auto-ship"`; ignored for other modes.',
      }),
    ),
    fallbackVariationId: Type.Optional(Type.String()),
  },
  {
    ref: 'ScheduledStopPlan',
    additionalProperties: false,
    description:
      'What happens at the scheduled end date. `notify` keeps the experiment running and just notifies (soft). `auto-ship` (requires the Decision Framework) ships the winning variation and stops; multi-winner ties break on `tiebreakerMetricId` (higher lift); with no clear winner, `fallback` either keeps running (`notify`) or ships `fallbackVariationId`. `force-ship` stops and rolls out `fallbackVariationId`. `stop` is a hard deadline that stops with no rollout. For `force-ship` and `stop`, the Decision Framework verdict (won/lost/inconclusive) is recorded as metadata when available.',
  },
)

export type ScheduledStopPlan = Static<typeof ScheduledStopPlanSchema>

export const ExperimentSchema = Type.Object(
  {
    id: Type.String(),
    trackingKey: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    name: Type.String(),
    type: Type.Union([
      Type.Literal('standard'),
      Type.Literal('multi-armed-bandit'),
      Type.Literal('holdout'),
    ]),
    project: Type.String(),
    hypothesis: Type.String(),
    description: Type.String({ maxLength: 10000 }),
    tags: Type.Array(Type.String()),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    archived: Type.Boolean(),
    status: Type.String(),
    autoRefresh: Type.Boolean(),
    hashAttribute: Type.String(),
    fallbackAttribute: Type.Optional(Type.String()),
    hashVersion: Type.Union([Type.Literal(1), Type.Literal(2)]),
    disableStickyBucketing: Type.Optional(Type.Boolean()),
    bucketVersion: Type.Optional(Type.Number()),
    minBucketVersion: Type.Optional(Type.Number()),
    variations: Type.Array(
      Type.Object(
        {
          variationId: Type.String(),
          key: Type.String(),
          name: Type.String(),
          description: Type.String({ maxLength: 10000 }),
          screenshots: Type.Array(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    phases: Type.Array(
      Type.Object(
        {
          name: Type.String(),
          dateStarted: Type.String(),
          dateEnded: Type.String(),
          reasonForStopping: Type.String(),
          seed: Type.String(),
          coverage: Type.Number(),
          trafficSplit: Type.Array(
            Type.Object(
              { variationId: Type.String(), weight: Type.Number() },
              { additionalProperties: false },
            ),
          ),
          namespace: Type.Optional(
            Type.Object(
              {
                namespaceId: Type.String(),
                enabled: Type.Optional(Type.Boolean()),
                range: Type.Optional(Type.Array(Type.Number(), { minItems: 2, maxItems: 2 })),
                ranges: Type.Optional(Type.Array(Type.Tuple([Type.Number(), Type.Number()]))),
              },
              { additionalProperties: false },
            ),
          ),
          targetingCondition: Type.String(),
          prerequisites: Type.Optional(
            Type.Array(
              Type.Object(
                { id: Type.String(), condition: Type.String() },
                { additionalProperties: false },
              ),
            ),
          ),
          savedGroupTargeting: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  matchType: Type.Union([
                    Type.Literal('all'),
                    Type.Literal('any'),
                    Type.Literal('none'),
                  ]),
                  savedGroups: Type.Array(Type.String()),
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
    resultSummary: Type.Optional(
      Type.Object(
        {
          status: Type.String(),
          winner: Type.String(),
          conclusions: Type.String(),
          releasedVariationId: Type.String(),
          excludeFromPayload: Type.Boolean(),
        },
        { additionalProperties: false },
      ),
    ),
    shareLevel: Type.Optional(Type.Union([Type.Literal('public'), Type.Literal('organization')])),
    publicUrl: Type.Optional(Type.String()),
    banditScheduleValue: Type.Optional(Type.Number()),
    banditScheduleUnit: Type.Optional(Type.Union([Type.Literal('days'), Type.Literal('hours')])),
    banditBurnInValue: Type.Optional(Type.Number()),
    banditBurnInUnit: Type.Optional(Type.Union([Type.Literal('days'), Type.Literal('hours')])),
    banditConversionWindowValue: Type.Optional(Type.Number()),
    banditConversionWindowUnit: Type.Optional(
      Type.Union([Type.Literal('days'), Type.Literal('hours')]),
    ),
    linkedFeatures: Type.Optional(Type.Array(Type.String())),
    attributeScopeAllProjects: Type.Optional(Type.Boolean()),
    hasVisualChangesets: Type.Optional(Type.Boolean()),
    hasURLRedirects: Type.Optional(Type.Boolean()),
    customFields: Type.Optional(
      Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
    ),
    customMetricSlices: Type.Optional(
      Type.Array(
        Type.Object(
          {
            slices: Type.Array(
              Type.Object(
                { column: Type.String(), levels: Type.Array(Type.String()) },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'Custom slices that apply to ALL applicable metrics in the experiment' },
      ),
    ),
    precomputedUnitDimensionIds: Type.Optional(Type.Array(Type.String(), { maxItems: 3 })),
    defaultDashboardId: Type.Optional(
      Type.String({ description: 'ID of the default dashboard for this experiment.' }),
    ),
    templateId: Type.Optional(Type.String()),
    statusUpdateSchedule: Type.Optional(
      Type.Union([
        Type.Object(
          {
            startAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'ISO datetime when the experiment should start. Must be in the future. Setting or clearing this field invalidates any existing staged start (`nextScheduledStatusUpdate`); call POST /experiments/{id}/start to stage the new schedule.',
              }),
            ),
            stopAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'ISO datetime when the experiment should stop. Resolved from `stopAfter` at start when a relative end was set.',
              }),
            ),
            stopAfter: Type.Optional(
              Type.Object(
                {
                  value: Type.Integer({ exclusiveMinimum: 0 }),
                  unit: Type.Union([Type.Literal('hours'), Type.Literal('days')]),
                },
                {
                  additionalProperties: false,
                  description:
                    "Relative end offset. Deferred: resolved to a concrete `stopAt` at the experiment's actual start (or off `dateStarted` when already running).",
                },
              ),
            ),
            scheduledStopPlan: Type.Optional(ScheduledStopPlanSchema),
          },
          {
            additionalProperties: false,
            description:
              'Scheduled start/end for an experiment. All fields optional; the end may be an absolute `stopAt` or a deferred relative `stopAfter`, but not both.',
          },
        ),
        Type.Null(),
      ]),
    ),
    nextScheduledStatusUpdate: Type.Optional(
      Type.Union([
        Type.Object(
          {
            type: Type.Union([Type.Literal('start'), Type.Literal('stop')]),
            date: Type.String({ format: 'date-time' }),
          },
          { additionalProperties: false },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Experiment', additionalProperties: false },
)

export type Experiment = Static<typeof ExperimentSchema>

export const ExperimentResultsSchema = Type.Object(
  {
    id: Type.String(),
    dateUpdated: Type.String(),
    experimentId: Type.String(),
    phase: Type.String(),
    dateStart: Type.String(),
    dateEnd: Type.String(),
    dimension: Type.Object(
      {
        type: Type.String(),
        id: Type.Optional(Type.String()),
        dimensions: Type.Optional(
          Type.Array(
            Type.Object(
              { type: Type.String(), id: Type.Optional(Type.String()) },
              { additionalProperties: false },
            ),
          ),
        ),
      },
      { additionalProperties: false },
    ),
    settings: ExperimentAnalysisSettingsSchema,
    queryIds: Type.Array(Type.String()),
    health: Type.Optional(
      Type.Object(
        {
          srm: Type.Union(
            [
              Type.Object(
                {
                  pValue: Type.Number({ description: 'Sample ratio mismatch p-value.' }),
                  status: Type.Union(
                    [
                      Type.Literal('healthy'),
                      Type.Literal('unhealthy'),
                      Type.Literal('not-enough-traffic'),
                    ],
                    {
                      description:
                        "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                    },
                  ),
                  threshold: Type.Number({
                    description:
                      "The organization's SRM p-value threshold. The check is `unhealthy` when `pValue` is below it.",
                  }),
                  totalUnits: Type.Union([
                    Type.Number({
                      description:
                        'Units the p-value was computed on: clusters for cluster experiments, otherwise the randomization unit.',
                    }),
                    Type.Null(),
                  ]),
                  variationUnits: Type.Union([Type.Array(Type.Number()), Type.Null()], {
                    description: "Units per variation, in the experiment's variation order.",
                  }),
                },
                { additionalProperties: false },
              ),
              Type.Null(),
            ],
            {
              description:
                'Sample ratio mismatch check for the experiment as a whole. It comes from the traffic query, or from the overall result when that query did not run or failed. null when neither is available, for example on some dimension breakdowns.',
            },
          ),
          multipleExposures: Type.Union(
            [
              Type.Object(
                {
                  count: Type.Number({
                    description:
                      'Units exposed to more than one variation. They are excluded from the analysis.',
                  }),
                  totalUnits: Type.Number({ description: 'Units `percent` is measured against.' }),
                  percent: Type.Number({
                    description: '`count` divided by `totalUnits`, as a fraction from 0 to 1.',
                  }),
                  status: Type.Union(
                    [
                      Type.Literal('healthy'),
                      Type.Literal('unhealthy'),
                      Type.Literal('not-enough-traffic'),
                    ],
                    {
                      description:
                        "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                    },
                  ),
                  threshold: Type.Number({
                    description:
                      "The organization's threshold, as a fraction from 0 to 1. The check is `unhealthy` when `percent` reaches or exceeds it.",
                  }),
                },
                { additionalProperties: false },
              ),
              Type.Null(),
            ],
            {
              description:
                'Multiple exposures check. For cluster experiments it counts sub-units. null when the snapshot has no unit total to measure against, for example on dimension breakdowns whose traffic query did not run or failed.',
            },
          ),
          unknownVariations: Type.Array(Type.String(), {
            description:
              "Variation IDs found in the exposure data that match none of the experiment's variations. A non-empty list usually means the tracked variation IDs are misconfigured.",
          }),
          power: Type.Union(
            [
              Type.Object(
                {
                  isLowPowered: Type.Boolean({
                    description:
                      'Whether the experiment is unlikely to detect its target effect by the end of its planned run.',
                  }),
                  additionalDaysNeeded: Type.Union([
                    Type.Number({
                      description:
                        'Estimated extra days needed to reach the target power. null when the experiment is not expected to reach it at the current traffic.',
                    }),
                    Type.Null(),
                  ]),
                },
                { additionalProperties: false },
              ),
              Type.Null(),
            ],
            {
              description:
                'Mid-experiment power estimate. null when the snapshot did not compute one or the calculation failed.',
            },
          ),
          covariateImbalance: Type.Union(
            [
              Type.Object(
                {
                  isImbalanced: Type.Boolean({
                    description:
                      "Whether variations already differed on the experiment's metrics before exposure (pre-exposure bias).",
                  }),
                  numGoalMetricsImbalanced: Type.Number(),
                  numGuardrailMetricsImbalanced: Type.Number(),
                  numSecondaryMetricsImbalanced: Type.Number(),
                },
                { additionalProperties: false },
              ),
              Type.Null(),
            ],
            { description: 'Pre-exposure bias check. null when the snapshot did not compute one.' },
          ),
          cluster: Type.Optional(
            Type.Object(
              {
                mixedAssignment: Type.Union([
                  Type.Object(
                    {
                      totalClusters: Type.Number(),
                      mixedClusters: Type.Number({
                        description: 'Clusters whose sub-units saw more than one variation.',
                      }),
                      percent: Type.Number(),
                      status: Type.Union(
                        [
                          Type.Literal('healthy'),
                          Type.Literal('unhealthy'),
                          Type.Literal('not-enough-traffic'),
                        ],
                        {
                          description:
                            "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                        },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Null(),
                ]),
                unitsInMultipleClusters: Type.Union([
                  Type.Object(
                    {
                      totalUnits: Type.Number(),
                      multiClusterUnits: Type.Number({
                        description: 'Sub-units that appear in more than one cluster.',
                      }),
                      percent: Type.Number(),
                      status: Type.Union(
                        [
                          Type.Literal('healthy'),
                          Type.Literal('unhealthy'),
                          Type.Literal('not-enough-traffic'),
                        ],
                        {
                          description:
                            "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                        },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Null(),
                ]),
                reliability: Type.Union(
                  [
                    Type.Object(
                      {
                        status: Type.Union([Type.Literal('healthy'), Type.Literal('unhealthy')]),
                        minClustersPerVariation: Type.Number({
                          description: 'Recommended minimum number of clusters per variation.',
                        }),
                        maxClusterShare: Type.Number({
                          description:
                            'Share of sub-units, as a fraction from 0 to 1, that no single cluster should reach.',
                        }),
                        tooFewClusters: Type.Union(
                          [
                            Type.Object(
                              {
                                variationIndex: Type.Number(),
                                variationKey: Type.String(),
                                variationId: Type.Optional(Type.String()),
                                clusters: Type.Number(),
                              },
                              { additionalProperties: false },
                            ),
                            Type.Null(),
                          ],
                          {
                            description:
                              'The variation with the fewest clusters, when it has fewer than `minClustersPerVariation`. `variationIndex` and `variationKey` come from the snapshot; `variationId` is the current variation with that key, omitted when none matches.',
                          },
                        ),
                        oversizedCluster: Type.Union(
                          [
                            Type.Object(
                              {
                                id: Type.String(),
                                percent: Type.Number({
                                  description:
                                    "The cluster's share of sub-units, as a fraction from 0 to 1.",
                                }),
                              },
                              { additionalProperties: false },
                            ),
                            Type.Null(),
                          ],
                          {
                            description:
                              'The largest cluster, when its share reaches `maxClusterShare`.',
                          },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Null(),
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
    results: Type.Array(
      Type.Object(
        {
          dimension: Type.String(),
          totalUsers: Type.Number(),
          checks: Type.Object(
            {
              srm: Type.Number({
                description:
                  "Sample ratio mismatch p-value for this row's units. `health.srm` is the experiment-wide check with a verdict; the two can differ slightly as this comes from the metric query and the other comes from the traffic query. If they disagree, rely on the `health.srm` value.",
              }),
            },
            { additionalProperties: false },
          ),
          metrics: Type.Array(
            Type.Object(
              {
                metricId: Type.String(),
                metricName: Type.Optional(Type.String()),
                variations: Type.Array(
                  Type.Object(
                    {
                      variationId: Type.String(),
                      variationName: Type.Optional(Type.String()),
                      users: Type.Optional(Type.Number()),
                      analyses: Type.Array(
                        Type.Object(
                          {
                            engine: Type.Union([
                              Type.Literal('bayesian'),
                              Type.Literal('frequentist'),
                            ]),
                            numerator: Type.Number(),
                            denominator: Type.Number(),
                            mean: Type.Number(),
                            stddev: Type.Number(),
                            percentChange: Type.Number(),
                            effectStandardError: Type.Number({
                              description:
                                'Standard error of the estimated effect (`percentChange`).',
                            }),
                            ciLow: Type.Number(),
                            ciHigh: Type.Number(),
                            pValue: Type.Optional(Type.Number()),
                            risk: Type.Optional(Type.Number()),
                            chanceToBeatControl: Type.Optional(Type.Number()),
                            errorMessage: Type.Optional(Type.String()),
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
  { ref: 'ExperimentResults', additionalProperties: false },
)

export type ExperimentResults = Static<typeof ExperimentResultsSchema>

export const ExperimentWithEnhancedStatusSchema = Type.Object(
  {
    id: Type.String(),
    trackingKey: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    name: Type.String(),
    type: Type.Union([
      Type.Literal('standard'),
      Type.Literal('multi-armed-bandit'),
      Type.Literal('holdout'),
    ]),
    project: Type.String(),
    hypothesis: Type.String(),
    description: Type.String({ maxLength: 10000 }),
    tags: Type.Array(Type.String()),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    archived: Type.Boolean(),
    status: Type.String(),
    autoRefresh: Type.Boolean(),
    hashAttribute: Type.String(),
    fallbackAttribute: Type.Optional(Type.String()),
    hashVersion: Type.Union([Type.Literal(1), Type.Literal(2)]),
    disableStickyBucketing: Type.Optional(Type.Boolean()),
    bucketVersion: Type.Optional(Type.Number()),
    minBucketVersion: Type.Optional(Type.Number()),
    variations: Type.Array(
      Type.Object(
        {
          variationId: Type.String(),
          key: Type.String(),
          name: Type.String(),
          description: Type.String({ maxLength: 10000 }),
          screenshots: Type.Array(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    phases: Type.Array(
      Type.Object(
        {
          name: Type.String(),
          dateStarted: Type.String(),
          dateEnded: Type.String(),
          reasonForStopping: Type.String(),
          seed: Type.String(),
          coverage: Type.Number(),
          trafficSplit: Type.Array(
            Type.Object(
              { variationId: Type.String(), weight: Type.Number() },
              { additionalProperties: false },
            ),
          ),
          namespace: Type.Optional(
            Type.Object(
              {
                namespaceId: Type.String(),
                enabled: Type.Optional(Type.Boolean()),
                range: Type.Optional(Type.Array(Type.Number(), { minItems: 2, maxItems: 2 })),
                ranges: Type.Optional(Type.Array(Type.Tuple([Type.Number(), Type.Number()]))),
              },
              { additionalProperties: false },
            ),
          ),
          targetingCondition: Type.String(),
          prerequisites: Type.Optional(
            Type.Array(
              Type.Object(
                { id: Type.String(), condition: Type.String() },
                { additionalProperties: false },
              ),
            ),
          ),
          savedGroupTargeting: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  matchType: Type.Union([
                    Type.Literal('all'),
                    Type.Literal('any'),
                    Type.Literal('none'),
                  ]),
                  savedGroups: Type.Array(Type.String()),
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
    resultSummary: Type.Optional(
      Type.Object(
        {
          status: Type.String(),
          winner: Type.String(),
          conclusions: Type.String(),
          releasedVariationId: Type.String(),
          excludeFromPayload: Type.Boolean(),
        },
        { additionalProperties: false },
      ),
    ),
    shareLevel: Type.Optional(Type.Union([Type.Literal('public'), Type.Literal('organization')])),
    publicUrl: Type.Optional(Type.String()),
    banditScheduleValue: Type.Optional(Type.Number()),
    banditScheduleUnit: Type.Optional(Type.Union([Type.Literal('days'), Type.Literal('hours')])),
    banditBurnInValue: Type.Optional(Type.Number()),
    banditBurnInUnit: Type.Optional(Type.Union([Type.Literal('days'), Type.Literal('hours')])),
    banditConversionWindowValue: Type.Optional(Type.Number()),
    banditConversionWindowUnit: Type.Optional(
      Type.Union([Type.Literal('days'), Type.Literal('hours')]),
    ),
    linkedFeatures: Type.Optional(Type.Array(Type.String())),
    attributeScopeAllProjects: Type.Optional(Type.Boolean()),
    hasVisualChangesets: Type.Optional(Type.Boolean()),
    hasURLRedirects: Type.Optional(Type.Boolean()),
    customFields: Type.Optional(
      Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
    ),
    customMetricSlices: Type.Optional(
      Type.Array(
        Type.Object(
          {
            slices: Type.Array(
              Type.Object(
                { column: Type.String(), levels: Type.Array(Type.String()) },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'Custom slices that apply to ALL applicable metrics in the experiment' },
      ),
    ),
    precomputedUnitDimensionIds: Type.Optional(Type.Array(Type.String(), { maxItems: 3 })),
    defaultDashboardId: Type.Optional(
      Type.String({ description: 'ID of the default dashboard for this experiment.' }),
    ),
    templateId: Type.Optional(Type.String()),
    statusUpdateSchedule: Type.Optional(
      Type.Union([
        Type.Object(
          {
            startAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'ISO datetime when the experiment should start. Must be in the future. Setting or clearing this field invalidates any existing staged start (`nextScheduledStatusUpdate`); call POST /experiments/{id}/start to stage the new schedule.',
              }),
            ),
            stopAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'ISO datetime when the experiment should stop. Resolved from `stopAfter` at start when a relative end was set.',
              }),
            ),
            stopAfter: Type.Optional(
              Type.Object(
                {
                  value: Type.Integer({ exclusiveMinimum: 0 }),
                  unit: Type.Union([Type.Literal('hours'), Type.Literal('days')]),
                },
                {
                  additionalProperties: false,
                  description:
                    "Relative end offset. Deferred: resolved to a concrete `stopAt` at the experiment's actual start (or off `dateStarted` when already running).",
                },
              ),
            ),
            scheduledStopPlan: Type.Optional(ScheduledStopPlanSchema),
          },
          {
            additionalProperties: false,
            description:
              'Scheduled start/end for an experiment. All fields optional; the end may be an absolute `stopAt` or a deferred relative `stopAfter`, but not both.',
          },
        ),
        Type.Null(),
      ]),
    ),
    nextScheduledStatusUpdate: Type.Optional(
      Type.Union([
        Type.Object(
          {
            type: Type.Union([Type.Literal('start'), Type.Literal('stop')]),
            date: Type.String({ format: 'date-time' }),
          },
          { additionalProperties: false },
        ),
        Type.Null(),
      ]),
    ),
    enhancedStatus: Type.Optional(
      Type.Object(
        {
          status: Type.Union([
            Type.Literal('Running'),
            Type.Literal('Stopped'),
            Type.Literal('Draft'),
            Type.Literal('Scheduled'),
            Type.Literal('Archived'),
          ]),
          detailedStatus: Type.Optional(Type.String()),
          needsAttention: Type.Optional(
            Type.Boolean({
              description: 'Whether the app flags this experiment as needing attention.',
            }),
          ),
          decision: Type.Optional(
            Type.Object(
              {
                category: Type.Union(
                  [
                    Type.Literal('ready-for-action'),
                    Type.Literal('has-issue'),
                    Type.Literal('collecting-data'),
                  ],
                  {
                    description:
                      'What `status` asks of you. `ready-for-action`: the results are ready to act on (`ship-now`, `rollback-now`, `ready-for-review`, `scheduled-end-review`). `has-issue`: something needs fixing before the results can be trusted (`unhealthy`, `data-incomplete`, `no-data`). `collecting-data`: keep the experiment running (`days-left`, `before-min-duration`).',
                  },
                ),
                status: Type.Union(
                  [
                    Type.Literal('ship-now'),
                    Type.Literal('rollback-now'),
                    Type.Literal('ready-for-review'),
                    Type.Literal('scheduled-end-review'),
                    Type.Literal('days-left'),
                    Type.Literal('before-min-duration'),
                    Type.Literal('no-data'),
                    Type.Literal('unhealthy'),
                    Type.Literal('data-incomplete'),
                  ],
                  {
                    description:
                      '`ship-now`, `rollback-now` and `ready-for-review` are recommendations from the Experiment Decision Framework and are only rendered if the Decision Framework is enabled for your organization. `unhealthy` means a health check is failing (see `healthIssues`). `data-incomplete` means some metrics could not be computed (see `erroredMetricIds`). `days-left` and `before-min-duration` mean the experiment should keep running. `scheduled-end-review` means the scheduled end date passed without a recommendation.',
                  },
                ),
                reason: Type.Optional(
                  Type.String({ description: 'Explanation of the status, as shown in the app.' }),
                ),
                daysLeft: Type.Optional(
                  Type.Union([
                    Type.Number({
                      description:
                        'Days until the scheduled end date or, without one, until the experiment is expected to reach its target power. Set when `status` is `days-left`. null when the experiment is not expected to reach its target power at the current traffic.',
                    }),
                    Type.Null(),
                  ]),
                ),
                variations: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        variationId: Type.String(),
                        action: Type.Union(
                          [
                            Type.Union([
                              Type.Literal('ship'),
                              Type.Literal('rollback'),
                              Type.Literal('review'),
                            ]),
                            Type.Null(),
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
                healthIssues: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Type.Literal('sample-ratio-mismatch'),
                      Type.Literal('multiple-exposures'),
                      Type.Literal('low-power'),
                      Type.Literal('covariate-imbalance'),
                      Type.Literal('mixed-cluster-assignment'),
                      Type.Literal('units-in-multiple-clusters'),
                    ]),
                    {
                      description:
                        'What is wrong with the experiment. Set when `status` is `unhealthy`. The results endpoint has the numbers behind each one under `result.health`: `sample-ratio-mismatch` in `srm`, `multiple-exposures` in `multipleExposures`, `low-power` in `power`, `covariate-imbalance` in `covariateImbalance`, `mixed-cluster-assignment` in `cluster.mixedAssignment` and `units-in-multiple-clusters` in `cluster.unitsInMultipleClusters`.',
                    },
                  ),
                ),
                erroredMetricIds: Type.Optional(
                  Type.Array(Type.String(), {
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
  { ref: 'ExperimentWithEnhancedStatus', additionalProperties: false },
)

export type ExperimentWithEnhancedStatus = Static<typeof ExperimentWithEnhancedStatusSchema>

export const VisualChangesetSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    urlPatterns: Type.Array(
      Type.Object(
        {
          include: Type.Optional(Type.Boolean()),
          type: Type.Union([Type.Literal('simple'), Type.Literal('regex')]),
          pattern: Type.String(),
        },
        { additionalProperties: false },
      ),
    ),
    editorUrl: Type.String(),
    experiment: Type.Optional(Type.String()),
    contextualBandit: Type.Optional(Type.String()),
    visualChanges: Type.Array(
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          css: Type.Optional(Type.String()),
          js: Type.Optional(Type.String()),
          variation: Type.String(),
          domMutations: Type.Array(
            Type.Object(
              {
                selector: Type.String(),
                action: Type.Union([
                  Type.Literal('append'),
                  Type.Literal('set'),
                  Type.Literal('remove'),
                ]),
                attribute: Type.String(),
                value: Type.Optional(Type.String()),
                parentSelector: Type.Optional(Type.String()),
                insertBeforeSelector: Type.Optional(Type.String()),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'VisualChangeset', additionalProperties: false },
)

export type VisualChangeset = Static<typeof VisualChangesetSchema>

export const MetricSchema = Type.Object(
  {
    id: Type.String(),
    managedBy: Type.Union(
      [Type.Literal(''), Type.Literal('api'), Type.Literal('config'), Type.Literal('admin')],
      {
        description:
          'Where this metric must be managed from. If not set (empty string), it can be managed from anywhere.',
      },
    ),
    dateCreated: Type.String(),
    dateUpdated: Type.String(),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    datasourceId: Type.String(),
    name: Type.String(),
    description: Type.String({ maxLength: 10000 }),
    type: Type.Union([
      Type.Literal('binomial'),
      Type.Literal('count'),
      Type.Literal('duration'),
      Type.Literal('revenue'),
    ]),
    tags: Type.Array(Type.String()),
    projects: Type.Array(Type.String()),
    archived: Type.Boolean(),
    behavior: Type.Object(
      {
        goal: Type.Union([Type.Literal('increase'), Type.Literal('decrease')]),
        cappingSettings: Type.Optional(
          Type.Object(
            {
              type: Type.Union([
                Type.Literal('none'),
                Type.Literal('absolute'),
                Type.Literal('percentile'),
              ]),
              value: Type.Optional(
                Type.Number({
                  description:
                    'When type is absolute, this is the absolute value. When type is percentile, this is the percentile value (from 0.0 to 1.0).',
                }),
              ),
              ignoreZeros: Type.Optional(
                Type.Boolean({
                  description:
                    'If true and capping is `percentile`, zeros will be ignored when calculating the percentile.',
                }),
              ),
            },
            { additionalProperties: false, description: 'Controls how outliers are handled' },
          ),
        ),
        cap: Type.Optional(Type.Number({ deprecated: true })),
        capping: Type.Optional(
          Type.Union(
            [Type.Union([Type.Literal('absolute'), Type.Literal('percentile')]), Type.Null()],
            { deprecated: true },
          ),
        ),
        capValue: Type.Optional(Type.Number({ deprecated: true })),
        windowSettings: Type.Object(
          {
            type: Type.Union([
              Type.Literal('none'),
              Type.Literal('conversion'),
              Type.Literal('lookback'),
            ]),
            delayValue: Type.Optional(
              Type.Number({
                description: 'Wait this long after experiment exposure before counting conversions',
              }),
            ),
            delayUnit: Type.Optional(
              Type.Union([
                Type.Literal('minutes'),
                Type.Literal('hours'),
                Type.Literal('days'),
                Type.Literal('weeks'),
              ]),
            ),
            windowValue: Type.Optional(Type.Number()),
            windowUnit: Type.Optional(
              Type.Union([
                Type.Literal('minutes'),
                Type.Literal('hours'),
                Type.Literal('days'),
                Type.Literal('weeks'),
              ]),
            ),
          },
          {
            additionalProperties: false,
            description: 'Controls the conversion window for the metric',
          },
        ),
        priorSettings: Type.Optional(
          Type.Object(
            {
              override: Type.Boolean({
                description:
                  'If false, the organization default settings will be used instead of the other settings in this object',
              }),
              proper: Type.Boolean({
                description:
                  'If true, the `mean` and `stddev` will be used, otherwise we will use an improper flat prior.',
              }),
              mean: Type.Number({
                description:
                  'The mean of the prior distribution of relative effects in proportion terms (e.g. 0.01 is 1%)',
              }),
              stddev: Type.Number({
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
        conversionWindowStart: Type.Optional(Type.Number({ deprecated: true })),
        conversionWindowEnd: Type.Optional(Type.Number({ deprecated: true })),
        riskThresholdSuccess: Type.Number({
          description: 'No longer used. Always the default value.',
          deprecated: true,
        }),
        riskThresholdDanger: Type.Number({
          description: 'No longer used. Always the default value.',
          deprecated: true,
        }),
        minPercentChange: Type.Number(),
        maxPercentChange: Type.Number(),
        minSampleSize: Type.Number(),
        targetMDE: Type.Number(),
      },
      { additionalProperties: false },
    ),
    sql: Type.Optional(
      Type.Object(
        {
          identifierTypes: Type.Array(Type.String()),
          conversionSQL: Type.String(),
          userAggregationSQL: Type.String(),
          denominatorMetricId: Type.String(),
        },
        { additionalProperties: false },
      ),
    ),
    sqlBuilder: Type.Optional(
      Type.Object(
        {
          identifierTypeColumns: Type.Array(
            Type.Object(
              { identifierType: Type.String(), columnName: Type.String() },
              { additionalProperties: false },
            ),
          ),
          tableName: Type.String(),
          valueColumnName: Type.String(),
          timestampColumnName: Type.String(),
          conditions: Type.Array(
            Type.Object(
              { column: Type.String(), operator: Type.String(), value: Type.String() },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    mixpanel: Type.Optional(
      Type.Object(
        {
          eventName: Type.String(),
          eventValue: Type.String(),
          userAggregation: Type.String(),
          conditions: Type.Array(
            Type.Object(
              { property: Type.String(), operator: Type.String(), value: Type.String() },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'Metric', additionalProperties: false },
)

export type Metric = Static<typeof MetricSchema>

export const MetricUsageSchema = Type.Object(
  {
    metricId: Type.String({ description: 'The metric ID' }),
    error: Type.Optional(
      Type.String({
        description:
          'Set when the metric does not exist or the caller has no permission to read it.',
      }),
    ),
    experiments: Type.Optional(
      Type.Array(
        Type.Object(
          {
            experimentId: Type.String({ description: 'The experiment ID' }),
            experimentStatus: Type.Union(
              [Type.Literal('draft'), Type.Literal('running'), Type.Literal('stopped')],
              { description: 'The current status of the experiment' },
            ),
            lastSnapshotAttempt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
              description: 'The last time a snapshot was attempted for this experiment',
            }),
          },
          { additionalProperties: false },
        ),
        { description: 'List of experiments using this metric' },
      ),
    ),
    lastSnapshotAttempt: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description: 'The most recent snapshot attempt across all experiments using this metric',
      }),
    ),
  },
  { ref: 'MetricUsage', additionalProperties: false },
)

export type MetricUsage = Static<typeof MetricUsageSchema>

export const SegmentSchema = Type.Object(
  {
    id: Type.String(),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    datasourceId: Type.String(),
    identifierType: Type.String(),
    name: Type.String(),
    description: Type.Optional(Type.String({ maxLength: 10000 })),
    query: Type.Optional(Type.String()),
    dateCreated: Type.String(),
    dateUpdated: Type.String(),
    managedBy: Type.Optional(
      Type.Union([Type.Literal(''), Type.Literal('api'), Type.Literal('config')], {
        description:
          'Where this segment must be managed from. If not set (empty string), it can be managed from anywhere.',
      }),
    ),
    type: Type.Optional(Type.Union([Type.Literal('SQL'), Type.Literal('FACT')])),
    factTableId: Type.Optional(Type.String()),
    filters: Type.Optional(Type.Array(Type.String())),
    projects: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'Segment', additionalProperties: false },
)

export type Segment = Static<typeof SegmentSchema>

export const DimensionSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String(),
    dateUpdated: Type.String(),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    datasourceId: Type.String(),
    identifierType: Type.String(),
    name: Type.String(),
    description: Type.Optional(Type.String({ maxLength: 10000 })),
    query: Type.String(),
    timing: Type.Optional(
      Type.Union(
        [Type.Literal('none'), Type.Literal('rowTimestamp'), Type.Literal('validityRange')],
        {
          description:
            "What the query returns and how the value at a unit's first exposure is resolved. `none` (default): one value per unit, resolved with MAX(value). `rowTimestamp`: timestamped rows; the query also returns a `timestamp` column and the latest row at or before first exposure is used. `validityRange`: validity ranges; the query also returns `start_timestamp` and `end_timestamp` (NULL = still valid) columns and the row valid at first exposure is used. Only supported for SQL Data Sources.",
        },
      ),
    ),
    nullLabel: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'Label used in experiment results for units with no dimension value. Leave empty to use the default null label.',
      }),
    ),
    managedBy: Type.Optional(
      Type.Union([Type.Literal(''), Type.Literal('api'), Type.Literal('config')], {
        description:
          'Where this dimension must be managed from. If not set (empty string), it can be managed from anywhere.',
      }),
    ),
  },
  { ref: 'Dimension', additionalProperties: false },
)

export type Dimension = Static<typeof DimensionSchema>

export const ProjectSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    description: Type.Optional(Type.String({ maxLength: 10000 })),
    publicId: Type.Optional(
      Type.String({
        description:
          'URL-safe slug used in SDK payload metadata. Auto-generated from name if not provided.',
      }),
    ),
    restrictAccess: Type.Optional(
      Type.Boolean({
        description:
          'When true, only members with an explicit role on this Project (directly or via a team) can access it. Members with the manageTeam permission retain access.',
      }),
    ),
    allowTargeting: Type.Optional(
      Type.Boolean({
        description:
          'Whether Feature Flags owned by other Projects may add this Project to their Targeting Projects. Defaults to true. Turning it off blocks new targeting (and All Projects); existing targeting is kept.',
      }),
    ),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          statsEngine: Type.Optional(Type.String()),
          confidenceLevel: Type.Optional(Type.Number()),
          pValueThreshold: Type.Optional(Type.Number()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'Project', additionalProperties: false },
)

export type Project = Static<typeof ProjectSchema>

export const EnvironmentSchema = Type.Object(
  {
    id: Type.String(),
    description: Type.String(),
    toggleOnList: Type.Boolean(),
    defaultState: Type.Boolean(),
    projects: Type.Array(Type.String()),
    parent: Type.Optional(Type.String()),
    isProduction: Type.Boolean(),
  },
  { ref: 'Environment', additionalProperties: false },
)

export type Environment = Static<typeof EnvironmentSchema>

export const AttributeSchema = Type.Object(
  {
    property: Type.String(),
    datatype: Type.Union([
      Type.Literal('boolean'),
      Type.Literal('string'),
      Type.Literal('number'),
      Type.Literal('secureString'),
      Type.Literal('enum'),
      Type.Literal('string[]'),
      Type.Literal('number[]'),
      Type.Literal('secureString[]'),
    ]),
    description: Type.Optional(Type.String()),
    hashAttribute: Type.Optional(Type.Boolean()),
    archived: Type.Optional(Type.Boolean()),
    enum: Type.Optional(
      Type.String({
        description:
          "Comma-separated list of allowed values. Required for the 'enum' datatype. For array datatypes (string[], number[], secureString[]) it optionally restricts the list to these values. Ignored for all other datatypes.",
      }),
    ),
    format: Type.Optional(
      Type.Union([
        Type.Literal(''),
        Type.Literal('version'),
        Type.Literal('date'),
        Type.Literal('isoCountryCode'),
      ]),
    ),
    projects: Type.Optional(Type.Array(Type.String())),
    tags: Type.Optional(Type.Array(Type.String())),
    customFields: Type.Optional(
      Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
    ),
  },
  { ref: 'Attribute', additionalProperties: false },
)

export type Attribute = Static<typeof AttributeSchema>

export const SdkConnectionSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    name: Type.String(),
    organization: Type.String(),
    languages: Type.Array(Type.String()),
    sdkVersion: Type.Optional(Type.String()),
    environment: Type.String(),
    project: Type.String({
      description:
        "Use 'projects' instead. This is only for backwards compatibility and contains the first project only.",
    }),
    projects: Type.Optional(Type.Array(Type.String())),
    encryptPayload: Type.Boolean(),
    encryptionKey: Type.String(),
    includeVisualExperiments: Type.Optional(Type.Boolean()),
    includeDraftExperiments: Type.Optional(Type.Boolean()),
    includeDraftExperimentRefs: Type.Optional(
      Type.Boolean({
        description:
          'When true, experiment-ref rules linked to draft experiments are included in feature definitions. Off by default.',
      }),
    ),
    includeExperimentNames: Type.Optional(Type.Boolean()),
    includeRedirectExperiments: Type.Optional(Type.Boolean()),
    allowCustomJs: Type.Optional(Type.Boolean()),
    allowCrossOriginRedirects: Type.Optional(Type.Boolean()),
    includeRuleIds: Type.Optional(Type.Boolean()),
    includeProjectIdInMetadata: Type.Optional(Type.Boolean()),
    includeCustomFieldsInMetadata: Type.Optional(Type.Boolean()),
    allowedCustomFieldsInMetadata: Type.Optional(Type.Array(Type.String())),
    includeTagsInMetadata: Type.Optional(Type.Boolean()),
    includeExperimentScheduleInMetadata: Type.Optional(Type.Boolean()),
    tracesEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Send SDK evaluation traces to GrowthBook. Only available to organizations with tracing enabled.',
      }),
    ),
    key: Type.String(),
    proxyEnabled: Type.Boolean(),
    proxyHost: Type.String(),
    proxySigningKey: Type.String(),
    sseEnabled: Type.Optional(Type.Boolean()),
    hashSecureAttributes: Type.Optional(Type.Boolean()),
    remoteEvalEnabled: Type.Optional(Type.Boolean()),
    savedGroupReferencesEnabled: Type.Optional(
      Type.Boolean({ description: 'Deprecated. Use `savedGroupFormat`.' }),
    ),
    savedGroupFormat: Type.Optional(
      Type.Union(
        [Type.Literal('inline'), Type.Literal('referencesV1'), Type.Literal('referencesV2')],
        {
          description:
            "How Saved Groups are written into this connection's payload. `referencesV2` needs an SDK version that supports it; the payload steps down to `referencesV1` if not.",
        },
      ),
    ),
    includeReferencedPrerequisites: Type.Optional(Type.Boolean()),
    archived: Type.Optional(
      Type.Boolean({
        description:
          'An archived connection serves no payload. A connection must be archived before it can be deleted.',
      }),
    ),
  },
  { ref: 'SdkConnection', additionalProperties: false },
)

export type SdkConnection = Static<typeof SdkConnectionSchema>

export const SdkConnectionRevisionReviewSchema = Type.Object(
  {
    id: Type.String(),
    userId: Type.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    decision: Type.Union([
      Type.Literal('approve'),
      Type.Literal('request-changes'),
      Type.Literal('comment'),
    ]),
    comment: Type.Optional(Type.String()),
    stale: Type.Optional(
      Type.Boolean({
        description:
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
      }),
    ),
    dateCreated: Type.String({ format: 'date-time' }),
    user: Type.Optional(EventUserSchema),
  },
  { ref: 'SdkConnectionRevisionReview', additionalProperties: false },
)

export type SdkConnectionRevisionReview = Static<typeof SdkConnectionRevisionReviewSchema>

export const SdkConnectionRevisionActivityLogEntrySchema = Type.Object(
  {
    id: Type.String(),
    userId: Type.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    action: Type.Union([
      Type.Literal('created'),
      Type.Literal('updated'),
      Type.Literal('reviewed'),
      Type.Literal('approved'),
      Type.Literal('requested-changes'),
      Type.Literal('commented'),
      Type.Literal('review-requested'),
      Type.Literal('review-retracted'),
      Type.Literal('merged'),
      Type.Literal('discarded'),
      Type.Literal('reopened'),
      Type.Literal('recalled'),
      Type.Literal('scheduled-publish'),
      Type.Literal('scheduled-publish-updated'),
      Type.Literal('scheduled-publish-canceled'),
      Type.Literal('merge-recovered'),
    ]),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proposedChangesSnapshot: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object(
            {
              op: Type.Literal('add'),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
              value: Type.Any(),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            { op: Type.Literal('remove'), path: Type.String({ pattern: '^\\/[^/]+$' }) },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('replace'),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
              value: Type.Any(),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('move'),
              from: Type.String({ pattern: '^\\/[^/]+$' }),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('copy'),
              from: Type.String({ pattern: '^\\/[^/]+$' }),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('test'),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
              value: Type.Any(),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    targetSnapshot: Type.Optional(Type.Any()),
    dateCreated: Type.String({ format: 'date-time' }),
    user: Type.Optional(EventUserSchema),
  },
  { ref: 'SdkConnectionRevisionActivityLogEntry', additionalProperties: false },
)

export type SdkConnectionRevisionActivityLogEntry = Static<
  typeof SdkConnectionRevisionActivityLogEntrySchema
>

export const SdkConnectionRevisionSettingsSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    eventTracker: Type.Optional(Type.String()),
    languages: Type.Array(Type.String()),
    sdkVersion: Type.Optional(Type.String()),
    environment: Type.String(),
    projects: Type.Array(Type.String()),
    encryptPayload: Type.Boolean(),
    hashSecureAttributes: Type.Optional(Type.Boolean()),
    includeVisualExperiments: Type.Optional(Type.Boolean()),
    includeDraftExperiments: Type.Optional(Type.Boolean()),
    includeDraftExperimentRefs: Type.Optional(Type.Boolean()),
    includeExperimentNames: Type.Optional(Type.Boolean()),
    includeRedirectExperiments: Type.Optional(Type.Boolean()),
    allowCustomJs: Type.Optional(Type.Boolean()),
    allowCrossOriginRedirects: Type.Optional(Type.Boolean()),
    includeRuleIds: Type.Optional(Type.Boolean()),
    includeProjectIdInMetadata: Type.Optional(Type.Boolean()),
    includeCustomFieldsInMetadata: Type.Optional(Type.Boolean()),
    allowedCustomFieldsInMetadata: Type.Optional(Type.Array(Type.String())),
    includeTagsInMetadata: Type.Optional(Type.Boolean()),
    includeExperimentScheduleInMetadata: Type.Optional(Type.Boolean()),
    remoteEvalEnabled: Type.Optional(Type.Boolean()),
    tracesEnabled: Type.Optional(Type.Boolean()),
    savedGroupReferencesEnabled: Type.Optional(Type.Boolean()),
    savedGroupFormat: Type.Optional(
      Type.Union([
        Type.Literal('inline'),
        Type.Literal('referencesV1'),
        Type.Literal('referencesV2'),
      ]),
    ),
    includeReferencedPrerequisites: Type.Optional(Type.Boolean()),
    proxyEnabled: Type.Optional(Type.Boolean()),
    proxyHost: Type.Optional(Type.String()),
    archived: Type.Optional(Type.Boolean()),
  },
  { ref: 'SdkConnectionRevisionSettings', additionalProperties: false },
)

export type SdkConnectionRevisionSettings = Static<typeof SdkConnectionRevisionSettingsSchema>

export const SdkConnectionRevisionWebhookSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    endpoint: Type.String(),
    httpMethod: Type.Union([
      Type.Literal('GET'),
      Type.Literal('PUT'),
      Type.Literal('POST'),
      Type.Literal('DELETE'),
      Type.Literal('PURGE'),
      Type.Literal('PATCH'),
    ]),
    headers: Type.Optional(
      Type.String({
        description:
          'JSON-encoded object of extra headers. Only returned by the read endpoints, to callers who can edit the webhook.',
      }),
    ),
    payloadFormat: Type.Optional(
      Type.Union([
        Type.Literal('standard'),
        Type.Literal('standard-no-payload'),
        Type.Literal('sdkPayload'),
        Type.Literal('edgeConfig'),
        Type.Literal('edgeConfigUnescaped'),
        Type.Literal('vercelNativeIntegration'),
        Type.Literal('none'),
      ]),
    ),
    payloadKey: Type.Optional(Type.String()),
    timeoutSeconds: Type.Optional(Type.Union([Type.Integer({ minimum: 1 }), Type.Null()])),
  },
  { ref: 'SdkConnectionRevisionWebhook', additionalProperties: false },
)

export type SdkConnectionRevisionWebhook = Static<typeof SdkConnectionRevisionWebhookSchema>

export const SdkConnectionRevisionSchema = Type.Object(
  {
    id: Type.String(),
    version: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    status: Type.Union([
      Type.Literal('draft'),
      Type.Literal('pending-review'),
      Type.Literal('approved'),
      Type.Literal('changes-requested'),
      Type.Literal('merged'),
      Type.Literal('discarded'),
    ]),
    authorId: Type.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    author: Type.Optional(EventUserSchema),
    contributors: Type.Optional(Type.Array(Type.String())),
    revertedFrom: Type.Optional(Type.String()),
    reviews: Type.Array(SdkConnectionRevisionReviewSchema),
    activityLog: Type.Array(SdkConnectionRevisionActivityLogEntrySchema),
    autoPublishOnApproval: Type.Optional(
      Type.Boolean({ description: 'Publish automatically the moment this revision is approved.' }),
    ),
    autoPublishEnabledBy: Type.Optional(
      Type.String({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      }),
    ),
    autoPublishEnabledByUser: Type.Optional(EventUserSchema),
    scheduledPublishAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
      }),
    ),
    scheduledPublishLockEdits: Type.Optional(
      Type.Boolean({ description: 'Content edits to this revision are frozen until it fires.' }),
    ),
    scheduledPublishLockOthers: Type.Optional(
      Type.Boolean({
        description:
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
      }),
    ),
    scheduledPublishBypassApproval: Type.Optional(
      Type.Boolean({
        description:
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
      }),
    ),
    scheduledPublishAttempts: Type.Optional(
      Type.Integer({
        description: 'How many times the poller has tried to publish this revision.',
      }),
    ),
    scheduledPublishLastError: Type.Optional(
      Type.String({ description: 'Why the most recent deferred-publish attempt failed.' }),
    ),
    scheduledPublishGaveUpAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      }),
    ),
    resolution: Type.Optional(
      Type.Object(
        {
          action: Type.Union([Type.Literal('merged'), Type.Literal('discarded')]),
          userId: Type.String({
            description:
              "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          }),
          user: Type.Optional(EventUserSchema),
          dateCreated: Type.String({ format: 'date-time' }),
        },
        { additionalProperties: false },
      ),
    ),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    baseSdkConnection: SdkConnectionRevisionSettingsSchema,
    proposedSdkConnection: SdkConnectionRevisionSettingsSchema,
    baseSdkWebhooks: Type.Array(SdkConnectionRevisionWebhookSchema, {
      description: 'The webhooks when the revision was created',
    }),
    proposedSdkWebhooks: Type.Array(SdkConnectionRevisionWebhookSchema, {
      description: "The webhooks with this revision's changes applied",
    }),
    proposedChanges: Type.Array(
      Type.Union([
        Type.Object(
          {
            op: Type.Literal('add'),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
            value: Type.Any(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          { op: Type.Literal('remove'), path: Type.String({ pattern: '^\\/[^/]+$' }) },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('replace'),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
            value: Type.Any(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('move'),
            from: Type.String({ pattern: '^\\/[^/]+$' }),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('copy'),
            from: Type.String({ pattern: '^\\/[^/]+$' }),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('test'),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
            value: Type.Any(),
          },
          { additionalProperties: false },
        ),
      ]),
      {
        description:
          'The raw JSON Patch ops. Most callers can read the `proposed*` fields instead.',
      },
    ),
  },
  { ref: 'SdkConnectionRevision', additionalProperties: false },
)

export type SdkConnectionRevision = Static<typeof SdkConnectionRevisionSchema>

export const DataSourceSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    type: Type.String(),
    name: Type.String(),
    description: Type.String({ maxLength: 10000 }),
    projectIds: Type.Array(Type.String()),
    eventTracker: Type.String(),
    identifierTypes: Type.Array(
      Type.Object(
        { id: Type.String(), description: Type.String({ maxLength: 10000 }) },
        { additionalProperties: false },
      ),
    ),
    assignmentQueries: Type.Array(
      Type.Object(
        {
          id: Type.String(),
          name: Type.String(),
          description: Type.String({ maxLength: 10000 }),
          identifierTypes: Type.Array(Type.String()),
          identifierType: Type.String({ deprecated: true }),
          sql: Type.String(),
          includesNameColumns: Type.Boolean(),
          dimensionColumns: Type.Array(Type.String()),
          projects: Type.Array(Type.String()),
          columnMapping: Type.Optional(
            Type.Object(
              {
                experimentIdColumn: Type.Optional(Type.String()),
                variationIdColumn: Type.Optional(Type.String()),
                timestampColumn: Type.Optional(Type.String()),
                userIdColumns: Type.Optional(
                  Type.Record(Type.String(), Type.String(), {
                    propertyNames: Type.String(),
                    description: 'Column for each identifier type, keyed by type',
                  }),
                ),
                experimentNameColumn: Type.Optional(Type.String()),
                variationNameColumn: Type.Optional(Type.String()),
              },
              {
                additionalProperties: false,
                description:
                  "The column `sql` returns for each role, where it isn't the canonical name (`experiment_id`, `variation_id`, `timestamp`, `experiment_name`, `variation_name`, or the identifier type's own name). Roles not listed use the canonical name.",
              },
            ),
          ),
          error: Type.Optional(
            Type.String({ description: 'Why the last validation of this query failed' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    identifierJoinQueries: Type.Array(
      Type.Object(
        { identifierTypes: Type.Array(Type.String()), sql: Type.String() },
        { additionalProperties: false },
      ),
    ),
    mixpanelSettings: Type.Optional(
      Type.Object(
        {
          viewedExperimentEventName: Type.String(),
          experimentIdProperty: Type.String(),
          variationIdProperty: Type.String(),
          extraUserIdProperty: Type.String(),
        },
        { additionalProperties: false },
      ),
    ),
    pipelineSettings: Type.Optional(
      Type.Object(
        {
          allowWriting: Type.Boolean({
            description: 'Let GrowthBook write temporary tables to speed up analysis',
          }),
          mode: Type.Union([Type.Literal('ephemeral'), Type.Literal('incremental')]),
          writeDatabase: Type.Optional(Type.String()),
          writeDataset: Type.String({ description: 'Schema (or dataset) to write tables to' }),
          unitsTableRetentionHours: Type.Number({ exclusiveMinimum: 0 }),
          unitsTableDeletion: Type.Optional(Type.Boolean()),
          includedExperimentIds: Type.Optional(Type.Array(Type.String())),
          excludedExperimentIds: Type.Optional(Type.Array(Type.String())),
          incrementalOptInExperimentIds: Type.Optional(Type.Array(Type.String())),
        },
        { additionalProperties: false },
      ),
    ),
    maxConcurrentQueries: Type.Optional(Type.Integer({ minimum: 0 })),
    queryCacheTTLMins: Type.Optional(Type.Integer({ minimum: 0 })),
  },
  { ref: 'DataSource', additionalProperties: false },
)

export type DataSource = Static<typeof DataSourceSchema>

export const PostgresConnectionSchema = Type.Object(
  {
    type: Type.Literal('postgres'),
    host: Type.String(),
    port: Type.Integer(),
    database: Type.String(),
    user: Type.String(),
    password: Type.String(),
    defaultSchema: Type.Optional(Type.String()),
    ssl: Type.Optional(Type.Boolean()),
    caCert: Type.Optional(Type.String()),
    clientCert: Type.Optional(Type.String()),
    clientKey: Type.Optional(Type.String()),
  },
  { ref: 'PostgresConnection', additionalProperties: false },
)

export type PostgresConnection = Static<typeof PostgresConnectionSchema>

export const RedshiftConnectionSchema = Type.Object(
  {
    type: Type.Literal('redshift'),
    host: Type.String(),
    port: Type.Integer(),
    database: Type.String(),
    user: Type.String(),
    password: Type.String(),
    defaultSchema: Type.Optional(Type.String()),
    ssl: Type.Optional(Type.Boolean()),
    caCert: Type.Optional(Type.String()),
    clientCert: Type.Optional(Type.String()),
    clientKey: Type.Optional(Type.String()),
  },
  { ref: 'RedshiftConnection', additionalProperties: false },
)

export type RedshiftConnection = Static<typeof RedshiftConnectionSchema>

export const VerticaConnectionSchema = Type.Object(
  {
    type: Type.Literal('vertica'),
    host: Type.String(),
    port: Type.Integer(),
    database: Type.String(),
    user: Type.String(),
    password: Type.String(),
    defaultSchema: Type.Optional(Type.String()),
    ssl: Type.Optional(Type.Boolean()),
    caCert: Type.Optional(Type.String()),
    clientCert: Type.Optional(Type.String()),
    clientKey: Type.Optional(Type.String()),
  },
  { ref: 'VerticaConnection', additionalProperties: false },
)

export type VerticaConnection = Static<typeof VerticaConnectionSchema>

export const MysqlConnectionSchema = Type.Object(
  {
    type: Type.Literal('mysql'),
    host: Type.String(),
    port: Type.Integer(),
    database: Type.String(),
    user: Type.String(),
    password: Type.String(),
    ssl: Type.Optional(Type.Boolean()),
    caCert: Type.Optional(Type.String()),
    clientCert: Type.Optional(Type.String()),
    clientKey: Type.Optional(Type.String()),
  },
  { ref: 'MysqlConnection', additionalProperties: false },
)

export type MysqlConnection = Static<typeof MysqlConnectionSchema>

export const MssqlConnectionSchema = Type.Object(
  {
    type: Type.Literal('mssql'),
    server: Type.String(),
    port: Type.Integer(),
    database: Type.String(),
    user: Type.String(),
    password: Type.String(),
    defaultSchema: Type.Optional(Type.String()),
    requestTimeout: Type.Optional(Type.Integer()),
    options: Type.Optional(
      Type.Object(
        {
          encrypt: Type.Optional(Type.Boolean()),
          trustServerCertificate: Type.Optional(Type.Boolean()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'MssqlConnection', additionalProperties: false },
)

export type MssqlConnection = Static<typeof MssqlConnectionSchema>

export const SnowflakeConnectionSchema = Type.Object(
  {
    type: Type.Literal('snowflake'),
    account: Type.String(),
    accessUrl: Type.Optional(Type.String()),
    username: Type.String(),
    password: Type.Optional(Type.String({ description: 'For `password` auth' })),
    database: Type.String(),
    schema: Type.String(),
    role: Type.Optional(Type.String()),
    warehouse: Type.Optional(Type.String()),
    authMethod: Type.Optional(
      Type.Union([
        Type.Literal('password'),
        Type.Literal('key-pair'),
        Type.Literal('workload-identity'),
      ]),
    ),
    privateKey: Type.Optional(Type.String()),
    privateKeyPassword: Type.Optional(Type.String()),
    workloadIdentityProvider: Type.Optional(
      Type.Union([Type.Literal('AWS'), Type.Literal('AZURE'), Type.Literal('GCP')]),
    ),
  },
  { ref: 'SnowflakeConnection', additionalProperties: false },
)

export type SnowflakeConnection = Static<typeof SnowflakeConnectionSchema>

export const BigQueryConnectionSchema = Type.Object(
  {
    type: Type.Literal('bigquery'),
    authType: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('json')], {
        description: "`auto` uses the server's own credentials: self-hosted only",
      }),
    ),
    projectId: Type.Optional(Type.String()),
    clientEmail: Type.Optional(Type.String()),
    privateKey: Type.Optional(Type.String()),
    apiEndpoint: Type.Optional(Type.String()),
    reservation: Type.Optional(Type.String()),
    defaultProject: Type.String(),
    defaultDataset: Type.String(),
  },
  { ref: 'BigQueryConnection', additionalProperties: false },
)

export type BigQueryConnection = Static<typeof BigQueryConnectionSchema>

export const AthenaConnectionSchema = Type.Object(
  {
    type: Type.Literal('athena'),
    authType: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('accessKey'), Type.Literal('assumeRole')], {
        description: "`auto` uses the server's own credentials: self-hosted only",
      }),
    ),
    accessKeyId: Type.Optional(Type.String()),
    secretAccessKey: Type.Optional(Type.String()),
    assumeRoleARN: Type.Optional(Type.String()),
    roleSessionName: Type.Optional(Type.String()),
    durationSeconds: Type.Optional(Type.Integer()),
    externalId: Type.Optional(Type.String()),
    region: Type.String(),
    database: Type.Optional(Type.String()),
    bucketUri: Type.String(),
    workGroup: Type.Optional(Type.String()),
    catalog: Type.Optional(Type.String()),
    resultReuseMaxAgeInMinutes: Type.Optional(Type.String()),
  },
  { ref: 'AthenaConnection', additionalProperties: false },
)

export type AthenaConnection = Static<typeof AthenaConnectionSchema>

export const PrestoConnectionSchema = Type.Object(
  {
    type: Type.Literal('presto'),
    engine: Type.Union([Type.Literal('presto'), Type.Literal('trino')]),
    authType: Type.Optional(
      Type.Union([
        Type.Literal('basicAuth'),
        Type.Literal('none'),
        Type.Literal('customAuth'),
        Type.Literal('kerberos'),
      ]),
    ),
    host: Type.String(),
    port: Type.Integer(),
    user: Type.Optional(Type.String({ description: 'Presto only' })),
    trinoUser: Type.Optional(Type.String({ description: 'Trino only' })),
    username: Type.Optional(Type.String({ description: 'For basicAuth' })),
    password: Type.Optional(Type.String({ description: 'For basicAuth' })),
    customAuth: Type.Optional(Type.String()),
    kerberosServicePrincipal: Type.Optional(Type.String()),
    kerberosClientPrincipal: Type.Optional(Type.String()),
    kerberosUser: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    catalog: Type.String(),
    schema: Type.String(),
    requestTimeout: Type.Optional(Type.Integer()),
    ssl: Type.Optional(Type.Boolean()),
    caCert: Type.Optional(Type.String()),
    clientCert: Type.Optional(Type.String()),
    clientKey: Type.Optional(Type.String()),
  },
  { ref: 'PrestoConnection', additionalProperties: false },
)

export type PrestoConnection = Static<typeof PrestoConnectionSchema>

export const DatabricksConnectionSchema = Type.Object(
  {
    type: Type.Literal('databricks'),
    authType: Type.Union([Type.Literal('pat'), Type.Literal('oauth-m2m')]),
    token: Type.Optional(Type.String({ description: 'For pat' })),
    oauthClientId: Type.Optional(Type.String({ description: 'For oauth-m2m' })),
    oauthClientSecret: Type.Optional(Type.String({ description: 'For oauth-m2m' })),
    host: Type.String(),
    port: Type.Integer(),
    path: Type.String(),
    catalog: Type.String(),
  },
  { ref: 'DatabricksConnection', additionalProperties: false },
)

export type DatabricksConnection = Static<typeof DatabricksConnectionSchema>

export const ClickHouseConnectionSchema = Type.Object(
  {
    type: Type.Literal('clickhouse'),
    url: Type.String(),
    port: Type.Integer(),
    username: Type.Optional(Type.String()),
    password: Type.String(),
    database: Type.String(),
    maxExecutionTime: Type.Optional(Type.Integer()),
    ssl: Type.Optional(Type.Boolean()),
    caCert: Type.Optional(Type.String()),
    clientCert: Type.Optional(Type.String()),
    clientKey: Type.Optional(Type.String()),
    caCertPath: Type.Optional(Type.String()),
    clientCertPath: Type.Optional(Type.String()),
    clientKeyPath: Type.Optional(Type.String()),
    clientCertChainPath: Type.Optional(
      Type.String({
        description:
          'The `*Path` fields read PEM files on the GrowthBook server: self-hosted with a single organization only',
      }),
    ),
  },
  { ref: 'ClickHouseConnection', additionalProperties: false },
)

export type ClickHouseConnection = Static<typeof ClickHouseConnectionSchema>

export const MixpanelConnectionSchema = Type.Object(
  {
    type: Type.Literal('mixpanel'),
    username: Type.String(),
    secret: Type.String(),
    projectId: Type.String(),
    server: Type.Optional(Type.Union([Type.Literal('standard'), Type.Literal('eu')])),
  },
  { ref: 'MixpanelConnection', additionalProperties: false },
)

export type MixpanelConnection = Static<typeof MixpanelConnectionSchema>

export const AdobeExperiencePlatformQueryServiceConnectionSchema = Type.Object(
  {
    type: Type.Literal('adobe_experience_platform_query_service'),
    host: Type.String(),
    port: Type.Integer(),
    database: Type.String(),
    username: Type.String(),
    technicalAccountId: Type.String(),
    credential: Type.String(),
  },
  { ref: 'AdobeExperiencePlatformQueryServiceConnection', additionalProperties: false },
)

export type AdobeExperiencePlatformQueryServiceConnection = Static<
  typeof AdobeExperiencePlatformQueryServiceConnectionSchema
>

export const InformationSchemaSchema = Type.Object(
  {
    id: Type.String(),
    datasourceId: Type.String(),
    status: Type.Union([Type.Literal('PENDING'), Type.Literal('COMPLETE')]),
    error: Type.Optional(
      Type.Object(
        {
          errorType: Type.Union([
            Type.Literal('generic'),
            Type.Literal('not_supported'),
            Type.Literal('missing_params'),
          ]),
          message: Type.String(),
        },
        { additionalProperties: false },
      ),
    ),
    databases: Type.Array(
      Type.Object(
        {
          databaseName: Type.String(),
          path: Type.Optional(Type.String()),
          dateCreated: Type.String({ format: 'date-time' }),
          dateUpdated: Type.String({ format: 'date-time' }),
          schemas: Type.Array(
            Type.Object(
              {
                schemaName: Type.String(),
                path: Type.Optional(Type.String()),
                dateCreated: Type.String({ format: 'date-time' }),
                dateUpdated: Type.String({ format: 'date-time' }),
                tables: Type.Array(
                  Type.Object(
                    {
                      tableName: Type.String(),
                      path: Type.Optional(Type.String()),
                      id: Type.String(),
                      numOfColumns: Type.Number(),
                      dateCreated: Type.String({ format: 'date-time' }),
                      dateUpdated: Type.String({ format: 'date-time' }),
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
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
  },
  { ref: 'InformationSchema', additionalProperties: false },
)

export type InformationSchema = Static<typeof InformationSchemaSchema>

export const VisualEditorCbExperimentStubSchema = Type.Object(
  {
    id: Type.String(),
    trackingKey: Type.String(),
    name: Type.String(),
    status: Type.String(),
    project: Type.String(),
    hashAttribute: Type.String(),
    hashVersion: Type.Literal(2),
    type: Type.Literal('contextual-bandit'),
    variations: Type.Array(
      Type.Object(
        {
          variationId: Type.String(),
          key: Type.String(),
          name: Type.String(),
          description: Type.String(),
          status: Type.Optional(
            Type.Union([
              Type.Literal('active'),
              Type.Literal('pending'),
              Type.Literal('deactivated'),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'VisualEditorCbExperimentStub', additionalProperties: false },
)

export type VisualEditorCbExperimentStub = Static<typeof VisualEditorCbExperimentStubSchema>

export const SavedGroupSchema = Type.Object(
  {
    id: Type.String(),
    type: Type.Union([Type.Literal('condition'), Type.Literal('list'), Type.Literal('remote')]),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    name: Type.String(),
    owner: Type.Optional(
      Type.String({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    condition: Type.Optional(
      Type.String({
        description: "When type = 'condition', this is the JSON-encoded condition for the group",
      }),
    ),
    attributeKey: Type.Optional(
      Type.String({
        description:
          "When type = 'list' or 'remote', this is the attribute key the group is based on",
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description: "When type = 'list', this is the list of values for the attribute key",
      }),
    ),
    description: Type.Optional(Type.String({ maxLength: 10000 })),
    projects: Type.Optional(Type.Array(Type.String())),
    archived: Type.Optional(Type.Boolean()),
    useEmptyListGroup: Type.Optional(Type.Boolean()),
    currentUploadVersion: Type.Optional(
      Type.Integer({
        description:
          "When type = 'remote', the version of the upload the group uses. Absent when it uses none.",
      }),
    ),
    currentUpload: Type.Optional(
      Type.Union(
        [
          Type.Object(
            {
              version: Type.Integer(),
              dateCreated: Type.String({ format: 'date-time' }),
              numeric: Type.Boolean({
                description:
                  "Whether the group's attribute is a number. Loaders store number IDs in their shortest form, String(Number(id)).",
              }),
            },
            { additionalProperties: false },
          ),
          Type.Null(),
        ],
        {
          description:
            "When type = 'remote', the upload whose IDs the group uses, or null if it has none. Loaders load this version.",
        },
      ),
    ),
  },
  { ref: 'SavedGroup', additionalProperties: false },
)

export type SavedGroup = Static<typeof SavedGroupSchema>

export const SavedGroupRevisionReviewSchema = Type.Object(
  {
    id: Type.String(),
    userId: Type.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    decision: Type.Union([
      Type.Literal('approve'),
      Type.Literal('request-changes'),
      Type.Literal('comment'),
    ]),
    comment: Type.Optional(Type.String()),
    stale: Type.Optional(
      Type.Boolean({
        description:
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
      }),
    ),
    dateCreated: Type.String({ format: 'date-time' }),
    user: Type.Optional(EventUserSchema),
  },
  { ref: 'SavedGroupRevisionReview', additionalProperties: false },
)

export type SavedGroupRevisionReview = Static<typeof SavedGroupRevisionReviewSchema>

export const SavedGroupRevisionActivityLogEntrySchema = Type.Object(
  {
    id: Type.String(),
    userId: Type.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    action: Type.Union([
      Type.Literal('created'),
      Type.Literal('updated'),
      Type.Literal('reviewed'),
      Type.Literal('approved'),
      Type.Literal('requested-changes'),
      Type.Literal('commented'),
      Type.Literal('review-requested'),
      Type.Literal('review-retracted'),
      Type.Literal('merged'),
      Type.Literal('discarded'),
      Type.Literal('reopened'),
      Type.Literal('recalled'),
      Type.Literal('scheduled-publish'),
      Type.Literal('scheduled-publish-updated'),
      Type.Literal('scheduled-publish-canceled'),
      Type.Literal('merge-recovered'),
    ]),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proposedChangesSnapshot: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object(
            {
              op: Type.Literal('add'),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
              value: Type.Any(),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            { op: Type.Literal('remove'), path: Type.String({ pattern: '^\\/[^/]+$' }) },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('replace'),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
              value: Type.Any(),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('move'),
              from: Type.String({ pattern: '^\\/[^/]+$' }),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('copy'),
              from: Type.String({ pattern: '^\\/[^/]+$' }),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('test'),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
              value: Type.Any(),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    targetSnapshot: Type.Optional(Type.Any()),
    dateCreated: Type.String({ format: 'date-time' }),
    user: Type.Optional(EventUserSchema),
  },
  { ref: 'SavedGroupRevisionActivityLogEntry', additionalProperties: false },
)

export type SavedGroupRevisionActivityLogEntry = Static<
  typeof SavedGroupRevisionActivityLogEntrySchema
>

export const SavedGroupRevisionSchema = Type.Object(
  {
    id: Type.String(),
    version: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    status: Type.Union([
      Type.Literal('draft'),
      Type.Literal('pending-review'),
      Type.Literal('approved'),
      Type.Literal('changes-requested'),
      Type.Literal('merged'),
      Type.Literal('discarded'),
    ]),
    authorId: Type.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    author: Type.Optional(EventUserSchema),
    authorEmail: Type.Optional(Type.String()),
    contributors: Type.Optional(Type.Array(Type.String())),
    revertedFrom: Type.Optional(Type.String()),
    reviews: Type.Array(SavedGroupRevisionReviewSchema),
    activityLog: Type.Array(SavedGroupRevisionActivityLogEntrySchema),
    autoPublishOnApproval: Type.Optional(
      Type.Boolean({ description: 'Publish automatically the moment this revision is approved.' }),
    ),
    autoPublishEnabledBy: Type.Optional(
      Type.String({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      }),
    ),
    autoPublishEnabledByUser: Type.Optional(EventUserSchema),
    scheduledPublishAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
      }),
    ),
    scheduledPublishLockEdits: Type.Optional(
      Type.Boolean({ description: 'Content edits to this revision are frozen until it fires.' }),
    ),
    scheduledPublishLockOthers: Type.Optional(
      Type.Boolean({
        description:
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
      }),
    ),
    scheduledPublishBypassApproval: Type.Optional(
      Type.Boolean({
        description:
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
      }),
    ),
    scheduledPublishAttempts: Type.Optional(
      Type.Integer({
        description: 'How many times the poller has tried to publish this revision.',
      }),
    ),
    scheduledPublishLastError: Type.Optional(
      Type.String({ description: 'Why the most recent deferred-publish attempt failed.' }),
    ),
    scheduledPublishGaveUpAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      }),
    ),
    resolution: Type.Optional(
      Type.Object(
        {
          action: Type.Union([Type.Literal('merged'), Type.Literal('discarded')]),
          userId: Type.String({
            description:
              "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          }),
          user: Type.Optional(EventUserSchema),
          dateCreated: Type.String({ format: 'date-time' }),
        },
        { additionalProperties: false },
      ),
    ),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    baseSavedGroup: SavedGroupSchema,
    proposedSavedGroup: SavedGroupSchema,
    proposedChanges: Type.Array(
      Type.Union([
        Type.Object(
          {
            op: Type.Literal('add'),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
            value: Type.Any(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          { op: Type.Literal('remove'), path: Type.String({ pattern: '^\\/[^/]+$' }) },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('replace'),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
            value: Type.Any(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('move'),
            from: Type.String({ pattern: '^\\/[^/]+$' }),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('copy'),
            from: Type.String({ pattern: '^\\/[^/]+$' }),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('test'),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
            value: Type.Any(),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
  },
  { ref: 'SavedGroupRevision', additionalProperties: false },
)

export type SavedGroupRevision = Static<typeof SavedGroupRevisionSchema>

export const SavedGroupReferenceResourceSchema = Type.Object(
  { id: Type.String(), name: Type.Optional(Type.String()), project: Type.Optional(Type.String()) },
  { ref: 'SavedGroupReferenceResource', additionalProperties: false },
)

export type SavedGroupReferenceResource = Static<typeof SavedGroupReferenceResourceSchema>

export const SavedGroupReferencesSchema = Type.Object(
  {
    features: Type.Array(SavedGroupReferenceResourceSchema),
    experiments: Type.Array(
      Type.Object(
        {
          id: Type.String(),
          name: Type.Optional(Type.String()),
          project: Type.Optional(Type.String()),
          projects: Type.Optional(Type.Array(Type.String())),
        },
        { additionalProperties: false },
      ),
    ),
    contextualBandits: Type.Array(SavedGroupReferenceResourceSchema),
    interleavings: Type.Array(SavedGroupReferenceResourceSchema),
    savedGroups: Type.Array(
      Type.Object(
        {
          id: Type.String(),
          groupName: Type.Optional(Type.String()),
          projects: Type.Optional(Type.Array(Type.String())),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'SavedGroupReferences', additionalProperties: false },
)

export type SavedGroupReferences = Static<typeof SavedGroupReferencesSchema>

export const SavedGroupUploadSchema = Type.Object(
  {
    savedGroupId: Type.String(),
    version: Type.Integer(),
    fileName: Type.Union([
      Type.String({ description: "The uploaded file's original name, if it was given" }),
      Type.Null(),
    ]),
    size: Type.Integer({ description: 'File size in bytes' }),
    sha256: Type.Union([
      Type.String({
        description:
          "Hex SHA-256 of the file, set once it's validated. Null if it isn't validated yet, or wasn't read in full.",
      }),
      Type.Null(),
    ]),
    dateCreated: Type.String({ format: 'date-time' }),
    createdBy: Type.String({
      description:
        'Who uploaded it: a user ID, or an API key ID (`key_…`) for a key acting as itself',
    }),
    status: Type.Union(
      [
        Type.Object({ type: Type.Literal('pending') }, { additionalProperties: false }),
        Type.Object(
          {
            type: Type.Literal('valid'),
            idCount: Type.Integer({
              minimum: 0,
              description: 'IDs in the file, before removing duplicates',
            }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            type: Type.Literal('invalid'),
            invalidLineCount: Type.Integer({ minimum: 0 }),
            errors: Type.Array(Type.String({ maxLength: 500 }), {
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
    loads: Type.Array(
      Type.Object(
        {
          storeId: Type.String({
            minLength: 1,
            maxLength: 100,
            description:
              "The data store's ID, such as `redis-us-east`, set in the loader's config. Loaders sharing a store (such as one Redis) use the same ID. Shown in the UI.",
          }),
          status: Type.Union(
            [
              Type.Object({ type: Type.Literal('loading') }, { additionalProperties: false }),
              Type.Object(
                {
                  type: Type.Literal('loaded'),
                  rowCount: Type.Integer({ minimum: 0, description: 'Unique IDs loaded' }),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  type: Type.Literal('invalid'),
                  invalidLineCount: Type.Integer({ minimum: 0 }),
                  errors: Type.Array(Type.String({ maxLength: 500 }), {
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
              Type.Object(
                {
                  type: Type.Literal('failed'),
                  error: Type.String({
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
          dateUpdated: Type.String({ format: 'date-time' }),
        },
        { additionalProperties: false },
      ),
      { description: "Each data store's latest report on loading this upload" },
    ),
  },
  { ref: 'SavedGroupUpload', additionalProperties: false },
)

export type SavedGroupUpload = Static<typeof SavedGroupUploadSchema>

export const ConstantSchema = Type.Object(
  {
    id: Type.String(),
    key: Type.String({ description: 'Stable reference handle; used as `@const:key` in values' }),
    name: Type.String(),
    type: Type.Union([Type.Literal('string'), Type.Literal('json')]),
    owner: Type.Optional(
      Type.String({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The default value (raw string for `string` constants, JSON-encoded for `json` constants)',
      }),
    ),
    environmentValues: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description:
          'Per-environment value overrides (environment id → value). Falls back to `value` when an environment is absent.',
      }),
    ),
    description: Type.Optional(Type.String({ maxLength: 10000 })),
    project: Type.Optional(
      Type.String({ description: 'The project this constant belongs to (empty = all projects)' }),
    ),
    archived: Type.Optional(Type.Boolean()),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
  },
  { ref: 'Constant', additionalProperties: false },
)

export type Constant = Static<typeof ConstantSchema>

export const ConstantRevisionReviewSchema = Type.Object(
  {
    id: Type.String(),
    userId: Type.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    decision: Type.Union([
      Type.Literal('approve'),
      Type.Literal('request-changes'),
      Type.Literal('comment'),
    ]),
    comment: Type.Optional(Type.String()),
    stale: Type.Optional(
      Type.Boolean({
        description:
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
      }),
    ),
    dateCreated: Type.String({ format: 'date-time' }),
    user: Type.Optional(EventUserSchema),
  },
  { ref: 'ConstantRevisionReview', additionalProperties: false },
)

export type ConstantRevisionReview = Static<typeof ConstantRevisionReviewSchema>

export const ConstantRevisionActivityLogEntrySchema = Type.Object(
  {
    id: Type.String(),
    userId: Type.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    action: Type.Union([
      Type.Literal('created'),
      Type.Literal('updated'),
      Type.Literal('reviewed'),
      Type.Literal('approved'),
      Type.Literal('requested-changes'),
      Type.Literal('commented'),
      Type.Literal('review-requested'),
      Type.Literal('review-retracted'),
      Type.Literal('merged'),
      Type.Literal('discarded'),
      Type.Literal('reopened'),
      Type.Literal('recalled'),
      Type.Literal('scheduled-publish'),
      Type.Literal('scheduled-publish-updated'),
      Type.Literal('scheduled-publish-canceled'),
      Type.Literal('merge-recovered'),
    ]),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proposedChangesSnapshot: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object(
            {
              op: Type.Literal('add'),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
              value: Type.Any(),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            { op: Type.Literal('remove'), path: Type.String({ pattern: '^\\/[^/]+$' }) },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('replace'),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
              value: Type.Any(),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('move'),
              from: Type.String({ pattern: '^\\/[^/]+$' }),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('copy'),
              from: Type.String({ pattern: '^\\/[^/]+$' }),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('test'),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
              value: Type.Any(),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    targetSnapshot: Type.Optional(Type.Any()),
    dateCreated: Type.String({ format: 'date-time' }),
    user: Type.Optional(EventUserSchema),
  },
  { ref: 'ConstantRevisionActivityLogEntry', additionalProperties: false },
)

export type ConstantRevisionActivityLogEntry = Static<typeof ConstantRevisionActivityLogEntrySchema>

export const ConstantRevisionSchema = Type.Object(
  {
    id: Type.String(),
    version: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    status: Type.Union([
      Type.Literal('draft'),
      Type.Literal('pending-review'),
      Type.Literal('approved'),
      Type.Literal('changes-requested'),
      Type.Literal('merged'),
      Type.Literal('discarded'),
    ]),
    authorId: Type.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    author: Type.Optional(EventUserSchema),
    authorEmail: Type.Optional(Type.String()),
    contributors: Type.Optional(Type.Array(Type.String())),
    revertedFrom: Type.Optional(Type.String()),
    reviews: Type.Array(ConstantRevisionReviewSchema),
    activityLog: Type.Array(ConstantRevisionActivityLogEntrySchema),
    autoPublishOnApproval: Type.Optional(
      Type.Boolean({ description: 'Publish automatically the moment this revision is approved.' }),
    ),
    autoPublishEnabledBy: Type.Optional(
      Type.String({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      }),
    ),
    autoPublishEnabledByUser: Type.Optional(EventUserSchema),
    scheduledPublishAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
      }),
    ),
    scheduledPublishLockEdits: Type.Optional(
      Type.Boolean({ description: 'Content edits to this revision are frozen until it fires.' }),
    ),
    scheduledPublishLockOthers: Type.Optional(
      Type.Boolean({
        description:
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
      }),
    ),
    scheduledPublishBypassApproval: Type.Optional(
      Type.Boolean({
        description:
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
      }),
    ),
    scheduledPublishAttempts: Type.Optional(
      Type.Integer({
        description: 'How many times the poller has tried to publish this revision.',
      }),
    ),
    scheduledPublishLastError: Type.Optional(
      Type.String({ description: 'Why the most recent deferred-publish attempt failed.' }),
    ),
    scheduledPublishGaveUpAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      }),
    ),
    resolution: Type.Optional(
      Type.Object(
        {
          action: Type.Union([Type.Literal('merged'), Type.Literal('discarded')]),
          userId: Type.String({
            description:
              "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          }),
          user: Type.Optional(EventUserSchema),
          dateCreated: Type.String({ format: 'date-time' }),
        },
        { additionalProperties: false },
      ),
    ),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    baseConstant: ConstantSchema,
    proposedConstant: ConstantSchema,
    proposedChanges: Type.Array(
      Type.Union([
        Type.Object(
          {
            op: Type.Literal('add'),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
            value: Type.Any(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          { op: Type.Literal('remove'), path: Type.String({ pattern: '^\\/[^/]+$' }) },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('replace'),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
            value: Type.Any(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('move'),
            from: Type.String({ pattern: '^\\/[^/]+$' }),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('copy'),
            from: Type.String({ pattern: '^\\/[^/]+$' }),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('test'),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
            value: Type.Any(),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
  },
  { ref: 'ConstantRevision', additionalProperties: false },
)

export type ConstantRevision = Static<typeof ConstantRevisionSchema>

export const ConstantReferencesSchema = Type.Object(
  {
    features: Type.Array(
      Type.Object(
        {
          id: Type.String(),
          name: Type.Optional(Type.String()),
          project: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    constants: Type.Array(
      Type.Object(
        {
          id: Type.String(),
          key: Type.String(),
          name: Type.String(),
          project: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'ConstantReferences', additionalProperties: false },
)

export type ConstantReferences = Static<typeof ConstantReferencesSchema>

export const ConfigSchema = Type.Object(
  {
    id: Type.String(),
    key: Type.String({ description: 'Stable reference handle; used as `@config:key` in values' }),
    name: Type.String(),
    owner: Type.Optional(
      Type.String({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'The `key` of the config this one inherits from (lineage parent — the primary spine). Synthesized into `$extends` at resolution time and never stored in `value`.',
      }),
    ),
    extends: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Additional composition bases (config `key`s) layered on top of `parent`, in precedence order (later overrides earlier; all override `parent`; this config's own keys win last). Like `parent`, set via this field — never via a `@config:` entry in `value`.",
      }),
    ),
    value: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        propertyNames: Type.String(),
        description:
          "This config's own base value as a JSON object (its declared fields only — inherited fields are layered in at resolution time, not stored here). Per-environment/project variants are expressed via `scopedOverrides`, not here.",
      }),
    ),
    scopedOverrides: Type.Optional(
      Type.Array(
        Type.Object(
          {
            config: Type.String({
              description:
                'The `key` of the flavor config (a child config) whose value patches this config when the scope matches.',
            }),
            environments: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Environment ids this entry applies to. Empty/omitted = any environment.',
              }),
            ),
            projects: Type.Optional(
              Type.Array(Type.String(), {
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
    scopedConfig: Type.Optional(
      Type.Object(
        {
          parent: Type.String({ description: 'The base config this one is a scoped override of.' }),
          environments: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Environments this override applies to (empty/absent = every environment).',
            }),
          ),
          projects: Type.Optional(
            Type.Array(Type.String(), {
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
    description: Type.Optional(Type.String({ maxLength: 10000 })),
    project: Type.Optional(
      Type.String({ description: 'The project this config belongs to (empty = all projects)' }),
    ),
    archived: Type.Optional(Type.Boolean()),
    schema: Type.Optional(
      Type.Object(
        {
          type: Type.Literal('json-schema'),
          value: Type.Record(Type.String(), Type.Any(), {
            propertyNames: Type.String(),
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
    extensible: Type.Optional(
      Type.Boolean({
        description:
          "Whether this config family permits extra keys beyond the declared fields (child configs, feature rules, ad-hoc overrides). Only the root config's flag applies. Absent = inherit the org default.",
      }),
    ),
    invariants: Type.Optional(
      Type.Array(
        Type.Object(
          {
            name: Type.String({ maxLength: 128, description: 'Unique name for the rule.' }),
            rule: Type.Record(Type.String(), Type.Any(), {
              propertyNames: Type.String(),
              description:
                "A mongo condition (mongrule) boolean expression over the config's fields.",
            }),
            message: Type.String({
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
    locked: Type.Optional(
      Type.Boolean({
        description:
          'Whether this Config is locked to a published revision. Drafts can still be created and edited while locked, but no change can be published until a user with Bypass draft approvals access unlocks it.',
      }),
    ),
    experimentGuard: Type.Optional(
      Type.Boolean({
        description:
          'Whether the experiment guard is enabled. When enabled, publishing a value used by a running experiment returns a warning that must be acknowledged with `ignoreWarnings: true`. Disabling the guard requires Bypass draft approvals access.',
      }),
    ),
    lockedRevision: Type.Optional(
      Type.Object(
        { id: Type.String(), version: Type.Number() },
        {
          additionalProperties: false,
          description:
            'The pinned published revision (present only when `locked`). Fetch it via `GET /configs-revisions/:key/:version` for a value guaranteed not to disappear or mutate — use it to pin reproducible builds.',
        },
      ),
    ),
    lockedBy: Type.Optional(
      Type.String({
        description:
          "Who locked the config: a member's user ID, or an API key's ID when it acted as itself",
      }),
    ),
    dateLocked: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the config was locked (when `locked`).',
      }),
    ),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
  },
  { ref: 'Config', additionalProperties: false },
)

export type Config = Static<typeof ConfigSchema>

export const ConfigSchemaSourceSchema = Type.Union(
  [
    Type.Object(
      {
        type: Type.Literal('json-schema'),
        value: Type.Record(Type.String(), Type.Any(), {
          propertyNames: Type.String(),
          description: 'A JSON Schema document (an object).',
        }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        type: Type.Literal('typescript'),
        value: Type.String({ description: 'TypeScript source — an interface or object type.' }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        type: Type.Literal('protobuf'),
        value: Type.String({ description: 'Protobuf (proto3) source — a `message` definition.' }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        type: Type.Literal('python'),
        value: Type.String({ description: 'Python source — a Pydantic `BaseModel` class.' }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        type: Type.Literal('go'),
        value: Type.String({ description: 'Go source — a `struct` definition.' }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        type: Type.Literal('rust'),
        value: Type.String({ description: 'Rust source — a serde `struct` definition.' }),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'ConfigSchemaSource' },
)

export type ConfigSchemaSource = Static<typeof ConfigSchemaSourceSchema>

export const ConfigSchemaWarningSchema = Type.Object(
  {
    code: Type.Union([
      Type.Literal('dropped-declaration'),
      Type.Literal('non-object-root'),
      Type.Literal('unresolved-type'),
      Type.Literal('unsupported-member'),
      Type.Literal('redundant-declaration'),
      Type.Literal('undeclared-rule-field'),
      Type.Literal('inferred-field'),
    ]),
    message: Type.String(),
    path: Type.Optional(Type.String()),
  },
  { ref: 'ConfigSchemaWarning', additionalProperties: false },
)

export type ConfigSchemaWarning = Static<typeof ConfigSchemaWarningSchema>

export const ConfigRevisionReviewSchema = Type.Object(
  {
    id: Type.String(),
    userId: Type.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    decision: Type.Union([
      Type.Literal('approve'),
      Type.Literal('request-changes'),
      Type.Literal('comment'),
    ]),
    comment: Type.Optional(Type.String()),
    stale: Type.Optional(
      Type.Boolean({
        description:
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
      }),
    ),
    dateCreated: Type.String({ format: 'date-time' }),
    user: Type.Optional(EventUserSchema),
  },
  { ref: 'ConfigRevisionReview', additionalProperties: false },
)

export type ConfigRevisionReview = Static<typeof ConfigRevisionReviewSchema>

export const ConfigRevisionActivityLogEntrySchema = Type.Object(
  {
    id: Type.String(),
    userId: Type.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    action: Type.Union([
      Type.Literal('created'),
      Type.Literal('updated'),
      Type.Literal('reviewed'),
      Type.Literal('approved'),
      Type.Literal('requested-changes'),
      Type.Literal('commented'),
      Type.Literal('review-requested'),
      Type.Literal('review-retracted'),
      Type.Literal('merged'),
      Type.Literal('discarded'),
      Type.Literal('reopened'),
      Type.Literal('recalled'),
      Type.Literal('scheduled-publish'),
      Type.Literal('scheduled-publish-updated'),
      Type.Literal('scheduled-publish-canceled'),
      Type.Literal('merge-recovered'),
    ]),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proposedChangesSnapshot: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object(
            {
              op: Type.Literal('add'),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
              value: Type.Any(),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            { op: Type.Literal('remove'), path: Type.String({ pattern: '^\\/[^/]+$' }) },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('replace'),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
              value: Type.Any(),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('move'),
              from: Type.String({ pattern: '^\\/[^/]+$' }),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('copy'),
              from: Type.String({ pattern: '^\\/[^/]+$' }),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              op: Type.Literal('test'),
              path: Type.String({ pattern: '^\\/[^/]+$' }),
              value: Type.Any(),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    targetSnapshot: Type.Optional(Type.Any()),
    dateCreated: Type.String({ format: 'date-time' }),
    user: Type.Optional(EventUserSchema),
  },
  { ref: 'ConfigRevisionActivityLogEntry', additionalProperties: false },
)

export type ConfigRevisionActivityLogEntry = Static<typeof ConfigRevisionActivityLogEntrySchema>

export const ConfigRevisionSchema = Type.Object(
  {
    id: Type.String(),
    version: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    status: Type.Union([
      Type.Literal('draft'),
      Type.Literal('pending-review'),
      Type.Literal('approved'),
      Type.Literal('changes-requested'),
      Type.Literal('merged'),
      Type.Literal('discarded'),
    ]),
    authorId: Type.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    author: Type.Optional(EventUserSchema),
    authorEmail: Type.Optional(Type.String()),
    contributors: Type.Optional(Type.Array(Type.String())),
    revertedFrom: Type.Optional(Type.String()),
    reviews: Type.Array(ConfigRevisionReviewSchema),
    activityLog: Type.Array(ConfigRevisionActivityLogEntrySchema),
    autoPublishOnApproval: Type.Optional(
      Type.Boolean({ description: 'Publish automatically the moment this revision is approved.' }),
    ),
    autoPublishEnabledBy: Type.Optional(
      Type.String({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      }),
    ),
    autoPublishEnabledByUser: Type.Optional(EventUserSchema),
    scheduledPublishAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
      }),
    ),
    scheduledPublishLockEdits: Type.Optional(
      Type.Boolean({ description: 'Content edits to this revision are frozen until it fires.' }),
    ),
    scheduledPublishLockOthers: Type.Optional(
      Type.Boolean({
        description:
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
      }),
    ),
    scheduledPublishBypassApproval: Type.Optional(
      Type.Boolean({
        description:
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
      }),
    ),
    scheduledPublishAttempts: Type.Optional(
      Type.Integer({
        description: 'How many times the poller has tried to publish this revision.',
      }),
    ),
    scheduledPublishLastError: Type.Optional(
      Type.String({ description: 'Why the most recent deferred-publish attempt failed.' }),
    ),
    scheduledPublishGaveUpAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      }),
    ),
    resolution: Type.Optional(
      Type.Object(
        {
          action: Type.Union([Type.Literal('merged'), Type.Literal('discarded')]),
          userId: Type.String({
            description:
              "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          }),
          user: Type.Optional(EventUserSchema),
          dateCreated: Type.String({ format: 'date-time' }),
        },
        { additionalProperties: false },
      ),
    ),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    baseConfig: ConfigSchema,
    proposedConfig: ConfigSchema,
    proposedChanges: Type.Array(
      Type.Union([
        Type.Object(
          {
            op: Type.Literal('add'),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
            value: Type.Any(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          { op: Type.Literal('remove'), path: Type.String({ pattern: '^\\/[^/]+$' }) },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('replace'),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
            value: Type.Any(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('move'),
            from: Type.String({ pattern: '^\\/[^/]+$' }),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('copy'),
            from: Type.String({ pattern: '^\\/[^/]+$' }),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            op: Type.Literal('test'),
            path: Type.String({ pattern: '^\\/[^/]+$' }),
            value: Type.Any(),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
  },
  { ref: 'ConfigRevision', additionalProperties: false },
)

export type ConfigRevision = Static<typeof ConfigRevisionSchema>

export const ConfigReferencesSchema = Type.Object(
  {
    features: Type.Array(
      Type.Object(
        {
          id: Type.String(),
          name: Type.Optional(Type.String()),
          project: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    constants: Type.Array(
      Type.Object(
        {
          id: Type.String(),
          key: Type.String(),
          name: Type.String(),
          project: Type.Optional(Type.String()),
          isConfig: Type.Optional(Type.Boolean()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'ConfigReferences', additionalProperties: false },
)

export type ConfigReferences = Static<typeof ConfigReferencesSchema>

export const ConfigKeyUsageSchema = Type.Object(
  {
    familyKeys: Type.Array(Type.String()),
    implementations: Type.Array(
      Type.Object(
        {
          featureId: Type.String(),
          project: Type.Optional(Type.String()),
          location: Type.Union([Type.Literal('defaultValue'), Type.Literal('rule')]),
          ruleType: Type.Optional(Type.String()),
          ruleId: Type.Optional(Type.String()),
          experimentId: Type.Optional(Type.String()),
          experimentName: Type.Optional(Type.String()),
          experimentStatus: Type.Optional(Type.String()),
          variationId: Type.Optional(Type.String()),
          configKey: Type.String(),
          relation: Type.Optional(
            Type.Union([
              Type.Literal('self'),
              Type.Literal('ancestor'),
              Type.Literal('descendant'),
              Type.Literal('other'),
            ]),
          ),
          keys: Type.Array(Type.String()),
          state: Type.Union([Type.Literal('live'), Type.Literal('draft')]),
          revisionVersion: Type.Optional(Type.Number()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'ConfigKeyUsage', additionalProperties: false },
)

export type ConfigKeyUsage = Static<typeof ConfigKeyUsageSchema>

export const ConfigLineageSchema = Type.Object(
  {
    root: Type.String({ description: 'The key of the family root (the topmost ancestor).' }),
    target: Type.String({ description: "The requested config's key." }),
    ancestors: Type.Array(Type.String(), {
      description: "The target's ancestor keys, root-first, ending at its immediate parent.",
    }),
    descendants: Type.Array(Type.String(), {
      description: 'Keys of every config that descends from the target.',
    }),
    nodes: Type.Array(
      Type.Object(
        {
          key: Type.String(),
          name: Type.String(),
          parent: Type.Union([
            Type.String({
              description: "The lineage parent's key (tree spine), or null for the family root.",
            }),
            Type.Null(),
          ]),
          extends: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Additional composition bases (mixin config keys) layered on top of `parent`. The tree shape follows `parent`/`depth`; these express composition beyond the parent/child spine.',
            }),
          ),
          project: Type.Optional(Type.String()),
          archived: Type.Boolean(),
          depth: Type.Integer({
            description: 'Distance from the family root along the `parent` spine (root is 0).',
          }),
          isTarget: Type.Boolean({ description: 'True for the requested config.' }),
          incompatibleFields: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Own value keys whose value no longer conforms to the effective (inherited) field type and must be fixed. Empty when all conform.',
            }),
          ),
          orphanedFields: Type.Optional(
            Type.Array(Type.String(), {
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
  { ref: 'ConfigLineage', additionalProperties: false },
)

export type ConfigLineage = Static<typeof ConfigLineageSchema>

export const ConfigSchemaVerifySchema = Type.Object(
  {
    inSync: Type.Boolean({
      description:
        "True when the supplied schema is canonically identical to the config's stored schema.",
    }),
    fingerprint: Type.String({
      description: "Canonical fingerprint of the config's stored schema.",
    }),
    incomingFingerprint: Type.String({
      description: 'Canonical fingerprint of the supplied schema.',
    }),
    drift: Type.Optional(
      Type.Object(
        {
          contract: Type.Array(
            Type.Object(
              {
                key: Type.String(),
                change: Type.Union([
                  Type.Literal('added'),
                  Type.Literal('removed'),
                  Type.Literal('changed'),
                ]),
              },
              { additionalProperties: false },
            ),
            {
              description:
                'Changes that alter what validates (type/enum/required/nullable/bounds/structure, or an added/removed field).',
            },
          ),
          docs: Type.Array(
            Type.Object(
              {
                key: Type.String(),
                change: Type.Union([
                  Type.Literal('added'),
                  Type.Literal('removed'),
                  Type.Literal('changed'),
                ]),
              },
              { additionalProperties: false },
            ),
            { description: 'Description-only changes (no effect on validation).' },
          ),
        },
        { additionalProperties: false, description: 'Present only when `inSync` is false.' },
      ),
    ),
    ancestorOwnedFields: Type.Optional(
      Type.Array(
        Type.Object(
          {
            key: Type.String(),
            ownedBy: Type.String({
              description: 'Key of the ancestor config that owns the field.',
            }),
            identical: Type.Boolean({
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
    warnings: Type.Optional(Type.Array(ConfigSchemaWarningSchema)),
  },
  { ref: 'ConfigSchemaVerify', additionalProperties: false },
)

export type ConfigSchemaVerify = Static<typeof ConfigSchemaVerifySchema>

export const ConfigSchemaExportSchema = Type.Object(
  {
    schema: ConfigSchemaSourceSchema,
    effective: Type.Boolean({
      description:
        "True when the schema includes inherited fields accumulated across the lineage; false when it is only this config's own fields.",
    }),
    additionalProperties: Type.Boolean({
      description: 'Whether the config family permits extra keys.',
    }),
  },
  { ref: 'ConfigSchemaExport', additionalProperties: false },
)

export type ConfigSchemaExport = Static<typeof ConfigSchemaExportSchema>

export const FeatureRevisionRefSchema = Type.Object(
  {
    entityType: Type.Literal('feature'),
    id: Type.String({ description: 'Feature Flag id.' }),
    version: Type.Integer({ description: 'Revision version to publish.' }),
  },
  { ref: 'FeatureRevisionRef', additionalProperties: false },
)

export type FeatureRevisionRef = Static<typeof FeatureRevisionRefSchema>

export const SavedGroupRevisionRefSchema = Type.Object(
  {
    entityType: Type.Literal('saved-group'),
    id: Type.String({ description: 'Saved Group id.' }),
    version: Type.Integer({ description: 'Revision version to publish.' }),
  },
  { ref: 'SavedGroupRevisionRef', additionalProperties: false },
)

export type SavedGroupRevisionRef = Static<typeof SavedGroupRevisionRefSchema>

export const ConfigRevisionRefSchema = Type.Object(
  {
    entityType: Type.Literal('config'),
    key: Type.String({ description: 'Config key.' }),
    version: Type.Integer({ description: 'Revision version to publish.' }),
  },
  { ref: 'ConfigRevisionRef', additionalProperties: false },
)

export type ConfigRevisionRef = Static<typeof ConfigRevisionRefSchema>

export const ConstantRevisionRefSchema = Type.Object(
  {
    entityType: Type.Literal('constant'),
    key: Type.String({ description: 'Constant key.' }),
    version: Type.Integer({ description: 'Revision version to publish.' }),
  },
  { ref: 'ConstantRevisionRef', additionalProperties: false },
)

export type ConstantRevisionRef = Static<typeof ConstantRevisionRefSchema>

export const SdkConnectionRevisionRefSchema = Type.Object(
  {
    entityType: Type.Literal('sdk-connection'),
    id: Type.String({ description: 'SDK Connection id.' }),
    version: Type.Integer({ description: 'Revision version to publish.' }),
  },
  { ref: 'SdkConnectionRevisionRef', additionalProperties: false },
)

export type SdkConnectionRevisionRef = Static<typeof SdkConnectionRevisionRefSchema>

export const RevisionIdRefSchema = Type.Object(
  {
    entityType: Type.Union([
      Type.Literal('feature'),
      Type.Literal('saved-group'),
      Type.Literal('config'),
      Type.Literal('constant'),
      Type.Literal('sdk-connection'),
    ]),
    revisionId: Type.String({
      description:
        'A revision id from this API or the revision webhooks (`rev_…` / `frev_…`). Alternative to identifier + version.',
    }),
  },
  { ref: 'RevisionIdRef', additionalProperties: false },
)

export type RevisionIdRef = Static<typeof RevisionIdRefSchema>

export const CustomHookSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    hook: Type.Union(
      [
        Type.Literal('validateFeature'),
        Type.Literal('validateFeatureRevision'),
        Type.Literal('validateConfig'),
        Type.Literal('validateConfigRevision'),
        Type.Literal('validateExperiment'),
        Type.Literal('validateSdkConnection'),
        Type.Literal('validateSdkConnectionRevision'),
      ],
      {
        description: 'Which save/publish event runs the hook (and which entity type it validates)',
      },
    ),
    code: Type.String({
      description:
        'JavaScript function body executed in the sandbox. Throw an Error to block the save; call `addWarning(msg)` for a soft warning.',
    }),
    enabled: Type.Boolean(),
    projects: Type.Array(Type.String(), {
      description:
        'Project ids the hook applies to (empty = all projects). Always empty for entity-scoped hooks.',
    }),
    entityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('feature'),
          Type.Literal('config'),
          Type.Literal('experiment'),
          Type.Literal('sdkConnection'),
        ],
        { description: 'Set (with entityId) to scope the hook to a single resource.' },
      ),
    ),
    entityId: Type.Optional(
      Type.String({
        description:
          'The scoped resource: a feature id, an experiment id, an SDK Connection id, or a config key. A config-scoped hook always runs for that config and every config that inherits from it (via parent/extends, transitively).',
      }),
    ),
    incrementalChangesOnly: Type.Optional(
      Type.Boolean({
        description:
          'When true, errors/warnings that already existed before the change being validated are suppressed',
      }),
    ),
    lastSuccess: Type.Optional(Type.String({ format: 'date-time' })),
    lastFailure: Type.Optional(Type.String({ format: 'date-time' })),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
  },
  { ref: 'CustomHook', additionalProperties: false },
)

export type CustomHook = Static<typeof CustomHookSchema>

export const OrganizationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The Growthbook unique identifier for the organization' }),
    ),
    externalId: Type.Optional(
      Type.String({
        description: 'An optional identifier that you use within your company for the organization',
      }),
    ),
    dateCreated: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the organization was created' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the organization' })),
    ownerEmail: Type.Optional(
      Type.String({ description: 'The email address of the organization owner' }),
    ),
  },
  { ref: 'Organization', additionalProperties: false },
)

export type Organization = Static<typeof OrganizationSchema>

export const FactTableColumnSchema = Type.Object(
  {
    column: Type.String({ description: 'The actual column name in the database/SQL query' }),
    datatype: Type.Union(
      [
        Type.Literal('number'),
        Type.Literal('string'),
        Type.Literal('date'),
        Type.Literal('boolean'),
        Type.Literal('json'),
        Type.Literal('binary'),
        Type.Literal('other'),
        Type.Literal(''),
      ],
      {
        description:
          "The column's data type (can be an override of the warehouse-reported datatype, for JSON string columns for example).",
      },
    ),
    dataTypeFromWarehouse: Type.Optional(
      Type.Union(
        [
          Type.Literal('number'),
          Type.Literal('string'),
          Type.Literal('date'),
          Type.Literal('boolean'),
          Type.Literal('json'),
          Type.Literal('binary'),
          Type.Literal('other'),
          Type.Literal(''),
        ],
        { description: 'The warehouse-reported datatype.', readOnly: true },
      ),
    ),
    numberFormat: Type.Optional(
      Type.Union([
        Type.Literal(''),
        Type.Literal('currency'),
        Type.Literal('time:seconds'),
        Type.Literal('time:milliseconds'),
        Type.Literal('memory:bytes'),
        Type.Literal('memory:kilobytes'),
      ]),
    ),
    jsonFields: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
          {
            datatype: Type.Optional(
              Type.Union([
                Type.Literal('number'),
                Type.Literal('string'),
                Type.Literal('date'),
                Type.Literal('boolean'),
                Type.Literal('json'),
                Type.Literal('binary'),
                Type.Literal('other'),
                Type.Literal(''),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
        {
          propertyNames: Type.String(),
          description: 'For JSON columns, defines the structure of nested fields',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Display name for the column (can be different from the actual column name)',
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 10000, description: 'What the column contains.' }),
    ),
    alwaysInlineFilter: Type.Optional(
      Type.Boolean({
        description: 'Whether this column should always be included as an inline filter in queries',
        default: false,
      }),
    ),
    conditionalInlineFilters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description:
          'Value -> additional column to prompt for when a metric filters this column to that value, e.g. {"Page View": "path", "Modal Open": "properties.modalType"}. Requires alwaysInlineFilter.',
      }),
    ),
    deleted: Type.Optional(Type.Boolean({ default: false })),
    isAutoSliceColumn: Type.Optional(
      Type.Boolean({
        description:
          'Whether this column can be used for auto slice analysis. This is an enterprise feature.',
        default: false,
      }),
    ),
    autoSlices: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Specific slices to automatically analyze for this column.',
      }),
    ),
    lockedAutoSlices: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Locked slices that are protected from automatic updates. These will always be included in the slice levels even if they're not in the top values query results.",
      }),
    ),
    isVirtual: Type.Optional(
      Type.Boolean({
        description:
          "Whether this is a virtual (computed) column defined by a SQL expression rather than detected from the fact table SQL. Can be set when creating a column, but a column's origin cannot be changed afterwards — sending a value that contradicts an existing column is rejected.",
        default: false,
      }),
    ),
    sql: Type.Optional(
      Type.String({
        description:
          'For virtual columns, the SQL expression that computes the column value. Only valid on a virtual column; when omitted from an update, the existing expression is preserved.',
      }),
    ),
    topValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The most common values for this column, sampled from the warehouse to populate filter pickers and auto slices. Read-only.',
        readOnly: true,
      }),
    ),
    topValuesDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When topValues was last refreshed for this column.',
        readOnly: true,
      }),
    ),
    dateCreated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    dateUpdated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'FactTableColumn', additionalProperties: false },
)

export type FactTableColumn = Static<typeof FactTableColumnSchema>

export const FactTableSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.String({ maxLength: 10000 }),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    projects: Type.Array(Type.String()),
    tags: Type.Array(Type.String()),
    datasource: Type.String(),
    userIdTypes: Type.Array(Type.String()),
    userIdColumns: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description:
          'Maps an identifier type to the column holding it, for SQL that does not alias its columns to the identifier type names, e.g. `{"user_id": "userId"}`. May also be a single-level field path into a JSON column (`properties.userId`). Unmapped types use the identifier type name as the column name.',
      }),
    ),
    aggregatedFactTableSettings: Type.Optional(
      Type.Object(
        {
          idTypes: Type.Array(Type.String()),
          updateTime: Type.Object(
            { time: Type.String(), timezone: Type.String() },
            { additionalProperties: false },
          ),
          lookbackWindow: Type.Integer({ exclusiveMinimum: 0 }),
          restateChunkDays: Type.Optional(Type.Integer({ minimum: 1, maximum: 7 })),
        },
        {
          additionalProperties: false,
          description:
            'Settings for maintaining shared daily aggregated tables (a subset of userIdTypes plus the daily update time and restate lookback window) used to speed up CUPED. Requires the data pipeline (pipeline-mode) feature.',
        },
      ),
    ),
    sql: Type.String(),
    timestampColumn: Type.Optional(
      Type.String({
        description:
          'The column holding the event timestamp. Must be a date column on this fact table. Defaults to "timestamp" when unset.',
      }),
    ),
    eventName: Type.Optional(
      Type.String({ description: 'The event name used in SQL template variables' }),
    ),
    columns: Type.Optional(
      Type.Array(FactTableColumnSchema, {
        description: 'Array of column definitions for this fact table',
      }),
    ),
    columnsError: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Error message if there was an issue parsing the SQL schema',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    columnRefreshPending: Type.Optional(
      Type.Boolean({
        description:
          "True while the fact table's column schema is being detected in the background. While true, `columns` may be empty or incomplete and metrics referencing not-yet-detected columns cannot be created.",
      }),
    ),
    archived: Type.Optional(Type.Boolean()),
    autoSliceUpdatesEnabled: Type.Optional(
      Type.Boolean({
        description:
          "Whether Auto Slice values for this fact table's columns are refreshed automatically in the background.",
      }),
    ),
    managedBy: Type.Union(
      [Type.Literal(''), Type.Literal('api'), Type.Literal('admin'), Type.Literal('dbt')],
      {
        description:
          'Where this fact table must be managed from. If not set (empty string), it can be managed from anywhere.',
      },
    ),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
  },
  { ref: 'FactTable', additionalProperties: false },
)

export type FactTable = Static<typeof FactTableSchema>

export const FactTableColumnInputSchema = Type.Object(
  {
    column: Type.String({ description: 'The actual column name in the database/SQL query' }),
    datatype: Type.Optional(
      Type.Union(
        [
          Type.Literal('number'),
          Type.Literal('string'),
          Type.Literal('date'),
          Type.Literal('boolean'),
          Type.Literal('json'),
          Type.Literal('binary'),
          Type.Literal('other'),
          Type.Literal(''),
        ],
        {
          description:
            'The column\'s data type. Omit (or send "") to have it auto-detected from the SQL.',
        },
      ),
    ),
    numberFormat: Type.Optional(
      Type.Union([
        Type.Literal(''),
        Type.Literal('currency'),
        Type.Literal('time:seconds'),
        Type.Literal('time:milliseconds'),
        Type.Literal('memory:bytes'),
        Type.Literal('memory:kilobytes'),
      ]),
    ),
    jsonFields: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
          {
            datatype: Type.Optional(
              Type.Union([
                Type.Literal('number'),
                Type.Literal('string'),
                Type.Literal('date'),
                Type.Literal('boolean'),
                Type.Literal('json'),
                Type.Literal('binary'),
                Type.Literal('other'),
                Type.Literal(''),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
        {
          propertyNames: Type.String(),
          description: 'For JSON columns, defines the structure of nested fields',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Display name for the column (can be different from the actual column name)',
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 10000, description: 'What the column contains.' }),
    ),
    alwaysInlineFilter: Type.Optional(
      Type.Boolean({
        description: 'Whether this column should always be included as an inline filter in queries',
        default: false,
      }),
    ),
    conditionalInlineFilters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description:
          'Value -> additional column to prompt for when a metric filters this column to that value, e.g. {"Page View": "path", "Modal Open": "properties.modalType"}. Requires alwaysInlineFilter.',
      }),
    ),
    deleted: Type.Optional(Type.Boolean({ default: false })),
    isAutoSliceColumn: Type.Optional(
      Type.Boolean({
        description:
          'Whether this column can be used for auto slice analysis. This is an enterprise feature.',
        default: false,
      }),
    ),
    autoSlices: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Specific slices to automatically analyze for this column.',
      }),
    ),
    lockedAutoSlices: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Locked slices that are protected from automatic updates. These will always be included in the slice levels even if they're not in the top values query results.",
      }),
    ),
    isVirtual: Type.Optional(
      Type.Boolean({
        description:
          "Whether this is a virtual (computed) column defined by a SQL expression rather than detected from the fact table SQL. Can be set when creating a column, but a column's origin cannot be changed afterwards — sending a value that contradicts an existing column is rejected.",
        default: false,
      }),
    ),
    sql: Type.Optional(
      Type.String({
        description:
          'For virtual columns, the SQL expression that computes the column value. Only valid on a virtual column; when omitted from an update, the existing expression is preserved.',
      }),
    ),
  },
  { ref: 'FactTableColumnInput', additionalProperties: false },
)

export type FactTableColumnInput = Static<typeof FactTableColumnInputSchema>

export const FactTableFilterSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.String({ maxLength: 10000 }),
    value: Type.String(),
    managedBy: Type.Union([Type.Literal(''), Type.Literal('api')], {
      description:
        'Where this fact table filter must be managed from. If not set (empty string), it can be managed from anywhere.',
    }),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
  },
  { ref: 'FactTableFilter', additionalProperties: false },
)

export type FactTableFilter = Static<typeof FactTableFilterSchema>

export const AggregatedFactTableSchema = Type.Object(
  {
    idType: Type.String({ description: 'The id type this aggregated table is keyed by' }),
    status: Type.Union(
      [
        Type.Literal('running'),
        Type.Literal('error'),
        Type.Literal('pending'),
        Type.Literal('active'),
      ],
      {
        description:
          'Materialization status: `pending` (not yet built), `running` (a refresh is in progress), `active` (materialized and queryable), or `error` (the last run failed).',
      },
    ),
    tableFullName: Type.Union([
      Type.String({
        description: 'Fully-qualified warehouse table name, or null if it has not been created yet',
      }),
      Type.Null(),
    ]),
    firstEventDate: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'Earliest event date covered by the materialized data',
    }),
    lastEventDate: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'Latest event date covered by the materialized data',
    }),
    lastMaxTimestamp: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description:
        'Event-time high-water mark; the next incremental refresh appends events after this timestamp',
    }),
    lastError: Type.Union([
      Type.String({ description: 'Error message from the last failed run, if any' }),
      Type.Null(),
    ]),
    dateUpdated: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When the aggregation metadata was last updated',
    }),
    pendingRestate: Type.Boolean({
      description:
        'Whether the next run will be forced to drop and rebuild the table instead of appending incrementally',
    }),
    pendingRestateReason: Type.Union(
      [Type.Union([Type.Literal('incomplete-write'), Type.Literal('schema-drift')]), Type.Null()],
      { description: 'Why a restate is pending, if `pendingRestate` is true' },
    ),
  },
  { ref: 'AggregatedFactTable', additionalProperties: false },
)

export type AggregatedFactTable = Static<typeof AggregatedFactTableSchema>

export const AggregatedTableRefreshTriggerSchema = Type.Object(
  {
    idType: Type.String({ description: 'The id type this refresh targets' }),
    runId: Type.Union([
      Type.String({
        description:
          'The id of the run, set when status is started or failed and null when skipped.',
      }),
      Type.Null(),
    ]),
    status: Type.Union([Type.Literal('started'), Type.Literal('failed'), Type.Literal('skipped')], {
      description: 'Whether a refresh was started, failed to be created, or was skipped',
    }),
    reason: Type.Union(
      [
        Type.Union([
          Type.Literal('already-in-progress'),
          Type.Literal('datasource-not-found'),
          Type.Literal('pipeline-not-configured'),
          Type.Literal('unsupported-datasource'),
          Type.Literal('no-eligible-metrics'),
        ]),
        Type.Null(),
      ],
      { description: 'Why the refresh was skipped, when status is skipped.' },
    ),
    error: Type.Union([
      Type.String({ description: 'The error message when status is failed; null otherwise.' }),
      Type.Null(),
    ]),
  },
  { ref: 'AggregatedTableRefreshTrigger', additionalProperties: false },
)

export type AggregatedTableRefreshTrigger = Static<typeof AggregatedTableRefreshTriggerSchema>

export const AggregatedTableRunSummarySchema = Type.Object(
  {
    id: Type.String({ description: 'The run id (e.g. aftr_...)' }),
    idType: Type.String({ description: 'The id type this run materialized' }),
    mode: Type.Union([Type.Literal('incremental'), Type.Literal('restate')], {
      description: 'Whether this run appended new data or rebuilt the table',
    }),
    status: Type.Union(
      [
        Type.Literal('queued'),
        Type.Literal('running'),
        Type.Literal('failed'),
        Type.Literal('partially-succeeded'),
        Type.Literal('succeeded'),
      ],
      { description: 'Overall run status derived from its warehouse queries' },
    ),
    runStarted: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When query execution began',
    }),
    dateCreated: Type.String({
      format: 'date-time',
      description: 'When the run record was created',
    }),
    finishedAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When the run finished, or null if still in progress',
    }),
    error: Type.Union([
      Type.String({ description: 'Error message when the run failed' }),
      Type.Null(),
    ]),
    queryIds: Type.Array(Type.String(), {
      description:
        'Warehouse query ids for this run; poll each via GET /queries/{id} for per-query status',
    }),
  },
  { ref: 'AggregatedTableRunSummary', additionalProperties: false },
)

export type AggregatedTableRunSummary = Static<typeof AggregatedTableRunSummarySchema>

export const AggregatedTableRunSchema = Type.Object(
  {
    id: Type.String({ description: 'The run id (e.g. aftr_...)' }),
    idType: Type.String({ description: 'The id type this run materialized' }),
    mode: Type.Union([Type.Literal('incremental'), Type.Literal('restate')], {
      description: 'Whether this run appended new data or rebuilt the table',
    }),
    status: Type.Union(
      [
        Type.Literal('queued'),
        Type.Literal('running'),
        Type.Literal('failed'),
        Type.Literal('partially-succeeded'),
        Type.Literal('succeeded'),
      ],
      { description: 'Overall run status derived from its warehouse queries' },
    ),
    runStarted: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When query execution began',
    }),
    dateCreated: Type.String({
      format: 'date-time',
      description: 'When the run record was created',
    }),
    finishedAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When the run finished, or null if still in progress',
    }),
    error: Type.Union([
      Type.String({ description: 'Error message when the run failed' }),
      Type.Null(),
    ]),
    queryIds: Type.Array(Type.String(), {
      description:
        'Warehouse query ids for this run; poll each via GET /queries/{id} for per-query status',
    }),
    factTableId: Type.String(),
    datasourceId: Type.String(),
    result: Type.Union(
      [
        Type.Object(
          {
            lastMaxTimestamp: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
            firstEventDate: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
            lastEventDate: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          },
          { additionalProperties: false },
        ),
        Type.Null(),
      ],
      { description: 'Coverage written on success, or null while running/failed' },
    ),
  },
  { ref: 'AggregatedTableRun', additionalProperties: false },
)

export type AggregatedTableRun = Static<typeof AggregatedTableRunSchema>

export const FactMetricSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.String({ maxLength: 10000 }),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    projects: Type.Array(Type.String()),
    tags: Type.Array(Type.String()),
    datasource: Type.String(),
    metricType: Type.Union([
      Type.Literal('proportion'),
      Type.Literal('retention'),
      Type.Literal('mean'),
      Type.Literal('quantile'),
      Type.Literal('ratio'),
      Type.Literal('dailyParticipation'),
      Type.Literal('funnel'),
      Type.Literal('compound'),
    ]),
    numerator: Type.Optional(
      Type.Object(
        {
          factTableId: Type.String(),
          column: Type.String(),
          aggregation: Type.Optional(
            Type.Union([
              Type.Literal('sum'),
              Type.Literal('max'),
              Type.Literal('count distinct'),
              Type.Literal('hll merge'),
              Type.Literal('kll merge'),
            ]),
          ),
          filters: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Array of Fact Table Filter Ids. Deprecated, use rowFilters instead.',
              deprecated: true,
            }),
          ),
          inlineFilters: Type.Optional(
            Type.Record(Type.String(), Type.Array(Type.String()), {
              propertyNames: Type.String(),
              description:
                'Inline filters to apply to the fact table. Keys are column names, values are arrays of values to filter by. Deprecated, use rowFilters instead.',
              deprecated: true,
            }),
          ),
          rowFilters: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  operator: Type.Union([
                    Type.Literal('='),
                    Type.Literal('!='),
                    Type.Literal('>'),
                    Type.Literal('<'),
                    Type.Literal('>='),
                    Type.Literal('<='),
                    Type.Literal('between'),
                    Type.Literal('not_between'),
                    Type.Literal('in'),
                    Type.Literal('not_in'),
                    Type.Literal('is_null'),
                    Type.Literal('not_null'),
                    Type.Literal('is_true'),
                    Type.Literal('is_false'),
                    Type.Literal('contains'),
                    Type.Literal('not_contains'),
                    Type.Literal('matches_pattern'),
                    Type.Literal('not_matches_pattern'),
                    Type.Literal('starts_with'),
                    Type.Literal('ends_with'),
                    Type.Literal('sql_expr'),
                    Type.Literal('saved_filter'),
                  ]),
                  values: Type.Optional(
                    Type.Array(Type.String(), {
                      description:
                        'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                    }),
                  ),
                  column: Type.Optional(
                    Type.String({
                      description: 'Required for all operators except sql_expr and saved_filter.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              { description: 'Filters to apply to the rows of the fact table before aggregation.' },
            ),
          ),
          aggregateFilterColumn: Type.Optional(
            Type.String({
              description:
                "Column to use to filter users after aggregation. Either '$$count' of rows or the name of a numeric column that will be summed by user. Must specify `aggregateFilter` if using this. Only can be used with 'retention' and 'proportion' metrics.",
            }),
          ),
          aggregateFilter: Type.Optional(
            Type.String({
              description:
                "Simple comparison operator and value to apply after aggregation (e.g. '= 10' or '>= 1'). Requires `aggregateFilterColumn`.",
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    denominator: Type.Optional(
      Type.Object(
        {
          factTableId: Type.String(),
          column: Type.String(),
          filters: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Array of Fact Table Filter Ids. Deprecated, use rowFilters instead.',
              deprecated: true,
            }),
          ),
          inlineFilters: Type.Optional(
            Type.Record(Type.String(), Type.Array(Type.String()), {
              propertyNames: Type.String(),
              description:
                'Inline filters to apply to the fact table. Keys are column names, values are arrays of values to filter by. Deprecated, use rowFilters instead.',
              deprecated: true,
            }),
          ),
          rowFilters: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  operator: Type.Union([
                    Type.Literal('='),
                    Type.Literal('!='),
                    Type.Literal('>'),
                    Type.Literal('<'),
                    Type.Literal('>='),
                    Type.Literal('<='),
                    Type.Literal('between'),
                    Type.Literal('not_between'),
                    Type.Literal('in'),
                    Type.Literal('not_in'),
                    Type.Literal('is_null'),
                    Type.Literal('not_null'),
                    Type.Literal('is_true'),
                    Type.Literal('is_false'),
                    Type.Literal('contains'),
                    Type.Literal('not_contains'),
                    Type.Literal('matches_pattern'),
                    Type.Literal('not_matches_pattern'),
                    Type.Literal('starts_with'),
                    Type.Literal('ends_with'),
                    Type.Literal('sql_expr'),
                    Type.Literal('saved_filter'),
                  ]),
                  values: Type.Optional(
                    Type.Array(Type.String(), {
                      description:
                        'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                    }),
                  ),
                  column: Type.Optional(
                    Type.String({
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
    inverse: Type.Boolean({
      description: 'Set to true for things like Bounce Rate, where you want the metric to decrease',
    }),
    quantileSettings: Type.Optional(
      Type.Object(
        {
          type: Type.Union([Type.Literal('event'), Type.Literal('unit')], {
            description: 'Whether the quantile is over unit aggregations or raw event values',
          }),
          ignoreZeros: Type.Boolean({
            description: 'If true, zero values will be ignored when calculating the quantile',
          }),
          quantile: Type.Number({
            minimum: 0.001,
            maximum: 0.999,
            multipleOf: 0.001,
            description: 'The quantile value (from 0.001 to 0.999)',
          }),
          quantileEventCountColumn: Type.Optional(
            Type.String({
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
    funnelSettings: Type.Optional(
      Type.Object(
        {
          steps: Type.Array(
            Type.Object(
              {
                name: Type.String({ description: 'Display name for the funnel step' }),
                factTableId: Type.String({
                  description: 'The fact table this step draws events from',
                }),
                rowFilters: Type.Array(
                  Type.Object(
                    {
                      operator: Type.Union([
                        Type.Literal('='),
                        Type.Literal('!='),
                        Type.Literal('>'),
                        Type.Literal('<'),
                        Type.Literal('>='),
                        Type.Literal('<='),
                        Type.Literal('between'),
                        Type.Literal('not_between'),
                        Type.Literal('in'),
                        Type.Literal('not_in'),
                        Type.Literal('is_null'),
                        Type.Literal('not_null'),
                        Type.Literal('is_true'),
                        Type.Literal('is_false'),
                        Type.Literal('contains'),
                        Type.Literal('not_contains'),
                        Type.Literal('matches_pattern'),
                        Type.Literal('not_matches_pattern'),
                        Type.Literal('starts_with'),
                        Type.Literal('ends_with'),
                        Type.Literal('sql_expr'),
                        Type.Literal('saved_filter'),
                      ]),
                      values: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                        }),
                      ),
                      column: Type.Optional(
                        Type.String({
                          description:
                            'Required for all operators except sql_expr and saved_filter.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  { description: 'Filters that decide whether an event row counts as this step' },
                ),
                optional: Type.Boolean({
                  description:
                    'When true, this step still counts for its own conversion but does not anchor later steps. Later steps window off the nearest prior required step (or exposure, for experiment funnel metrics, when every prior step is optional).',
                }),
                conversionWindow: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        unit: Type.Union([
                          Type.Literal('weeks'),
                          Type.Literal('days'),
                          Type.Literal('hours'),
                          Type.Literal('minutes'),
                        ]),
                        value: Type.Number({ exclusiveMinimum: 0 }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          "Bounds how long after the nearest prior required step (or exposure, for the first step / after only-optional priors of an experiment funnel metric) this step's event can occur.",
                      },
                    ),
                    Type.Null(),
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
          ordering: Type.Optional(
            Type.Union(
              [Type.Literal('sequential'), Type.Literal('strict'), Type.Literal('unordered')],
              { description: "Step ordering mode. Only 'sequential' is supported in v1." },
            ),
          ),
          concurrencyWindowSeconds: Type.Optional(
            Type.Integer({
              minimum: 0,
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
    compoundSettings: Type.Optional(
      Type.Object(
        {
          components: Type.Array(
            Type.Object(
              {
                factTableId: Type.String({
                  description: 'The fact table this component draws events from',
                }),
                rowFilters: Type.Array(
                  Type.Object(
                    {
                      operator: Type.Union([
                        Type.Literal('='),
                        Type.Literal('!='),
                        Type.Literal('>'),
                        Type.Literal('<'),
                        Type.Literal('>='),
                        Type.Literal('<='),
                        Type.Literal('between'),
                        Type.Literal('not_between'),
                        Type.Literal('in'),
                        Type.Literal('not_in'),
                        Type.Literal('is_null'),
                        Type.Literal('not_null'),
                        Type.Literal('is_true'),
                        Type.Literal('is_false'),
                        Type.Literal('contains'),
                        Type.Literal('not_contains'),
                        Type.Literal('matches_pattern'),
                        Type.Literal('not_matches_pattern'),
                        Type.Literal('starts_with'),
                        Type.Literal('ends_with'),
                        Type.Literal('sql_expr'),
                        Type.Literal('saved_filter'),
                      ]),
                      values: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                        }),
                      ),
                      column: Type.Optional(
                        Type.String({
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
    cappingSettings: Type.Object(
      {
        type: Type.Union([
          Type.Literal('none'),
          Type.Literal('absolute'),
          Type.Literal('percentile'),
        ]),
        value: Type.Optional(
          Type.Number({
            description:
              'When type is absolute, this is the absolute value. When type is percentile, this is the percentile value (from 0.0 to 1.0).',
          }),
        ),
        ignoreZeros: Type.Optional(
          Type.Boolean({
            description:
              'If true and capping is `percentile`, zeros will be ignored when calculating the percentile.',
          }),
        ),
      },
      { additionalProperties: false, description: 'Controls how outliers are handled' },
    ),
    lowerCappingSettings: Type.Optional(
      Type.Union([
        Type.Object(
          {
            type: Type.Union([
              Type.Literal('none'),
              Type.Literal('absolute'),
              Type.Literal('percentile'),
            ]),
            value: Type.Optional(
              Type.Number({
                description:
                  'When type is absolute, this is the lower bound. When type is percentile, this is the lower percentile (from 0.0 to 1.0).',
              }),
            ),
            ignoreZeros: Type.Optional(
              Type.Boolean({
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
        Type.Null(),
      ]),
    ),
    windowSettings: Type.Object(
      {
        type: Type.Union([
          Type.Literal('none'),
          Type.Literal('conversion'),
          Type.Literal('lookback'),
        ]),
        delayValue: Type.Optional(
          Type.Number({
            description: 'Wait this long after experiment exposure before counting conversions.',
          }),
        ),
        delayUnit: Type.Optional(
          Type.Union([
            Type.Literal('minutes'),
            Type.Literal('hours'),
            Type.Literal('days'),
            Type.Literal('weeks'),
          ]),
        ),
        windowValue: Type.Optional(Type.Number()),
        windowUnit: Type.Optional(
          Type.Union([
            Type.Literal('minutes'),
            Type.Literal('hours'),
            Type.Literal('days'),
            Type.Literal('weeks'),
          ]),
        ),
      },
      { additionalProperties: false, description: 'Controls the conversion window for the metric' },
    ),
    priorSettings: Type.Object(
      {
        override: Type.Boolean({
          description:
            'If false, the organization default settings will be used instead of the other settings in this object',
        }),
        proper: Type.Boolean({
          description:
            'If true, the `mean` and `stddev` will be used, otherwise we will use an improper flat prior.',
        }),
        mean: Type.Number({
          description:
            'The mean of the prior distribution of relative effects in proportion terms (e.g. 0.01 is 1%)',
        }),
        stddev: Type.Number({
          description:
            'Must be > 0. The standard deviation of the prior distribution of relative effects in proportion terms.',
        }),
      },
      { additionalProperties: false, description: 'Controls the bayesian prior for the metric' },
    ),
    regressionAdjustmentSettings: Type.Object(
      {
        override: Type.Boolean({
          description: 'If false, the organization default settings will be used',
        }),
        enabled: Type.Optional(
          Type.Boolean({
            description: 'Controls whether or not regression adjustment is applied to the metric',
          }),
        ),
        days: Type.Optional(
          Type.Number({
            description: 'Number of pre-exposure days to use for the regression adjustment',
          }),
        ),
      },
      {
        additionalProperties: false,
        description: 'Controls the regression adjustment (CUPED) settings for the metric',
      },
    ),
    riskThresholdSuccess: Type.Number({
      description: 'No longer used. Always the default value.',
      deprecated: true,
    }),
    riskThresholdDanger: Type.Number({
      description: 'No longer used. Always the default value.',
      deprecated: true,
    }),
    displayAsPercentage: Type.Optional(
      Type.Boolean({
        description:
          'If true and the metric is a ratio metric, variation means will be displayed as a percentage',
      }),
    ),
    minPercentChange: Type.Number(),
    maxPercentChange: Type.Number(),
    minSampleSize: Type.Number(),
    targetMDE: Type.Number(),
    managedBy: Type.Union(
      [Type.Literal(''), Type.Literal('api'), Type.Literal('admin'), Type.Literal('dbt')],
      {
        description:
          'Where this fact metric must be managed from. If not set (empty string), it can be managed from anywhere.',
      },
    ),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    archived: Type.Optional(Type.Boolean()),
    metricAutoSlices: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Array of slice column names that will be automatically included in metric analysis. This is an enterprise feature.',
      }),
    ),
    replaces: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Ids of older metrics (legacy or fact) that this metric supersedes, for example the legacy metric it was migrated from. Informational only - GrowthBook uses it to link the old and new definitions in the UI and to keep showing results from a snapshot that was created before an experiment switched to this metric.',
      }),
    ),
  },
  { ref: 'FactMetric', additionalProperties: false },
)

export type FactMetric = Static<typeof FactMetricSchema>

export const MetricAnalysisSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the created metric analysis' }),
    status: Type.String({
      description: 'The status of the analysis (e.g., "running", "completed", "error")',
    }),
    settings: Type.Optional(
      Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
    ),
  },
  { ref: 'MetricAnalysis', additionalProperties: false },
)

export type MetricAnalysis = Static<typeof MetricAnalysisSchema>

export const BulkImportErrorSchema = Type.Object(
  {
    resourceType: Type.Union([
      Type.Literal('factTable'),
      Type.Literal('factTableFilter'),
      Type.Literal('factMetric'),
    ]),
    id: Type.String(),
    message: Type.String(),
  },
  { ref: 'BulkImportError', additionalProperties: false },
)

export type BulkImportError = Static<typeof BulkImportErrorSchema>

export const CodeRefSchema = Type.Object(
  {
    organization: Type.String({ description: 'The organization name' }),
    dateUpdated: Type.String({
      format: 'date-time',
      description: 'When the code references were last updated',
    }),
    feature: Type.String({ description: 'Feature identifier' }),
    repo: Type.String({ description: 'Repository name' }),
    branch: Type.String({ description: 'Branch name' }),
    platform: Type.Optional(
      Type.Union([Type.Literal('github'), Type.Literal('gitlab'), Type.Literal('bitbucket')], {
        description: 'Source control platform',
      }),
    ),
    refs: Type.Array(
      Type.Object(
        {
          filePath: Type.String({ description: 'Path to the file containing the reference' }),
          startingLineNumber: Type.Integer({
            description: 'Line number where the reference starts',
          }),
          lines: Type.String({ description: 'The code lines containing the reference' }),
          flagKey: Type.String({ description: 'The feature flag key referenced' }),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'CodeRef', additionalProperties: false },
)

export type CodeRef = Static<typeof CodeRefSchema>

export const MemberSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.Optional(Type.String()),
    email: Type.String(),
    globalRole: Type.String(),
    environments: Type.Optional(Type.Array(Type.String())),
    limitAccessByEnvironment: Type.Optional(Type.Boolean()),
    additionalRoles: Type.Optional(
      Type.Array(
        Type.Object(
          {
            role: Type.String(),
            environments: Type.Array(Type.String()),
            limitAccessByEnvironment: Type.Optional(Type.Boolean()),
          },
          { additionalProperties: false },
        ),
        {
          description:
            'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
        },
      ),
    ),
    managedByIdp: Type.Optional(
      Type.Boolean({
        description:
          'Whether the member is provisioned and managed by an identity provider (SCIM).',
      }),
    ),
    managedbyIdp: Type.Optional(
      Type.Boolean({ description: 'Deprecated: use `managedByIdp`.', deprecated: true }),
    ),
    teams: Type.Optional(Type.Array(Type.String())),
    projectRoles: Type.Optional(
      Type.Array(
        Type.Object(
          {
            project: Type.String(),
            role: Type.String(),
            limitAccessByEnvironment: Type.Boolean(),
            environments: Type.Array(Type.String()),
            additionalRoles: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    role: Type.String(),
                    environments: Type.Array(Type.String()),
                    limitAccessByEnvironment: Type.Optional(Type.Boolean()),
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
    lastLoginDate: Type.Optional(Type.String({ format: 'date-time' })),
    dateCreated: Type.Optional(Type.String({ format: 'date-time' })),
    dateUpdated: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Member', additionalProperties: false },
)

export type Member = Static<typeof MemberSchema>

export const QuerySchema = Type.Object(
  {
    id: Type.String(),
    organization: Type.String(),
    datasource: Type.String(),
    language: Type.String(),
    query: Type.String(),
    queryType: Type.String(),
    createdAt: Type.String(),
    startedAt: Type.String(),
    finishedAt: Type.Union([Type.String(), Type.Null()]),
    status: Type.Union([
      Type.Literal('running'),
      Type.Literal('queued'),
      Type.Literal('failed'),
      Type.Literal('partially-succeeded'),
      Type.Literal('succeeded'),
    ]),
    error: Type.Union([Type.String({ description: 'Why the query failed' }), Type.Null()]),
    externalId: Type.String(),
    dependencies: Type.Array(Type.String()),
    runAtEnd: Type.Boolean(),
  },
  { ref: 'Query', additionalProperties: false },
)

export type Query = Static<typeof QuerySchema>

export const RequireReviewRuleSchema = Type.Object(
  {
    requireReviewOn: Type.Optional(Type.Boolean()),
    projects: Type.Optional(Type.Array(Type.String())),
    resetReviewOnChange: Type.Optional(Type.Boolean()),
    environments: Type.Optional(Type.Array(Type.String())),
    featureRequireEnvironmentReview: Type.Optional(Type.Boolean()),
    featureRequireMetadataReview: Type.Optional(Type.Boolean()),
    blockSelfApproval: Type.Optional(Type.Boolean()),
    autopublishOnApproval: Type.Optional(Type.Boolean()),
    requiredApproverTeams: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'RequireReviewRule', additionalProperties: false },
)

export type RequireReviewRule = Static<typeof RequireReviewRuleSchema>

export const SavedGroupApprovalRuleSchema = Type.Object(
  {
    required: Type.Boolean(),
    projects: Type.Optional(Type.Array(Type.String())),
    resetReviewOnChange: Type.Optional(Type.Boolean()),
    requireMetadataReview: Type.Optional(Type.Boolean()),
    blockSelfApproval: Type.Optional(Type.Boolean()),
    autopublishOnApproval: Type.Optional(Type.Boolean()),
    requiredApproverTeams: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'SavedGroupApprovalRule', additionalProperties: false },
)

export type SavedGroupApprovalRule = Static<typeof SavedGroupApprovalRuleSchema>

export const SdkConnectionApprovalRuleSchema = Type.Object(
  {
    required: Type.Boolean(),
    projects: Type.Optional(Type.Array(Type.String())),
    resetReviewOnChange: Type.Optional(Type.Boolean()),
    requireMetadataReview: Type.Optional(Type.Boolean()),
    blockSelfApproval: Type.Optional(Type.Boolean()),
    autopublishOnApproval: Type.Optional(Type.Boolean()),
    requiredApproverTeams: Type.Optional(Type.Array(Type.String())),
    environments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Environment IDs this rule applies to. Omitted or empty means every environment. Unlike the other fields, a Project rule does not inherit this from the all-Projects rule.',
      }),
    ),
  },
  { ref: 'SdkConnectionApprovalRule', additionalProperties: false },
)

export type SdkConnectionApprovalRule = Static<typeof SdkConnectionApprovalRuleSchema>

export const TargetingReviewRuleSchema = Type.Object(
  {
    projects: Type.Array(Type.String(), {
      description:
        'Targeting Project IDs this rule applies to. An empty list is the organization-wide default.',
    }),
    mode: Type.Union([Type.Literal('strict'), Type.Literal('loose')], {
      description:
        "`strict`: a Feature Flag delivered into these Targeting Projects must also satisfy their approval requirements, and a Targeting Project with a rule of its own must be approved by one of its reviewers. `loose`: only the flag's primary project governs approvals.",
    }),
  },
  { ref: 'TargetingReviewRule', additionalProperties: false },
)

export type TargetingReviewRule = Static<typeof TargetingReviewRuleSchema>

export const SettingsSchema = Type.Object(
  {
    confidenceLevel: Type.Number(),
    northStar: Type.Union([
      Type.Object(
        {
          title: Type.Optional(Type.String()),
          metricIds: Type.Optional(Type.Array(Type.String())),
        },
        { additionalProperties: false },
      ),
      Type.Null(),
    ]),
    metricDefaults: Type.Object(
      {
        priorSettings: Type.Optional(
          Type.Object(
            {
              override: Type.Boolean(),
              proper: Type.Boolean(),
              mean: Type.Number(),
              stddev: Type.Number(),
            },
            { additionalProperties: false },
          ),
        ),
        minimumSampleSize: Type.Optional(Type.Number()),
        maxPercentageChange: Type.Optional(Type.Number()),
        minPercentageChange: Type.Optional(Type.Number()),
        targetMDE: Type.Optional(Type.Number()),
      },
      { additionalProperties: false },
    ),
    pastExperimentsMinLength: Type.Number(),
    metricAnalysisDays: Type.Number(),
    updateSchedule: Type.Union([
      Type.Object(
        {
          type: Type.Optional(
            Type.Union([Type.Literal('cron'), Type.Literal('never'), Type.Literal('stale')]),
          ),
          cron: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          hours: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
          analysisEndDateMode: Type.Optional(
            Type.Union([Type.Literal('runTime'), Type.Literal('lag'), Type.Literal('fixedTime')]),
          ),
          analysisEndDateLagHours: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
          analysisEndDateTime: Type.Optional(
            Type.Union([Type.String({ pattern: '^([01]\\d|2[0-3]):[0-5]\\d$' }), Type.Null()]),
          ),
        },
        { additionalProperties: false },
      ),
      Type.Null(),
    ]),
    multipleExposureMinPercent: Type.Number(),
    defaultRole: Type.Object(
      {
        role: Type.Optional(Type.String()),
        limitAccessByEnvironment: Type.Optional(Type.Boolean()),
        environments: Type.Optional(Type.Array(Type.String())),
      },
      { additionalProperties: false },
    ),
    statsEngine: Type.String(),
    pValueThreshold: Type.Number(),
    regressionAdjustmentEnabled: Type.Boolean(),
    regressionAdjustmentDays: Type.Number(),
    sequentialTestingEnabled: Type.Boolean(),
    sequentialTestingTuningParameter: Type.Number(),
    attributionModel: Type.Union([
      Type.Literal('firstExposure'),
      Type.Literal('experimentDuration'),
      Type.Literal('lookbackOverride'),
    ]),
    targetMDE: Type.Number(),
    delayHours: Type.Number(),
    windowType: Type.String(),
    windowHours: Type.Number(),
    winRisk: Type.Number({
      description: 'No longer used. Always the default value.',
      deprecated: true,
    }),
    loseRisk: Type.Number({
      description: 'No longer used. Always the default value.',
      deprecated: true,
    }),
    secureAttributeSalt: Type.String(),
    killswitchConfirmation: Type.Boolean(),
    requireReviews: Type.Array(RequireReviewRuleSchema),
    approvalFlows: Type.Object(
      {
        savedGroups: Type.Array(SavedGroupApprovalRuleSchema),
        sdkConnections: Type.Array(SdkConnectionApprovalRuleSchema),
      },
      { additionalProperties: false },
    ),
    targetingReviewMode: Type.Optional(Type.Array(TargetingReviewRuleSchema)),
    restApiBypassesReviews: Type.Optional(Type.Boolean()),
    requireRebaseBeforePublish: Type.Optional(Type.Boolean()),
    revertsBypassApproval: Type.Optional(Type.Boolean()),
    maxConcurrentDrafts: Type.Optional(Type.Number()),
    featureKeyExample: Type.String(),
    featureRegexValidator: Type.String(),
    sparseJSONRulesByDefault: Type.Optional(Type.Boolean()),
    banditScheduleValue: Type.Number(),
    banditScheduleUnit: Type.Union([Type.Literal('hours'), Type.Literal('days')]),
    banditBurnInValue: Type.Number(),
    banditBurnInUnit: Type.Union([Type.Literal('hours'), Type.Literal('days')]),
    banditPeriodWeighting: Type.Optional(Type.Boolean()),
    experimentMinLengthDays: Type.Number(),
    experimentMaxLengthDays: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    preferredEnvironment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    maxMetricSliceLevels: Type.Optional(Type.Number()),
    topValuesLookbackValue: Type.Optional(Type.Number()),
    topValuesLookbackUnit: Type.Optional(Type.Literal('days')),
  },
  { ref: 'Settings', additionalProperties: false },
)

export type Settings = Static<typeof SettingsSchema>

export const RequireReviewRuleInputSchema = Type.Object(
  {
    requireReviewOn: Type.Boolean(),
    projects: Type.Optional(Type.Array(Type.String())),
    resetReviewOnChange: Type.Optional(Type.Boolean()),
    environments: Type.Optional(Type.Array(Type.String())),
    featureRequireEnvironmentReview: Type.Optional(Type.Boolean()),
    featureRequireMetadataReview: Type.Optional(Type.Boolean()),
    blockSelfApproval: Type.Optional(Type.Boolean()),
    autopublishOnApproval: Type.Optional(Type.Boolean()),
    requiredApproverTeams: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'RequireReviewRuleInput', additionalProperties: false },
)

export type RequireReviewRuleInput = Static<typeof RequireReviewRuleInputSchema>

export const ConfirmationSchema = Type.Object(
  {
    id: Type.String(),
    status: Type.Union([
      Type.Literal('pending'),
      Type.Literal('running'),
      Type.Literal('completed'),
      Type.Literal('rejected'),
      Type.Literal('expired'),
    ]),
    actions: Type.Array(
      Type.Object(
        {
          action: Type.Union([
            Type.Literal('feature.create'),
            Type.Literal('feature.draft'),
            Type.Literal('feature.review'),
            Type.Literal('feature.publish'),
            Type.Literal('feature.archive'),
            Type.Literal('feature.delete'),
            Type.Literal('feature.other'),
            Type.Literal('experiment.create'),
            Type.Literal('experiment.draft'),
            Type.Literal('experiment.start'),
            Type.Literal('experiment.stop'),
            Type.Literal('experiment.targeting'),
            Type.Literal('experiment.traffic'),
            Type.Literal('experiment.phases'),
            Type.Literal('experiment.visualEditor'),
            Type.Literal('experiment.checklist'),
            Type.Literal('experiment.other'),
            Type.Literal('savedGroup.create'),
            Type.Literal('savedGroup.draft'),
            Type.Literal('savedGroup.review'),
            Type.Literal('savedGroup.publish'),
            Type.Literal('savedGroup.archive'),
            Type.Literal('savedGroup.delete'),
            Type.Literal('savedGroup.other'),
            Type.Literal('constant.create'),
            Type.Literal('constant.draft'),
            Type.Literal('constant.review'),
            Type.Literal('constant.publish'),
            Type.Literal('constant.archive'),
            Type.Literal('constant.delete'),
            Type.Literal('constant.other'),
            Type.Literal('config.create'),
            Type.Literal('config.draft'),
            Type.Literal('config.review'),
            Type.Literal('config.publish'),
            Type.Literal('config.archive'),
            Type.Literal('config.delete'),
            Type.Literal('config.other'),
            Type.Literal('rampSchedule.create'),
            Type.Literal('rampSchedule.start'),
            Type.Literal('rampSchedule.pause'),
            Type.Literal('rampSchedule.progression'),
            Type.Literal('rampSchedule.approve'),
            Type.Literal('rampSchedule.edit'),
            Type.Literal('rampSchedule.delete'),
            Type.Literal('rampSchedule.other'),
            Type.Literal('settings.approvals'),
            Type.Literal('settings.dataSources'),
            Type.Literal('settings.webhooks'),
            Type.Literal('settings.other'),
            Type.Literal('access.members'),
            Type.Literal('access.teams'),
            Type.Literal('customHook.create'),
            Type.Literal('customHook.edit'),
            Type.Literal('customHook.delete'),
            Type.Literal('environment.create'),
            Type.Literal('environment.edit'),
            Type.Literal('environment.delete'),
            Type.Literal('project.create'),
            Type.Literal('project.edit'),
            Type.Literal('project.delete'),
            Type.Literal('attribute.create'),
            Type.Literal('attribute.edit'),
            Type.Literal('attribute.delete'),
            Type.Literal('customField.create'),
            Type.Literal('customField.edit'),
            Type.Literal('customField.delete'),
            Type.Literal('sdkConnection.create'),
            Type.Literal('sdkConnection.draft'),
            Type.Literal('sdkConnection.review'),
            Type.Literal('sdkConnection.edit'),
            Type.Literal('sdkConnection.delete'),
            Type.Literal('metric.create'),
            Type.Literal('metric.edit'),
            Type.Literal('metric.delete'),
            Type.Literal('factTable.create'),
            Type.Literal('factTable.edit'),
            Type.Literal('factTable.delete'),
            Type.Literal('segment.create'),
            Type.Literal('segment.edit'),
            Type.Literal('segment.delete'),
            Type.Literal('dimension.create'),
            Type.Literal('dimension.edit'),
            Type.Literal('dimension.delete'),
            Type.Literal('override.ignoreWarnings'),
            Type.Literal('override.skipSchemaValidation'),
            Type.Literal('override.skipHooks'),
            Type.Literal('override.bypassApproval'),
            Type.Literal('override.restBypassesReviews'),
            Type.Literal('override.draftLimit'),
            Type.Literal('override.skipChecklist'),
            Type.Literal('override.bypassDuplicateKeyCheck'),
            Type.Literal('override.unscopedRules'),
            Type.Literal('other.write'),
          ]),
          environments: Type.Array(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    summary: Type.String(),
    url: Type.String(),
    expiresAt: Type.String(),
    response: Type.Union([
      Type.Object(
        { status: Type.Number(), body: Type.Optional(Type.Any()) },
        { additionalProperties: false },
      ),
      Type.Null(),
    ]),
    note: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'Confirmation', additionalProperties: false },
)

export type Confirmation = Static<typeof ConfirmationSchema>

export const InformationSchemaTableSchema = Type.Object(
  {
    id: Type.String(),
    datasourceId: Type.String(),
    informationSchemaId: Type.String(),
    tableName: Type.String(),
    tableSchema: Type.String(),
    databaseName: Type.String(),
    columns: Type.Array(
      Type.Object(
        { columnName: Type.String(), dataType: Type.String() },
        { additionalProperties: false },
      ),
    ),
    refreshMS: Type.Number(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
  },
  { ref: 'InformationSchemaTable', additionalProperties: false },
)

export type InformationSchemaTable = Static<typeof InformationSchemaTableSchema>

export const RampScheduleSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier (rs_ prefix)' }),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    name: Type.String(),
    entityType: Type.Literal('feature'),
    entityId: Type.String(),
    targets: Type.Array(
      Type.Object(
        {
          id: Type.String(),
          entityType: Type.Literal('feature'),
          entityId: Type.String(),
          ruleId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          environment: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Legacy disambiguator used alongside `ruleId` for pre-v2 ramps. May be null on newer targets.',
                deprecated: true,
              }),
              Type.Null(),
            ]),
          ),
          status: Type.Union([Type.Literal('pending-join'), Type.Literal('active')]),
          activatingRevisionVersion: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'Feature revision version that activates this ramp; cleared once published',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'Controlled entity references' },
    ),
    startActions: Type.Optional(
      Type.Array(
        Type.Object(
          {
            targetType: Type.Literal('feature-rule'),
            targetId: Type.String(),
            patch: Type.Object(
              {
                ruleId: Type.String(),
                coverage: Type.Optional(
                  Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
                    description:
                      'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                  }),
                ),
                condition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                savedGroups: Type.Optional(
                  Type.Union([
                    Type.Array(
                      Type.Object(
                        {
                          match: Type.Union([
                            Type.Literal('all'),
                            Type.Literal('none'),
                            Type.Literal('any'),
                          ]),
                          ids: Type.Array(Type.String()),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    Type.Null(),
                  ]),
                ),
                prerequisites: Type.Optional(
                  Type.Union([
                    Type.Array(
                      Type.Object(
                        { id: Type.String(), condition: Type.String() },
                        { additionalProperties: false },
                      ),
                    ),
                    Type.Null(),
                  ]),
                ),
                allEnvironments: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                environments: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
                force: Type.Optional(
                  Type.Any({
                    description:
                      'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                  }),
                ),
                enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                hashAttribute: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                    }),
                    Type.Null(),
                  ]),
                ),
                seed: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'Hash seed for a promoted force rule. Defaults to the rule id.',
                    }),
                    Type.Null(),
                  ]),
                ),
                hashVersion: Type.Optional(
                  Type.Union([Type.Union([Type.Literal(1), Type.Literal(2)]), Type.Null()], {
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
    steps: Type.Array(
      Type.Object(
        {
          interval: Type.Union([Type.Number({ exclusiveMinimum: 0 }), Type.Null()], {
            description:
              "Hold duration in seconds before this step's gates are evaluated. null = no time gate (advance as soon as holdConditions clear).",
          }),
          approvalNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          monitored: Type.Optional(
            Type.Boolean({
              description:
                'When true, this step runs A/B traffic analysis while active. Treatment = [0, coverage), control = [0.5, 0.5+coverage). Arms are equal-sized and non-adjacent: step-ups only add users, never reassign existing ones. The UI caps monitored-step coverage at 0.5 so control end never exceeds 1.0. The SDK uses explicit hash ranges on the experiment rule to prevent bucketing shifts across monitored/unmonitored transitions.',
            }),
          ),
          holdConditions: Type.Optional(
            Type.Object(
              {
                minSampleSize: Type.Optional(Type.Integer({ exclusiveMinimum: 0 })),
                requiresApproval: Type.Optional(Type.Boolean()),
              },
              { additionalProperties: false },
            ),
          ),
          actions: Type.Array(
            Type.Object(
              {
                targetType: Type.Literal('feature-rule'),
                targetId: Type.String(),
                patch: Type.Object(
                  {
                    ruleId: Type.String(),
                    coverage: Type.Optional(
                      Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
                        description:
                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                      }),
                    ),
                    condition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    savedGroups: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Object(
                            {
                              match: Type.Union([
                                Type.Literal('all'),
                                Type.Literal('none'),
                                Type.Literal('any'),
                              ]),
                              ids: Type.Array(Type.String()),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        Type.Null(),
                      ]),
                    ),
                    prerequisites: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Object(
                            { id: Type.String(), condition: Type.String() },
                            { additionalProperties: false },
                          ),
                        ),
                        Type.Null(),
                      ]),
                    ),
                    allEnvironments: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    environments: Type.Optional(
                      Type.Union([Type.Array(Type.String()), Type.Null()]),
                    ),
                    force: Type.Optional(
                      Type.Any({
                        description:
                          'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                      }),
                    ),
                    enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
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
    endActions: Type.Optional(
      Type.Array(
        Type.Object(
          {
            targetType: Type.Literal('feature-rule'),
            targetId: Type.String(),
            patch: Type.Object(
              {
                ruleId: Type.String(),
                coverage: Type.Optional(
                  Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
                    description:
                      'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                  }),
                ),
                condition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                savedGroups: Type.Optional(
                  Type.Union([
                    Type.Array(
                      Type.Object(
                        {
                          match: Type.Union([
                            Type.Literal('all'),
                            Type.Literal('none'),
                            Type.Literal('any'),
                          ]),
                          ids: Type.Array(Type.String()),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    Type.Null(),
                  ]),
                ),
                prerequisites: Type.Optional(
                  Type.Union([
                    Type.Array(
                      Type.Object(
                        { id: Type.String(), condition: Type.String() },
                        { additionalProperties: false },
                      ),
                    ),
                    Type.Null(),
                  ]),
                ),
                allEnvironments: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                environments: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
                force: Type.Optional(
                  Type.Any({
                    description:
                      'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                  }),
                ),
                enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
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
    startDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          'When the ramp fires. Absent/null means immediately on publish; set to a future datetime to delay start and keep the rule disabled until that time.',
      }),
    ),
    cutoffDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          'Rule-level kill date. When reached, the ramp is completed and the rule is disabled (enabled=false). Use for time-boxed rules that must stop serving on a fixed date regardless of ramp progress. Set to null to clear.',
      }),
    ),
    requiresStartApproval: Type.Optional(
      Type.Boolean({
        description:
          "When true, the ramp holds at step -1 with its rule disabled (zero traffic) until a human approves the start via /actions/approve-step. Composes with startDate ('hold until approved, then arm for that date').",
      }),
    ),
    startApprovedAt: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          "When the current launch's start was approved. Cleared on every return to step -1 (publish, rollback), re-arming the approval gate.",
      }),
    ),
    status: Type.Union([
      Type.Literal('pending'),
      Type.Literal('ready'),
      Type.Literal('running'),
      Type.Literal('paused'),
      Type.Literal('completed'),
      Type.Literal('rolled-back'),
    ]),
    currentStepIndex: Type.Integer({
      minimum: -1,
      description: 'Index of current step; -1 = not yet started',
    }),
    startedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    phaseStartedAt: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          'Anchor for cumulative interval timing; resets after each approval gate is satisfied',
      }),
    ),
    pausedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    nextStepAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description:
        "When the current step's time gate elapses; null for steps with no interval (pure approval gates) and terminal states",
    }),
    nextProcessAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    elapsedMs: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Milliseconds since startedAt (computed at response time, not stored)',
        }),
        Type.Null(),
      ]),
    ),
    lockdownConfig: Type.Optional(
      Type.Object(
        { mode: Type.Union([Type.Literal('none'), Type.Literal('locked')]) },
        { additionalProperties: false },
      ),
    ),
    monitoringConfig: Type.Optional(
      Type.Union([
        Type.Object(
          {
            datasourceId: Type.String(),
            guardrailMetricIds: Type.Array(Type.String(), { minItems: 1 }),
            signalMetricIds: Type.Optional(Type.Array(Type.String())),
            updateScheduleMinutes: Type.Optional(
              Type.Union([Type.Number({ minimum: 10 }), Type.Null()]),
            ),
            monitoringMode: Type.Optional(
              Type.Union([Type.Literal('auto'), Type.Literal('manual')]),
            ),
            autoUpdate: Type.Optional(Type.Boolean()),
            srmAction: Type.Optional(
              Type.Union([Type.Literal('rollback'), Type.Literal('hold'), Type.Literal('warn')]),
            ),
            noTrafficAction: Type.Optional(
              Type.Union([Type.Literal('rollback'), Type.Literal('hold'), Type.Literal('warn')]),
            ),
            noTrafficGracePeriodHours: Type.Optional(
              Type.Union([Type.Number({ exclusiveMinimum: 0 }), Type.Null()], {
                description:
                  'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
              }),
            ),
            multipleExposureAction: Type.Optional(
              Type.Union([Type.Literal('rollback'), Type.Literal('hold'), Type.Literal('warn')]),
            ),
            exposureQuery: Type.Object(
              {
                id: Type.String({
                  description: "The ID of one of the data source's assignment queries.",
                }),
                identifierType: Type.Union([
                  Type.String({
                    description:
                      'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                  }),
                  Type.Null(),
                ]),
              },
              {
                additionalProperties: false,
                description:
                  'The assignment query, grouping its ID with the identifier type analyzed on.',
              },
            ),
            exposureQueryId: Type.String({
              description: 'Deprecated: use `exposureQuery`.',
              deprecated: true,
            }),
          },
          { additionalProperties: false },
        ),
        Type.Null(),
      ]),
    ),
    experimentHealthAction: Type.Optional(
      Type.Union([Type.Literal('rollback'), Type.Literal('hold'), Type.Literal('warn')]),
    ),
    currentStepEnteredAt: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    stepApproval: Type.Optional(
      Type.Union(
        [
          Type.Object(
            {
              stepIndex: Type.Integer({ description: 'Index of the step that was approved.' }),
              approvedAt: Type.String({
                format: 'date-time',
                description: 'When the approval was granted.',
              }),
              approvedBy: Type.String({
                description:
                  "Who approved: the approver's user ID, or the API key's ID when a key approved as itself.",
              }),
              approvedByUser: Type.Optional(EventUserSchema),
              context: Type.Union([Type.Literal('ui'), Type.Literal('api')], {
                description: 'Surface through which the approval was granted.',
              }),
            },
            { additionalProperties: false },
          ),
          Type.Null(),
        ],
        {
          description:
            'Approval record for the current step. Valid only while `stepApproval.stepIndex === currentStepIndex`.',
        },
      ),
    ),
    awaitingApproval: Type.Boolean({
      description:
        "Computed at read time: whether a human approval is the gate blocking the schedule right now — either the start-approval gate (`requiresStartApproval` before step 0) or the current step's `holdConditions.requiresApproval` once its time hold (if any) has elapsed. Paused schedules report `false` (the pause is the blocking gate). For monitored steps the approve-step endpoint may still reject an approval until analysis-based gates clear.",
    }),
    monitoringStartDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          'When the monitored section most recently started (first monitored step entered). Used for no-traffic grace period gating.',
      }),
    ),
    lastRollbackAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    lastRollbackReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    stepFailure: Type.Optional(
      Type.Union(
        [
          Type.Object(
            {
              attempts: Type.Integer({ description: 'Failed attempts since the last clean pass.' }),
              lastError: Type.String({ description: "The most recent attempt's error." }),
              retryAt: Type.String({
                format: 'date-time',
                description: 'When the scheduler makes the next attempt.',
              }),
            },
            { additionalProperties: false },
          ),
          Type.Null(),
        ],
        {
          description:
            'Set while the scheduler is retrying a failed step. The schedule holds at its current step and pauses once the retries run out. Use `/actions/retry` to make the next attempt now.',
        },
      ),
    ),
    monitoringStatus: Type.Optional(
      Type.Union(
        [
          Type.Object(
            {
              safeRolloutId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              monitoringMode: Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
                description:
                  'User-selected monitoring mode. `auto` schedules snapshots automatically; `manual` requires clicking Update.',
              }),
              autoUpdate: Type.Boolean({
                description:
                  'Legacy alias for auto-update behavior. Prefer `monitoringMode` (`auto` means true, `manual` means false).',
              }),
              effectiveAutoUpdate: Type.Boolean({
                description:
                  'Computed runtime flag. True only when monitoring mode is auto and schedule state allows automatic snapshot scheduling.',
              }),
              blockedReason: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'When `effectiveAutoUpdate` is false, this describes the computed reason auto-updates are currently blocked.',
                  }),
                  Type.Null(),
                ]),
              ),
              nextSnapshotAt: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
                  description: 'When the next automatic snapshot query will run',
                }),
              ),
              currentStepMonitored: Type.Boolean({
                description: 'Whether the step at currentStepIndex has monitoring enabled',
              }),
            },
            { additionalProperties: false },
          ),
          Type.Null(),
        ],
        { description: 'Read-only monitoring status. Present when monitoringConfig is set.' },
      ),
    ),
  },
  { ref: 'RampSchedule', additionalProperties: false },
)

export type RampSchedule = Static<typeof RampScheduleSchema>

export const MatchedRampScheduleSchema = Type.Object(
  {
    id: Type.String(),
    featureId: Type.String(),
    result: Type.Union([Type.Literal('applied'), Type.Literal('skipped')]),
    message: Type.Optional(Type.String()),
  },
  { ref: 'MatchedRampSchedule', additionalProperties: false },
)

export type MatchedRampSchedule = Static<typeof MatchedRampScheduleSchema>

export const ReportSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String(),
    dateUpdated: Type.String(),
    title: Type.String(),
    description: Type.String(),
    type: Type.Union([Type.Literal('experiment-snapshot'), Type.Literal('experiment')], {
      description:
        'Report type. `experiment-snapshot` is the current shape and is what `POST /reports` always creates. `experiment` is a deprecated legacy shape that is read-only through this API; it cannot be created or refreshed and is preserved only for backward compatibility when reading reports created before the new shape existed.',
    }),
    status: Type.Optional(
      Type.Union([Type.Literal('published'), Type.Literal('private')], {
        description:
          'UI lifecycle marker. Note: this does NOT control public shareability — see `shareLevel` for visibility controls.',
      }),
    ),
    shareLevel: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('organization'), Type.Literal('private')], {
        description:
          "Visibility of the report. `private` (default) restricts access to the report's owner. `organization` makes it visible to all members of the organization in the GrowthBook UI. `public` additionally exposes it via a shareable URL (returned as `shareUrl`); anyone with the URL can view it without authentication.",
      }),
    ),
    shareUrl: Type.Optional(
      Type.String({
        description:
          'Public URL for viewing the report. Only present when `shareLevel` is `public`.',
      }),
    ),
    experimentId: Type.Optional(Type.String()),
    owner: Type.Optional(
      Type.String({
        description:
          'The userId of the report owner. Absent for reports created before owner attribution existed.',
      }),
    ),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    snapshotId: Type.Optional(
      Type.String({ description: 'Snapshot ID (experiment-snapshot type only)' }),
    ),
    snapshotStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('queued'),
          Type.Literal('running'),
          Type.Literal('success'),
          Type.Literal('error'),
        ],
        { description: 'Status of the latest snapshot (poll this after refresh)' },
      ),
    ),
    snapshotError: Type.Optional(Type.String({ description: 'Error message if snapshot failed' })),
    analysisSettings: Type.Optional(
      Type.Object(
        {
          statsEngine: Type.Optional(
            Type.Union([Type.Literal('bayesian'), Type.Literal('frequentist')]),
          ),
          goalMetrics: Type.Optional(Type.Array(Type.String())),
          secondaryMetrics: Type.Optional(Type.Array(Type.String())),
          guardrailMetrics: Type.Optional(Type.Array(Type.String())),
          activationMetric: Type.Optional(Type.String()),
          metricOverrides: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.String(),
                  windowType: Type.Optional(
                    Type.Union([
                      Type.Literal('conversion'),
                      Type.Literal('lookback'),
                      Type.Literal(''),
                    ]),
                  ),
                  windowHours: Type.Optional(Type.Number()),
                  delayHours: Type.Optional(Type.Number()),
                  properPriorOverride: Type.Optional(Type.Boolean()),
                  properPriorEnabled: Type.Optional(Type.Boolean()),
                  properPriorMean: Type.Optional(Type.Number()),
                  properPriorStdDev: Type.Optional(Type.Number({ exclusiveMinimum: 0 })),
                  regressionAdjustmentOverride: Type.Optional(Type.Boolean()),
                  regressionAdjustmentEnabled: Type.Optional(Type.Boolean()),
                  regressionAdjustmentDays: Type.Optional(Type.Number()),
                  winRisk: Type.Optional(
                    Type.Number({
                      description: 'No longer used. Accepted and ignored.',
                      deprecated: true,
                    }),
                  ),
                  loseRisk: Type.Optional(
                    Type.Number({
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
          customMetricSlices: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  slices: Type.Array(
                    Type.Object(
                      { column: Type.String(), levels: Type.Array(Type.String()) },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
              { description: 'Custom metric slice definitions' },
            ),
          ),
          dimension: Type.Optional(Type.String()),
          differenceType: Type.Optional(
            Type.Union(
              [Type.Literal('relative'), Type.Literal('absolute'), Type.Literal('scaled')],
              {
                description:
                  'How lifts are expressed in results: `relative` (% change), `absolute` (raw difference), or `scaled` (scaled impact)',
              },
            ),
          ),
          dateStarted: Type.Optional(Type.String({ format: 'date-time' })),
          dateEnded: Type.Optional(Type.String({ format: 'date-time' })),
          regressionAdjustmentEnabled: Type.Optional(Type.Boolean()),
          sequentialTestingEnabled: Type.Optional(Type.Boolean()),
          sequentialTestingTuningParameter: Type.Optional(
            Type.Number({
              description: 'Tuning parameter for sequential testing (frequentist only)',
            }),
          ),
          attributionModel: Type.Optional(
            Type.Union(
              [
                Type.Literal('firstExposure'),
                Type.Literal('experimentDuration'),
                Type.Literal('lookbackOverride'),
              ],
              {
                description:
                  'Metric conversion window attribution model: `firstExposure`, `experimentDuration`, or `lookbackOverride`',
              },
            ),
          ),
          lookbackOverride: Type.Optional(
            Type.Union(
              [
                Type.Object(
                  { type: Type.Literal('date'), value: Type.Any() },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    type: Type.Literal('window'),
                    value: Type.Number({ minimum: 0 }),
                    valueUnit: Type.Union([
                      Type.Literal('minutes'),
                      Type.Literal('hours'),
                      Type.Literal('days'),
                      Type.Literal('weeks'),
                    ]),
                  },
                  { additionalProperties: false },
                ),
              ],
              { description: 'Lookback window used when `attributionModel` is `lookbackOverride`' },
            ),
          ),
          trackingKey: Type.Optional(
            Type.String({ description: 'Tracking key used to identify experiment exposures' }),
          ),
          exposureQuery: Type.Optional(
            Type.Object(
              {
                id: Type.String({
                  description: "The ID of one of the data source's assignment queries.",
                }),
                identifierType: Type.Union([
                  Type.String({
                    description:
                      'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                  }),
                  Type.Null(),
                ]),
              },
              {
                additionalProperties: false,
                description:
                  'The assignment query, grouping its ID with the identifier type analyzed on.',
              },
            ),
          ),
          exposureQueryId: Type.Optional(
            Type.String({ description: 'Deprecated: use `exposureQuery`.', deprecated: true }),
          ),
          segment: Type.Optional(Type.String({ description: 'Segment ID to filter users by' })),
          queryFilter: Type.Optional(
            Type.String({ description: 'Raw SQL WHERE clause added to the exposure query' }),
          ),
          skipPartialData: Type.Optional(
            Type.Boolean({
              description:
                'When true, exclude users who have not completed the full conversion window',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    experimentMetadata: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('standard'),
                Type.Literal('multi-armed-bandit'),
                Type.Literal('holdout'),
              ],
              { description: 'Experiment type' },
            ),
          ),
          variations: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.String(),
                  name: Type.String(),
                  key: Type.String(),
                  weight: Type.Number({ description: 'Traffic weight (0–1)' }),
                },
                { additionalProperties: false },
              ),
              {
                description:
                  'Variation metadata with current traffic weights — use to label result columns',
              },
            ),
          ),
          phases: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  name: Type.Optional(Type.String()),
                  dateStarted: Type.Optional(Type.String()),
                  dateEnded: Type.Optional(Type.String()),
                  coverage: Type.Optional(Type.Number({ description: 'Traffic coverage (0–1)' })),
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
    results: Type.Optional(ExperimentResultsSchema),
  },
  { ref: 'Report', additionalProperties: false },
)

export type Report = Static<typeof ReportSchema>

export const NamespaceSchema = Type.Object(
  {
    id: Type.String({
      description: "The unique internal identifier for the namespace (e.g. 'ns-abc123').",
    }),
    displayName: Type.String({ description: 'Human-readable display name.' }),
    description: Type.String(),
    status: Type.Union([Type.Literal('active'), Type.Literal('inactive')]),
    format: Type.Union([Type.Literal('legacy'), Type.Literal('multiRange')], {
      description:
        "Namespace format. 'multiRange' supports multiple ranges per experiment and a configurable hash attribute.",
    }),
    hashAttribute: Type.Optional(
      Type.String({
        description:
          'The user attribute used to assign bucket membership. Only present on multiRange namespaces.',
      }),
    ),
    seed: Type.Optional(
      Type.String({
        description:
          'The seed used for bucket hashing. Changing this re-randomizes which traffic is eligible for which experiment. Use the rotateSeed endpoint to change it.',
      }),
    ),
  },
  { ref: 'Namespace', additionalProperties: false },
)

export type Namespace = Static<typeof NamespaceSchema>

export const NamespaceExperimentMemberSchema = Type.Object(
  {
    id: Type.String({ description: 'The internal experiment ID.' }),
    name: Type.String({ description: 'Display name of the experiment.' }),
    trackingKey: Type.String({ description: 'The experiment tracking key used by the SDK.' }),
    status: Type.Union([Type.Literal('draft'), Type.Literal('running'), Type.Literal('stopped')], {
      description: 'The current status of the experiment.',
    }),
    ranges: Type.Array(Type.Tuple([Type.Number(), Type.Number()]), {
      description:
        'The ranges claimed within this namespace, as [start, end] pairs between 0 and 1.',
    }),
  },
  { ref: 'NamespaceExperimentMember', additionalProperties: false },
)

export type NamespaceExperimentMember = Static<typeof NamespaceExperimentMemberSchema>

export const EventWebhookSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    url: Type.String(),
    enabled: Type.Boolean(),
    events: Type.Array(Type.String(), {
      description:
        'Event names or wildcards such as "feature.*", or "*" for every event. A `datadog` webhook sends only the events it supports.',
    }),
    projects: Type.Array(Type.String()),
    tags: Type.Array(Type.String()),
    environments: Type.Array(Type.String()),
    payloadType: Type.Union([
      Type.Literal('raw'),
      Type.Literal('json'),
      Type.Literal('slack'),
      Type.Literal('discord'),
      Type.Literal('datadog'),
    ]),
    method: Type.Union([Type.Literal('POST'), Type.Literal('PUT'), Type.Literal('PATCH')]),
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description: 'Only returned by GET',
      }),
    ),
    timeoutSeconds: Type.Union([Type.Integer({ minimum: 1 }), Type.Null()], {
      description:
        'Request timeout in seconds, up to the server maximum (120 unless configured). Null uses the default.',
    }),
    datadog: Type.Optional(
      Type.Object(
        {
          service: Type.Optional(
            Type.String({
              description:
                "The Datadog service the changes are sent to. The webhook's Projects, tags and environments choose which changes those are.",
            }),
          ),
        },
        { additionalProperties: false, description: 'Settings for the `datadog` payload type.' },
      ),
    ),
    signingKey: Type.Optional(
      Type.String({
        description: 'Used to verify the signature header on each request. Only returned by GET.',
      }),
    ),
    lastRunAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    lastState: Type.Union([Type.Literal('none'), Type.Literal('success'), Type.Literal('error')]),
    lastResponseBody: Type.Union([Type.String(), Type.Null()]),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
  },
  { ref: 'EventWebhook', additionalProperties: false },
)

export type EventWebhook = Static<typeof EventWebhookSchema>

export const EventWebhookLogSchema = Type.Object(
  {
    id: Type.String(),
    event: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    method: Type.Optional(
      Type.Union([Type.Literal('POST'), Type.Literal('PUT'), Type.Literal('PATCH')]),
    ),
    result: Type.Union([Type.Literal('success'), Type.Literal('error')]),
    responseCode: Type.Union([Type.Number(), Type.Null()]),
    responseBody: Type.Union([Type.String(), Type.Null()]),
    payload: Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
    dateCreated: Type.String({ format: 'date-time' }),
  },
  { ref: 'EventWebhookLog', additionalProperties: false },
)

export type EventWebhookLog = Static<typeof EventWebhookLogSchema>

export const AuditSchema = Type.Object(
  {
    id: Type.String(),
    event: Type.String({ description: 'e.g. "feature.update"' }),
    entity: Type.Object(
      { object: Type.String(), id: Type.String(), name: Type.Optional(Type.String()) },
      { additionalProperties: false },
    ),
    parent: Type.Optional(
      Type.Object({ object: Type.String(), id: Type.String() }, { additionalProperties: false }),
    ),
    user: Type.Object(
      {
        id: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        apiKey: Type.Optional(
          Type.String({ description: 'Id of the API key that made the change' }),
        ),
        requestedBy: Type.Optional(
          Type.Object(
            { id: Type.String(), name: Type.String(), email: Type.String() },
            {
              additionalProperties: false,
              description: 'The member named with `X-GrowthBook-Requested-By`',
            },
          ),
        ),
        assumedRole: Type.Optional(
          Type.Boolean({ description: "Whether the key assumed the named member's role" }),
        ),
        system: Type.Optional(Type.Boolean()),
      },
      {
        additionalProperties: false,
        description: 'Who made the change: a member, an API key, or the system',
      },
    ),
    reason: Type.Optional(Type.String()),
    details: Type.Optional(
      Type.String({ description: 'JSON-encoded, usually `pre`, `post` and `context`' }),
    ),
    dateCreated: Type.String({ format: 'date-time' }),
  },
  { ref: 'Audit', additionalProperties: false },
)

export type Audit = Static<typeof AuditSchema>

export const EventSchema = Type.Object(
  {
    id: Type.String(),
    event: Type.String({ description: 'e.g. "feature.updated"' }),
    version: Type.Optional(Type.Number({ description: 'Absent on legacy events' })),
    data: Type.Record(Type.String(), Type.Any(), {
      propertyNames: Type.String(),
      description: 'The same payload event webhooks receive',
    }),
    dateCreated: Type.String({ format: 'date-time' }),
  },
  { ref: 'Event', additionalProperties: false },
)

export type Event = Static<typeof EventSchema>

export const ExplorationPopulationSchema = Type.Object(
  {
    populationId: Type.String({ description: 'ID of the saved Population' }),
    unit: Type.String({
      description:
        "Identifier type that defines population membership. Every metric's unit must match it, and the Population must support it.",
    }),
  },
  { ref: 'ExplorationPopulation', additionalProperties: false },
)

export type ExplorationPopulation = Static<typeof ExplorationPopulationSchema>

export const DashboardSchema = Type.Object(
  {
    id: Type.String(),
    uid: Type.String(),
    organization: Type.String(),
    experimentId: Type.Optional(Type.String()),
    isDefault: Type.Boolean(),
    isDeleted: Type.Boolean(),
    userId: Type.String(),
    editLevel: Type.Union([Type.Literal('published'), Type.Literal('private')]),
    shareLevel: Type.Union([Type.Literal('published'), Type.Literal('private')]),
    enableAutoUpdates: Type.Boolean(),
    updateSchedule: Type.Optional(
      Type.Union([
        Type.Object(
          { type: Type.Literal('stale'), hours: Type.Number() },
          { additionalProperties: false },
        ),
        Type.Object(
          { type: Type.Literal('cron'), cron: Type.String() },
          { additionalProperties: false },
        ),
      ]),
    ),
    title: Type.String(),
    globalControls: Type.Optional(
      Type.Object(
        {
          dateRange: Type.Optional(
            Type.Object(
              {
                predefined: Type.Union([
                  Type.Literal('today'),
                  Type.Literal('yesterday'),
                  Type.Literal('last7Days'),
                  Type.Literal('last30Days'),
                  Type.Literal('last90Days'),
                  Type.Literal('last12Months'),
                  Type.Literal('lastCalendarYear'),
                  Type.Literal('customLookback'),
                  Type.Literal('customDateRange'),
                ]),
                lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                lookbackUnit: Type.Optional(
                  Type.Union([
                    Type.Union([
                      Type.Literal('hour'),
                      Type.Literal('day'),
                      Type.Literal('week'),
                      Type.Literal('month'),
                    ]),
                    Type.Null(),
                  ]),
                ),
                startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              },
              { additionalProperties: false },
            ),
          ),
          dateGranularity: Type.Optional(
            Type.Union([
              Type.Literal('auto'),
              Type.Literal('hour'),
              Type.Literal('day'),
              Type.Literal('week'),
              Type.Literal('month'),
              Type.Literal('year'),
            ]),
          ),
          projects: Type.Optional(Type.Array(Type.String())),
          experimentSearchString: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    comparison: Type.Optional(
      Type.Object(
        {
          enabled: Type.Boolean(),
          mode: Type.Optional(
            Type.Union([
              Type.Literal('previousPeriod'),
              Type.Literal('previousPeriodMatchDayOfWeek'),
              Type.Literal('previousYear'),
              Type.Literal('previousYearMatchDayOfWeek'),
              Type.Literal('custom'),
            ]),
          ),
          previousTimeFrame: Type.Optional(
            Type.Object(
              {
                predefined: Type.Union([
                  Type.Literal('today'),
                  Type.Literal('yesterday'),
                  Type.Literal('last7Days'),
                  Type.Literal('last30Days'),
                  Type.Literal('last90Days'),
                  Type.Literal('last12Months'),
                  Type.Literal('lastCalendarYear'),
                  Type.Literal('customLookback'),
                  Type.Literal('customDateRange'),
                ]),
                lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                lookbackUnit: Type.Optional(
                  Type.Union([
                    Type.Union([
                      Type.Literal('hour'),
                      Type.Literal('day'),
                      Type.Literal('week'),
                      Type.Literal('month'),
                    ]),
                    Type.Null(),
                  ]),
                ),
                startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    grid: Type.Optional(
      Type.Object(
        {
          cols: Type.Optional(Type.Integer({ minimum: 1, maximum: 24, default: 24 })),
          rowHeight: Type.Optional(Type.Integer({ minimum: 8, default: 40 })),
        },
        { additionalProperties: false },
      ),
    ),
    projects: Type.Optional(Type.Array(Type.String())),
    nextUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    lastUpdated: Type.Optional(Type.String({ format: 'date-time' })),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    blocks: Type.Array(
      Type.Union([
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('metric-explorer'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.Optional(Type.String()),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            factMetricId: Type.String(),
            visualizationType: Type.Union([
              Type.Literal('histogram'),
              Type.Literal('bigNumber'),
              Type.Literal('timeseries'),
            ]),
            valueType: Type.Union([Type.Literal('avg'), Type.Literal('sum')]),
            metricAnalysisId: Type.String(),
            comparison: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Boolean(),
                  mode: Type.Optional(
                    Type.Union([
                      Type.Literal('previousPeriod'),
                      Type.Literal('previousPeriodMatchDayOfWeek'),
                      Type.Literal('previousYear'),
                      Type.Literal('previousYearMatchDayOfWeek'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  previousTimeFrame: Type.Optional(
                    Type.Object(
                      {
                        predefined: Type.Union([
                          Type.Literal('today'),
                          Type.Literal('yesterday'),
                          Type.Literal('last7Days'),
                          Type.Literal('last30Days'),
                          Type.Literal('last90Days'),
                          Type.Literal('last12Months'),
                          Type.Literal('lastCalendarYear'),
                          Type.Literal('customLookback'),
                          Type.Literal('customDateRange'),
                        ]),
                        lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        lookbackUnit: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal('hour'),
                              Type.Literal('day'),
                              Type.Literal('week'),
                              Type.Literal('month'),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            comparisonMetricAnalysisId: Type.Optional(Type.String()),
            analysisSettings: Type.Object(
              {
                userIdType: Type.String(),
                lookbackDays: Type.Number(),
                populationType: Type.Union([
                  Type.Literal('metric'),
                  Type.Literal('factTable'),
                  Type.Literal('exposureQuery'),
                  Type.Literal('population'),
                  Type.Literal('segment'),
                ]),
                populationId: Type.Union([Type.String(), Type.Null()]),
                additionalNumeratorFilters: Type.Optional(Type.Array(Type.String())),
                additionalDenominatorFilters: Type.Optional(Type.Array(Type.String())),
                startDate: Type.String(),
                endDate: Type.String(),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('markdown'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.Optional(Type.String()),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            content: Type.String(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('experiment-metadata'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.Optional(Type.String()),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            experimentId: Type.String(),
            showDescription: Type.Boolean(),
            showHypothesis: Type.Boolean(),
            showVariationImages: Type.Boolean(),
            variationIds: Type.Optional(Type.Array(Type.String())),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('experiment-metric'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.String(),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            experimentId: Type.String(),
            metricIds: Type.Array(Type.String()),
            variationIds: Type.Array(Type.String()),
            baselineRow: Type.Number(),
            differenceType: Type.Union([
              Type.Literal('absolute'),
              Type.Literal('relative'),
              Type.Literal('scaled'),
            ]),
            columnsFilter: Type.Array(
              Type.Union([
                Type.Literal('Metric & Variation Names'),
                Type.Literal('Baseline Average'),
                Type.Literal('Variation Averages'),
                Type.Literal('Chance to Win'),
                Type.Literal('CI Graph'),
                Type.Literal('Lift'),
              ]),
            ),
            sliceTagsFilter: Type.Array(Type.String()),
            metricTagFilter: Type.Array(Type.String()),
            sortBy: Type.Union([
              Type.Union([
                Type.Literal('metrics'),
                Type.Literal('metricTags'),
                Type.Literal('significance'),
                Type.Literal('change'),
              ]),
              Type.Null(),
            ]),
            sortDirection: Type.Union([
              Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
              Type.Null(),
            ]),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('metric-experiments'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.Optional(Type.String()),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            metricId: Type.String(),
            projects: Type.Array(Type.String()),
            experimentSearchString: Type.String(),
            differenceType: Type.Union([
              Type.Literal('absolute'),
              Type.Literal('relative'),
              Type.Literal('scaled'),
            ]),
            bandits: Type.Boolean(),
            startDateRange: Type.Optional(
              Type.Object(
                {
                  predefined: Type.Union([
                    Type.Literal('today'),
                    Type.Literal('yesterday'),
                    Type.Literal('last7Days'),
                    Type.Literal('last30Days'),
                    Type.Literal('last90Days'),
                    Type.Literal('last12Months'),
                    Type.Literal('lastCalendarYear'),
                    Type.Literal('customLookback'),
                    Type.Literal('customDateRange'),
                  ]),
                  lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                  lookbackUnit: Type.Optional(
                    Type.Union([
                      Type.Union([
                        Type.Literal('hour'),
                        Type.Literal('day'),
                        Type.Literal('week'),
                        Type.Literal('month'),
                      ]),
                      Type.Null(),
                    ]),
                  ),
                  startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                },
                { additionalProperties: false },
              ),
            ),
            endDateRange: Type.Optional(
              Type.Object(
                {
                  predefined: Type.Union([
                    Type.Literal('today'),
                    Type.Literal('yesterday'),
                    Type.Literal('last7Days'),
                    Type.Literal('last30Days'),
                    Type.Literal('last90Days'),
                    Type.Literal('last12Months'),
                    Type.Literal('lastCalendarYear'),
                    Type.Literal('customLookback'),
                    Type.Literal('customDateRange'),
                  ]),
                  lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                  lookbackUnit: Type.Optional(
                    Type.Union([
                      Type.Union([
                        Type.Literal('hour'),
                        Type.Literal('day'),
                        Type.Literal('week'),
                        Type.Literal('month'),
                      ]),
                      Type.Null(),
                    ]),
                  ),
                  startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                },
                { additionalProperties: false },
              ),
            ),
            columns: Type.Optional(
              Type.Array(
                Type.Object(
                  { id: Type.String(), visible: Type.Boolean() },
                  { additionalProperties: false },
                ),
              ),
            ),
            globalControlSettings: Type.Optional(
              Type.Object(
                {
                  dateRange: Type.Optional(Type.Boolean()),
                  projects: Type.Optional(Type.Boolean()),
                  experimentSearchString: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('experiments-scaled-impact'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.Optional(Type.String()),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            dateRange: Type.Object(
              {
                predefined: Type.Union([
                  Type.Literal('today'),
                  Type.Literal('yesterday'),
                  Type.Literal('last7Days'),
                  Type.Literal('last30Days'),
                  Type.Literal('last90Days'),
                  Type.Literal('last12Months'),
                  Type.Literal('lastCalendarYear'),
                  Type.Literal('customLookback'),
                  Type.Literal('customDateRange'),
                ]),
                lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                lookbackUnit: Type.Optional(
                  Type.Union([
                    Type.Union([
                      Type.Literal('hour'),
                      Type.Literal('day'),
                      Type.Literal('week'),
                      Type.Literal('month'),
                    ]),
                    Type.Null(),
                  ]),
                ),
                startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              },
              { additionalProperties: false },
            ),
            projects: Type.Array(Type.String()),
            experimentSearchString: Type.Optional(Type.String()),
            comparison: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Boolean(),
                  mode: Type.Optional(
                    Type.Union([
                      Type.Literal('previousPeriod'),
                      Type.Literal('previousPeriodMatchDayOfWeek'),
                      Type.Literal('previousYear'),
                      Type.Literal('previousYearMatchDayOfWeek'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  previousTimeFrame: Type.Optional(
                    Type.Object(
                      {
                        predefined: Type.Union([
                          Type.Literal('today'),
                          Type.Literal('yesterday'),
                          Type.Literal('last7Days'),
                          Type.Literal('last30Days'),
                          Type.Literal('last90Days'),
                          Type.Literal('last12Months'),
                          Type.Literal('lastCalendarYear'),
                          Type.Literal('customLookback'),
                          Type.Literal('customDateRange'),
                        ]),
                        lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        lookbackUnit: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal('hour'),
                              Type.Literal('day'),
                              Type.Literal('week'),
                              Type.Literal('month'),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            globalControlSettings: Type.Optional(
              Type.Object(
                {
                  dateRange: Type.Optional(Type.Boolean()),
                  projects: Type.Optional(Type.Boolean()),
                  experimentSearchString: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            metricId: Type.String(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('experiments-win-rate'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.Optional(Type.String()),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            dateRange: Type.Object(
              {
                predefined: Type.Union([
                  Type.Literal('today'),
                  Type.Literal('yesterday'),
                  Type.Literal('last7Days'),
                  Type.Literal('last30Days'),
                  Type.Literal('last90Days'),
                  Type.Literal('last12Months'),
                  Type.Literal('lastCalendarYear'),
                  Type.Literal('customLookback'),
                  Type.Literal('customDateRange'),
                ]),
                lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                lookbackUnit: Type.Optional(
                  Type.Union([
                    Type.Union([
                      Type.Literal('hour'),
                      Type.Literal('day'),
                      Type.Literal('week'),
                      Type.Literal('month'),
                    ]),
                    Type.Null(),
                  ]),
                ),
                startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              },
              { additionalProperties: false },
            ),
            projects: Type.Array(Type.String()),
            experimentSearchString: Type.Optional(Type.String()),
            comparison: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Boolean(),
                  mode: Type.Optional(
                    Type.Union([
                      Type.Literal('previousPeriod'),
                      Type.Literal('previousPeriodMatchDayOfWeek'),
                      Type.Literal('previousYear'),
                      Type.Literal('previousYearMatchDayOfWeek'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  previousTimeFrame: Type.Optional(
                    Type.Object(
                      {
                        predefined: Type.Union([
                          Type.Literal('today'),
                          Type.Literal('yesterday'),
                          Type.Literal('last7Days'),
                          Type.Literal('last30Days'),
                          Type.Literal('last90Days'),
                          Type.Literal('last12Months'),
                          Type.Literal('lastCalendarYear'),
                          Type.Literal('customLookback'),
                          Type.Literal('customDateRange'),
                        ]),
                        lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        lookbackUnit: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal('hour'),
                              Type.Literal('day'),
                              Type.Literal('week'),
                              Type.Literal('month'),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            globalControlSettings: Type.Optional(
              Type.Object(
                {
                  dateRange: Type.Optional(Type.Boolean()),
                  projects: Type.Optional(Type.Boolean()),
                  experimentSearchString: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            showProjectBreakdown: Type.Boolean(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('experiments-status'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.Optional(Type.String()),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            dateRange: Type.Object(
              {
                predefined: Type.Union([
                  Type.Literal('today'),
                  Type.Literal('yesterday'),
                  Type.Literal('last7Days'),
                  Type.Literal('last30Days'),
                  Type.Literal('last90Days'),
                  Type.Literal('last12Months'),
                  Type.Literal('lastCalendarYear'),
                  Type.Literal('customLookback'),
                  Type.Literal('customDateRange'),
                ]),
                lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                lookbackUnit: Type.Optional(
                  Type.Union([
                    Type.Union([
                      Type.Literal('hour'),
                      Type.Literal('day'),
                      Type.Literal('week'),
                      Type.Literal('month'),
                    ]),
                    Type.Null(),
                  ]),
                ),
                startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              },
              { additionalProperties: false },
            ),
            projects: Type.Array(Type.String()),
            experimentSearchString: Type.Optional(Type.String()),
            comparison: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Boolean(),
                  mode: Type.Optional(
                    Type.Union([
                      Type.Literal('previousPeriod'),
                      Type.Literal('previousPeriodMatchDayOfWeek'),
                      Type.Literal('previousYear'),
                      Type.Literal('previousYearMatchDayOfWeek'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  previousTimeFrame: Type.Optional(
                    Type.Object(
                      {
                        predefined: Type.Union([
                          Type.Literal('today'),
                          Type.Literal('yesterday'),
                          Type.Literal('last7Days'),
                          Type.Literal('last30Days'),
                          Type.Literal('last90Days'),
                          Type.Literal('last12Months'),
                          Type.Literal('lastCalendarYear'),
                          Type.Literal('customLookback'),
                          Type.Literal('customDateRange'),
                        ]),
                        lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        lookbackUnit: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal('hour'),
                              Type.Literal('day'),
                              Type.Literal('week'),
                              Type.Literal('month'),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            globalControlSettings: Type.Optional(
              Type.Object(
                {
                  dateRange: Type.Optional(Type.Boolean()),
                  projects: Type.Optional(Type.Boolean()),
                  experimentSearchString: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            dateGranularity: Type.Optional(
              Type.Union([
                Type.Literal('auto'),
                Type.Literal('hour'),
                Type.Literal('day'),
                Type.Literal('week'),
                Type.Literal('month'),
                Type.Literal('year'),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('experiment-dimension'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.String(),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            experimentId: Type.String(),
            dimensionId: Type.String(),
            dimensionValues: Type.Array(Type.String()),
            metricIds: Type.Array(Type.String()),
            variationIds: Type.Array(Type.String()),
            baselineRow: Type.Number(),
            differenceType: Type.Union([
              Type.Literal('absolute'),
              Type.Literal('relative'),
              Type.Literal('scaled'),
            ]),
            columnsFilter: Type.Array(
              Type.Union([
                Type.Literal('Metric & Variation Names'),
                Type.Literal('Baseline Average'),
                Type.Literal('Variation Averages'),
                Type.Literal('Chance to Win'),
                Type.Literal('CI Graph'),
                Type.Literal('Lift'),
              ]),
            ),
            metricTagFilter: Type.Array(Type.String()),
            sortBy: Type.Union([
              Type.Union([
                Type.Literal('metrics'),
                Type.Literal('metricTags'),
                Type.Literal('significance'),
                Type.Literal('change'),
              ]),
              Type.Null(),
            ]),
            sortDirection: Type.Union([
              Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
              Type.Null(),
            ]),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('experiment-time-series'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.String(),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            experimentId: Type.String(),
            metricId: Type.Optional(Type.String()),
            metricIds: Type.Array(Type.String()),
            variationIds: Type.Array(Type.String()),
            differenceType: Type.Union([
              Type.Literal('absolute'),
              Type.Literal('relative'),
              Type.Literal('scaled'),
            ]),
            sliceTagsFilter: Type.Array(Type.String()),
            metricTagFilter: Type.Array(Type.String()),
            sortBy: Type.Union([
              Type.Union([
                Type.Literal('metrics'),
                Type.Literal('metricTags'),
                Type.Literal('significance'),
                Type.Literal('change'),
              ]),
              Type.Null(),
            ]),
            sortDirection: Type.Union([
              Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
              Type.Null(),
            ]),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('experiment-traffic'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.Optional(Type.String()),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            experimentId: Type.String(),
            showTable: Type.Boolean(),
            showTimeseries: Type.Boolean(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('sql-explorer'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.Optional(Type.String()),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            savedQueryId: Type.String(),
            dataVizConfigIndex: Type.Optional(Type.Number()),
            blockConfig: Type.Array(Type.String()),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('metric-exploration'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.Optional(Type.String()),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            explorerAnalysisId: Type.String(),
            comparison: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Boolean(),
                  mode: Type.Optional(
                    Type.Union([
                      Type.Literal('previousPeriod'),
                      Type.Literal('previousPeriodMatchDayOfWeek'),
                      Type.Literal('previousYear'),
                      Type.Literal('previousYearMatchDayOfWeek'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  previousTimeFrame: Type.Optional(
                    Type.Object(
                      {
                        predefined: Type.Union([
                          Type.Literal('today'),
                          Type.Literal('yesterday'),
                          Type.Literal('last7Days'),
                          Type.Literal('last30Days'),
                          Type.Literal('last90Days'),
                          Type.Literal('last12Months'),
                          Type.Literal('lastCalendarYear'),
                          Type.Literal('customLookback'),
                          Type.Literal('customDateRange'),
                        ]),
                        lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        lookbackUnit: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal('hour'),
                              Type.Literal('day'),
                              Type.Literal('week'),
                              Type.Literal('month'),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            comparisonExplorerAnalysisId: Type.Optional(Type.String()),
            globalControlSettings: Type.Optional(
              Type.Object(
                { dateRange: Type.Optional(Type.Boolean()) },
                { additionalProperties: false },
              ),
            ),
            config: Type.Object(
              {
                datasource: Type.String({ description: 'ID of the datasource to query' }),
                dimensions: Type.Array(
                  Type.Union([
                    Type.Object(
                      {
                        dimensionType: Type.Literal('date'),
                        column: Type.Union([Type.String(), Type.Null()]),
                        dateGranularity: Type.Union([
                          Type.Literal('auto'),
                          Type.Literal('hour'),
                          Type.Literal('day'),
                          Type.Literal('week'),
                          Type.Literal('month'),
                          Type.Literal('year'),
                        ]),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('dynamic'),
                        column: Type.Union([Type.String(), Type.Null()]),
                        maxValues: Type.Number(),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('static'),
                        column: Type.String(),
                        values: Type.Array(Type.String()),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('slice'),
                        slices: Type.Array(
                          Type.Object(
                            {
                              name: Type.String(),
                              filters: Type.Array(
                                Type.Object(
                                  {
                                    operator: Type.Union([
                                      Type.Literal('='),
                                      Type.Literal('!='),
                                      Type.Literal('<'),
                                      Type.Literal('<='),
                                      Type.Literal('>'),
                                      Type.Literal('>='),
                                      Type.Literal('between'),
                                      Type.Literal('not_between'),
                                      Type.Literal('in'),
                                      Type.Literal('not_in'),
                                      Type.Literal('contains'),
                                      Type.Literal('not_contains'),
                                      Type.Literal('matches_pattern'),
                                      Type.Literal('not_matches_pattern'),
                                      Type.Literal('starts_with'),
                                      Type.Literal('ends_with'),
                                      Type.Literal('is_null'),
                                      Type.Literal('not_null'),
                                      Type.Literal('is_true'),
                                      Type.Literal('is_false'),
                                      Type.Literal('sql_expr'),
                                      Type.Literal('saved_filter'),
                                    ]),
                                    column: Type.Optional(Type.String()),
                                    values: Type.Optional(Type.Array(Type.String())),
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
                chartType: Type.Union([
                  Type.Literal('line'),
                  Type.Literal('area'),
                  Type.Literal('timeseries-table'),
                  Type.Literal('table'),
                  Type.Literal('bar'),
                  Type.Literal('stackedBar'),
                  Type.Literal('horizontalBar'),
                  Type.Literal('stackedHorizontalBar'),
                  Type.Literal('bigNumber'),
                  Type.Literal('rawTable'),
                ]),
                dateRange: Type.Object(
                  {
                    predefined: Type.Union([
                      Type.Literal('today'),
                      Type.Literal('yesterday'),
                      Type.Literal('last7Days'),
                      Type.Literal('last30Days'),
                      Type.Literal('last90Days'),
                      Type.Literal('last12Months'),
                      Type.Literal('lastCalendarYear'),
                      Type.Literal('customLookback'),
                      Type.Literal('customDateRange'),
                    ]),
                    lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    lookbackUnit: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal('hour'),
                          Type.Literal('day'),
                          Type.Literal('week'),
                          Type.Literal('month'),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  },
                  { additionalProperties: false },
                ),
                showAs: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('total'),
                      Type.Literal('per_unit'),
                      Type.Literal('percent_of_population'),
                      Type.Literal('per_population_member'),
                    ],
                    {
                      description: 'Deprecated: use `showAs` on each metric value.',
                      deprecated: true,
                    },
                  ),
                ),
                chartSettings: Type.Optional(
                  Type.Object(
                    {
                      categoryAxisLabel: Type.Optional(Type.String()),
                      valueAxisLabel: Type.Optional(Type.String()),
                      anchorYAxisToZero: Type.Optional(
                        Type.Boolean({
                          description:
                            'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        }),
                      ),
                      separateValueCharts: Type.Optional(
                        Type.Boolean({
                          description:
                            'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
                type: Type.Literal('metric'),
                dataset: Type.Object(
                  {
                    type: Type.Literal('metric'),
                    values: Type.Array(
                      Type.Object(
                        {
                          name: Type.String(),
                          rowFilters: Type.Array(
                            Type.Object(
                              {
                                operator: Type.Union([
                                  Type.Literal('='),
                                  Type.Literal('!='),
                                  Type.Literal('<'),
                                  Type.Literal('<='),
                                  Type.Literal('>'),
                                  Type.Literal('>='),
                                  Type.Literal('between'),
                                  Type.Literal('not_between'),
                                  Type.Literal('in'),
                                  Type.Literal('not_in'),
                                  Type.Literal('contains'),
                                  Type.Literal('not_contains'),
                                  Type.Literal('matches_pattern'),
                                  Type.Literal('not_matches_pattern'),
                                  Type.Literal('starts_with'),
                                  Type.Literal('ends_with'),
                                  Type.Literal('is_null'),
                                  Type.Literal('not_null'),
                                  Type.Literal('is_true'),
                                  Type.Literal('is_false'),
                                  Type.Literal('sql_expr'),
                                  Type.Literal('saved_filter'),
                                ]),
                                column: Type.Optional(Type.String()),
                                values: Type.Optional(Type.Array(Type.String())),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          type: Type.Literal('metric'),
                          metricId: Type.String(),
                          unit: Type.Union([Type.String(), Type.Null()]),
                          denominatorUnit: Type.Union([Type.String(), Type.Null()]),
                          showAs: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('total'),
                                Type.Literal('per_unit'),
                                Type.Literal('percent_of_population'),
                                Type.Literal('per_population_member'),
                              ],
                              {
                                description:
                                  "How a metric renders: `total` sums the numerator, `per_unit` divides it by the unit count (mean metrics only), `percent_of_population` divides it by the population's member count as a percentage (proportion metrics with a population only), and `per_population_member` divides it by the population's member count (mean metrics with a population only). Ignored for other metric types. Omit to use the default (`percent_of_population` for proportion metrics and `per_population_member` for mean metrics with a population, otherwise `per_unit` for mean metrics with `max` and `count distinct` aggregations, otherwise `total`).",
                              },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    population: Type.Optional(ExplorationPopulationSchema),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('fact-table-exploration'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.Optional(Type.String()),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            explorerAnalysisId: Type.String(),
            comparison: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Boolean(),
                  mode: Type.Optional(
                    Type.Union([
                      Type.Literal('previousPeriod'),
                      Type.Literal('previousPeriodMatchDayOfWeek'),
                      Type.Literal('previousYear'),
                      Type.Literal('previousYearMatchDayOfWeek'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  previousTimeFrame: Type.Optional(
                    Type.Object(
                      {
                        predefined: Type.Union([
                          Type.Literal('today'),
                          Type.Literal('yesterday'),
                          Type.Literal('last7Days'),
                          Type.Literal('last30Days'),
                          Type.Literal('last90Days'),
                          Type.Literal('last12Months'),
                          Type.Literal('lastCalendarYear'),
                          Type.Literal('customLookback'),
                          Type.Literal('customDateRange'),
                        ]),
                        lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        lookbackUnit: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal('hour'),
                              Type.Literal('day'),
                              Type.Literal('week'),
                              Type.Literal('month'),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            comparisonExplorerAnalysisId: Type.Optional(Type.String()),
            globalControlSettings: Type.Optional(
              Type.Object(
                { dateRange: Type.Optional(Type.Boolean()) },
                { additionalProperties: false },
              ),
            ),
            config: Type.Object(
              {
                datasource: Type.String({ description: 'ID of the datasource to query' }),
                dimensions: Type.Array(
                  Type.Union([
                    Type.Object(
                      {
                        dimensionType: Type.Literal('date'),
                        column: Type.Union([Type.String(), Type.Null()]),
                        dateGranularity: Type.Union([
                          Type.Literal('auto'),
                          Type.Literal('hour'),
                          Type.Literal('day'),
                          Type.Literal('week'),
                          Type.Literal('month'),
                          Type.Literal('year'),
                        ]),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('dynamic'),
                        column: Type.Union([Type.String(), Type.Null()]),
                        maxValues: Type.Number(),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('static'),
                        column: Type.String(),
                        values: Type.Array(Type.String()),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('slice'),
                        slices: Type.Array(
                          Type.Object(
                            {
                              name: Type.String(),
                              filters: Type.Array(
                                Type.Object(
                                  {
                                    operator: Type.Union([
                                      Type.Literal('='),
                                      Type.Literal('!='),
                                      Type.Literal('<'),
                                      Type.Literal('<='),
                                      Type.Literal('>'),
                                      Type.Literal('>='),
                                      Type.Literal('between'),
                                      Type.Literal('not_between'),
                                      Type.Literal('in'),
                                      Type.Literal('not_in'),
                                      Type.Literal('contains'),
                                      Type.Literal('not_contains'),
                                      Type.Literal('matches_pattern'),
                                      Type.Literal('not_matches_pattern'),
                                      Type.Literal('starts_with'),
                                      Type.Literal('ends_with'),
                                      Type.Literal('is_null'),
                                      Type.Literal('not_null'),
                                      Type.Literal('is_true'),
                                      Type.Literal('is_false'),
                                      Type.Literal('sql_expr'),
                                      Type.Literal('saved_filter'),
                                    ]),
                                    column: Type.Optional(Type.String()),
                                    values: Type.Optional(Type.Array(Type.String())),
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
                chartType: Type.Union([
                  Type.Literal('line'),
                  Type.Literal('area'),
                  Type.Literal('timeseries-table'),
                  Type.Literal('table'),
                  Type.Literal('bar'),
                  Type.Literal('stackedBar'),
                  Type.Literal('horizontalBar'),
                  Type.Literal('stackedHorizontalBar'),
                  Type.Literal('bigNumber'),
                  Type.Literal('rawTable'),
                ]),
                dateRange: Type.Object(
                  {
                    predefined: Type.Union([
                      Type.Literal('today'),
                      Type.Literal('yesterday'),
                      Type.Literal('last7Days'),
                      Type.Literal('last30Days'),
                      Type.Literal('last90Days'),
                      Type.Literal('last12Months'),
                      Type.Literal('lastCalendarYear'),
                      Type.Literal('customLookback'),
                      Type.Literal('customDateRange'),
                    ]),
                    lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    lookbackUnit: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal('hour'),
                          Type.Literal('day'),
                          Type.Literal('week'),
                          Type.Literal('month'),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  },
                  { additionalProperties: false },
                ),
                showAs: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('total'),
                      Type.Literal('per_unit'),
                      Type.Literal('percent_of_population'),
                      Type.Literal('per_population_member'),
                    ],
                    {
                      description: 'Deprecated: use `showAs` on each metric value.',
                      deprecated: true,
                    },
                  ),
                ),
                chartSettings: Type.Optional(
                  Type.Object(
                    {
                      categoryAxisLabel: Type.Optional(Type.String()),
                      valueAxisLabel: Type.Optional(Type.String()),
                      anchorYAxisToZero: Type.Optional(
                        Type.Boolean({
                          description:
                            'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        }),
                      ),
                      separateValueCharts: Type.Optional(
                        Type.Boolean({
                          description:
                            'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
                type: Type.Literal('fact_table'),
                dataset: Type.Object(
                  {
                    type: Type.Literal('fact_table'),
                    factTableId: Type.Union([Type.String(), Type.Null()]),
                    values: Type.Array(
                      Type.Object(
                        {
                          name: Type.String(),
                          rowFilters: Type.Array(
                            Type.Object(
                              {
                                operator: Type.Union([
                                  Type.Literal('='),
                                  Type.Literal('!='),
                                  Type.Literal('<'),
                                  Type.Literal('<='),
                                  Type.Literal('>'),
                                  Type.Literal('>='),
                                  Type.Literal('between'),
                                  Type.Literal('not_between'),
                                  Type.Literal('in'),
                                  Type.Literal('not_in'),
                                  Type.Literal('contains'),
                                  Type.Literal('not_contains'),
                                  Type.Literal('matches_pattern'),
                                  Type.Literal('not_matches_pattern'),
                                  Type.Literal('starts_with'),
                                  Type.Literal('ends_with'),
                                  Type.Literal('is_null'),
                                  Type.Literal('not_null'),
                                  Type.Literal('is_true'),
                                  Type.Literal('is_false'),
                                  Type.Literal('sql_expr'),
                                  Type.Literal('saved_filter'),
                                ]),
                                column: Type.Optional(Type.String()),
                                values: Type.Optional(Type.Array(Type.String())),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          type: Type.Literal('fact_table'),
                          valueType: Type.Union([
                            Type.Literal('unit_count'),
                            Type.Literal('count'),
                            Type.Literal('sum'),
                          ]),
                          valueColumn: Type.Union([Type.String(), Type.Null()]),
                          unit: Type.Union([Type.String(), Type.Null()]),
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
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('data-source-exploration'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.Optional(Type.String()),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            explorerAnalysisId: Type.String(),
            comparison: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Boolean(),
                  mode: Type.Optional(
                    Type.Union([
                      Type.Literal('previousPeriod'),
                      Type.Literal('previousPeriodMatchDayOfWeek'),
                      Type.Literal('previousYear'),
                      Type.Literal('previousYearMatchDayOfWeek'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  previousTimeFrame: Type.Optional(
                    Type.Object(
                      {
                        predefined: Type.Union([
                          Type.Literal('today'),
                          Type.Literal('yesterday'),
                          Type.Literal('last7Days'),
                          Type.Literal('last30Days'),
                          Type.Literal('last90Days'),
                          Type.Literal('last12Months'),
                          Type.Literal('lastCalendarYear'),
                          Type.Literal('customLookback'),
                          Type.Literal('customDateRange'),
                        ]),
                        lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        lookbackUnit: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal('hour'),
                              Type.Literal('day'),
                              Type.Literal('week'),
                              Type.Literal('month'),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            comparisonExplorerAnalysisId: Type.Optional(Type.String()),
            globalControlSettings: Type.Optional(
              Type.Object(
                { dateRange: Type.Optional(Type.Boolean()) },
                { additionalProperties: false },
              ),
            ),
            config: Type.Object(
              {
                datasource: Type.String({ description: 'ID of the datasource to query' }),
                dimensions: Type.Array(
                  Type.Union([
                    Type.Object(
                      {
                        dimensionType: Type.Literal('date'),
                        column: Type.Union([Type.String(), Type.Null()]),
                        dateGranularity: Type.Union([
                          Type.Literal('auto'),
                          Type.Literal('hour'),
                          Type.Literal('day'),
                          Type.Literal('week'),
                          Type.Literal('month'),
                          Type.Literal('year'),
                        ]),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('dynamic'),
                        column: Type.Union([Type.String(), Type.Null()]),
                        maxValues: Type.Number(),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('static'),
                        column: Type.String(),
                        values: Type.Array(Type.String()),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('slice'),
                        slices: Type.Array(
                          Type.Object(
                            {
                              name: Type.String(),
                              filters: Type.Array(
                                Type.Object(
                                  {
                                    operator: Type.Union([
                                      Type.Literal('='),
                                      Type.Literal('!='),
                                      Type.Literal('<'),
                                      Type.Literal('<='),
                                      Type.Literal('>'),
                                      Type.Literal('>='),
                                      Type.Literal('between'),
                                      Type.Literal('not_between'),
                                      Type.Literal('in'),
                                      Type.Literal('not_in'),
                                      Type.Literal('contains'),
                                      Type.Literal('not_contains'),
                                      Type.Literal('matches_pattern'),
                                      Type.Literal('not_matches_pattern'),
                                      Type.Literal('starts_with'),
                                      Type.Literal('ends_with'),
                                      Type.Literal('is_null'),
                                      Type.Literal('not_null'),
                                      Type.Literal('is_true'),
                                      Type.Literal('is_false'),
                                      Type.Literal('sql_expr'),
                                      Type.Literal('saved_filter'),
                                    ]),
                                    column: Type.Optional(Type.String()),
                                    values: Type.Optional(Type.Array(Type.String())),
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
                chartType: Type.Union([
                  Type.Literal('line'),
                  Type.Literal('area'),
                  Type.Literal('timeseries-table'),
                  Type.Literal('table'),
                  Type.Literal('bar'),
                  Type.Literal('stackedBar'),
                  Type.Literal('horizontalBar'),
                  Type.Literal('stackedHorizontalBar'),
                  Type.Literal('bigNumber'),
                  Type.Literal('rawTable'),
                ]),
                dateRange: Type.Object(
                  {
                    predefined: Type.Union([
                      Type.Literal('today'),
                      Type.Literal('yesterday'),
                      Type.Literal('last7Days'),
                      Type.Literal('last30Days'),
                      Type.Literal('last90Days'),
                      Type.Literal('last12Months'),
                      Type.Literal('lastCalendarYear'),
                      Type.Literal('customLookback'),
                      Type.Literal('customDateRange'),
                    ]),
                    lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    lookbackUnit: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal('hour'),
                          Type.Literal('day'),
                          Type.Literal('week'),
                          Type.Literal('month'),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  },
                  { additionalProperties: false },
                ),
                showAs: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('total'),
                      Type.Literal('per_unit'),
                      Type.Literal('percent_of_population'),
                      Type.Literal('per_population_member'),
                    ],
                    {
                      description: 'Deprecated: use `showAs` on each metric value.',
                      deprecated: true,
                    },
                  ),
                ),
                chartSettings: Type.Optional(
                  Type.Object(
                    {
                      categoryAxisLabel: Type.Optional(Type.String()),
                      valueAxisLabel: Type.Optional(Type.String()),
                      anchorYAxisToZero: Type.Optional(
                        Type.Boolean({
                          description:
                            'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        }),
                      ),
                      separateValueCharts: Type.Optional(
                        Type.Boolean({
                          description:
                            'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
                type: Type.Literal('data_source'),
                dataset: Type.Object(
                  {
                    type: Type.Literal('data_source'),
                    table: Type.String(),
                    path: Type.String(),
                    timestampColumn: Type.String(),
                    columnTypes: Type.Record(
                      Type.String(),
                      Type.Union([
                        Type.Literal('string'),
                        Type.Literal('number'),
                        Type.Literal('date'),
                        Type.Literal('boolean'),
                        Type.Literal('other'),
                      ]),
                      { propertyNames: Type.String() },
                    ),
                    values: Type.Array(
                      Type.Object(
                        {
                          name: Type.String(),
                          rowFilters: Type.Array(
                            Type.Object(
                              {
                                operator: Type.Union([
                                  Type.Literal('='),
                                  Type.Literal('!='),
                                  Type.Literal('<'),
                                  Type.Literal('<='),
                                  Type.Literal('>'),
                                  Type.Literal('>='),
                                  Type.Literal('between'),
                                  Type.Literal('not_between'),
                                  Type.Literal('in'),
                                  Type.Literal('not_in'),
                                  Type.Literal('contains'),
                                  Type.Literal('not_contains'),
                                  Type.Literal('matches_pattern'),
                                  Type.Literal('not_matches_pattern'),
                                  Type.Literal('starts_with'),
                                  Type.Literal('ends_with'),
                                  Type.Literal('is_null'),
                                  Type.Literal('not_null'),
                                  Type.Literal('is_true'),
                                  Type.Literal('is_false'),
                                  Type.Literal('sql_expr'),
                                  Type.Literal('saved_filter'),
                                ]),
                                column: Type.Optional(Type.String()),
                                values: Type.Optional(Type.Array(Type.String())),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          type: Type.Literal('data_source'),
                          valueType: Type.Union([
                            Type.Literal('unit_count'),
                            Type.Literal('count'),
                            Type.Literal('sum'),
                          ]),
                          valueColumn: Type.Union([Type.String(), Type.Null()]),
                          unit: Type.Union([Type.String(), Type.Null()]),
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
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('sql-exploration'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.Optional(Type.String()),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            explorerAnalysisId: Type.String(),
            comparison: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Boolean(),
                  mode: Type.Optional(
                    Type.Union([
                      Type.Literal('previousPeriod'),
                      Type.Literal('previousPeriodMatchDayOfWeek'),
                      Type.Literal('previousYear'),
                      Type.Literal('previousYearMatchDayOfWeek'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  previousTimeFrame: Type.Optional(
                    Type.Object(
                      {
                        predefined: Type.Union([
                          Type.Literal('today'),
                          Type.Literal('yesterday'),
                          Type.Literal('last7Days'),
                          Type.Literal('last30Days'),
                          Type.Literal('last90Days'),
                          Type.Literal('last12Months'),
                          Type.Literal('lastCalendarYear'),
                          Type.Literal('customLookback'),
                          Type.Literal('customDateRange'),
                        ]),
                        lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        lookbackUnit: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal('hour'),
                              Type.Literal('day'),
                              Type.Literal('week'),
                              Type.Literal('month'),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            comparisonExplorerAnalysisId: Type.Optional(Type.String()),
            globalControlSettings: Type.Optional(
              Type.Object(
                { dateRange: Type.Optional(Type.Boolean()) },
                { additionalProperties: false },
              ),
            ),
            config: Type.Object(
              {
                datasource: Type.String({ description: 'ID of the datasource to query' }),
                dimensions: Type.Array(
                  Type.Union([
                    Type.Object(
                      {
                        dimensionType: Type.Literal('date'),
                        column: Type.Union([Type.String(), Type.Null()]),
                        dateGranularity: Type.Union([
                          Type.Literal('auto'),
                          Type.Literal('hour'),
                          Type.Literal('day'),
                          Type.Literal('week'),
                          Type.Literal('month'),
                          Type.Literal('year'),
                        ]),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('dynamic'),
                        column: Type.Union([Type.String(), Type.Null()]),
                        maxValues: Type.Number(),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('static'),
                        column: Type.String(),
                        values: Type.Array(Type.String()),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('slice'),
                        slices: Type.Array(
                          Type.Object(
                            {
                              name: Type.String(),
                              filters: Type.Array(
                                Type.Object(
                                  {
                                    operator: Type.Union([
                                      Type.Literal('='),
                                      Type.Literal('!='),
                                      Type.Literal('<'),
                                      Type.Literal('<='),
                                      Type.Literal('>'),
                                      Type.Literal('>='),
                                      Type.Literal('between'),
                                      Type.Literal('not_between'),
                                      Type.Literal('in'),
                                      Type.Literal('not_in'),
                                      Type.Literal('contains'),
                                      Type.Literal('not_contains'),
                                      Type.Literal('matches_pattern'),
                                      Type.Literal('not_matches_pattern'),
                                      Type.Literal('starts_with'),
                                      Type.Literal('ends_with'),
                                      Type.Literal('is_null'),
                                      Type.Literal('not_null'),
                                      Type.Literal('is_true'),
                                      Type.Literal('is_false'),
                                      Type.Literal('sql_expr'),
                                      Type.Literal('saved_filter'),
                                    ]),
                                    column: Type.Optional(Type.String()),
                                    values: Type.Optional(Type.Array(Type.String())),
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
                chartType: Type.Union([
                  Type.Literal('line'),
                  Type.Literal('area'),
                  Type.Literal('timeseries-table'),
                  Type.Literal('table'),
                  Type.Literal('bar'),
                  Type.Literal('stackedBar'),
                  Type.Literal('horizontalBar'),
                  Type.Literal('stackedHorizontalBar'),
                  Type.Literal('bigNumber'),
                  Type.Literal('rawTable'),
                ]),
                dateRange: Type.Object(
                  {
                    predefined: Type.Union([
                      Type.Literal('today'),
                      Type.Literal('yesterday'),
                      Type.Literal('last7Days'),
                      Type.Literal('last30Days'),
                      Type.Literal('last90Days'),
                      Type.Literal('last12Months'),
                      Type.Literal('lastCalendarYear'),
                      Type.Literal('customLookback'),
                      Type.Literal('customDateRange'),
                    ]),
                    lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    lookbackUnit: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal('hour'),
                          Type.Literal('day'),
                          Type.Literal('week'),
                          Type.Literal('month'),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  },
                  { additionalProperties: false },
                ),
                showAs: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('total'),
                      Type.Literal('per_unit'),
                      Type.Literal('percent_of_population'),
                      Type.Literal('per_population_member'),
                    ],
                    {
                      description: 'Deprecated: use `showAs` on each metric value.',
                      deprecated: true,
                    },
                  ),
                ),
                chartSettings: Type.Optional(
                  Type.Object(
                    {
                      categoryAxisLabel: Type.Optional(Type.String()),
                      valueAxisLabel: Type.Optional(Type.String()),
                      anchorYAxisToZero: Type.Optional(
                        Type.Boolean({
                          description:
                            'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        }),
                      ),
                      separateValueCharts: Type.Optional(
                        Type.Boolean({
                          description:
                            'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
                type: Type.Literal('sql'),
                dataset: Type.Object(
                  {
                    type: Type.Literal('sql'),
                    sql: Type.String(),
                    timestampColumn: Type.Union([Type.String(), Type.Null()]),
                    columnTypes: Type.Record(
                      Type.String(),
                      Type.Union([
                        Type.Literal('string'),
                        Type.Literal('number'),
                        Type.Literal('date'),
                        Type.Literal('boolean'),
                        Type.Literal('other'),
                      ]),
                      { propertyNames: Type.String() },
                    ),
                    values: Type.Array(
                      Type.Object(
                        {
                          name: Type.String(),
                          rowFilters: Type.Array(
                            Type.Object(
                              {
                                operator: Type.Union([
                                  Type.Literal('='),
                                  Type.Literal('!='),
                                  Type.Literal('<'),
                                  Type.Literal('<='),
                                  Type.Literal('>'),
                                  Type.Literal('>='),
                                  Type.Literal('between'),
                                  Type.Literal('not_between'),
                                  Type.Literal('in'),
                                  Type.Literal('not_in'),
                                  Type.Literal('contains'),
                                  Type.Literal('not_contains'),
                                  Type.Literal('matches_pattern'),
                                  Type.Literal('not_matches_pattern'),
                                  Type.Literal('starts_with'),
                                  Type.Literal('ends_with'),
                                  Type.Literal('is_null'),
                                  Type.Literal('not_null'),
                                  Type.Literal('is_true'),
                                  Type.Literal('is_false'),
                                  Type.Literal('sql_expr'),
                                  Type.Literal('saved_filter'),
                                ]),
                                column: Type.Optional(Type.String()),
                                values: Type.Optional(Type.Array(Type.String())),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          type: Type.Literal('sql'),
                          valueType: Type.Union([
                            Type.Literal('unit_count'),
                            Type.Literal('count'),
                            Type.Literal('sum'),
                          ]),
                          valueColumn: Type.Union([Type.String(), Type.Null()]),
                          unit: Type.Union([Type.String(), Type.Null()]),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    hiddenColumns: Type.Optional(Type.Array(Type.String())),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            organization: Type.String(),
            id: Type.String(),
            uid: Type.String(),
            type: Type.Literal('funnel-exploration'),
            title: Type.String(),
            description: Type.String(),
            snapshotId: Type.Optional(Type.String()),
            layout: Type.Optional(
              Type.Object(
                {
                  x: Type.Integer({ minimum: 0, maximum: 23 }),
                  y: Type.Integer({ minimum: 0 }),
                  w: Type.Integer({ minimum: 1, maximum: 24 }),
                  h: Type.Integer({ minimum: 1 }),
                  static: Type.Optional(Type.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            explorerAnalysisId: Type.String(),
            comparison: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Boolean(),
                  mode: Type.Optional(
                    Type.Union([
                      Type.Literal('previousPeriod'),
                      Type.Literal('previousPeriodMatchDayOfWeek'),
                      Type.Literal('previousYear'),
                      Type.Literal('previousYearMatchDayOfWeek'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  previousTimeFrame: Type.Optional(
                    Type.Object(
                      {
                        predefined: Type.Union([
                          Type.Literal('today'),
                          Type.Literal('yesterday'),
                          Type.Literal('last7Days'),
                          Type.Literal('last30Days'),
                          Type.Literal('last90Days'),
                          Type.Literal('last12Months'),
                          Type.Literal('lastCalendarYear'),
                          Type.Literal('customLookback'),
                          Type.Literal('customDateRange'),
                        ]),
                        lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        lookbackUnit: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal('hour'),
                              Type.Literal('day'),
                              Type.Literal('week'),
                              Type.Literal('month'),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            comparisonExplorerAnalysisId: Type.Optional(Type.String()),
            globalControlSettings: Type.Optional(
              Type.Object(
                { dateRange: Type.Optional(Type.Boolean()) },
                { additionalProperties: false },
              ),
            ),
            config: Type.Object(
              {
                datasource: Type.String({ description: 'ID of the datasource to query' }),
                dimensions: Type.Array(
                  Type.Union([
                    Type.Object(
                      {
                        dimensionType: Type.Literal('date'),
                        column: Type.Union([Type.String(), Type.Null()]),
                        dateGranularity: Type.Union([
                          Type.Literal('auto'),
                          Type.Literal('hour'),
                          Type.Literal('day'),
                          Type.Literal('week'),
                          Type.Literal('month'),
                          Type.Literal('year'),
                        ]),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('dynamic'),
                        column: Type.Union([Type.String(), Type.Null()]),
                        maxValues: Type.Number(),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('static'),
                        column: Type.String(),
                        values: Type.Array(Type.String()),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        dimensionType: Type.Literal('slice'),
                        slices: Type.Array(
                          Type.Object(
                            {
                              name: Type.String(),
                              filters: Type.Array(
                                Type.Object(
                                  {
                                    operator: Type.Union([
                                      Type.Literal('='),
                                      Type.Literal('!='),
                                      Type.Literal('<'),
                                      Type.Literal('<='),
                                      Type.Literal('>'),
                                      Type.Literal('>='),
                                      Type.Literal('between'),
                                      Type.Literal('not_between'),
                                      Type.Literal('in'),
                                      Type.Literal('not_in'),
                                      Type.Literal('contains'),
                                      Type.Literal('not_contains'),
                                      Type.Literal('matches_pattern'),
                                      Type.Literal('not_matches_pattern'),
                                      Type.Literal('starts_with'),
                                      Type.Literal('ends_with'),
                                      Type.Literal('is_null'),
                                      Type.Literal('not_null'),
                                      Type.Literal('is_true'),
                                      Type.Literal('is_false'),
                                      Type.Literal('sql_expr'),
                                      Type.Literal('saved_filter'),
                                    ]),
                                    column: Type.Optional(Type.String()),
                                    values: Type.Optional(Type.Array(Type.String())),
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
                chartType: Type.Union([
                  Type.Literal('line'),
                  Type.Literal('area'),
                  Type.Literal('timeseries-table'),
                  Type.Literal('table'),
                  Type.Literal('bar'),
                  Type.Literal('stackedBar'),
                  Type.Literal('horizontalBar'),
                  Type.Literal('stackedHorizontalBar'),
                  Type.Literal('bigNumber'),
                  Type.Literal('rawTable'),
                ]),
                dateRange: Type.Object(
                  {
                    predefined: Type.Union([
                      Type.Literal('today'),
                      Type.Literal('yesterday'),
                      Type.Literal('last7Days'),
                      Type.Literal('last30Days'),
                      Type.Literal('last90Days'),
                      Type.Literal('last12Months'),
                      Type.Literal('lastCalendarYear'),
                      Type.Literal('customLookback'),
                      Type.Literal('customDateRange'),
                    ]),
                    lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    lookbackUnit: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal('hour'),
                          Type.Literal('day'),
                          Type.Literal('week'),
                          Type.Literal('month'),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  },
                  { additionalProperties: false },
                ),
                showAs: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('total'),
                      Type.Literal('per_unit'),
                      Type.Literal('percent_of_population'),
                      Type.Literal('per_population_member'),
                    ],
                    {
                      description: 'Deprecated: use `showAs` on each metric value.',
                      deprecated: true,
                    },
                  ),
                ),
                chartSettings: Type.Optional(
                  Type.Object(
                    {
                      categoryAxisLabel: Type.Optional(Type.String()),
                      valueAxisLabel: Type.Optional(Type.String()),
                      anchorYAxisToZero: Type.Optional(
                        Type.Boolean({
                          description:
                            'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        }),
                      ),
                      separateValueCharts: Type.Optional(
                        Type.Boolean({
                          description:
                            'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
                type: Type.Literal('funnel'),
                dataset: Type.Object(
                  {
                    type: Type.Literal('funnel'),
                    unit: Type.Union([Type.String(), Type.Null()]),
                    steps: Type.Array(
                      Type.Object(
                        {
                          name: Type.String(),
                          factTableId: Type.String(),
                          rowFilters: Type.Array(
                            Type.Object(
                              {
                                operator: Type.Union([
                                  Type.Literal('='),
                                  Type.Literal('!='),
                                  Type.Literal('<'),
                                  Type.Literal('<='),
                                  Type.Literal('>'),
                                  Type.Literal('>='),
                                  Type.Literal('between'),
                                  Type.Literal('not_between'),
                                  Type.Literal('in'),
                                  Type.Literal('not_in'),
                                  Type.Literal('contains'),
                                  Type.Literal('not_contains'),
                                  Type.Literal('matches_pattern'),
                                  Type.Literal('not_matches_pattern'),
                                  Type.Literal('starts_with'),
                                  Type.Literal('ends_with'),
                                  Type.Literal('is_null'),
                                  Type.Literal('not_null'),
                                  Type.Literal('is_true'),
                                  Type.Literal('is_false'),
                                  Type.Literal('sql_expr'),
                                  Type.Literal('saved_filter'),
                                ]),
                                column: Type.Optional(Type.String()),
                                values: Type.Optional(Type.Array(Type.String())),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          optional: Type.Boolean(),
                          conversionWindow: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  unit: Type.Union([
                                    Type.Literal('weeks'),
                                    Type.Literal('days'),
                                    Type.Literal('hours'),
                                    Type.Literal('minutes'),
                                  ]),
                                  value: Type.Number({ exclusiveMinimum: 0 }),
                                },
                                { additionalProperties: false },
                              ),
                              Type.Null(),
                            ]),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      { maxItems: 20 },
                    ),
                    concurrencyWindowSeconds: Type.Optional(Type.Integer({ minimum: 0 })),
                    yAxisScale: Type.Optional(
                      Type.Union([Type.Literal('count'), Type.Literal('percent')]),
                    ),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
            linkedFunnelMetricId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
  },
  { ref: 'Dashboard', additionalProperties: false },
)

export type Dashboard = Static<typeof DashboardSchema>

export const ContextualBanditSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    name: Type.String(),
    description: Type.Optional(Type.String()),
    project: Type.Optional(Type.String()),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    tags: Type.Array(Type.String()),
    archived: Type.Boolean(),
    status: Type.Union([Type.Literal('draft'), Type.Literal('running'), Type.Literal('stopped')]),
    dateStarted: Type.Optional(Type.String({ format: 'date-time' })),
    dateStopped: Type.Optional(Type.String({ format: 'date-time' })),
    trackingKey: Type.String(),
    hashAttribute: Type.String(),
    variations: Type.Array(
      Type.Object(
        {
          id: Type.String(),
          key: Type.String(),
          name: Type.String(),
          description: Type.Optional(Type.String()),
          status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('pending')])),
        },
        { additionalProperties: false },
      ),
    ),
    datasource: Type.String(),
    contextualBanditQueryId: Type.String(),
    coverage: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
    condition: Type.Optional(Type.String()),
    savedGroups: Type.Optional(
      Type.Array(
        Type.Object(
          {
            match: Type.Union([Type.Literal('all'), Type.Literal('none'), Type.Literal('any')]),
            ids: Type.Array(Type.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    prerequisites: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String(), condition: Type.String() },
          { additionalProperties: false },
        ),
      ),
    ),
    seed: Type.String(),
    variationWeights: Type.Optional(
      Type.Array(
        Type.Object(
          { variationId: Type.String(), weight: Type.Number() },
          { additionalProperties: false },
        ),
      ),
    ),
    currentLeafWeights: Type.Array(
      Type.Object(
        {
          leafId: Type.Integer(),
          condition: Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          weights: Type.Array(
            Type.Object(
              { variationId: Type.String(), weight: Type.Number() },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    banditVersion: Type.Integer({ minimum: 0 }),
    contextualAttributes: Type.Array(Type.String()),
    decisionMetric: Type.Optional(Type.String()),
    minUsersPerLeaf: Type.Integer({ exclusiveMinimum: 0 }),
    maxLeaves: Type.Integer({ exclusiveMinimum: 0 }),
    priorSampleSize: Type.Integer({ minimum: 0 }),
    holdoutPercent: Type.Number({ minimum: 0, maximum: 0.5 }),
    banditModelVersion: Type.Integer({ minimum: 0 }),
    scheduleValue: Type.Optional(Type.Number()),
    scheduleUnit: Type.Optional(Type.Union([Type.Literal('days'), Type.Literal('hours')])),
    burnInValue: Type.Optional(Type.Number()),
    burnInUnit: Type.Optional(Type.Union([Type.Literal('days'), Type.Literal('hours')])),
    conversionWindowValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    conversionWindowUnit: Type.Optional(
      Type.Union([Type.Union([Type.Literal('hours'), Type.Literal('days')]), Type.Null()]),
    ),
    stage: Type.Optional(
      Type.Union([Type.Literal('explore'), Type.Literal('exploit'), Type.Literal('paused')]),
    ),
    stageDateStarted: Type.Optional(Type.String({ format: 'date-time' })),
    analysisSummary: Type.Optional(
      Type.Object(
        {
          snapshotId: Type.String(),
          health: Type.Optional(
            Type.Object(
              {
                srm: Type.Union([Type.Number(), Type.Null()]),
                totalUsers: Type.Number(),
                multipleExposures: Type.Optional(Type.Number()),
                variationIds: Type.Optional(Type.Array(Type.String())),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    autoSnapshots: Type.Optional(Type.Boolean()),
    nextSnapshotAttempt: Type.Optional(Type.String({ format: 'date-time' })),
    hasVisualChangesets: Type.Optional(Type.Boolean()),
  },
  { ref: 'ContextualBandit', additionalProperties: false },
)

export type ContextualBandit = Static<typeof ContextualBanditSchema>

export const ContextualBanditQuerySchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    datasourceId: Type.String(),
    name: Type.String(),
    description: Type.Optional(Type.String()),
    userIdType: Type.String(),
    query: Type.String(),
    targetingAttributeColumns: Type.Array(Type.String()),
  },
  { ref: 'ContextualBanditQuery', additionalProperties: false },
)

export type ContextualBanditQuery = Static<typeof ContextualBanditQuerySchema>

export const InterleavingExposureQuerySchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    datasourceId: Type.String(),
    name: Type.String({ minLength: 1 }),
    description: Type.Optional(Type.String()),
    userIdTypes: Type.Array(Type.String({ minLength: 1 }), { minItems: 1, maxItems: 1 }),
    query: Type.String({ minLength: 1 }),
  },
  { ref: 'InterleavingExposureQuery', additionalProperties: false },
)

export type InterleavingExposureQuery = Static<typeof InterleavingExposureQuerySchema>

export const InterleavingSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    name: Type.String(),
    description: Type.Optional(Type.String()),
    project: Type.Optional(Type.String()),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    tags: Type.Array(Type.String()),
    archived: Type.Boolean(),
    status: Type.Union([Type.Literal('draft'), Type.Literal('running'), Type.Literal('stopped')]),
    dateStarted: Type.Optional(Type.String({ format: 'date-time' })),
    dateStopped: Type.Optional(Type.String({ format: 'date-time' })),
    key: Type.String({ description: 'The key your code passes to `interleave()` as `key`' }),
    trackingKey: Type.String({ description: 'The `experiment_id` recorded in exposures' }),
    hashAttribute: Type.String(),
    seed: Type.String(),
    variations: Type.Object(
      {
        control: Type.Object(
          {
            id: Type.String(),
            key: Type.String(),
            name: Type.String(),
            description: Type.Optional(Type.String()),
            config: Type.String({ description: "The ranker's config, as a JSON string" }),
          },
          { additionalProperties: false, description: 'The default ranker.' },
        ),
        treatment: Type.Object(
          {
            id: Type.String(),
            key: Type.String(),
            name: Type.String(),
            description: Type.Optional(Type.String()),
            config: Type.String({ description: "The ranker's config, as a JSON string" }),
          },
          { additionalProperties: false, description: 'The ranker being tested against control.' },
        ),
      },
      { additionalProperties: false, description: 'Exactly two rankers, by role.' },
    ),
    jsonSchema: Type.Union([
      Type.Object(
        {
          schemaType: Type.Union([Type.Literal('schema'), Type.Literal('simple')]),
          schema: Type.String(),
          simple: Type.Object(
            {
              type: Type.Union([
                Type.Literal('object'),
                Type.Literal('object[]'),
                Type.Literal('primitive'),
                Type.Literal('primitive[]'),
              ]),
              fields: Type.Array(
                Type.Object(
                  {
                    key: Type.String({ maxLength: 64 }),
                    type: Type.Union([
                      Type.Literal('integer'),
                      Type.Literal('float'),
                      Type.Literal('string'),
                      Type.Literal('boolean'),
                    ]),
                    required: Type.Boolean(),
                    default: Type.String({ maxLength: 256 }),
                    description: Type.String({ maxLength: 10000 }),
                    enum: Type.Array(Type.String({ maxLength: 256 }), { maxItems: 256 }),
                    min: Type.Optional(Type.Number()),
                    max: Type.Optional(Type.Number()),
                    nullable: Type.Optional(Type.Boolean()),
                    jsonSchema: Type.Optional(Type.String()),
                  },
                  { additionalProperties: false },
                ),
              ),
              additionalProperties: Type.Optional(Type.Boolean()),
              invariants: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      name: Type.String({ maxLength: 128 }),
                      rule: Type.String(),
                      message: Type.String({ maxLength: 10000 }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
            { additionalProperties: false },
          ),
          enabled: Type.Boolean(),
          date: Type.String({ format: 'date-time' }),
        },
        { additionalProperties: false, description: "Validation schema for the rankers' configs" },
      ),
      Type.Null(),
    ]),
    datasourceId: Type.String(),
    interleavingExposureQueryId: Type.String(),
    userIdType: Type.String(),
    metrics: Type.Array(
      Type.Object(
        {
          id: Type.String(),
          analyses: Type.Array(
            Type.Union([
              Type.Object({ type: Type.Literal('paired') }, { additionalProperties: false }),
              Type.Object(
                { type: Type.Literal('preference'), attribution: Type.Literal('exposureCount') },
                { additionalProperties: false },
              ),
            ]),
            { minItems: 1 },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    coverage: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
    condition: Type.Optional(Type.String()),
    savedGroups: Type.Optional(
      Type.Array(
        Type.Object(
          {
            match: Type.Union([Type.Literal('all'), Type.Literal('none'), Type.Literal('any')]),
            ids: Type.Array(Type.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    prerequisites: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String(), condition: Type.String() },
          { additionalProperties: false },
        ),
      ),
    ),
    environmentSettings: Type.Record(
      Type.String(),
      Type.Object({ enabled: Type.Boolean() }, { additionalProperties: false }),
      { propertyNames: Type.String() },
    ),
    autoSnapshots: Type.Optional(Type.Boolean()),
    nextSnapshotAttempt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Interleaving', additionalProperties: false },
)

export type Interleaving = Static<typeof InterleavingSchema>

export const InterleavingSnapshotSchema = Type.Object(
  {
    id: Type.String(),
    interleavingId: Type.String(),
    status: Type.Union([Type.Literal('running'), Type.Literal('success'), Type.Literal('error')]),
    error: Type.Optional(Type.String()),
    dateCreated: Type.String({ format: 'date-time' }),
    runStarted: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    settings: Type.Object(
      {
        trackingKey: Type.String(),
        datasourceId: Type.String(),
        interleavingExposureQueryId: Type.String(),
        userIdType: Type.String(),
        variations: Type.Object(
          {
            control: Type.Object(
              { id: Type.String(), key: Type.String({ pattern: '\\S' }), name: Type.String() },
              { additionalProperties: false },
            ),
            treatment: Type.Object(
              { id: Type.String(), key: Type.String({ pattern: '\\S' }), name: Type.String() },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        metrics: Type.Array(
          Type.Object(
            {
              id: Type.String(),
              analyses: Type.Array(
                Type.Union([
                  Type.Object({ type: Type.Literal('paired') }, { additionalProperties: false }),
                  Type.Object(
                    {
                      type: Type.Literal('preference'),
                      attribution: Type.Literal('exposureCount'),
                    },
                    { additionalProperties: false },
                  ),
                ]),
                { minItems: 1 },
              ),
            },
            { additionalProperties: false },
          ),
        ),
        pValueThreshold: Type.Number(),
        startDate: Type.String({ format: 'date-time' }),
        endDate: Type.String({ format: 'date-time' }),
      },
      { additionalProperties: false },
    ),
    results: Type.Optional(
      Type.Array(
        Type.Object(
          {
            metricId: Type.String(),
            analysis: Type.Union([
              Type.Object({ type: Type.Literal('paired') }, { additionalProperties: false }),
              Type.Object(
                { type: Type.Literal('preference'), attribution: Type.Literal('exposureCount') },
                { additionalProperties: false },
              ),
            ]),
            users: Type.Number(),
            denominator: Type.Number(),
            control: Type.Object(
              { value: Type.Number(), cr: Type.Number() },
              { additionalProperties: false },
            ),
            treatment: Type.Object(
              { value: Type.Number(), cr: Type.Number() },
              { additionalProperties: false },
            ),
            test: Type.Object(
              {
                method: Type.Union(
                  [Type.Literal('paired_delta_t'), Type.Literal('exact_binomial_sign')],
                  {
                    description:
                      'Which test produced this result. paired_delta_t: paired delta-method t-test on per-user credited rates (paired analysis). exact_binomial_sign: exact binomial sign test over non-tied users with a Clopper-Pearson interval (preference analysis).',
                  },
                ),
                expected: Type.Number(),
                ci: Type.Tuple([
                  Type.Union([Type.Number(), Type.Null()]),
                  Type.Union([Type.Number(), Type.Null()]),
                ]),
                pValue: Type.Union([Type.Number(), Type.Null()]),
                errorMessage: Type.Union([Type.String(), Type.Null()]),
                pValueErrorMessage: Type.Union([
                  Type.Union([
                    Type.Literal('NUMERICAL_PVALUE_NOT_CONVERGED'),
                    Type.Literal('ALPHA_GREATER_THAN_0.5_FOR_SEQUENTIAL_ONE_SIDED_TEST'),
                  ]),
                  Type.Null(),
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
    usersExposed: Type.Optional(
      Type.Number({
        description:
          'Distinct units in the exposure query. Absent on snapshots run before this was recorded.',
      }),
    ),
  },
  { ref: 'InterleavingSnapshot', additionalProperties: false },
)

export type InterleavingSnapshot = Static<typeof InterleavingSnapshotSchema>

export const InterleavingSnapshotStatusSchema = Type.Object(
  {
    id: Type.String(),
    status: Type.Union([Type.Literal('running'), Type.Literal('success'), Type.Literal('error')]),
    error: Type.Optional(Type.String()),
    dateCreated: Type.String({ format: 'date-time' }),
    runStarted: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    queries: Type.Array(
      Type.Object(
        {
          query: Type.String(),
          status: Type.Union([
            Type.Literal('queued'),
            Type.Literal('running'),
            Type.Literal('failed'),
            Type.Literal('partially-succeeded'),
            Type.Literal('succeeded'),
          ]),
          name: Type.String(),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'InterleavingSnapshotStatus', additionalProperties: false },
)

export type InterleavingSnapshotStatus = Static<typeof InterleavingSnapshotStatusSchema>

export const CustomFieldSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    name: Type.String(),
    description: Type.Optional(Type.String()),
    placeholder: Type.Optional(Type.String()),
    defaultValue: Type.Optional(
      Type.Union([
        Type.String(),
        Type.Number(),
        Type.Boolean(),
        Type.String({ format: 'date-time' }),
        Type.String({
          format: 'date',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))$',
        }),
        Type.Array(Type.String()),
        Type.Array(Type.Number()),
        Type.Array(Type.Boolean()),
        Type.Array(Type.String({ format: 'date-time' })),
        Type.Array(
          Type.String({
            format: 'date',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))$',
          }),
        ),
      ]),
    ),
    type: Type.Union([
      Type.Literal('text'),
      Type.Literal('textarea'),
      Type.Literal('markdown'),
      Type.Literal('enum'),
      Type.Literal('multiselect'),
      Type.Literal('url'),
      Type.Literal('number'),
      Type.Literal('boolean'),
      Type.Literal('date'),
      Type.Literal('datetime'),
    ]),
    values: Type.Optional(Type.String()),
    creatable: Type.Optional(Type.Boolean()),
    required: Type.Boolean(),
    creator: Type.Optional(Type.String()),
    projects: Type.Optional(Type.Array(Type.String())),
    sections: Type.Array(
      Type.Union([Type.Literal('feature'), Type.Literal('experiment'), Type.Literal('attribute')]),
    ),
    active: Type.Optional(Type.Boolean()),
  },
  { ref: 'CustomField', additionalProperties: false },
)

export type CustomField = Static<typeof CustomFieldSchema>

export const MetricGroupSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    name: Type.String(),
    description: Type.String({ maxLength: 10000 }),
    tags: Type.Array(Type.String()),
    projects: Type.Array(Type.String()),
    metrics: Type.Array(Type.String()),
    datasource: Type.String(),
    archived: Type.Boolean(),
  },
  { ref: 'MetricGroup', additionalProperties: false },
)

export type MetricGroup = Static<typeof MetricGroupSchema>

export const TeamSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    name: Type.String(),
    createdBy: Type.String(),
    description: Type.String(),
    role: Type.String(),
    limitAccessByEnvironment: Type.Boolean(),
    environments: Type.Array(Type.String()),
    projectRoles: Type.Optional(
      Type.Array(
        Type.Object(
          {
            role: Type.String(),
            limitAccessByEnvironment: Type.Boolean(),
            environments: Type.Array(Type.String()),
            teams: Type.Optional(Type.Array(Type.String())),
            additionalRoles: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    role: Type.String(),
                    limitAccessByEnvironment: Type.Boolean(),
                    environments: Type.Array(Type.String()),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
            project: Type.String(),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    members: Type.Array(Type.String(), { readOnly: true }),
    managedByIdp: Type.Boolean(),
    managedBy: Type.Optional(
      Type.Union([
        Type.Object(
          { type: Type.Literal('vercel'), resourceId: Type.String() },
          { additionalProperties: false },
        ),
      ]),
    ),
    defaultProject: Type.Optional(Type.String()),
  },
  { ref: 'Team', additionalProperties: false },
)

export type Team = Static<typeof TeamSchema>

export const ExperimentTemplateSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    project: Type.Optional(Type.String()),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    templateMetadata: Type.Object(
      { name: Type.String(), description: Type.Optional(Type.String({ maxLength: 10000 })) },
      { additionalProperties: false },
    ),
    type: Type.Literal('standard'),
    hypothesis: Type.Optional(Type.String()),
    description: Type.Optional(Type.String({ maxLength: 10000 })),
    tags: Type.Optional(Type.Array(Type.String())),
    customFields: Type.Optional(
      Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
    ),
    datasource: Type.String(),
    exposureQuery: Type.Object(
      {
        id: Type.String({ description: "The ID of one of the data source's assignment queries." }),
        identifierType: Type.Union([
          Type.String({
            description:
              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
          }),
          Type.Null(),
        ]),
      },
      {
        additionalProperties: false,
        description: 'The assignment query, grouping its ID with the identifier type analyzed on.',
      },
    ),
    exposureQueryId: Type.String({
      description: 'Deprecated: use `exposureQuery`.',
      deprecated: true,
    }),
    isClusterExperiment: Type.Optional(Type.Boolean()),
    clusterSubUnitIdentifier: Type.Optional(Type.String()),
    hashAttribute: Type.Optional(Type.String()),
    fallbackAttribute: Type.Optional(Type.String()),
    disableStickyBucketing: Type.Optional(Type.Boolean()),
    goalMetrics: Type.Optional(Type.Array(Type.String())),
    secondaryMetrics: Type.Optional(Type.Array(Type.String())),
    guardrailMetrics: Type.Optional(Type.Array(Type.String())),
    activationMetric: Type.Optional(Type.String()),
    statsEngine: Type.Union([Type.Literal('bayesian'), Type.Literal('frequentist')]),
    segment: Type.Optional(Type.String()),
    skipPartialData: Type.Optional(Type.Boolean()),
    targeting: Type.Object(
      {
        coverage: Type.Number({ minimum: 0, maximum: 1 }),
        savedGroups: Type.Optional(
          Type.Array(
            Type.Object(
              {
                match: Type.Union([Type.Literal('all'), Type.Literal('none'), Type.Literal('any')]),
                ids: Type.Array(Type.String()),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        prerequisites: Type.Optional(
          Type.Array(
            Type.Object(
              { id: Type.String(), condition: Type.String() },
              { additionalProperties: false },
            ),
          ),
        ),
        condition: Type.String(),
      },
      { additionalProperties: false },
    ),
    customMetricSlices: Type.Optional(
      Type.Array(
        Type.Object(
          {
            slices: Type.Array(
              Type.Object(
                { column: Type.String(), levels: Type.Array(Type.String()) },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'ExperimentTemplate', additionalProperties: false },
)

export type ExperimentTemplate = Static<typeof ExperimentTemplateSchema>

export const AnalyticsExplorationSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    datasource: Type.String(),
    status: Type.Union([Type.Literal('running'), Type.Literal('success'), Type.Literal('error')]),
    dateStart: Type.String(),
    dateEnd: Type.String(),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    result: Type.Object(
      {
        rows: Type.Array(
          Type.Object(
            {
              dimensions: Type.Array(Type.Union([Type.String(), Type.Null()])),
              values: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      metricId: Type.String(),
                      numerator: Type.Union([Type.Number(), Type.Null()]),
                      denominator: Type.Union([Type.Number(), Type.Null()]),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              populationCount: Type.Optional(
                Type.Number({
                  description:
                    "**Beta** — this field is new and may change in backwards-incompatible ways. Number of units in the dataset's population for this row. Only present when the request has a population; each value's numerator and denominator keep their usual meaning, limited to population members.",
                }),
              ),
              steps: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      count: Type.Number(),
                      timeFromPrevSumHrs: Type.Union([Type.Number(), Type.Null()]),
                      timeFromPrevSumSquaresHrs: Type.Union([Type.Number(), Type.Null()]),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              journey: Type.Optional(
                Type.Union([
                  Type.Object(
                    {
                      kind: Type.Literal('path'),
                      direction: Type.Union([Type.Literal('forward'), Type.Literal('backward')]),
                      levels: Type.Array(Type.String()),
                      count: Type.Number(),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    {
                      kind: Type.Literal('committed'),
                      direction: Type.Union([Type.Literal('forward'), Type.Literal('backward')]),
                      stepIndex: Type.Number(),
                      value: Type.String(),
                      count: Type.Number(),
                    },
                    { additionalProperties: false },
                  ),
                ]),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        rawRows: Type.Optional(
          Type.Array(Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() })),
        ),
        truncated: Type.Optional(Type.Boolean()),
      },
      { additionalProperties: false },
    ),
    config: Type.Union([
      Type.Object(
        {
          datasource: Type.String({ description: 'ID of the datasource to query' }),
          dimensions: Type.Array(
            Type.Union([
              Type.Object(
                {
                  dimensionType: Type.Literal('date'),
                  column: Type.Union([Type.String(), Type.Null()]),
                  dateGranularity: Type.Union([
                    Type.Literal('auto'),
                    Type.Literal('hour'),
                    Type.Literal('day'),
                    Type.Literal('week'),
                    Type.Literal('month'),
                    Type.Literal('year'),
                  ]),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('dynamic'),
                  column: Type.Union([Type.String(), Type.Null()]),
                  maxValues: Type.Number(),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('static'),
                  column: Type.String(),
                  values: Type.Array(Type.String()),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('slice'),
                  slices: Type.Array(
                    Type.Object(
                      {
                        name: Type.String(),
                        filters: Type.Array(
                          Type.Object(
                            {
                              operator: Type.Union([
                                Type.Literal('='),
                                Type.Literal('!='),
                                Type.Literal('<'),
                                Type.Literal('<='),
                                Type.Literal('>'),
                                Type.Literal('>='),
                                Type.Literal('between'),
                                Type.Literal('not_between'),
                                Type.Literal('in'),
                                Type.Literal('not_in'),
                                Type.Literal('contains'),
                                Type.Literal('not_contains'),
                                Type.Literal('matches_pattern'),
                                Type.Literal('not_matches_pattern'),
                                Type.Literal('starts_with'),
                                Type.Literal('ends_with'),
                                Type.Literal('is_null'),
                                Type.Literal('not_null'),
                                Type.Literal('is_true'),
                                Type.Literal('is_false'),
                                Type.Literal('sql_expr'),
                                Type.Literal('saved_filter'),
                              ]),
                              column: Type.Optional(Type.String()),
                              values: Type.Optional(Type.Array(Type.String())),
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
          chartType: Type.Union([
            Type.Literal('line'),
            Type.Literal('area'),
            Type.Literal('timeseries-table'),
            Type.Literal('table'),
            Type.Literal('bar'),
            Type.Literal('stackedBar'),
            Type.Literal('horizontalBar'),
            Type.Literal('stackedHorizontalBar'),
            Type.Literal('bigNumber'),
            Type.Literal('rawTable'),
          ]),
          dateRange: Type.Object(
            {
              predefined: Type.Union([
                Type.Literal('today'),
                Type.Literal('yesterday'),
                Type.Literal('last7Days'),
                Type.Literal('last30Days'),
                Type.Literal('last90Days'),
                Type.Literal('last12Months'),
                Type.Literal('lastCalendarYear'),
                Type.Literal('customLookback'),
                Type.Literal('customDateRange'),
              ]),
              lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
              lookbackUnit: Type.Optional(
                Type.Union([
                  Type.Union([
                    Type.Literal('hour'),
                    Type.Literal('day'),
                    Type.Literal('week'),
                    Type.Literal('month'),
                  ]),
                  Type.Null(),
                ]),
              ),
              startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
          showAs: Type.Optional(
            Type.Union(
              [
                Type.Literal('total'),
                Type.Literal('per_unit'),
                Type.Literal('percent_of_population'),
                Type.Literal('per_population_member'),
              ],
              { description: 'Deprecated: use `showAs` on each metric value.', deprecated: true },
            ),
          ),
          chartSettings: Type.Optional(
            Type.Object(
              {
                categoryAxisLabel: Type.Optional(Type.String()),
                valueAxisLabel: Type.Optional(Type.String()),
                anchorYAxisToZero: Type.Optional(
                  Type.Boolean({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  }),
                ),
                separateValueCharts: Type.Optional(
                  Type.Boolean({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          type: Type.Literal('metric'),
          dataset: Type.Object(
            {
              type: Type.Literal('metric'),
              values: Type.Array(
                Type.Object(
                  {
                    name: Type.String(),
                    rowFilters: Type.Array(
                      Type.Object(
                        {
                          operator: Type.Union([
                            Type.Literal('='),
                            Type.Literal('!='),
                            Type.Literal('<'),
                            Type.Literal('<='),
                            Type.Literal('>'),
                            Type.Literal('>='),
                            Type.Literal('between'),
                            Type.Literal('not_between'),
                            Type.Literal('in'),
                            Type.Literal('not_in'),
                            Type.Literal('contains'),
                            Type.Literal('not_contains'),
                            Type.Literal('matches_pattern'),
                            Type.Literal('not_matches_pattern'),
                            Type.Literal('starts_with'),
                            Type.Literal('ends_with'),
                            Type.Literal('is_null'),
                            Type.Literal('not_null'),
                            Type.Literal('is_true'),
                            Type.Literal('is_false'),
                            Type.Literal('sql_expr'),
                            Type.Literal('saved_filter'),
                          ]),
                          column: Type.Optional(Type.String()),
                          values: Type.Optional(Type.Array(Type.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    type: Type.Literal('metric'),
                    metricId: Type.String(),
                    unit: Type.Union([Type.String(), Type.Null()]),
                    denominatorUnit: Type.Union([Type.String(), Type.Null()]),
                    showAs: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('total'),
                          Type.Literal('per_unit'),
                          Type.Literal('percent_of_population'),
                          Type.Literal('per_population_member'),
                        ],
                        {
                          description:
                            "How a metric renders: `total` sums the numerator, `per_unit` divides it by the unit count (mean metrics only), `percent_of_population` divides it by the population's member count as a percentage (proportion metrics with a population only), and `per_population_member` divides it by the population's member count (mean metrics with a population only). Ignored for other metric types. Omit to use the default (`percent_of_population` for proportion metrics and `per_population_member` for mean metrics with a population, otherwise `per_unit` for mean metrics with `max` and `count distinct` aggregations, otherwise `total`).",
                        },
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
              population: Type.Optional(ExplorationPopulationSchema),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          datasource: Type.String({ description: 'ID of the datasource to query' }),
          dimensions: Type.Array(
            Type.Union([
              Type.Object(
                {
                  dimensionType: Type.Literal('date'),
                  column: Type.Union([Type.String(), Type.Null()]),
                  dateGranularity: Type.Union([
                    Type.Literal('auto'),
                    Type.Literal('hour'),
                    Type.Literal('day'),
                    Type.Literal('week'),
                    Type.Literal('month'),
                    Type.Literal('year'),
                  ]),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('dynamic'),
                  column: Type.Union([Type.String(), Type.Null()]),
                  maxValues: Type.Number(),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('static'),
                  column: Type.String(),
                  values: Type.Array(Type.String()),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('slice'),
                  slices: Type.Array(
                    Type.Object(
                      {
                        name: Type.String(),
                        filters: Type.Array(
                          Type.Object(
                            {
                              operator: Type.Union([
                                Type.Literal('='),
                                Type.Literal('!='),
                                Type.Literal('<'),
                                Type.Literal('<='),
                                Type.Literal('>'),
                                Type.Literal('>='),
                                Type.Literal('between'),
                                Type.Literal('not_between'),
                                Type.Literal('in'),
                                Type.Literal('not_in'),
                                Type.Literal('contains'),
                                Type.Literal('not_contains'),
                                Type.Literal('matches_pattern'),
                                Type.Literal('not_matches_pattern'),
                                Type.Literal('starts_with'),
                                Type.Literal('ends_with'),
                                Type.Literal('is_null'),
                                Type.Literal('not_null'),
                                Type.Literal('is_true'),
                                Type.Literal('is_false'),
                                Type.Literal('sql_expr'),
                                Type.Literal('saved_filter'),
                              ]),
                              column: Type.Optional(Type.String()),
                              values: Type.Optional(Type.Array(Type.String())),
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
          chartType: Type.Union([
            Type.Literal('line'),
            Type.Literal('area'),
            Type.Literal('timeseries-table'),
            Type.Literal('table'),
            Type.Literal('bar'),
            Type.Literal('stackedBar'),
            Type.Literal('horizontalBar'),
            Type.Literal('stackedHorizontalBar'),
            Type.Literal('bigNumber'),
            Type.Literal('rawTable'),
          ]),
          dateRange: Type.Object(
            {
              predefined: Type.Union([
                Type.Literal('today'),
                Type.Literal('yesterday'),
                Type.Literal('last7Days'),
                Type.Literal('last30Days'),
                Type.Literal('last90Days'),
                Type.Literal('last12Months'),
                Type.Literal('lastCalendarYear'),
                Type.Literal('customLookback'),
                Type.Literal('customDateRange'),
              ]),
              lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
              lookbackUnit: Type.Optional(
                Type.Union([
                  Type.Union([
                    Type.Literal('hour'),
                    Type.Literal('day'),
                    Type.Literal('week'),
                    Type.Literal('month'),
                  ]),
                  Type.Null(),
                ]),
              ),
              startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
          showAs: Type.Optional(
            Type.Union(
              [
                Type.Literal('total'),
                Type.Literal('per_unit'),
                Type.Literal('percent_of_population'),
                Type.Literal('per_population_member'),
              ],
              { description: 'Deprecated: use `showAs` on each metric value.', deprecated: true },
            ),
          ),
          chartSettings: Type.Optional(
            Type.Object(
              {
                categoryAxisLabel: Type.Optional(Type.String()),
                valueAxisLabel: Type.Optional(Type.String()),
                anchorYAxisToZero: Type.Optional(
                  Type.Boolean({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  }),
                ),
                separateValueCharts: Type.Optional(
                  Type.Boolean({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          type: Type.Literal('fact_table'),
          dataset: Type.Object(
            {
              type: Type.Literal('fact_table'),
              factTableId: Type.Union([Type.String(), Type.Null()]),
              values: Type.Array(
                Type.Object(
                  {
                    name: Type.String(),
                    rowFilters: Type.Array(
                      Type.Object(
                        {
                          operator: Type.Union([
                            Type.Literal('='),
                            Type.Literal('!='),
                            Type.Literal('<'),
                            Type.Literal('<='),
                            Type.Literal('>'),
                            Type.Literal('>='),
                            Type.Literal('between'),
                            Type.Literal('not_between'),
                            Type.Literal('in'),
                            Type.Literal('not_in'),
                            Type.Literal('contains'),
                            Type.Literal('not_contains'),
                            Type.Literal('matches_pattern'),
                            Type.Literal('not_matches_pattern'),
                            Type.Literal('starts_with'),
                            Type.Literal('ends_with'),
                            Type.Literal('is_null'),
                            Type.Literal('not_null'),
                            Type.Literal('is_true'),
                            Type.Literal('is_false'),
                            Type.Literal('sql_expr'),
                            Type.Literal('saved_filter'),
                          ]),
                          column: Type.Optional(Type.String()),
                          values: Type.Optional(Type.Array(Type.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    type: Type.Literal('fact_table'),
                    valueType: Type.Union([
                      Type.Literal('unit_count'),
                      Type.Literal('count'),
                      Type.Literal('sum'),
                    ]),
                    valueColumn: Type.Union([Type.String(), Type.Null()]),
                    unit: Type.Union([Type.String(), Type.Null()]),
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
      Type.Object(
        {
          datasource: Type.String({ description: 'ID of the datasource to query' }),
          dimensions: Type.Array(
            Type.Union([
              Type.Object(
                {
                  dimensionType: Type.Literal('date'),
                  column: Type.Union([Type.String(), Type.Null()]),
                  dateGranularity: Type.Union([
                    Type.Literal('auto'),
                    Type.Literal('hour'),
                    Type.Literal('day'),
                    Type.Literal('week'),
                    Type.Literal('month'),
                    Type.Literal('year'),
                  ]),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('dynamic'),
                  column: Type.Union([Type.String(), Type.Null()]),
                  maxValues: Type.Number(),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('static'),
                  column: Type.String(),
                  values: Type.Array(Type.String()),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('slice'),
                  slices: Type.Array(
                    Type.Object(
                      {
                        name: Type.String(),
                        filters: Type.Array(
                          Type.Object(
                            {
                              operator: Type.Union([
                                Type.Literal('='),
                                Type.Literal('!='),
                                Type.Literal('<'),
                                Type.Literal('<='),
                                Type.Literal('>'),
                                Type.Literal('>='),
                                Type.Literal('between'),
                                Type.Literal('not_between'),
                                Type.Literal('in'),
                                Type.Literal('not_in'),
                                Type.Literal('contains'),
                                Type.Literal('not_contains'),
                                Type.Literal('matches_pattern'),
                                Type.Literal('not_matches_pattern'),
                                Type.Literal('starts_with'),
                                Type.Literal('ends_with'),
                                Type.Literal('is_null'),
                                Type.Literal('not_null'),
                                Type.Literal('is_true'),
                                Type.Literal('is_false'),
                                Type.Literal('sql_expr'),
                                Type.Literal('saved_filter'),
                              ]),
                              column: Type.Optional(Type.String()),
                              values: Type.Optional(Type.Array(Type.String())),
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
          chartType: Type.Union([
            Type.Literal('line'),
            Type.Literal('area'),
            Type.Literal('timeseries-table'),
            Type.Literal('table'),
            Type.Literal('bar'),
            Type.Literal('stackedBar'),
            Type.Literal('horizontalBar'),
            Type.Literal('stackedHorizontalBar'),
            Type.Literal('bigNumber'),
            Type.Literal('rawTable'),
          ]),
          dateRange: Type.Object(
            {
              predefined: Type.Union([
                Type.Literal('today'),
                Type.Literal('yesterday'),
                Type.Literal('last7Days'),
                Type.Literal('last30Days'),
                Type.Literal('last90Days'),
                Type.Literal('last12Months'),
                Type.Literal('lastCalendarYear'),
                Type.Literal('customLookback'),
                Type.Literal('customDateRange'),
              ]),
              lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
              lookbackUnit: Type.Optional(
                Type.Union([
                  Type.Union([
                    Type.Literal('hour'),
                    Type.Literal('day'),
                    Type.Literal('week'),
                    Type.Literal('month'),
                  ]),
                  Type.Null(),
                ]),
              ),
              startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
          showAs: Type.Optional(
            Type.Union(
              [
                Type.Literal('total'),
                Type.Literal('per_unit'),
                Type.Literal('percent_of_population'),
                Type.Literal('per_population_member'),
              ],
              { description: 'Deprecated: use `showAs` on each metric value.', deprecated: true },
            ),
          ),
          chartSettings: Type.Optional(
            Type.Object(
              {
                categoryAxisLabel: Type.Optional(Type.String()),
                valueAxisLabel: Type.Optional(Type.String()),
                anchorYAxisToZero: Type.Optional(
                  Type.Boolean({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  }),
                ),
                separateValueCharts: Type.Optional(
                  Type.Boolean({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          type: Type.Literal('data_source'),
          dataset: Type.Object(
            {
              type: Type.Literal('data_source'),
              table: Type.String(),
              path: Type.String(),
              timestampColumn: Type.String(),
              columnTypes: Type.Record(
                Type.String(),
                Type.Union([
                  Type.Literal('string'),
                  Type.Literal('number'),
                  Type.Literal('date'),
                  Type.Literal('boolean'),
                  Type.Literal('other'),
                ]),
                { propertyNames: Type.String() },
              ),
              values: Type.Array(
                Type.Object(
                  {
                    name: Type.String(),
                    rowFilters: Type.Array(
                      Type.Object(
                        {
                          operator: Type.Union([
                            Type.Literal('='),
                            Type.Literal('!='),
                            Type.Literal('<'),
                            Type.Literal('<='),
                            Type.Literal('>'),
                            Type.Literal('>='),
                            Type.Literal('between'),
                            Type.Literal('not_between'),
                            Type.Literal('in'),
                            Type.Literal('not_in'),
                            Type.Literal('contains'),
                            Type.Literal('not_contains'),
                            Type.Literal('matches_pattern'),
                            Type.Literal('not_matches_pattern'),
                            Type.Literal('starts_with'),
                            Type.Literal('ends_with'),
                            Type.Literal('is_null'),
                            Type.Literal('not_null'),
                            Type.Literal('is_true'),
                            Type.Literal('is_false'),
                            Type.Literal('sql_expr'),
                            Type.Literal('saved_filter'),
                          ]),
                          column: Type.Optional(Type.String()),
                          values: Type.Optional(Type.Array(Type.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    type: Type.Literal('data_source'),
                    valueType: Type.Union([
                      Type.Literal('unit_count'),
                      Type.Literal('count'),
                      Type.Literal('sum'),
                    ]),
                    valueColumn: Type.Union([Type.String(), Type.Null()]),
                    unit: Type.Union([Type.String(), Type.Null()]),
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
      Type.Object(
        {
          datasource: Type.String({ description: 'ID of the datasource to query' }),
          dimensions: Type.Array(
            Type.Union([
              Type.Object(
                {
                  dimensionType: Type.Literal('date'),
                  column: Type.Union([Type.String(), Type.Null()]),
                  dateGranularity: Type.Union([
                    Type.Literal('auto'),
                    Type.Literal('hour'),
                    Type.Literal('day'),
                    Type.Literal('week'),
                    Type.Literal('month'),
                    Type.Literal('year'),
                  ]),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('dynamic'),
                  column: Type.Union([Type.String(), Type.Null()]),
                  maxValues: Type.Number(),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('static'),
                  column: Type.String(),
                  values: Type.Array(Type.String()),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('slice'),
                  slices: Type.Array(
                    Type.Object(
                      {
                        name: Type.String(),
                        filters: Type.Array(
                          Type.Object(
                            {
                              operator: Type.Union([
                                Type.Literal('='),
                                Type.Literal('!='),
                                Type.Literal('<'),
                                Type.Literal('<='),
                                Type.Literal('>'),
                                Type.Literal('>='),
                                Type.Literal('between'),
                                Type.Literal('not_between'),
                                Type.Literal('in'),
                                Type.Literal('not_in'),
                                Type.Literal('contains'),
                                Type.Literal('not_contains'),
                                Type.Literal('matches_pattern'),
                                Type.Literal('not_matches_pattern'),
                                Type.Literal('starts_with'),
                                Type.Literal('ends_with'),
                                Type.Literal('is_null'),
                                Type.Literal('not_null'),
                                Type.Literal('is_true'),
                                Type.Literal('is_false'),
                                Type.Literal('sql_expr'),
                                Type.Literal('saved_filter'),
                              ]),
                              column: Type.Optional(Type.String()),
                              values: Type.Optional(Type.Array(Type.String())),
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
          chartType: Type.Union([
            Type.Literal('line'),
            Type.Literal('area'),
            Type.Literal('timeseries-table'),
            Type.Literal('table'),
            Type.Literal('bar'),
            Type.Literal('stackedBar'),
            Type.Literal('horizontalBar'),
            Type.Literal('stackedHorizontalBar'),
            Type.Literal('bigNumber'),
            Type.Literal('rawTable'),
          ]),
          dateRange: Type.Object(
            {
              predefined: Type.Union([
                Type.Literal('today'),
                Type.Literal('yesterday'),
                Type.Literal('last7Days'),
                Type.Literal('last30Days'),
                Type.Literal('last90Days'),
                Type.Literal('last12Months'),
                Type.Literal('lastCalendarYear'),
                Type.Literal('customLookback'),
                Type.Literal('customDateRange'),
              ]),
              lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
              lookbackUnit: Type.Optional(
                Type.Union([
                  Type.Union([
                    Type.Literal('hour'),
                    Type.Literal('day'),
                    Type.Literal('week'),
                    Type.Literal('month'),
                  ]),
                  Type.Null(),
                ]),
              ),
              startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
          showAs: Type.Optional(
            Type.Union(
              [
                Type.Literal('total'),
                Type.Literal('per_unit'),
                Type.Literal('percent_of_population'),
                Type.Literal('per_population_member'),
              ],
              { description: 'Deprecated: use `showAs` on each metric value.', deprecated: true },
            ),
          ),
          chartSettings: Type.Optional(
            Type.Object(
              {
                categoryAxisLabel: Type.Optional(Type.String()),
                valueAxisLabel: Type.Optional(Type.String()),
                anchorYAxisToZero: Type.Optional(
                  Type.Boolean({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  }),
                ),
                separateValueCharts: Type.Optional(
                  Type.Boolean({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          type: Type.Literal('sql'),
          dataset: Type.Object(
            {
              type: Type.Literal('sql'),
              sql: Type.String(),
              timestampColumn: Type.Union([Type.String(), Type.Null()]),
              columnTypes: Type.Record(
                Type.String(),
                Type.Union([
                  Type.Literal('string'),
                  Type.Literal('number'),
                  Type.Literal('date'),
                  Type.Literal('boolean'),
                  Type.Literal('other'),
                ]),
                { propertyNames: Type.String() },
              ),
              values: Type.Array(
                Type.Object(
                  {
                    name: Type.String(),
                    rowFilters: Type.Array(
                      Type.Object(
                        {
                          operator: Type.Union([
                            Type.Literal('='),
                            Type.Literal('!='),
                            Type.Literal('<'),
                            Type.Literal('<='),
                            Type.Literal('>'),
                            Type.Literal('>='),
                            Type.Literal('between'),
                            Type.Literal('not_between'),
                            Type.Literal('in'),
                            Type.Literal('not_in'),
                            Type.Literal('contains'),
                            Type.Literal('not_contains'),
                            Type.Literal('matches_pattern'),
                            Type.Literal('not_matches_pattern'),
                            Type.Literal('starts_with'),
                            Type.Literal('ends_with'),
                            Type.Literal('is_null'),
                            Type.Literal('not_null'),
                            Type.Literal('is_true'),
                            Type.Literal('is_false'),
                            Type.Literal('sql_expr'),
                            Type.Literal('saved_filter'),
                          ]),
                          column: Type.Optional(Type.String()),
                          values: Type.Optional(Type.Array(Type.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    type: Type.Literal('sql'),
                    valueType: Type.Union([
                      Type.Literal('unit_count'),
                      Type.Literal('count'),
                      Type.Literal('sum'),
                    ]),
                    valueColumn: Type.Union([Type.String(), Type.Null()]),
                    unit: Type.Union([Type.String(), Type.Null()]),
                  },
                  { additionalProperties: false },
                ),
              ),
              hiddenColumns: Type.Optional(Type.Array(Type.String())),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          datasource: Type.String({ description: 'ID of the datasource to query' }),
          dimensions: Type.Array(
            Type.Union([
              Type.Object(
                {
                  dimensionType: Type.Literal('date'),
                  column: Type.Union([Type.String(), Type.Null()]),
                  dateGranularity: Type.Union([
                    Type.Literal('auto'),
                    Type.Literal('hour'),
                    Type.Literal('day'),
                    Type.Literal('week'),
                    Type.Literal('month'),
                    Type.Literal('year'),
                  ]),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('dynamic'),
                  column: Type.Union([Type.String(), Type.Null()]),
                  maxValues: Type.Number(),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('static'),
                  column: Type.String(),
                  values: Type.Array(Type.String()),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('slice'),
                  slices: Type.Array(
                    Type.Object(
                      {
                        name: Type.String(),
                        filters: Type.Array(
                          Type.Object(
                            {
                              operator: Type.Union([
                                Type.Literal('='),
                                Type.Literal('!='),
                                Type.Literal('<'),
                                Type.Literal('<='),
                                Type.Literal('>'),
                                Type.Literal('>='),
                                Type.Literal('between'),
                                Type.Literal('not_between'),
                                Type.Literal('in'),
                                Type.Literal('not_in'),
                                Type.Literal('contains'),
                                Type.Literal('not_contains'),
                                Type.Literal('matches_pattern'),
                                Type.Literal('not_matches_pattern'),
                                Type.Literal('starts_with'),
                                Type.Literal('ends_with'),
                                Type.Literal('is_null'),
                                Type.Literal('not_null'),
                                Type.Literal('is_true'),
                                Type.Literal('is_false'),
                                Type.Literal('sql_expr'),
                                Type.Literal('saved_filter'),
                              ]),
                              column: Type.Optional(Type.String()),
                              values: Type.Optional(Type.Array(Type.String())),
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
          chartType: Type.Union([
            Type.Literal('line'),
            Type.Literal('area'),
            Type.Literal('timeseries-table'),
            Type.Literal('table'),
            Type.Literal('bar'),
            Type.Literal('stackedBar'),
            Type.Literal('horizontalBar'),
            Type.Literal('stackedHorizontalBar'),
            Type.Literal('bigNumber'),
            Type.Literal('rawTable'),
          ]),
          dateRange: Type.Object(
            {
              predefined: Type.Union([
                Type.Literal('today'),
                Type.Literal('yesterday'),
                Type.Literal('last7Days'),
                Type.Literal('last30Days'),
                Type.Literal('last90Days'),
                Type.Literal('last12Months'),
                Type.Literal('lastCalendarYear'),
                Type.Literal('customLookback'),
                Type.Literal('customDateRange'),
              ]),
              lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
              lookbackUnit: Type.Optional(
                Type.Union([
                  Type.Union([
                    Type.Literal('hour'),
                    Type.Literal('day'),
                    Type.Literal('week'),
                    Type.Literal('month'),
                  ]),
                  Type.Null(),
                ]),
              ),
              startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
          showAs: Type.Optional(
            Type.Union(
              [
                Type.Literal('total'),
                Type.Literal('per_unit'),
                Type.Literal('percent_of_population'),
                Type.Literal('per_population_member'),
              ],
              { description: 'Deprecated: use `showAs` on each metric value.', deprecated: true },
            ),
          ),
          chartSettings: Type.Optional(
            Type.Object(
              {
                categoryAxisLabel: Type.Optional(Type.String()),
                valueAxisLabel: Type.Optional(Type.String()),
                anchorYAxisToZero: Type.Optional(
                  Type.Boolean({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  }),
                ),
                separateValueCharts: Type.Optional(
                  Type.Boolean({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          type: Type.Literal('funnel'),
          dataset: Type.Object(
            {
              type: Type.Literal('funnel'),
              unit: Type.Union([Type.String(), Type.Null()]),
              steps: Type.Array(
                Type.Object(
                  {
                    name: Type.String(),
                    factTableId: Type.String(),
                    rowFilters: Type.Array(
                      Type.Object(
                        {
                          operator: Type.Union([
                            Type.Literal('='),
                            Type.Literal('!='),
                            Type.Literal('<'),
                            Type.Literal('<='),
                            Type.Literal('>'),
                            Type.Literal('>='),
                            Type.Literal('between'),
                            Type.Literal('not_between'),
                            Type.Literal('in'),
                            Type.Literal('not_in'),
                            Type.Literal('contains'),
                            Type.Literal('not_contains'),
                            Type.Literal('matches_pattern'),
                            Type.Literal('not_matches_pattern'),
                            Type.Literal('starts_with'),
                            Type.Literal('ends_with'),
                            Type.Literal('is_null'),
                            Type.Literal('not_null'),
                            Type.Literal('is_true'),
                            Type.Literal('is_false'),
                            Type.Literal('sql_expr'),
                            Type.Literal('saved_filter'),
                          ]),
                          column: Type.Optional(Type.String()),
                          values: Type.Optional(Type.Array(Type.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    optional: Type.Boolean(),
                    conversionWindow: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            unit: Type.Union([
                              Type.Literal('weeks'),
                              Type.Literal('days'),
                              Type.Literal('hours'),
                              Type.Literal('minutes'),
                            ]),
                            value: Type.Number({ exclusiveMinimum: 0 }),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Null(),
                      ]),
                    ),
                  },
                  { additionalProperties: false },
                ),
                { maxItems: 20 },
              ),
              concurrencyWindowSeconds: Type.Optional(Type.Integer({ minimum: 0 })),
              yAxisScale: Type.Optional(
                Type.Union([Type.Literal('count'), Type.Literal('percent')]),
              ),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          datasource: Type.String({ description: 'ID of the datasource to query' }),
          dimensions: Type.Array(
            Type.Union([
              Type.Object(
                {
                  dimensionType: Type.Literal('date'),
                  column: Type.Union([Type.String(), Type.Null()]),
                  dateGranularity: Type.Union([
                    Type.Literal('auto'),
                    Type.Literal('hour'),
                    Type.Literal('day'),
                    Type.Literal('week'),
                    Type.Literal('month'),
                    Type.Literal('year'),
                  ]),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('dynamic'),
                  column: Type.Union([Type.String(), Type.Null()]),
                  maxValues: Type.Number(),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('static'),
                  column: Type.String(),
                  values: Type.Array(Type.String()),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  dimensionType: Type.Literal('slice'),
                  slices: Type.Array(
                    Type.Object(
                      {
                        name: Type.String(),
                        filters: Type.Array(
                          Type.Object(
                            {
                              operator: Type.Union([
                                Type.Literal('='),
                                Type.Literal('!='),
                                Type.Literal('<'),
                                Type.Literal('<='),
                                Type.Literal('>'),
                                Type.Literal('>='),
                                Type.Literal('between'),
                                Type.Literal('not_between'),
                                Type.Literal('in'),
                                Type.Literal('not_in'),
                                Type.Literal('contains'),
                                Type.Literal('not_contains'),
                                Type.Literal('matches_pattern'),
                                Type.Literal('not_matches_pattern'),
                                Type.Literal('starts_with'),
                                Type.Literal('ends_with'),
                                Type.Literal('is_null'),
                                Type.Literal('not_null'),
                                Type.Literal('is_true'),
                                Type.Literal('is_false'),
                                Type.Literal('sql_expr'),
                                Type.Literal('saved_filter'),
                              ]),
                              column: Type.Optional(Type.String()),
                              values: Type.Optional(Type.Array(Type.String())),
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
          chartType: Type.Union([
            Type.Literal('line'),
            Type.Literal('area'),
            Type.Literal('timeseries-table'),
            Type.Literal('table'),
            Type.Literal('bar'),
            Type.Literal('stackedBar'),
            Type.Literal('horizontalBar'),
            Type.Literal('stackedHorizontalBar'),
            Type.Literal('bigNumber'),
            Type.Literal('rawTable'),
          ]),
          dateRange: Type.Object(
            {
              predefined: Type.Union([
                Type.Literal('today'),
                Type.Literal('yesterday'),
                Type.Literal('last7Days'),
                Type.Literal('last30Days'),
                Type.Literal('last90Days'),
                Type.Literal('last12Months'),
                Type.Literal('lastCalendarYear'),
                Type.Literal('customLookback'),
                Type.Literal('customDateRange'),
              ]),
              lookbackValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
              lookbackUnit: Type.Optional(
                Type.Union([
                  Type.Union([
                    Type.Literal('hour'),
                    Type.Literal('day'),
                    Type.Literal('week'),
                    Type.Literal('month'),
                  ]),
                  Type.Null(),
                ]),
              ),
              startDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
          showAs: Type.Optional(
            Type.Union(
              [
                Type.Literal('total'),
                Type.Literal('per_unit'),
                Type.Literal('percent_of_population'),
                Type.Literal('per_population_member'),
              ],
              { description: 'Deprecated: use `showAs` on each metric value.', deprecated: true },
            ),
          ),
          chartSettings: Type.Optional(
            Type.Object(
              {
                categoryAxisLabel: Type.Optional(Type.String()),
                valueAxisLabel: Type.Optional(Type.String()),
                anchorYAxisToZero: Type.Optional(
                  Type.Boolean({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  }),
                ),
                separateValueCharts: Type.Optional(
                  Type.Boolean({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          type: Type.Literal('journey'),
          dataset: Type.Object(
            {
              type: Type.Literal('journey'),
              factTableId: Type.Union([Type.String(), Type.Null()]),
              unit: Type.Union([Type.String(), Type.Null()]),
              stepColumns: Type.Array(Type.String(), { maxItems: 3 }),
              stepGroups: Type.Optional(
                Type.Array(
                  Type.Object(
                    { column: Type.String(), pattern: Type.String() },
                    { additionalProperties: false },
                  ),
                  { maxItems: 25 },
                ),
              ),
              anchorStepValues: Type.Union([Type.Array(Type.String()), Type.Null()]),
              direction: Type.Union([Type.Literal('forward'), Type.Literal('backward')]),
              rowFilters: Type.Array(
                Type.Object(
                  {
                    operator: Type.Union([
                      Type.Literal('='),
                      Type.Literal('!='),
                      Type.Literal('<'),
                      Type.Literal('<='),
                      Type.Literal('>'),
                      Type.Literal('>='),
                      Type.Literal('between'),
                      Type.Literal('not_between'),
                      Type.Literal('in'),
                      Type.Literal('not_in'),
                      Type.Literal('contains'),
                      Type.Literal('not_contains'),
                      Type.Literal('matches_pattern'),
                      Type.Literal('not_matches_pattern'),
                      Type.Literal('starts_with'),
                      Type.Literal('ends_with'),
                      Type.Literal('is_null'),
                      Type.Literal('not_null'),
                      Type.Literal('is_true'),
                      Type.Literal('is_false'),
                      Type.Literal('sql_expr'),
                      Type.Literal('saved_filter'),
                    ]),
                    column: Type.Optional(Type.String()),
                    values: Type.Optional(Type.Array(Type.String())),
                  },
                  { additionalProperties: false },
                ),
              ),
              path: Type.Array(
                Type.Object({ value: Type.String() }, { additionalProperties: false }),
                { maxItems: 15 },
              ),
              lookaheadDepth: Type.Integer({ minimum: 1, maximum: 4 }),
              optionsPerStep: Type.Array(Type.Integer({ minimum: 2, maximum: 50 })),
              heightScale: Type.Optional(
                Type.Union([Type.Literal('relative'), Type.Literal('absolute')]),
              ),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
    ]),
  },
  { ref: 'AnalyticsExploration', additionalProperties: false },
)

export type AnalyticsExploration = Static<typeof AnalyticsExplorationSchema>

export const RampScheduleTemplateSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    name: Type.String(),
    steps: Type.Array(
      Type.Object(
        {
          interval: Type.Union([Type.Number({ exclusiveMinimum: 0 }), Type.Null()], {
            description:
              "Hold duration in seconds before this step's gates are evaluated. null = no time gate (advance as soon as holdConditions clear).",
          }),
          approvalNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          monitored: Type.Optional(
            Type.Boolean({
              description:
                'When true, this step runs A/B traffic analysis while active. Treatment = [0, coverage), control = [0.5, 0.5+coverage). Arms are equal-sized and non-adjacent: step-ups only add users, never reassign existing ones. The UI caps monitored-step coverage at 0.5 so control end never exceeds 1.0. The SDK uses explicit hash ranges on the experiment rule to prevent bucketing shifts across monitored/unmonitored transitions.',
            }),
          ),
          holdConditions: Type.Optional(
            Type.Object(
              {
                minSampleSize: Type.Optional(Type.Integer({ exclusiveMinimum: 0 })),
                requiresApproval: Type.Optional(Type.Boolean()),
              },
              { additionalProperties: false },
            ),
          ),
          actions: Type.Array(
            Type.Object(
              {
                targetType: Type.Literal('feature-rule'),
                targetId: Type.String(),
                patch: Type.Object(
                  {
                    ruleId: Type.String(),
                    coverage: Type.Optional(
                      Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
                        description:
                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                      }),
                    ),
                    condition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    savedGroups: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Object(
                            {
                              match: Type.Union([
                                Type.Literal('all'),
                                Type.Literal('none'),
                                Type.Literal('any'),
                              ]),
                              ids: Type.Array(Type.String()),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        Type.Null(),
                      ]),
                    ),
                    prerequisites: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Object(
                            { id: Type.String(), condition: Type.String() },
                            { additionalProperties: false },
                          ),
                        ),
                        Type.Null(),
                      ]),
                    ),
                    allEnvironments: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    environments: Type.Optional(
                      Type.Union([Type.Array(Type.String()), Type.Null()]),
                    ),
                    enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    force: Type.Optional(
                      Type.Any({
                        description:
                          "Ignored: templates never carry force values. Accepted so a schedule's steps can be copied into a template.",
                      }),
                    ),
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
    endPatch: Type.Optional(
      Type.Object(
        {
          coverage: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
          condition: Type.Optional(Type.String()),
          savedGroups: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  match: Type.Union([
                    Type.Literal('all'),
                    Type.Literal('none'),
                    Type.Literal('any'),
                  ]),
                  ids: Type.Array(Type.String()),
                },
                { additionalProperties: false },
              ),
            ),
          ),
          prerequisites: Type.Optional(
            Type.Array(
              Type.Object(
                { id: Type.String(), condition: Type.String() },
                { additionalProperties: false },
              ),
            ),
          ),
          allEnvironments: Type.Optional(Type.Boolean()),
          environments: Type.Optional(Type.Array(Type.String())),
        },
        { additionalProperties: false },
      ),
    ),
    official: Type.Optional(Type.Boolean()),
    monitoringConfig: Type.Optional(
      Type.Union([
        Type.Object(
          {
            datasourceId: Type.String(),
            guardrailMetricIds: Type.Array(Type.String(), { minItems: 1 }),
            signalMetricIds: Type.Optional(Type.Array(Type.String())),
            updateScheduleMinutes: Type.Optional(
              Type.Union([Type.Number({ minimum: 10 }), Type.Null()]),
            ),
            monitoringMode: Type.Optional(
              Type.Union([Type.Literal('auto'), Type.Literal('manual')]),
            ),
            autoUpdate: Type.Optional(Type.Boolean()),
            srmAction: Type.Optional(
              Type.Union([Type.Literal('rollback'), Type.Literal('hold'), Type.Literal('warn')]),
            ),
            noTrafficAction: Type.Optional(
              Type.Union([Type.Literal('rollback'), Type.Literal('hold'), Type.Literal('warn')]),
            ),
            noTrafficGracePeriodHours: Type.Optional(
              Type.Union([Type.Number({ exclusiveMinimum: 0 }), Type.Null()], {
                description:
                  'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
              }),
            ),
            multipleExposureAction: Type.Optional(
              Type.Union([Type.Literal('rollback'), Type.Literal('hold'), Type.Literal('warn')]),
            ),
            exposureQuery: Type.Object(
              {
                id: Type.String({
                  description: "The ID of one of the data source's assignment queries.",
                }),
                identifierType: Type.Union([
                  Type.String({
                    description:
                      'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                  }),
                  Type.Null(),
                ]),
              },
              {
                additionalProperties: false,
                description:
                  'The assignment query, grouping its ID with the identifier type analyzed on.',
              },
            ),
            exposureQueryId: Type.String({
              description: 'Deprecated: use `exposureQuery`.',
              deprecated: true,
            }),
          },
          { additionalProperties: false },
        ),
        Type.Null(),
      ]),
    ),
    lockdownConfig: Type.Optional(
      Type.Union([
        Type.Object(
          { mode: Type.Union([Type.Literal('none'), Type.Literal('locked')]) },
          { additionalProperties: false },
        ),
        Type.Null(),
      ]),
    ),
    order: Type.Number({
      description: 'Manual display order within the org (read-only; managed via the app).',
    }),
  },
  { ref: 'RampScheduleTemplate', additionalProperties: false },
)

export type RampScheduleTemplate = Static<typeof RampScheduleTemplateSchema>

export const LearningSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    authors: Type.Array(Type.String()),
    title: Type.String(),
    text: Type.String(),
    tags: Type.Array(Type.String()),
    supportingExperimentIds: Type.Array(Type.String()),
    contradictingExperimentIds: Type.Array(Type.String()),
    projects: Type.Array(Type.String()),
    status: Type.String(),
    source: Type.Union([Type.Literal('ai'), Type.Literal('manual'), Type.Literal('api')]),
  },
  { ref: 'Learning', additionalProperties: false },
)

export type Learning = Static<typeof LearningSchema>

export const HoldoutSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    name: Type.String(),
    description: Type.String({ maxLength: 10000 }),
    projects: Type.Array(Type.String(), {
      description: 'Project IDs this Holdout applies to. An empty array means All Projects.',
    }),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    tags: Type.Array(Type.String()),
    archived: Type.Boolean(),
    stage: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('running'),
        Type.Literal('analysis-period'),
        Type.Literal('stopped'),
      ],
      {
        description:
          'Lifecycle stage of the Holdout. Use the start, start-analysis, and stop endpoints to move through the lifecycle.',
      },
    ),
    trackingKey: Type.String(),
    experimentId: Type.String({
      description:
        "ID of the companion experiment that stores this Holdout's analysis. Use it with the experiment results endpoints (e.g. GET /experiments/{experimentId}/results). Pass phase=0 for results across the whole Holdout period, or phase=1 for results limited to the analysis period.",
    }),
    skipAsDefaultHoldout: Type.Boolean({
      description:
        'When true, this Holdout is not selected automatically when creating Feature Flags or experiments in Projects assigned to the Holdout.',
    }),
    holdoutSize: Type.Number({
      exclusiveMinimum: 0,
      maximum: 0.5,
      description:
        'Proportion of traffic placed in the holdout group (e.g. 0.05 for 5%). An equally sized comparison group is sampled from the remaining traffic for measurement, so 2× this value enters the holdout experiment in total. Must be greater than 0 and at most 0.5.',
    }),
    hashAttribute: Type.String({ description: 'Attribute used to assign users to the Holdout.' }),
    targetingCondition: Type.String({ description: 'Targeting condition as a JSON string.' }),
    savedGroupTargeting: Type.Optional(
      Type.Array(
        Type.Object(
          {
            match: Type.Union([Type.Literal('all'), Type.Literal('none'), Type.Literal('any')]),
            ids: Type.Array(Type.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    datasourceId: Type.String(),
    assignmentQuery: Type.Object(
      {
        id: Type.String({ description: "The ID of one of the data source's assignment queries." }),
        identifierType: Type.Union([
          Type.String({
            description:
              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
          }),
          Type.Null(),
        ]),
      },
      {
        additionalProperties: false,
        description: 'The assignment query, grouping its ID with the identifier type analyzed on.',
      },
    ),
    assignmentQueryId: Type.String({
      description: 'Deprecated: use `assignmentQuery`.',
      deprecated: true,
    }),
    goalMetrics: Type.Array(Type.String()),
    secondaryMetrics: Type.Array(Type.String()),
    statsEngine: Type.Optional(
      Type.Union([Type.Literal('bayesian'), Type.Literal('frequentist')], {
        description: 'Statistics engine used to analyze this Holdout.',
      }),
    ),
    variations: Type.Array(
      Type.Object(
        {
          variationId: Type.String(),
          key: Type.String(),
          name: Type.String(),
          description: Type.Optional(Type.String({ maxLength: 10000 })),
        },
        { additionalProperties: false },
      ),
    ),
    environments: Type.Record(
      Type.String(),
      Type.Object(
        {
          enabled: Type.Boolean({
            description: 'Whether the Holdout is active in this environment.',
          }),
        },
        { additionalProperties: false },
      ),
      {
        propertyNames: Type.String(),
        description:
          'Per-environment state, keyed by environment ID. Environments not present are disabled.',
      },
    ),
    linkedFeatures: Type.Array(
      Type.Object(
        { id: Type.String(), dateAdded: Type.String({ format: 'date-time' }) },
        { additionalProperties: false },
      ),
      {
        description:
          'Feature Flags held out by this Holdout. Manage these through the Feature Flag endpoints.',
      },
    ),
    linkedExperiments: Type.Array(
      Type.Object(
        { id: Type.String(), dateAdded: Type.String({ format: 'date-time' }) },
        { additionalProperties: false },
      ),
      {
        description:
          'Experiments held out by this Holdout. Manage these through the experiment endpoints.',
      },
    ),
    dateStarted: Type.Optional(Type.String({ format: 'date-time' })),
    analysisStartDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the Holdout entered its analysis period.',
      }),
    ),
    dateStopped: Type.Optional(Type.String({ format: 'date-time' })),
    statusUpdateSchedule: Type.Optional(
      Type.Union([
        Type.Object(
          {
            startAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'ISO datetime to move the Holdout from `draft` to `running`. Must be in the future while the Holdout is still a draft.',
              }),
            ),
            startAnalysisPeriodAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'ISO datetime to move the Holdout from `running` to `analysis-period`. Requires `startAt` while the Holdout is still a draft.',
              }),
            ),
            stopAt: Type.Optional(
              Type.String({
                format: 'date-time',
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
        Type.Null(),
      ]),
    ),
    nextScheduledStatusUpdate: Type.Optional(
      Type.Union([
        Type.Object(
          {
            type: Type.Union([
              Type.Literal('start'),
              Type.Literal('startAnalysisPeriod'),
              Type.Literal('stop'),
            ]),
            date: Type.String({ format: 'date-time' }),
          },
          {
            additionalProperties: false,
            description: 'The next stage transition that will run automatically.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Holdout', additionalProperties: false },
)

export type Holdout = Static<typeof HoldoutSchema>

export const AutoRunSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    source: Type.Union([
      Type.Literal('cli-wizard'),
      Type.Literal('skill'),
      Type.Literal('eppo-import'),
    ]),
    agent: Type.Union([Type.String(), Type.Null()]),
    createdBy: Type.Union([
      Type.String({ description: 'Id of the user who ran the wizard' }),
      Type.Null(),
    ]),
    metadata: Type.Record(
      Type.String(),
      Type.Union([Type.String({ maxLength: 500 }), Type.Number(), Type.Boolean(), Type.Null()]),
      {
        propertyNames: Type.String({ maxLength: 60 }),
        description:
          'What the wizard learned about the environment it ran in — language, packageManager, framework, versions. Open by design; do not rely on any single key being present',
      },
    ),
    artifacts: Type.Array(
      Type.Object(
        {
          kind: Type.Union([
            Type.Literal('sdk-connection'),
            Type.Literal('feature'),
            Type.Literal('experiment'),
            Type.Literal('attribute'),
            Type.Literal('metric'),
            Type.Literal('fact-table'),
            Type.Literal('saved-group'),
            Type.Literal('environment'),
            Type.Literal('tag'),
          ]),
          id: Type.String(),
          label: Type.String(),
          by: Type.Union([Type.Literal('developer'), Type.Literal('growthbook')]),
          detail: Type.Union([Type.String(), Type.Null()]),
          externalId: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Id in the system this was imported from, when it was imported',
              }),
              Type.Null(),
            ]),
          ),
          action: Type.Optional(
            Type.Union(
              [
                Type.Literal('created'),
                Type.Literal('updated'),
                Type.Literal('existing'),
                Type.Literal('deleted'),
                Type.Literal('failed'),
              ],
              { description: 'What the run did to this object' },
            ),
          ),
          dateCreated: Type.String({ format: 'date-time' }),
        },
        { additionalProperties: false },
      ),
    ),
    checks: Type.Array(
      Type.Object(
        { name: Type.String({ maxLength: 100 }), ok: Type.Boolean(), required: Type.Boolean() },
        { additionalProperties: false },
      ),
    ),
    outcome: Type.Union([
      Type.Union([Type.Literal('completed'), Type.Literal('partial'), Type.Literal('failed')]),
      Type.Null(),
    ]),
    failureReason: Type.Union([Type.String(), Type.Null()]),
    dateCompleted: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    url: Type.String({
      description:
        "Absolute URL of the run's page in the app. Built server-side so callers never guess the app origin",
    }),
  },
  { ref: 'AutoRun', additionalProperties: false },
)

export type AutoRun = Static<typeof AutoRunSchema>

export const PopulationSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    projects: Type.Array(Type.String()),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    name: Type.String(),
    description: Type.String(),
    datasource: Type.String(),
    userIdTypes: Type.Array(Type.String()),
    steps: Type.Array(
      Type.Object(
        {
          source: Type.Union([
            Type.Object(
              { type: Type.Literal('factTable'), factTableId: Type.String() },
              { additionalProperties: false },
            ),
          ]),
          rowFilters: Type.Array(
            Type.Object(
              {
                operator: Type.Union([
                  Type.Literal('='),
                  Type.Literal('!='),
                  Type.Literal('<'),
                  Type.Literal('<='),
                  Type.Literal('>'),
                  Type.Literal('>='),
                  Type.Literal('between'),
                  Type.Literal('not_between'),
                  Type.Literal('in'),
                  Type.Literal('not_in'),
                  Type.Literal('contains'),
                  Type.Literal('not_contains'),
                  Type.Literal('matches_pattern'),
                  Type.Literal('not_matches_pattern'),
                  Type.Literal('starts_with'),
                  Type.Literal('ends_with'),
                  Type.Literal('is_null'),
                  Type.Literal('not_null'),
                  Type.Literal('is_true'),
                  Type.Literal('is_false'),
                  Type.Literal('sql_expr'),
                  Type.Literal('saved_filter'),
                ]),
                column: Type.Optional(Type.String()),
                values: Type.Optional(Type.Array(Type.String())),
              },
              { additionalProperties: false },
            ),
          ),
          aggregateFilter: Type.Optional(
            Type.String({
              description:
                'Conditions on each unit\'s total within the queried date range, such as ">=3" or ">=3,<10". Requires aggregateFilterColumn',
            }),
          ),
          aggregateFilterColumn: Type.Optional(
            Type.String({
              description:
                'Numeric column to total, or "$$count" to count rows. Requires aggregateFilter',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'Population', additionalProperties: false },
)

export type Population = Static<typeof PopulationSchema>

export const WebhookSecretSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    key: Type.String(),
    description: Type.Optional(Type.String()),
    allowedOrigins: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Origins the secret may be sent to. Empty allows any.',
      }),
    ),
  },
  { ref: 'WebhookSecret', additionalProperties: false },
)

export type WebhookSecret = Static<typeof WebhookSecretSchema>

export const SdkWebhookSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    name: Type.String(),
    endpoint: Type.String(),
    sdkConnections: Type.Array(Type.String()),
    httpMethod: Type.Union([
      Type.Literal('GET'),
      Type.Literal('PUT'),
      Type.Literal('POST'),
      Type.Literal('DELETE'),
      Type.Literal('PURGE'),
      Type.Literal('PATCH'),
    ]),
    payloadFormat: Type.Union([
      Type.Literal('standard'),
      Type.Literal('standard-no-payload'),
      Type.Literal('sdkPayload'),
      Type.Literal('edgeConfig'),
      Type.Literal('edgeConfigUnescaped'),
      Type.Literal('vercelNativeIntegration'),
      Type.Literal('none'),
    ]),
    payloadKey: Type.Optional(Type.String()),
    headers: Type.Optional(
      Type.String({
        description:
          'JSON-encoded object of extra headers. Only returned by GET, to callers who can edit the webhook.',
      }),
    ),
    signingKey: Type.Optional(
      Type.String({
        description:
          'Used to verify the signature header. Only returned by GET, to callers who can edit the webhook.',
      }),
    ),
    lastSuccess: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    error: Type.String(),
    consecutiveFailures: Type.Number(),
    disabled: Type.Boolean({
      description: 'Set after repeated failures; changing the endpoint clears it',
    }),
    timeoutSeconds: Type.Union([Type.Integer({ minimum: 1 }), Type.Null()], {
      description:
        'Request timeout in seconds, up to the server maximum (120 unless configured). Null uses the default.',
    }),
  },
  { ref: 'SdkWebhook', additionalProperties: false },
)

export type SdkWebhook = Static<typeof SdkWebhookSchema>

export const ConfirmationHeldSchema = Type.Object(
  { confirmation: ConfirmationSchema, message: Type.String() },
  { ref: 'ConfirmationHeld', additionalProperties: false },
)

export type ConfirmationHeld = Static<typeof ConfirmationHeldSchema>

export const ExperimentSnapshotSchema = Type.Object(
  {
    id: Type.String(),
    experiment: Type.String(),
    status: Type.Union(
      [
        Type.Literal('queued'),
        Type.Literal('running'),
        Type.Literal('success'),
        Type.Literal('error'),
      ],
      {
        description:
          '"queued" until the update starts, "running" while it is in progress, then "success" or "error"',
      },
    ),
    error: Type.Optional(
      Type.String({ description: 'Why the update failed. Present only when "status" is "error"' }),
    ),
    updateScope: Type.Union([Type.Literal('all_metrics'), Type.Literal('new_metrics')], {
      description:
        '"new_metrics" when the update computed only the metrics added since the latest results, otherwise "all_metrics".',
    }),
  },
  { ref: 'ExperimentSnapshot', additionalProperties: false },
)

export type ExperimentSnapshot = Static<typeof ExperimentSnapshotSchema>

export const VisualChangeSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    css: Type.Optional(Type.String()),
    js: Type.Optional(Type.String()),
    variation: Type.String(),
    domMutations: Type.Optional(
      Type.Array(
        Type.Object(
          {
            selector: Type.String(),
            action: Type.Union([
              Type.Literal('append'),
              Type.Literal('set'),
              Type.Literal('remove'),
            ]),
            attribute: Type.String(),
            value: Type.Optional(Type.String()),
            parentSelector: Type.Optional(Type.String()),
            insertBeforeSelector: Type.Optional(Type.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'VisualChange', additionalProperties: false },
)

export type VisualChange = Static<typeof VisualChangeSchema>

export const FeatureDefinitionSchema = Type.Object(
  {
    defaultValue: Type.Union([
      Type.String(),
      Type.Number(),
      Type.Array(Type.Any()),
      Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
      Type.Null(),
    ]),
    rules: Type.Optional(
      Type.Array(
        Type.Object(
          {
            force: Type.Optional(
              Type.Union([
                Type.String(),
                Type.Number(),
                Type.Array(Type.Any()),
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                Type.Null(),
              ]),
            ),
            weights: Type.Optional(Type.Array(Type.Number())),
            variations: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.String(),
                  Type.Number(),
                  Type.Array(Type.Any()),
                  Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                  Type.Null(),
                ]),
              ),
            ),
            hashAttribute: Type.Optional(Type.String()),
            namespace: Type.Optional(Type.Array(Type.String(), { minItems: 3, maxItems: 3 })),
            key: Type.Optional(Type.String()),
            coverage: Type.Optional(Type.Number()),
            condition: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'FeatureDefinition', additionalProperties: false },
)

export type FeatureDefinition = Static<typeof FeatureDefinitionSchema>

export const ApiErrorConflictDetailsSchema = Type.Object(
  { conflicts: Type.Array(Type.Any()) },
  { ref: 'ApiErrorConflictDetails', additionalProperties: false },
)

export type ApiErrorConflictDetails = Static<typeof ApiErrorConflictDetailsSchema>

export const ApiErrorChecklistIncompleteDetailsSchema = Type.Object(
  {
    remainingChecklistItems: Type.Array(
      Type.Object(
        {
          key: Type.String(),
          required: Type.Boolean(),
          status: Type.Union([Type.Literal('complete'), Type.Literal('incomplete')]),
          manual: Type.Boolean(),
          reason: Type.String(),
          hardBlock: Type.Optional(Type.Boolean()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'ApiErrorChecklistIncompleteDetails', additionalProperties: false },
)

export type ApiErrorChecklistIncompleteDetails = Static<
  typeof ApiErrorChecklistIncompleteDetailsSchema
>

export const ApiErrorPendingDraftPublishFailedDetailsSchema = Type.Object(
  {
    failedFeatureDrafts: Type.Array(
      Type.Object(
        {
          featureId: Type.String(),
          revisionVersion: Type.Number(),
          reason: Type.Union([
            Type.Literal('merge-conflict'),
            Type.Literal('needs-rebase'),
            Type.Literal('needs-approval'),
            Type.Literal('publish-error'),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'ApiErrorPendingDraftPublishFailedDetails', additionalProperties: false },
)

export type ApiErrorPendingDraftPublishFailedDetails = Static<
  typeof ApiErrorPendingDraftPublishFailedDetailsSchema
>

export const ApiErrorInvalidStatusDetailsSchema = Type.Object(
  { currentStatus: Type.String(), expectedStatuses: Type.Array(Type.String()) },
  { ref: 'ApiErrorInvalidStatusDetails', additionalProperties: false },
)

export type ApiErrorInvalidStatusDetails = Static<typeof ApiErrorInvalidStatusDetailsSchema>

export const ApiErrorRequiresFullRefreshDetailsSchema = Type.Object(
  { reason: Type.String() },
  { ref: 'ApiErrorRequiresFullRefreshDetails', additionalProperties: false },
)

export type ApiErrorRequiresFullRefreshDetails = Static<
  typeof ApiErrorRequiresFullRefreshDetailsSchema
>

export const ApiErrorDimensionAlreadyUpToDateDetailsSchema = Type.Object(
  { overallResultsAsOf: Type.String() },
  { ref: 'ApiErrorDimensionAlreadyUpToDateDetails', additionalProperties: false },
)

export type ApiErrorDimensionAlreadyUpToDateDetails = Static<
  typeof ApiErrorDimensionAlreadyUpToDateDetailsSchema
>

export const ApiErrorMetricsAlreadyUpToDateDetailsSchema = Type.Object(
  { latestSnapshotId: Type.String({ description: 'The snapshot of the latest Overall Results' }) },
  { ref: 'ApiErrorMetricsAlreadyUpToDateDetails', additionalProperties: false },
)

export type ApiErrorMetricsAlreadyUpToDateDetails = Static<
  typeof ApiErrorMetricsAlreadyUpToDateDetailsSchema
>

export const ApiErrorSnapshotInProgressDetailsSchema = Type.Object(
  {
    snapshotId: Type.Optional(
      Type.String({
        description:
          "The snapshot of the update. Poll it to know its status. Absent when it isn't known",
      }),
    ),
  },
  { ref: 'ApiErrorSnapshotInProgressDetails', additionalProperties: false },
)

export type ApiErrorSnapshotInProgressDetails = Static<
  typeof ApiErrorSnapshotInProgressDetailsSchema
>

export const ApiErrorNewMetricsUpdateUnavailableDetailsSchema = Type.Object(
  {
    reason: Type.Union([
      Type.Literal('no_base_snapshot'),
      Type.Literal('not_latest_phase'),
      Type.Literal('phase_ended'),
      Type.Literal('unsupported_experiment_type'),
      Type.Literal('unsupported_data_source'),
      Type.Literal('incremental_pipeline'),
      Type.Literal('metric_not_supported'),
      Type.Literal('settings_changed'),
      Type.Literal('analysis_dates_changed'),
      Type.Literal('base_incomplete'),
    ]),
  },
  { ref: 'ApiErrorNewMetricsUpdateUnavailableDetails', additionalProperties: false },
)

export type ApiErrorNewMetricsUpdateUnavailableDetails = Static<
  typeof ApiErrorNewMetricsUpdateUnavailableDetailsSchema
>

export const ApiErrorInvalidTrackingKeyDetailsSchema = Type.Object(
  { pattern: Type.String(), example: Type.String() },
  { ref: 'ApiErrorInvalidTrackingKeyDetails', additionalProperties: false },
)

export type ApiErrorInvalidTrackingKeyDetails = Static<
  typeof ApiErrorInvalidTrackingKeyDetailsSchema
>

export const ApiErrorChangesConflictDetailsSchema = Type.Object(
  {
    fields: Type.Array(Type.String()),
    featureIds: Type.Array(Type.String()),
    urlRedirectIds: Type.Array(Type.String()),
    visualChangesetIds: Type.Array(Type.String()),
  },
  { ref: 'ApiErrorChangesConflictDetails', additionalProperties: false },
)

export type ApiErrorChangesConflictDetails = Static<typeof ApiErrorChangesConflictDetailsSchema>

export const ApiErrorUnscopedRuleDetailsSchema = Type.Object(
  { ruleIds: Type.Array(Type.String()) },
  { ref: 'ApiErrorUnscopedRuleDetails', additionalProperties: false },
)

export type ApiErrorUnscopedRuleDetails = Static<typeof ApiErrorUnscopedRuleDetailsSchema>

export const ApiErrorCustomHookErrorDetailsSchema = Type.Object(
  {
    hooks: Type.Array(
      Type.Object(
        {
          hookName: Type.String(),
          rejected: Type.Boolean(),
          message: Type.String(),
          stack: Type.Optional(Type.String()),
          log: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'ApiErrorCustomHookErrorDetails', additionalProperties: false },
)

export type ApiErrorCustomHookErrorDetails = Static<typeof ApiErrorCustomHookErrorDetailsSchema>

export const BypassedGatesSchema = Type.Object(
  {
    type: Type.String({
      description:
        'The gate that was bypassed (e.g. "approval-required", "stale-base", "schema-break").',
    }),
    outcome: Type.Literal('bypassed'),
    via: Type.Union(
      [
        Type.Literal('ignoreWarnings'),
        Type.Literal('skipSchemaValidation'),
        Type.Literal('skipHooks'),
        Type.Literal('bypassApprovalPermission'),
        Type.Literal('restApiBypassesReviews'),
        Type.Literal('revertsBypassApproval'),
        Type.Literal('skipChecklist'),
      ],
      {
        description:
          "How the gate was bypassed. The value identifies a request field (`ignoreWarnings`, `skipSchemaValidation`, or `skipHooks`), the caller's permission (`bypassApprovalPermission`), or an organization setting (`restApiBypassesReviews`, or `revertsBypassApproval` on a revert).",
      },
    ),
  },
  { ref: 'bypassedGates', additionalProperties: false },
)

export type BypassedGates = Static<typeof BypassedGatesSchema>

export const FeaturesSchema = Type.Record(
  Type.String(),
  Type.Object(
    {
      featureId: Type.String({ description: 'The feature key' }),
      isStale: Type.Boolean({
        description:
          'Whether the feature is considered stale overall (all enabled environments are stale). Always false when neverStale is true.',
      }),
      staleReason: Type.Union(
        [
          Type.Union([
            Type.Literal('never-stale'),
            Type.Literal('recently-updated'),
            Type.Literal('active-draft'),
            Type.Literal('has-dependents'),
            Type.Literal('no-rules'),
            Type.Literal('rules-one-sided'),
            Type.Literal('abandoned-draft'),
            Type.Literal('toggled-off'),
            Type.Literal('active-experiment'),
            Type.Literal('temp-rollout'),
            Type.Literal('old-temp-rollout'),
            Type.Literal('has-rules'),
          ]),
          Type.Null(),
        ],
        {
          description:
            "Reason for the feature's stale or non-stale status. `never-stale` when stale detection is disabled. Non-stale reasons: `recently-updated`, `active-draft`, `has-dependents`, `temp-rollout` (a rule serves a recently stopped experiment's released variation). Stale reasons: `no-rules`, `rules-one-sided`, `abandoned-draft`, `toggled-off`, `old-temp-rollout` (the environment only serves the released variation of an experiment stopped more than 30 days ago). Null when non-stale with no single cause (see staleByEnv).\n",
        },
      ),
      neverStale: Type.Boolean({
        description: 'When true the feature is permanently excluded from stale detection.',
      }),
      staleByEnv: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Object(
            {
              isStale: Type.Boolean({ description: 'Whether this environment is stale' }),
              reason: Type.Union(
                [
                  Type.Union([
                    Type.Literal('no-rules'),
                    Type.Literal('rules-one-sided'),
                    Type.Literal('abandoned-draft'),
                    Type.Literal('toggled-off'),
                    Type.Literal('active-experiment'),
                    Type.Literal('temp-rollout'),
                    Type.Literal('old-temp-rollout'),
                    Type.Literal('has-rules'),
                    Type.Literal('recently-updated'),
                    Type.Literal('active-draft'),
                    Type.Literal('has-dependents'),
                  ]),
                  Type.Null(),
                ],
                { description: 'Reason for the stale status in this environment' },
              ),
              evaluatesTo: Type.Optional(
                Type.String({
                  description:
                    'The deterministic value this feature evaluates to in this environment. Uses the same raw string encoding as `feature.defaultValue`. Only present when the value is deterministic or the environment is toggled off.\n',
                }),
              ),
              tempRollout: Type.Optional(
                Type.Union([Type.Literal('temp-rollout'), Type.Literal('old-temp-rollout')], {
                  description:
                    "Present when a reachable rule still serves a stopped experiment's released variation (a temporary rollout that can be cleaned up). `old-temp-rollout` once the experiment has been stopped for more than 30 days.\n",
                }),
              ),
            },
            { additionalProperties: false },
          ),
          {
            propertyNames: Type.String(),
            description:
              'Per-environment staleness breakdown, keyed by environment ID. Present when environments exist and neverStale is false.',
          },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  {
    ref: 'features',
    propertyNames: Type.String(),
    description:
      'Map of feature ID to stale status. Only requested features that were found and readable are included.',
  },
)

export type Features = Static<typeof FeaturesSchema>

export const ConflictsSchema = Type.Object(
  {
    name: Type.String(),
    key: Type.String(),
    resolved: Type.Boolean(),
    base: Type.String(),
    live: Type.String(),
    revision: Type.String(),
  },
  { ref: 'conflicts', additionalProperties: false },
)

export type Conflicts = Static<typeof ConflictsSchema>

export const ResultSchema = Type.Object(
  {
    defaultValue: Type.Optional(Type.String()),
    rules: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object(
            {
              description: Type.String({ maxLength: 10000 }),
              condition: Type.Optional(Type.String()),
              id: Type.String(),
              allEnvironments: Type.Boolean(),
              environments: Type.Optional(Type.Array(Type.String())),
              allProjects: Type.Optional(Type.Boolean()),
              projects: Type.Optional(Type.Array(Type.String())),
              enabled: Type.Optional(Type.Boolean()),
              scheduleRules: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      timestamp: Type.Union([Type.String(), Type.Null()]),
                      enabled: Type.Boolean(),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              savedGroups: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      match: Type.Union([
                        Type.Literal('all'),
                        Type.Literal('none'),
                        Type.Literal('any'),
                      ]),
                      ids: Type.Array(Type.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              prerequisites: Type.Optional(
                Type.Array(
                  Type.Object(
                    { id: Type.String(), condition: Type.String() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              scheduleType: Type.Optional(
                Type.Union([Type.Literal('none'), Type.Literal('schedule'), Type.Literal('ramp')]),
              ),
              type: Type.Literal('force'),
              value: Type.String(),
              sparse: Type.Optional(Type.Boolean()),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.String({ maxLength: 10000 }),
              condition: Type.Optional(Type.String()),
              id: Type.String(),
              allEnvironments: Type.Boolean(),
              environments: Type.Optional(Type.Array(Type.String())),
              allProjects: Type.Optional(Type.Boolean()),
              projects: Type.Optional(Type.Array(Type.String())),
              enabled: Type.Optional(Type.Boolean()),
              scheduleRules: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      timestamp: Type.Union([Type.String(), Type.Null()]),
                      enabled: Type.Boolean(),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              savedGroups: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      match: Type.Union([
                        Type.Literal('all'),
                        Type.Literal('none'),
                        Type.Literal('any'),
                      ]),
                      ids: Type.Array(Type.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              prerequisites: Type.Optional(
                Type.Array(
                  Type.Object(
                    { id: Type.String(), condition: Type.String() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              scheduleType: Type.Optional(
                Type.Union([Type.Literal('none'), Type.Literal('schedule'), Type.Literal('ramp')]),
              ),
              type: Type.Literal('rollout'),
              value: Type.String(),
              sparse: Type.Optional(Type.Boolean()),
              coverage: Type.Number(),
              hashAttribute: Type.String(),
              fallbackAttribute: Type.Optional(Type.String()),
              seed: Type.Optional(Type.String()),
              hashVersion: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(2)])),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.String({ maxLength: 10000 }),
              condition: Type.Optional(Type.String()),
              id: Type.String(),
              allEnvironments: Type.Boolean(),
              environments: Type.Optional(Type.Array(Type.String())),
              allProjects: Type.Optional(Type.Boolean()),
              projects: Type.Optional(Type.Array(Type.String())),
              enabled: Type.Optional(Type.Boolean()),
              scheduleRules: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      timestamp: Type.Union([Type.String(), Type.Null()]),
                      enabled: Type.Boolean(),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              savedGroups: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      match: Type.Union([
                        Type.Literal('all'),
                        Type.Literal('none'),
                        Type.Literal('any'),
                      ]),
                      ids: Type.Array(Type.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              prerequisites: Type.Optional(
                Type.Array(
                  Type.Object(
                    { id: Type.String(), condition: Type.String() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              scheduleType: Type.Optional(
                Type.Union([Type.Literal('none'), Type.Literal('schedule'), Type.Literal('ramp')]),
              ),
              type: Type.Literal('experiment'),
              experimentType: Type.Optional(
                Type.Union([Type.Literal('standard'), Type.Literal('multi-armed-bandit')]),
              ),
              hypothesis: Type.Optional(Type.String()),
              trackingKey: Type.String(),
              hashAttribute: Type.String(),
              fallbackAttribute: Type.Optional(Type.String()),
              hashVersion: Type.Optional(Type.Number()),
              disableStickyBucketing: Type.Optional(Type.Boolean()),
              bucketVersion: Type.Optional(Type.Number()),
              minBucketVersion: Type.Optional(Type.Number()),
              namespace: Type.Optional(
                Type.Union([
                  Type.Object(
                    {
                      enabled: Type.Boolean(),
                      name: Type.String(),
                      range: Type.Tuple([Type.Number(), Type.Number()]),
                      format: Type.Optional(Type.Literal('legacy')),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    {
                      enabled: Type.Boolean(),
                      name: Type.String(),
                      ranges: Type.Array(Type.Tuple([Type.Number(), Type.Number()])),
                      hashAttribute: Type.Optional(Type.String()),
                      hashVersion: Type.Optional(Type.Number()),
                      format: Type.Literal('multiRange'),
                    },
                    { additionalProperties: false },
                  ),
                ]),
              ),
              coverage: Type.Optional(Type.Number()),
              datasource: Type.Optional(Type.String()),
              exposureQueryId: Type.Optional(Type.String()),
              goalMetrics: Type.Optional(Type.Array(Type.String())),
              secondaryMetrics: Type.Optional(Type.Array(Type.String())),
              guardrailMetrics: Type.Optional(Type.Array(Type.String())),
              activationMetric: Type.Optional(Type.String()),
              segment: Type.Optional(Type.String()),
              skipPartialData: Type.Optional(Type.Boolean()),
              values: Type.Array(
                Type.Object(
                  {
                    value: Type.String(),
                    weight: Type.Number(),
                    name: Type.Optional(Type.String()),
                  },
                  { additionalProperties: false },
                ),
              ),
              regressionAdjustmentEnabled: Type.Optional(Type.Boolean()),
              sequentialTestingEnabled: Type.Optional(Type.Boolean()),
              sequentialTestingTuningParameter: Type.Optional(Type.Number()),
              statsEngine: Type.Optional(
                Type.Union([Type.Literal('bayesian'), Type.Literal('frequentist')]),
              ),
              banditStage: Type.Optional(
                Type.Union([
                  Type.Literal('explore'),
                  Type.Literal('exploit'),
                  Type.Literal('paused'),
                ]),
              ),
              banditStageDateStarted: Type.Optional(Type.Any()),
              banditScheduleValue: Type.Optional(Type.Number()),
              banditScheduleUnit: Type.Optional(
                Type.Union([Type.Literal('hours'), Type.Literal('days')]),
              ),
              banditBurnInValue: Type.Optional(Type.Number()),
              banditBurnInUnit: Type.Optional(
                Type.Union([Type.Literal('hours'), Type.Literal('days')]),
              ),
              banditConversionWindowValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
              banditConversionWindowUnit: Type.Optional(
                Type.Union([
                  Type.Union([Type.Literal('hours'), Type.Literal('days')]),
                  Type.Null(),
                ]),
              ),
              templateId: Type.Optional(Type.String()),
              customFields: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.String({ maxLength: 10000 }),
              condition: Type.Optional(Type.String()),
              id: Type.String(),
              allEnvironments: Type.Boolean(),
              environments: Type.Optional(Type.Array(Type.String())),
              allProjects: Type.Optional(Type.Boolean()),
              projects: Type.Optional(Type.Array(Type.String())),
              enabled: Type.Optional(Type.Boolean()),
              scheduleRules: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      timestamp: Type.Union([Type.String(), Type.Null()]),
                      enabled: Type.Boolean(),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              savedGroups: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      match: Type.Union([
                        Type.Literal('all'),
                        Type.Literal('none'),
                        Type.Literal('any'),
                      ]),
                      ids: Type.Array(Type.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              prerequisites: Type.Optional(
                Type.Array(
                  Type.Object(
                    { id: Type.String(), condition: Type.String() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              scheduleType: Type.Optional(
                Type.Union([Type.Literal('none'), Type.Literal('schedule'), Type.Literal('ramp')]),
              ),
              type: Type.Literal('experiment-ref'),
              experimentId: Type.String(),
              variations: Type.Array(
                Type.Object(
                  { variationId: Type.String(), value: Type.String() },
                  { additionalProperties: false },
                ),
              ),
              sparse: Type.Optional(Type.Boolean()),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.String({ maxLength: 10000 }),
              condition: Type.Optional(Type.String()),
              id: Type.String(),
              allEnvironments: Type.Boolean(),
              environments: Type.Optional(Type.Array(Type.String())),
              allProjects: Type.Optional(Type.Boolean()),
              projects: Type.Optional(Type.Array(Type.String())),
              enabled: Type.Optional(Type.Boolean()),
              scheduleRules: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      timestamp: Type.Union([Type.String(), Type.Null()]),
                      enabled: Type.Boolean(),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              savedGroups: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      match: Type.Union([
                        Type.Literal('all'),
                        Type.Literal('none'),
                        Type.Literal('any'),
                      ]),
                      ids: Type.Array(Type.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              prerequisites: Type.Optional(
                Type.Array(
                  Type.Object(
                    { id: Type.String(), condition: Type.String() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              scheduleType: Type.Optional(
                Type.Union([Type.Literal('none'), Type.Literal('schedule'), Type.Literal('ramp')]),
              ),
              type: Type.Literal('contextual-bandit-ref'),
              contextualBanditId: Type.String(),
              variations: Type.Array(
                Type.Object(
                  { variationId: Type.String(), value: Type.String() },
                  { additionalProperties: false },
                ),
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.String({ maxLength: 10000 }),
              condition: Type.Optional(Type.String()),
              id: Type.String(),
              allEnvironments: Type.Boolean(),
              environments: Type.Optional(Type.Array(Type.String())),
              allProjects: Type.Optional(Type.Boolean()),
              projects: Type.Optional(Type.Array(Type.String())),
              enabled: Type.Optional(Type.Boolean()),
              scheduleRules: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      timestamp: Type.Union([Type.String(), Type.Null()]),
                      enabled: Type.Boolean(),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              savedGroups: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      match: Type.Union([
                        Type.Literal('all'),
                        Type.Literal('none'),
                        Type.Literal('any'),
                      ]),
                      ids: Type.Array(Type.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              prerequisites: Type.Optional(
                Type.Array(
                  Type.Object(
                    { id: Type.String(), condition: Type.String() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              scheduleType: Type.Optional(
                Type.Union([Type.Literal('none'), Type.Literal('schedule'), Type.Literal('ramp')]),
              ),
              type: Type.Literal('safe-rollout'),
              controlValue: Type.String(),
              variationValue: Type.String(),
              safeRolloutId: Type.String(),
              status: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('running'),
                    Type.Literal('rolled-back'),
                    Type.Literal('released'),
                    Type.Literal('stopped'),
                  ],
                  { default: 'running' },
                ),
              ),
              hashAttribute: Type.String(),
              seed: Type.String(),
              trackingKey: Type.String(),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    environmentsEnabled: Type.Optional(
      Type.Record(Type.String(), Type.Boolean(), { propertyNames: Type.String() }),
    ),
    prerequisites: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String(), condition: Type.String() },
          { additionalProperties: false },
        ),
      ),
    ),
    archived: Type.Optional(Type.Boolean()),
    metadata: Type.Optional(
      Type.Object(
        { releaseType: Type.Optional(Type.String()), riskLevel: Type.Optional(Type.String()) },
        { additionalProperties: Type.Any() },
      ),
    ),
    holdout: Type.Optional(
      Type.Union([
        Type.Object({ id: Type.String(), value: Type.String() }, { additionalProperties: false }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'result', additionalProperties: false },
)

export type Result = Static<typeof ResultSchema>

export const LogSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          "Log entry ID. Use a `Comment` entry's id with the PUT/DELETE log endpoints to edit or delete an owned comment. Absent on legacy entries stored inline on the revision.",
      }),
    ),
    action: Type.String({
      description:
        'Entry type — content edits (e.g. "add rule", "edit defaultValue", "rebase"), review lifecycle events ("Review Requested", "Approved", "Requested Changes"), comments ("Comment"), or other audit events.',
    }),
    subject: Type.String(),
    value: Type.String({ description: 'JSON-encoded payload for the entry' }),
    timestamp: Type.String({ format: 'date-time' }),
    user: Type.Union([EventUserSchema, Type.Null()]),
  },
  { ref: 'log', additionalProperties: false },
)

export type Log = Static<typeof LogSchema>

export const ChecklistItemsSchema = Type.Object(
  {
    key: Type.String(),
    required: Type.Boolean(),
    status: Type.Union([Type.Literal('complete'), Type.Literal('incomplete')]),
    manual: Type.Boolean(),
    reason: Type.String(),
    hardBlock: Type.Optional(
      Type.Boolean({
        description:
          'When true, this item cannot be bypassed with `skipChecklist` — the experiment cannot be started until it is resolved.',
      }),
    ),
    featureId: Type.Optional(
      Type.String({ description: 'The linked Feature Flag the item is about.' }),
    ),
  },
  { ref: 'checklistItems', additionalProperties: false },
)

export type ChecklistItems = Static<typeof ChecklistItemsSchema>

export const GatesSchema = Type.Object(
  {
    key: Type.String({
      description:
        'The checklist item, or `rampLocked:<featureId>` for a linked Feature Flag a ramp locks.',
    }),
    type: Type.String({
      description:
        'Gate kind: "checklist-item", "approval-required", "merge-conflict", "unrelated-draft-changes", "permission-denied" or "ramp-locked".',
    }),
    featureId: Type.Optional(
      Type.String({ description: 'The linked Feature Flag whose authority decides this gate.' }),
    ),
    severity: Type.Union([Type.Literal('blocker'), Type.Literal('warning')]),
    messages: Type.Array(Type.String()),
    override: Type.Union([
      Type.String({
        description: 'Request flag that gets past this gate on retry, if any (`skipChecklist`).',
      }),
      Type.Null(),
    ]),
    requiresPermission: Type.Union([
      Type.String({
        description: "Permission on the linked Feature Flag's Project that bypasses this gate.",
      }),
      Type.Null(),
    ]),
    resolution: Type.Union(
      [
        Type.Object(
          { action: Type.String(), method: Type.String(), path: Type.String() },
          { additionalProperties: false },
        ),
        Type.Null(),
      ],
      { description: 'A route that resolves the gate.' },
    ),
  },
  { ref: 'gates', additionalProperties: false },
)

export type Gates = Static<typeof GatesSchema>

export const PublishedFeatureDraftsSchema = Type.Object(
  { featureId: Type.String(), revisionVersion: Type.Number() },
  { ref: 'publishedFeatureDrafts', additionalProperties: false },
)

export type PublishedFeatureDrafts = Static<typeof PublishedFeatureDraftsSchema>

export const SnapshotSchema = Type.Object(
  {
    id: Type.String(),
    experiment: Type.String(),
    status: Type.Union(
      [
        Type.Literal('queued'),
        Type.Literal('running'),
        Type.Literal('success'),
        Type.Literal('error'),
      ],
      {
        description:
          '"queued" until the update starts, "running" while it is in progress, then "success" or "error"',
      },
    ),
    error: Type.Optional(
      Type.String({ description: 'Why the update failed. Present only when "status" is "error"' }),
    ),
    updateScope: Type.Union([Type.Literal('all_metrics'), Type.Literal('new_metrics')], {
      description:
        '"new_metrics" when the update computed only the metrics added since the latest results, otherwise "all_metrics".',
    }),
  },
  { ref: 'snapshot', additionalProperties: false },
)

export type Snapshot = Static<typeof SnapshotSchema>

export const ScreenshotSchema = Type.Object(
  {
    path: Type.String({ description: 'URL or path to the uploaded screenshot' }),
    description: Type.String({ description: 'Description of the screenshot' }),
  },
  { ref: 'screenshot', additionalProperties: false },
)

export type Screenshot = Static<typeof ScreenshotSchema>

export const ExperimentsSchema = Type.Object(
  { id: Type.String(), name: Type.String() },
  { ref: 'experiments', additionalProperties: false },
)

export type Experiments = Static<typeof ExperimentsSchema>

export const CurrentLeafWeightsSchema = Type.Object(
  {
    leafId: Type.Integer(),
    condition: Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
    weights: Type.Array(
      Type.Object(
        { variationId: Type.String(), weight: Type.Number() },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'currentLeafWeights', additionalProperties: false },
)

export type CurrentLeafWeights = Static<typeof CurrentLeafWeightsSchema>

export const SnapshotsSchema = Type.Object(
  {
    id: Type.String(),
    contextualBandit: Type.String(),
    status: Type.Union([
      Type.Literal('pending'),
      Type.Literal('running'),
      Type.Literal('success'),
      Type.Literal('error'),
      Type.Literal('partial'),
    ]),
    weightsWereUpdated: Type.Optional(Type.Boolean()),
    contextualBanditEventId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    error: Type.Optional(Type.String()),
    dateCreated: Type.String(),
  },
  { ref: 'snapshots', additionalProperties: false },
)

export type Snapshots = Static<typeof SnapshotsSchema>

export const EventsSchema = Type.Object(
  {
    id: Type.String(),
    contextualBandit: Type.String(),
    snapshotId: Type.String(),
    weightsWereUpdated: Type.Boolean(),
    degreesOfFreedom: Type.Optional(Type.Integer({ minimum: 0 })),
    dateCreated: Type.String(),
  },
  { ref: 'events', additionalProperties: false },
)

export type Events = Static<typeof EventsSchema>

export const ExperimentResults2Schema = Type.Object(
  {
    experimentId: Type.String(),
    experimentName: Type.String(),
    status: Type.String(),
    result: Type.Optional(
      Type.String({ description: 'Result of the experiment, set when stopped' }),
    ),
    date: Type.String(),
    datasourceId: Type.String(),
    variations: Type.Array(
      Type.Object(
        {
          variationId: Type.String(),
          variationName: Type.String(),
          users: Type.Optional(Type.Number()),
          value: Type.Optional(Type.Number()),
          mean: Type.Optional(Type.Number()),
          lift: Type.Optional(
            Type.Number({ description: 'Relative uplift mean for this variation, if available' }),
          ),
          effectStandardError: Type.Optional(
            Type.Number({ description: 'Standard error of `lift`, if available' }),
          ),
          ci: Type.Optional(
            Type.Tuple([Type.Number(), Type.Number()], {
              description: 'Confidence interval [lower, upper]',
            }),
          ),
          pValue: Type.Optional(Type.Number()),
          chanceToWin: Type.Optional(Type.Number()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'experimentResults', additionalProperties: false },
)

export type ExperimentResults2 = Static<typeof ExperimentResults2Schema>

export const TablesSchema = Type.Object(
  {
    database: Type.String(),
    schema: Type.String(),
    table: Type.String(),
    columnCount: Type.Number(),
  },
  { ref: 'tables', additionalProperties: false },
)

export type Tables = Static<typeof TablesSchema>

export const ResultsSchema = Type.Object(
  {
    entityType: Type.Union([
      Type.Literal('feature'),
      Type.Literal('saved-group'),
      Type.Literal('config'),
      Type.Literal('constant'),
      Type.Literal('sdk-connection'),
    ]),
    id: Type.String({ description: 'The identifier used in the request.' }),
    version: Type.Integer(),
    revisionId: Type.String({ description: "The revision's id (`rev_…` or `frev_…`)." }),
    status: Type.Union([Type.Literal('published'), Type.Literal('would-publish')]),
  },
  { ref: 'results', additionalProperties: false },
)

export type Results = Static<typeof ResultsSchema>

export const SuppressedSchema = Type.Object(
  { error: Type.Optional(Type.String()), warnings: Type.Optional(Type.Array(Type.String())) },
  {
    ref: 'suppressed',
    additionalProperties: false,
    description:
      'Outcomes the previous state produced too, which Incremental Changes Only would hide on a real save',
  },
)

export type Suppressed = Static<typeof SuppressedSchema>

export const VersionsSchema = Type.Object(
  {
    auditId: Type.String({ description: 'Identifier for this version, used to revert to it' }),
    event: Type.String({
      description: 'The audit event that produced this version (create/update)',
    }),
    dateCreated: Type.String({ format: 'date-time' }),
    userName: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    customHook: CustomHookSchema,
  },
  { ref: 'versions', additionalProperties: false },
)

export type Versions = Static<typeof VersionsSchema>

export const UpdatedMemberSchema = Type.Object(
  {
    id: Type.String(),
    role: Type.String(),
    environments: Type.Array(Type.String()),
    limitAccessByEnvironment: Type.Boolean(),
    additionalRoles: Type.Optional(
      Type.Array(
        Type.Object(
          {
            role: Type.String(),
            environments: Type.Array(Type.String()),
            limitAccessByEnvironment: Type.Optional(Type.Boolean()),
          },
          { additionalProperties: false },
        ),
        {
          description:
            'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
        },
      ),
    ),
    projectRoles: Type.Optional(
      Type.Array(
        Type.Object(
          {
            project: Type.String(),
            role: Type.String(),
            limitAccessByEnvironment: Type.Boolean(),
            environments: Type.Array(Type.String()),
            additionalRoles: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    role: Type.String(),
                    environments: Type.Array(Type.String()),
                    limitAccessByEnvironment: Type.Optional(Type.Boolean()),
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
  { ref: 'updatedMember', additionalProperties: false },
)

export type UpdatedMember = Static<typeof UpdatedMemberSchema>

export const ApprovalFlowsSchema = Type.Object(
  {
    savedGroups: Type.Array(SavedGroupApprovalRuleSchema),
    sdkConnections: Type.Array(SdkConnectionApprovalRuleSchema),
  },
  { ref: 'approvalFlows', additionalProperties: false },
)

export type ApprovalFlows = Static<typeof ApprovalFlowsSchema>

export const MonitoringSchema = Type.Object(
  {
    enabled: Type.Boolean(),
    monitoringMode: Type.Union([Type.Literal('auto'), Type.Literal('manual')]),
    autoUpdate: Type.Boolean(),
    effectiveAutoUpdate: Type.Boolean(),
    blockedReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    currentStepMonitored: Type.Boolean(),
    nextSnapshotAt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    safeRolloutId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Internal ID of the linked monitoring experiment.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'monitoring', additionalProperties: false },
)

export type Monitoring = Static<typeof MonitoringSchema>

export const HealthSummarySchema = Type.Object(
  {
    safeToAdvance: Type.Boolean({
      description:
        "True only when every hold condition is cleared: the step interval has elapsed, any required approval has been granted, min sample size is met, and all monitored metrics are within bounds. Equivalent to `decision === 'advance'`.",
    }),
    decision: Type.Union(
      [
        Type.Literal('advance'),
        Type.Literal('hold'),
        Type.Literal('rollback'),
        Type.Literal('pause'),
      ],
      {
        description:
          'Current evaluator decision for the active step. Incorporates all hold conditions (timing, approval, min sample, metric health). When monitoring data is not yet available, the evaluator returns `hold` with a descriptive `decisionReason`.',
      },
    ),
    decisionReason: Type.Optional(
      Type.String({
        description: 'Human-readable reason for a hold, rollback, or pause decision.',
      }),
    ),
    signals: Type.Array(
      Type.Union([
        Type.Literal('guardrail-failing'),
        Type.Literal('signal-regression'),
        Type.Literal('srm'),
        Type.Literal('multiple-exposures'),
        Type.Literal('no-traffic'),
        Type.Literal('below-min-sample'),
        Type.Literal('healthy'),
        Type.Literal('awaiting-data'),
      ]),
      {
        description:
          'All active health signals, not just the top-priority one. Useful for surfacing multiple concurrent issues (e.g. SRM + guardrail failing simultaneously). `healthy` is the sole entry when no issues are detected.',
      },
    ),
    snapshotAt: Type.Optional(
      Type.String({
        description: 'ISO timestamp of the most recent successful analysis snapshot.',
      }),
    ),
    traffic: Type.Optional(
      Type.Object(
        {
          totalUsers: Type.Number({ description: 'Total unique users across all variations.' }),
          variationUnits: Type.Array(Type.Number(), {
            description:
              'Per-variation user counts. Index 0 = baseline arm (users continuing to see the existing behavior — either the configured control value on a v1 safe rollout, or users passed through to subsequent rules / feature default on a v2 monitored ramp). Index 1 = treatment arm (users exposed to the new rollout value).',
          }),
          srm: Type.Optional(
            Type.Object(
              {
                pValue: Type.Number({ description: 'SRM p-value from the traffic query.' }),
                status: Type.Union([Type.Literal('ok'), Type.Literal('failing')], {
                  description:
                    '`failing` when p-value is below the org SRM threshold, indicating a traffic imbalance.',
                }),
              },
              { additionalProperties: false },
            ),
          ),
          multipleExposures: Type.Optional(
            Type.Object(
              {
                count: Type.Number({ description: 'Number of users exposed to both variations.' }),
                percent: Type.Number({
                  description: 'Fraction of total users with multiple exposures (0–1).',
                }),
                status: Type.Union([Type.Literal('ok'), Type.Literal('warning')]),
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
    metrics: Type.Record(
      Type.String(),
      Type.Object(
        {
          id: Type.String({ description: 'Metric ID.' }),
          name: Type.Optional(
            Type.String({
              description:
                'Human-readable metric name. Absent if the metric definition has been deleted.',
            }),
          ),
          status: Type.Union(
            [
              Type.Literal('failing'),
              Type.Literal('within-bounds'),
              Type.Literal('not-enough-data'),
            ],
            {
              description:
                '`failing` = statistically significant regression; `within-bounds` = no significant harm detected; `not-enough-data` = insufficient data to evaluate.',
            },
          ),
          role: Type.Union([Type.Literal('guardrail'), Type.Literal('signal')], {
            description:
              'Whether this metric is a guardrail (triggers rollback on loss) or a signal (triggers hold on loss).',
          }),
          relativeLift: Type.Optional(
            Type.Number({
              description:
                'Expected relative lift of the treatment arm vs the baseline arm (e.g. 0.05 = +5%). See `traffic.variationUnits` for what each arm represents.',
            }),
          ),
          absoluteLift: Type.Optional(
            Type.Number({
              description:
                'Absolute difference in conversion rate between the treatment and baseline arms.',
            }),
          ),
          ciHarmBound: Type.Optional(
            Type.Number({
              description:
                'One-tailed CI bound in the direction of potential harm. For normal metrics (higher is better) this is the lower CI bound; for inverse metrics (lower is better, e.g. errors, latency) this is the upper CI bound. Values further from zero in the harmful direction indicate greater potential regression.',
            }),
          ),
          pValue: Type.Optional(
            Type.Number({
              description:
                'Two-sided p-value for the metric effect. Only present when the stats engine produces a frequentist result.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
      {
        propertyNames: Type.String(),
        description:
          'Per-metric health keyed by metric ID. Only includes metrics configured as guardrails or signals on this schedule.',
      },
    ),
  },
  {
    ref: 'healthSummary',
    additionalProperties: false,
    description:
      'Populated when monitoring is enabled and analysis data is available. Contains the current evaluator decision, aggregate traffic health, and per-metric status with effect sizes.',
  },
)

export type HealthSummary = Static<typeof HealthSummarySchema>

export const FeatureDraftPublishFailuresSchema = Type.Object(
  { featureId: Type.String(), revisionVersion: Type.Number(), reason: Type.String() },
  { ref: 'featureDraftPublishFailures', additionalProperties: false },
)

export type FeatureDraftPublishFailures = Static<typeof FeatureDraftPublishFailuresSchema>

export const ColumnsSchema = Type.Object(
  { column: Type.String(), name: Type.String(), datatype: Type.String() },
  { ref: 'columns', additionalProperties: false },
)

export type Columns = Static<typeof ColumnsSchema>

export const MetricsSchema = Type.Object(
  { metricId: Type.String(), metricType: Type.String(), needsUnit: Type.Boolean() },
  { ref: 'metrics', additionalProperties: false },
)

export type Metrics = Static<typeof MetricsSchema>

export const ValuesSchema = Type.Record(Type.String(), Type.Array(Type.String()), {
  ref: 'values',
  propertyNames: Type.String(),
})

export type Values = Static<typeof ValuesSchema>

export const LearningsSchema = Type.Object(
  {
    id: Type.String(),
    dateCreated: Type.String({ format: 'date-time' }),
    dateUpdated: Type.String({ format: 'date-time' }),
    owner: Type.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    authors: Type.Array(Type.String()),
    title: Type.String(),
    text: Type.String(),
    tags: Type.Array(Type.String()),
    supportingExperimentIds: Type.Array(Type.String()),
    contradictingExperimentIds: Type.Array(Type.String()),
    projects: Type.Array(Type.String()),
    status: Type.String(),
    source: Type.Union([Type.Literal('ai'), Type.Literal('manual'), Type.Literal('api')]),
    similarity: Type.Number({
      description: 'Cosine similarity of the learning to the query (0-1)',
    }),
  },
  { ref: 'learnings', additionalProperties: false },
)

export type Learnings = Static<typeof LearningsSchema>

export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ProjectIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'Filter by project id' })),
)
export const ClientKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: "Filter by a SDK connection's client key" })),
)
export const SkipPaginationParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const IdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'The id of the requested resource' })),
)
export const WithRevisionsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('all'),
        Type.Literal('drafts'),
        Type.Literal('published'),
        Type.Literal('none'),
      ],
      { description: 'Also return feature revisions (all, draft, or published statuses)' },
    ),
  ),
)
export const IdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'Comma-separated list of feature IDs (URL-encoded if needed). Example: `my_feature,another_feature`\n',
    }),
  ),
)
export const FeatureIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.String(), Type.Array(Type.String())], {
      description:
        'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
    }),
  ),
)
export const AuthorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MineParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const VersionParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OverrideDraftLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const RuleIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ArchivedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const SkipSchemaValidationParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const IgnoreWarningsParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const FormatParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('minimal'), Type.Literal('full')], {
      description:
        '`minimal` (default) returns only what changed, with id-keyed arrays bucketed into added/removed/modified items. `full` returns the complete before/after content of the revision.',
    }),
  ),
)
export const BaseParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('baseVersion'),
        Type.Literal('live'),
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ],
      {
        description:
          "Compare against: `baseVersion` (default — the revision's own `baseVersion`, matches the in-app review view), `live` (the currently-live revision), or an integer version (an arbitrary historical revision).",
      },
    ),
  ),
)
export const LogIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DatasourceIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'Filter by Data Source' })),
)
export const TrackingKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'Filter by experiment tracking key' })),
)
export const ExperimentIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'Filter the returned list by the experiment tracking key (not the internal experiment ID). Note, this was deprecated to help reduce confusion, consider using `trackingKey` instead, which is functionally identical. You cannot use both params at the same time.',
      deprecated: true,
    }),
  ),
)
export const QParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        "Raw experiment search/filter string (same syntax as the app's experiment list filters, e.g. `status:running tag:checkout`). Negation (`!`) and operators (`~`, `^`, `>`, `<`, `=`) are not supported and return a 400",
    }),
  ),
)
export const OwnerParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ description: 'Filter by comma-separated owner ids, names, or emails' }),
  ),
)
export const ResultParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('dnf'),
        Type.Literal('won'),
        Type.Literal('lost'),
        Type.Literal('inconclusive'),
      ]),
      {
        description:
          "Filter by comma-separated results (won, lost, inconclusive, dnf). Matches the experiment's recorded result — set when an experiment is stopped and retained if it's later restarted, so running experiments can match too",
      },
    ),
  ),
)
export const TagParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'Filter by comma-separated tags' })),
)
export const ImplementationTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([Type.Literal('feature'), Type.Literal('visualChange'), Type.Literal('redirect')]),
      {
        description:
          'Filter by comma-separated implementation types (feature, visualChange, redirect) — the kinds of changes linked to the experiment. To filter standard experiments vs bandits, use `bandits` instead',
      },
    ),
  ),
)
export const MetricIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'Filter by comma-separated metric ids. Matches experiments that use a metric as a goal, secondary, or guardrail metric',
    }),
  ),
)
export const BanditsParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const SortByParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('dateCreated'), Type.Literal('dateUpdated'), Type.Literal('name')], {
        description: 'Field to sort the results by',
        default: 'dateCreated',
      }),
    ),
  ),
)
export const SortOrderParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
        description: 'Sort direction (used with `sortBy`)',
        default: 'asc',
      }),
    ),
  ),
)
export const PhaseParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'Phase index, defaulting to the latest phase. `experiment.enhancedStatus` describes the latest phase, so it is omitted for any other phase.',
    }),
  ),
)
export const DimensionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LinkedChangesParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('materialize'), Type.Literal('remove')], {
      description:
        'Required while the experiment still serves through linked changes. "materialize" keeps a stopped experiment\'s released variation as a permanent force rule on each linked Feature Flag; "remove" acknowledges that the linked changes stop serving.',
    }),
  ),
)
export const VariationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SnapshotIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'The snapshot id' })),
)
export const EventIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'The event id' })),
)
export const AutoPublishParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const DraftVersionParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const IncludeArchivedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const TypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description: 'Filter by comma-separated experiment types (feature, visualChange, redirect)',
    }),
  ),
)
export const StartDateParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description: 'Only include experiments that have a phase which ended on or after this date',
    }),
  ),
)
export const EndDateParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description: 'Only include experiments that have a phase which ended on or before this date',
    }),
  ),
)
export const PropertyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'The attribute property' })),
)
export const WithProxyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MultiOrgParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'The key of the requested sdkConnection' })),
)
export const SdkConnectionIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ description: 'Restrict results to revisions of a single SDK Connection.' }),
  ),
)
export const WebhookIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: "The webhook's id in this revision" })),
)
export const DataSourceIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'The id of the data source' })),
)
export const IncludeExperimentParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const VisualChangeIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'Specify a specific visual change' })),
)
export const SavedGroupIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'Restrict results to revisions for a single saved group. When omitted, returns revisions across every saved group the caller can read.',
    }),
  ),
)
export const EffectiveParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const SourceParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'Render using a previously-captured source projection (its named types). Only affects the typed-code formats (`typescript`/`protobuf`/`python`/`go`/`rust`); ignored if the source has no projection.',
    }),
  ),
)
export const SearchParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description: 'Search string to search organization names, owner emails, and external ids by',
    }),
  ),
)
export const FactTableIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'Specify a specific fact table' })),
)
export const IdTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'Only return runs for this id type. When omitted, runs for all id types are returned.',
    }),
  ),
)
export const RunIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ description: 'The id of the aggregated table run (e.g. aftr_...)' }),
  ),
)
export const DeleteMissingParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const UserNameParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'Name of the user.' })),
)
export const UserEmailParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'Email address of the user.' })),
)
export const GlobalRoleParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'Name of the global role' })),
)
export const WaitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
        (value) => Number(value) <= 30,
        () => 'must be <= 30',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TableIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'The id of the information schema table' })),
)
export const EnvironmentParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.String(), {
      description: 'Comma-separated Project ids. Matches ramps on Feature Flags in any of them.',
    }),
  ),
)
export const FeatureParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.String(), { description: 'Comma-separated Feature Flag ids.' }),
  ),
)
export const CustomFieldsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Record(Type.String(), Type.Array(Type.String()), {
      propertyNames: Type.String(),
      description:
        'Custom field values, as `customFields[<key>]=<value>`. Comma-separate several values for one key.',
    }),
  ),
)
export const ReasonParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description: "Used when the body has no `reason`, for tools whose payload can't be changed.",
    }),
  ),
)
export const EntityTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('agreement'),
      Type.Literal('approvalFlow'),
      Type.Literal('revision'),
      Type.Literal('aiPrompt'),
      Type.Literal('aiCredential'),
      Type.Literal('attribute'),
      Type.Literal('experiment'),
      Type.Literal('project'),
      Type.Literal('environment'),
      Type.Literal('feature'),
      Type.Literal('featureRevisionLog'),
      Type.Literal('urlRedirect'),
      Type.Literal('experimentQaOverride'),
      Type.Literal('metric'),
      Type.Literal('metricAnalysis'),
      Type.Literal('metricGroup'),
      Type.Literal('populationData'),
      Type.Literal('population'),
      Type.Literal('datasource'),
      Type.Literal('comment'),
      Type.Literal('sdk-connection'),
      Type.Literal('user'),
      Type.Literal('organization'),
      Type.Literal('apiKey'),
      Type.Literal('oauthAuthCode'),
      Type.Literal('oauthGrant'),
      Type.Literal('oauthRefreshToken'),
      Type.Literal('installation'),
      Type.Literal('savedGroup'),
      Type.Literal('constant'),
      Type.Literal('config'),
      Type.Literal('segment'),
      Type.Literal('archetype'),
      Type.Literal('team'),
      Type.Literal('vercelNativeIntegration'),
      Type.Literal('factTable'),
      Type.Literal('customField'),
      Type.Literal('autoRun'),
      Type.Literal('experimentTemplate'),
      Type.Literal('safeRollout'),
      Type.Literal('decisionCriteria'),
      Type.Literal('execReport'),
      Type.Literal('holdout'),
      Type.Literal('savedQuery'),
      Type.Literal('dashboard'),
      Type.Literal('dashboardTemplate'),
      Type.Literal('incrementalRefresh'),
      Type.Literal('vector'),
      Type.Literal('customHook'),
      Type.Literal('ssoConnection'),
      Type.Literal('sqlResultChunk'),
      Type.Literal('rampSchedule'),
      Type.Literal('rampScheduleTemplate'),
      Type.Literal('learning'),
      Type.Literal('contextualBandit'),
      Type.Literal('interleaving'),
      Type.Literal('eventForwarderConfig'),
    ]),
  ),
)
export const EntityIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'Omit for every entity of this type' })),
)
export const BeforeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        "Only return entries older than this date-time. To page back, pass the previous page's `nextCursor` instead.",
    }),
  ),
)
export const EventsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'Comma-separated exact event names, e.g. "feature.updated". Wildcards like "feature.*" are not supported.',
    }),
  ),
)
export const AfterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'date-time', description: 'Only events at or after this time' }),
  ),
)
export const IndexParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DeleteMembersParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ description: "When 'true', enables deleting a team that contains members" }),
  ),
)
export const CacheParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('preferred'), Type.Literal('required'), Type.Literal('never')], {
      description:
        'Controls cache behavior for this exploration: `preferred` (default) returns a cached result if one exists, otherwise runs a new query; `never` always runs a new query, ignoring any cached results; `required` only returns a cached result, if none exists returns exploration: null with a message',
    }),
  ),
)
export const QueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ maxLength: 200, default: '' }))),
)
export const SkipParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
          (value) => Number(value) <= 10000,
          () => 'must be <= 10000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const MetricIdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.String({ minLength: 1, maxLength: 255 }), { minItems: 1, maxItems: 20 }),
  ),
)
export const StageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('draft'),
      Type.Literal('running'),
      Type.Literal('analysis-period'),
      Type.Literal('stopped'),
    ]),
  ),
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
    Location: {
      description: 'The confirmation to poll',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'Retry-After': {
      description: 'Seconds to wait before polling',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ConfirmationHeldSchema)) } },
}
