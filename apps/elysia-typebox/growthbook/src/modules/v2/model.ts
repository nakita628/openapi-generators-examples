import { t, type UnwrapSchema } from 'elysia'
import {
  ApiErrorUnscopedRuleDetailsSchema,
  DashboardSchema,
  ExperimentRuleSchema,
  ExplorationPopulationSchema,
  FeatureRevisionV2Schema,
  FeatureV2Schema,
  FeatureWithRevisionsV2Schema,
  PaginationFieldsSchema,
  SafeRolloutRuleSchema,
  TargetingRuleSchema,
  BypassedGatesSchema,
  ConflictsSchema,
  LogSchema,
} from '../../components/schemas'

export const V2Model = {
  listFeaturesV2Query: t.Object({
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The number of items to return',
        default: 10,
      }),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'How many items to skip (use in conjunction with limit for pagination)',
        default: 0,
      }),
    ),
    projectId: t.Optional(t.String({ description: 'Filter by project id' })),
    clientKey: t.Optional(t.String({ description: "Filter by a SDK connection's client key" })),
    archived: t.Optional(
      t.Boolean({
        description:
          'Whether to include archived features. Defaults to `false` (non-archived only). Pass `true` to include archived features alongside non-archived ones.',
      }),
    ),
    skipPagination: t.Optional(
      t.Boolean({
        description:
          'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
        default: false,
      }),
    ),
  }),
  listFeaturesV2Response200: t.Intersect([
    t.Object({ features: t.Array(FeatureV2Schema) }, { additionalProperties: false }),
    PaginationFieldsSchema,
  ]),
  postFeatureV2Query: t.Object({
    skipSchemaValidation: t.Optional(
      t.Boolean({
        description: 'Deprecated — pass `skipSchemaValidation` in the request body instead.',
        deprecated: true,
      }),
    ),
    ignoreWarnings: t.Optional(
      t.Boolean({
        description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
        deprecated: true,
      }),
    ),
  }),
  postFeatureV2Body: t.Object(
    {
      id: t.String({
        pattern: '^[a-zA-Z0-9_.:\\|\\-]+$',
        minLength: 1,
        description:
          "Unique, permanent key, shown as the Feature Flag's name in the UI and used in code. Keep it short. If `featureRegexValidator` in `GET /api/v1/settings` is set, follow it (`featureKeyExample` shows the format); otherwise use kebab-case (e.g. `checkout-express-pay`). Put context in `description`.",
      }),
      archived: t.Optional(t.Boolean()),
      description: t.Optional(
        t.String({
          maxLength: 10000,
          description:
            'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
        }),
      ),
      owner: t.Optional(
        t.String({
          description:
            "The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization. When omitted, it defaults to the requesting member: a personal access token's owner, or the member an organization API key assumes. An organization API key acting as itself must send it, or the request fails with a 400.",
        }),
      ),
      project: t.Optional(t.String({ description: 'An associated project ID' })),
      targetingAllProjects: t.Optional(
        t.Boolean({
          description:
            'Make this feature discoverable in — and served to — every project, beyond its primary `project`. Requires the `targetFeatures` permission (FlagsTarget policy) unscoped to any project. Governance stays with `project`.',
        }),
      ),
      targetingProjects: t.Optional(
        t.Array(t.String(), {
          description:
            'Secondary project IDs this feature is targeted in and served to, beyond its primary `project`. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project. Governance stays with `project`.',
        }),
      ),
      valueType: t.UnionEnum(['boolean', 'string', 'number', 'json'], {
        description: 'The data type of the feature payload. Boolean by default.',
        default: undefined,
      }),
      defaultValue: t.String({
        description:
          'Default value when feature is enabled. Type must match `valueType`. In Config mode (`baseConfig` set) the default must be exactly a config with no overrides: send `"{}"` to use `baseConfig`, or set `defaultValueConfig` to point at a descendant.',
      }),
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
      tags: t.Optional(
        t.Array(t.String(), {
          description:
            'Tags for filtering and grouping. Use these instead of encoding groups in names.',
        }),
      ),
      rules: t.Optional(
        t.Array(
          t.Union([
            t.Object(
              {
                description: t.Optional(
                  t.String({
                    maxLength: 10000,
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  }),
                ),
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
                savedGroupTargeting: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
                        savedGroups: t.Array(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      deprecated: true,
                    },
                  ),
                ),
                pendingRamp: t.Optional(t.Unknown()),
                rampScheduleId: t.Optional(t.Unknown()),
                scheduleType: t.Optional(t.Unknown()),
                prerequisites: t.Optional(
                  t.Array(
                    t.Object(
                      { id: t.String({ description: 'Feature ID' }), condition: t.String() },
                      { additionalProperties: false },
                    ),
                  ),
                ),
                scheduleRules: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        timestamp: t.Union([t.Date(), t.Null()], {
                          description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                        }),
                        enabled: t.Boolean(),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      deprecated: true,
                    },
                  ),
                ),
                id: t.Optional(t.String()),
                enabled: t.Optional(t.Boolean()),
                type: t.Literal('force'),
                value: t.String(),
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
                allEnvironments: t.Optional(
                  t.Boolean({
                    description: 'When true the rule applies to all environments (default).',
                  }),
                ),
                environments: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  }),
                ),
                allProjects: t.Optional(
                  t.Boolean({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  }),
                ),
                projects: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                description: t.Optional(
                  t.String({
                    maxLength: 10000,
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  }),
                ),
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
                savedGroupTargeting: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
                        savedGroups: t.Array(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      deprecated: true,
                    },
                  ),
                ),
                pendingRamp: t.Optional(t.Unknown()),
                rampScheduleId: t.Optional(t.Unknown()),
                scheduleType: t.Optional(t.Unknown()),
                prerequisites: t.Optional(
                  t.Array(
                    t.Object(
                      { id: t.String({ description: 'Feature ID' }), condition: t.String() },
                      { additionalProperties: false },
                    ),
                  ),
                ),
                scheduleRules: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        timestamp: t.Union([t.Date(), t.Null()], {
                          description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                        }),
                        enabled: t.Boolean(),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      deprecated: true,
                    },
                  ),
                ),
                id: t.Optional(t.String()),
                enabled: t.Optional(t.Boolean()),
                type: t.Literal('rollout'),
                value: t.String(),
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
                coverage: t.Number(),
                hashAttribute: t.String(),
                fallbackAttribute: t.Optional(
                  t.String({
                    description:
                      'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
                  }),
                ),
                seed: t.Optional(
                  t.String({
                    description: 'Optional seed for the hash function; defaults to the rule id',
                  }),
                ),
                hashVersion: t.Optional(t.Union([t.Literal(1), t.Literal(2)])),
                allEnvironments: t.Optional(
                  t.Boolean({
                    description: 'When true the rule applies to all environments (default).',
                  }),
                ),
                environments: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  }),
                ),
                allProjects: t.Optional(
                  t.Boolean({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  }),
                ),
                projects: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                description: t.Optional(
                  t.String({
                    maxLength: 10000,
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  }),
                ),
                id: t.Optional(t.String()),
                enabled: t.Optional(t.Boolean()),
                type: t.Literal('experiment-ref'),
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
                savedGroupTargeting: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
                        savedGroups: t.Array(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      deprecated: true,
                    },
                  ),
                ),
                pendingRamp: t.Optional(t.Unknown()),
                rampScheduleId: t.Optional(t.Unknown()),
                scheduleType: t.Optional(t.Unknown()),
                prerequisites: t.Optional(
                  t.Array(
                    t.Object(
                      { id: t.String({ description: 'Feature ID' }), condition: t.String() },
                      { additionalProperties: false },
                    ),
                  ),
                ),
                scheduleRules: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        timestamp: t.Union([t.Date(), t.Null()], {
                          description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                        }),
                        enabled: t.Boolean(),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      deprecated: true,
                    },
                  ),
                ),
                variations: t.Array(
                  t.Object(
                    {
                      value: t.String(),
                      variationId: t.String(),
                      config: t.Optional(
                        t.Union([
                          t.String({
                            description:
                              'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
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
                      "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                  }),
                ),
                allEnvironments: t.Optional(
                  t.Boolean({
                    description: 'When true the rule applies to all environments (default).',
                  }),
                ),
                environments: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  }),
                ),
                allProjects: t.Optional(
                  t.Boolean({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  }),
                ),
                projects: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                description: t.Optional(
                  t.String({
                    maxLength: 10000,
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  }),
                ),
                id: t.Optional(t.String()),
                enabled: t.Optional(t.Boolean()),
                type: t.Literal('safe-rollout'),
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
                savedGroupTargeting: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
                        savedGroups: t.Array(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      deprecated: true,
                    },
                  ),
                ),
                pendingRamp: t.Optional(t.Unknown()),
                rampScheduleId: t.Optional(t.Unknown()),
                scheduleType: t.Optional(t.Unknown()),
                prerequisites: t.Optional(
                  t.Array(
                    t.Object(
                      { id: t.String({ description: 'Feature ID' }), condition: t.String() },
                      { additionalProperties: false },
                    ),
                  ),
                ),
                scheduleRules: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        timestamp: t.Union([t.Date(), t.Null()], {
                          description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                        }),
                        enabled: t.Boolean(),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      deprecated: true,
                    },
                  ),
                ),
                controlValue: t.String(),
                variationValue: t.String(),
                hashAttribute: t.String(),
                trackingKey: t.Optional(t.String()),
                seed: t.Optional(t.String()),
                safeRolloutId: t.String({
                  description:
                    'ID of an existing SafeRollout on this feature. Bulk POST/PUT cannot create new safe-rollouts; use POST /v2/features/:id/revisions/:version/rules to create one.',
                }),
                status: t.Optional(
                  t.UnionEnum(['running', 'released', 'rolled-back', 'stopped'], {
                    default: undefined,
                  }),
                ),
                allEnvironments: t.Optional(
                  t.Boolean({
                    description: 'When true the rule applies to all environments (default).',
                  }),
                ),
                environments: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  }),
                ),
                allProjects: t.Optional(
                  t.Boolean({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  }),
                ),
                projects: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
          {
            description:
              'Feature rules. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
          },
        ),
      ),
      environments: t.Optional(
        t.Record(
          t.String(),
          t.Object(
            {
              enabled: t.Optional(
                t.Boolean({
                  description: 'Whether the Feature Flag is enabled in this environment.',
                }),
              ),
            },
            { additionalProperties: false },
          ),
          {
            description:
              'Per-environment enabled state, keyed by environment ID. An environment you leave out uses its "Default state for new features" setting, which may be enabled. To create the Feature Flag disabled, list every environment with `enabled: false`. Rules go on the top-level `rules` field.',
          },
        ),
      ),
      prerequisites: t.Optional(
        t.Array(t.String(), { description: 'Feature IDs. Each feature must evaluate to `true`' }),
      ),
      jsonSchema: t.Optional(
        t.String({
          description:
            'Use JSON schema to validate the payload of a JSON-type feature value (enterprise only).',
        }),
      ),
      customFields: t.Optional(t.Record(t.String(), t.String())),
      comment: t.Optional(
        t.String({
          description:
            "Comment to record on the feature's initial revision. Defaults to an empty comment.",
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipSchemaValidation: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipHooks: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      allowUnscopedRules: t.Optional(
        t.Boolean({
          description:
            'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postFeatureV2Response200: t.Object({ feature: FeatureV2Schema }, { additionalProperties: false }),
  postFeatureV2Response422: t.Object(
    {
      message: t.String(),
      code: t.Literal('unscoped_rule'),
      details: ApiErrorUnscopedRuleDetailsSchema,
    },
    {
      description:
        "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
    },
  ),
  getFeatureV2Params: t.Object({
    id: t.String({ description: 'The id of the requested resource' }),
  }),
  getFeatureV2Query: t.Object({
    withRevisions: t.Optional(
      t.UnionEnum(['all', 'drafts', 'published', 'none'], {
        description: 'Also return feature revisions (all, draft, or published statuses)',
        default: undefined,
      }),
    ),
  }),
  getFeatureV2Response200: t.Object(
    { feature: FeatureWithRevisionsV2Schema },
    { additionalProperties: false },
  ),
  updateFeatureV2Params: t.Object({
    id: t.String({ description: 'The id of the requested resource' }),
  }),
  updateFeatureV2Query: t.Object({
    skipSchemaValidation: t.Optional(
      t.Boolean({
        description: 'Deprecated — pass `skipSchemaValidation` in the request body instead.',
        deprecated: true,
      }),
    ),
    ignoreWarnings: t.Optional(
      t.Boolean({
        description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
        deprecated: true,
      }),
    ),
  }),
  updateFeatureV2Body: t.Object(
    {
      description: t.Optional(
        t.String({
          maxLength: 10000,
          description:
            'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
        }),
      ),
      archived: t.Optional(t.Boolean()),
      project: t.Optional(t.String({ description: 'An associated project ID' })),
      targetingAllProjects: t.Optional(
        t.Boolean({
          description:
            'Make this feature discoverable in — and served to — every project, beyond its primary `project`. Requires the `targetFeatures` permission (FlagsTarget policy) unscoped to any project. Governance stays with `project`.',
        }),
      ),
      targetingProjects: t.Optional(
        t.Array(t.String(), {
          description:
            'Secondary project IDs this feature is targeted in and served to, beyond its primary `project`. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project. Governance stays with `project`.',
        }),
      ),
      owner: t.Optional(
        t.String({
          description:
            'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
        }),
      ),
      defaultValue: t.Optional(t.String()),
      baseConfig: t.Optional(
        t.Union([
          t.String({
            description:
              'The config backing this flag, fixed at creation. Cannot be changed by an update — resend the current value or omit it; a different value is rejected.',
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
      tags: t.Optional(
        t.Array(t.String(), {
          description:
            'Tags for filtering and grouping. Use these instead of encoding groups in names. Replaces the existing tags completely.',
        }),
      ),
      rules: t.Optional(
        t.Array(
          t.Union([
            t.Object(
              {
                description: t.Optional(
                  t.String({
                    maxLength: 10000,
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  }),
                ),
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
                savedGroupTargeting: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
                        savedGroups: t.Array(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      deprecated: true,
                    },
                  ),
                ),
                pendingRamp: t.Optional(t.Unknown()),
                rampScheduleId: t.Optional(t.Unknown()),
                scheduleType: t.Optional(t.Unknown()),
                prerequisites: t.Optional(
                  t.Array(
                    t.Object(
                      { id: t.String({ description: 'Feature ID' }), condition: t.String() },
                      { additionalProperties: false },
                    ),
                  ),
                ),
                scheduleRules: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        timestamp: t.Union([t.Date(), t.Null()], {
                          description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                        }),
                        enabled: t.Boolean(),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      deprecated: true,
                    },
                  ),
                ),
                id: t.Optional(t.String()),
                enabled: t.Optional(t.Boolean()),
                type: t.Literal('force'),
                value: t.String(),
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
                allEnvironments: t.Optional(
                  t.Boolean({
                    description: 'When true the rule applies to all environments (default).',
                  }),
                ),
                environments: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  }),
                ),
                allProjects: t.Optional(
                  t.Boolean({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  }),
                ),
                projects: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                description: t.Optional(
                  t.String({
                    maxLength: 10000,
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  }),
                ),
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
                savedGroupTargeting: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
                        savedGroups: t.Array(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      deprecated: true,
                    },
                  ),
                ),
                pendingRamp: t.Optional(t.Unknown()),
                rampScheduleId: t.Optional(t.Unknown()),
                scheduleType: t.Optional(t.Unknown()),
                prerequisites: t.Optional(
                  t.Array(
                    t.Object(
                      { id: t.String({ description: 'Feature ID' }), condition: t.String() },
                      { additionalProperties: false },
                    ),
                  ),
                ),
                scheduleRules: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        timestamp: t.Union([t.Date(), t.Null()], {
                          description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                        }),
                        enabled: t.Boolean(),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      deprecated: true,
                    },
                  ),
                ),
                id: t.Optional(t.String()),
                enabled: t.Optional(t.Boolean()),
                type: t.Literal('rollout'),
                value: t.String(),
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
                coverage: t.Number(),
                hashAttribute: t.String(),
                fallbackAttribute: t.Optional(
                  t.String({
                    description:
                      'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
                  }),
                ),
                seed: t.Optional(
                  t.String({
                    description: 'Optional seed for the hash function; defaults to the rule id',
                  }),
                ),
                hashVersion: t.Optional(t.Union([t.Literal(1), t.Literal(2)])),
                allEnvironments: t.Optional(
                  t.Boolean({
                    description: 'When true the rule applies to all environments (default).',
                  }),
                ),
                environments: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  }),
                ),
                allProjects: t.Optional(
                  t.Boolean({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  }),
                ),
                projects: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                description: t.Optional(
                  t.String({
                    maxLength: 10000,
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  }),
                ),
                id: t.Optional(t.String()),
                enabled: t.Optional(t.Boolean()),
                type: t.Literal('experiment-ref'),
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
                savedGroupTargeting: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
                        savedGroups: t.Array(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      deprecated: true,
                    },
                  ),
                ),
                pendingRamp: t.Optional(t.Unknown()),
                rampScheduleId: t.Optional(t.Unknown()),
                scheduleType: t.Optional(t.Unknown()),
                prerequisites: t.Optional(
                  t.Array(
                    t.Object(
                      { id: t.String({ description: 'Feature ID' }), condition: t.String() },
                      { additionalProperties: false },
                    ),
                  ),
                ),
                scheduleRules: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        timestamp: t.Union([t.Date(), t.Null()], {
                          description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                        }),
                        enabled: t.Boolean(),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      deprecated: true,
                    },
                  ),
                ),
                variations: t.Array(
                  t.Object(
                    {
                      value: t.String(),
                      variationId: t.String(),
                      config: t.Optional(
                        t.Union([
                          t.String({
                            description:
                              'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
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
                      "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                  }),
                ),
                allEnvironments: t.Optional(
                  t.Boolean({
                    description: 'When true the rule applies to all environments (default).',
                  }),
                ),
                environments: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  }),
                ),
                allProjects: t.Optional(
                  t.Boolean({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  }),
                ),
                projects: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                description: t.Optional(
                  t.String({
                    maxLength: 10000,
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  }),
                ),
                id: t.Optional(t.String()),
                enabled: t.Optional(t.Boolean()),
                type: t.Literal('safe-rollout'),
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
                savedGroupTargeting: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
                        savedGroups: t.Array(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      deprecated: true,
                    },
                  ),
                ),
                pendingRamp: t.Optional(t.Unknown()),
                rampScheduleId: t.Optional(t.Unknown()),
                scheduleType: t.Optional(t.Unknown()),
                prerequisites: t.Optional(
                  t.Array(
                    t.Object(
                      { id: t.String({ description: 'Feature ID' }), condition: t.String() },
                      { additionalProperties: false },
                    ),
                  ),
                ),
                scheduleRules: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        timestamp: t.Union([t.Date(), t.Null()], {
                          description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                        }),
                        enabled: t.Boolean(),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      deprecated: true,
                    },
                  ),
                ),
                controlValue: t.String(),
                variationValue: t.String(),
                hashAttribute: t.String(),
                trackingKey: t.Optional(t.String()),
                seed: t.Optional(t.String()),
                safeRolloutId: t.String({
                  description:
                    'ID of an existing SafeRollout on this feature. Bulk POST/PUT cannot create new safe-rollouts; use POST /v2/features/:id/revisions/:version/rules to create one.',
                }),
                status: t.Optional(
                  t.UnionEnum(['running', 'released', 'rolled-back', 'stopped'], {
                    default: undefined,
                  }),
                ),
                allEnvironments: t.Optional(
                  t.Boolean({
                    description: 'When true the rule applies to all environments (default).',
                  }),
                ),
                environments: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  }),
                ),
                allProjects: t.Optional(
                  t.Boolean({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  }),
                ),
                projects: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
          {
            description:
              'Replaces all feature rules atomically. Behavior differs from v1: v1 PUT applies per-environment patches, v2 PUT swaps the entire `rules` array in one revision. To preserve existing rules during a partial edit, GET the feature first, mutate the returned `rules` array, and PUT the full array back. Safe-rollout rules round-trip via their `safeRolloutId` (creation requires `POST /v2/features/:id/revisions/:version/rules`).',
          },
        ),
      ),
      environments: t.Optional(
        t.Record(
          t.String(),
          t.Object(
            {
              enabled: t.Optional(
                t.Boolean({
                  description: 'Whether the Feature Flag is enabled in this environment.',
                }),
              ),
            },
            { additionalProperties: false },
          ),
          {
            description:
              'Per-environment enabled state. V2 rules are specified on the top-level `rules` field.',
          },
        ),
      ),
      prerequisites: t.Optional(
        t.Array(t.String(), { description: 'Feature IDs. Each feature must evaluate to `true`' }),
      ),
      jsonSchema: t.Optional(
        t.String({
          description:
            'Use JSON schema to validate the payload of a JSON-type feature value (enterprise only).',
        }),
      ),
      customFields: t.Optional(t.Record(t.String(), t.String())),
      holdout: t.Optional(
        t.Union(
          [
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
          ],
          {
            description:
              'Holdout to assign this feature to. Pass `null` to remove the feature from its current holdout. Omit the field entirely to leave the holdout unchanged.\n',
          },
        ),
      ),
      comment: t.Optional(
        t.String({
          description:
            'Comment to record on the revision this update publishes, when it publishes one. Defaults to "Created via REST API".',
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipSchemaValidation: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipHooks: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      allowUnscopedRules: t.Optional(
        t.Boolean({
          description:
            'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  updateFeatureV2Response200: t.Object(
    {
      feature: FeatureV2Schema,
      bypassedGates: t.Optional(
        t.Array(BypassedGatesSchema, {
          description:
            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
        }),
      ),
    },
    { additionalProperties: false },
  ),
  updateFeatureV2Response422: t.Object(
    {
      message: t.String(),
      code: t.Literal('unscoped_rule'),
      details: ApiErrorUnscopedRuleDetailsSchema,
    },
    {
      description:
        "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
    },
  ),
  deleteFeatureV2Params: t.Object({
    id: t.String({ description: 'The id of the requested resource' }),
  }),
  deleteFeatureV2Response200: t.Object(
    {
      deletedId: t.String({ example: 'feature-123', description: 'The ID of the deleted feature' }),
    },
    { additionalProperties: false },
  ),
  toggleFeatureV2Params: t.Object({
    id: t.String({ description: 'The id of the requested resource' }),
  }),
  toggleFeatureV2Body: t.Object(
    {
      reason: t.Optional(t.String()),
      comment: t.Optional(
        t.String({
          description:
            'Comment to record on the revision this toggle publishes, when it changes any environment. Defaults to "Created via REST API". (`reason` is recorded in the audit log only.)',
        }),
      ),
      environments: t.Record(
        t.String(),
        t.Union([
          t.Literal(true),
          t.Literal(false),
          t.Literal('true'),
          t.Literal('false'),
          t.Literal('1'),
          t.Literal('0'),
          t.Literal(1),
          t.Literal(0),
          t.Literal(''),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  toggleFeatureV2Response200: t.Object(
    {
      feature: FeatureV2Schema,
      bypassedGates: t.Optional(
        t.Array(BypassedGatesSchema, {
          description:
            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
        }),
      ),
    },
    { additionalProperties: false },
  ),
  revertFeatureV2Params: t.Object({
    id: t.String({ description: 'The id of the requested resource' }),
  }),
  revertFeatureV2Body: t.Object(
    {
      revision: t.Number(),
      comment: t.Optional(t.String()),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipSchemaValidation: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipHooks: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  revertFeatureV2Response200: t.Object(
    {
      feature: FeatureV2Schema,
      bypassedGates: t.Optional(
        t.Array(BypassedGatesSchema, {
          description:
            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
        }),
      ),
    },
    { additionalProperties: false },
  ),
  getFeatureKeysV2Query: t.Object({
    projectId: t.Optional(t.String({ description: 'Filter by project id' })),
  }),
  getFeatureKeysV2Response200: t.Array(t.String()),
  getFeatureStaleV2Query: t.Object({
    ids: t.String({
      description:
        'Comma-separated list of feature IDs (URL-encoded if needed). Example: `my_feature,another_feature`\n',
    }),
  }),
  getFeatureStaleV2Response200: t.Object(
    {
      features: t.Record(
        t.String(),
        t.Object(
          {
            featureId: t.String(),
            isStale: t.Boolean(),
            staleReason: t.Union([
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
            ]),
            neverStale: t.Boolean(),
            staleByEnv: t.Optional(
              t.Record(
                t.String(),
                t.Object(
                  {
                    isStale: t.Boolean(),
                    reason: t.Union([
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
                    ]),
                    evaluatesTo: t.Optional(t.String()),
                    tempRollout: t.Optional(
                      t.UnionEnum(['temp-rollout', 'old-temp-rollout'], { default: undefined }),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
          { additionalProperties: false },
        ),
        {
          description:
            'Map of feature ID to stale status. Only requested features that were found and readable are included.',
        },
      ),
    },
    { additionalProperties: false },
  ),
  listRevisionsV2Query: t.Object({
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The number of items to return',
        default: 10,
      }),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'How many items to skip (use in conjunction with limit for pagination)',
        default: 0,
      }),
    ),
    skipPagination: t.Optional(
      t.Boolean({
        description:
          'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
        default: false,
      }),
    ),
    featureId: t.Optional(t.String()),
    status: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
      }),
    ),
    author: t.Optional(t.String()),
    mine: t.Optional(
      t.Boolean({
        description:
          'If true, return only revisions authored by or contributed to by the calling user.',
      }),
    ),
    archived: t.Optional(
      t.Boolean({
        description:
          'Whether to include revisions for archived features. Defaults to `false` (non-archived features only). Pass `true` to include revisions for archived features alongside non-archived ones.',
      }),
    ),
  }),
  listRevisionsV2Response200: t.Object(
    {
      revisions: t.Array(FeatureRevisionV2Schema),
      limit: t.Integer({ maximum: 9007199254740991 }),
      offset: t.Integer({ maximum: 9007199254740991 }),
      count: t.Integer({ maximum: 9007199254740991 }),
      total: t.Integer({ maximum: 9007199254740991 }),
      hasMore: t.Boolean(),
      nextOffset: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    },
    { additionalProperties: false },
  ),
  getFeatureRevisionsV2Params: t.Object({
    id: t.String({ description: 'The id of the requested resource' }),
  }),
  getFeatureRevisionsV2Query: t.Object({
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The number of items to return',
        default: 10,
      }),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'How many items to skip (use in conjunction with limit for pagination)',
        default: 0,
      }),
    ),
    skipPagination: t.Optional(
      t.Boolean({
        description:
          'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
        default: false,
      }),
    ),
    status: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
      }),
    ),
    author: t.Optional(t.String()),
    mine: t.Optional(
      t.Boolean({
        description:
          "If true, return only revisions authored by or contributed to by the calling user. Needs a personal access token, or an organization API key that assumes a named member's role. Mutually exclusive with `author`.",
      }),
    ),
  }),
  getFeatureRevisionsV2Response200: t.Object(
    {
      revisions: t.Array(FeatureRevisionV2Schema),
      limit: t.Integer({ maximum: 9007199254740991 }),
      offset: t.Integer({ maximum: 9007199254740991 }),
      count: t.Integer({ maximum: 9007199254740991 }),
      total: t.Integer({ maximum: 9007199254740991 }),
      hasMore: t.Boolean(),
      nextOffset: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionV2Params: t.Object({ id: t.String() }),
  postFeatureRevisionV2Query: t.Object({
    overrideDraftLimit: t.Optional(
      t.Boolean({
        description:
          'If the organization caps concurrent drafts per feature (`maxConcurrentDrafts` setting), requests at or over the cap are rejected with a 409. Pass `true` to create the draft anyway. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
      }),
    ),
  }),
  postFeatureRevisionV2Body: t.Object(
    {
      comment: t.Optional(
        t.String({ description: 'Markdown. What changed and why, for reviewers.' }),
      ),
      title: t.Optional(
        t.String({ description: 'Short draft title (e.g. `Enable for beta testers`).' }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  getFeatureRevisionLatestV2Params: t.Object({ id: t.String() }),
  getFeatureRevisionLatestV2Query: t.Object({
    mine: t.Optional(
      t.Boolean({
        description:
          'If true, return only the most recent active draft authored by or contributed to by the calling user.',
      }),
    ),
    status: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
      }),
    ),
    author: t.Optional(
      t.String({ description: 'Filter to drafts created by this user (userId).' }),
    ),
  }),
  getFeatureRevisionLatestV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  getFeatureRevisionV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  getFeatureRevisionV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  getFeatureRevisionDiffV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  getFeatureRevisionDiffV2Query: t.Object({
    format: t.Optional(
      t.UnionEnum(['minimal', 'full'], {
        description:
          '`minimal` (default) returns only what changed, with id-keyed arrays bucketed into added/removed/modified items. `full` returns the complete before/after content of the revision.',
        default: undefined,
      }),
    ),
    base: t.Optional(
      t.Union(
        [t.Literal('baseVersion'), t.Literal('live'), t.Integer({ maximum: 9007199254740991 })],
        {
          description:
            "Compare against: `baseVersion` (default — the revision's own `baseVersion`, matches the in-app review view), `live` (the currently-live revision), or an integer version (an arbitrary historical revision).",
        },
      ),
    ),
  }),
  getFeatureRevisionDiffV2Response200: t.Union([
    t.Object(
      {
        diff: t.Object(
          {
            name: t.String({ description: 'The feature key.' }),
            type: t.Literal('feature'),
            from: t.Integer({
              maximum: 9007199254740991,
              description: 'Version number this revision was diffed against (the before).',
            }),
            to: t.Integer({
              maximum: 9007199254740991,
              description: 'Version number being diffed (the after).',
            }),
            changes: t.Array(
              t.Object(
                {
                  field: t.String(),
                  change: t.UnionEnum(['added', 'removed', 'modified'], { default: undefined }),
                },
                { additionalProperties: t.Unknown() },
              ),
            ),
            supplemental: t.Optional(
              t.Array(
                t.Object(
                  {
                    name: t.String(),
                    type: t.String(),
                    change: t.UnionEnum(['added', 'removed', 'modified'], { default: undefined }),
                  },
                  { additionalProperties: t.Unknown() },
                ),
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
        diff: t.Object(
          {
            name: t.String({ description: 'The feature key.' }),
            type: t.Literal('feature'),
            from: t.Integer({
              maximum: 9007199254740991,
              description: 'Version number this revision was diffed against (the before).',
            }),
            to: t.Integer({
              maximum: 9007199254740991,
              description: 'Version number being diffed (the after).',
            }),
            before: t.Record(t.String(), t.Unknown()),
            after: t.Record(t.String(), t.Unknown()),
            supplemental: t.Optional(
              t.Array(
                t.Object(
                  {
                    name: t.String(),
                    type: t.String(),
                    before: t.Optional(t.Union([t.Unknown(), t.Null()])),
                    after: t.Optional(t.Union([t.Unknown(), t.Null()])),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  ]),
  putFeatureRevisionMetadataV2Params: t.Object({
    id: t.String(),
    version: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Literal('new')]),
  }),
  putFeatureRevisionMetadataV2Body: t.Object(
    {
      comment: t.Optional(
        t.String({ description: 'Markdown. What changed and why, for reviewers.' }),
      ),
      title: t.Optional(
        t.String({ description: 'Short draft title (e.g. `Enable for beta testers`).' }),
      ),
      description: t.Optional(
        t.String({
          description:
            'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
        }),
      ),
      owner: t.Optional(
        t.String({
          description:
            'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
        }),
      ),
      project: t.Optional(t.String()),
      targetingAllProjects: t.Optional(
        t.Boolean({
          description:
            'Stage delivering this feature to every project. Requires the `targetFeatures` permission unscoped to any project.',
        }),
      ),
      targetingProjects: t.Optional(
        t.Array(t.String(), {
          description:
            'Stage the secondary project IDs this feature is delivered to. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project.',
        }),
      ),
      tags: t.Optional(t.Array(t.String())),
      neverStale: t.Optional(t.Boolean()),
      customFields: t.Optional(t.Record(t.String(), t.Unknown())),
      jsonSchema: t.Optional(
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
          },
          {
            additionalProperties: false,
            description:
              "Validation schema to stage on the draft. The server sets `date`, so don't send it.",
          },
        ),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  putFeatureRevisionMetadataV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  putFeatureRevisionDefaultValueV2Params: t.Object({
    id: t.String(),
    version: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Literal('new')]),
  }),
  putFeatureRevisionDefaultValueV2Query: t.Object({
    skipSchemaValidation: t.Optional(
      t.Boolean({
        description: 'Deprecated — pass `skipSchemaValidation` in the request body instead.',
        deprecated: true,
      }),
    ),
    ignoreWarnings: t.Optional(
      t.Boolean({
        description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
        deprecated: true,
      }),
    ),
  }),
  putFeatureRevisionDefaultValueV2Body: t.Object(
    {
      defaultValue: t.String({
        description:
          'New default value. In Config mode (feature has `baseConfig`), the default must be exactly a config with no overrides: send `"{}"` to use `baseConfig`, or set `defaultValueConfig` to point at a descendant.',
      }),
      defaultValueConfig: t.Optional(
        t.Union([
          t.String({
            description:
              "Key of a config within the feature's `baseConfig` family that the default value resolves to (the base itself or a descendant). The default is exactly that config with no overrides; pass `null` to use `baseConfig`. Do not embed `@config:` in `defaultValue` — use this field.",
          }),
          t.Null(),
        ]),
      ),
      revisionTitle: t.Optional(
        t.String({
          description:
            'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      revisionComment: t.Optional(
        t.String({
          description:
            'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipSchemaValidation: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipHooks: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  putFeatureRevisionDefaultValueV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  putFeatureRevisionPrerequisitesV2Params: t.Object({
    id: t.String(),
    version: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Literal('new')]),
  }),
  putFeatureRevisionPrerequisitesV2Body: t.Object(
    {
      prerequisites: t.Array(
        t.Object(
          { id: t.String({ description: 'ID of a boolean feature flag' }) },
          { additionalProperties: false },
        ),
        {
          description:
            'List of prerequisite boolean flags. When any prerequisite flag is off for a user, this flag returns its defaultValue for that user.',
        },
      ),
      revisionTitle: t.Optional(
        t.String({
          description:
            'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      revisionComment: t.Optional(
        t.String({
          description:
            'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  putFeatureRevisionPrerequisitesV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  putFeatureRevisionHoldoutV2Params: t.Object({
    id: t.String(),
    version: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Literal('new')]),
  }),
  putFeatureRevisionHoldoutV2Body: t.Object(
    {
      holdout: t.Union([
        t.Object({ id: t.String(), value: t.String() }, { additionalProperties: false }),
        t.Null(),
      ]),
      revisionTitle: t.Optional(
        t.String({
          description:
            'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      revisionComment: t.Optional(
        t.String({
          description:
            'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  putFeatureRevisionHoldoutV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  putFeatureRevisionArchiveV2Params: t.Object({
    id: t.String(),
    version: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Literal('new')]),
  }),
  putFeatureRevisionArchiveV2Body: t.Object(
    {
      archived: t.Boolean(),
      revisionTitle: t.Optional(
        t.String({
          description:
            'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      revisionComment: t.Optional(
        t.String({
          description:
            'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  putFeatureRevisionArchiveV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  postFeatureRevisionToggleV2Params: t.Object({
    id: t.String(),
    version: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Literal('new')]),
  }),
  postFeatureRevisionToggleV2Body: t.Object(
    {
      environment: t.String(),
      enabled: t.Boolean(),
      revisionTitle: t.Optional(
        t.String({
          description:
            'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      revisionComment: t.Optional(
        t.String({
          description:
            'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionToggleV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  postFeatureRevisionRuleAddV2Params: t.Object({
    id: t.String(),
    version: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Literal('new')]),
  }),
  postFeatureRevisionRuleAddV2Query: t.Object({
    skipSchemaValidation: t.Optional(
      t.Boolean({
        description: 'Deprecated — pass `skipSchemaValidation` in the request body instead.',
        deprecated: true,
      }),
    ),
    ignoreWarnings: t.Optional(
      t.Boolean({
        description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
        deprecated: true,
      }),
    ),
  }),
  postFeatureRevisionRuleAddV2Body: t.Object(
    {
      rule: t.Union([TargetingRuleSchema, ExperimentRuleSchema, SafeRolloutRuleSchema]),
      rampSchedule: t.Optional(
        t.Object(
          {
            name: t.Optional(t.String()),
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
            monitoringConfig: t.Optional(
              t.Object(
                {
                  datasourceId: t.String(),
                  guardrailMetricIds: t.Array(t.String(), { minItems: 1 }),
                  signalMetricIds: t.Optional(t.Array(t.String())),
                  updateScheduleMinutes: t.Optional(t.Union([t.Number({ minimum: 10 }), t.Null()])),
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
          {
            additionalProperties: false,
            description:
              'Multi-step ramp schedule for force/rollout rules. Not supported for experiment-ref or safe-rollout rules. Mutually exclusive with `schedule`.',
          },
        ),
      ),
      schedule: t.Optional(
        t.Object(
          {
            startDate: t.Optional(
              t.Union([t.Date(), t.Null()], {
                description:
                  'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Rule is enabled at this time.',
              }),
            ),
            endDate: t.Optional(
              t.Union([t.Date(), t.Null()], {
                description:
                  'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". Rule is disabled at this time.',
              }),
            ),
          },
          {
            additionalProperties: false,
            description:
              'Simple start/end date window. For force/rollout rules this creates a standalone ramp action; for experiment-ref/safe-rollout rules this sets legacy schedule fields on the rule. Mutually exclusive with `rampSchedule`.',
          },
        ),
      ),
      revisionTitle: t.Optional(
        t.String({
          description:
            'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      revisionComment: t.Optional(
        t.String({
          description:
            'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipSchemaValidation: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipHooks: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      allowUnscopedRules: t.Optional(
        t.Boolean({
          description:
            'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionRuleAddV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  postFeatureRevisionRuleAddV2Response422: t.Object(
    {
      message: t.String(),
      code: t.Literal('unscoped_rule'),
      details: ApiErrorUnscopedRuleDetailsSchema,
    },
    {
      description:
        "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
    },
  ),
  putFeatureRevisionRuleV2Params: t.Object({
    id: t.String(),
    version: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Literal('new')]),
    ruleId: t.String(),
  }),
  putFeatureRevisionRuleV2Query: t.Object({
    skipSchemaValidation: t.Optional(
      t.Boolean({
        description: 'Deprecated — pass `skipSchemaValidation` in the request body instead.',
        deprecated: true,
      }),
    ),
    ignoreWarnings: t.Optional(
      t.Boolean({
        description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
        deprecated: true,
      }),
    ),
  }),
  putFeatureRevisionRuleV2Body: t.Object(
    {
      rule: t.Object(
        {
          description: t.Optional(
            t.String({
              description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
            }),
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
            t.Array(
              t.Object({ id: t.String(), condition: t.String() }, { additionalProperties: false }),
            ),
          ),
          type: t.Optional(
            t.UnionEnum(['force', 'rollout', 'experiment-ref', 'safe-rollout'], {
              default: undefined,
            }),
          ),
          value: t.Optional(t.String()),
          config: t.Optional(
            t.Union([
              t.String({
                description:
                  'Force/rollout rules only. Key of a config to back the value (or null to detach). When set, `value` is a JSON override patch merged on top of the config. Omit to leave the existing config backing unchanged.',
              }),
              t.Null(),
            ]),
          ),
          sparse: t.Optional(t.Boolean()),
          coverage: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
          hashAttribute: t.Optional(t.String()),
          fallbackAttribute: t.Optional(t.String()),
          seed: t.Optional(t.String()),
          hashVersion: t.Optional(t.Union([t.Literal(1), t.Literal(2)])),
          experimentId: t.Optional(t.String()),
          variations: t.Optional(
            t.Array(
              t.Object(
                {
                  variationId: t.String(),
                  value: t.String(),
                  config: t.Optional(
                    t.Union([
                      t.String({
                        description:
                          'Key of a config to back this variation value (or null to detach). When set, `value` is a JSON override patch merged on top of the config.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
          ),
          controlValue: t.Optional(t.String()),
          variationValue: t.Optional(t.String()),
          allEnvironments: t.Optional(
            t.Boolean({ description: 'Omit both scope fields to keep the current scope.' }),
          ),
          environments: t.Optional(
            t.Array(t.String(), {
              description:
                'Environment IDs the rule applies to. Ignored when allEnvironments is true.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
      rampSchedule: t.Optional(
        t.Object(
          {
            name: t.Optional(t.String()),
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
            monitoringConfig: t.Optional(
              t.Object(
                {
                  datasourceId: t.String(),
                  guardrailMetricIds: t.Array(t.String(), { minItems: 1 }),
                  signalMetricIds: t.Optional(t.Array(t.String())),
                  updateScheduleMinutes: t.Optional(t.Union([t.Number({ minimum: 10 }), t.Null()])),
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
          {
            additionalProperties: false,
            description:
              'Multi-step ramp schedule for force/rollout rules. Not supported for experiment-ref or safe-rollout rules. Mutually exclusive with `schedule`.',
          },
        ),
      ),
      schedule: t.Optional(
        t.Object(
          {
            startDate: t.Optional(
              t.Union([t.Date(), t.Null()], {
                description:
                  'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Rule is enabled at this time.',
              }),
            ),
            endDate: t.Optional(
              t.Union([t.Date(), t.Null()], {
                description:
                  'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". Rule is disabled at this time.',
              }),
            ),
          },
          {
            additionalProperties: false,
            description:
              'Simple start/end date window. For force/rollout rules this manages a standalone ramp action; for experiment-ref/safe-rollout rules this updates legacy schedule fields on the rule. Mutually exclusive with `rampSchedule`.',
          },
        ),
      ),
      revisionTitle: t.Optional(
        t.String({
          description:
            'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      revisionComment: t.Optional(
        t.String({
          description:
            'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipSchemaValidation: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipHooks: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      allowUnscopedRules: t.Optional(
        t.Boolean({
          description:
            'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  putFeatureRevisionRuleV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  putFeatureRevisionRuleV2Response422: t.Object(
    {
      message: t.String(),
      code: t.Literal('unscoped_rule'),
      details: ApiErrorUnscopedRuleDetailsSchema,
    },
    {
      description:
        "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
    },
  ),
  deleteFeatureRevisionRuleV2Params: t.Object({
    id: t.String(),
    version: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Literal('new')]),
    ruleId: t.String(),
  }),
  deleteFeatureRevisionRuleV2Body: t.Object(
    {
      revisionTitle: t.Optional(
        t.String({
          description:
            'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      revisionComment: t.Optional(
        t.String({
          description:
            'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  deleteFeatureRevisionRuleV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  postFeatureRevisionRulesReorderV2Params: t.Object({
    id: t.String(),
    version: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Literal('new')]),
  }),
  postFeatureRevisionRulesReorderV2Body: t.Object(
    {
      ruleIds: t.Array(t.String()),
      revisionTitle: t.Optional(
        t.String({
          description:
            'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      revisionComment: t.Optional(
        t.String({
          description:
            'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionRulesReorderV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  putFeatureRevisionRuleRampScheduleV2Params: t.Object({
    id: t.String(),
    version: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Literal('new')]),
    ruleId: t.String(),
  }),
  putFeatureRevisionRuleRampScheduleV2Body: t.Object(
    {
      name: t.Optional(t.String()),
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
      monitoringConfig: t.Optional(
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
      environment: t.Optional(t.String({ deprecated: true })),
      startState: t.Optional(
        t.Object(
          {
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
          {
            additionalProperties: false,
            description:
              "The rule state to roll back to (the rollback/jump-to-start anchor). Merged onto the rule's current state, so `{ \"coverage\": 0 }` keeps existing targeting but rolls back to 0%. Steps accumulate on it, and it is the only place a plan sets `hashAttribute` (plus optional `seed` and `hashVersion`), which a partial-coverage step on a force rule requires unless the rule has one. On create, omitting it infers the anchor from the rule's current coverage (and returns a warning if that isn't 0%); on update of a live schedule, omitting it leaves the existing anchor unchanged.",
          },
        ),
      ),
      revisionTitle: t.Optional(
        t.String({
          description:
            'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      revisionComment: t.Optional(
        t.String({
          description:
            'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  putFeatureRevisionRuleRampScheduleV2Response200: t.Object(
    {
      revision: FeatureRevisionV2Schema,
      warnings: t.Optional(
        t.Array(t.String(), {
          description: 'Non-fatal advisories about how the request was interpreted.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  deleteFeatureRevisionRuleRampScheduleV2Params: t.Object({
    id: t.String(),
    version: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Literal('new')]),
    ruleId: t.String(),
  }),
  deleteFeatureRevisionRuleRampScheduleV2Body: t.Object(
    {
      revisionTitle: t.Optional(
        t.String({
          description:
            'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      revisionComment: t.Optional(
        t.String({
          description:
            'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  deleteFeatureRevisionRuleRampScheduleV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  postFeatureRevisionRequestReviewV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  postFeatureRevisionRequestReviewV2Body: t.Object(
    {
      comment: t.Optional(
        t.String({
          description:
            "Markdown. What changed and why, for reviewers. Replaces the draft's comment; leaving it out clears it.",
        }),
      ),
      autoPublishOnApproval: t.Optional(t.Boolean()),
      scheduledPublishAt: t.Optional(t.Union([t.Date(), t.Null()])),
      scheduledPublishLockEdits: t.Optional(t.Boolean()),
      scheduledPublishLockOthers: t.Optional(t.Boolean()),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionRequestReviewV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  postFeatureRevisionSchedulePublishV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  postFeatureRevisionSchedulePublishV2Body: t.Object(
    {
      scheduledPublishAt: t.Union([t.Date(), t.Null()], {
        description:
          'When to publish, as an RFC3339 timestamp (e.g. `2026-01-31T09:00:00Z` or `2026-01-31T02:00:00-07:00`), or `null` to cancel a pending schedule.',
      }),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipSchemaValidation: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipHooks: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      lockEdits: t.Optional(t.Boolean()),
      lockOthers: t.Optional(t.Boolean()),
      bypassApproval: t.Optional(t.Boolean()),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionSchedulePublishV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  postFeatureRevisionSubmitReviewV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  postFeatureRevisionSubmitReviewV2Body: t.Object(
    {
      comment: t.Optional(
        t.String({ description: 'Markdown. Why you approved, requested changes or commented.' }),
      ),
      action: t.Optional(
        t.UnionEnum(['approve', 'request-changes', 'comment'], {
          description:
            "`approve`, `request-changes` or `comment`. Defaults to `comment`, which doesn't change whether the draft is approved.",
          default: undefined,
        }),
      ),
      skipAutoPublish: t.Optional(t.Boolean()),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionSubmitReviewV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema, autoPublished: t.Optional(t.Boolean()) },
    { additionalProperties: false },
  ),
  postFeatureRevisionRecallReviewV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  postFeatureRevisionRecallReviewV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  postFeatureRevisionUndoReviewV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  postFeatureRevisionUndoReviewV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  getFeatureRevisionLogV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  getFeatureRevisionLogV2Response200: t.Object(
    { log: t.Array(LogSchema) },
    { additionalProperties: false },
  ),
  putFeatureRevisionLogCommentV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
    logId: t.String(),
  }),
  putFeatureRevisionLogCommentV2Body: t.Object(
    { comment: t.String({ description: 'New comment text. Replaces existing comment text.' }) },
    { additionalProperties: false },
  ),
  putFeatureRevisionLogCommentV2Response200: t.Object(
    { status: t.Literal(200) },
    { additionalProperties: false },
  ),
  deleteFeatureRevisionLogEntryV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
    logId: t.String(),
  }),
  deleteFeatureRevisionLogEntryV2Response200: t.Object(
    { status: t.Literal(200) },
    { additionalProperties: false },
  ),
  getFeatureRevisionMergeStatusV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  getFeatureRevisionMergeStatusV2Response200: t.Object(
    {
      success: t.Boolean(),
      liveVersion: t.Number({
        description:
          'The current live version the merge was computed against. Echo this back as `expectedLiveVersion` when rebasing.',
      }),
      draftDateUpdated: t.Date({
        description:
          "The draft's last-modified timestamp at merge time. Echo this back as `expectedDraftDateUpdated` when rebasing to guard against concurrent draft edits.",
      }),
      conflicts: t.Array(ConflictsSchema),
      result: t.Optional(
        t.Object(
          {
            defaultValue: t.Optional(t.String()),
            rules: t.Optional(t.Array(t.Unknown())),
            environmentsEnabled: t.Optional(t.Record(t.String(), t.Boolean())),
            prerequisites: t.Optional(
              t.Array(
                t.Object(
                  { id: t.String(), condition: t.String() },
                  { additionalProperties: false },
                ),
              ),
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
        ),
      ),
      rebaseRequired: t.Boolean({
        description:
          'Whether the draft must be rebased before it can be published. This is true when the merge has conflicts, or when the organization requires rebasing and the draft or its approval is out of date. If there are no conflicts, a caller with Bypass draft approvals access can send `ignoreWarnings: true` to force-publish instead.',
      }),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionRebasePreviewV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  postFeatureRevisionRebasePreviewV2Body: t.Object(
    {
      conflictResolutions: t.Optional(
        t.Record(t.String(), t.UnionEnum(['overwrite', 'discard'], { default: undefined }), {
          description:
            "Map of conflict key → resolution. Keys come from the returned conflicts: `defaultValue`, `prerequisites`, `archived`, `holdout`, `environmentsEnabled.<env>`, `metadata.<field>`, `rules.<ruleId>`, and `rules.order`. `overwrite` keeps the draft's version of that item; `discard` keeps live's. The blanket `rules` key applies one strategy to all rule-level conflicts.",
        }),
      ),
      expectedLiveVersion: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Optimistic-concurrency guard: the live version the resolutions were authored against (as returned by merge-status or rebase preview). If live has since moved, the request fails with `409` instead of applying resolutions to different conflicts.',
        }),
      ),
      expectedDraftDateUpdated: t.Optional(
        t.String({
          description:
            "Optimistic-concurrency guard for the draft side: the draft's `draftDateUpdated` timestamp as returned by merge-status or rebase preview. If the draft has been modified since (e.g. by a co-author), the request fails with `409` instead of applying resolutions against changed draft content.",
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionRebasePreviewV2Response200: t.Object(
    {
      success: t.Boolean(),
      liveVersion: t.Number({
        description:
          'The current live version the merge was computed against. Echo this back as `expectedLiveVersion` when rebasing.',
      }),
      draftDateUpdated: t.Date({
        description:
          "The draft's last-modified timestamp at merge time. Echo this back as `expectedDraftDateUpdated` when rebasing to guard against concurrent draft edits.",
      }),
      conflicts: t.Array(ConflictsSchema),
      result: t.Optional(
        t.Object(
          {
            defaultValue: t.Optional(t.String()),
            rules: t.Optional(t.Array(t.Unknown())),
            environmentsEnabled: t.Optional(t.Record(t.String(), t.Boolean())),
            prerequisites: t.Optional(
              t.Array(
                t.Object(
                  { id: t.String(), condition: t.String() },
                  { additionalProperties: false },
                ),
              ),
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
        ),
      ),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionRebaseV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  postFeatureRevisionRebaseV2Body: t.Object(
    {
      conflictResolutions: t.Optional(
        t.Record(t.String(), t.UnionEnum(['overwrite', 'discard'], { default: undefined }), {
          description:
            "Map of conflict key → resolution. Keys come from the returned conflicts: `defaultValue`, `prerequisites`, `archived`, `holdout`, `environmentsEnabled.<env>`, `metadata.<field>`, `rules.<ruleId>`, and `rules.order`. `overwrite` keeps the draft's version of that item; `discard` keeps live's. The blanket `rules` key applies one strategy to all rule-level conflicts.",
        }),
      ),
      expectedLiveVersion: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Optimistic-concurrency guard: the live version the resolutions were authored against (as returned by merge-status or rebase preview). If live has since moved, the request fails with `409` instead of applying resolutions to different conflicts.',
        }),
      ),
      expectedDraftDateUpdated: t.Optional(
        t.String({
          description:
            "Optimistic-concurrency guard for the draft side: the draft's `draftDateUpdated` timestamp as returned by merge-status or rebase preview. If the draft has been modified since (e.g. by a co-author), the request fails with `409` instead of applying resolutions against changed draft content.",
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionRebaseV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  postFeatureRevisionPublishV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  postFeatureRevisionPublishV2Query: t.Object({
    skipSchemaValidation: t.Optional(
      t.Boolean({
        description: 'Deprecated — pass `skipSchemaValidation` in the request body instead.',
        deprecated: true,
      }),
    ),
    ignoreWarnings: t.Optional(
      t.Boolean({
        description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
        deprecated: true,
      }),
    ),
  }),
  postFeatureRevisionPublishV2Body: t.Object(
    {
      comment: t.Optional(
        t.String({
          description:
            "Note recorded in the audit log for this publish. Also becomes the draft's comment if the draft has none; otherwise the existing draft comment is kept.",
        }),
      ),
      bypassApproval: t.Optional(
        t.Boolean({
          description:
            'Deprecated and ignored. Approval is bypassed automatically when the caller has Bypass draft approvals access for this resource or when the organization enables the REST API approval bypass. Otherwise, the revision must be approved before it can be published.',
        }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipSchemaValidation: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipHooks: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionPublishV2Response200: t.Object(
    {
      revision: FeatureRevisionV2Schema,
      bypassedGates: t.Optional(
        t.Array(BypassedGatesSchema, {
          description:
            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionDiscardV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  postFeatureRevisionDiscardV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  postFeatureRevisionReopenV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  postFeatureRevisionReopenV2Response200: t.Object(
    { revision: FeatureRevisionV2Schema },
    { additionalProperties: false },
  ),
  postFeatureRevisionRevertV2Params: t.Object({
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  postFeatureRevisionRevertV2Body: t.Object(
    {
      strategy: t.Optional(t.UnionEnum(['draft', 'publish'], { default: undefined })),
      comment: t.Optional(
        t.String({ description: 'Markdown. What changed and why, for reviewers.' }),
      ),
      title: t.Optional(
        t.String({ description: 'Short draft title (e.g. `Enable for beta testers`).' }),
      ),
      ignoreWarnings: t.Optional(
        t.Boolean({
          description:
            'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipSchemaValidation: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
      skipHooks: t.Optional(
        t.Boolean({
          description:
            'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postFeatureRevisionRevertV2Response200: t.Object(
    {
      revision: FeatureRevisionV2Schema,
      bypassedGates: t.Optional(
        t.Array(BypassedGatesSchema, {
          description:
            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createDashboardV2Body: t.Object(
    {
      title: t.String({ description: 'The display name of the Dashboard' }),
      editLevel: t.UnionEnum(['published', 'private'], {
        description:
          'Dashboards that are "published" are editable by organization members with appropriate permissions',
        default: undefined,
      }),
      shareLevel: t.UnionEnum(['published', 'private'], {
        description:
          'General Dashboards only. Dashboards that are "published" are viewable by organization members with appropriate permissions',
        default: undefined,
      }),
      enableAutoUpdates: t.Boolean({
        description: 'If enabled for a General Dashboard, also requires an updateSchedule',
      }),
      updateSchedule: t.Optional(
        t.Union(
          [
            t.Object(
              { type: t.Literal('stale'), hours: t.Number() },
              { additionalProperties: false },
            ),
            t.Object(
              { type: t.Literal('cron'), cron: t.String() },
              { additionalProperties: false },
            ),
          ],
          {
            description:
              'General Dashboards only. Experiment Dashboards update based on the parent experiment instead',
          },
        ),
      ),
      experimentId: t.Optional(
        t.String({
          description:
            'The parent experiment for an Experiment Dashboard, or undefined for a general dashboard',
        }),
      ),
      projects: t.Optional(
        t.Array(t.String(), {
          description:
            "General Dashboards only, Experiment Dashboards use the experiment's projects",
        }),
      ),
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
          {
            additionalProperties: false,
            description:
              'Dashboard-wide compare-to-previous-period. Takes precedence over any per-block comparison.',
          },
        ),
      ),
      blocks: t.Array(
        t.Union([
          t.Object(
            {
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
              differenceType: t.UnionEnum(['absolute', 'relative', 'scaled'], {
                default: undefined,
              }),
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
              differenceType: t.UnionEnum(['absolute', 'relative', 'scaled'], {
                default: undefined,
              }),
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
                  t.Object(
                    { id: t.String(), visible: t.Boolean() },
                    { additionalProperties: false },
                  ),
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
                t.UnionEnum(['auto', 'hour', 'day', 'week', 'month', 'year'], {
                  default: undefined,
                }),
              ),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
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
              differenceType: t.UnionEnum(['absolute', 'relative', 'scaled'], {
                default: undefined,
              }),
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
              differenceType: t.UnionEnum(['absolute', 'relative', 'scaled'], {
                default: undefined,
              }),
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
              explorerAnalysisId: t.Optional(
                t.String({
                  description:
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                }),
              ),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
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
              explorerAnalysisId: t.Optional(
                t.String({
                  description:
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                }),
              ),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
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
              explorerAnalysisId: t.Optional(
                t.String({
                  description:
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                }),
              ),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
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
              explorerAnalysisId: t.Optional(
                t.String({
                  description:
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                }),
              ),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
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
              explorerAnalysisId: t.Optional(
                t.String({
                  description:
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                }),
              ),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
      owner: t.Optional(
        t.String({
          minLength: 1,
          description:
            "The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization. Optional when authenticating with a Personal Access Token (PAT): when omitted, the owner defaults to the PAT's user. Required when authenticating with an organization secret API key (which has no associated user): omitting it fails with a 400. A private dashboard created with an organization secret API key can only be retrieved or updated using its owner's Personal Access Token (PAT).",
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createDashboardV2Response200: t.Object(
    { dashboard: DashboardSchema },
    { additionalProperties: false },
  ),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
