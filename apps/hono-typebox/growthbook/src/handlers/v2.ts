import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TargetingRuleSchema,
  ExperimentRuleSchema,
  SafeRolloutRuleSchema,
  ExplorationPopulationSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/features',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        offset: Type.Optional(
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
        projectId: Type.Optional(Type.String({ description: 'Filter by project id' })),
        clientKey: Type.Optional(
          Type.String({ description: "Filter by a SDK connection's client key" }),
        ),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        skipPagination: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features',
    tbValidator(
      'query',
      Type.Object({
        skipSchemaValidation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ignoreWarnings: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          id: Type.String({
            pattern: '^[a-zA-Z0-9_.:\\|\\-]+$',
            minLength: 1,
            description:
              "Unique, permanent key, shown as the Feature Flag's name in the UI and used in code. Keep it short. If `featureRegexValidator` in `GET /api/v1/settings` is set, follow it (`featureKeyExample` shows the format); otherwise use kebab-case (e.g. `checkout-express-pay`). Put context in `description`.",
          }),
          archived: Type.Optional(Type.Boolean()),
          description: Type.Optional(
            Type.String({
              maxLength: 10000,
              description:
                'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
            }),
          ),
          owner: Type.Optional(
            Type.String({
              description:
                "The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization. When omitted, it defaults to the requesting member: a personal access token's owner, or the member an organization API key assumes. An organization API key acting as itself must send it, or the request fails with a 400.",
            }),
          ),
          project: Type.Optional(Type.String({ description: 'An associated project ID' })),
          targetingAllProjects: Type.Optional(
            Type.Boolean({
              description:
                'Make this feature discoverable in — and served to — every project, beyond its primary `project`. Requires the `targetFeatures` permission (FlagsTarget policy) unscoped to any project. Governance stays with `project`.',
            }),
          ),
          targetingProjects: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Secondary project IDs this feature is targeted in and served to, beyond its primary `project`. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project. Governance stays with `project`.',
            }),
          ),
          valueType: Type.Union(
            [
              Type.Literal('boolean'),
              Type.Literal('string'),
              Type.Literal('number'),
              Type.Literal('json'),
            ],
            { description: 'The data type of the feature payload. Boolean by default.' },
          ),
          defaultValue: Type.String({
            description:
              'Default value when feature is enabled. Type must match `valueType`. In Config mode (`baseConfig` set) the default must be exactly a config with no overrides: send `"{}"` to use `baseConfig`, or set `defaultValueConfig` to point at a descendant.',
          }),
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
          tags: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Tags for filtering and grouping. Use these instead of encoding groups in names.',
            }),
          ),
          rules: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object(
                  {
                    description: Type.Optional(
                      Type.String({
                        maxLength: 10000,
                        description:
                          'Short note on why the rule exists (e.g. `Beta testers only`).',
                      }),
                    ),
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
                        {
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          deprecated: true,
                        },
                      ),
                    ),
                    pendingRamp: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    rampScheduleId: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    scheduleType: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    prerequisites: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            id: Type.String({ description: 'Feature ID' }),
                            condition: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    scheduleRules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            timestamp: Type.Union(
                              [Type.String({ format: 'date-time' }), Type.Null()],
                              { description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' },
                            ),
                            enabled: Type.Boolean(),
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
                    id: Type.Optional(Type.String()),
                    enabled: Type.Optional(Type.Boolean()),
                    type: Type.Literal('force'),
                    value: Type.String(),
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
                    allEnvironments: Type.Optional(
                      Type.Boolean({
                        description: 'When true the rule applies to all environments (default).',
                      }),
                    ),
                    environments: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      }),
                    ),
                    allProjects: Type.Optional(
                      Type.Boolean({
                        description:
                          'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      }),
                    ),
                    projects: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    description: Type.Optional(
                      Type.String({
                        maxLength: 10000,
                        description:
                          'Short note on why the rule exists (e.g. `Beta testers only`).',
                      }),
                    ),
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
                        {
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          deprecated: true,
                        },
                      ),
                    ),
                    pendingRamp: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    rampScheduleId: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    scheduleType: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    prerequisites: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            id: Type.String({ description: 'Feature ID' }),
                            condition: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    scheduleRules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            timestamp: Type.Union(
                              [Type.String({ format: 'date-time' }), Type.Null()],
                              { description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' },
                            ),
                            enabled: Type.Boolean(),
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
                    id: Type.Optional(Type.String()),
                    enabled: Type.Optional(Type.Boolean()),
                    type: Type.Literal('rollout'),
                    value: Type.String(),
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
                    coverage: Type.Number(),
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
                    hashVersion: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(2)])),
                    allEnvironments: Type.Optional(
                      Type.Boolean({
                        description: 'When true the rule applies to all environments (default).',
                      }),
                    ),
                    environments: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      }),
                    ),
                    allProjects: Type.Optional(
                      Type.Boolean({
                        description:
                          'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      }),
                    ),
                    projects: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    description: Type.Optional(
                      Type.String({
                        maxLength: 10000,
                        description:
                          'Short note on why the rule exists (e.g. `Beta testers only`).',
                      }),
                    ),
                    id: Type.Optional(Type.String()),
                    enabled: Type.Optional(Type.Boolean()),
                    type: Type.Literal('experiment-ref'),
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
                        {
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          deprecated: true,
                        },
                      ),
                    ),
                    pendingRamp: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    rampScheduleId: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    scheduleType: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    prerequisites: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            id: Type.String({ description: 'Feature ID' }),
                            condition: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    scheduleRules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            timestamp: Type.Union(
                              [Type.String({ format: 'date-time' }), Type.Null()],
                              { description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' },
                            ),
                            enabled: Type.Boolean(),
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
                    variations: Type.Array(
                      Type.Object(
                        {
                          value: Type.String(),
                          variationId: Type.String(),
                          config: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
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
                          "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                      }),
                    ),
                    allEnvironments: Type.Optional(
                      Type.Boolean({
                        description: 'When true the rule applies to all environments (default).',
                      }),
                    ),
                    environments: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      }),
                    ),
                    allProjects: Type.Optional(
                      Type.Boolean({
                        description:
                          'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      }),
                    ),
                    projects: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    description: Type.Optional(
                      Type.String({
                        maxLength: 10000,
                        description:
                          'Short note on why the rule exists (e.g. `Beta testers only`).',
                      }),
                    ),
                    id: Type.Optional(Type.String()),
                    enabled: Type.Optional(Type.Boolean()),
                    type: Type.Literal('safe-rollout'),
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
                        {
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          deprecated: true,
                        },
                      ),
                    ),
                    pendingRamp: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    rampScheduleId: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    scheduleType: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    prerequisites: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            id: Type.String({ description: 'Feature ID' }),
                            condition: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    scheduleRules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            timestamp: Type.Union(
                              [Type.String({ format: 'date-time' }), Type.Null()],
                              { description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' },
                            ),
                            enabled: Type.Boolean(),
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
                    controlValue: Type.String(),
                    variationValue: Type.String(),
                    hashAttribute: Type.String(),
                    trackingKey: Type.Optional(Type.String()),
                    seed: Type.Optional(Type.String()),
                    safeRolloutId: Type.String({
                      description:
                        'ID of an existing SafeRollout on this feature. Bulk POST/PUT cannot create new safe-rollouts; use POST /v2/features/:id/revisions/:version/rules to create one.',
                    }),
                    status: Type.Optional(
                      Type.Union([
                        Type.Literal('running'),
                        Type.Literal('released'),
                        Type.Literal('rolled-back'),
                        Type.Literal('stopped'),
                      ]),
                    ),
                    allEnvironments: Type.Optional(
                      Type.Boolean({
                        description: 'When true the rule applies to all environments (default).',
                      }),
                    ),
                    environments: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      }),
                    ),
                    allProjects: Type.Optional(
                      Type.Boolean({
                        description:
                          'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      }),
                    ),
                    projects: Type.Optional(
                      Type.Array(Type.String(), {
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
          environments: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object(
                {
                  enabled: Type.Optional(
                    Type.Boolean({
                      description: 'Whether the Feature Flag is enabled in this environment.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              {
                propertyNames: Type.String(),
                description:
                  'Per-environment enabled state, keyed by environment ID. An environment you leave out uses its "Default state for new features" setting, which may be enabled. To create the Feature Flag disabled, list every environment with `enabled: false`. Rules go on the top-level `rules` field.',
              },
            ),
          ),
          prerequisites: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Feature IDs. Each feature must evaluate to `true`',
            }),
          ),
          jsonSchema: Type.Optional(
            Type.String({
              description:
                'Use JSON schema to validate the payload of a JSON-type feature value (enterprise only).',
            }),
          ),
          customFields: Type.Optional(
            Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
          ),
          comment: Type.Optional(
            Type.String({
              description:
                "Comment to record on the feature's initial revision. Defaults to an empty comment.",
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipSchemaValidation: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipHooks: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          allowUnscopedRules: Type.Optional(
            Type.Boolean({
              description:
                'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/features/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The id of the requested resource' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        withRevisions: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The id of the requested resource' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        skipSchemaValidation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ignoreWarnings: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          description: Type.Optional(
            Type.String({
              maxLength: 10000,
              description:
                'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
            }),
          ),
          archived: Type.Optional(Type.Boolean()),
          project: Type.Optional(Type.String({ description: 'An associated project ID' })),
          targetingAllProjects: Type.Optional(
            Type.Boolean({
              description:
                'Make this feature discoverable in — and served to — every project, beyond its primary `project`. Requires the `targetFeatures` permission (FlagsTarget policy) unscoped to any project. Governance stays with `project`.',
            }),
          ),
          targetingProjects: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Secondary project IDs this feature is targeted in and served to, beyond its primary `project`. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project. Governance stays with `project`.',
            }),
          ),
          owner: Type.Optional(
            Type.String({
              description:
                'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
            }),
          ),
          defaultValue: Type.Optional(Type.String()),
          baseConfig: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The config backing this flag, fixed at creation. Cannot be changed by an update — resend the current value or omit it; a different value is rejected.',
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
          tags: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Tags for filtering and grouping. Use these instead of encoding groups in names. Replaces the existing tags completely.',
            }),
          ),
          rules: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object(
                  {
                    description: Type.Optional(
                      Type.String({
                        maxLength: 10000,
                        description:
                          'Short note on why the rule exists (e.g. `Beta testers only`).',
                      }),
                    ),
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
                        {
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          deprecated: true,
                        },
                      ),
                    ),
                    pendingRamp: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    rampScheduleId: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    scheduleType: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    prerequisites: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            id: Type.String({ description: 'Feature ID' }),
                            condition: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    scheduleRules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            timestamp: Type.Union(
                              [Type.String({ format: 'date-time' }), Type.Null()],
                              { description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' },
                            ),
                            enabled: Type.Boolean(),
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
                    id: Type.Optional(Type.String()),
                    enabled: Type.Optional(Type.Boolean()),
                    type: Type.Literal('force'),
                    value: Type.String(),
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
                    allEnvironments: Type.Optional(
                      Type.Boolean({
                        description: 'When true the rule applies to all environments (default).',
                      }),
                    ),
                    environments: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      }),
                    ),
                    allProjects: Type.Optional(
                      Type.Boolean({
                        description:
                          'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      }),
                    ),
                    projects: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    description: Type.Optional(
                      Type.String({
                        maxLength: 10000,
                        description:
                          'Short note on why the rule exists (e.g. `Beta testers only`).',
                      }),
                    ),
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
                        {
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          deprecated: true,
                        },
                      ),
                    ),
                    pendingRamp: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    rampScheduleId: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    scheduleType: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    prerequisites: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            id: Type.String({ description: 'Feature ID' }),
                            condition: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    scheduleRules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            timestamp: Type.Union(
                              [Type.String({ format: 'date-time' }), Type.Null()],
                              { description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' },
                            ),
                            enabled: Type.Boolean(),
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
                    id: Type.Optional(Type.String()),
                    enabled: Type.Optional(Type.Boolean()),
                    type: Type.Literal('rollout'),
                    value: Type.String(),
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
                    coverage: Type.Number(),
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
                    hashVersion: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(2)])),
                    allEnvironments: Type.Optional(
                      Type.Boolean({
                        description: 'When true the rule applies to all environments (default).',
                      }),
                    ),
                    environments: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      }),
                    ),
                    allProjects: Type.Optional(
                      Type.Boolean({
                        description:
                          'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      }),
                    ),
                    projects: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    description: Type.Optional(
                      Type.String({
                        maxLength: 10000,
                        description:
                          'Short note on why the rule exists (e.g. `Beta testers only`).',
                      }),
                    ),
                    id: Type.Optional(Type.String()),
                    enabled: Type.Optional(Type.Boolean()),
                    type: Type.Literal('experiment-ref'),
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
                        {
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          deprecated: true,
                        },
                      ),
                    ),
                    pendingRamp: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    rampScheduleId: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    scheduleType: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    prerequisites: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            id: Type.String({ description: 'Feature ID' }),
                            condition: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    scheduleRules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            timestamp: Type.Union(
                              [Type.String({ format: 'date-time' }), Type.Null()],
                              { description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' },
                            ),
                            enabled: Type.Boolean(),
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
                    variations: Type.Array(
                      Type.Object(
                        {
                          value: Type.String(),
                          variationId: Type.String(),
                          config: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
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
                          "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                      }),
                    ),
                    allEnvironments: Type.Optional(
                      Type.Boolean({
                        description: 'When true the rule applies to all environments (default).',
                      }),
                    ),
                    environments: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      }),
                    ),
                    allProjects: Type.Optional(
                      Type.Boolean({
                        description:
                          'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      }),
                    ),
                    projects: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    description: Type.Optional(
                      Type.String({
                        maxLength: 10000,
                        description:
                          'Short note on why the rule exists (e.g. `Beta testers only`).',
                      }),
                    ),
                    id: Type.Optional(Type.String()),
                    enabled: Type.Optional(Type.Boolean()),
                    type: Type.Literal('safe-rollout'),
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
                        {
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          deprecated: true,
                        },
                      ),
                    ),
                    pendingRamp: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    rampScheduleId: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    scheduleType: Type.Optional(
                      Type.Any({
                        description:
                          'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      }),
                    ),
                    prerequisites: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            id: Type.String({ description: 'Feature ID' }),
                            condition: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    scheduleRules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            timestamp: Type.Union(
                              [Type.String({ format: 'date-time' }), Type.Null()],
                              { description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' },
                            ),
                            enabled: Type.Boolean(),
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
                    controlValue: Type.String(),
                    variationValue: Type.String(),
                    hashAttribute: Type.String(),
                    trackingKey: Type.Optional(Type.String()),
                    seed: Type.Optional(Type.String()),
                    safeRolloutId: Type.String({
                      description:
                        'ID of an existing SafeRollout on this feature. Bulk POST/PUT cannot create new safe-rollouts; use POST /v2/features/:id/revisions/:version/rules to create one.',
                    }),
                    status: Type.Optional(
                      Type.Union([
                        Type.Literal('running'),
                        Type.Literal('released'),
                        Type.Literal('rolled-back'),
                        Type.Literal('stopped'),
                      ]),
                    ),
                    allEnvironments: Type.Optional(
                      Type.Boolean({
                        description: 'When true the rule applies to all environments (default).',
                      }),
                    ),
                    environments: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      }),
                    ),
                    allProjects: Type.Optional(
                      Type.Boolean({
                        description:
                          'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      }),
                    ),
                    projects: Type.Optional(
                      Type.Array(Type.String(), {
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
          environments: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object(
                {
                  enabled: Type.Optional(
                    Type.Boolean({
                      description: 'Whether the Feature Flag is enabled in this environment.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              {
                propertyNames: Type.String(),
                description:
                  'Per-environment enabled state. V2 rules are specified on the top-level `rules` field.',
              },
            ),
          ),
          prerequisites: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Feature IDs. Each feature must evaluate to `true`',
            }),
          ),
          jsonSchema: Type.Optional(
            Type.String({
              description:
                'Use JSON schema to validate the payload of a JSON-type feature value (enterprise only).',
            }),
          ),
          customFields: Type.Optional(
            Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
          ),
          holdout: Type.Optional(
            Type.Union(
              [
                Type.Object(
                  {
                    id: Type.String({ description: 'Holdout ID' }),
                    value: Type.String({
                      description:
                        'The feature value assigned to users in the holdout treatment group',
                    }),
                  },
                  { additionalProperties: false },
                ),
                Type.Null(),
              ],
              {
                description:
                  'Holdout to assign this feature to. Pass `null` to remove the feature from its current holdout. Omit the field entirely to leave the holdout unchanged.\n',
              },
            ),
          ),
          comment: Type.Optional(
            Type.String({
              description:
                'Comment to record on the revision this update publishes, when it publishes one. Defaults to "Created via REST API".',
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipSchemaValidation: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipHooks: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          allowUnscopedRules: Type.Optional(
            Type.Boolean({
              description:
                'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/features/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The id of the requested resource' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/toggle',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The id of the requested resource' }) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          reason: Type.Optional(Type.String()),
          comment: Type.Optional(
            Type.String({
              description:
                'Comment to record on the revision this toggle publishes, when it changes any environment. Defaults to "Created via REST API". (`reason` is recorded in the audit log only.)',
            }),
          ),
          environments: Type.Record(
            Type.String(),
            Type.Union([
              Type.Literal(true),
              Type.Literal(false),
              Type.Literal('true'),
              Type.Literal('false'),
              Type.Literal('1'),
              Type.Literal('0'),
              Type.Literal(1),
              Type.Literal(0),
              Type.Literal(''),
            ]),
            { propertyNames: Type.String() },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revert',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The id of the requested resource' }) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          revision: Type.Number(),
          comment: Type.Optional(Type.String()),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipSchemaValidation: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipHooks: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/feature-keys',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(Type.String({ description: 'Filter by project id' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stale-features',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.String({
          description:
            'Comma-separated list of feature IDs (URL-encoded if needed). Example: `my_feature,another_feature`\n',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/feature-revisions',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        offset: Type.Optional(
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
        skipPagination: Type.Optional(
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
        featureId: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String())], {
            description:
              'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
          }),
        ),
        author: Type.Optional(Type.String()),
        mine: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/features/:id/revisions',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The id of the requested resource' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        offset: Type.Optional(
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
        skipPagination: Type.Optional(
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
        status: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String())], {
            description:
              'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
          }),
        ),
        author: Type.Optional(Type.String()),
        mine: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        overrideDraftLimit: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({ description: 'Markdown. What changed and why, for reviewers.' }),
          ),
          title: Type.Optional(
            Type.String({ description: 'Short draft title (e.g. `Enable for beta testers`).' }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/features/:id/revisions/latest',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        mine: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        status: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String())], {
            description:
              'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
          }),
        ),
        author: Type.Optional(
          Type.String({ description: 'Filter to drafts created by this user (userId).' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/features/:id/revisions/:version',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/features/:id/revisions/:version/diff',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], {
            description:
              '`minimal` (default) returns only what changed, with id-keyed arrays bucketed into added/removed/modified items. `full` returns the complete before/after content of the revision.',
          }),
        ),
        base: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/metadata',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Literal('new'),
        ]),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({ description: 'Markdown. What changed and why, for reviewers.' }),
          ),
          title: Type.Optional(
            Type.String({ description: 'Short draft title (e.g. `Enable for beta testers`).' }),
          ),
          description: Type.Optional(
            Type.String({
              description:
                'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
            }),
          ),
          owner: Type.Optional(
            Type.String({
              description:
                'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
            }),
          ),
          project: Type.Optional(Type.String()),
          targetingAllProjects: Type.Optional(
            Type.Boolean({
              description:
                'Stage delivering this feature to every project. Requires the `targetFeatures` permission unscoped to any project.',
            }),
          ),
          targetingProjects: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Stage the secondary project IDs this feature is delivered to. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project.',
            }),
          ),
          tags: Type.Optional(Type.Array(Type.String())),
          neverStale: Type.Optional(Type.Boolean()),
          customFields: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
          jsonSchema: Type.Optional(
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
              },
              {
                additionalProperties: false,
                description:
                  "Validation schema to stage on the draft. The server sets `date`, so don't send it.",
              },
            ),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/default-value',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Literal('new'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        skipSchemaValidation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ignoreWarnings: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          defaultValue: Type.String({
            description:
              'New default value. In Config mode (feature has `baseConfig`), the default must be exactly a config with no overrides: send `"{}"` to use `baseConfig`, or set `defaultValueConfig` to point at a descendant.',
          }),
          defaultValueConfig: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Key of a config within the feature's `baseConfig` family that the default value resolves to (the base itself or a descendant). The default is exactly that config with no overrides; pass `null` to use `baseConfig`. Do not embed `@config:` in `defaultValue` — use this field.",
              }),
              Type.Null(),
            ]),
          ),
          revisionTitle: Type.Optional(
            Type.String({
              description:
                'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          revisionComment: Type.Optional(
            Type.String({
              description:
                'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipSchemaValidation: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipHooks: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/prerequisites',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Literal('new'),
        ]),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          prerequisites: Type.Array(
            Type.Object(
              { id: Type.String({ description: 'ID of a boolean feature flag' }) },
              { additionalProperties: false },
            ),
            {
              description:
                'List of prerequisite boolean flags. When any prerequisite flag is off for a user, this flag returns its defaultValue for that user.',
            },
          ),
          revisionTitle: Type.Optional(
            Type.String({
              description:
                'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          revisionComment: Type.Optional(
            Type.String({
              description:
                'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/holdout',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Literal('new'),
        ]),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          holdout: Type.Union([
            Type.Object(
              { id: Type.String(), value: Type.String() },
              { additionalProperties: false },
            ),
            Type.Null(),
          ]),
          revisionTitle: Type.Optional(
            Type.String({
              description:
                'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          revisionComment: Type.Optional(
            Type.String({
              description:
                'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/archive',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Literal('new'),
        ]),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          archived: Type.Boolean(),
          revisionTitle: Type.Optional(
            Type.String({
              description:
                'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          revisionComment: Type.Optional(
            Type.String({
              description:
                'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/toggle',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Literal('new'),
        ]),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          environment: Type.String(),
          enabled: Type.Boolean(),
          revisionTitle: Type.Optional(
            Type.String({
              description:
                'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          revisionComment: Type.Optional(
            Type.String({
              description:
                'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/rules',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Literal('new'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        skipSchemaValidation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ignoreWarnings: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          rule: Type.Union([TargetingRuleSchema, ExperimentRuleSchema, SafeRolloutRuleSchema]),
          rampSchedule: Type.Optional(
            Type.Object(
              {
                name: Type.Optional(Type.String()),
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
                                    enabled: Type.Optional(
                                      Type.Union([Type.Boolean(), Type.Null()]),
                                    ),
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
              {
                additionalProperties: false,
                description:
                  'Multi-step ramp schedule for force/rollout rules. Not supported for experiment-ref or safe-rollout rules. Mutually exclusive with `schedule`.',
              },
            ),
          ),
          schedule: Type.Optional(
            Type.Object(
              {
                startDate: Type.Optional(
                  Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
                    description:
                      'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Rule is enabled at this time.',
                  }),
                ),
                endDate: Type.Optional(
                  Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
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
          revisionTitle: Type.Optional(
            Type.String({
              description:
                'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          revisionComment: Type.Optional(
            Type.String({
              description:
                'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipSchemaValidation: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipHooks: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          allowUnscopedRules: Type.Optional(
            Type.Boolean({
              description:
                'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/rules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Literal('new'),
        ]),
        ruleId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        skipSchemaValidation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ignoreWarnings: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          rule: Type.Object(
            {
              description: Type.Optional(
                Type.String({
                  description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                }),
              ),
              enabled: Type.Optional(Type.Boolean()),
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
              type: Type.Optional(
                Type.Union([
                  Type.Literal('force'),
                  Type.Literal('rollout'),
                  Type.Literal('experiment-ref'),
                  Type.Literal('safe-rollout'),
                ]),
              ),
              value: Type.Optional(Type.String()),
              config: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'Force/rollout rules only. Key of a config to back the value (or null to detach). When set, `value` is a JSON override patch merged on top of the config. Omit to leave the existing config backing unchanged.',
                  }),
                  Type.Null(),
                ]),
              ),
              sparse: Type.Optional(Type.Boolean()),
              coverage: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              hashAttribute: Type.Optional(Type.String()),
              fallbackAttribute: Type.Optional(Type.String()),
              seed: Type.Optional(Type.String()),
              hashVersion: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(2)])),
              experimentId: Type.Optional(Type.String()),
              variations: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      variationId: Type.String(),
                      value: Type.String(),
                      config: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'Key of a config to back this variation value (or null to detach). When set, `value` is a JSON override patch merged on top of the config.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              controlValue: Type.Optional(Type.String()),
              variationValue: Type.Optional(Type.String()),
              allEnvironments: Type.Optional(
                Type.Boolean({ description: 'Omit both scope fields to keep the current scope.' }),
              ),
              environments: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Environment IDs the rule applies to. Ignored when allEnvironments is true.',
                }),
              ),
            },
            { additionalProperties: false },
          ),
          rampSchedule: Type.Optional(
            Type.Object(
              {
                name: Type.Optional(Type.String()),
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
                                    enabled: Type.Optional(
                                      Type.Union([Type.Boolean(), Type.Null()]),
                                    ),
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
              {
                additionalProperties: false,
                description:
                  'Multi-step ramp schedule for force/rollout rules. Not supported for experiment-ref or safe-rollout rules. Mutually exclusive with `schedule`.',
              },
            ),
          ),
          schedule: Type.Optional(
            Type.Object(
              {
                startDate: Type.Optional(
                  Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
                    description:
                      'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Rule is enabled at this time.',
                  }),
                ),
                endDate: Type.Optional(
                  Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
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
          revisionTitle: Type.Optional(
            Type.String({
              description:
                'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          revisionComment: Type.Optional(
            Type.String({
              description:
                'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipSchemaValidation: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipHooks: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          allowUnscopedRules: Type.Optional(
            Type.Boolean({
              description:
                'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/features/:id/revisions/:version/rules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Literal('new'),
        ]),
        ruleId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          revisionTitle: Type.Optional(
            Type.String({
              description:
                'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          revisionComment: Type.Optional(
            Type.String({
              description:
                'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/rules/reorder',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Literal('new'),
        ]),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          ruleIds: Type.Array(Type.String()),
          revisionTitle: Type.Optional(
            Type.String({
              description:
                'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          revisionComment: Type.Optional(
            Type.String({
              description:
                'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/rules/:ruleId/ramp-schedule',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Literal('new'),
        ]),
        ruleId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String()),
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
                        Type.Union([Type.Union([Type.Literal(1), Type.Literal(2)]), Type.Null()], {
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
          environment: Type.Optional(Type.String({ deprecated: true })),
          startState: Type.Optional(
            Type.Object(
              {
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
              {
                additionalProperties: false,
                description:
                  "The rule state to roll back to (the rollback/jump-to-start anchor). Merged onto the rule's current state, so `{ \"coverage\": 0 }` keeps existing targeting but rolls back to 0%. Steps accumulate on it, and it is the only place a plan sets `hashAttribute` (plus optional `seed` and `hashVersion`), which a partial-coverage step on a force rule requires unless the rule has one. On create, omitting it infers the anchor from the rule's current coverage (and returns a warning if that isn't 0%); on update of a live schedule, omitting it leaves the existing anchor unchanged.",
              },
            ),
          ),
          revisionTitle: Type.Optional(
            Type.String({
              description:
                'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          revisionComment: Type.Optional(
            Type.String({
              description:
                'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/features/:id/revisions/:version/rules/:ruleId/ramp-schedule',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Literal('new'),
        ]),
        ruleId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          revisionTitle: Type.Optional(
            Type.String({
              description:
                'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          revisionComment: Type.Optional(
            Type.String({
              description:
                'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/request-review',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              description:
                "Markdown. What changed and why, for reviewers. Replaces the draft's comment; leaving it out clears it.",
            }),
          ),
          autoPublishOnApproval: Type.Optional(Type.Boolean()),
          scheduledPublishAt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          scheduledPublishLockEdits: Type.Optional(Type.Boolean()),
          scheduledPublishLockOthers: Type.Optional(Type.Boolean()),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/schedule-publish',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          scheduledPublishAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description:
              'When to publish, as an RFC3339 timestamp (e.g. `2026-01-31T09:00:00Z` or `2026-01-31T02:00:00-07:00`), or `null` to cancel a pending schedule.',
          }),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipSchemaValidation: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipHooks: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          lockEdits: Type.Optional(Type.Boolean()),
          lockOthers: Type.Optional(Type.Boolean()),
          bypassApproval: Type.Optional(Type.Boolean()),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/submit-review',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              description: 'Markdown. Why you approved, requested changes or commented.',
            }),
          ),
          action: Type.Optional(
            Type.Union(
              [Type.Literal('approve'), Type.Literal('request-changes'), Type.Literal('comment')],
              {
                description:
                  "`approve`, `request-changes` or `comment`. Defaults to `comment`, which doesn't change whether the draft is approved.",
              },
            ),
          ),
          skipAutoPublish: Type.Optional(Type.Boolean()),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/recall-review',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/undo-review',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/features/:id/revisions/:version/log',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/log/:logId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        logId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          comment: Type.String({
            description: 'New comment text. Replaces existing comment text.',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/features/:id/revisions/:version/log/:logId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        logId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/features/:id/revisions/:version/merge-status',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/rebase/preview',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          conflictResolutions: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Union([Type.Literal('overwrite'), Type.Literal('discard')]),
              {
                propertyNames: Type.String(),
                description:
                  "Map of conflict key → resolution. Keys come from the returned conflicts: `defaultValue`, `prerequisites`, `archived`, `holdout`, `environmentsEnabled.<env>`, `metadata.<field>`, `rules.<ruleId>`, and `rules.order`. `overwrite` keeps the draft's version of that item; `discard` keeps live's. The blanket `rules` key applies one strategy to all rule-level conflicts.",
              },
            ),
          ),
          expectedLiveVersion: Type.Optional(
            Type.Integer({
              description:
                'Optimistic-concurrency guard: the live version the resolutions were authored against (as returned by merge-status or rebase preview). If live has since moved, the request fails with `409` instead of applying resolutions to different conflicts.',
            }),
          ),
          expectedDraftDateUpdated: Type.Optional(
            Type.String({
              description:
                "Optimistic-concurrency guard for the draft side: the draft's `draftDateUpdated` timestamp as returned by merge-status or rebase preview. If the draft has been modified since (e.g. by a co-author), the request fails with `409` instead of applying resolutions against changed draft content.",
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/rebase',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          conflictResolutions: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Union([Type.Literal('overwrite'), Type.Literal('discard')]),
              {
                propertyNames: Type.String(),
                description:
                  "Map of conflict key → resolution. Keys come from the returned conflicts: `defaultValue`, `prerequisites`, `archived`, `holdout`, `environmentsEnabled.<env>`, `metadata.<field>`, `rules.<ruleId>`, and `rules.order`. `overwrite` keeps the draft's version of that item; `discard` keeps live's. The blanket `rules` key applies one strategy to all rule-level conflicts.",
              },
            ),
          ),
          expectedLiveVersion: Type.Optional(
            Type.Integer({
              description:
                'Optimistic-concurrency guard: the live version the resolutions were authored against (as returned by merge-status or rebase preview). If live has since moved, the request fails with `409` instead of applying resolutions to different conflicts.',
            }),
          ),
          expectedDraftDateUpdated: Type.Optional(
            Type.String({
              description:
                "Optimistic-concurrency guard for the draft side: the draft's `draftDateUpdated` timestamp as returned by merge-status or rebase preview. If the draft has been modified since (e.g. by a co-author), the request fails with `409` instead of applying resolutions against changed draft content.",
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/publish',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        skipSchemaValidation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ignoreWarnings: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              description:
                "Note recorded in the audit log for this publish. Also becomes the draft's comment if the draft has none; otherwise the existing draft comment is kept.",
            }),
          ),
          bypassApproval: Type.Optional(
            Type.Boolean({
              description:
                'Deprecated and ignored. Approval is bypassed automatically when the caller has Bypass draft approvals access for this resource or when the organization enables the REST API approval bypass. Otherwise, the revision must be approved before it can be published.',
            }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipSchemaValidation: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipHooks: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/discard',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/reopen',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/revert',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          strategy: Type.Optional(Type.Union([Type.Literal('draft'), Type.Literal('publish')])),
          comment: Type.Optional(
            Type.String({ description: 'Markdown. What changed and why, for reviewers.' }),
          ),
          title: Type.Optional(
            Type.String({ description: 'Short draft title (e.g. `Enable for beta testers`).' }),
          ),
          ignoreWarnings: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipSchemaValidation: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
          skipHooks: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/dashboards',
    tbValidator(
      'json',
      Type.Object(
        {
          title: Type.String({ description: 'The display name of the Dashboard' }),
          editLevel: Type.Union([Type.Literal('published'), Type.Literal('private')], {
            description:
              'Dashboards that are "published" are editable by organization members with appropriate permissions',
          }),
          shareLevel: Type.Union([Type.Literal('published'), Type.Literal('private')], {
            description:
              'General Dashboards only. Dashboards that are "published" are viewable by organization members with appropriate permissions',
          }),
          enableAutoUpdates: Type.Boolean({
            description: 'If enabled for a General Dashboard, also requires an updateSchedule',
          }),
          updateSchedule: Type.Optional(
            Type.Union(
              [
                Type.Object(
                  { type: Type.Literal('stale'), hours: Type.Number() },
                  { additionalProperties: false },
                ),
                Type.Object(
                  { type: Type.Literal('cron'), cron: Type.String() },
                  { additionalProperties: false },
                ),
              ],
              {
                description:
                  'General Dashboards only. Experiment Dashboards update based on the parent experiment instead',
              },
            ),
          ),
          experimentId: Type.Optional(
            Type.String({
              description:
                'The parent experiment for an Experiment Dashboard, or undefined for a general dashboard',
            }),
          ),
          projects: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "General Dashboards only, Experiment Dashboards use the experiment's projects",
            }),
          ),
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
              {
                additionalProperties: false,
                description:
                  'Dashboard-wide compare-to-previous-period. Takes precedence over any per-block comparison.',
              },
            ),
          ),
          blocks: Type.Array(
            Type.Union([
              Type.Object(
                {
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
                              lookbackValue: Type.Optional(
                                Type.Union([Type.Number(), Type.Null()]),
                              ),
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
                              lookbackValue: Type.Optional(
                                Type.Union([Type.Number(), Type.Null()]),
                              ),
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
                              lookbackValue: Type.Optional(
                                Type.Union([Type.Number(), Type.Null()]),
                              ),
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
                              lookbackValue: Type.Optional(
                                Type.Union([Type.Number(), Type.Null()]),
                              ),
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
                              lookbackValue: Type.Optional(
                                Type.Union([Type.Number(), Type.Null()]),
                              ),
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
                  explorerAnalysisId: Type.Optional(
                    Type.String({
                      description:
                        'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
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
                              lookbackValue: Type.Optional(
                                Type.Union([Type.Number(), Type.Null()]),
                              ),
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
                  explorerAnalysisId: Type.Optional(
                    Type.String({
                      description:
                        'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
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
                              lookbackValue: Type.Optional(
                                Type.Union([Type.Number(), Type.Null()]),
                              ),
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
                  explorerAnalysisId: Type.Optional(
                    Type.String({
                      description:
                        'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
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
                              lookbackValue: Type.Optional(
                                Type.Union([Type.Number(), Type.Null()]),
                              ),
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
                  explorerAnalysisId: Type.Optional(
                    Type.String({
                      description:
                        'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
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
                              lookbackValue: Type.Optional(
                                Type.Union([Type.Number(), Type.Null()]),
                              ),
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
                  explorerAnalysisId: Type.Optional(
                    Type.String({
                      description:
                        'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          owner: Type.Optional(
            Type.String({
              minLength: 1,
              description:
                "The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization. Optional when authenticating with a Personal Access Token (PAT): when omitted, the owner defaults to the PAT's user. Required when authenticating with an organization secret API key (which has no associated user): omitting it fails with a 400. A private dashboard created with an organization secret API key can only be retrieved or updated using its owner's Personal Access Token (PAT).",
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
