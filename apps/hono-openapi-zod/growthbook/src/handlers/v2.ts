import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.intersection(
                  z.strictObject({ features: z.array(FeatureV2Schema) }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ description: 'The number of items to return' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({
            description: 'How many items to skip (use in conjunction with limit for pagination)',
          })
          .exactOptional(),
        projectId: z.string().meta({ description: 'Filter by project id' }).exactOptional(),
        clientKey: z
          .string()
          .meta({ description: "Filter by a SDK connection's client key" })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({
            description:
              'Whether to include archived features. Defaults to `false` (non-archived only). Pass `true` to include archived features alongside non-archived ones.',
          })
          .exactOptional(),
        skipPagination: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
          })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.strictObject({ feature: FeatureV2Schema })) },
          },
        },
        '202': ConfirmationHeldResponse,
        '422': {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    message: z.string(),
                    code: z.literal('unscoped_rule'),
                    details: ApiErrorUnscopedRuleDetailsSchema,
                  })
                  .meta({
                    description:
                      "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                  }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        skipSchemaValidation: z
          .stringbool()
          .meta({
            description: 'Deprecated — pass `skipSchemaValidation` in the request body instead.',
            deprecated: true,
          })
          .exactOptional(),
        ignoreWarnings: z
          .stringbool()
          .meta({
            description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        id: z
          .string()
          .regex(/^[a-zA-Z0-9_.:\|\-]+$/)
          .min(1)
          .meta({
            description:
              "Unique, permanent key, shown as the Feature Flag's name in the UI and used in code. Keep it short. If `featureRegexValidator` in `GET /api/v1/settings` is set, follow it (`featureKeyExample` shows the format); otherwise use kebab-case (e.g. `checkout-express-pay`). Put context in `description`.",
          }),
        archived: z.boolean().exactOptional(),
        description: z
          .string()
          .max(10000)
          .meta({
            description:
              'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
          })
          .exactOptional(),
        owner: z
          .string()
          .meta({
            description:
              "The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization. When omitted, it defaults to the requesting member: a personal access token's owner, or the member an organization API key assumes. An organization API key acting as itself must send it, or the request fails with a 400.",
          })
          .exactOptional(),
        project: z.string().meta({ description: 'An associated project ID' }).exactOptional(),
        targetingAllProjects: z
          .boolean()
          .meta({
            description:
              'Make this feature discoverable in — and served to — every project, beyond its primary `project`. Requires the `targetFeatures` permission (FlagsTarget policy) unscoped to any project. Governance stays with `project`.',
          })
          .exactOptional(),
        targetingProjects: z
          .array(z.string())
          .meta({
            description:
              'Secondary project IDs this feature is targeted in and served to, beyond its primary `project`. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project. Governance stays with `project`.',
          })
          .exactOptional(),
        valueType: z
          .enum(['boolean', 'string', 'number', 'json'])
          .meta({ description: 'The data type of the feature payload. Boolean by default.' }),
        defaultValue: z
          .string()
          .meta({
            description:
              'Default value when feature is enabled. Type must match `valueType`. In Config mode (`baseConfig` set) the default must be exactly a config with no overrides: send `"{}"` to use `baseConfig`, or set `defaultValueConfig` to point at a descendant.',
          }),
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
        tags: z
          .array(z.string())
          .meta({
            description:
              'Tags for filtering and grouping. Use these instead of encoding groups in names.',
          })
          .exactOptional(),
        rules: z
          .array(
            z.union([
              z.strictObject({
                description: z
                  .string()
                  .max(10000)
                  .meta({
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  })
                  .exactOptional(),
                condition: z.string().exactOptional(),
                savedGroups: z
                  .array(
                    z.strictObject({
                      match: z.enum(['all', 'none', 'any']),
                      ids: z.array(z.string()),
                    }),
                  )
                  .exactOptional(),
                savedGroupTargeting: z
                  .array(
                    z.strictObject({
                      matchType: z.enum(['all', 'any', 'none']),
                      savedGroups: z.array(z.string()),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                    deprecated: true,
                  })
                  .exactOptional(),
                pendingRamp: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                rampScheduleId: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                scheduleType: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                prerequisites: z
                  .array(
                    z.strictObject({
                      id: z.string().meta({ description: 'Feature ID' }),
                      condition: z.string(),
                    }),
                  )
                  .exactOptional(),
                scheduleRules: z
                  .array(
                    z.strictObject({
                      timestamp: z
                        .union([z.iso.datetime({ offset: true }), z.null()])
                        .meta({ description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' }),
                      enabled: z.boolean(),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                    deprecated: true,
                  })
                  .exactOptional(),
                id: z.string().exactOptional(),
                enabled: z.boolean().exactOptional(),
                type: z.literal('force'),
                value: z.string(),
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
                allEnvironments: z
                  .boolean()
                  .meta({
                    description: 'When true the rule applies to all environments (default).',
                  })
                  .exactOptional(),
                environments: z
                  .array(z.string())
                  .meta({
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  })
                  .exactOptional(),
                allProjects: z
                  .boolean()
                  .meta({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  })
                  .exactOptional(),
                projects: z
                  .array(z.string())
                  .meta({
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  })
                  .exactOptional(),
              }),
              z.strictObject({
                description: z
                  .string()
                  .max(10000)
                  .meta({
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  })
                  .exactOptional(),
                condition: z.string().exactOptional(),
                savedGroups: z
                  .array(
                    z.strictObject({
                      match: z.enum(['all', 'none', 'any']),
                      ids: z.array(z.string()),
                    }),
                  )
                  .exactOptional(),
                savedGroupTargeting: z
                  .array(
                    z.strictObject({
                      matchType: z.enum(['all', 'any', 'none']),
                      savedGroups: z.array(z.string()),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                    deprecated: true,
                  })
                  .exactOptional(),
                pendingRamp: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                rampScheduleId: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                scheduleType: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                prerequisites: z
                  .array(
                    z.strictObject({
                      id: z.string().meta({ description: 'Feature ID' }),
                      condition: z.string(),
                    }),
                  )
                  .exactOptional(),
                scheduleRules: z
                  .array(
                    z.strictObject({
                      timestamp: z
                        .union([z.iso.datetime({ offset: true }), z.null()])
                        .meta({ description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' }),
                      enabled: z.boolean(),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                    deprecated: true,
                  })
                  .exactOptional(),
                id: z.string().exactOptional(),
                enabled: z.boolean().exactOptional(),
                type: z.literal('rollout'),
                value: z.string(),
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
                coverage: z.number(),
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
                  .meta({
                    description: 'Optional seed for the hash function; defaults to the rule id',
                  })
                  .exactOptional(),
                hashVersion: z.union([z.literal(1), z.literal(2)]).exactOptional(),
                allEnvironments: z
                  .boolean()
                  .meta({
                    description: 'When true the rule applies to all environments (default).',
                  })
                  .exactOptional(),
                environments: z
                  .array(z.string())
                  .meta({
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  })
                  .exactOptional(),
                allProjects: z
                  .boolean()
                  .meta({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  })
                  .exactOptional(),
                projects: z
                  .array(z.string())
                  .meta({
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  })
                  .exactOptional(),
              }),
              z.strictObject({
                description: z
                  .string()
                  .max(10000)
                  .meta({
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  })
                  .exactOptional(),
                id: z.string().exactOptional(),
                enabled: z.boolean().exactOptional(),
                type: z.literal('experiment-ref'),
                condition: z.string().exactOptional(),
                savedGroups: z
                  .array(
                    z.strictObject({
                      match: z.enum(['all', 'none', 'any']),
                      ids: z.array(z.string()),
                    }),
                  )
                  .exactOptional(),
                savedGroupTargeting: z
                  .array(
                    z.strictObject({
                      matchType: z.enum(['all', 'any', 'none']),
                      savedGroups: z.array(z.string()),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                    deprecated: true,
                  })
                  .exactOptional(),
                pendingRamp: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                rampScheduleId: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                scheduleType: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                prerequisites: z
                  .array(
                    z.strictObject({
                      id: z.string().meta({ description: 'Feature ID' }),
                      condition: z.string(),
                    }),
                  )
                  .exactOptional(),
                scheduleRules: z
                  .array(
                    z.strictObject({
                      timestamp: z
                        .union([z.iso.datetime({ offset: true }), z.null()])
                        .meta({ description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' }),
                      enabled: z.boolean(),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                    deprecated: true,
                  })
                  .exactOptional(),
                variations: z.array(
                  z.strictObject({
                    value: z.string(),
                    variationId: z.string(),
                    config: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                      })
                      .exactOptional(),
                  }),
                ),
                experimentId: z.string(),
                sparse: z
                  .boolean()
                  .meta({
                    description:
                      "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                  })
                  .exactOptional(),
                allEnvironments: z
                  .boolean()
                  .meta({
                    description: 'When true the rule applies to all environments (default).',
                  })
                  .exactOptional(),
                environments: z
                  .array(z.string())
                  .meta({
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  })
                  .exactOptional(),
                allProjects: z
                  .boolean()
                  .meta({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  })
                  .exactOptional(),
                projects: z
                  .array(z.string())
                  .meta({
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  })
                  .exactOptional(),
              }),
              z.strictObject({
                description: z
                  .string()
                  .max(10000)
                  .meta({
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  })
                  .exactOptional(),
                id: z.string().exactOptional(),
                enabled: z.boolean().exactOptional(),
                type: z.literal('safe-rollout'),
                condition: z.string().exactOptional(),
                savedGroups: z
                  .array(
                    z.strictObject({
                      match: z.enum(['all', 'none', 'any']),
                      ids: z.array(z.string()),
                    }),
                  )
                  .exactOptional(),
                savedGroupTargeting: z
                  .array(
                    z.strictObject({
                      matchType: z.enum(['all', 'any', 'none']),
                      savedGroups: z.array(z.string()),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                    deprecated: true,
                  })
                  .exactOptional(),
                pendingRamp: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                rampScheduleId: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                scheduleType: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                prerequisites: z
                  .array(
                    z.strictObject({
                      id: z.string().meta({ description: 'Feature ID' }),
                      condition: z.string(),
                    }),
                  )
                  .exactOptional(),
                scheduleRules: z
                  .array(
                    z.strictObject({
                      timestamp: z
                        .union([z.iso.datetime({ offset: true }), z.null()])
                        .meta({ description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' }),
                      enabled: z.boolean(),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                    deprecated: true,
                  })
                  .exactOptional(),
                controlValue: z.string(),
                variationValue: z.string(),
                hashAttribute: z.string(),
                trackingKey: z.string().exactOptional(),
                seed: z.string().exactOptional(),
                safeRolloutId: z
                  .string()
                  .meta({
                    description:
                      'ID of an existing SafeRollout on this feature. Bulk POST/PUT cannot create new safe-rollouts; use POST /v2/features/:id/revisions/:version/rules to create one.',
                  }),
                status: z.enum(['running', 'released', 'rolled-back', 'stopped']).exactOptional(),
                allEnvironments: z
                  .boolean()
                  .meta({
                    description: 'When true the rule applies to all environments (default).',
                  })
                  .exactOptional(),
                environments: z
                  .array(z.string())
                  .meta({
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  })
                  .exactOptional(),
                allProjects: z
                  .boolean()
                  .meta({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  })
                  .exactOptional(),
                projects: z
                  .array(z.string())
                  .meta({
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  })
                  .exactOptional(),
              }),
            ]),
          )
          .meta({
            description:
              'Feature rules. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
          })
          .exactOptional(),
        environments: z
          .record(
            z.string(),
            z.strictObject({
              enabled: z
                .boolean()
                .meta({ description: 'Whether the Feature Flag is enabled in this environment.' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Per-environment enabled state, keyed by environment ID. An environment you leave out uses its "Default state for new features" setting, which may be enabled. To create the Feature Flag disabled, list every environment with `enabled: false`. Rules go on the top-level `rules` field.',
          })
          .exactOptional(),
        prerequisites: z
          .array(z.string())
          .meta({ description: 'Feature IDs. Each feature must evaluate to `true`' })
          .exactOptional(),
        jsonSchema: z
          .string()
          .meta({
            description:
              'Use JSON schema to validate the payload of a JSON-type feature value (enterprise only).',
          })
          .exactOptional(),
        customFields: z.record(z.string(), z.string()).exactOptional(),
        comment: z
          .string()
          .meta({
            description:
              "Comment to record on the feature's initial revision. Defaults to an empty comment.",
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipSchemaValidation: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipHooks: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        allowUnscopedRules: z
          .boolean()
          .meta({
            description:
              'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ feature: FeatureWithRevisionsV2Schema })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ description: 'The id of the requested resource' }) }),
    ),
    validator(
      'query',
      z.object({
        withRevisions: z
          .enum(['all', 'drafts', 'published', 'none'])
          .meta({
            description: 'Also return feature revisions (all, draft, or published statuses)',
          })
          .exactOptional(),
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
                z.strictObject({
                  feature: FeatureV2Schema,
                  bypassedGates: z
                    .array(BypassedGatesSchema)
                    .meta({
                      description:
                        "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                    })
                    .exactOptional(),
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
                z
                  .object({
                    message: z.string(),
                    code: z.literal('unscoped_rule'),
                    details: ApiErrorUnscopedRuleDetailsSchema,
                  })
                  .meta({
                    description:
                      "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                  }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ description: 'The id of the requested resource' }) }),
    ),
    validator(
      'query',
      z.object({
        skipSchemaValidation: z
          .stringbool()
          .meta({
            description: 'Deprecated — pass `skipSchemaValidation` in the request body instead.',
            deprecated: true,
          })
          .exactOptional(),
        ignoreWarnings: z
          .stringbool()
          .meta({
            description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        description: z
          .string()
          .max(10000)
          .meta({
            description:
              'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
          })
          .exactOptional(),
        archived: z.boolean().exactOptional(),
        project: z.string().meta({ description: 'An associated project ID' }).exactOptional(),
        targetingAllProjects: z
          .boolean()
          .meta({
            description:
              'Make this feature discoverable in — and served to — every project, beyond its primary `project`. Requires the `targetFeatures` permission (FlagsTarget policy) unscoped to any project. Governance stays with `project`.',
          })
          .exactOptional(),
        targetingProjects: z
          .array(z.string())
          .meta({
            description:
              'Secondary project IDs this feature is targeted in and served to, beyond its primary `project`. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project. Governance stays with `project`.',
          })
          .exactOptional(),
        owner: z
          .string()
          .meta({
            description:
              'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
          })
          .exactOptional(),
        defaultValue: z.string().exactOptional(),
        baseConfig: z
          .string()
          .nullable()
          .meta({
            description:
              'The config backing this flag, fixed at creation. Cannot be changed by an update — resend the current value or omit it; a different value is rejected.',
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
        tags: z
          .array(z.string())
          .meta({
            description:
              'Tags for filtering and grouping. Use these instead of encoding groups in names. Replaces the existing tags completely.',
          })
          .exactOptional(),
        rules: z
          .array(
            z.union([
              z.strictObject({
                description: z
                  .string()
                  .max(10000)
                  .meta({
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  })
                  .exactOptional(),
                condition: z.string().exactOptional(),
                savedGroups: z
                  .array(
                    z.strictObject({
                      match: z.enum(['all', 'none', 'any']),
                      ids: z.array(z.string()),
                    }),
                  )
                  .exactOptional(),
                savedGroupTargeting: z
                  .array(
                    z.strictObject({
                      matchType: z.enum(['all', 'any', 'none']),
                      savedGroups: z.array(z.string()),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                    deprecated: true,
                  })
                  .exactOptional(),
                pendingRamp: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                rampScheduleId: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                scheduleType: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                prerequisites: z
                  .array(
                    z.strictObject({
                      id: z.string().meta({ description: 'Feature ID' }),
                      condition: z.string(),
                    }),
                  )
                  .exactOptional(),
                scheduleRules: z
                  .array(
                    z.strictObject({
                      timestamp: z
                        .union([z.iso.datetime({ offset: true }), z.null()])
                        .meta({ description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' }),
                      enabled: z.boolean(),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                    deprecated: true,
                  })
                  .exactOptional(),
                id: z.string().exactOptional(),
                enabled: z.boolean().exactOptional(),
                type: z.literal('force'),
                value: z.string(),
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
                allEnvironments: z
                  .boolean()
                  .meta({
                    description: 'When true the rule applies to all environments (default).',
                  })
                  .exactOptional(),
                environments: z
                  .array(z.string())
                  .meta({
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  })
                  .exactOptional(),
                allProjects: z
                  .boolean()
                  .meta({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  })
                  .exactOptional(),
                projects: z
                  .array(z.string())
                  .meta({
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  })
                  .exactOptional(),
              }),
              z.strictObject({
                description: z
                  .string()
                  .max(10000)
                  .meta({
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  })
                  .exactOptional(),
                condition: z.string().exactOptional(),
                savedGroups: z
                  .array(
                    z.strictObject({
                      match: z.enum(['all', 'none', 'any']),
                      ids: z.array(z.string()),
                    }),
                  )
                  .exactOptional(),
                savedGroupTargeting: z
                  .array(
                    z.strictObject({
                      matchType: z.enum(['all', 'any', 'none']),
                      savedGroups: z.array(z.string()),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                    deprecated: true,
                  })
                  .exactOptional(),
                pendingRamp: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                rampScheduleId: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                scheduleType: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                prerequisites: z
                  .array(
                    z.strictObject({
                      id: z.string().meta({ description: 'Feature ID' }),
                      condition: z.string(),
                    }),
                  )
                  .exactOptional(),
                scheduleRules: z
                  .array(
                    z.strictObject({
                      timestamp: z
                        .union([z.iso.datetime({ offset: true }), z.null()])
                        .meta({ description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' }),
                      enabled: z.boolean(),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                    deprecated: true,
                  })
                  .exactOptional(),
                id: z.string().exactOptional(),
                enabled: z.boolean().exactOptional(),
                type: z.literal('rollout'),
                value: z.string(),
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
                coverage: z.number(),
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
                  .meta({
                    description: 'Optional seed for the hash function; defaults to the rule id',
                  })
                  .exactOptional(),
                hashVersion: z.union([z.literal(1), z.literal(2)]).exactOptional(),
                allEnvironments: z
                  .boolean()
                  .meta({
                    description: 'When true the rule applies to all environments (default).',
                  })
                  .exactOptional(),
                environments: z
                  .array(z.string())
                  .meta({
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  })
                  .exactOptional(),
                allProjects: z
                  .boolean()
                  .meta({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  })
                  .exactOptional(),
                projects: z
                  .array(z.string())
                  .meta({
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  })
                  .exactOptional(),
              }),
              z.strictObject({
                description: z
                  .string()
                  .max(10000)
                  .meta({
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  })
                  .exactOptional(),
                id: z.string().exactOptional(),
                enabled: z.boolean().exactOptional(),
                type: z.literal('experiment-ref'),
                condition: z.string().exactOptional(),
                savedGroups: z
                  .array(
                    z.strictObject({
                      match: z.enum(['all', 'none', 'any']),
                      ids: z.array(z.string()),
                    }),
                  )
                  .exactOptional(),
                savedGroupTargeting: z
                  .array(
                    z.strictObject({
                      matchType: z.enum(['all', 'any', 'none']),
                      savedGroups: z.array(z.string()),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                    deprecated: true,
                  })
                  .exactOptional(),
                pendingRamp: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                rampScheduleId: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                scheduleType: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                prerequisites: z
                  .array(
                    z.strictObject({
                      id: z.string().meta({ description: 'Feature ID' }),
                      condition: z.string(),
                    }),
                  )
                  .exactOptional(),
                scheduleRules: z
                  .array(
                    z.strictObject({
                      timestamp: z
                        .union([z.iso.datetime({ offset: true }), z.null()])
                        .meta({ description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' }),
                      enabled: z.boolean(),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                    deprecated: true,
                  })
                  .exactOptional(),
                variations: z.array(
                  z.strictObject({
                    value: z.string(),
                    variationId: z.string(),
                    config: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                      })
                      .exactOptional(),
                  }),
                ),
                experimentId: z.string(),
                sparse: z
                  .boolean()
                  .meta({
                    description:
                      "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                  })
                  .exactOptional(),
                allEnvironments: z
                  .boolean()
                  .meta({
                    description: 'When true the rule applies to all environments (default).',
                  })
                  .exactOptional(),
                environments: z
                  .array(z.string())
                  .meta({
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  })
                  .exactOptional(),
                allProjects: z
                  .boolean()
                  .meta({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  })
                  .exactOptional(),
                projects: z
                  .array(z.string())
                  .meta({
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  })
                  .exactOptional(),
              }),
              z.strictObject({
                description: z
                  .string()
                  .max(10000)
                  .meta({
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  })
                  .exactOptional(),
                id: z.string().exactOptional(),
                enabled: z.boolean().exactOptional(),
                type: z.literal('safe-rollout'),
                condition: z.string().exactOptional(),
                savedGroups: z
                  .array(
                    z.strictObject({
                      match: z.enum(['all', 'none', 'any']),
                      ids: z.array(z.string()),
                    }),
                  )
                  .exactOptional(),
                savedGroupTargeting: z
                  .array(
                    z.strictObject({
                      matchType: z.enum(['all', 'any', 'none']),
                      savedGroups: z.array(z.string()),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                    deprecated: true,
                  })
                  .exactOptional(),
                pendingRamp: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                rampScheduleId: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                scheduleType: z
                  .any()
                  .meta({
                    description:
                      'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  })
                  .exactOptional(),
                prerequisites: z
                  .array(
                    z.strictObject({
                      id: z.string().meta({ description: 'Feature ID' }),
                      condition: z.string(),
                    }),
                  )
                  .exactOptional(),
                scheduleRules: z
                  .array(
                    z.strictObject({
                      timestamp: z
                        .union([z.iso.datetime({ offset: true }), z.null()])
                        .meta({ description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".' }),
                      enabled: z.boolean(),
                    }),
                  )
                  .meta({
                    description:
                      'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                    deprecated: true,
                  })
                  .exactOptional(),
                controlValue: z.string(),
                variationValue: z.string(),
                hashAttribute: z.string(),
                trackingKey: z.string().exactOptional(),
                seed: z.string().exactOptional(),
                safeRolloutId: z
                  .string()
                  .meta({
                    description:
                      'ID of an existing SafeRollout on this feature. Bulk POST/PUT cannot create new safe-rollouts; use POST /v2/features/:id/revisions/:version/rules to create one.',
                  }),
                status: z.enum(['running', 'released', 'rolled-back', 'stopped']).exactOptional(),
                allEnvironments: z
                  .boolean()
                  .meta({
                    description: 'When true the rule applies to all environments (default).',
                  })
                  .exactOptional(),
                environments: z
                  .array(z.string())
                  .meta({
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  })
                  .exactOptional(),
                allProjects: z
                  .boolean()
                  .meta({
                    description:
                      'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  })
                  .exactOptional(),
                projects: z
                  .array(z.string())
                  .meta({
                    description:
                      "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  })
                  .exactOptional(),
              }),
            ]),
          )
          .meta({
            description:
              'Replaces all feature rules atomically. Behavior differs from v1: v1 PUT applies per-environment patches, v2 PUT swaps the entire `rules` array in one revision. To preserve existing rules during a partial edit, GET the feature first, mutate the returned `rules` array, and PUT the full array back. Safe-rollout rules round-trip via their `safeRolloutId` (creation requires `POST /v2/features/:id/revisions/:version/rules`).',
          })
          .exactOptional(),
        environments: z
          .record(
            z.string(),
            z.strictObject({
              enabled: z
                .boolean()
                .meta({ description: 'Whether the Feature Flag is enabled in this environment.' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Per-environment enabled state. V2 rules are specified on the top-level `rules` field.',
          })
          .exactOptional(),
        prerequisites: z
          .array(z.string())
          .meta({ description: 'Feature IDs. Each feature must evaluate to `true`' })
          .exactOptional(),
        jsonSchema: z
          .string()
          .meta({
            description:
              'Use JSON schema to validate the payload of a JSON-type feature value (enterprise only).',
          })
          .exactOptional(),
        customFields: z.record(z.string(), z.string()).exactOptional(),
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
          .meta({
            description:
              'Holdout to assign this feature to. Pass `null` to remove the feature from its current holdout. Omit the field entirely to leave the holdout unchanged.\n',
          })
          .exactOptional(),
        comment: z
          .string()
          .meta({
            description:
              'Comment to record on the revision this update publishes, when it publishes one. Defaults to "Created via REST API".',
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipSchemaValidation: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipHooks: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        allowUnscopedRules: z
          .boolean()
          .meta({
            description:
              'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
                z.strictObject({
                  deletedId: z
                    .string()
                    .meta({
                      description: 'The ID of the deleted feature',
                      examples: ['feature-123'],
                    }),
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
      z.object({ id: z.string().meta({ description: 'The id of the requested resource' }) }),
    ),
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
                z.strictObject({
                  feature: FeatureV2Schema,
                  bypassedGates: z
                    .array(BypassedGatesSchema)
                    .meta({
                      description:
                        "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                    })
                    .exactOptional(),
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
      z.object({ id: z.string().meta({ description: 'The id of the requested resource' }) }),
    ),
    validator(
      'json',
      z.strictObject({
        reason: z.string().exactOptional(),
        comment: z
          .string()
          .meta({
            description:
              'Comment to record on the revision this toggle publishes, when it changes any environment. Defaults to "Created via REST API". (`reason` is recorded in the audit log only.)',
          })
          .exactOptional(),
        environments: z.record(
          z.string(),
          z.union([
            z.literal(true),
            z.literal(false),
            z.literal('true'),
            z.literal('false'),
            z.literal('1'),
            z.literal('0'),
            z.literal(1),
            z.literal(0),
            z.literal(''),
          ]),
        ),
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
                z.strictObject({
                  feature: FeatureV2Schema,
                  bypassedGates: z
                    .array(BypassedGatesSchema)
                    .meta({
                      description:
                        "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                    })
                    .exactOptional(),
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
      z.object({ id: z.string().meta({ description: 'The id of the requested resource' }) }),
    ),
    validator(
      'json',
      z.strictObject({
        revision: z.number(),
        comment: z.string().exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipSchemaValidation: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipHooks: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        projectId: z.string().meta({ description: 'Filter by project id' }).exactOptional(),
      }),
    ),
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
                z.strictObject({
                  features: z
                    .record(
                      z.string(),
                      z.strictObject({
                        featureId: z.string(),
                        isStale: z.boolean(),
                        staleReason: z.union([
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
                        ]),
                        neverStale: z.boolean(),
                        staleByEnv: z
                          .record(
                            z.string(),
                            z.strictObject({
                              isStale: z.boolean(),
                              reason: z.union([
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
                              ]),
                              evaluatesTo: z.string().exactOptional(),
                              tempRollout: z
                                .enum(['temp-rollout', 'old-temp-rollout'])
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Map of feature ID to stale status. Only requested features that were found and readable are included.',
                    }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ids: z
          .string()
          .meta({
            description:
              'Comma-separated list of feature IDs (URL-encoded if needed). Example: `my_feature,another_feature`\n',
          }),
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
                z.strictObject({
                  revisions: z.array(FeatureRevisionV2Schema),
                  limit: z.int(),
                  offset: z.int(),
                  count: z.int(),
                  total: z.int(),
                  hasMore: z.boolean(),
                  nextOffset: z.int().nullable(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ description: 'The number of items to return' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({
            description: 'How many items to skip (use in conjunction with limit for pagination)',
          })
          .exactOptional(),
        skipPagination: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
          })
          .exactOptional(),
        featureId: z.string().exactOptional(),
        status: z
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
          })
          .exactOptional(),
        author: z.string().exactOptional(),
        mine: z
          .stringbool()
          .meta({
            description:
              'If true, return only revisions authored by or contributed to by the calling user.',
          })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({
            description:
              'Whether to include revisions for archived features. Defaults to `false` (non-archived features only). Pass `true` to include revisions for archived features alongside non-archived ones.',
          })
          .exactOptional(),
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
                z.strictObject({
                  revisions: z.array(FeatureRevisionV2Schema),
                  limit: z.int(),
                  offset: z.int(),
                  count: z.int(),
                  total: z.int(),
                  hasMore: z.boolean(),
                  nextOffset: z.int().nullable(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ description: 'The id of the requested resource' }) }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ description: 'The number of items to return' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({
            description: 'How many items to skip (use in conjunction with limit for pagination)',
          })
          .exactOptional(),
        skipPagination: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
          })
          .exactOptional(),
        status: z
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
          })
          .exactOptional(),
        author: z.string().exactOptional(),
        mine: z
          .stringbool()
          .meta({
            description:
              "If true, return only revisions authored by or contributed to by the calling user. Needs a personal access token, or an organization API key that assumes a named member's role. Mutually exclusive with `author`.",
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        overrideDraftLimit: z
          .stringbool()
          .meta({
            description:
              'If the organization caps concurrent drafts per feature (`maxConcurrentDrafts` setting), requests at or over the cap are rejected with a 409. Pass `true` to create the draft anyway. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        comment: z
          .string()
          .meta({ description: 'Markdown. What changed and why, for reviewers.' })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'Short draft title (e.g. `Enable for beta testers`).' })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        mine: z
          .stringbool()
          .meta({
            description:
              'If true, return only the most recent active draft authored by or contributed to by the calling user.',
          })
          .exactOptional(),
        status: z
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
          })
          .exactOptional(),
        author: z
          .string()
          .meta({ description: 'Filter to drafts created by this user (userId).' })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
                z.union([
                  z.strictObject({
                    diff: z.strictObject({
                      name: z.string().meta({ description: 'The feature key.' }),
                      type: z.literal('feature'),
                      from: z
                        .int()
                        .meta({
                          description:
                            'Version number this revision was diffed against (the before).',
                        }),
                      to: z.int().meta({ description: 'Version number being diffed (the after).' }),
                      changes: z.array(
                        z
                          .looseObject({
                            field: z.string(),
                            change: z.enum(['added', 'removed', 'modified']),
                          })
                          .refine((val) =>
                            Object.entries(val).every(
                              ([key, value]) =>
                                ['field', 'change'].includes(key) ||
                                z.any().safeParse(value).success,
                            ),
                          ),
                      ),
                      supplemental: z
                        .array(
                          z
                            .looseObject({
                              name: z.string(),
                              type: z.string(),
                              change: z.enum(['added', 'removed', 'modified']),
                            })
                            .refine((val) =>
                              Object.entries(val).every(
                                ([key, value]) =>
                                  ['name', 'type', 'change'].includes(key) ||
                                  z.any().safeParse(value).success,
                              ),
                            ),
                        )
                        .exactOptional(),
                    }),
                  }),
                  z.strictObject({
                    diff: z.strictObject({
                      name: z.string().meta({ description: 'The feature key.' }),
                      type: z.literal('feature'),
                      from: z
                        .int()
                        .meta({
                          description:
                            'Version number this revision was diffed against (the before).',
                        }),
                      to: z.int().meta({ description: 'Version number being diffed (the after).' }),
                      before: z.record(z.string(), z.any()),
                      after: z.record(z.string(), z.any()),
                      supplemental: z
                        .array(
                          z.strictObject({
                            name: z.string(),
                            type: z.string(),
                            before: z.union([z.any(), z.null()]).exactOptional(),
                            after: z.union([z.any(), z.null()]).exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        format: z
          .enum(['minimal', 'full'])
          .meta({
            description:
              '`minimal` (default) returns only what changed, with id-keyed arrays bucketed into added/removed/modified items. `full` returns the complete before/after content of the revision.',
          })
          .exactOptional(),
        base: z
          .union([
            z.literal('baseVersion'),
            z.literal('live'),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ])
          .meta({
            description:
              "Compare against: `baseVersion` (default — the revision's own `baseVersion`, matches the in-app review view), `live` (the currently-live revision), or an integer version (an arbitrary historical revision).",
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.literal('new'),
        ]),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        comment: z
          .string()
          .meta({ description: 'Markdown. What changed and why, for reviewers.' })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'Short draft title (e.g. `Enable for beta testers`).' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
          })
          .exactOptional(),
        owner: z
          .string()
          .meta({
            description:
              'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
          })
          .exactOptional(),
        project: z.string().exactOptional(),
        targetingAllProjects: z
          .boolean()
          .meta({
            description:
              'Stage delivering this feature to every project. Requires the `targetFeatures` permission unscoped to any project.',
          })
          .exactOptional(),
        targetingProjects: z
          .array(z.string())
          .meta({
            description:
              'Stage the secondary project IDs this feature is delivered to. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project.',
          })
          .exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        neverStale: z.boolean().exactOptional(),
        customFields: z.record(z.string(), z.any()).exactOptional(),
        jsonSchema: z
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
          })
          .meta({
            description:
              "Validation schema to stage on the draft. The server sets `date`, so don't send it.",
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.literal('new'),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        skipSchemaValidation: z
          .stringbool()
          .meta({
            description: 'Deprecated — pass `skipSchemaValidation` in the request body instead.',
            deprecated: true,
          })
          .exactOptional(),
        ignoreWarnings: z
          .stringbool()
          .meta({
            description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        defaultValue: z
          .string()
          .meta({
            description:
              'New default value. In Config mode (feature has `baseConfig`), the default must be exactly a config with no overrides: send `"{}"` to use `baseConfig`, or set `defaultValueConfig` to point at a descendant.',
          }),
        defaultValueConfig: z
          .string()
          .nullable()
          .meta({
            description:
              "Key of a config within the feature's `baseConfig` family that the default value resolves to (the base itself or a descendant). The default is exactly that config with no overrides; pass `null` to use `baseConfig`. Do not embed `@config:` in `defaultValue` — use this field.",
          })
          .exactOptional(),
        revisionTitle: z
          .string()
          .meta({
            description:
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        revisionComment: z
          .string()
          .meta({
            description:
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipSchemaValidation: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipHooks: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.literal('new'),
        ]),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        prerequisites: z
          .array(
            z.strictObject({
              id: z.string().meta({ description: 'ID of a boolean feature flag' }),
            }),
          )
          .meta({
            description:
              'List of prerequisite boolean flags. When any prerequisite flag is off for a user, this flag returns its defaultValue for that user.',
          }),
        revisionTitle: z
          .string()
          .meta({
            description:
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        revisionComment: z
          .string()
          .meta({
            description:
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.literal('new'),
        ]),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        holdout: z.union([z.strictObject({ id: z.string(), value: z.string() }), z.null()]),
        revisionTitle: z
          .string()
          .meta({
            description:
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        revisionComment: z
          .string()
          .meta({
            description:
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.literal('new'),
        ]),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        archived: z.boolean(),
        revisionTitle: z
          .string()
          .meta({
            description:
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        revisionComment: z
          .string()
          .meta({
            description:
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.literal('new'),
        ]),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        environment: z.string(),
        enabled: z.boolean(),
        revisionTitle: z
          .string()
          .meta({
            description:
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        revisionComment: z
          .string()
          .meta({
            description:
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
        '422': {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    message: z.string(),
                    code: z.literal('unscoped_rule'),
                    details: ApiErrorUnscopedRuleDetailsSchema,
                  })
                  .meta({
                    description:
                      "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                  }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.literal('new'),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        skipSchemaValidation: z
          .stringbool()
          .meta({
            description: 'Deprecated — pass `skipSchemaValidation` in the request body instead.',
            deprecated: true,
          })
          .exactOptional(),
        ignoreWarnings: z
          .stringbool()
          .meta({
            description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        rule: z.union([TargetingRuleSchema, ExperimentRuleSchema, SafeRolloutRuleSchema]),
        rampSchedule: z
          .strictObject({
            name: z.string().exactOptional(),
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
              })
              .exactOptional(),
            lockdownConfig: z.strictObject({ mode: z.enum(['none', 'locked']) }).exactOptional(),
            requiresStartApproval: z.boolean().nullable().exactOptional(),
          })
          .meta({
            description:
              'Multi-step ramp schedule for force/rollout rules. Not supported for experiment-ref or safe-rollout rules. Mutually exclusive with `schedule`.',
          })
          .exactOptional(),
        schedule: z
          .strictObject({
            startDate: z
              .union([z.iso.datetime({ offset: true }), z.null()])
              .meta({
                description:
                  'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Rule is enabled at this time.',
              })
              .exactOptional(),
            endDate: z
              .union([z.iso.datetime({ offset: true }), z.null()])
              .meta({
                description:
                  'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". Rule is disabled at this time.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Simple start/end date window. For force/rollout rules this creates a standalone ramp action; for experiment-ref/safe-rollout rules this sets legacy schedule fields on the rule. Mutually exclusive with `rampSchedule`.',
          })
          .exactOptional(),
        revisionTitle: z
          .string()
          .meta({
            description:
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        revisionComment: z
          .string()
          .meta({
            description:
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipSchemaValidation: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipHooks: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        allowUnscopedRules: z
          .boolean()
          .meta({
            description:
              'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
        '422': {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    message: z.string(),
                    code: z.literal('unscoped_rule'),
                    details: ApiErrorUnscopedRuleDetailsSchema,
                  })
                  .meta({
                    description:
                      "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                  }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.literal('new'),
        ]),
        ruleId: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        skipSchemaValidation: z
          .stringbool()
          .meta({
            description: 'Deprecated — pass `skipSchemaValidation` in the request body instead.',
            deprecated: true,
          })
          .exactOptional(),
        ignoreWarnings: z
          .stringbool()
          .meta({
            description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        rule: z.strictObject({
          description: z
            .string()
            .meta({ description: 'Short note on why the rule exists (e.g. `Beta testers only`).' })
            .exactOptional(),
          enabled: z.boolean().exactOptional(),
          condition: z.string().exactOptional(),
          savedGroups: z
            .array(
              z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }),
            )
            .exactOptional(),
          prerequisites: z
            .array(z.strictObject({ id: z.string(), condition: z.string() }))
            .exactOptional(),
          type: z.enum(['force', 'rollout', 'experiment-ref', 'safe-rollout']).exactOptional(),
          value: z.string().exactOptional(),
          config: z
            .string()
            .nullable()
            .meta({
              description:
                'Force/rollout rules only. Key of a config to back the value (or null to detach). When set, `value` is a JSON override patch merged on top of the config. Omit to leave the existing config backing unchanged.',
            })
            .exactOptional(),
          sparse: z.boolean().exactOptional(),
          coverage: z.number().min(0).max(1).exactOptional(),
          hashAttribute: z.string().exactOptional(),
          fallbackAttribute: z.string().exactOptional(),
          seed: z.string().exactOptional(),
          hashVersion: z.union([z.literal(1), z.literal(2)]).exactOptional(),
          experimentId: z.string().exactOptional(),
          variations: z
            .array(
              z.strictObject({
                variationId: z.string(),
                value: z.string(),
                config: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Key of a config to back this variation value (or null to detach). When set, `value` is a JSON override patch merged on top of the config.',
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          controlValue: z.string().exactOptional(),
          variationValue: z.string().exactOptional(),
          allEnvironments: z
            .boolean()
            .meta({ description: 'Omit both scope fields to keep the current scope.' })
            .exactOptional(),
          environments: z
            .array(z.string())
            .meta({
              description:
                'Environment IDs the rule applies to. Ignored when allEnvironments is true.',
            })
            .exactOptional(),
        }),
        rampSchedule: z
          .strictObject({
            name: z.string().exactOptional(),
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
              })
              .exactOptional(),
            lockdownConfig: z.strictObject({ mode: z.enum(['none', 'locked']) }).exactOptional(),
            requiresStartApproval: z.boolean().nullable().exactOptional(),
          })
          .meta({
            description:
              'Multi-step ramp schedule for force/rollout rules. Not supported for experiment-ref or safe-rollout rules. Mutually exclusive with `schedule`.',
          })
          .exactOptional(),
        schedule: z
          .strictObject({
            startDate: z
              .union([z.iso.datetime({ offset: true }), z.null()])
              .meta({
                description:
                  'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Rule is enabled at this time.',
              })
              .exactOptional(),
            endDate: z
              .union([z.iso.datetime({ offset: true }), z.null()])
              .meta({
                description:
                  'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". Rule is disabled at this time.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Simple start/end date window. For force/rollout rules this manages a standalone ramp action; for experiment-ref/safe-rollout rules this updates legacy schedule fields on the rule. Mutually exclusive with `rampSchedule`.',
          })
          .exactOptional(),
        revisionTitle: z
          .string()
          .meta({
            description:
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        revisionComment: z
          .string()
          .meta({
            description:
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipSchemaValidation: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipHooks: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        allowUnscopedRules: z
          .boolean()
          .meta({
            description:
              'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.literal('new'),
        ]),
        ruleId: z.string(),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        revisionTitle: z
          .string()
          .meta({
            description:
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        revisionComment: z
          .string()
          .meta({
            description:
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.literal('new'),
        ]),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        ruleIds: z.array(z.string()),
        revisionTitle: z
          .string()
          .meta({
            description:
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        revisionComment: z
          .string()
          .meta({
            description:
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
                z.strictObject({
                  revision: FeatureRevisionV2Schema,
                  warnings: z
                    .array(z.string())
                    .meta({
                      description: 'Non-fatal advisories about how the request was interpreted.',
                    })
                    .exactOptional(),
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
      z.object({
        id: z.string(),
        version: z.union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.literal('new'),
        ]),
        ruleId: z.string(),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        name: z.string().exactOptional(),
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
          })
          .exactOptional(),
        lockdownConfig: z.strictObject({ mode: z.enum(['none', 'locked']) }).exactOptional(),
        requiresStartApproval: z.boolean().nullable().exactOptional(),
        environment: z.string().meta({ deprecated: true }).exactOptional(),
        startState: z
          .strictObject({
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
          })
          .meta({
            description:
              "The rule state to roll back to (the rollback/jump-to-start anchor). Merged onto the rule's current state, so `{ \"coverage\": 0 }` keeps existing targeting but rolls back to 0%. Steps accumulate on it, and it is the only place a plan sets `hashAttribute` (plus optional `seed` and `hashVersion`), which a partial-coverage step on a force rule requires unless the rule has one. On create, omitting it infers the anchor from the rule's current coverage (and returns a warning if that isn't 0%); on update of a live schedule, omitting it leaves the existing anchor unchanged.",
          })
          .exactOptional(),
        revisionTitle: z
          .string()
          .meta({
            description:
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        revisionComment: z
          .string()
          .meta({
            description:
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.literal('new'),
        ]),
        ruleId: z.string(),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        revisionTitle: z
          .string()
          .meta({
            description:
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        revisionComment: z
          .string()
          .meta({
            description:
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        comment: z
          .string()
          .meta({
            description:
              "Markdown. What changed and why, for reviewers. Replaces the draft's comment; leaving it out clears it.",
          })
          .exactOptional(),
        autoPublishOnApproval: z.boolean().exactOptional(),
        scheduledPublishAt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        scheduledPublishLockEdits: z.boolean().exactOptional(),
        scheduledPublishLockOthers: z.boolean().exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        scheduledPublishAt: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              'When to publish, as an RFC3339 timestamp (e.g. `2026-01-31T09:00:00Z` or `2026-01-31T02:00:00-07:00`), or `null` to cancel a pending schedule.',
          }),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipSchemaValidation: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipHooks: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        lockEdits: z.boolean().exactOptional(),
        lockOthers: z.boolean().exactOptional(),
        bypassApproval: z.boolean().exactOptional(),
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
                z.strictObject({
                  revision: FeatureRevisionV2Schema,
                  autoPublished: z.boolean().exactOptional(),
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
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        comment: z
          .string()
          .meta({ description: 'Markdown. Why you approved, requested changes or commented.' })
          .exactOptional(),
        action: z
          .enum(['approve', 'request-changes', 'comment'])
          .meta({
            description:
              "`approve`, `request-changes` or `comment`. Defaults to `comment`, which doesn't change whether the draft is approved.",
          })
          .exactOptional(),
        skipAutoPublish: z.boolean().exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
            'application/json': { schema: resolver(z.strictObject({ log: z.array(LogSchema) })) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
            'application/json': { schema: resolver(z.strictObject({ status: z.literal(200) })) },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        logId: z.string(),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        comment: z
          .string()
          .meta({ description: 'New comment text. Replaces existing comment text.' }),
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
            'application/json': { schema: resolver(z.strictObject({ status: z.literal(200) })) },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        logId: z.string(),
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
                z.strictObject({
                  success: z.boolean(),
                  liveVersion: z
                    .number()
                    .meta({
                      description:
                        'The current live version the merge was computed against. Echo this back as `expectedLiveVersion` when rebasing.',
                    }),
                  draftDateUpdated: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        "The draft's last-modified timestamp at merge time. Echo this back as `expectedDraftDateUpdated` when rebasing to guard against concurrent draft edits.",
                    }),
                  conflicts: z.array(ConflictsSchema),
                  result: z
                    .strictObject({
                      defaultValue: z.string().exactOptional(),
                      rules: z.array(z.any()).exactOptional(),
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
                              ['releaseType', 'riskLevel'].includes(key) ||
                              z.any().safeParse(value).success,
                          ),
                        )
                        .exactOptional(),
                      holdout: z
                        .union([z.strictObject({ id: z.string(), value: z.string() }), z.null()])
                        .exactOptional(),
                    })
                    .exactOptional(),
                  rebaseRequired: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the draft must be rebased before it can be published. This is true when the merge has conflicts, or when the organization requires rebasing and the draft or its approval is out of date. If there are no conflicts, a caller with Bypass draft approvals access can send `ignoreWarnings: true` to force-publish instead.',
                    }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
                z.strictObject({
                  success: z.boolean(),
                  liveVersion: z
                    .number()
                    .meta({
                      description:
                        'The current live version the merge was computed against. Echo this back as `expectedLiveVersion` when rebasing.',
                    }),
                  draftDateUpdated: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        "The draft's last-modified timestamp at merge time. Echo this back as `expectedDraftDateUpdated` when rebasing to guard against concurrent draft edits.",
                    }),
                  conflicts: z.array(ConflictsSchema),
                  result: z
                    .strictObject({
                      defaultValue: z.string().exactOptional(),
                      rules: z.array(z.any()).exactOptional(),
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
                              ['releaseType', 'riskLevel'].includes(key) ||
                              z.any().safeParse(value).success,
                          ),
                        )
                        .exactOptional(),
                      holdout: z
                        .union([z.strictObject({ id: z.string(), value: z.string() }), z.null()])
                        .exactOptional(),
                    })
                    .exactOptional(),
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
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        conflictResolutions: z
          .record(z.string(), z.enum(['overwrite', 'discard']))
          .meta({
            description:
              "Map of conflict key → resolution. Keys come from the returned conflicts: `defaultValue`, `prerequisites`, `archived`, `holdout`, `environmentsEnabled.<env>`, `metadata.<field>`, `rules.<ruleId>`, and `rules.order`. `overwrite` keeps the draft's version of that item; `discard` keeps live's. The blanket `rules` key applies one strategy to all rule-level conflicts.",
          })
          .exactOptional(),
        expectedLiveVersion: z
          .int()
          .meta({
            description:
              'Optimistic-concurrency guard: the live version the resolutions were authored against (as returned by merge-status or rebase preview). If live has since moved, the request fails with `409` instead of applying resolutions to different conflicts.',
          })
          .exactOptional(),
        expectedDraftDateUpdated: z
          .string()
          .meta({
            description:
              "Optimistic-concurrency guard for the draft side: the draft's `draftDateUpdated` timestamp as returned by merge-status or rebase preview. If the draft has been modified since (e.g. by a co-author), the request fails with `409` instead of applying resolutions against changed draft content.",
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        conflictResolutions: z
          .record(z.string(), z.enum(['overwrite', 'discard']))
          .meta({
            description:
              "Map of conflict key → resolution. Keys come from the returned conflicts: `defaultValue`, `prerequisites`, `archived`, `holdout`, `environmentsEnabled.<env>`, `metadata.<field>`, `rules.<ruleId>`, and `rules.order`. `overwrite` keeps the draft's version of that item; `discard` keeps live's. The blanket `rules` key applies one strategy to all rule-level conflicts.",
          })
          .exactOptional(),
        expectedLiveVersion: z
          .int()
          .meta({
            description:
              'Optimistic-concurrency guard: the live version the resolutions were authored against (as returned by merge-status or rebase preview). If live has since moved, the request fails with `409` instead of applying resolutions to different conflicts.',
          })
          .exactOptional(),
        expectedDraftDateUpdated: z
          .string()
          .meta({
            description:
              "Optimistic-concurrency guard for the draft side: the draft's `draftDateUpdated` timestamp as returned by merge-status or rebase preview. If the draft has been modified since (e.g. by a co-author), the request fails with `409` instead of applying resolutions against changed draft content.",
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
                z.strictObject({
                  revision: FeatureRevisionV2Schema,
                  bypassedGates: z
                    .array(BypassedGatesSchema)
                    .meta({
                      description:
                        "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                    })
                    .exactOptional(),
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
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        skipSchemaValidation: z
          .stringbool()
          .meta({
            description: 'Deprecated — pass `skipSchemaValidation` in the request body instead.',
            deprecated: true,
          })
          .exactOptional(),
        ignoreWarnings: z
          .stringbool()
          .meta({
            description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        comment: z
          .string()
          .meta({
            description:
              "Note recorded in the audit log for this publish. Also becomes the draft's comment if the draft has none; otherwise the existing draft comment is kept.",
          })
          .exactOptional(),
        bypassApproval: z
          .boolean()
          .meta({
            description:
              'Deprecated and ignored. Approval is bypassed automatically when the caller has Bypass draft approvals access for this resource or when the organization enables the REST API approval bypass. Otherwise, the revision must be approved before it can be published.',
          })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipSchemaValidation: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipHooks: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
              schema: resolver(z.strictObject({ revision: FeatureRevisionV2Schema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
                z.strictObject({
                  revision: FeatureRevisionV2Schema,
                  bypassedGates: z
                    .array(BypassedGatesSchema)
                    .meta({
                      description:
                        "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                    })
                    .exactOptional(),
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
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        strategy: z.enum(['draft', 'publish']).exactOptional(),
        comment: z
          .string()
          .meta({ description: 'Markdown. What changed and why, for reviewers.' })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'Short draft title (e.g. `Enable for beta testers`).' })
          .exactOptional(),
        ignoreWarnings: z
          .boolean()
          .meta({
            description:
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipSchemaValidation: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
        skipHooks: z
          .boolean()
          .meta({
            description:
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          })
          .exactOptional(),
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
              schema: resolver(z.strictObject({ dashboard: DashboardSchema })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'json',
      z.strictObject({
        title: z.string().meta({ description: 'The display name of the Dashboard' }),
        editLevel: z
          .enum(['published', 'private'])
          .meta({
            description:
              'Dashboards that are "published" are editable by organization members with appropriate permissions',
          }),
        shareLevel: z
          .enum(['published', 'private'])
          .meta({
            description:
              'General Dashboards only. Dashboards that are "published" are viewable by organization members with appropriate permissions',
          }),
        enableAutoUpdates: z
          .boolean()
          .meta({
            description: 'If enabled for a General Dashboard, also requires an updateSchedule',
          }),
        updateSchedule: z
          .union([
            z.strictObject({ type: z.literal('stale'), hours: z.number() }),
            z.strictObject({ type: z.literal('cron'), cron: z.string() }),
          ])
          .meta({
            description:
              'General Dashboards only. Experiment Dashboards update based on the parent experiment instead',
          })
          .exactOptional(),
        experimentId: z
          .string()
          .meta({
            description:
              'The parent experiment for an Experiment Dashboard, or undefined for a general dashboard',
          })
          .exactOptional(),
        projects: z
          .array(z.string())
          .meta({
            description:
              "General Dashboards only, Experiment Dashboards use the experiment's projects",
          })
          .exactOptional(),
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
            dateGranularity: z
              .enum(['auto', 'hour', 'day', 'week', 'month', 'year'])
              .exactOptional(),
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
          .meta({
            description:
              'Dashboard-wide compare-to-previous-period. Takes precedence over any per-block comparison.',
          })
          .exactOptional(),
        blocks: z.array(
          z.xor([
            z.strictObject({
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
              sortBy: z.union([
                z.enum(['metrics', 'metricTags', 'significance', 'change']),
                z.null(),
              ]),
              sortDirection: z.union([z.enum(['asc', 'desc']), z.null()]),
            }),
            z.strictObject({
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
              dateGranularity: z
                .enum(['auto', 'hour', 'day', 'week', 'month', 'year'])
                .exactOptional(),
            }),
            z.strictObject({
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
              sortBy: z.union([
                z.enum(['metrics', 'metricTags', 'significance', 'change']),
                z.null(),
              ]),
              sortDirection: z.union([z.enum(['asc', 'desc']), z.null()]),
            }),
            z.strictObject({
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
              sortBy: z.union([
                z.enum(['metrics', 'metricTags', 'significance', 'change']),
                z.null(),
              ]),
              sortDirection: z.union([z.enum(['asc', 'desc']), z.null()]),
            }),
            z.strictObject({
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
                        .enum([
                          'total',
                          'per_unit',
                          'percent_of_population',
                          'per_population_member',
                        ])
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
              explorerAnalysisId: z
                .string()
                .meta({
                  description:
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                })
                .exactOptional(),
            }),
            z.strictObject({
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
              explorerAnalysisId: z
                .string()
                .meta({
                  description:
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                })
                .exactOptional(),
            }),
            z.strictObject({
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
              explorerAnalysisId: z
                .string()
                .meta({
                  description:
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                })
                .exactOptional(),
            }),
            z.strictObject({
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
              explorerAnalysisId: z
                .string()
                .meta({
                  description:
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                })
                .exactOptional(),
            }),
            z.strictObject({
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
              explorerAnalysisId: z
                .string()
                .meta({
                  description:
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                })
                .exactOptional(),
            }),
          ]),
        ),
        owner: z
          .string()
          .min(1)
          .meta({
            description:
              "The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization. Optional when authenticating with a Personal Access Token (PAT): when omitted, the owner defaults to the PAT's user. Required when authenticating with an organization secret API key (which has no associated user): omitting it fails with a 400. A private dashboard created with an organization secret API key can only be retrieved or updated using its owner's Personal Access Token (PAT).",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
