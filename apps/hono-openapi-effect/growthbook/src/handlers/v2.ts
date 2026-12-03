import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.StructWithRest(
                      Schema.Struct({ features: Schema.Array(FeatureV2Schema) }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['features'].includes(key)),
                      ),
                    )
                    const M1 = PaginationFieldsSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ description: 'The number of items to return' }),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({
              description: 'How many items to skip (use in conjunction with limit for pagination)',
            }),
          projectId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by project id' }),
          ),
          clientKey: Schema.optionalKey(
            Schema.String.annotate({ description: "Filter by a SDK connection's client key" }),
          ),
          archived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Whether to include archived features. Defaults to `false` (non-archived only). Pass `true` to include archived features alongside non-archived ones.',
              }),
          ),
          skipPagination: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ feature: FeatureV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['feature'].includes(key)),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.String,
                    code: Schema.Literal('unscoped_rule'),
                    details: ApiErrorUnscopedRuleDetailsSchema,
                  }).annotate({
                    description:
                      "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skipSchemaValidation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Deprecated — pass `skipSchemaValidation` in the request body instead.',
                jsonSchemaDeprecated: true,
              }),
          ),
          ignoreWarnings: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
                jsonSchemaDeprecated: true,
              }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9_.:\|\-]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                "Unique, permanent key, shown as the Feature Flag's name in the UI and used in code. Keep it short. If `featureRegexValidator` in `GET /api/v1/settings` is set, follow it (`featureKeyExample` shows the format); otherwise use kebab-case (e.g. `checkout-express-pay`). Put context in `description`.",
            }),
            archived: Schema.optionalKey(Schema.Boolean),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 10000, {
                  expected: 'a string of at most 10000 characters',
                }),
              ).annotate({
                description:
                  'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
              }),
            ),
            owner: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization. When omitted, it defaults to the requesting member: a personal access token's owner, or the member an organization API key assumes. An organization API key acting as itself must send it, or the request fails with a 400.",
              }),
            ),
            project: Schema.optionalKey(
              Schema.String.annotate({ description: 'An associated project ID' }),
            ),
            targetingAllProjects: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Make this feature discoverable in — and served to — every project, beyond its primary `project`. Requires the `targetFeatures` permission (FlagsTarget policy) unscoped to any project. Governance stays with `project`.',
              }),
            ),
            targetingProjects: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'Secondary project IDs this feature is targeted in and served to, beyond its primary `project`. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project. Governance stays with `project`.',
              }),
            ),
            valueType: Schema.Literals(['boolean', 'string', 'number', 'json']).annotate({
              description: 'The data type of the feature payload. Boolean by default.',
            }),
            defaultValue: Schema.String.annotate({
              description:
                'Default value when feature is enabled. Type must match `valueType`. In Config mode (`baseConfig` set) the default must be exactly a config with no overrides: send `"{}"` to use `baseConfig`, or set `defaultValueConfig` to point at a descendant.',
            }),
            baseConfig: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Key of the config backing this flag ("Config mode"). Requires `valueType: "json"` and a live config. The config supplies the base JSON and schema; `defaultValue` and rule values are override patches on top. null or omitted for a plain flag.',
              }),
            ),
            defaultValueConfig: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
              }),
            ),
            tags: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'Tags for filtering and grouping. Use these instead of encoding groups in names.',
              }),
            ),
            rules: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 10000, {
                            expected: 'a string of at most 10000 characters',
                          }),
                        ).annotate({
                          description:
                            'Short note on why the rule exists (e.g. `Beta testers only`).',
                        }),
                      ),
                      condition: Schema.optionalKey(Schema.String),
                      savedGroups: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              match: Schema.Literals(['all', 'none', 'any']),
                              ids: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['match', 'ids'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      savedGroupTargeting: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              matchType: Schema.Literals(['all', 'any', 'none']),
                              savedGroups: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['matchType', 'savedGroups'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      pendingRamp: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      rampScheduleId: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      scheduleType: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      prerequisites: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'Feature ID' }),
                              condition: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['id', 'condition'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      scheduleRules: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              timestamp: Schema.Union([
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                Schema.Null,
                              ]).annotate({
                                description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                              }),
                              enabled: Schema.Boolean,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['timestamp', 'enabled'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      id: Schema.optionalKey(Schema.String),
                      enabled: Schema.optionalKey(Schema.Boolean),
                      type: Schema.Literal('force'),
                      value: Schema.String,
                      config: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                        }),
                      ),
                      sparse: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                        }),
                      ),
                      allEnvironments: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'When true the rule applies to all environments (default).',
                        }),
                      ),
                      environments: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                        }),
                      ),
                      allProjects: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                        }),
                      ),
                      projects: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'description',
                          'condition',
                          'savedGroups',
                          'savedGroupTargeting',
                          'pendingRamp',
                          'rampScheduleId',
                          'scheduleType',
                          'prerequisites',
                          'scheduleRules',
                          'id',
                          'enabled',
                          'type',
                          'value',
                          'config',
                          'sparse',
                          'allEnvironments',
                          'environments',
                          'allProjects',
                          'projects',
                        ].includes(key),
                      ),
                    ),
                  ),
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 10000, {
                            expected: 'a string of at most 10000 characters',
                          }),
                        ).annotate({
                          description:
                            'Short note on why the rule exists (e.g. `Beta testers only`).',
                        }),
                      ),
                      condition: Schema.optionalKey(Schema.String),
                      savedGroups: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              match: Schema.Literals(['all', 'none', 'any']),
                              ids: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['match', 'ids'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      savedGroupTargeting: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              matchType: Schema.Literals(['all', 'any', 'none']),
                              savedGroups: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['matchType', 'savedGroups'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      pendingRamp: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      rampScheduleId: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      scheduleType: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      prerequisites: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'Feature ID' }),
                              condition: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['id', 'condition'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      scheduleRules: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              timestamp: Schema.Union([
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                Schema.Null,
                              ]).annotate({
                                description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                              }),
                              enabled: Schema.Boolean,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['timestamp', 'enabled'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      id: Schema.optionalKey(Schema.String),
                      enabled: Schema.optionalKey(Schema.Boolean),
                      type: Schema.Literal('rollout'),
                      value: Schema.String,
                      config: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                        }),
                      ),
                      sparse: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                        }),
                      ),
                      coverage: Schema.Number,
                      hashAttribute: Schema.String,
                      fallbackAttribute: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
                        }),
                      ),
                      seed: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Optional seed for the hash function; defaults to the rule id',
                        }),
                      ),
                      hashVersion: Schema.optionalKey(
                        Schema.Union([Schema.Literal(1), Schema.Literal(2)]),
                      ),
                      allEnvironments: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'When true the rule applies to all environments (default).',
                        }),
                      ),
                      environments: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                        }),
                      ),
                      allProjects: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                        }),
                      ),
                      projects: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'description',
                          'condition',
                          'savedGroups',
                          'savedGroupTargeting',
                          'pendingRamp',
                          'rampScheduleId',
                          'scheduleType',
                          'prerequisites',
                          'scheduleRules',
                          'id',
                          'enabled',
                          'type',
                          'value',
                          'config',
                          'sparse',
                          'coverage',
                          'hashAttribute',
                          'fallbackAttribute',
                          'seed',
                          'hashVersion',
                          'allEnvironments',
                          'environments',
                          'allProjects',
                          'projects',
                        ].includes(key),
                      ),
                    ),
                  ),
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 10000, {
                            expected: 'a string of at most 10000 characters',
                          }),
                        ).annotate({
                          description:
                            'Short note on why the rule exists (e.g. `Beta testers only`).',
                        }),
                      ),
                      id: Schema.optionalKey(Schema.String),
                      enabled: Schema.optionalKey(Schema.Boolean),
                      type: Schema.Literal('experiment-ref'),
                      condition: Schema.optionalKey(Schema.String),
                      savedGroups: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              match: Schema.Literals(['all', 'none', 'any']),
                              ids: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['match', 'ids'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      savedGroupTargeting: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              matchType: Schema.Literals(['all', 'any', 'none']),
                              savedGroups: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['matchType', 'savedGroups'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      pendingRamp: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      rampScheduleId: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      scheduleType: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      prerequisites: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'Feature ID' }),
                              condition: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['id', 'condition'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      scheduleRules: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              timestamp: Schema.Union([
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                Schema.Null,
                              ]).annotate({
                                description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                              }),
                              enabled: Schema.Boolean,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['timestamp', 'enabled'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      variations: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            value: Schema.String,
                            variationId: Schema.String,
                            config: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description:
                                  'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                              }),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['value', 'variationId', 'config'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      experimentId: Schema.String,
                      sparse: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                        }),
                      ),
                      allEnvironments: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'When true the rule applies to all environments (default).',
                        }),
                      ),
                      environments: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                        }),
                      ),
                      allProjects: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                        }),
                      ),
                      projects: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'description',
                          'id',
                          'enabled',
                          'type',
                          'condition',
                          'savedGroups',
                          'savedGroupTargeting',
                          'pendingRamp',
                          'rampScheduleId',
                          'scheduleType',
                          'prerequisites',
                          'scheduleRules',
                          'variations',
                          'experimentId',
                          'sparse',
                          'allEnvironments',
                          'environments',
                          'allProjects',
                          'projects',
                        ].includes(key),
                      ),
                    ),
                  ),
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 10000, {
                            expected: 'a string of at most 10000 characters',
                          }),
                        ).annotate({
                          description:
                            'Short note on why the rule exists (e.g. `Beta testers only`).',
                        }),
                      ),
                      id: Schema.optionalKey(Schema.String),
                      enabled: Schema.optionalKey(Schema.Boolean),
                      type: Schema.Literal('safe-rollout'),
                      condition: Schema.optionalKey(Schema.String),
                      savedGroups: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              match: Schema.Literals(['all', 'none', 'any']),
                              ids: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['match', 'ids'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      savedGroupTargeting: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              matchType: Schema.Literals(['all', 'any', 'none']),
                              savedGroups: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['matchType', 'savedGroups'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      pendingRamp: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      rampScheduleId: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      scheduleType: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      prerequisites: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'Feature ID' }),
                              condition: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['id', 'condition'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      scheduleRules: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              timestamp: Schema.Union([
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                Schema.Null,
                              ]).annotate({
                                description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                              }),
                              enabled: Schema.Boolean,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['timestamp', 'enabled'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      controlValue: Schema.String,
                      variationValue: Schema.String,
                      hashAttribute: Schema.String,
                      trackingKey: Schema.optionalKey(Schema.String),
                      seed: Schema.optionalKey(Schema.String),
                      safeRolloutId: Schema.String.annotate({
                        description:
                          'ID of an existing SafeRollout on this feature. Bulk POST/PUT cannot create new safe-rollouts; use POST /v2/features/:id/revisions/:version/rules to create one.',
                      }),
                      status: Schema.optionalKey(
                        Schema.Literals(['running', 'released', 'rolled-back', 'stopped']),
                      ),
                      allEnvironments: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'When true the rule applies to all environments (default).',
                        }),
                      ),
                      environments: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                        }),
                      ),
                      allProjects: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                        }),
                      ),
                      projects: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'description',
                          'id',
                          'enabled',
                          'type',
                          'condition',
                          'savedGroups',
                          'savedGroupTargeting',
                          'pendingRamp',
                          'rampScheduleId',
                          'scheduleType',
                          'prerequisites',
                          'scheduleRules',
                          'controlValue',
                          'variationValue',
                          'hashAttribute',
                          'trackingKey',
                          'seed',
                          'safeRolloutId',
                          'status',
                          'allEnvironments',
                          'environments',
                          'allProjects',
                          'projects',
                        ].includes(key),
                      ),
                    ),
                  ),
                ]),
              ).annotate({
                description:
                  'Feature rules. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
              }),
            ),
            environments: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.StructWithRest(
                  Schema.Struct({
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the Feature Flag is enabled in this environment.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['enabled'].includes(key)),
                  ),
                ),
              ).annotate({
                description:
                  'Per-environment enabled state, keyed by environment ID. An environment you leave out uses its "Default state for new features" setting, which may be enabled. To create the Feature Flag disabled, list every environment with `enabled: false`. Rules go on the top-level `rules` field.',
              }),
            ),
            prerequisites: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Feature IDs. Each feature must evaluate to `true`',
              }),
            ),
            jsonSchema: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Use JSON schema to validate the payload of a JSON-type feature value (enterprise only).',
              }),
            ),
            customFields: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Comment to record on the feature's initial revision. Defaults to an empty comment.",
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipSchemaValidation: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipHooks: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            allowUnscopedRules: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'archived',
                'description',
                'owner',
                'project',
                'targetingAllProjects',
                'targetingProjects',
                'valueType',
                'defaultValue',
                'baseConfig',
                'defaultValueConfig',
                'tags',
                'rules',
                'environments',
                'prerequisites',
                'jsonSchema',
                'customFields',
                'comment',
                'ignoreWarnings',
                'skipSchemaValidation',
                'skipHooks',
                'allowUnscopedRules',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ feature: FeatureWithRevisionsV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['feature'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The id of the requested resource' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          withRevisions: Schema.optionalKey(
            Schema.Literals(['all', 'drafts', 'published', 'none']).annotate({
              description: 'Also return feature revisions (all, draft, or published statuses)',
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      feature: FeatureV2Schema,
                      bypassedGates: Schema.optionalKey(
                        Schema.Array(BypassedGatesSchema).annotate({
                          description:
                            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['feature', 'bypassedGates'].includes(key)),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.String,
                    code: Schema.Literal('unscoped_rule'),
                    details: ApiErrorUnscopedRuleDetailsSchema,
                  }).annotate({
                    description:
                      "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The id of the requested resource' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skipSchemaValidation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Deprecated — pass `skipSchemaValidation` in the request body instead.',
                jsonSchemaDeprecated: true,
              }),
          ),
          ignoreWarnings: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
                jsonSchemaDeprecated: true,
              }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 10000, {
                  expected: 'a string of at most 10000 characters',
                }),
              ).annotate({
                description:
                  'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
              }),
            ),
            archived: Schema.optionalKey(Schema.Boolean),
            project: Schema.optionalKey(
              Schema.String.annotate({ description: 'An associated project ID' }),
            ),
            targetingAllProjects: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Make this feature discoverable in — and served to — every project, beyond its primary `project`. Requires the `targetFeatures` permission (FlagsTarget policy) unscoped to any project. Governance stays with `project`.',
              }),
            ),
            targetingProjects: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'Secondary project IDs this feature is targeted in and served to, beyond its primary `project`. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project. Governance stays with `project`.',
              }),
            ),
            owner: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
              }),
            ),
            defaultValue: Schema.optionalKey(Schema.String),
            baseConfig: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The config backing this flag, fixed at creation. Cannot be changed by an update — resend the current value or omit it; a different value is rejected.',
              }),
            ),
            defaultValueConfig: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
              }),
            ),
            tags: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'Tags for filtering and grouping. Use these instead of encoding groups in names. Replaces the existing tags completely.',
              }),
            ),
            rules: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 10000, {
                            expected: 'a string of at most 10000 characters',
                          }),
                        ).annotate({
                          description:
                            'Short note on why the rule exists (e.g. `Beta testers only`).',
                        }),
                      ),
                      condition: Schema.optionalKey(Schema.String),
                      savedGroups: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              match: Schema.Literals(['all', 'none', 'any']),
                              ids: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['match', 'ids'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      savedGroupTargeting: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              matchType: Schema.Literals(['all', 'any', 'none']),
                              savedGroups: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['matchType', 'savedGroups'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      pendingRamp: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      rampScheduleId: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      scheduleType: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      prerequisites: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'Feature ID' }),
                              condition: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['id', 'condition'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      scheduleRules: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              timestamp: Schema.Union([
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                Schema.Null,
                              ]).annotate({
                                description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                              }),
                              enabled: Schema.Boolean,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['timestamp', 'enabled'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      id: Schema.optionalKey(Schema.String),
                      enabled: Schema.optionalKey(Schema.Boolean),
                      type: Schema.Literal('force'),
                      value: Schema.String,
                      config: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                        }),
                      ),
                      sparse: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                        }),
                      ),
                      allEnvironments: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'When true the rule applies to all environments (default).',
                        }),
                      ),
                      environments: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                        }),
                      ),
                      allProjects: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                        }),
                      ),
                      projects: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'description',
                          'condition',
                          'savedGroups',
                          'savedGroupTargeting',
                          'pendingRamp',
                          'rampScheduleId',
                          'scheduleType',
                          'prerequisites',
                          'scheduleRules',
                          'id',
                          'enabled',
                          'type',
                          'value',
                          'config',
                          'sparse',
                          'allEnvironments',
                          'environments',
                          'allProjects',
                          'projects',
                        ].includes(key),
                      ),
                    ),
                  ),
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 10000, {
                            expected: 'a string of at most 10000 characters',
                          }),
                        ).annotate({
                          description:
                            'Short note on why the rule exists (e.g. `Beta testers only`).',
                        }),
                      ),
                      condition: Schema.optionalKey(Schema.String),
                      savedGroups: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              match: Schema.Literals(['all', 'none', 'any']),
                              ids: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['match', 'ids'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      savedGroupTargeting: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              matchType: Schema.Literals(['all', 'any', 'none']),
                              savedGroups: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['matchType', 'savedGroups'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      pendingRamp: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      rampScheduleId: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      scheduleType: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      prerequisites: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'Feature ID' }),
                              condition: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['id', 'condition'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      scheduleRules: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              timestamp: Schema.Union([
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                Schema.Null,
                              ]).annotate({
                                description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                              }),
                              enabled: Schema.Boolean,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['timestamp', 'enabled'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      id: Schema.optionalKey(Schema.String),
                      enabled: Schema.optionalKey(Schema.Boolean),
                      type: Schema.Literal('rollout'),
                      value: Schema.String,
                      config: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                        }),
                      ),
                      sparse: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                        }),
                      ),
                      coverage: Schema.Number,
                      hashAttribute: Schema.String,
                      fallbackAttribute: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
                        }),
                      ),
                      seed: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Optional seed for the hash function; defaults to the rule id',
                        }),
                      ),
                      hashVersion: Schema.optionalKey(
                        Schema.Union([Schema.Literal(1), Schema.Literal(2)]),
                      ),
                      allEnvironments: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'When true the rule applies to all environments (default).',
                        }),
                      ),
                      environments: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                        }),
                      ),
                      allProjects: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                        }),
                      ),
                      projects: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'description',
                          'condition',
                          'savedGroups',
                          'savedGroupTargeting',
                          'pendingRamp',
                          'rampScheduleId',
                          'scheduleType',
                          'prerequisites',
                          'scheduleRules',
                          'id',
                          'enabled',
                          'type',
                          'value',
                          'config',
                          'sparse',
                          'coverage',
                          'hashAttribute',
                          'fallbackAttribute',
                          'seed',
                          'hashVersion',
                          'allEnvironments',
                          'environments',
                          'allProjects',
                          'projects',
                        ].includes(key),
                      ),
                    ),
                  ),
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 10000, {
                            expected: 'a string of at most 10000 characters',
                          }),
                        ).annotate({
                          description:
                            'Short note on why the rule exists (e.g. `Beta testers only`).',
                        }),
                      ),
                      id: Schema.optionalKey(Schema.String),
                      enabled: Schema.optionalKey(Schema.Boolean),
                      type: Schema.Literal('experiment-ref'),
                      condition: Schema.optionalKey(Schema.String),
                      savedGroups: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              match: Schema.Literals(['all', 'none', 'any']),
                              ids: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['match', 'ids'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      savedGroupTargeting: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              matchType: Schema.Literals(['all', 'any', 'none']),
                              savedGroups: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['matchType', 'savedGroups'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      pendingRamp: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      rampScheduleId: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      scheduleType: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      prerequisites: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'Feature ID' }),
                              condition: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['id', 'condition'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      scheduleRules: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              timestamp: Schema.Union([
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                Schema.Null,
                              ]).annotate({
                                description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                              }),
                              enabled: Schema.Boolean,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['timestamp', 'enabled'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      variations: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            value: Schema.String,
                            variationId: Schema.String,
                            config: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description:
                                  'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                              }),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['value', 'variationId', 'config'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      experimentId: Schema.String,
                      sparse: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                        }),
                      ),
                      allEnvironments: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'When true the rule applies to all environments (default).',
                        }),
                      ),
                      environments: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                        }),
                      ),
                      allProjects: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                        }),
                      ),
                      projects: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'description',
                          'id',
                          'enabled',
                          'type',
                          'condition',
                          'savedGroups',
                          'savedGroupTargeting',
                          'pendingRamp',
                          'rampScheduleId',
                          'scheduleType',
                          'prerequisites',
                          'scheduleRules',
                          'variations',
                          'experimentId',
                          'sparse',
                          'allEnvironments',
                          'environments',
                          'allProjects',
                          'projects',
                        ].includes(key),
                      ),
                    ),
                  ),
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 10000, {
                            expected: 'a string of at most 10000 characters',
                          }),
                        ).annotate({
                          description:
                            'Short note on why the rule exists (e.g. `Beta testers only`).',
                        }),
                      ),
                      id: Schema.optionalKey(Schema.String),
                      enabled: Schema.optionalKey(Schema.Boolean),
                      type: Schema.Literal('safe-rollout'),
                      condition: Schema.optionalKey(Schema.String),
                      savedGroups: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              match: Schema.Literals(['all', 'none', 'any']),
                              ids: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['match', 'ids'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      savedGroupTargeting: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              matchType: Schema.Literals(['all', 'any', 'none']),
                              savedGroups: Schema.Array(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['matchType', 'savedGroups'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      pendingRamp: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      rampScheduleId: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      scheduleType: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                        }),
                      ),
                      prerequisites: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'Feature ID' }),
                              condition: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['id', 'condition'].includes(key)),
                            ),
                          ),
                        ),
                      ),
                      scheduleRules: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              timestamp: Schema.Union([
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                Schema.Null,
                              ]).annotate({
                                description: 'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".',
                              }),
                              enabled: Schema.Boolean,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['timestamp', 'enabled'].includes(key),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      controlValue: Schema.String,
                      variationValue: Schema.String,
                      hashAttribute: Schema.String,
                      trackingKey: Schema.optionalKey(Schema.String),
                      seed: Schema.optionalKey(Schema.String),
                      safeRolloutId: Schema.String.annotate({
                        description:
                          'ID of an existing SafeRollout on this feature. Bulk POST/PUT cannot create new safe-rollouts; use POST /v2/features/:id/revisions/:version/rules to create one.',
                      }),
                      status: Schema.optionalKey(
                        Schema.Literals(['running', 'released', 'rolled-back', 'stopped']),
                      ),
                      allEnvironments: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'When true the rule applies to all environments (default).',
                        }),
                      ),
                      environments: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                        }),
                      ),
                      allProjects: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                        }),
                      ),
                      projects: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'description',
                          'id',
                          'enabled',
                          'type',
                          'condition',
                          'savedGroups',
                          'savedGroupTargeting',
                          'pendingRamp',
                          'rampScheduleId',
                          'scheduleType',
                          'prerequisites',
                          'scheduleRules',
                          'controlValue',
                          'variationValue',
                          'hashAttribute',
                          'trackingKey',
                          'seed',
                          'safeRolloutId',
                          'status',
                          'allEnvironments',
                          'environments',
                          'allProjects',
                          'projects',
                        ].includes(key),
                      ),
                    ),
                  ),
                ]),
              ).annotate({
                description:
                  'Replaces all feature rules atomically. Behavior differs from v1: v1 PUT applies per-environment patches, v2 PUT swaps the entire `rules` array in one revision. To preserve existing rules during a partial edit, GET the feature first, mutate the returned `rules` array, and PUT the full array back. Safe-rollout rules round-trip via their `safeRolloutId` (creation requires `POST /v2/features/:id/revisions/:version/rules`).',
              }),
            ),
            environments: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.StructWithRest(
                  Schema.Struct({
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the Feature Flag is enabled in this environment.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['enabled'].includes(key)),
                  ),
                ),
              ).annotate({
                description:
                  'Per-environment enabled state. V2 rules are specified on the top-level `rules` field.',
              }),
            ),
            prerequisites: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Feature IDs. Each feature must evaluate to `true`',
              }),
            ),
            jsonSchema: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Use JSON schema to validate the payload of a JSON-type feature value (enterprise only).',
              }),
            ),
            customFields: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
            holdout: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.String.annotate({ description: 'Holdout ID' }),
                    value: Schema.String.annotate({
                      description:
                        'The feature value assigned to users in the holdout treatment group',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'value'].includes(key)),
                  ),
                ),
                Schema.Null,
              ]).annotate({
                description:
                  'Holdout to assign this feature to. Pass `null` to remove the feature from its current holdout. Omit the field entirely to leave the holdout unchanged.\n',
              }),
            ),
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Comment to record on the revision this update publishes, when it publishes one. Defaults to "Created via REST API".',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipSchemaValidation: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipHooks: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            allowUnscopedRules: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'description',
                'archived',
                'project',
                'targetingAllProjects',
                'targetingProjects',
                'owner',
                'defaultValue',
                'baseConfig',
                'defaultValueConfig',
                'tags',
                'rules',
                'environments',
                'prerequisites',
                'jsonSchema',
                'customFields',
                'holdout',
                'comment',
                'ignoreWarnings',
                'skipSchemaValidation',
                'skipHooks',
                'allowUnscopedRules',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      deletedId: Schema.String.annotate({
                        description: 'The ID of the deleted feature',
                        jsonSchemaExamples: ['feature-123'],
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['deletedId'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The id of the requested resource' }),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      feature: FeatureV2Schema,
                      bypassedGates: Schema.optionalKey(
                        Schema.Array(BypassedGatesSchema).annotate({
                          description:
                            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['feature', 'bypassedGates'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The id of the requested resource' }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            reason: Schema.optionalKey(Schema.String),
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Comment to record on the revision this toggle publishes, when it changes any environment. Defaults to "Created via REST API". (`reason` is recorded in the audit log only.)',
              }),
            ),
            environments: Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.Literal(true),
                Schema.Literal(false),
                Schema.Literal('true'),
                Schema.Literal('false'),
                Schema.Literal('1'),
                Schema.Literal('0'),
                Schema.Literal(1),
                Schema.Literal(0),
                Schema.Literal(''),
              ]),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['reason', 'comment', 'environments'].includes(key)),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      feature: FeatureV2Schema,
                      bypassedGates: Schema.optionalKey(
                        Schema.Array(BypassedGatesSchema).annotate({
                          description:
                            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['feature', 'bypassedGates'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The id of the requested resource' }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            revision: Schema.Number,
            comment: Schema.optionalKey(Schema.String),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipSchemaValidation: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipHooks: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'revision',
                'comment',
                'ignoreWarnings',
                'skipSchemaValidation',
                'skipHooks',
              ].includes(key),
            ),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by project id' }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      features: Schema.Record(
                        Schema.String,
                        Schema.StructWithRest(
                          Schema.Struct({
                            featureId: Schema.String,
                            isStale: Schema.Boolean,
                            staleReason: Schema.Union([
                              Schema.Literals([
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
                              Schema.Null,
                            ]),
                            neverStale: Schema.Boolean,
                            staleByEnv: Schema.optionalKey(
                              Schema.Record(
                                Schema.String,
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    isStale: Schema.Boolean,
                                    reason: Schema.Union([
                                      Schema.Literals([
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
                                      Schema.Null,
                                    ]),
                                    evaluatesTo: Schema.optionalKey(Schema.String),
                                    tempRollout: Schema.optionalKey(
                                      Schema.Literals(['temp-rollout', 'old-temp-rollout']),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['isStale', 'reason', 'evaluatesTo', 'tempRollout'].includes(
                                        key,
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'featureId',
                                'isStale',
                                'staleReason',
                                'neverStale',
                                'staleByEnv',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Map of feature ID to stale status. Only requested features that were found and readable are included.',
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['features'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      revisions: Schema.Array(FeatureRevisionV2Schema),
                      limit: Schema.Number.check(Schema.isInt()),
                      offset: Schema.Number.check(Schema.isInt()),
                      count: Schema.Number.check(Schema.isInt()),
                      total: Schema.Number.check(Schema.isInt()),
                      hasMore: Schema.Boolean,
                      nextOffset: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'revisions',
                          'limit',
                          'offset',
                          'count',
                          'total',
                          'hasMore',
                          'nextOffset',
                        ].includes(key),
                      ),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ description: 'The number of items to return' }),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({
              description: 'How many items to skip (use in conjunction with limit for pagination)',
            }),
          skipPagination: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
            }),
          featureId: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]).annotate({
              description:
                'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
            }),
          ),
          author: Schema.optionalKey(Schema.String),
          mine: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'If true, return only revisions authored by or contributed to by the calling user.',
              }),
          ),
          archived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Whether to include revisions for archived features. Defaults to `false` (non-archived features only). Pass `true` to include revisions for archived features alongside non-archived ones.',
              }),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      revisions: Schema.Array(FeatureRevisionV2Schema),
                      limit: Schema.Number.check(Schema.isInt()),
                      offset: Schema.Number.check(Schema.isInt()),
                      count: Schema.Number.check(Schema.isInt()),
                      total: Schema.Number.check(Schema.isInt()),
                      hasMore: Schema.Boolean,
                      nextOffset: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'revisions',
                          'limit',
                          'offset',
                          'count',
                          'total',
                          'hasMore',
                          'nextOffset',
                        ].includes(key),
                      ),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The id of the requested resource' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ description: 'The number of items to return' }),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({
              description: 'How many items to skip (use in conjunction with limit for pagination)',
            }),
          skipPagination: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
            }),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]).annotate({
              description:
                'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
            }),
          ),
          author: Schema.optionalKey(Schema.String),
          mine: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If true, return only revisions authored by or contributed to by the calling user. Needs a personal access token, or an organization API key that assumes a named member's role. Mutually exclusive with `author`.",
              }),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          overrideDraftLimit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'If the organization caps concurrent drafts per feature (`maxConcurrentDrafts` setting), requests at or over the cap are rejected with a 409. Pass `true` to create the draft anyway. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Markdown. What changed and why, for reviewers.',
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Short draft title (e.g. `Enable for beta testers`).',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['comment', 'title', 'ignoreWarnings'].includes(key)),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mine: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'If true, return only the most recent active draft authored by or contributed to by the calling user.',
              }),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]).annotate({
              description:
                'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
            }),
          ),
          author: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter to drafts created by this user (userId).',
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        diff: Schema.StructWithRest(
                          Schema.Struct({
                            name: Schema.String.annotate({ description: 'The feature key.' }),
                            type: Schema.Literal('feature'),
                            from: Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Version number this revision was diffed against (the before).',
                            }),
                            to: Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Version number being diffed (the after).',
                            }),
                            changes: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  field: Schema.String,
                                  change: Schema.Literals(['added', 'removed', 'modified']),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.entries(input).every(
                                    ([key, value]) =>
                                      ['field', 'change'].includes(key) ||
                                      Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                                  ),
                                ),
                              ),
                            ),
                            supplemental: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    name: Schema.String,
                                    type: Schema.String,
                                    change: Schema.Literals(['added', 'removed', 'modified']),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.entries(input).every(
                                      ([key, value]) =>
                                        ['name', 'type', 'change'].includes(key) ||
                                        Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['name', 'type', 'from', 'to', 'changes', 'supplemental'].includes(
                                key,
                              ),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['diff'].includes(key)),
                      ),
                    ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        diff: Schema.StructWithRest(
                          Schema.Struct({
                            name: Schema.String.annotate({ description: 'The feature key.' }),
                            type: Schema.Literal('feature'),
                            from: Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Version number this revision was diffed against (the before).',
                            }),
                            to: Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Version number being diffed (the after).',
                            }),
                            before: Schema.Record(Schema.String, Schema.Unknown),
                            after: Schema.Record(Schema.String, Schema.Unknown),
                            supplemental: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    name: Schema.String,
                                    type: Schema.String,
                                    before: Schema.optionalKey(
                                      Schema.Union([Schema.Unknown, Schema.Null]),
                                    ),
                                    after: Schema.optionalKey(
                                      Schema.Union([Schema.Unknown, Schema.Null]),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['name', 'type', 'before', 'after'].includes(key),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'name',
                                'type',
                                'from',
                                'to',
                                'before',
                                'after',
                                'supplemental',
                              ].includes(key),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['diff'].includes(key)),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(
            Schema.Literals(['minimal', 'full']).annotate({
              description:
                '`minimal` (default) returns only what changed, with id-keyed arrays bucketed into added/removed/modified items. `full` returns the complete before/after content of the revision.',
            }),
          ),
          base: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('baseVersion'),
              Schema.Literal('live'),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ]).annotate({
              description:
                "Compare against: `baseVersion` (default — the revision's own `baseVersion`, matches the in-app review view), `live` (the currently-live revision), or an integer version (an arbitrary historical revision).",
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Union([
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
            Schema.Literal('new'),
          ]),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Markdown. What changed and why, for reviewers.',
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Short draft title (e.g. `Enable for beta testers`).',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
              }),
            ),
            owner: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
              }),
            ),
            project: Schema.optionalKey(Schema.String),
            targetingAllProjects: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Stage delivering this feature to every project. Requires the `targetFeatures` permission unscoped to any project.',
              }),
            ),
            targetingProjects: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'Stage the secondary project IDs this feature is delivered to. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project.',
              }),
            ),
            tags: Schema.optionalKey(Schema.Array(Schema.String)),
            neverStale: Schema.optionalKey(Schema.Boolean),
            customFields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            jsonSchema: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  schemaType: Schema.Literals(['schema', 'simple']),
                  schema: Schema.String,
                  simple: Schema.StructWithRest(
                    Schema.Struct({
                      type: Schema.Literals(['object', 'object[]', 'primitive', 'primitive[]']),
                      fields: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            key: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length <= 64, {
                                expected: 'a string of at most 64 characters',
                              }),
                            ),
                            type: Schema.Literals(['integer', 'float', 'string', 'boolean']),
                            required: Schema.Boolean,
                            default: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length <= 256, {
                                expected: 'a string of at most 256 characters',
                              }),
                            ),
                            description: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length <= 10000, {
                                expected: 'a string of at most 10000 characters',
                              }),
                            ),
                            enum: Schema.Array(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 256, {
                                  expected: 'a string of at most 256 characters',
                                }),
                              ),
                            ).check(Schema.isMaxLength(256)),
                            min: Schema.optionalKey(Schema.Number),
                            max: Schema.optionalKey(Schema.Number),
                            nullable: Schema.optionalKey(Schema.Boolean),
                            jsonSchema: Schema.optionalKey(Schema.String),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'key',
                                'type',
                                'required',
                                'default',
                                'description',
                                'enum',
                                'min',
                                'max',
                                'nullable',
                                'jsonSchema',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      additionalProperties: Schema.optionalKey(Schema.Boolean),
                      invariants: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 128, {
                                  expected: 'a string of at most 128 characters',
                                }),
                              ),
                              rule: Schema.String,
                              message: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 10000, {
                                  expected: 'a string of at most 10000 characters',
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['name', 'rule', 'message'].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['type', 'fields', 'additionalProperties', 'invariants'].includes(key),
                      ),
                    ),
                  ),
                  enabled: Schema.Boolean,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['schemaType', 'schema', 'simple', 'enabled'].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    "Validation schema to stage on the draft. The server sets `date`, so don't send it.",
                }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'comment',
                'title',
                'description',
                'owner',
                'project',
                'targetingAllProjects',
                'targetingProjects',
                'tags',
                'neverStale',
                'customFields',
                'jsonSchema',
                'ignoreWarnings',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Union([
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
            Schema.Literal('new'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skipSchemaValidation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Deprecated — pass `skipSchemaValidation` in the request body instead.',
                jsonSchemaDeprecated: true,
              }),
          ),
          ignoreWarnings: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
                jsonSchemaDeprecated: true,
              }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            defaultValue: Schema.String.annotate({
              description:
                'New default value. In Config mode (feature has `baseConfig`), the default must be exactly a config with no overrides: send `"{}"` to use `baseConfig`, or set `defaultValueConfig` to point at a descendant.',
            }),
            defaultValueConfig: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  "Key of a config within the feature's `baseConfig` family that the default value resolves to (the base itself or a descendant). The default is exactly that config with no overrides; pass `null` to use `baseConfig`. Do not embed `@config:` in `defaultValue` — use this field.",
              }),
            ),
            revisionTitle: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            revisionComment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipSchemaValidation: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipHooks: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'defaultValue',
                'defaultValueConfig',
                'revisionTitle',
                'revisionComment',
                'ignoreWarnings',
                'skipSchemaValidation',
                'skipHooks',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Union([
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
            Schema.Literal('new'),
          ]),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            prerequisites: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String.annotate({ description: 'ID of a boolean feature flag' }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id'].includes(key)),
                ),
              ),
            ).annotate({
              description:
                'List of prerequisite boolean flags. When any prerequisite flag is off for a user, this flag returns its defaultValue for that user.',
            }),
            revisionTitle: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            revisionComment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['prerequisites', 'revisionTitle', 'revisionComment', 'ignoreWarnings'].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Union([
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
            Schema.Literal('new'),
          ]),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            holdout: Schema.Union([
              Schema.StructWithRest(Schema.Struct({ id: Schema.String, value: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'value'].includes(key)),
                ),
              ),
              Schema.Null,
            ]),
            revisionTitle: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            revisionComment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['holdout', 'revisionTitle', 'revisionComment', 'ignoreWarnings'].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Union([
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
            Schema.Literal('new'),
          ]),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            archived: Schema.Boolean,
            revisionTitle: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            revisionComment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['archived', 'revisionTitle', 'revisionComment', 'ignoreWarnings'].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Union([
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
            Schema.Literal('new'),
          ]),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            environment: Schema.String,
            enabled: Schema.Boolean,
            revisionTitle: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            revisionComment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'environment',
                'enabled',
                'revisionTitle',
                'revisionComment',
                'ignoreWarnings',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.String,
                    code: Schema.Literal('unscoped_rule'),
                    details: ApiErrorUnscopedRuleDetailsSchema,
                  }).annotate({
                    description:
                      "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Union([
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
            Schema.Literal('new'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skipSchemaValidation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Deprecated — pass `skipSchemaValidation` in the request body instead.',
                jsonSchemaDeprecated: true,
              }),
          ),
          ignoreWarnings: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
                jsonSchemaDeprecated: true,
              }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            rule: Schema.Union([TargetingRuleSchema, ExperimentRuleSchema, SafeRolloutRuleSchema]),
            rampSchedule: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.optionalKey(Schema.String),
                  templateId: Schema.optionalKey(Schema.String),
                  startActions: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          targetType: Schema.optionalKey(Schema.Literal('feature-rule')),
                          targetId: Schema.optionalKey(Schema.String),
                          patch: Schema.StructWithRest(
                            Schema.Struct({
                              ruleId: Schema.optionalKey(Schema.String),
                              coverage: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(1),
                                  ),
                                  Schema.Null,
                                ]).annotate({
                                  description:
                                    'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                }),
                              ),
                              condition: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              savedGroups: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        match: Schema.Literals(['all', 'none', 'any']),
                                        ids: Schema.Array(Schema.String),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['match', 'ids'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                  Schema.Null,
                                ]),
                              ),
                              prerequisites: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        id: Schema.String,
                                        condition: Schema.String,
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['id', 'condition'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                  Schema.Null,
                                ]),
                              ),
                              allEnvironments: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                              environments: Schema.optionalKey(
                                Schema.Union([Schema.Array(Schema.String), Schema.Null]),
                              ),
                              force: Schema.optionalKey(
                                Schema.Unknown.annotate({
                                  description:
                                    'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                }),
                              ),
                              enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                              hashAttribute: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description:
                                    'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                                }),
                              ),
                              seed: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description:
                                    'Hash seed for a promoted force rule. Defaults to the rule id.',
                                }),
                              ),
                              hashVersion: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Union([Schema.Literal(1), Schema.Literal(2)]),
                                  Schema.Null,
                                ]).annotate({
                                  description:
                                    'Hash algorithm version for a promoted force rule. Defaults to 2.',
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'ruleId',
                                  'coverage',
                                  'condition',
                                  'savedGroups',
                                  'prerequisites',
                                  'allEnvironments',
                                  'environments',
                                  'force',
                                  'enabled',
                                  'hashAttribute',
                                  'seed',
                                  'hashVersion',
                                ].includes(key),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetType', 'targetId', 'patch'].includes(key),
                          ),
                        ),
                      ),
                    ),
                  ),
                  steps: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Union([
                            Schema.Number.check(Schema.isGreaterThan(0)),
                            Schema.Null,
                          ]),
                          actions: Schema.optionalKey(
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  targetType: Schema.optionalKey(Schema.Literal('feature-rule')),
                                  targetId: Schema.optionalKey(Schema.String),
                                  patch: Schema.StructWithRest(
                                    Schema.Struct({
                                      ruleId: Schema.optionalKey(Schema.String),
                                      coverage: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Number.check(
                                            Schema.isGreaterThanOrEqualTo(0),
                                            Schema.isLessThanOrEqualTo(1),
                                          ),
                                          Schema.Null,
                                        ]).annotate({
                                          description:
                                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                        }),
                                      ),
                                      condition: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                      savedGroups: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Array(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                match: Schema.Literals(['all', 'none', 'any']),
                                                ids: Schema.Array(Schema.String),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            ).check(
                                              Schema.makeFilter((input) =>
                                                Object.keys(input).every((key) =>
                                                  ['match', 'ids'].includes(key),
                                                ),
                                              ),
                                            ),
                                          ),
                                          Schema.Null,
                                        ]),
                                      ),
                                      prerequisites: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Array(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                id: Schema.String,
                                                condition: Schema.String,
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            ).check(
                                              Schema.makeFilter((input) =>
                                                Object.keys(input).every((key) =>
                                                  ['id', 'condition'].includes(key),
                                                ),
                                              ),
                                            ),
                                          ),
                                          Schema.Null,
                                        ]),
                                      ),
                                      allEnvironments: Schema.optionalKey(
                                        Schema.NullOr(Schema.Boolean),
                                      ),
                                      environments: Schema.optionalKey(
                                        Schema.Union([Schema.Array(Schema.String), Schema.Null]),
                                      ),
                                      force: Schema.optionalKey(
                                        Schema.Unknown.annotate({
                                          description:
                                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                        }),
                                      ),
                                      enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'ruleId',
                                          'coverage',
                                          'condition',
                                          'savedGroups',
                                          'prerequisites',
                                          'allEnvironments',
                                          'environments',
                                          'force',
                                          'enabled',
                                        ].includes(key),
                                      ),
                                    ),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['targetType', 'targetId', 'patch'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          approvalNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          monitored: Schema.optionalKey(Schema.Boolean),
                          holdConditions: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                minSampleSize: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)),
                                ),
                                requiresApproval: Schema.optionalKey(Schema.Boolean),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['minSampleSize', 'requiresApproval'].includes(key),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'interval',
                              'actions',
                              'approvalNotes',
                              'monitored',
                              'holdConditions',
                            ].includes(key),
                          ),
                        ),
                      ),
                    ),
                  ),
                  endActions: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          targetType: Schema.optionalKey(Schema.Literal('feature-rule')),
                          targetId: Schema.optionalKey(Schema.String),
                          patch: Schema.StructWithRest(
                            Schema.Struct({
                              ruleId: Schema.optionalKey(Schema.String),
                              coverage: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(1),
                                  ),
                                  Schema.Null,
                                ]).annotate({
                                  description:
                                    'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                }),
                              ),
                              condition: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              savedGroups: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        match: Schema.Literals(['all', 'none', 'any']),
                                        ids: Schema.Array(Schema.String),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['match', 'ids'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                  Schema.Null,
                                ]),
                              ),
                              prerequisites: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        id: Schema.String,
                                        condition: Schema.String,
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['id', 'condition'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                  Schema.Null,
                                ]),
                              ),
                              allEnvironments: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                              environments: Schema.optionalKey(
                                Schema.Union([Schema.Array(Schema.String), Schema.Null]),
                              ),
                              force: Schema.optionalKey(
                                Schema.Unknown.annotate({
                                  description:
                                    'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                }),
                              ),
                              enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'ruleId',
                                  'coverage',
                                  'condition',
                                  'savedGroups',
                                  'prerequisites',
                                  'allEnvironments',
                                  'environments',
                                  'force',
                                  'enabled',
                                ].includes(key),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetType', 'targetId', 'patch'].includes(key),
                          ),
                        ),
                      ),
                    ),
                  ),
                  startDate: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      Schema.Null,
                    ]).annotate({
                      description:
                        'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                    }),
                  ),
                  cutoffDate: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      Schema.Null,
                    ]).annotate({
                      description:
                        'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                    }),
                  ),
                  monitoringConfig: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        datasourceId: Schema.String,
                        guardrailMetricIds: Schema.Array(Schema.String).check(
                          Schema.isMinLength(1),
                        ),
                        signalMetricIds: Schema.optionalKey(Schema.Array(Schema.String)),
                        updateScheduleMinutes: Schema.optionalKey(
                          Schema.Union([
                            Schema.Number.check(Schema.isGreaterThanOrEqualTo(10)),
                            Schema.Null,
                          ]),
                        ),
                        monitoringMode: Schema.optionalKey(Schema.Literals(['auto', 'manual'])),
                        autoUpdate: Schema.optionalKey(Schema.Boolean),
                        srmAction: Schema.optionalKey(
                          Schema.Literals(['rollback', 'hold', 'warn']),
                        ),
                        noTrafficAction: Schema.optionalKey(
                          Schema.Literals(['rollback', 'hold', 'warn']),
                        ),
                        noTrafficGracePeriodHours: Schema.optionalKey(
                          Schema.Union([
                            Schema.Number.check(Schema.isGreaterThan(0)),
                            Schema.Null,
                          ]).annotate({
                            description:
                              'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                          }),
                        ),
                        multipleExposureAction: Schema.optionalKey(
                          Schema.Literals(['rollback', 'hold', 'warn']),
                        ),
                        exposureQuery: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.String.annotate({
                                description:
                                  "The ID of one of the data source's assignment queries.",
                              }),
                              identifierType: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description:
                                    "The identifier type to analyze on, which the query must declare. Required when selecting a different assignment query that declares several. Otherwise defaults to the current identifier type, or the query's only one. Null is treated as omitted, so a response's value can be sent back.",
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['id', 'identifierType'].includes(key),
                                ),
                              ),
                            )
                            .annotate({
                              description:
                                'The assignment query, grouping its ID with the identifier type analyzed on. Mutually exclusive with the deprecated `exposureQueryId`.',
                            }),
                        ),
                        exposureQueryId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Deprecated: use `exposureQuery`. Rejected when selecting a different assignment query that declares several identifier types; set `exposureQuery.identifierType` instead.',
                            jsonSchemaDeprecated: true,
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'datasourceId',
                            'guardrailMetricIds',
                            'signalMetricIds',
                            'updateScheduleMinutes',
                            'monitoringMode',
                            'autoUpdate',
                            'srmAction',
                            'noTrafficAction',
                            'noTrafficGracePeriodHours',
                            'multipleExposureAction',
                            'exposureQuery',
                            'exposureQueryId',
                          ].includes(key),
                        ),
                      ),
                    ),
                  ),
                  lockdownConfig: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({ mode: Schema.Literals(['none', 'locked']) }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['mode'].includes(key)),
                      ),
                    ),
                  ),
                  requiresStartApproval: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'name',
                        'templateId',
                        'startActions',
                        'steps',
                        'endActions',
                        'startDate',
                        'cutoffDate',
                        'monitoringConfig',
                        'lockdownConfig',
                        'requiresStartApproval',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Multi-step ramp schedule for force/rollout rules. Not supported for experiment-ref or safe-rollout rules. Mutually exclusive with `schedule`.',
                }),
            ),
            schedule: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  startDate: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      Schema.Null,
                    ]).annotate({
                      description:
                        'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Rule is enabled at this time.',
                    }),
                  ),
                  endDate: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      Schema.Null,
                    ]).annotate({
                      description:
                        'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". Rule is disabled at this time.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['startDate', 'endDate'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    'Simple start/end date window. For force/rollout rules this creates a standalone ramp action; for experiment-ref/safe-rollout rules this sets legacy schedule fields on the rule. Mutually exclusive with `rampSchedule`.',
                }),
            ),
            revisionTitle: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            revisionComment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipSchemaValidation: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipHooks: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            allowUnscopedRules: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'rule',
                'rampSchedule',
                'schedule',
                'revisionTitle',
                'revisionComment',
                'ignoreWarnings',
                'skipSchemaValidation',
                'skipHooks',
                'allowUnscopedRules',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.String,
                    code: Schema.Literal('unscoped_rule'),
                    details: ApiErrorUnscopedRuleDetailsSchema,
                  }).annotate({
                    description:
                      "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Union([
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
            Schema.Literal('new'),
          ]),
          ruleId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skipSchemaValidation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Deprecated — pass `skipSchemaValidation` in the request body instead.',
                jsonSchemaDeprecated: true,
              }),
          ),
          ignoreWarnings: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
                jsonSchemaDeprecated: true,
              }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            rule: Schema.StructWithRest(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Short note on why the rule exists (e.g. `Beta testers only`).',
                  }),
                ),
                enabled: Schema.optionalKey(Schema.Boolean),
                condition: Schema.optionalKey(Schema.String),
                savedGroups: Schema.optionalKey(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        match: Schema.Literals(['all', 'none', 'any']),
                        ids: Schema.Array(Schema.String),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['match', 'ids'].includes(key)),
                      ),
                    ),
                  ),
                ),
                prerequisites: Schema.optionalKey(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({ id: Schema.String, condition: Schema.String }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['id', 'condition'].includes(key)),
                      ),
                    ),
                  ),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['force', 'rollout', 'experiment-ref', 'safe-rollout']),
                ),
                value: Schema.optionalKey(Schema.String),
                config: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Force/rollout rules only. Key of a config to back the value (or null to detach). When set, `value` is a JSON override patch merged on top of the config. Omit to leave the existing config backing unchanged.',
                  }),
                ),
                sparse: Schema.optionalKey(Schema.Boolean),
                coverage: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                ),
                hashAttribute: Schema.optionalKey(Schema.String),
                fallbackAttribute: Schema.optionalKey(Schema.String),
                seed: Schema.optionalKey(Schema.String),
                hashVersion: Schema.optionalKey(
                  Schema.Union([Schema.Literal(1), Schema.Literal(2)]),
                ),
                experimentId: Schema.optionalKey(Schema.String),
                variations: Schema.optionalKey(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        variationId: Schema.String,
                        value: Schema.String,
                        config: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description:
                              'Key of a config to back this variation value (or null to detach). When set, `value` is a JSON override patch merged on top of the config.',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['variationId', 'value', 'config'].includes(key),
                        ),
                      ),
                    ),
                  ),
                ),
                controlValue: Schema.optionalKey(Schema.String),
                variationValue: Schema.optionalKey(Schema.String),
                allEnvironments: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Omit both scope fields to keep the current scope.',
                  }),
                ),
                environments: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Environment IDs the rule applies to. Ignored when allEnvironments is true.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'description',
                    'enabled',
                    'condition',
                    'savedGroups',
                    'prerequisites',
                    'type',
                    'value',
                    'config',
                    'sparse',
                    'coverage',
                    'hashAttribute',
                    'fallbackAttribute',
                    'seed',
                    'hashVersion',
                    'experimentId',
                    'variations',
                    'controlValue',
                    'variationValue',
                    'allEnvironments',
                    'environments',
                  ].includes(key),
                ),
              ),
            ),
            rampSchedule: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.optionalKey(Schema.String),
                  templateId: Schema.optionalKey(Schema.String),
                  startActions: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          targetType: Schema.optionalKey(Schema.Literal('feature-rule')),
                          targetId: Schema.optionalKey(Schema.String),
                          patch: Schema.StructWithRest(
                            Schema.Struct({
                              ruleId: Schema.optionalKey(Schema.String),
                              coverage: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(1),
                                  ),
                                  Schema.Null,
                                ]).annotate({
                                  description:
                                    'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                }),
                              ),
                              condition: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              savedGroups: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        match: Schema.Literals(['all', 'none', 'any']),
                                        ids: Schema.Array(Schema.String),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['match', 'ids'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                  Schema.Null,
                                ]),
                              ),
                              prerequisites: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        id: Schema.String,
                                        condition: Schema.String,
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['id', 'condition'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                  Schema.Null,
                                ]),
                              ),
                              allEnvironments: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                              environments: Schema.optionalKey(
                                Schema.Union([Schema.Array(Schema.String), Schema.Null]),
                              ),
                              force: Schema.optionalKey(
                                Schema.Unknown.annotate({
                                  description:
                                    'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                }),
                              ),
                              enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                              hashAttribute: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description:
                                    'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                                }),
                              ),
                              seed: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description:
                                    'Hash seed for a promoted force rule. Defaults to the rule id.',
                                }),
                              ),
                              hashVersion: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Union([Schema.Literal(1), Schema.Literal(2)]),
                                  Schema.Null,
                                ]).annotate({
                                  description:
                                    'Hash algorithm version for a promoted force rule. Defaults to 2.',
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'ruleId',
                                  'coverage',
                                  'condition',
                                  'savedGroups',
                                  'prerequisites',
                                  'allEnvironments',
                                  'environments',
                                  'force',
                                  'enabled',
                                  'hashAttribute',
                                  'seed',
                                  'hashVersion',
                                ].includes(key),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetType', 'targetId', 'patch'].includes(key),
                          ),
                        ),
                      ),
                    ),
                  ),
                  steps: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Union([
                            Schema.Number.check(Schema.isGreaterThan(0)),
                            Schema.Null,
                          ]),
                          actions: Schema.optionalKey(
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  targetType: Schema.optionalKey(Schema.Literal('feature-rule')),
                                  targetId: Schema.optionalKey(Schema.String),
                                  patch: Schema.StructWithRest(
                                    Schema.Struct({
                                      ruleId: Schema.optionalKey(Schema.String),
                                      coverage: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Number.check(
                                            Schema.isGreaterThanOrEqualTo(0),
                                            Schema.isLessThanOrEqualTo(1),
                                          ),
                                          Schema.Null,
                                        ]).annotate({
                                          description:
                                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                        }),
                                      ),
                                      condition: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                      savedGroups: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Array(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                match: Schema.Literals(['all', 'none', 'any']),
                                                ids: Schema.Array(Schema.String),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            ).check(
                                              Schema.makeFilter((input) =>
                                                Object.keys(input).every((key) =>
                                                  ['match', 'ids'].includes(key),
                                                ),
                                              ),
                                            ),
                                          ),
                                          Schema.Null,
                                        ]),
                                      ),
                                      prerequisites: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Array(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                id: Schema.String,
                                                condition: Schema.String,
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            ).check(
                                              Schema.makeFilter((input) =>
                                                Object.keys(input).every((key) =>
                                                  ['id', 'condition'].includes(key),
                                                ),
                                              ),
                                            ),
                                          ),
                                          Schema.Null,
                                        ]),
                                      ),
                                      allEnvironments: Schema.optionalKey(
                                        Schema.NullOr(Schema.Boolean),
                                      ),
                                      environments: Schema.optionalKey(
                                        Schema.Union([Schema.Array(Schema.String), Schema.Null]),
                                      ),
                                      force: Schema.optionalKey(
                                        Schema.Unknown.annotate({
                                          description:
                                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                        }),
                                      ),
                                      enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'ruleId',
                                          'coverage',
                                          'condition',
                                          'savedGroups',
                                          'prerequisites',
                                          'allEnvironments',
                                          'environments',
                                          'force',
                                          'enabled',
                                        ].includes(key),
                                      ),
                                    ),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['targetType', 'targetId', 'patch'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          approvalNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          monitored: Schema.optionalKey(Schema.Boolean),
                          holdConditions: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                minSampleSize: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)),
                                ),
                                requiresApproval: Schema.optionalKey(Schema.Boolean),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['minSampleSize', 'requiresApproval'].includes(key),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'interval',
                              'actions',
                              'approvalNotes',
                              'monitored',
                              'holdConditions',
                            ].includes(key),
                          ),
                        ),
                      ),
                    ),
                  ),
                  endActions: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          targetType: Schema.optionalKey(Schema.Literal('feature-rule')),
                          targetId: Schema.optionalKey(Schema.String),
                          patch: Schema.StructWithRest(
                            Schema.Struct({
                              ruleId: Schema.optionalKey(Schema.String),
                              coverage: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(1),
                                  ),
                                  Schema.Null,
                                ]).annotate({
                                  description:
                                    'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                }),
                              ),
                              condition: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              savedGroups: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        match: Schema.Literals(['all', 'none', 'any']),
                                        ids: Schema.Array(Schema.String),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['match', 'ids'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                  Schema.Null,
                                ]),
                              ),
                              prerequisites: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        id: Schema.String,
                                        condition: Schema.String,
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['id', 'condition'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                  Schema.Null,
                                ]),
                              ),
                              allEnvironments: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                              environments: Schema.optionalKey(
                                Schema.Union([Schema.Array(Schema.String), Schema.Null]),
                              ),
                              force: Schema.optionalKey(
                                Schema.Unknown.annotate({
                                  description:
                                    'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                }),
                              ),
                              enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'ruleId',
                                  'coverage',
                                  'condition',
                                  'savedGroups',
                                  'prerequisites',
                                  'allEnvironments',
                                  'environments',
                                  'force',
                                  'enabled',
                                ].includes(key),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetType', 'targetId', 'patch'].includes(key),
                          ),
                        ),
                      ),
                    ),
                  ),
                  startDate: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      Schema.Null,
                    ]).annotate({
                      description:
                        'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                    }),
                  ),
                  cutoffDate: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      Schema.Null,
                    ]).annotate({
                      description:
                        'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                    }),
                  ),
                  monitoringConfig: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        datasourceId: Schema.String,
                        guardrailMetricIds: Schema.Array(Schema.String).check(
                          Schema.isMinLength(1),
                        ),
                        signalMetricIds: Schema.optionalKey(Schema.Array(Schema.String)),
                        updateScheduleMinutes: Schema.optionalKey(
                          Schema.Union([
                            Schema.Number.check(Schema.isGreaterThanOrEqualTo(10)),
                            Schema.Null,
                          ]),
                        ),
                        monitoringMode: Schema.optionalKey(Schema.Literals(['auto', 'manual'])),
                        autoUpdate: Schema.optionalKey(Schema.Boolean),
                        srmAction: Schema.optionalKey(
                          Schema.Literals(['rollback', 'hold', 'warn']),
                        ),
                        noTrafficAction: Schema.optionalKey(
                          Schema.Literals(['rollback', 'hold', 'warn']),
                        ),
                        noTrafficGracePeriodHours: Schema.optionalKey(
                          Schema.Union([
                            Schema.Number.check(Schema.isGreaterThan(0)),
                            Schema.Null,
                          ]).annotate({
                            description:
                              'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                          }),
                        ),
                        multipleExposureAction: Schema.optionalKey(
                          Schema.Literals(['rollback', 'hold', 'warn']),
                        ),
                        exposureQuery: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.String.annotate({
                                description:
                                  "The ID of one of the data source's assignment queries.",
                              }),
                              identifierType: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description:
                                    "The identifier type to analyze on, which the query must declare. Required when selecting a different assignment query that declares several. Otherwise defaults to the current identifier type, or the query's only one. Null is treated as omitted, so a response's value can be sent back.",
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['id', 'identifierType'].includes(key),
                                ),
                              ),
                            )
                            .annotate({
                              description:
                                'The assignment query, grouping its ID with the identifier type analyzed on. Mutually exclusive with the deprecated `exposureQueryId`.',
                            }),
                        ),
                        exposureQueryId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Deprecated: use `exposureQuery`. Rejected when selecting a different assignment query that declares several identifier types; set `exposureQuery.identifierType` instead.',
                            jsonSchemaDeprecated: true,
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'datasourceId',
                            'guardrailMetricIds',
                            'signalMetricIds',
                            'updateScheduleMinutes',
                            'monitoringMode',
                            'autoUpdate',
                            'srmAction',
                            'noTrafficAction',
                            'noTrafficGracePeriodHours',
                            'multipleExposureAction',
                            'exposureQuery',
                            'exposureQueryId',
                          ].includes(key),
                        ),
                      ),
                    ),
                  ),
                  lockdownConfig: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({ mode: Schema.Literals(['none', 'locked']) }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['mode'].includes(key)),
                      ),
                    ),
                  ),
                  requiresStartApproval: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'name',
                        'templateId',
                        'startActions',
                        'steps',
                        'endActions',
                        'startDate',
                        'cutoffDate',
                        'monitoringConfig',
                        'lockdownConfig',
                        'requiresStartApproval',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Multi-step ramp schedule for force/rollout rules. Not supported for experiment-ref or safe-rollout rules. Mutually exclusive with `schedule`.',
                }),
            ),
            schedule: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  startDate: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      Schema.Null,
                    ]).annotate({
                      description:
                        'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Rule is enabled at this time.',
                    }),
                  ),
                  endDate: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      Schema.Null,
                    ]).annotate({
                      description:
                        'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". Rule is disabled at this time.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['startDate', 'endDate'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    'Simple start/end date window. For force/rollout rules this manages a standalone ramp action; for experiment-ref/safe-rollout rules this updates legacy schedule fields on the rule. Mutually exclusive with `rampSchedule`.',
                }),
            ),
            revisionTitle: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            revisionComment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipSchemaValidation: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipHooks: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            allowUnscopedRules: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'rule',
                'rampSchedule',
                'schedule',
                'revisionTitle',
                'revisionComment',
                'ignoreWarnings',
                'skipSchemaValidation',
                'skipHooks',
                'allowUnscopedRules',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Union([
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
            Schema.Literal('new'),
          ]),
          ruleId: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            revisionTitle: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            revisionComment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['revisionTitle', 'revisionComment', 'ignoreWarnings'].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Union([
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
            Schema.Literal('new'),
          ]),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            ruleIds: Schema.Array(Schema.String),
            revisionTitle: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            revisionComment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['ruleIds', 'revisionTitle', 'revisionComment', 'ignoreWarnings'].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      revision: FeatureRevisionV2Schema,
                      warnings: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Non-fatal advisories about how the request was interpreted.',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision', 'warnings'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Union([
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
            Schema.Literal('new'),
          ]),
          ruleId: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            templateId: Schema.optionalKey(Schema.String),
            startActions: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    targetType: Schema.optionalKey(Schema.Literal('feature-rule')),
                    targetId: Schema.optionalKey(Schema.String),
                    patch: Schema.StructWithRest(
                      Schema.Struct({
                        ruleId: Schema.optionalKey(Schema.String),
                        coverage: Schema.optionalKey(
                          Schema.Union([
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                            Schema.Null,
                          ]).annotate({
                            description:
                              'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          }),
                        ),
                        condition: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        savedGroups: Schema.optionalKey(
                          Schema.Union([
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  match: Schema.Literals(['all', 'none', 'any']),
                                  ids: Schema.Array(Schema.String),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) => ['match', 'ids'].includes(key)),
                                ),
                              ),
                            ),
                            Schema.Null,
                          ]),
                        ),
                        prerequisites: Schema.optionalKey(
                          Schema.Union([
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({ id: Schema.String, condition: Schema.String }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['id', 'condition'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            Schema.Null,
                          ]),
                        ),
                        allEnvironments: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                        environments: Schema.optionalKey(
                          Schema.Union([Schema.Array(Schema.String), Schema.Null]),
                        ),
                        force: Schema.optionalKey(
                          Schema.Unknown.annotate({
                            description:
                              'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          }),
                        ),
                        enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                        hashAttribute: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description:
                              'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                          }),
                        ),
                        seed: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description:
                              'Hash seed for a promoted force rule. Defaults to the rule id.',
                          }),
                        ),
                        hashVersion: Schema.optionalKey(
                          Schema.Union([
                            Schema.Union([Schema.Literal(1), Schema.Literal(2)]),
                            Schema.Null,
                          ]).annotate({
                            description:
                              'Hash algorithm version for a promoted force rule. Defaults to 2.',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'ruleId',
                            'coverage',
                            'condition',
                            'savedGroups',
                            'prerequisites',
                            'allEnvironments',
                            'environments',
                            'force',
                            'enabled',
                            'hashAttribute',
                            'seed',
                            'hashVersion',
                          ].includes(key),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['targetType', 'targetId', 'patch'].includes(key),
                    ),
                  ),
                ),
              ),
            ),
            steps: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    interval: Schema.Union([
                      Schema.Number.check(Schema.isGreaterThan(0)),
                      Schema.Null,
                    ]),
                    actions: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            targetType: Schema.optionalKey(Schema.Literal('feature-rule')),
                            targetId: Schema.optionalKey(Schema.String),
                            patch: Schema.StructWithRest(
                              Schema.Struct({
                                ruleId: Schema.optionalKey(Schema.String),
                                coverage: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Number.check(
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(1),
                                    ),
                                    Schema.Null,
                                  ]).annotate({
                                    description:
                                      'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                  }),
                                ),
                                condition: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                savedGroups: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          match: Schema.Literals(['all', 'none', 'any']),
                                          ids: Schema.Array(Schema.String),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['match', 'ids'].includes(key),
                                          ),
                                        ),
                                      ),
                                    ),
                                    Schema.Null,
                                  ]),
                                ),
                                prerequisites: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          id: Schema.String,
                                          condition: Schema.String,
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['id', 'condition'].includes(key),
                                          ),
                                        ),
                                      ),
                                    ),
                                    Schema.Null,
                                  ]),
                                ),
                                allEnvironments: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                                environments: Schema.optionalKey(
                                  Schema.Union([Schema.Array(Schema.String), Schema.Null]),
                                ),
                                force: Schema.optionalKey(
                                  Schema.Unknown.annotate({
                                    description:
                                      'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                  }),
                                ),
                                enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'ruleId',
                                    'coverage',
                                    'condition',
                                    'savedGroups',
                                    'prerequisites',
                                    'allEnvironments',
                                    'environments',
                                    'force',
                                    'enabled',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['targetType', 'targetId', 'patch'].includes(key),
                            ),
                          ),
                        ),
                      ),
                    ),
                    approvalNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    monitored: Schema.optionalKey(Schema.Boolean),
                    holdConditions: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          minSampleSize: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)),
                          ),
                          requiresApproval: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['minSampleSize', 'requiresApproval'].includes(key),
                          ),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'interval',
                        'actions',
                        'approvalNotes',
                        'monitored',
                        'holdConditions',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
            endActions: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    targetType: Schema.optionalKey(Schema.Literal('feature-rule')),
                    targetId: Schema.optionalKey(Schema.String),
                    patch: Schema.StructWithRest(
                      Schema.Struct({
                        ruleId: Schema.optionalKey(Schema.String),
                        coverage: Schema.optionalKey(
                          Schema.Union([
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                            Schema.Null,
                          ]).annotate({
                            description:
                              'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          }),
                        ),
                        condition: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        savedGroups: Schema.optionalKey(
                          Schema.Union([
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  match: Schema.Literals(['all', 'none', 'any']),
                                  ids: Schema.Array(Schema.String),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) => ['match', 'ids'].includes(key)),
                                ),
                              ),
                            ),
                            Schema.Null,
                          ]),
                        ),
                        prerequisites: Schema.optionalKey(
                          Schema.Union([
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({ id: Schema.String, condition: Schema.String }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['id', 'condition'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            Schema.Null,
                          ]),
                        ),
                        allEnvironments: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                        environments: Schema.optionalKey(
                          Schema.Union([Schema.Array(Schema.String), Schema.Null]),
                        ),
                        force: Schema.optionalKey(
                          Schema.Unknown.annotate({
                            description:
                              'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          }),
                        ),
                        enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'ruleId',
                            'coverage',
                            'condition',
                            'savedGroups',
                            'prerequisites',
                            'allEnvironments',
                            'environments',
                            'force',
                            'enabled',
                          ].includes(key),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['targetType', 'targetId', 'patch'].includes(key),
                    ),
                  ),
                ),
              ),
            ),
            startDate: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                Schema.Null,
              ]).annotate({
                description:
                  'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
              }),
            ),
            cutoffDate: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                Schema.Null,
              ]).annotate({
                description:
                  'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
              }),
            ),
            monitoringConfig: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  datasourceId: Schema.String,
                  guardrailMetricIds: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
                  signalMetricIds: Schema.optionalKey(Schema.Array(Schema.String)),
                  updateScheduleMinutes: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(10)),
                      Schema.Null,
                    ]),
                  ),
                  monitoringMode: Schema.optionalKey(Schema.Literals(['auto', 'manual'])),
                  autoUpdate: Schema.optionalKey(Schema.Boolean),
                  srmAction: Schema.optionalKey(Schema.Literals(['rollback', 'hold', 'warn'])),
                  noTrafficAction: Schema.optionalKey(
                    Schema.Literals(['rollback', 'hold', 'warn']),
                  ),
                  noTrafficGracePeriodHours: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.check(Schema.isGreaterThan(0)),
                      Schema.Null,
                    ]).annotate({
                      description:
                        'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                    }),
                  ),
                  multipleExposureAction: Schema.optionalKey(
                    Schema.Literals(['rollback', 'hold', 'warn']),
                  ),
                  exposureQuery: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        id: Schema.String.annotate({
                          description: "The ID of one of the data source's assignment queries.",
                        }),
                        identifierType: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description:
                              "The identifier type to analyze on, which the query must declare. Required when selecting a different assignment query that declares several. Otherwise defaults to the current identifier type, or the query's only one. Null is treated as omitted, so a response's value can be sent back.",
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['id', 'identifierType'].includes(key)),
                        ),
                      )
                      .annotate({
                        description:
                          'The assignment query, grouping its ID with the identifier type analyzed on. Mutually exclusive with the deprecated `exposureQueryId`.',
                      }),
                  ),
                  exposureQueryId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Deprecated: use `exposureQuery`. Rejected when selecting a different assignment query that declares several identifier types; set `exposureQuery.identifierType` instead.',
                      jsonSchemaDeprecated: true,
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'datasourceId',
                      'guardrailMetricIds',
                      'signalMetricIds',
                      'updateScheduleMinutes',
                      'monitoringMode',
                      'autoUpdate',
                      'srmAction',
                      'noTrafficAction',
                      'noTrafficGracePeriodHours',
                      'multipleExposureAction',
                      'exposureQuery',
                      'exposureQueryId',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            lockdownConfig: Schema.optionalKey(
              Schema.StructWithRest(Schema.Struct({ mode: Schema.Literals(['none', 'locked']) }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['mode'].includes(key)),
                ),
              ),
            ),
            requiresStartApproval: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
            environment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
            startState: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  coverage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                      Schema.Null,
                    ]).annotate({
                      description:
                        'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                    }),
                  ),
                  condition: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  savedGroups: Schema.optionalKey(
                    Schema.Union([
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            match: Schema.Literals(['all', 'none', 'any']),
                            ids: Schema.Array(Schema.String),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['match', 'ids'].includes(key)),
                          ),
                        ),
                      ),
                      Schema.Null,
                    ]),
                  ),
                  prerequisites: Schema.optionalKey(
                    Schema.Union([
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({ id: Schema.String, condition: Schema.String }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['id', 'condition'].includes(key)),
                          ),
                        ),
                      ),
                      Schema.Null,
                    ]),
                  ),
                  allEnvironments: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                  environments: Schema.optionalKey(
                    Schema.Union([Schema.Array(Schema.String), Schema.Null]),
                  ),
                  force: Schema.optionalKey(
                    Schema.Unknown.annotate({
                      description:
                        'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                    }),
                  ),
                  enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                  hashAttribute: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                    }),
                  ),
                  seed: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Hash seed for a promoted force rule. Defaults to the rule id.',
                    }),
                  ),
                  hashVersion: Schema.optionalKey(
                    Schema.Union([
                      Schema.Union([Schema.Literal(1), Schema.Literal(2)]),
                      Schema.Null,
                    ]).annotate({
                      description:
                        'Hash algorithm version for a promoted force rule. Defaults to 2.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'coverage',
                        'condition',
                        'savedGroups',
                        'prerequisites',
                        'allEnvironments',
                        'environments',
                        'force',
                        'enabled',
                        'hashAttribute',
                        'seed',
                        'hashVersion',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    "The rule state to roll back to (the rollback/jump-to-start anchor). Merged onto the rule's current state, so `{ \"coverage\": 0 }` keeps existing targeting but rolls back to 0%. Steps accumulate on it, and it is the only place a plan sets `hashAttribute` (plus optional `seed` and `hashVersion`), which a partial-coverage step on a force rule requires unless the rule has one. On create, omitting it infers the anchor from the rule's current coverage (and returns a warning if that isn't 0%); on update of a live schedule, omitting it leaves the existing anchor unchanged.",
                }),
            ),
            revisionTitle: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            revisionComment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'templateId',
                'startActions',
                'steps',
                'endActions',
                'startDate',
                'cutoffDate',
                'monitoringConfig',
                'lockdownConfig',
                'requiresStartApproval',
                'environment',
                'startState',
                'revisionTitle',
                'revisionComment',
                'ignoreWarnings',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.Union([
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
            Schema.Literal('new'),
          ]),
          ruleId: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            revisionTitle: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            revisionComment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['revisionTitle', 'revisionComment', 'ignoreWarnings'].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Markdown. What changed and why, for reviewers. Replaces the draft's comment; leaving it out clears it.",
              }),
            ),
            autoPublishOnApproval: Schema.optionalKey(Schema.Boolean),
            scheduledPublishAt: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                Schema.Null,
              ]),
            ),
            scheduledPublishLockEdits: Schema.optionalKey(Schema.Boolean),
            scheduledPublishLockOthers: Schema.optionalKey(Schema.Boolean),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'comment',
                'autoPublishOnApproval',
                'scheduledPublishAt',
                'scheduledPublishLockEdits',
                'scheduledPublishLockOthers',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            scheduledPublishAt: Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'When to publish, as an RFC3339 timestamp (e.g. `2026-01-31T09:00:00Z` or `2026-01-31T02:00:00-07:00`), or `null` to cancel a pending schedule.',
            }),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipSchemaValidation: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipHooks: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            lockEdits: Schema.optionalKey(Schema.Boolean),
            lockOthers: Schema.optionalKey(Schema.Boolean),
            bypassApproval: Schema.optionalKey(Schema.Boolean),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'scheduledPublishAt',
                'ignoreWarnings',
                'skipSchemaValidation',
                'skipHooks',
                'lockEdits',
                'lockOthers',
                'bypassApproval',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      revision: FeatureRevisionV2Schema,
                      autoPublished: Schema.optionalKey(Schema.Boolean),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['revision', 'autoPublished'].includes(key),
                      ),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Markdown. Why you approved, requested changes or commented.',
              }),
            ),
            action: Schema.optionalKey(
              Schema.Literals(['approve', 'request-changes', 'comment']).annotate({
                description:
                  "`approve`, `request-changes` or `comment`. Defaults to `comment`, which doesn't change whether the draft is approved.",
              }),
            ),
            skipAutoPublish: Schema.optionalKey(Schema.Boolean),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['comment', 'action', 'skipAutoPublish'].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ log: Schema.Array(LogSchema) }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['log'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ status: Schema.Literal(200) }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['status'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          logId: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            comment: Schema.String.annotate({
              description: 'New comment text. Replaces existing comment text.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['comment'].includes(key)),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ status: Schema.Literal(200) }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['status'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          logId: Schema.String,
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      success: Schema.Boolean,
                      liveVersion: Schema.Number.annotate({
                        description:
                          'The current live version the merge was computed against. Echo this back as `expectedLiveVersion` when rebasing.',
                      }),
                      draftDateUpdated: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          "The draft's last-modified timestamp at merge time. Echo this back as `expectedDraftDateUpdated` when rebasing to guard against concurrent draft edits.",
                      }),
                      conflicts: Schema.Array(ConflictsSchema),
                      result: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            defaultValue: Schema.optionalKey(Schema.String),
                            rules: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                            environmentsEnabled: Schema.optionalKey(
                              Schema.Record(Schema.String, Schema.Boolean),
                            ),
                            prerequisites: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({ id: Schema.String, condition: Schema.String }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'condition'].includes(key),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                            archived: Schema.optionalKey(Schema.Boolean),
                            metadata: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  releaseType: Schema.optionalKey(Schema.String),
                                  riskLevel: Schema.optionalKey(Schema.String),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.entries(input).every(
                                    ([key, value]) =>
                                      ['releaseType', 'riskLevel'].includes(key) ||
                                      Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                                  ),
                                ),
                              ),
                            ),
                            holdout: Schema.optionalKey(
                              Schema.Union([
                                Schema.StructWithRest(
                                  Schema.Struct({ id: Schema.String, value: Schema.String }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'value'].includes(key),
                                    ),
                                  ),
                                ),
                                Schema.Null,
                              ]),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'defaultValue',
                                'rules',
                                'environmentsEnabled',
                                'prerequisites',
                                'archived',
                                'metadata',
                                'holdout',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      rebaseRequired: Schema.Boolean.annotate({
                        description:
                          'Whether the draft must be rebased before it can be published. This is true when the merge has conflicts, or when the organization requires rebasing and the draft or its approval is out of date. If there are no conflicts, a caller with Bypass draft approvals access can send `ignoreWarnings: true` to force-publish instead.',
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'success',
                          'liveVersion',
                          'draftDateUpdated',
                          'conflicts',
                          'result',
                          'rebaseRequired',
                        ].includes(key),
                      ),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      success: Schema.Boolean,
                      liveVersion: Schema.Number.annotate({
                        description:
                          'The current live version the merge was computed against. Echo this back as `expectedLiveVersion` when rebasing.',
                      }),
                      draftDateUpdated: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          "The draft's last-modified timestamp at merge time. Echo this back as `expectedDraftDateUpdated` when rebasing to guard against concurrent draft edits.",
                      }),
                      conflicts: Schema.Array(ConflictsSchema),
                      result: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            defaultValue: Schema.optionalKey(Schema.String),
                            rules: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                            environmentsEnabled: Schema.optionalKey(
                              Schema.Record(Schema.String, Schema.Boolean),
                            ),
                            prerequisites: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({ id: Schema.String, condition: Schema.String }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'condition'].includes(key),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                            archived: Schema.optionalKey(Schema.Boolean),
                            metadata: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  releaseType: Schema.optionalKey(Schema.String),
                                  riskLevel: Schema.optionalKey(Schema.String),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.entries(input).every(
                                    ([key, value]) =>
                                      ['releaseType', 'riskLevel'].includes(key) ||
                                      Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                                  ),
                                ),
                              ),
                            ),
                            holdout: Schema.optionalKey(
                              Schema.Union([
                                Schema.StructWithRest(
                                  Schema.Struct({ id: Schema.String, value: Schema.String }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'value'].includes(key),
                                    ),
                                  ),
                                ),
                                Schema.Null,
                              ]),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'defaultValue',
                                'rules',
                                'environmentsEnabled',
                                'prerequisites',
                                'archived',
                                'metadata',
                                'holdout',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'success',
                          'liveVersion',
                          'draftDateUpdated',
                          'conflicts',
                          'result',
                        ].includes(key),
                      ),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            conflictResolutions: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.Literals(['overwrite', 'discard'])).annotate({
                description:
                  "Map of conflict key → resolution. Keys come from the returned conflicts: `defaultValue`, `prerequisites`, `archived`, `holdout`, `environmentsEnabled.<env>`, `metadata.<field>`, `rules.<ruleId>`, and `rules.order`. `overwrite` keeps the draft's version of that item; `discard` keeps live's. The blanket `rules` key applies one strategy to all rule-level conflicts.",
              }),
            ),
            expectedLiveVersion: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Optimistic-concurrency guard: the live version the resolutions were authored against (as returned by merge-status or rebase preview). If live has since moved, the request fails with `409` instead of applying resolutions to different conflicts.',
              }),
            ),
            expectedDraftDateUpdated: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Optimistic-concurrency guard for the draft side: the draft's `draftDateUpdated` timestamp as returned by merge-status or rebase preview. If the draft has been modified since (e.g. by a co-author), the request fails with `409` instead of applying resolutions against changed draft content.",
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'conflictResolutions',
                'expectedLiveVersion',
                'expectedDraftDateUpdated',
                'ignoreWarnings',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            conflictResolutions: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.Literals(['overwrite', 'discard'])).annotate({
                description:
                  "Map of conflict key → resolution. Keys come from the returned conflicts: `defaultValue`, `prerequisites`, `archived`, `holdout`, `environmentsEnabled.<env>`, `metadata.<field>`, `rules.<ruleId>`, and `rules.order`. `overwrite` keeps the draft's version of that item; `discard` keeps live's. The blanket `rules` key applies one strategy to all rule-level conflicts.",
              }),
            ),
            expectedLiveVersion: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Optimistic-concurrency guard: the live version the resolutions were authored against (as returned by merge-status or rebase preview). If live has since moved, the request fails with `409` instead of applying resolutions to different conflicts.',
              }),
            ),
            expectedDraftDateUpdated: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Optimistic-concurrency guard for the draft side: the draft's `draftDateUpdated` timestamp as returned by merge-status or rebase preview. If the draft has been modified since (e.g. by a co-author), the request fails with `409` instead of applying resolutions against changed draft content.",
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'conflictResolutions',
                'expectedLiveVersion',
                'expectedDraftDateUpdated',
                'ignoreWarnings',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      revision: FeatureRevisionV2Schema,
                      bypassedGates: Schema.optionalKey(
                        Schema.Array(BypassedGatesSchema).annotate({
                          description:
                            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['revision', 'bypassedGates'].includes(key),
                      ),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skipSchemaValidation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Deprecated — pass `skipSchemaValidation` in the request body instead.',
                jsonSchemaDeprecated: true,
              }),
          ),
          ignoreWarnings: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
                jsonSchemaDeprecated: true,
              }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Note recorded in the audit log for this publish. Also becomes the draft's comment if the draft has none; otherwise the existing draft comment is kept.",
              }),
            ),
            bypassApproval: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Deprecated and ignored. Approval is bypassed automatically when the caller has Bypass draft approvals access for this resource or when the organization enables the REST API approval bypass. Otherwise, the revision must be approved before it can be published.',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipSchemaValidation: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipHooks: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'comment',
                'bypassApproval',
                'ignoreWarnings',
                'skipSchemaValidation',
                'skipHooks',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ revision: FeatureRevisionV2Schema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['revision'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      revision: FeatureRevisionV2Schema,
                      bypassedGates: Schema.optionalKey(
                        Schema.Array(BypassedGatesSchema).annotate({
                          description:
                            "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['revision', 'bypassedGates'].includes(key),
                      ),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            strategy: Schema.optionalKey(Schema.Literals(['draft', 'publish'])),
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Markdown. What changed and why, for reviewers.',
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Short draft title (e.g. `Enable for beta testers`).',
              }),
            ),
            ignoreWarnings: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipSchemaValidation: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
            skipHooks: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'strategy',
                'comment',
                'title',
                'ignoreWarnings',
                'skipSchemaValidation',
                'skipHooks',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ dashboard: DashboardSchema }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['dashboard'].includes(key)),
                    ),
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
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            title: Schema.String.annotate({ description: 'The display name of the Dashboard' }),
            editLevel: Schema.Literals(['published', 'private']).annotate({
              description:
                'Dashboards that are "published" are editable by organization members with appropriate permissions',
            }),
            shareLevel: Schema.Literals(['published', 'private']).annotate({
              description:
                'General Dashboards only. Dashboards that are "published" are viewable by organization members with appropriate permissions',
            }),
            enableAutoUpdates: Schema.Boolean.annotate({
              description: 'If enabled for a General Dashboard, also requires an updateSchedule',
            }),
            updateSchedule: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({ type: Schema.Literal('stale'), hours: Schema.Number }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type', 'hours'].includes(key)),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({ type: Schema.Literal('cron'), cron: Schema.String }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type', 'cron'].includes(key)),
                  ),
                ),
              ]).annotate({
                description:
                  'General Dashboards only. Experiment Dashboards update based on the parent experiment instead',
              }),
            ),
            experimentId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The parent experiment for an Experiment Dashboard, or undefined for a general dashboard',
              }),
            ),
            projects: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  "General Dashboards only, Experiment Dashboards use the experiment's projects",
              }),
            ),
            globalControls: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  dateRange: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        predefined: Schema.Literals([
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
                        lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                        lookbackUnit: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literals(['hour', 'day', 'week', 'month']),
                            Schema.Null,
                          ]),
                        ),
                        startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'predefined',
                            'lookbackValue',
                            'lookbackUnit',
                            'startDate',
                            'endDate',
                          ].includes(key),
                        ),
                      ),
                    ),
                  ),
                  dateGranularity: Schema.optionalKey(
                    Schema.Literals(['auto', 'hour', 'day', 'week', 'month', 'year']),
                  ),
                  projects: Schema.optionalKey(Schema.Array(Schema.String)),
                  experimentSearchString: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['dateRange', 'dateGranularity', 'projects', 'experimentSearchString'].includes(
                      key,
                    ),
                  ),
                ),
              ),
            ),
            comparison: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  enabled: Schema.Boolean,
                  mode: Schema.optionalKey(
                    Schema.Literals([
                      'previousPeriod',
                      'previousPeriodMatchDayOfWeek',
                      'previousYear',
                      'previousYearMatchDayOfWeek',
                      'custom',
                    ]),
                  ),
                  previousTimeFrame: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        predefined: Schema.Literals([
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
                        lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                        lookbackUnit: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literals(['hour', 'day', 'week', 'month']),
                            Schema.Null,
                          ]),
                        ),
                        startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'predefined',
                            'lookbackValue',
                            'lookbackUnit',
                            'startDate',
                            'endDate',
                          ].includes(key),
                        ),
                      ),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['enabled', 'mode', 'previousTimeFrame'].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Dashboard-wide compare-to-previous-period. Takes precedence over any per-block comparison.',
                }),
            ),
            blocks: Schema.Array(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('markdown'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.optionalKey(Schema.String),
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    content: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['type', 'title', 'description', 'snapshotId', 'layout', 'content'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('experiment-metadata'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.optionalKey(Schema.String),
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    experimentId: Schema.String,
                    showDescription: Schema.Boolean,
                    showHypothesis: Schema.Boolean,
                    showVariationImages: Schema.Boolean,
                    variationIds: Schema.optionalKey(Schema.Array(Schema.String)),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'experimentId',
                        'showDescription',
                        'showHypothesis',
                        'showVariationImages',
                        'variationIds',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('experiment-metric'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.String,
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    experimentId: Schema.String,
                    metricIds: Schema.Array(Schema.String),
                    variationIds: Schema.Array(Schema.String),
                    baselineRow: Schema.Number,
                    differenceType: Schema.Literals(['absolute', 'relative', 'scaled']),
                    columnsFilter: Schema.Array(
                      Schema.Literals([
                        'Metric & Variation Names',
                        'Baseline Average',
                        'Variation Averages',
                        'Chance to Win',
                        'CI Graph',
                        'Lift',
                      ]),
                    ),
                    sliceTagsFilter: Schema.Array(Schema.String),
                    metricTagFilter: Schema.Array(Schema.String),
                    sortBy: Schema.Union([
                      Schema.Literals(['metrics', 'metricTags', 'significance', 'change']),
                      Schema.Null,
                    ]),
                    sortDirection: Schema.Union([Schema.Literals(['asc', 'desc']), Schema.Null]),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'experimentId',
                        'metricIds',
                        'variationIds',
                        'baselineRow',
                        'differenceType',
                        'columnsFilter',
                        'sliceTagsFilter',
                        'metricTagFilter',
                        'sortBy',
                        'sortDirection',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('metric-experiments'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.optionalKey(Schema.String),
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    metricId: Schema.String,
                    projects: Schema.Array(Schema.String),
                    experimentSearchString: Schema.String,
                    differenceType: Schema.Literals(['absolute', 'relative', 'scaled']),
                    bandits: Schema.Boolean,
                    startDateRange: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          predefined: Schema.Literals([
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
                          lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                          lookbackUnit: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literals(['hour', 'day', 'week', 'month']),
                              Schema.Null,
                            ]),
                          ),
                          startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'predefined',
                              'lookbackValue',
                              'lookbackUnit',
                              'startDate',
                              'endDate',
                            ].includes(key),
                          ),
                        ),
                      ),
                    ),
                    endDateRange: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          predefined: Schema.Literals([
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
                          lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                          lookbackUnit: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literals(['hour', 'day', 'week', 'month']),
                              Schema.Null,
                            ]),
                          ),
                          startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'predefined',
                              'lookbackValue',
                              'lookbackUnit',
                              'startDate',
                              'endDate',
                            ].includes(key),
                          ),
                        ),
                      ),
                    ),
                    columns: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({ id: Schema.String, visible: Schema.Boolean }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['id', 'visible'].includes(key)),
                          ),
                        ),
                      ),
                    ),
                    globalControlSettings: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          dateRange: Schema.optionalKey(Schema.Boolean),
                          projects: Schema.optionalKey(Schema.Boolean),
                          experimentSearchString: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['dateRange', 'projects', 'experimentSearchString'].includes(key),
                          ),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'metricId',
                        'projects',
                        'experimentSearchString',
                        'differenceType',
                        'bandits',
                        'startDateRange',
                        'endDateRange',
                        'columns',
                        'globalControlSettings',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('experiments-scaled-impact'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.optionalKey(Schema.String),
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    dateRange: Schema.StructWithRest(
                      Schema.Struct({
                        predefined: Schema.Literals([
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
                        lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                        lookbackUnit: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literals(['hour', 'day', 'week', 'month']),
                            Schema.Null,
                          ]),
                        ),
                        startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'predefined',
                            'lookbackValue',
                            'lookbackUnit',
                            'startDate',
                            'endDate',
                          ].includes(key),
                        ),
                      ),
                    ),
                    projects: Schema.Array(Schema.String),
                    experimentSearchString: Schema.optionalKey(Schema.String),
                    comparison: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          enabled: Schema.Boolean,
                          mode: Schema.optionalKey(
                            Schema.Literals([
                              'previousPeriod',
                              'previousPeriodMatchDayOfWeek',
                              'previousYear',
                              'previousYearMatchDayOfWeek',
                              'custom',
                            ]),
                          ),
                          previousTimeFrame: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                predefined: Schema.Literals([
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
                                lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                                lookbackUnit: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literals(['hour', 'day', 'week', 'month']),
                                    Schema.Null,
                                  ]),
                                ),
                                startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'predefined',
                                    'lookbackValue',
                                    'lookbackUnit',
                                    'startDate',
                                    'endDate',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['enabled', 'mode', 'previousTimeFrame'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    globalControlSettings: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          dateRange: Schema.optionalKey(Schema.Boolean),
                          projects: Schema.optionalKey(Schema.Boolean),
                          experimentSearchString: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['dateRange', 'projects', 'experimentSearchString'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    metricId: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'dateRange',
                        'projects',
                        'experimentSearchString',
                        'comparison',
                        'globalControlSettings',
                        'metricId',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('experiments-win-rate'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.optionalKey(Schema.String),
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    dateRange: Schema.StructWithRest(
                      Schema.Struct({
                        predefined: Schema.Literals([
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
                        lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                        lookbackUnit: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literals(['hour', 'day', 'week', 'month']),
                            Schema.Null,
                          ]),
                        ),
                        startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'predefined',
                            'lookbackValue',
                            'lookbackUnit',
                            'startDate',
                            'endDate',
                          ].includes(key),
                        ),
                      ),
                    ),
                    projects: Schema.Array(Schema.String),
                    experimentSearchString: Schema.optionalKey(Schema.String),
                    comparison: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          enabled: Schema.Boolean,
                          mode: Schema.optionalKey(
                            Schema.Literals([
                              'previousPeriod',
                              'previousPeriodMatchDayOfWeek',
                              'previousYear',
                              'previousYearMatchDayOfWeek',
                              'custom',
                            ]),
                          ),
                          previousTimeFrame: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                predefined: Schema.Literals([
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
                                lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                                lookbackUnit: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literals(['hour', 'day', 'week', 'month']),
                                    Schema.Null,
                                  ]),
                                ),
                                startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'predefined',
                                    'lookbackValue',
                                    'lookbackUnit',
                                    'startDate',
                                    'endDate',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['enabled', 'mode', 'previousTimeFrame'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    globalControlSettings: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          dateRange: Schema.optionalKey(Schema.Boolean),
                          projects: Schema.optionalKey(Schema.Boolean),
                          experimentSearchString: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['dateRange', 'projects', 'experimentSearchString'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    showProjectBreakdown: Schema.Boolean,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'dateRange',
                        'projects',
                        'experimentSearchString',
                        'comparison',
                        'globalControlSettings',
                        'showProjectBreakdown',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('experiments-status'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.optionalKey(Schema.String),
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    dateRange: Schema.StructWithRest(
                      Schema.Struct({
                        predefined: Schema.Literals([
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
                        lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                        lookbackUnit: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literals(['hour', 'day', 'week', 'month']),
                            Schema.Null,
                          ]),
                        ),
                        startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'predefined',
                            'lookbackValue',
                            'lookbackUnit',
                            'startDate',
                            'endDate',
                          ].includes(key),
                        ),
                      ),
                    ),
                    projects: Schema.Array(Schema.String),
                    experimentSearchString: Schema.optionalKey(Schema.String),
                    comparison: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          enabled: Schema.Boolean,
                          mode: Schema.optionalKey(
                            Schema.Literals([
                              'previousPeriod',
                              'previousPeriodMatchDayOfWeek',
                              'previousYear',
                              'previousYearMatchDayOfWeek',
                              'custom',
                            ]),
                          ),
                          previousTimeFrame: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                predefined: Schema.Literals([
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
                                lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                                lookbackUnit: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literals(['hour', 'day', 'week', 'month']),
                                    Schema.Null,
                                  ]),
                                ),
                                startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'predefined',
                                    'lookbackValue',
                                    'lookbackUnit',
                                    'startDate',
                                    'endDate',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['enabled', 'mode', 'previousTimeFrame'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    globalControlSettings: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          dateRange: Schema.optionalKey(Schema.Boolean),
                          projects: Schema.optionalKey(Schema.Boolean),
                          experimentSearchString: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['dateRange', 'projects', 'experimentSearchString'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    dateGranularity: Schema.optionalKey(
                      Schema.Literals(['auto', 'hour', 'day', 'week', 'month', 'year']),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'dateRange',
                        'projects',
                        'experimentSearchString',
                        'comparison',
                        'globalControlSettings',
                        'dateGranularity',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('experiment-dimension'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.String,
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    experimentId: Schema.String,
                    dimensionId: Schema.String,
                    dimensionValues: Schema.Array(Schema.String),
                    metricIds: Schema.Array(Schema.String),
                    variationIds: Schema.Array(Schema.String),
                    baselineRow: Schema.Number,
                    differenceType: Schema.Literals(['absolute', 'relative', 'scaled']),
                    columnsFilter: Schema.Array(
                      Schema.Literals([
                        'Metric & Variation Names',
                        'Baseline Average',
                        'Variation Averages',
                        'Chance to Win',
                        'CI Graph',
                        'Lift',
                      ]),
                    ),
                    metricTagFilter: Schema.Array(Schema.String),
                    sortBy: Schema.Union([
                      Schema.Literals(['metrics', 'metricTags', 'significance', 'change']),
                      Schema.Null,
                    ]),
                    sortDirection: Schema.Union([Schema.Literals(['asc', 'desc']), Schema.Null]),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'experimentId',
                        'dimensionId',
                        'dimensionValues',
                        'metricIds',
                        'variationIds',
                        'baselineRow',
                        'differenceType',
                        'columnsFilter',
                        'metricTagFilter',
                        'sortBy',
                        'sortDirection',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('experiment-time-series'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.String,
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    experimentId: Schema.String,
                    metricId: Schema.optionalKey(Schema.String),
                    metricIds: Schema.Array(Schema.String),
                    variationIds: Schema.Array(Schema.String),
                    differenceType: Schema.Literals(['absolute', 'relative', 'scaled']),
                    sliceTagsFilter: Schema.Array(Schema.String),
                    metricTagFilter: Schema.Array(Schema.String),
                    sortBy: Schema.Union([
                      Schema.Literals(['metrics', 'metricTags', 'significance', 'change']),
                      Schema.Null,
                    ]),
                    sortDirection: Schema.Union([Schema.Literals(['asc', 'desc']), Schema.Null]),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'experimentId',
                        'metricId',
                        'metricIds',
                        'variationIds',
                        'differenceType',
                        'sliceTagsFilter',
                        'metricTagFilter',
                        'sortBy',
                        'sortDirection',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('experiment-traffic'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.optionalKey(Schema.String),
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    experimentId: Schema.String,
                    showTable: Schema.Boolean,
                    showTimeseries: Schema.Boolean,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'experimentId',
                        'showTable',
                        'showTimeseries',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('sql-explorer'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.optionalKey(Schema.String),
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    savedQueryId: Schema.String,
                    dataVizConfigIndex: Schema.optionalKey(Schema.Number),
                    blockConfig: Schema.Array(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'savedQueryId',
                        'dataVizConfigIndex',
                        'blockConfig',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('metric-explorer'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.optionalKey(Schema.String),
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    factMetricId: Schema.String,
                    visualizationType: Schema.Literals(['histogram', 'bigNumber', 'timeseries']),
                    valueType: Schema.Literals(['avg', 'sum']),
                    metricAnalysisId: Schema.String,
                    comparison: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          enabled: Schema.Boolean,
                          mode: Schema.optionalKey(
                            Schema.Literals([
                              'previousPeriod',
                              'previousPeriodMatchDayOfWeek',
                              'previousYear',
                              'previousYearMatchDayOfWeek',
                              'custom',
                            ]),
                          ),
                          previousTimeFrame: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                predefined: Schema.Literals([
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
                                lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                                lookbackUnit: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literals(['hour', 'day', 'week', 'month']),
                                    Schema.Null,
                                  ]),
                                ),
                                startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'predefined',
                                    'lookbackValue',
                                    'lookbackUnit',
                                    'startDate',
                                    'endDate',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['enabled', 'mode', 'previousTimeFrame'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    comparisonMetricAnalysisId: Schema.optionalKey(Schema.String),
                    analysisSettings: Schema.StructWithRest(
                      Schema.Struct({
                        userIdType: Schema.String,
                        lookbackDays: Schema.Number,
                        populationType: Schema.Literals([
                          'metric',
                          'factTable',
                          'exposureQuery',
                          'population',
                          'segment',
                        ]),
                        populationId: Schema.NullOr(Schema.String),
                        additionalNumeratorFilters: Schema.optionalKey(Schema.Array(Schema.String)),
                        additionalDenominatorFilters: Schema.optionalKey(
                          Schema.Array(Schema.String),
                        ),
                        startDate: Schema.String,
                        endDate: Schema.String,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'userIdType',
                            'lookbackDays',
                            'populationType',
                            'populationId',
                            'additionalNumeratorFilters',
                            'additionalDenominatorFilters',
                            'startDate',
                            'endDate',
                          ].includes(key),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'factMetricId',
                        'visualizationType',
                        'valueType',
                        'metricAnalysisId',
                        'comparison',
                        'comparisonMetricAnalysisId',
                        'analysisSettings',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('metric-exploration'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.optionalKey(Schema.String),
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    comparison: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          enabled: Schema.Boolean,
                          mode: Schema.optionalKey(
                            Schema.Literals([
                              'previousPeriod',
                              'previousPeriodMatchDayOfWeek',
                              'previousYear',
                              'previousYearMatchDayOfWeek',
                              'custom',
                            ]),
                          ),
                          previousTimeFrame: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                predefined: Schema.Literals([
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
                                lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                                lookbackUnit: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literals(['hour', 'day', 'week', 'month']),
                                    Schema.Null,
                                  ]),
                                ),
                                startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'predefined',
                                    'lookbackValue',
                                    'lookbackUnit',
                                    'startDate',
                                    'endDate',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['enabled', 'mode', 'previousTimeFrame'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    comparisonExplorerAnalysisId: Schema.optionalKey(Schema.String),
                    globalControlSettings: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({ dateRange: Schema.optionalKey(Schema.Boolean) }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['dateRange'].includes(key)),
                        ),
                      ),
                    ),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        datasource: Schema.String.annotate({
                          description: 'ID of the datasource to query',
                        }),
                        dimensions: Schema.Array(
                          Schema.Union([
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('date'),
                                column: Schema.NullOr(Schema.String),
                                dateGranularity: Schema.Literals([
                                  'auto',
                                  'hour',
                                  'day',
                                  'week',
                                  'month',
                                  'year',
                                ]),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'dateGranularity'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('dynamic'),
                                column: Schema.NullOr(Schema.String),
                                maxValues: Schema.Number,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'maxValues'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('static'),
                                column: Schema.String,
                                values: Schema.Array(Schema.String),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'values'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('slice'),
                                slices: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      name: Schema.String,
                                      filters: Schema.Array(
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            operator: Schema.Literals([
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
                                            column: Schema.optionalKey(Schema.String),
                                            values: Schema.optionalKey(Schema.Array(Schema.String)),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['operator', 'column', 'values'].includes(key),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['name', 'filters'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'slices'].includes(key),
                                ),
                              ),
                            ),
                          ]),
                        ),
                        chartType: Schema.Literals([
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
                        dateRange: Schema.StructWithRest(
                          Schema.Struct({
                            predefined: Schema.Literals([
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
                            lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                            lookbackUnit: Schema.optionalKey(
                              Schema.Union([
                                Schema.Literals(['hour', 'day', 'week', 'month']),
                                Schema.Null,
                              ]),
                            ),
                            startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'predefined',
                                'lookbackValue',
                                'lookbackUnit',
                                'startDate',
                                'endDate',
                              ].includes(key),
                            ),
                          ),
                        ),
                        showAs: Schema.optionalKey(
                          Schema.Literals([
                            'total',
                            'per_unit',
                            'percent_of_population',
                            'per_population_member',
                          ]).annotate({
                            description: 'Deprecated: use `showAs` on each metric value.',
                            jsonSchemaDeprecated: true,
                          }),
                        ),
                        chartSettings: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              categoryAxisLabel: Schema.optionalKey(Schema.String),
                              valueAxisLabel: Schema.optionalKey(Schema.String),
                              anchorYAxisToZero: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                                }),
                              ),
                              separateValueCharts: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'categoryAxisLabel',
                                  'valueAxisLabel',
                                  'anchorYAxisToZero',
                                  'separateValueCharts',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                        type: Schema.Literal('metric'),
                        dataset: Schema.StructWithRest(
                          Schema.Struct({
                            type: Schema.Literal('metric'),
                            values: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  name: Schema.String,
                                  rowFilters: Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        operator: Schema.Literals([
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
                                        column: Schema.optionalKey(Schema.String),
                                        values: Schema.optionalKey(Schema.Array(Schema.String)),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['operator', 'column', 'values'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                  type: Schema.Literal('metric'),
                                  metricId: Schema.String,
                                  unit: Schema.NullOr(Schema.String),
                                  denominatorUnit: Schema.NullOr(Schema.String),
                                  showAs: Schema.optionalKey(
                                    Schema.Literals([
                                      'total',
                                      'per_unit',
                                      'percent_of_population',
                                      'per_population_member',
                                    ]).annotate({
                                      description:
                                        "How a metric renders: `total` sums the numerator, `per_unit` divides it by the unit count (mean metrics only), `percent_of_population` divides it by the population's member count as a percentage (proportion metrics with a population only), and `per_population_member` divides it by the population's member count (mean metrics with a population only). Ignored for other metric types. Omit to use the default (`percent_of_population` for proportion metrics and `per_population_member` for mean metrics with a population, otherwise `per_unit` for mean metrics with `max` and `count distinct` aggregations, otherwise `total`).",
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    [
                                      'name',
                                      'rowFilters',
                                      'type',
                                      'metricId',
                                      'unit',
                                      'denominatorUnit',
                                      'showAs',
                                    ].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            population: Schema.optionalKey(
                              ExplorationPopulationSchema.annotate({
                                description:
                                  "**Beta** — this field is new and may change in backwards-incompatible ways. A saved Population applied to every metric in the request. Only proportion and mean metrics on the Population's Fact Table are supported, and mean metrics can't use percentile capping; the request is rejected if any metric is incompatible.",
                              }),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['type', 'values', 'population'].includes(key),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'datasource',
                            'dimensions',
                            'chartType',
                            'dateRange',
                            'showAs',
                            'chartSettings',
                            'type',
                            'dataset',
                          ].includes(key),
                        ),
                      ),
                    ),
                    explorerAnalysisId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'comparison',
                        'comparisonExplorerAnalysisId',
                        'globalControlSettings',
                        'config',
                        'explorerAnalysisId',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('fact-table-exploration'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.optionalKey(Schema.String),
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    comparison: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          enabled: Schema.Boolean,
                          mode: Schema.optionalKey(
                            Schema.Literals([
                              'previousPeriod',
                              'previousPeriodMatchDayOfWeek',
                              'previousYear',
                              'previousYearMatchDayOfWeek',
                              'custom',
                            ]),
                          ),
                          previousTimeFrame: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                predefined: Schema.Literals([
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
                                lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                                lookbackUnit: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literals(['hour', 'day', 'week', 'month']),
                                    Schema.Null,
                                  ]),
                                ),
                                startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'predefined',
                                    'lookbackValue',
                                    'lookbackUnit',
                                    'startDate',
                                    'endDate',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['enabled', 'mode', 'previousTimeFrame'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    comparisonExplorerAnalysisId: Schema.optionalKey(Schema.String),
                    globalControlSettings: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({ dateRange: Schema.optionalKey(Schema.Boolean) }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['dateRange'].includes(key)),
                        ),
                      ),
                    ),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        datasource: Schema.String.annotate({
                          description: 'ID of the datasource to query',
                        }),
                        dimensions: Schema.Array(
                          Schema.Union([
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('date'),
                                column: Schema.NullOr(Schema.String),
                                dateGranularity: Schema.Literals([
                                  'auto',
                                  'hour',
                                  'day',
                                  'week',
                                  'month',
                                  'year',
                                ]),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'dateGranularity'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('dynamic'),
                                column: Schema.NullOr(Schema.String),
                                maxValues: Schema.Number,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'maxValues'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('static'),
                                column: Schema.String,
                                values: Schema.Array(Schema.String),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'values'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('slice'),
                                slices: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      name: Schema.String,
                                      filters: Schema.Array(
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            operator: Schema.Literals([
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
                                            column: Schema.optionalKey(Schema.String),
                                            values: Schema.optionalKey(Schema.Array(Schema.String)),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['operator', 'column', 'values'].includes(key),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['name', 'filters'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'slices'].includes(key),
                                ),
                              ),
                            ),
                          ]),
                        ),
                        chartType: Schema.Literals([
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
                        dateRange: Schema.StructWithRest(
                          Schema.Struct({
                            predefined: Schema.Literals([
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
                            lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                            lookbackUnit: Schema.optionalKey(
                              Schema.Union([
                                Schema.Literals(['hour', 'day', 'week', 'month']),
                                Schema.Null,
                              ]),
                            ),
                            startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'predefined',
                                'lookbackValue',
                                'lookbackUnit',
                                'startDate',
                                'endDate',
                              ].includes(key),
                            ),
                          ),
                        ),
                        showAs: Schema.optionalKey(
                          Schema.Literals([
                            'total',
                            'per_unit',
                            'percent_of_population',
                            'per_population_member',
                          ]).annotate({
                            description: 'Deprecated: use `showAs` on each metric value.',
                            jsonSchemaDeprecated: true,
                          }),
                        ),
                        chartSettings: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              categoryAxisLabel: Schema.optionalKey(Schema.String),
                              valueAxisLabel: Schema.optionalKey(Schema.String),
                              anchorYAxisToZero: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                                }),
                              ),
                              separateValueCharts: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'categoryAxisLabel',
                                  'valueAxisLabel',
                                  'anchorYAxisToZero',
                                  'separateValueCharts',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                        type: Schema.Literal('fact_table'),
                        dataset: Schema.StructWithRest(
                          Schema.Struct({
                            type: Schema.Literal('fact_table'),
                            factTableId: Schema.NullOr(Schema.String),
                            values: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  name: Schema.String,
                                  rowFilters: Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        operator: Schema.Literals([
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
                                        column: Schema.optionalKey(Schema.String),
                                        values: Schema.optionalKey(Schema.Array(Schema.String)),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['operator', 'column', 'values'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                  type: Schema.Literal('fact_table'),
                                  valueType: Schema.Literals(['unit_count', 'count', 'sum']),
                                  valueColumn: Schema.NullOr(Schema.String),
                                  unit: Schema.NullOr(Schema.String),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    [
                                      'name',
                                      'rowFilters',
                                      'type',
                                      'valueType',
                                      'valueColumn',
                                      'unit',
                                    ].includes(key),
                                  ),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['type', 'factTableId', 'values'].includes(key),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'datasource',
                            'dimensions',
                            'chartType',
                            'dateRange',
                            'showAs',
                            'chartSettings',
                            'type',
                            'dataset',
                          ].includes(key),
                        ),
                      ),
                    ),
                    explorerAnalysisId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'comparison',
                        'comparisonExplorerAnalysisId',
                        'globalControlSettings',
                        'config',
                        'explorerAnalysisId',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('data-source-exploration'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.optionalKey(Schema.String),
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    comparison: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          enabled: Schema.Boolean,
                          mode: Schema.optionalKey(
                            Schema.Literals([
                              'previousPeriod',
                              'previousPeriodMatchDayOfWeek',
                              'previousYear',
                              'previousYearMatchDayOfWeek',
                              'custom',
                            ]),
                          ),
                          previousTimeFrame: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                predefined: Schema.Literals([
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
                                lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                                lookbackUnit: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literals(['hour', 'day', 'week', 'month']),
                                    Schema.Null,
                                  ]),
                                ),
                                startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'predefined',
                                    'lookbackValue',
                                    'lookbackUnit',
                                    'startDate',
                                    'endDate',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['enabled', 'mode', 'previousTimeFrame'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    comparisonExplorerAnalysisId: Schema.optionalKey(Schema.String),
                    globalControlSettings: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({ dateRange: Schema.optionalKey(Schema.Boolean) }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['dateRange'].includes(key)),
                        ),
                      ),
                    ),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        datasource: Schema.String.annotate({
                          description: 'ID of the datasource to query',
                        }),
                        dimensions: Schema.Array(
                          Schema.Union([
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('date'),
                                column: Schema.NullOr(Schema.String),
                                dateGranularity: Schema.Literals([
                                  'auto',
                                  'hour',
                                  'day',
                                  'week',
                                  'month',
                                  'year',
                                ]),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'dateGranularity'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('dynamic'),
                                column: Schema.NullOr(Schema.String),
                                maxValues: Schema.Number,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'maxValues'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('static'),
                                column: Schema.String,
                                values: Schema.Array(Schema.String),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'values'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('slice'),
                                slices: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      name: Schema.String,
                                      filters: Schema.Array(
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            operator: Schema.Literals([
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
                                            column: Schema.optionalKey(Schema.String),
                                            values: Schema.optionalKey(Schema.Array(Schema.String)),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['operator', 'column', 'values'].includes(key),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['name', 'filters'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'slices'].includes(key),
                                ),
                              ),
                            ),
                          ]),
                        ),
                        chartType: Schema.Literals([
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
                        dateRange: Schema.StructWithRest(
                          Schema.Struct({
                            predefined: Schema.Literals([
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
                            lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                            lookbackUnit: Schema.optionalKey(
                              Schema.Union([
                                Schema.Literals(['hour', 'day', 'week', 'month']),
                                Schema.Null,
                              ]),
                            ),
                            startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'predefined',
                                'lookbackValue',
                                'lookbackUnit',
                                'startDate',
                                'endDate',
                              ].includes(key),
                            ),
                          ),
                        ),
                        showAs: Schema.optionalKey(
                          Schema.Literals([
                            'total',
                            'per_unit',
                            'percent_of_population',
                            'per_population_member',
                          ]).annotate({
                            description: 'Deprecated: use `showAs` on each metric value.',
                            jsonSchemaDeprecated: true,
                          }),
                        ),
                        chartSettings: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              categoryAxisLabel: Schema.optionalKey(Schema.String),
                              valueAxisLabel: Schema.optionalKey(Schema.String),
                              anchorYAxisToZero: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                                }),
                              ),
                              separateValueCharts: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'categoryAxisLabel',
                                  'valueAxisLabel',
                                  'anchorYAxisToZero',
                                  'separateValueCharts',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                        type: Schema.Literal('data_source'),
                        dataset: Schema.StructWithRest(
                          Schema.Struct({
                            type: Schema.Literal('data_source'),
                            table: Schema.String,
                            path: Schema.String,
                            timestampColumn: Schema.String,
                            columnTypes: Schema.Record(
                              Schema.String,
                              Schema.Literals(['string', 'number', 'date', 'boolean', 'other']),
                            ),
                            values: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  name: Schema.String,
                                  rowFilters: Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        operator: Schema.Literals([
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
                                        column: Schema.optionalKey(Schema.String),
                                        values: Schema.optionalKey(Schema.Array(Schema.String)),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['operator', 'column', 'values'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                  type: Schema.Literal('data_source'),
                                  valueType: Schema.Literals(['unit_count', 'count', 'sum']),
                                  valueColumn: Schema.NullOr(Schema.String),
                                  unit: Schema.NullOr(Schema.String),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    [
                                      'name',
                                      'rowFilters',
                                      'type',
                                      'valueType',
                                      'valueColumn',
                                      'unit',
                                    ].includes(key),
                                  ),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'type',
                                'table',
                                'path',
                                'timestampColumn',
                                'columnTypes',
                                'values',
                              ].includes(key),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'datasource',
                            'dimensions',
                            'chartType',
                            'dateRange',
                            'showAs',
                            'chartSettings',
                            'type',
                            'dataset',
                          ].includes(key),
                        ),
                      ),
                    ),
                    explorerAnalysisId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'comparison',
                        'comparisonExplorerAnalysisId',
                        'globalControlSettings',
                        'config',
                        'explorerAnalysisId',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('funnel-exploration'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.optionalKey(Schema.String),
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    comparison: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          enabled: Schema.Boolean,
                          mode: Schema.optionalKey(
                            Schema.Literals([
                              'previousPeriod',
                              'previousPeriodMatchDayOfWeek',
                              'previousYear',
                              'previousYearMatchDayOfWeek',
                              'custom',
                            ]),
                          ),
                          previousTimeFrame: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                predefined: Schema.Literals([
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
                                lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                                lookbackUnit: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literals(['hour', 'day', 'week', 'month']),
                                    Schema.Null,
                                  ]),
                                ),
                                startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'predefined',
                                    'lookbackValue',
                                    'lookbackUnit',
                                    'startDate',
                                    'endDate',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['enabled', 'mode', 'previousTimeFrame'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    comparisonExplorerAnalysisId: Schema.optionalKey(Schema.String),
                    globalControlSettings: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({ dateRange: Schema.optionalKey(Schema.Boolean) }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['dateRange'].includes(key)),
                        ),
                      ),
                    ),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        datasource: Schema.String.annotate({
                          description: 'ID of the datasource to query',
                        }),
                        dimensions: Schema.Array(
                          Schema.Union([
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('date'),
                                column: Schema.NullOr(Schema.String),
                                dateGranularity: Schema.Literals([
                                  'auto',
                                  'hour',
                                  'day',
                                  'week',
                                  'month',
                                  'year',
                                ]),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'dateGranularity'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('dynamic'),
                                column: Schema.NullOr(Schema.String),
                                maxValues: Schema.Number,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'maxValues'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('static'),
                                column: Schema.String,
                                values: Schema.Array(Schema.String),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'values'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('slice'),
                                slices: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      name: Schema.String,
                                      filters: Schema.Array(
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            operator: Schema.Literals([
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
                                            column: Schema.optionalKey(Schema.String),
                                            values: Schema.optionalKey(Schema.Array(Schema.String)),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['operator', 'column', 'values'].includes(key),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['name', 'filters'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'slices'].includes(key),
                                ),
                              ),
                            ),
                          ]),
                        ),
                        chartType: Schema.Literals([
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
                        dateRange: Schema.StructWithRest(
                          Schema.Struct({
                            predefined: Schema.Literals([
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
                            lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                            lookbackUnit: Schema.optionalKey(
                              Schema.Union([
                                Schema.Literals(['hour', 'day', 'week', 'month']),
                                Schema.Null,
                              ]),
                            ),
                            startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'predefined',
                                'lookbackValue',
                                'lookbackUnit',
                                'startDate',
                                'endDate',
                              ].includes(key),
                            ),
                          ),
                        ),
                        showAs: Schema.optionalKey(
                          Schema.Literals([
                            'total',
                            'per_unit',
                            'percent_of_population',
                            'per_population_member',
                          ]).annotate({
                            description: 'Deprecated: use `showAs` on each metric value.',
                            jsonSchemaDeprecated: true,
                          }),
                        ),
                        chartSettings: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              categoryAxisLabel: Schema.optionalKey(Schema.String),
                              valueAxisLabel: Schema.optionalKey(Schema.String),
                              anchorYAxisToZero: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                                }),
                              ),
                              separateValueCharts: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'categoryAxisLabel',
                                  'valueAxisLabel',
                                  'anchorYAxisToZero',
                                  'separateValueCharts',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                        type: Schema.Literal('funnel'),
                        dataset: Schema.StructWithRest(
                          Schema.Struct({
                            type: Schema.Literal('funnel'),
                            unit: Schema.NullOr(Schema.String),
                            steps: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  name: Schema.String,
                                  factTableId: Schema.String,
                                  rowFilters: Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        operator: Schema.Literals([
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
                                        column: Schema.optionalKey(Schema.String),
                                        values: Schema.optionalKey(Schema.Array(Schema.String)),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['operator', 'column', 'values'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                  optional: Schema.Boolean,
                                  conversionWindow: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          unit: Schema.Literals([
                                            'weeks',
                                            'days',
                                            'hours',
                                            'minutes',
                                          ]),
                                          value: Schema.Number.check(Schema.isGreaterThan(0)),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['unit', 'value'].includes(key),
                                          ),
                                        ),
                                      ),
                                      Schema.Null,
                                    ]),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    [
                                      'name',
                                      'factTableId',
                                      'rowFilters',
                                      'optional',
                                      'conversionWindow',
                                    ].includes(key),
                                  ),
                                ),
                              ),
                            ).check(Schema.isMaxLength(20)),
                            concurrencyWindowSeconds: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                            ),
                            yAxisScale: Schema.optionalKey(Schema.Literals(['count', 'percent'])),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'type',
                                'unit',
                                'steps',
                                'concurrencyWindowSeconds',
                                'yAxisScale',
                              ].includes(key),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'datasource',
                            'dimensions',
                            'chartType',
                            'dateRange',
                            'showAs',
                            'chartSettings',
                            'type',
                            'dataset',
                          ].includes(key),
                        ),
                      ),
                    ),
                    linkedFunnelMetricId: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    explorerAnalysisId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'comparison',
                        'comparisonExplorerAnalysisId',
                        'globalControlSettings',
                        'config',
                        'linkedFunnelMetricId',
                        'explorerAnalysisId',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('sql-exploration'),
                    title: Schema.String,
                    description: Schema.String,
                    snapshotId: Schema.optionalKey(Schema.String),
                    layout: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          x: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(23),
                          ),
                          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          w: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(24),
                          ),
                          h: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          static: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['x', 'y', 'w', 'h', 'static'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    comparison: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          enabled: Schema.Boolean,
                          mode: Schema.optionalKey(
                            Schema.Literals([
                              'previousPeriod',
                              'previousPeriodMatchDayOfWeek',
                              'previousYear',
                              'previousYearMatchDayOfWeek',
                              'custom',
                            ]),
                          ),
                          previousTimeFrame: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                predefined: Schema.Literals([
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
                                lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                                lookbackUnit: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literals(['hour', 'day', 'week', 'month']),
                                    Schema.Null,
                                  ]),
                                ),
                                startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'predefined',
                                    'lookbackValue',
                                    'lookbackUnit',
                                    'startDate',
                                    'endDate',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['enabled', 'mode', 'previousTimeFrame'].includes(key),
                          ),
                        ),
                      ),
                    ),
                    comparisonExplorerAnalysisId: Schema.optionalKey(Schema.String),
                    globalControlSettings: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({ dateRange: Schema.optionalKey(Schema.Boolean) }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['dateRange'].includes(key)),
                        ),
                      ),
                    ),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        datasource: Schema.String.annotate({
                          description: 'ID of the datasource to query',
                        }),
                        dimensions: Schema.Array(
                          Schema.Union([
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('date'),
                                column: Schema.NullOr(Schema.String),
                                dateGranularity: Schema.Literals([
                                  'auto',
                                  'hour',
                                  'day',
                                  'week',
                                  'month',
                                  'year',
                                ]),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'dateGranularity'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('dynamic'),
                                column: Schema.NullOr(Schema.String),
                                maxValues: Schema.Number,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'maxValues'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('static'),
                                column: Schema.String,
                                values: Schema.Array(Schema.String),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'column', 'values'].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                dimensionType: Schema.Literal('slice'),
                                slices: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      name: Schema.String,
                                      filters: Schema.Array(
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            operator: Schema.Literals([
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
                                            column: Schema.optionalKey(Schema.String),
                                            values: Schema.optionalKey(Schema.Array(Schema.String)),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['operator', 'column', 'values'].includes(key),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['name', 'filters'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['dimensionType', 'slices'].includes(key),
                                ),
                              ),
                            ),
                          ]),
                        ),
                        chartType: Schema.Literals([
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
                        dateRange: Schema.StructWithRest(
                          Schema.Struct({
                            predefined: Schema.Literals([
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
                            lookbackValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                            lookbackUnit: Schema.optionalKey(
                              Schema.Union([
                                Schema.Literals(['hour', 'day', 'week', 'month']),
                                Schema.Null,
                              ]),
                            ),
                            startDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'predefined',
                                'lookbackValue',
                                'lookbackUnit',
                                'startDate',
                                'endDate',
                              ].includes(key),
                            ),
                          ),
                        ),
                        showAs: Schema.optionalKey(
                          Schema.Literals([
                            'total',
                            'per_unit',
                            'percent_of_population',
                            'per_population_member',
                          ]).annotate({
                            description: 'Deprecated: use `showAs` on each metric value.',
                            jsonSchemaDeprecated: true,
                          }),
                        ),
                        chartSettings: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              categoryAxisLabel: Schema.optionalKey(Schema.String),
                              valueAxisLabel: Schema.optionalKey(Schema.String),
                              anchorYAxisToZero: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                                }),
                              ),
                              separateValueCharts: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'categoryAxisLabel',
                                  'valueAxisLabel',
                                  'anchorYAxisToZero',
                                  'separateValueCharts',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                        type: Schema.Literal('sql'),
                        dataset: Schema.StructWithRest(
                          Schema.Struct({
                            type: Schema.Literal('sql'),
                            sql: Schema.String,
                            timestampColumn: Schema.NullOr(Schema.String),
                            columnTypes: Schema.Record(
                              Schema.String,
                              Schema.Literals(['string', 'number', 'date', 'boolean', 'other']),
                            ),
                            values: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  name: Schema.String,
                                  rowFilters: Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        operator: Schema.Literals([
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
                                        column: Schema.optionalKey(Schema.String),
                                        values: Schema.optionalKey(Schema.Array(Schema.String)),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['operator', 'column', 'values'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                  type: Schema.Literal('sql'),
                                  valueType: Schema.Literals(['unit_count', 'count', 'sum']),
                                  valueColumn: Schema.NullOr(Schema.String),
                                  unit: Schema.NullOr(Schema.String),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    [
                                      'name',
                                      'rowFilters',
                                      'type',
                                      'valueType',
                                      'valueColumn',
                                      'unit',
                                    ].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            hiddenColumns: Schema.optionalKey(Schema.Array(Schema.String)),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'type',
                                'sql',
                                'timestampColumn',
                                'columnTypes',
                                'values',
                                'hiddenColumns',
                              ].includes(key),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'datasource',
                            'dimensions',
                            'chartType',
                            'dateRange',
                            'showAs',
                            'chartSettings',
                            'type',
                            'dataset',
                          ].includes(key),
                        ),
                      ),
                    ),
                    explorerAnalysisId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'type',
                        'title',
                        'description',
                        'snapshotId',
                        'layout',
                        'comparison',
                        'comparisonExplorerAnalysisId',
                        'globalControlSettings',
                        'config',
                        'explorerAnalysisId',
                      ].includes(key),
                    ),
                  ),
                ),
              ]),
            ),
            owner: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({
                description:
                  "The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization. Optional when authenticating with a Personal Access Token (PAT): when omitted, the owner defaults to the PAT's user. Required when authenticating with an organization secret API key (which has no associated user): omitting it fails with a 400. A private dashboard created with an organization secret API key can only be retrieved or updated using its owner's Personal Access Token (PAT).",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'title',
                'editLevel',
                'shareLevel',
                'enableAutoUpdates',
                'updateSchedule',
                'experimentId',
                'projects',
                'globalControls',
                'comparison',
                'blocks',
                'owner',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
