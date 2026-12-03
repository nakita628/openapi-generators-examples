import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      { features: Type.Array(FeatureV2Schema) },
                      { additionalProperties: false },
                    ),
                    PaginationFieldsSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ feature: FeatureV2Schema }, { additionalProperties: false }),
                ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      message: Type.String(),
                      code: Type.Literal('unscoped_rule'),
                      details: ApiErrorUnscopedRuleDetailsSchema,
                    },
                    {
                      description:
                        "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                    },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                          description:
                            'Optional seed for the hash function; defaults to the rule id',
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { feature: FeatureWithRevisionsV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The id of the requested resource' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      feature: FeatureV2Schema,
                      bypassedGates: Type.Optional(
                        Type.Array(BypassedGatesSchema, {
                          description:
                            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      message: Type.String(),
                      code: Type.Literal('unscoped_rule'),
                      details: ApiErrorUnscopedRuleDetailsSchema,
                    },
                    {
                      description:
                        "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                    },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The id of the requested resource' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                          description:
                            'Optional seed for the hash function; defaults to the rule id',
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      deletedId: Type.String({
                        description: 'The ID of the deleted feature',
                        examples: ['feature-123'],
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The id of the requested resource' }) }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      feature: FeatureV2Schema,
                      bypassedGates: Type.Optional(
                        Type.Array(BypassedGatesSchema, {
                          description:
                            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The id of the requested resource' }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      feature: FeatureV2Schema,
                      bypassedGates: Type.Optional(
                        Type.Array(BypassedGatesSchema, {
                          description:
                            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The id of the requested resource' }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(Type.String({ description: 'Filter by project id' })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      features: Type.Record(
                        Type.String(),
                        Type.Object(
                          {
                            featureId: Type.String(),
                            isStale: Type.Boolean(),
                            staleReason: Type.Union([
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
                            ]),
                            neverStale: Type.Boolean(),
                            staleByEnv: Type.Optional(
                              Type.Record(
                                Type.String(),
                                Type.Object(
                                  {
                                    isStale: Type.Boolean(),
                                    reason: Type.Union([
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
                                    ]),
                                    evaluatesTo: Type.Optional(Type.String()),
                                    tempRollout: Type.Optional(
                                      Type.Union([
                                        Type.Literal('temp-rollout'),
                                        Type.Literal('old-temp-rollout'),
                                      ]),
                                    ),
                                  },
                                  { additionalProperties: false },
                                ),
                                { propertyNames: Type.String() },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        {
                          propertyNames: Type.String(),
                          description:
                            'Map of feature ID to stale status. Only requested features that were found and readable are included.',
                        },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.String({
            description:
              'Comma-separated list of feature IDs (URL-encoded if needed). Example: `my_feature,another_feature`\n',
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      revisions: Type.Array(FeatureRevisionV2Schema),
                      limit: Type.Integer(),
                      offset: Type.Integer(),
                      count: Type.Integer(),
                      total: Type.Integer(),
                      hasMore: Type.Boolean(),
                      nextOffset: Type.Union([Type.Integer(), Type.Null()]),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      revisions: Type.Array(FeatureRevisionV2Schema),
                      limit: Type.Integer(),
                      offset: Type.Integer(),
                      count: Type.Integer(),
                      total: Type.Integer(),
                      hasMore: Type.Boolean(),
                      nextOffset: Type.Union([Type.Integer(), Type.Null()]),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The id of the requested resource' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object(
                      {
                        diff: Type.Object(
                          {
                            name: Type.String({ description: 'The feature key.' }),
                            type: Type.Literal('feature'),
                            from: Type.Integer({
                              description:
                                'Version number this revision was diffed against (the before).',
                            }),
                            to: Type.Integer({
                              description: 'Version number being diffed (the after).',
                            }),
                            changes: Type.Array(
                              Type.Object(
                                {
                                  field: Type.String(),
                                  change: Type.Union([
                                    Type.Literal('added'),
                                    Type.Literal('removed'),
                                    Type.Literal('modified'),
                                  ]),
                                },
                                { additionalProperties: Type.Any() },
                              ),
                            ),
                            supplemental: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    name: Type.String(),
                                    type: Type.String(),
                                    change: Type.Union([
                                      Type.Literal('added'),
                                      Type.Literal('removed'),
                                      Type.Literal('modified'),
                                    ]),
                                  },
                                  { additionalProperties: Type.Any() },
                                ),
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
                        diff: Type.Object(
                          {
                            name: Type.String({ description: 'The feature key.' }),
                            type: Type.Literal('feature'),
                            from: Type.Integer({
                              description:
                                'Version number this revision was diffed against (the before).',
                            }),
                            to: Type.Integer({
                              description: 'Version number being diffed (the after).',
                            }),
                            before: Type.Record(Type.String(), Type.Any(), {
                              propertyNames: Type.String(),
                            }),
                            after: Type.Record(Type.String(), Type.Any(), {
                              propertyNames: Type.String(),
                            }),
                            supplemental: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    name: Type.String(),
                                    type: Type.String(),
                                    before: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                                    after: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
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
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      message: Type.String(),
                      code: Type.Literal('unscoped_rule'),
                      details: ApiErrorUnscopedRuleDetailsSchema,
                    },
                    {
                      description:
                        "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                    },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                                description:
                                  "The ID of one of the data source's assignment queries.",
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      message: Type.String(),
                      code: Type.Literal('unscoped_rule'),
                      details: ApiErrorUnscopedRuleDetailsSchema,
                    },
                    {
                      description:
                        "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                    },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                  Type.Boolean({
                    description: 'Omit both scope fields to keep the current scope.',
                  }),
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
                                description:
                                  "The ID of one of the data source's assignment queries.",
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      revision: FeatureRevisionV2Schema,
                      warnings: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'Non-fatal advisories about how the request was interpreted.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      revision: FeatureRevisionV2Schema,
                      autoPublished: Type.Optional(Type.Boolean()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ log: Type.Array(LogSchema) }, { additionalProperties: false }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ status: Type.Literal(200) }, { additionalProperties: false }),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            comment: Type.String({
              description: 'New comment text. Replaces existing comment text.',
            }),
          },
          { additionalProperties: false },
        ),
      ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ status: Type.Literal(200) }, { additionalProperties: false }),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      success: Type.Boolean(),
                      liveVersion: Type.Number({
                        description:
                          'The current live version the merge was computed against. Echo this back as `expectedLiveVersion` when rebasing.',
                      }),
                      draftDateUpdated: Type.String({
                        format: 'date-time',
                        description:
                          "The draft's last-modified timestamp at merge time. Echo this back as `expectedDraftDateUpdated` when rebasing to guard against concurrent draft edits.",
                      }),
                      conflicts: Type.Array(ConflictsSchema),
                      result: Type.Optional(
                        Type.Object(
                          {
                            defaultValue: Type.Optional(Type.String()),
                            rules: Type.Optional(Type.Array(Type.Any())),
                            environmentsEnabled: Type.Optional(
                              Type.Record(Type.String(), Type.Boolean(), {
                                propertyNames: Type.String(),
                              }),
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
                                {
                                  releaseType: Type.Optional(Type.String()),
                                  riskLevel: Type.Optional(Type.String()),
                                },
                                { additionalProperties: Type.Any() },
                              ),
                            ),
                            holdout: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  { id: Type.String(), value: Type.String() },
                                  { additionalProperties: false },
                                ),
                                Type.Null(),
                              ]),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      rebaseRequired: Type.Boolean({
                        description:
                          'Whether the draft must be rebased before it can be published. This is true when the merge has conflicts, or when the organization requires rebasing and the draft or its approval is out of date. If there are no conflicts, a caller with Bypass draft approvals access can send `ignoreWarnings: true` to force-publish instead.',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      success: Type.Boolean(),
                      liveVersion: Type.Number({
                        description:
                          'The current live version the merge was computed against. Echo this back as `expectedLiveVersion` when rebasing.',
                      }),
                      draftDateUpdated: Type.String({
                        format: 'date-time',
                        description:
                          "The draft's last-modified timestamp at merge time. Echo this back as `expectedDraftDateUpdated` when rebasing to guard against concurrent draft edits.",
                      }),
                      conflicts: Type.Array(ConflictsSchema),
                      result: Type.Optional(
                        Type.Object(
                          {
                            defaultValue: Type.Optional(Type.String()),
                            rules: Type.Optional(Type.Array(Type.Any())),
                            environmentsEnabled: Type.Optional(
                              Type.Record(Type.String(), Type.Boolean(), {
                                propertyNames: Type.String(),
                              }),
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
                                {
                                  releaseType: Type.Optional(Type.String()),
                                  riskLevel: Type.Optional(Type.String()),
                                },
                                { additionalProperties: Type.Any() },
                              ),
                            ),
                            holdout: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  { id: Type.String(), value: Type.String() },
                                  { additionalProperties: false },
                                ),
                                Type.Null(),
                              ]),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      revision: FeatureRevisionV2Schema,
                      bypassedGates: Type.Optional(
                        Type.Array(BypassedGatesSchema, {
                          description:
                            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { revision: FeatureRevisionV2Schema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      revision: FeatureRevisionV2Schema,
                      bypassedGates: Type.Optional(
                        Type.Array(BypassedGatesSchema, {
                          description:
                            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ dashboard: DashboardSchema }, { additionalProperties: false }),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
