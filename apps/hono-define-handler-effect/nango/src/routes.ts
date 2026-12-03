import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const StdErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String,
          message: Schema.optionalKey(Schema.String),
          errors: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['code', 'message', 'errors'].includes(key)),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['error'].includes(key))))

export type StdError = Schema.Schema.Type<typeof StdErrorSchema>

export const RunnableFunctionTypeSchema = Schema.Literals([
  'action',
  'sync',
  'tool',
  'function',
]).annotate({
  description:
    'Function type for code deployments and dry runs. The `action` value is deprecated; use `tool` for new tools.',
})

export type RunnableFunctionType = Schema.Schema.Type<typeof RunnableFunctionTypeSchema>

export const FunctionAvailabilitySchema = Schema.Struct({
  id: Schema.NullOr(Schema.Number).annotate({
    description:
      'Deployed function id. `null` for a Nango catalog tool and for a tool, which is identified by its `uuid`.',
  }),
  enabled: Schema.Boolean.annotate({
    description:
      'Whether the function is enabled. Always `true` for deprecated action definitions, including a deployed action whose stored configuration is disabled. Syncs, on-event functions, and tools report the stored value.',
  }),
  last_deployed: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'ISO-8601 timestamp. `null` for a Nango catalog tool.' }),
  source: Schema.Literals(['catalog', 'standalone', 'repo', 'tools-catalog']).annotate({
    description:
      '`tools-catalog` is a Nango catalog tool that has not been deployed. `catalog`, `standalone`, and `repo` are deployed functions.',
  }),
}).annotate({
  description:
    'Availability metadata attached to a listed function. Catalog tools have `id: null`, `last_deployed: null`, `enabled: true`, and `source: tools-catalog`. Deployed functions have an id and a `last_deployed` timestamp.',
})

export type FunctionAvailability = Schema.Schema.Type<typeof FunctionAvailabilitySchema>

export const NangoSyncFunctionSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.optionalKey(Schema.String),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.Literal('sync'),
  input: Schema.optionalKey(Schema.String),
  returns: Schema.Array(Schema.String),
  json_schema: Schema.NullOr(Schema.Struct({})),
  runs: Schema.NullOr(Schema.String).annotate({
    description: 'Schedule expression, e.g. `every day`.',
  }),
  auto_start: Schema.Boolean,
  track_deletes: Schema.Boolean,
})

export type NangoSyncFunction = Schema.Schema.Type<typeof NangoSyncFunctionSchema>

export const NangoActionFunctionSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.optionalKey(Schema.String),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.Literal('action'),
  input: Schema.optionalKey(Schema.String),
  returns: Schema.Array(Schema.String),
  json_schema: Schema.NullOr(Schema.Struct({})),
}).annotate({
  description:
    'Deprecated action definition format, also used by some catalog tools. Use createTool for new custom implementations.',
  jsonSchemaDeprecated: true,
})

export type NangoActionFunction = Schema.Schema.Type<typeof NangoActionFunctionSchema>

export const NangoOnEventFunctionSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.optionalKey(Schema.String),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.Literal('on-event'),
  event: Schema.Literals([
    'post-connection-creation',
    'pre-connection-deletion',
    'validate-connection',
  ]),
})

export type NangoOnEventFunction = Schema.Schema.Type<typeof NangoOnEventFunctionSchema>

export const RequiredScopesSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({ all: Schema.Array(Schema.String).check(Schema.isMinLength(1)) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['all'].includes(key))))
    .annotate({ description: 'Every listed scope is required.' }),
  Schema.StructWithRest(
    Schema.Struct({ any: Schema.Array(Schema.String).check(Schema.isMinLength(1)) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['any'].includes(key))))
    .annotate({ description: 'At least one listed scope is required.' }),
  Schema.StructWithRest(Schema.Struct({ none: Schema.Literal(true) }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['none'].includes(key))))
    .annotate({ description: 'No scopes are required.' }),
])

export type RequiredScopes = Schema.Schema.Type<typeof RequiredScopesSchema>

export const FunctionMetaSchema = Schema.Struct({
  instructions: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Guidance on when and how to call the tool. Tools only.',
    }),
  ),
  required_scopes: Schema.optionalKey(
    RequiredScopesSchema.annotate({
      description:
        "The provider scopes the function needs. Indicative; Nango doesn't enforce them. Absent when unknown.",
    }),
  ),
  tags: Schema.Record(
    Schema.String,
    Schema.Union([Schema.String, Schema.Array(Schema.String)]),
  ).annotate({
    description:
      'Other tool tags, such as `read_only_hint`, `destructive_hint` and `idempotent_hint`. Empty for actions and syncs.',
  }),
})

export type FunctionMeta = Schema.Schema.Type<typeof FunctionMetaSchema>

export const NangoToolFunctionSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.Literal('tool'),
  uuid: Schema.String.check(Schema.isUUID()),
  integration_id: Schema.String,
  provider: Schema.String,
  description: Schema.String,
  input_json_schema: Schema.NullOr(Schema.Struct({})).annotate({
    description:
      'Input JSON Schema with its referenced definitions, or null when absent or unresolved.',
  }),
  output_json_schema: Schema.NullOr(Schema.Struct({})).annotate({
    description:
      'Output JSON Schema with its referenced definitions, or null when absent or unresolved.',
  }),
  meta: FunctionMetaSchema,
}).annotate({ description: 'An HTTP-triggered function with resolved input and output schemas.' })

export type NangoToolFunction = Schema.Schema.Type<typeof NangoToolFunctionSchema>

export const ProviderTemplateToolFunctionSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.Literal('tool'),
  description: Schema.String,
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  input_json_schema: Schema.NullOr(Schema.Struct({})).annotate({
    description:
      'Input JSON Schema with its referenced definitions, or null when absent or unresolved.',
  }),
  output_json_schema: Schema.NullOr(Schema.Struct({})).annotate({
    description:
      'Output JSON Schema with its referenced definitions, or null when absent or unresolved.',
  }),
}).annotate({ description: 'A catalog tool definition.' })

export type ProviderTemplateToolFunction = Schema.Schema.Type<
  typeof ProviderTemplateToolFunctionSchema
>

export const CatalogProviderSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The provider slug. Pass it as `provider` when you create an integration.',
  }),
  display_name: Schema.String,
  categories: Schema.Array(Schema.String),
  auth_mode: Schema.String.annotate({
    description: 'How end users authenticate with this API, for example `OAUTH2` or `API_KEY`',
  }),
  logo_url: Schema.String,
  docs: Schema.String.annotate({ description: "The provider's page in the Nango docs" }),
  docs_connect: Schema.NullOr(Schema.String).annotate({
    description: 'The guide for end users connecting their account',
  }),
  setup_guide_url: Schema.NullOr(Schema.String).annotate({
    description: 'The guide for registering your own OAuth app with this API',
  }),
  default_scopes: Schema.Array(Schema.String),
  setup: Schema.Union([
    Schema.Struct({
      type: Schema.Literal('nango-managed-app'),
      scopes: Schema.Array(Schema.String).annotate({
        description:
          "The scopes Nango's managed app requests. Compare them with a function's `meta.required_scopes`.",
      }),
    }).annotate({
      description:
        'You can create the integration right away with Nango\'s managed OAuth app, by passing `credentials: { "type": "NANGO_MANAGED" }` to `POST /integrations`. Registering your own OAuth app is optional.\n',
    }),
    Schema.Struct({ type: Schema.Literal('none') }).annotate({
      description:
        'Nothing to set up. End users authorize or enter their own credentials in Connect.',
    }),
    Schema.Struct({ type: Schema.Literal('required') }).annotate({
      description:
        'Register your own OAuth app or fill in required integration settings first. See `setup_guide_url` and `docs`.',
    }),
  ]).annotate({
    description:
      'What you need to do before you create the integration. `type` says which case applies.',
  }),
  function_counts: Schema.Struct({
    tool: Schema.Number.check(Schema.isInt()).annotate({ description: 'Prebuilt tools' }),
    sync: Schema.Number.check(Schema.isInt()).annotate({ description: 'Prebuilt sync functions' }),
  }),
})

export type CatalogProvider = Schema.Schema.Type<typeof CatalogProviderSchema>

export const CatalogFunctionSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.Literals(['sync', 'tool']).annotate({
    description:
      'The function type. Tools are available on an integration as soon as you create it. Syncs run only after you deploy them with `POST /functions/deployments` (`type: template`).\n',
  }),
  description: Schema.NullOr(Schema.String),
  meta: FunctionMetaSchema,
})

export type CatalogFunction = Schema.Schema.Type<typeof CatalogFunctionSchema>

export const CatalogFunctionDetailSchema = Schema.Union([
  (() => {
    const M0 = CatalogFunctionSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('tool'),
      input_json_schema: Schema.NullOr(Schema.Struct({})).annotate({
        description: 'Input JSON Schema with its referenced definitions, or null when absent.',
      }),
      output_json_schema: Schema.NullOr(Schema.Struct({})).annotate({
        description: 'Output JSON Schema with its referenced definitions, or null when absent.',
      }),
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = CatalogFunctionSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('sync'),
      input: Schema.NullOr(Schema.String).annotate({ description: 'The metadata model name' }),
      returns: Schema.Array(Schema.String).annotate({ description: 'The record model names' }),
      json_schema: Schema.NullOr(Schema.Struct({})).annotate({
        description: 'JSON Schema for the models',
      }),
      runs: Schema.NullOr(Schema.String).annotate({
        description: 'Schedule expression, e.g. `every day`.',
      }),
      auto_start: Schema.Boolean,
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({
  description: 'A catalog function with its schemas. The extra fields depend on `type`.',
})

export type CatalogFunctionDetail = Schema.Schema.Type<typeof CatalogFunctionDetailSchema>

export const ProviderTemplateFunctionSchema = Schema.Union([
  NangoSyncFunctionSchema,
  NangoActionFunctionSchema,
  ProviderTemplateToolFunctionSchema,
]).annotate({ description: 'A sync template or catalog tool definition (no deployment metadata).' })

export type ProviderTemplateFunction = Schema.Schema.Type<typeof ProviderTemplateFunctionSchema>

export const ListedNangoFunctionSchema = Schema.Union([
  (() => {
    const M0 = NangoSyncFunctionSchema
    const M1 = FunctionAvailabilitySchema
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = NangoActionFunctionSchema
    const M1 = FunctionAvailabilitySchema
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = NangoOnEventFunctionSchema
    const M1 = FunctionAvailabilitySchema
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = NangoToolFunctionSchema
    const M1 = FunctionAvailabilitySchema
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({
  description:
    'A listed function (sync, deprecated action, on-event, or tool) merged with its availability metadata.',
})

export type ListedNangoFunction = Schema.Schema.Type<typeof ListedNangoFunctionSchema>

export const FunctionCompileRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The TypeScript source code for the function.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))))

export type FunctionCompileRequest = Schema.Schema.Type<typeof FunctionCompileRequestSchema>

export const FunctionCompileResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    bundle_size_bytes: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    bundled_js: Schema.String.annotate({ description: 'The bundled JavaScript output.' }),
    compiled_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['bundle_size_bytes', 'bundled_js', 'compiled_at'].includes(key),
    ),
  ),
)

export type FunctionCompileResponse = Schema.Schema.Type<typeof FunctionCompileResponseSchema>

export const FunctionDryrunRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    integration_id: Schema.String.annotate({
      description: 'The integration ID (unique_key) that you created in Nango.',
    }),
    function_type: RunnableFunctionTypeSchema,
    code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The TypeScript source code for the function.' }),
    connection_id: Schema.String.annotate({
      description: 'The connection ID to use for the dry run.',
    }),
    input: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'Optional JSON input payload passed to the function.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'Optional metadata available to the function during the dry run.',
      }),
    ),
    checkpoint: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'Optional checkpoint payload available to sync functions during the dry run.',
      }),
    ),
    last_sync_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Optional last sync date available to sync functions during the dry run.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'integration_id',
        'function_type',
        'code',
        'connection_id',
        'input',
        'metadata',
        'checkpoint',
        'last_sync_date',
      ].includes(key),
    ),
  ),
)

export type FunctionDryrunRequest = Schema.Schema.Type<typeof FunctionDryrunRequestSchema>

export const FunctionDryrunStatusSchema = Schema.Literals([
  'waiting',
  'running',
  'success',
  'failed',
])

export type FunctionDryrunStatus = Schema.Schema.Type<typeof FunctionDryrunStatusSchema>

export const FunctionDryrunCreateResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(Schema.isUUID()),
    status: Schema.Literals(['waiting', 'running']),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'status', 'created_at'].includes(key)),
  ),
)

export type FunctionDryrunCreateResponse = Schema.Schema.Type<
  typeof FunctionDryrunCreateResponseSchema
>

export const FunctionDryrunResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(Schema.isUUID()),
    status: FunctionDryrunStatusSchema,
    integration_id: Schema.String,
    function_type: RunnableFunctionTypeSchema,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    started_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completed_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    duration_ms: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    ),
    output: Schema.optionalKey(Schema.String.annotate({ description: 'Dry run command output.' })),
    result: Schema.optionalKey(
      Schema.Unknown.annotate({ description: 'The function result, when the dry run emits one.' }),
    ),
    error: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String,
          message: Schema.String,
          payload: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Optional error payload.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['code', 'message', 'payload'].includes(key)),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'status',
        'integration_id',
        'function_type',
        'created_at',
        'updated_at',
        'started_at',
        'completed_at',
        'duration_ms',
        'output',
        'result',
        'error',
      ].includes(key),
    ),
  ),
)

export type FunctionDryrunResponse = Schema.Schema.Type<typeof FunctionDryrunResponseSchema>

export const FunctionDeploymentCodeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('function').annotate({
      description: 'Deploy submitted function source code.',
    }),
    integration_id: Schema.String.annotate({
      description: 'The integration ID (unique_key) that you created in Nango.',
    }),
    function_name: Schema.String.annotate({ description: 'The function name.' }),
    function_type: RunnableFunctionTypeSchema,
    code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The TypeScript source code for the function.' }),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional version tag for this deployment. Ignored for tools and functions.',
      }),
    ),
    allow_destructive: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow overwriting an existing standalone function with the same name.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'type',
        'integration_id',
        'function_name',
        'function_type',
        'code',
        'version',
        'allow_destructive',
      ].includes(key),
    ),
  ),
)

export type FunctionDeploymentCodeRequest = Schema.Schema.Type<
  typeof FunctionDeploymentCodeRequestSchema
>

export const FunctionDeploymentTemplateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('template').annotate({
      description: 'Deploy a template from the provider catalog onto the integration.',
    }),
    integration_id: Schema.String.annotate({
      description: 'The integration ID (unique_key) that you created in Nango.',
    }),
    template: Schema.String.annotate({
      description:
        'The template name to deploy, as listed by `GET /providers/{provider}/templates`.',
    }),
    function_type: Schema.optionalKey(Schema.Literals(['action', 'sync'])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['type', 'integration_id', 'template', 'function_type'].includes(key),
    ),
  ),
)

export type FunctionDeploymentTemplateRequest = Schema.Schema.Type<
  typeof FunctionDeploymentTemplateRequestSchema
>

export const FunctionDeploymentRequestSchema = Schema.Union([
  (() => {
    const M0 = FunctionDeploymentCodeRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('function') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = FunctionDeploymentTemplateRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('template') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
])

export type FunctionDeploymentRequest = Schema.Schema.Type<typeof FunctionDeploymentRequestSchema>

export const FunctionDeploymentResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    status: Schema.Literals(['waiting', 'running', 'success', 'failed']).annotate({
      description:
        'The status of the function deployment. Poll `GET /functions/deployments/{id}` to get the final status.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'status', 'created_at'].includes(key)),
  ),
)

export type FunctionDeploymentResponse = Schema.Schema.Type<typeof FunctionDeploymentResponseSchema>

export const FunctionDeploymentResultResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(Schema.isUUID()),
    status: Schema.Literals(['waiting', 'running', 'success', 'failed']).annotate({
      description: 'The status of the function deployment.',
    }),
    integration_id: Schema.String.annotate({
      description: 'The integration ID (unique_key) that you created in Nango.',
    }),
    function_name: Schema.String.annotate({ description: 'The function name.' }),
    function_type: RunnableFunctionTypeSchema,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    started_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completed_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    duration_ms: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    ),
    deployed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the deployment updated any functions.' }),
    ),
    deployed_functions: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String,
            version: Schema.optionalKey(
              Schema.String.annotate({ description: 'Only set for actions and syncs.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['name', 'version'].includes(key)),
          ),
        ),
      ).annotate({ description: 'Functions updated by the deployment.' }),
    ),
    output: Schema.optionalKey(
      Schema.String.annotate({ description: 'Deployment command output.' }),
    ),
    error: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String,
          message: Schema.String,
          payload: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Optional error payload.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['code', 'message', 'payload'].includes(key)),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'status',
        'integration_id',
        'function_name',
        'function_type',
        'created_at',
        'updated_at',
        'started_at',
        'completed_at',
        'duration_ms',
        'deployed',
        'deployed_functions',
        'output',
        'error',
      ].includes(key),
    ),
  ),
)

export type FunctionDeploymentResultResponse = Schema.Schema.Type<
  typeof FunctionDeploymentResultResponseSchema
>

export const TokenUrlObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    OAUTH1: Schema.optionalKey(Schema.String),
    OAUTH2: Schema.optionalKey(Schema.String),
    OAUTH2CC: Schema.optionalKey(Schema.String),
    BASIC: Schema.optionalKey(Schema.String),
    API_KEY: Schema.optionalKey(Schema.String),
    APP_STORE: Schema.optionalKey(Schema.String),
    CUSTOM: Schema.optionalKey(Schema.String),
    APP: Schema.optionalKey(Schema.String),
    NONE: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'OAUTH1',
        'OAUTH2',
        'OAUTH2CC',
        'BASIC',
        'API_KEY',
        'APP_STORE',
        'CUSTOM',
        'APP',
        'NONE',
      ].includes(key),
    ),
  ),
)

export type TokenUrlObject = Schema.Schema.Type<typeof TokenUrlObjectSchema>

export const SimplifiedJSONSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('string'),
    title: Schema.String,
    description: Schema.String,
    example: Schema.optionalKey(Schema.String),
    pattern: Schema.optionalKey(Schema.String),
    format: Schema.optionalKey(Schema.Literals(['hostname', 'uri', 'uuid', 'email'])),
    optional: Schema.optionalKey(Schema.Boolean),
    order: Schema.optionalKey(Schema.Number),
    default_value: Schema.optionalKey(Schema.String),
    hidden: Schema.optionalKey(Schema.Boolean),
    prefix: Schema.optionalKey(Schema.String),
    suffix: Schema.optionalKey(Schema.String),
    doc_section: Schema.optionalKey(Schema.String),
    secret: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'The value is sensitive and is masked once saved.' }),
    ),
    automated: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'The value is set by Nango, not entered by the user.',
      }),
    ),
    enum: Schema.optionalKey(Schema.Array(Schema.String)),
    warnings: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Warning shown when the field is set to a given value, keyed by that value.',
      }),
    ),
    visible_when: Schema.optionalKey(
      Schema.Struct({ field: Schema.String, equals: Schema.String }).annotate({
        description: 'Only show and validate this field when another field holds the given value.',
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
        'example',
        'pattern',
        'format',
        'optional',
        'order',
        'default_value',
        'hidden',
        'prefix',
        'suffix',
        'doc_section',
        'secret',
        'automated',
        'enum',
        'warnings',
        'visible_when',
      ].includes(key),
    ),
  ),
)

export type SimplifiedJSONSchema = Schema.Schema.Type<typeof SimplifiedJSONSchemaSchema>

export const BaseProviderSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String,
    display_name: Schema.String,
    auth_mode: Schema.Literals([
      'OAUTH1',
      'OAUTH2',
      'OAUTH2_CC',
      'BASIC',
      'API_KEY',
      'CUSTOM',
      'APP',
      'NONE',
      'TBA',
      'JWT',
      'BILL',
      'TWO_STEP',
      'SIGNATURE',
      'MCP_OAUTH2',
      'MCP_OAUTH2_GENERIC',
      'INSTALL_PLUGIN',
      'AWS_SIGV4',
    ]),
    proxy: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          base_url: Schema.String,
          headers: Schema.optionalKey(Schema.Struct({})),
          query: Schema.optionalKey(
            Schema.StructWithRest(Schema.Struct({ api_key: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['api_key'].includes(key)),
              ),
            ),
          ),
          retry: Schema.optionalKey(
            Schema.Struct({
              at: Schema.optionalKey(Schema.String),
              after: Schema.optionalKey(Schema.String),
            }),
          ),
          decompress: Schema.optionalKey(Schema.Boolean),
          paginate: Schema.optionalKey(Schema.Unknown),
          verification: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                method: Schema.String,
                endpoint: Schema.String,
                base_url_override: Schema.optionalKey(Schema.String),
                headers: Schema.optionalKey(Schema.Struct({})),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['method', 'endpoint', 'base_url_override', 'headers'].includes(key),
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
              'base_url',
              'headers',
              'query',
              'retry',
              'decompress',
              'paginate',
              'verification',
            ].includes(key),
          ),
        ),
      ),
    ),
    authorization_url: Schema.optionalKey(Schema.String),
    authorization_url_encode: Schema.optionalKey(Schema.Boolean),
    access_token_url: Schema.optionalKey(Schema.String),
    token_url_encode: Schema.optionalKey(Schema.Boolean),
    authorization_params: Schema.optionalKey(Schema.Struct({})),
    scope_separator: Schema.optionalKey(Schema.String),
    default_scopes: Schema.optionalKey(Schema.Array(Schema.String)),
    token_url: Schema.optionalKey(Schema.Union([Schema.String, TokenUrlObjectSchema])),
    token_params: Schema.optionalKey(Schema.Struct({})),
    authorization_url_replacements: Schema.optionalKey(Schema.Struct({})),
    authorization_url_fragment: Schema.optionalKey(Schema.String),
    redirect_uri_metadata: Schema.optionalKey(Schema.Array(Schema.String)),
    token_response_metadata: Schema.optionalKey(Schema.Array(Schema.String)),
    docs: Schema.String,
    token_expiration_buffer: Schema.optionalKey(Schema.Number),
    webhook_routing_script: Schema.optionalKey(Schema.String),
    webhook_user_defined_secret: Schema.optionalKey(Schema.Boolean),
    post_connection_script: Schema.optionalKey(Schema.String),
    pre_connection_deletion_script: Schema.optionalKey(Schema.String),
    categories: Schema.optionalKey(Schema.Array(Schema.String)),
    connection_configuration: Schema.optionalKey(Schema.Array(Schema.String)),
    connection_config: Schema.optionalKey(SimplifiedJSONSchemaSchema),
    credentials: Schema.optionalKey(
      Schema.Struct({ apiKey: Schema.optionalKey(SimplifiedJSONSchemaSchema) }),
    ),
    integration_config: Schema.optionalKey(
      Schema.Record(Schema.String, SimplifiedJSONSchemaSchema).annotate({
        description:
          'Fields set on the integration (in `integration_config` on create or update) rather than on each connection, keyed by field name.\n',
      }),
    ),
    client_registration: Schema.optionalKey(
      Schema.Literals(['dynamic', 'static', 'cimd']).annotate({
        description:
          'MCP_OAUTH2 providers only. How the OAuth client is registered: `static` requires `client_id` and `client_secret` in the integration credentials; `dynamic` and `cimd` are registered by Nango.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'name',
        'display_name',
        'auth_mode',
        'proxy',
        'authorization_url',
        'authorization_url_encode',
        'access_token_url',
        'token_url_encode',
        'authorization_params',
        'scope_separator',
        'default_scopes',
        'token_url',
        'token_params',
        'authorization_url_replacements',
        'authorization_url_fragment',
        'redirect_uri_metadata',
        'token_response_metadata',
        'docs',
        'token_expiration_buffer',
        'webhook_routing_script',
        'webhook_user_defined_secret',
        'post_connection_script',
        'pre_connection_deletion_script',
        'categories',
        'connection_configuration',
        'connection_config',
        'credentials',
        'integration_config',
        'client_registration',
      ].includes(key),
    ),
  ),
)

export type BaseProvider = Schema.Schema.Type<typeof BaseProviderSchema>

export const ProviderOAuth2Schema = Schema.StructWithRest(
  Schema.Struct({
    auth_mode: Schema.Literals(['OAUTH2', 'CUSTOM']),
    token_params: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          grant_type: Schema.optionalKey(
            Schema.Literals(['authorization_code', 'client_credentials']),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['grant_type'].includes(key)),
        ),
      ),
    ),
    disable_pkce: Schema.optionalKey(Schema.Boolean),
    refresh_params: Schema.optionalKey(
      Schema.StructWithRest(Schema.Struct({ grant_type: Schema.Literal('refresh_token') }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['grant_type'].includes(key)),
        ),
      ),
    ),
    authorization_method: Schema.optionalKey(Schema.Literals(['body', 'header'])),
    body_format: Schema.optionalKey(Schema.Literals(['form', 'json'])),
    refresh_url: Schema.optionalKey(Schema.String),
    expires_in_unit: Schema.optionalKey(Schema.Literal('milliseconds')),
    token_request_auth_method: Schema.optionalKey(
      Schema.Literals(['basic', 'custom', 'private_key_jwt', 'none']),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'auth_mode',
        'token_params',
        'disable_pkce',
        'refresh_params',
        'authorization_method',
        'body_format',
        'refresh_url',
        'expires_in_unit',
        'token_request_auth_method',
      ].includes(key),
    ),
  ),
)

export type ProviderOAuth2 = Schema.Schema.Type<typeof ProviderOAuth2Schema>

export const ProviderOAuth1Schema = Schema.StructWithRest(
  Schema.Struct({
    auth_mode: Schema.Literal('OAUTH1'),
    request_url: Schema.String,
    request_params: Schema.optionalKey(Schema.Struct({})),
    request_http_method: Schema.optionalKey(Schema.Literals(['GET', 'PUT', 'POST'])),
    token_http_method: Schema.optionalKey(Schema.Literals(['GET', 'PUT', 'POST'])),
    signature_method: Schema.Literals(['HMAC-SHA1', 'RSA-SHA1', 'PLAINTEXT']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'auth_mode',
        'request_url',
        'request_params',
        'request_http_method',
        'token_http_method',
        'signature_method',
      ].includes(key),
    ),
  ),
)

export type ProviderOAuth1 = Schema.Schema.Type<typeof ProviderOAuth1Schema>

export const ProviderSchema = Schema.Union([
  BaseProviderSchema,
  ProviderOAuth1Schema,
  ProviderOAuth2Schema,
])

export type Provider = Schema.Schema.Type<typeof ProviderSchema>

export const IntegrationSchema = Schema.StructWithRest(
  Schema.Struct({
    unique_key: Schema.String.annotate({
      description: 'The integration ID that you created in Nango.',
    }),
    display_name: Schema.String.annotate({ description: 'The provider display name.' }),
    provider: Schema.String.annotate({ description: 'The Nango API Configuration.' }),
    logo: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Absolute path to the logo of this integration (svg)',
      }),
    ),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When it was created' }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last time it was updated' }),
    forward_webhooks: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether webhooks received from this integration's provider are forwarded to your backend.",
      }),
    ),
    missing_fields: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Credential fields the integration is missing, e.g. `oauth_client_id`. Empty when the integration is fully configured, when it uses Nango-provided credentials, or when the auth mode collects everything at connection time. Field names only, never values.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'unique_key',
        'display_name',
        'provider',
        'logo',
        'created_at',
        'updated_at',
        'forward_webhooks',
        'missing_fields',
      ].includes(key),
    ),
  ),
)

export type Integration = Schema.Schema.Type<typeof IntegrationSchema>

export const IntegrationCredentialsSchema = Schema.Union([
  Schema.Struct({
    type: Schema.Literals(['OAUTH1', 'OAUTH2', 'TBA']),
    client_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    client_secret: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    scopes: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z:\/_.-]+(,[0-9a-zA-Z:\/_.-]+)*$/)),
        Schema.Null,
      ]),
    ),
    webhook_secret: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
  }),
  Schema.Struct({
    type: Schema.Literal('APP'),
    app_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    app_link: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    private_key: Schema.String.check(
      Schema.isPattern(/^-----BEGIN RSA PRIVATE KEY----.*-----END RSA PRIVATE KEY-----$/),
    ),
  }),
  Schema.Struct({
    type: Schema.Literal('CUSTOM'),
    client_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    client_secret: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    app_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    app_link: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    private_key: Schema.String.check(
      Schema.isPattern(/^-----BEGIN RSA PRIVATE KEY----.*-----END RSA PRIVATE KEY-----$/),
    ),
  }),
  Schema.Struct({
    type: Schema.Literal('MCP_OAUTH2_GENERIC'),
    client_name: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
    client_uri: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
    client_logo_uri: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
  }),
  Schema.Struct({
    type: Schema.Literal('MCP_OAUTH2'),
    client_id: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
    client_secret: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        Schema.Null,
      ]),
    ),
    scopes: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(/^(?:[0-9a-zA-Z:\/_.*-]+([, ]+[0-9a-zA-Z:\/_.*-]+)*)?$/),
        ),
        Schema.Null,
      ]),
    ),
  }),
]).annotate({
  description:
    'Integration credentials schema for different authentication types, as returned in API responses (fields may be null).',
})

export type IntegrationCredentials = Schema.Schema.Type<typeof IntegrationCredentialsSchema>

export const IntegrationCredentialsWithConfigSchema = Schema.Union([
  IntegrationCredentialsSchema,
  Schema.Struct({
    type: Schema.Literal('INTEGRATION_CONFIG'),
    auth_mode: Schema.String.annotate({
      description: "The provider's actual auth mode (e.g. AWS_SIGV4, TWO_STEP, API_KEY).",
    }),
    integration_config: Schema.Record(Schema.String, Schema.String).annotate({
      description: "The provider's `integration_config` values, keyed by the fields it declares.",
    }),
  }),
]).annotate({
  description:
    "Same as IntegrationCredentials, plus the shape returned for providers that declare an `integration_config` schema (e.g. aws-sigv4, epic, private-api-generic), alongside or instead of fixed credential fields. This variant is response-only -- it can't be submitted on create or update.\n",
})

export type IntegrationCredentialsWithConfig = Schema.Schema.Type<
  typeof IntegrationCredentialsWithConfigSchema
>

export const IntegrationFullSchema = (() => {
  const M0 = IntegrationSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      webhook_url: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]).annotate({
          description: 'Configure your integration webhooks to point to this URL',
        }),
      ),
      credentials: Schema.optionalKey(
        Schema.Union([IntegrationCredentialsWithConfigSchema, Schema.Null]),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_url', 'credentials'].includes(key)),
    ),
  )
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type IntegrationFull = Schema.Schema.Type<typeof IntegrationFullSchema>

export const TagsSchema = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
).annotate({
  description: 'Connection tags (key/value strings). Keys are normalized to lowercase.',
})

export type Tags = Schema.Schema.Type<typeof TagsSchema>

export const EndUserSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Uniquely identifies the end user.',
    jsonSchemaDeprecated: true,
  }),
  email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  display_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    ).annotate({
      description: 'Tags associated with the end user. Only accepts strings values, up to 64 keys.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ jsonSchemaDeprecated: true })

export type EndUser = Schema.Schema.Type<typeof EndUserSchema>

export const ConnectSessionInputSchema = Schema.Struct({
  tags: Schema.optionalKey(TagsSchema),
  end_user: Schema.optionalKey(
    EndUserSchema.annotate({
      description: 'Deprecated, use tags instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  organization: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'Uniquely identifies the organization the end user belongs to',
      }),
      display_name: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Deprecated, use tags instead', jsonSchemaDeprecated: true }),
  ),
  allowed_integrations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Filters which integrations the end user can interact with',
    }),
  ),
  integrations_config_defaults: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.StructWithRest(
        Schema.Struct({
          user_scopes: Schema.optionalKey(
            Schema.String.annotate({ description: 'User scopes (for Slack only)' }),
          ),
          authorization_params: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Query params passed to the OAuth flow (for OAuth2 only)',
            }),
          ),
          connection_config: Schema.optionalKey(
            Schema.Struct({
              oauth_scopes_override: Schema.optionalKey(
                Schema.String.annotate({ description: 'Override oauth scopes' }),
              ),
              oauth_client_id_override: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Set to empty string to allow end-users to provide their own OAuth client ID in Connect UI',
                }),
              ),
              oauth_client_secret_override: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Set to empty string to allow end-users to provide their own OAuth client secret in Connect UI',
                }),
              ),
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['user_scopes', 'authorization_params', 'connection_config'].includes(key),
            ),
          ),
        )
        .annotate({ description: 'the unique name of an integration' }),
    ),
  ),
  overrides: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.StructWithRest(
        Schema.Struct({
          docs_connect: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Override the url of the docs we point to in the connect flow',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['docs_connect'].includes(key)),
          ),
        )
        .annotate({ description: 'The unique name of an integration' }),
    ),
  ),
  webhook_url_override: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Override the environment's webhook URLs for the connection created by this session. When set, that connection's webhooks are sent only to this URL (the environment's primary and secondary URLs are bypassed).",
    }),
  ),
})

export type ConnectSessionInput = Schema.Schema.Type<typeof ConnectSessionInputSchema>

export const ConnectSessionReconnectInputSchema = Schema.Struct({
  connection_id: Schema.String,
  integration_id: Schema.String,
  tags: Schema.optionalKey(TagsSchema),
  end_user: Schema.optionalKey(Schema.Unknown),
  organization: Schema.optionalKey(Schema.Unknown),
  integrations_config_defaults: Schema.optionalKey(Schema.Unknown),
  overrides: Schema.optionalKey(Schema.Unknown),
  webhook_url_override: Schema.optionalKey(Schema.Unknown),
})

export type ConnectSessionReconnectInput = Schema.Schema.Type<
  typeof ConnectSessionReconnectInputSchema
>

export const ConnectSessionSchema = Schema.Struct({
  token: Schema.String.annotate({ description: 'The connect session token' }),
  connect_link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL to directly connect the user to the integration. This can be used as a magic link.',
    }),
  ),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the token expires' }),
  browser_binding_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value for the `nango_connect_session_binding` cookie. Returned only by `POST /connect/sessions` and `POST /connect/sessions/reconnect`, and absent when the instance has no signing key. Set it as an HttpOnly cookie on the Nango host so the session is bound to that browser. Only enforced on self-hosted instances that enable connect session browser binding.',
    }),
  ),
})

export type ConnectSession = Schema.Schema.Type<typeof ConnectSessionSchema>

export const OAuth1CredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    oauth_token: Schema.String,
    oauth_token_secret: Schema.String,
    type: Schema.Literal('OAUTH1'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['oauth_token', 'oauth_token_secret', 'type'].includes(key)),
  ),
)

export type OAuth1Credentials = Schema.Schema.Type<typeof OAuth1CredentialsSchema>

export const OAuth1CredentialsWithRawSchema = (() => {
  const M0 = OAuth1CredentialsSchema
  const M1 = Schema.StructWithRest(Schema.Struct({ raw: Schema.Struct({}) }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['raw'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type OAuth1CredentialsWithRaw = Schema.Schema.Type<typeof OAuth1CredentialsWithRawSchema>

export const OAuth2CredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    access_token: Schema.String,
    config_override: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String),
          client_secret: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['client_id', 'client_secret'].includes(key)),
        ),
      ),
    ),
    expires_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    refresh_token: Schema.optionalKey(Schema.String),
    type: Schema.Literal('OAUTH2'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['access_token', 'config_override', 'expires_at', 'refresh_token', 'type'].includes(key),
    ),
  ),
)

export type OAuth2Credentials = Schema.Schema.Type<typeof OAuth2CredentialsSchema>

export const OAuth2CredentialsWithRawSchema = (() => {
  const M0 = OAuth2CredentialsSchema
  const M1 = Schema.StructWithRest(Schema.Struct({ raw: Schema.Struct({}) }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['raw'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type OAuth2CredentialsWithRaw = Schema.Schema.Type<typeof OAuth2CredentialsWithRawSchema>

export const BasicApiCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    password: Schema.String,
    type: Schema.Literal('BASIC'),
    username: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['password', 'type', 'username'].includes(key)),
  ),
)

export type BasicApiCredentials = Schema.Schema.Type<typeof BasicApiCredentialsSchema>

export const ApiKeyCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({ apiKey: Schema.String, type: Schema.Literal('API_KEY') }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey', 'type'].includes(key))),
)

export type ApiKeyCredentials = Schema.Schema.Type<typeof ApiKeyCredentialsSchema>

export const AppCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    access_token: Schema.String,
    expires_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    raw: Schema.Struct({}),
    type: Schema.Literal('APP'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['access_token', 'expires_at', 'raw', 'type'].includes(key)),
  ),
)

export type AppCredentials = Schema.Schema.Type<typeof AppCredentialsSchema>

export const JwtCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    expires_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    issuerId: Schema.optionalKey(Schema.String),
    privateKey: Schema.Union([
      Schema.StructWithRest(Schema.Struct({ id: Schema.String, secret: Schema.String }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['id', 'secret'].includes(key)),
        ),
      ),
      Schema.String,
    ]),
    privateKeyId: Schema.optionalKey(Schema.String),
    token: Schema.optionalKey(Schema.String),
    type: Schema.Literal('JWT'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['expires_at', 'issuerId', 'privateKey', 'privateKeyId', 'token', 'type'].includes(key),
    ),
  ),
)

export type JwtCredentials = Schema.Schema.Type<typeof JwtCredentialsSchema>

export const OAuth2ClientCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    client_id: Schema.String,
    client_secret: Schema.String,
    expires_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    token: Schema.String,
    type: Schema.Literal('OAUTH2_CC'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['client_id', 'client_secret', 'expires_at', 'token', 'type'].includes(key),
    ),
  ),
)

export type OAuth2ClientCredentials = Schema.Schema.Type<typeof OAuth2ClientCredentialsSchema>

export const OAuth2ClientCredentialsWithRawSchema = (() => {
  const M0 = OAuth2ClientCredentialsSchema
  const M1 = Schema.StructWithRest(Schema.Struct({ raw: Schema.Struct({}) }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['raw'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type OAuth2ClientCredentialsWithRaw = Schema.Schema.Type<
  typeof OAuth2ClientCredentialsWithRawSchema
>

export const AppStoreCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    access_token: Schema.String,
    expires_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    private_key: Schema.String,
    type: Schema.optionalKey(Schema.Literal('APP_STORE')),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['access_token', 'expires_at', 'private_key', 'type'].includes(key),
    ),
  ),
)

export type AppStoreCredentials = Schema.Schema.Type<typeof AppStoreCredentialsSchema>

export const AppStoreCredentialsWithRawSchema = (() => {
  const M0 = AppStoreCredentialsSchema
  const M1 = Schema.StructWithRest(Schema.Struct({ raw: Schema.Struct({}) }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['raw'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type AppStoreCredentialsWithRaw = Schema.Schema.Type<typeof AppStoreCredentialsWithRawSchema>

export const UnauthCredentialsSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type UnauthCredentials = Schema.Schema.Type<typeof UnauthCredentialsSchema>

export const CustomCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({ raw: Schema.Struct({}), type: Schema.Literal('CUSTOM') }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['raw', 'type'].includes(key))),
)

export type CustomCredentials = Schema.Schema.Type<typeof CustomCredentialsSchema>

export const TbaCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    config_override: Schema.StructWithRest(
      Schema.Struct({
        client_id: Schema.optionalKey(Schema.String),
        client_secret: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['client_id', 'client_secret'].includes(key)),
      ),
    ),
    token_id: Schema.String,
    token_secret: Schema.String,
    type: Schema.Literal('TBA'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['config_override', 'token_id', 'token_secret', 'type'].includes(key),
    ),
  ),
)

export type TbaCredentials = Schema.Schema.Type<typeof TbaCredentialsSchema>

export const BillCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    dev_key: Schema.String,
    expires_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    organization_id: Schema.String,
    password: Schema.String,
    session_id: Schema.optionalKey(Schema.String),
    type: Schema.Literal('BILL'),
    user_id: Schema.optionalKey(Schema.String),
    username: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => ['raw'].every((key) => key in input)),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'dev_key',
        'expires_at',
        'organization_id',
        'password',
        'session_id',
        'type',
        'user_id',
        'username',
      ].includes(key),
    ),
  ),
)

export type BillCredentials = Schema.Schema.Type<typeof BillCredentialsSchema>

export const BillCredentialsWithRawSchema = (() => {
  const M0 = BillCredentialsSchema
  const M1 = Schema.StructWithRest(Schema.Struct({ raw: Schema.Struct({}) }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['raw'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type BillCredentialsWithRaw = Schema.Schema.Type<typeof BillCredentialsWithRawSchema>

export const TwoStepCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    expires_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    raw: Schema.Struct({}),
    token: Schema.optionalKey(Schema.String),
    type: Schema.Literal('TWO_STEP'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['expires_at', 'raw', 'token', 'type'].includes(key)),
  ),
)

export type TwoStepCredentials = Schema.Schema.Type<typeof TwoStepCredentialsSchema>

export const SignatureCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    expires_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    password: Schema.String,
    token: Schema.optionalKey(Schema.String),
    type: Schema.Literal('SIGNATURE'),
    username: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['expires_at', 'password', 'token', 'type', 'username'].includes(key),
    ),
  ),
)

export type SignatureCredentials = Schema.Schema.Type<typeof SignatureCredentialsSchema>

export const AllAuthCredentialsSchema = Schema.Union([
  OAuth1CredentialsWithRawSchema,
  OAuth2CredentialsWithRawSchema,
  BasicApiCredentialsSchema,
  ApiKeyCredentialsSchema,
  AppCredentialsSchema,
  JwtCredentialsSchema,
  OAuth2ClientCredentialsWithRawSchema,
  AppStoreCredentialsWithRawSchema,
  UnauthCredentialsSchema,
  CustomCredentialsSchema,
  TbaCredentialsSchema,
  BillCredentialsWithRawSchema,
  TwoStepCredentialsSchema,
  SignatureCredentialsSchema,
])

export type AllAuthCredentials = Schema.Schema.Type<typeof AllAuthCredentialsSchema>

export const UnauthCredentialsWithTypeSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('NONE') }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))

export type UnauthCredentialsWithType = Schema.Schema.Type<typeof UnauthCredentialsWithTypeSchema>

export const ConnectionEndUserSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Uniquely identifies the end user.',
    jsonSchemaDeprecated: true,
  }),
  email: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({ jsonSchemaDeprecated: true }),
  ),
  display_name: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({ jsonSchemaDeprecated: true }),
  ),
  tags: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Tags associated with the end user. Only accepts strings values, up to 64 keys.',
      jsonSchemaDeprecated: true,
    }),
  ),
  organization: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        id: Schema.String.annotate({
          description: 'Uniquely identifies the organization the end user belongs to',
        }),
        display_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      Schema.Null,
    ]).annotate({ jsonSchemaDeprecated: true }),
  ),
}).annotate({ jsonSchemaDeprecated: true })

export type ConnectionEndUser = Schema.Schema.Type<typeof ConnectionEndUserSchema>

export const ConnectionErrorSchema = Schema.Struct({
  type: Schema.Literals(['auth', 'sync']).annotate({ jsonSchemaExamples: ['auth'] }),
  log_id: Schema.String.annotate({ jsonSchemaExamples: ['VrnbtykXJFckCm3HP93t'] }),
})

export type ConnectionError = Schema.Schema.Type<typeof ConnectionErrorSchema>

export const ConnectionFullSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  connection_id: Schema.String,
  provider_config_key: Schema.String,
  provider: Schema.String,
  errors: Schema.Array(ConnectionErrorSchema),
  end_user: Schema.optionalKey(
    Schema.Union([ConnectionEndUserSchema, Schema.Null]).annotate({ jsonSchemaDeprecated: true }),
  ),
  metadata: Schema.Unknown,
  connection_config: Schema.Unknown,
  tags: TagsSchema,
  created_at: Schema.String,
  updated_at: Schema.String,
  last_fetched_at: Schema.String,
  credentials: AllAuthCredentialsSchema,
})

export type ConnectionFull = Schema.Schema.Type<typeof ConnectionFullSchema>

type NangoModelFieldType = {
  array?: boolean
  dynamic?: boolean
  model?: boolean
  name: string
  optional?: boolean
  tsType?: boolean
  union?: boolean
  value: string | number | boolean | { [key: string]: unknown }
}

export const NangoModelFieldSchema: Schema.Codec<NangoModelFieldType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      array: Schema.optionalKey(Schema.Boolean),
      dynamic: Schema.optionalKey(Schema.Boolean),
      model: Schema.optionalKey(Schema.Boolean),
      name: Schema.String,
      optional: Schema.optionalKey(Schema.Boolean),
      tsType: Schema.optionalKey(Schema.Boolean),
      union: Schema.optionalKey(Schema.Boolean),
      value: Schema.Union([Schema.String, Schema.Number, Schema.Boolean, Schema.Unknown]),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['array', 'dynamic', 'model', 'name', 'optional', 'tsType', 'union', 'value'].includes(key),
      ),
    ),
  )

export type NangoModelField = Schema.Schema.Type<typeof NangoModelFieldSchema>

export const NangoModelSchema = Schema.StructWithRest(
  Schema.Struct({
    fields: Schema.Array(NangoModelFieldSchema),
    isAnon: Schema.optionalKey(Schema.Boolean),
    name: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['fields', 'isAnon', 'name'].includes(key)),
  ),
)

export type NangoModel = Schema.Schema.Type<typeof NangoModelSchema>

export const IntegrationNangoManagedCredentialsInputSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('NANGO_MANAGED') }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
  .annotate({
    description:
      "Uses a Nango-managed developer app instead of your own credentials. Only available when creating an integration for an `OAUTH1`, `OAUTH2`, or `APP` provider that Nango has a managed app for. Can't be combined with `integration_config` or `custom`, and the credentials can't be edited afterwards.\n",
  })

export type IntegrationNangoManagedCredentialsInput = Schema.Schema.Type<
  typeof IntegrationNangoManagedCredentialsInputSchema
>

export const IntegrationCredentialsInputSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literals(['OAUTH1', 'OAUTH2', 'TBA']),
      client_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      client_secret: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      scopes: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^(?:[0-9a-zA-Z:\/_.*-]+(,[0-9a-zA-Z:\/_.*-]+)*)?$/)),
      ),
      webhook_secret: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'client_id', 'client_secret', 'scopes', 'webhook_secret'].includes(key),
      ),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('APP'),
      app_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      app_link: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      private_key: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^-----BEGIN RSA PRIVATE KEY----[\s\S]*-----END RSA PRIVATE KEY-----$/),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'app_id', 'app_link', 'private_key'].includes(key),
      ),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('CUSTOM'),
      client_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      client_secret: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      app_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      app_link: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      private_key: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^-----BEGIN RSA PRIVATE KEY----[\s\S]*-----END RSA PRIVATE KEY-----$/),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'client_id', 'client_secret', 'app_id', 'app_link', 'private_key'].includes(key),
      ),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('MCP_OAUTH2_GENERIC'),
      client_name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      client_uri: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'A URL, or an empty string.' }),
      ),
      client_logo_uri: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'client_name', 'client_uri', 'client_logo_uri'].includes(key),
      ),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('MCP_OAUTH2'),
      client_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      client_secret: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      scopes: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:[0-9a-zA-Z:\/_.*-]+([, ]+[0-9a-zA-Z:\/_.*-]+)*)?$/),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'client_id', 'client_secret', 'scopes'].includes(key),
      ),
    ),
  ),
]).annotate({
  description:
    'Integration credentials schema accepted in create/update request bodies. Only `type` is required: developer app credentials can be omitted at creation and supplied later, either with an update request or per connection at connection time. Fields left out of an update are kept as-is rather than cleared. MCP_OAUTH2 is the exception — static creation requires both client_id and client_secret, while dynamic and CIMD providers reject those fields because Nango manages them. Optional fields must not be null.\n',
})

export type IntegrationCredentialsInput = Schema.Schema.Type<
  typeof IntegrationCredentialsInputSchema
>

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'An Environment API key from your Nango environment, or an Account API key for account-level endpoints.',
}

export const BadRequestResponse = {
  description: 'Bad request',
  content: { 'application/json': { schema: StdErrorSchema } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: StdErrorSchema } },
}
export const NotFoundResponse = {
  description: 'Not Found',
  content: { 'application/json': { schema: StdErrorSchema } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: StdErrorSchema } },
}
export const ServerErrorResponse = {
  description: 'Server error',
  content: { 'application/json': { schema: StdErrorSchema } },
}
export const ServiceUnavailableResponse = {
  description: 'Service unavailable',
  content: { 'application/json': { schema: StdErrorSchema } },
}
export const GatewayTimeoutResponse = {
  description: 'Gateway timeout',
  content: { 'application/json': { schema: StdErrorSchema } },
}

export const getCatalogProvidersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(CatalogProviderSchema),
      pagination: Schema.Struct({
        total: Schema.Number.check(Schema.isInt()),
        page: Schema.Number.check(Schema.isInt()),
        limit: Schema.Number.check(Schema.isInt()),
      }),
    }),
  ),
})

export const getCatalogProvidersProviderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: CatalogProviderSchema })),
})

export const getCatalogProvidersProviderFunctionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literals(['sync', 'tool'])),
      search: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(CatalogFunctionSchema),
      pagination: Schema.Struct({
        total: Schema.Number.check(Schema.isInt()),
        page: Schema.Number.check(Schema.isInt()),
        limit: Schema.Number.check(Schema.isInt()),
      }),
    }),
  ),
})

export const getCatalogProvidersProviderFunctionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String, name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['sync', 'tool'])) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: CatalogFunctionDetailSchema })),
})

export const getProvidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Array(ProviderSchema) })),
})

export const getProvidersProviderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: ProviderSchema })),
})

export const getProvidersProviderTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(ProviderTemplateFunctionSchema) }),
  ),
})

export const getIntegrationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Array(IntegrationSchema) })),
})

export const postIntegrationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      unique_key: Schema.String.annotate({
        description:
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
      }),
      provider: Schema.String.annotate({ description: 'The provider unique name.' }),
      display_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The integration display name.' }),
      ),
      forward_webhooks: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to forward webhooks received for this integration. Defaults to true.',
        }),
      ),
      credentials: Schema.optionalKey(
        Schema.Union([
          IntegrationCredentialsInputSchema,
          IntegrationNangoManagedCredentialsInputSchema,
        ]).annotate({
          description:
            'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
        }),
      ),
      integration_config: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
        }),
      ),
      custom: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: IntegrationSchema })),
})

export const postIntegrationsQuickstartHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      unique_key: Schema.String.annotate({
        description:
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
      }),
      provider: Schema.String.annotate({ description: 'The provider unique name.' }),
      display_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The integration display name.' }),
      ),
      forward_webhooks: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to forward webhooks for this integration.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: IntegrationSchema })),
})

export const getIntegrationsUniqueKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['webhook', 'credentials']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: IntegrationFullSchema })),
})

export const deleteIntegrationsUniqueKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })),
})

export const patchIntegrationsUniqueKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      unique_key: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A unique integration ID, which you will use in the other API calls to reference this integration.',
        }),
      ),
      display_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The integration display name.' }),
      ),
      forward_webhooks: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to forward webhooks received for this integration.',
        }),
      ),
      credentials: Schema.optionalKey(
        IntegrationCredentialsInputSchema.annotate({
          description:
            'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
        }),
      ),
      integration_config: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
        }),
      ),
      custom: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: IntegrationSchema })),
})

export const getIntegrationsUniqueKeyFunctionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literals(['sync', 'on-event', 'tool'])),
      search: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(ListedNangoFunctionSchema),
      pagination: Schema.Struct({
        total: Schema.Number.check(Schema.isInt()),
        page: Schema.Number.check(Schema.isInt()),
        limit: Schema.Number.check(Schema.isInt()),
      }),
    }),
  ),
})

export const getIntegrationsUniqueKeyFunctionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ uniqueKey: Schema.String, name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['sync', 'on-event', 'tool'])) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: ListedNangoFunctionSchema })),
})

export const deleteIntegrationsUniqueKeyFunctionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ uniqueKey: Schema.String, name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.Literals(['action', 'sync', 'tool', 'function']) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Struct({ success: Schema.Boolean }) }),
  ),
})

export const getIntegrationsUniqueKeyFunctionsNameCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ uniqueKey: Schema.String, name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['sync', 'on-event', 'tool'])) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['sync', 'action', 'on-event', 'tool']).annotate({
        description: 'The function type. `action` is deprecated.',
      }),
      code: Schema.String.annotate({ description: 'The TypeScript source code of the function.' }),
    }),
  ),
})

export const getConnectionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectionId: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      endUserId: Schema.optionalKey(Schema.String),
      endUserOrganizationId: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(TagsSchema),
      limit: Schema.optionalKey(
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
      ),
      page: Schema.optionalKey(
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connections: Schema.Array(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The internal Nango ID used for the connection.',
          }),
          connection_id: Schema.String.annotate({
            description: 'The connection ID used to create the connection.',
          }),
          provider: Schema.String.annotate({ description: 'The Nango API Configuration.' }),
          provider_config_key: Schema.String.annotate({
            description:
              'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
          }),
          created: Schema.String.annotate({ description: 'Connection creation date.' }),
          metadata: Schema.Union([Schema.Struct({}), Schema.Null]).annotate({
            description: 'Custom metadata attached to the connection',
          }),
          tags: TagsSchema,
          errors: Schema.Array(ConnectionErrorSchema).annotate({
            description:
              'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
          }),
          end_user: Schema.optionalKey(
            Schema.Union([ConnectionEndUserSchema, Schema.Null]).annotate({
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postConnectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The connection ID used to create the connection.' }),
      ),
      provider_config_key: Schema.String.annotate({
        description: 'The integration ID that you created on Nango.',
      }),
      access_token: Schema.optionalKey(
        Schema.String.annotate({ description: '(OAuth 2, required) Existing access token.' }),
      ),
      refresh_token: Schema.optionalKey(
        Schema.String.annotate({
          description: '(OAuth 2, optional) Pass the refresh token if you have it.',
        }),
      ),
      expires_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: '(OAuth 2, optional) Safer and preferred.' }),
      ),
      expires_in: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: '(OAuth 2, optional) In seconds.',
        }),
      ),
      no_expiration: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
        }),
      ),
      oauth_client_id_override: Schema.optionalKey(
        Schema.String.annotate({
          description: "(OAuth2, optional) Override the integration's OAuth client id",
        }),
      ),
      oauth_client_secret_override: Schema.optionalKey(
        Schema.String.annotate({
          description: "(OAuth2, optional) Override the integration's OAuth client secret",
        }),
      ),
      oauth_token: Schema.optionalKey(
        Schema.String.annotate({
          description: '(OAuth 1, required) The client token to be attached to the connection.',
        }),
      ),
      oauth_token_secret: Schema.optionalKey(
        Schema.String.annotate({
          description:
            '(OAuth 1, required) The client token secret to be attached to the connection.',
        }),
      ),
      metadata: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: '(OAuth, required for some APIs) Metadata to be attached to the connection.',
        }),
      ),
      connection_config: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
        }),
      ),
      username: Schema.optionalKey(
        Schema.String.annotate({
          description: '(Basic, required) username to be attached to the connection.',
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: '(Basic, required) password to be attached to the connection.',
        }),
      ),
      api_key: Schema.optionalKey(
        Schema.String.annotate({
          description: '(API Key, required) API key to be attached to the connection.',
        }),
      ),
    }),
  ),
})

export const getConnectionConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider_config_key: Schema.String,
      force_refresh: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      refresh_token: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionFullSchema),
})

export const deleteConnectionConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ provider_config_key: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postConnectionMetadataHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.Union([
        Schema.String.annotate({
          description: 'The connection ID used to set the metadata on.',
          jsonSchemaExamples: ['connection-123'],
        }),
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] })).annotate({
          description:
            'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        }),
      ]),
      provider_config_key: Schema.String.annotate({
        description: 'The integration ID used to create the connection (aka Unique Key).',
      }),
      metadata: Schema.Struct({}),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
            jsonSchemaExamples: ['connection-123'],
          }),
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] })).annotate(
            {
              description:
                'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            },
          ),
        ]),
      ),
      provider_config_key: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The integration ID used to create the connection (aka Unique Key).',
        }),
      ),
      metadata: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
})

export const patchConnectionMetadataHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.Union([
        Schema.String.annotate({
          description:
            'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
          jsonSchemaExamples: ['connection-123'],
        }),
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] })).annotate({
          description:
            'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        }),
      ]),
      provider_config_key: Schema.String.annotate({
        description: 'The integration ID used to create the connection (aka Unique Key).',
      }),
      metadata: Schema.Struct({}),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
            jsonSchemaExamples: ['connection-123'],
          }),
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] })).annotate(
            {
              description:
                'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            },
          ),
        ]),
      ),
      provider_config_key: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The integration ID used to create the connection (aka Unique Key).',
        }),
      ),
      metadata: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
})

export const postConnectionConnectionIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'provider-config-key': Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const patchConnectionConnectionIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'provider-config-key': Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getConnectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectionId: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      endUserId: Schema.optionalKey(Schema.String),
      endUserOrganizationId: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(TagsSchema),
      limit: Schema.optionalKey(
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
      ),
      page: Schema.optionalKey(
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connections: Schema.Array(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The internal Nango ID used for the connection.',
          }),
          connection_id: Schema.String.annotate({
            description: 'The connection ID used to create the connection.',
          }),
          provider: Schema.String.annotate({ description: 'The Nango API Configuration.' }),
          provider_config_key: Schema.String.annotate({
            description:
              'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
          }),
          created: Schema.String.annotate({ description: 'Connection creation date.' }),
          metadata: Schema.Union([Schema.Struct({}), Schema.Null]).annotate({
            description: 'Custom metadata attached to the connection',
          }),
          tags: TagsSchema,
          errors: Schema.Array(ConnectionErrorSchema).annotate({
            description:
              'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
          }),
          end_user: Schema.optionalKey(
            Schema.Union([ConnectionEndUserSchema, Schema.Null]).annotate({
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postConnectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider_config_key: Schema.String.annotate({
        description: 'The integration ID that you created on Nango.',
      }),
      metadata: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: '(OAuth, required for some APIs) Metadata to be attached to the connection.',
        }),
      ),
      connection_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The connection ID used to create the connection.' }),
      ),
      connection_config: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
        }),
      ),
      credentials: Schema.Union([
        OAuth1CredentialsSchema,
        OAuth2CredentialsSchema,
        BasicApiCredentialsSchema,
        ApiKeyCredentialsSchema,
        OAuth2ClientCredentialsSchema,
        UnauthCredentialsWithTypeSchema,
        TbaCredentialsSchema,
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.Literal('APP'),
            app_id: Schema.String,
            installation_id: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['type', 'app_id', 'installation_id'].includes(key)),
          ),
        ),
      ]).annotate({ description: 'The credentials to be attached to the connection.' }),
      tags: Schema.optionalKey(TagsSchema),
      end_user: Schema.optionalKey(
        EndUserSchema.annotate({
          description: 'Deprecated, use tags instead',
          jsonSchemaDeprecated: true,
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionFullSchema),
})

export const getConnectionsConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider_config_key: Schema.String,
      force_refresh: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      refresh_token: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      refresh_github_app_jwt_token: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionFullSchema),
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ provider_config_key: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const patchConnectionsConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ provider_config_key: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.optionalKey(TagsSchema),
      webhook_url_override: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
        }),
      ),
      end_user: Schema.optionalKey(
        EndUserSchema.annotate({
          description: 'Deprecated, use tags instead',
          jsonSchemaDeprecated: true,
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postConnectionsMetadataHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.Union([
        Schema.String.annotate({
          description: 'The connection ID used to set the metadata on.',
          jsonSchemaExamples: ['connection-123'],
        }),
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] })).annotate({
          description:
            'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        }),
      ]),
      provider_config_key: Schema.String.annotate({
        description: 'The integration ID used to create the connection (aka Unique Key).',
      }),
      metadata: Schema.Struct({}),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
            jsonSchemaExamples: ['connection-123'],
          }),
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] })).annotate(
            {
              description:
                'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            },
          ),
        ]),
      ),
      provider_config_key: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The integration ID used to create the connection (aka Unique Key).',
        }),
      ),
      metadata: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
})

export const patchConnectionsMetadataHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.Union([
        Schema.String.annotate({
          description:
            'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
          jsonSchemaExamples: ['connection-123'],
        }),
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] })).annotate({
          description:
            'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        }),
      ]),
      provider_config_key: Schema.String.annotate({
        description: 'The integration ID used to create the connection (aka Unique Key).',
      }),
      metadata: Schema.Struct({}),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
            jsonSchemaExamples: ['connection-123'],
          }),
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] })).annotate(
            {
              description:
                'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            },
          ),
        ]),
      ),
      provider_config_key: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The integration ID used to create the connection (aka Unique Key).',
        }),
      ),
      metadata: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
})

export const postConnectionsConnectionIdToolsNameCallsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ connectionId: Schema.String, name: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'provider-config-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        input: Schema.optionalKey(
          Schema.Unknown.annotate({
            description: "Input matching the tool's schema. Omit for tools that take no input.",
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['input'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getScriptsConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['nango', 'openai'])) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerConfigKey: Schema.optionalKey(Schema.String),
      syncs: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['github-issues'] }),
            ),
            enabled: Schema.optionalKey(Schema.Boolean),
            type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['sync'] })),
            json_schema: Schema.optionalKey(Schema.Struct({})),
            runs: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['every 30 minutes'] }),
            ),
            track_deletes: Schema.optionalKey(Schema.Boolean),
            auto_start: Schema.optionalKey(Schema.Boolean),
            last_deployed: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2024-02-01T09:09:03.502Z'] }),
            ),
            is_public: Schema.optionalKey(Schema.Boolean),
            pre_built: Schema.optionalKey(Schema.Boolean),
            version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.0.3'] })),
            attributes: Schema.optionalKey(Schema.Struct({})),
            input: Schema.optionalKey(Schema.Struct({})),
            returns: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['GithubIssue'] })),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: [
                  "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                ],
              }),
            ),
            scopes: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['public_repo'] })),
            ),
            endpoints: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            webhookSubscriptions: Schema.optionalKey(Schema.Array(Schema.String)),
            models: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.String,
                  fields: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                }),
              ),
            ),
          }),
        ),
      ),
      actions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['github-issues'] }),
            ),
            type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['action'] })),
            last_deployed: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2024-02-28T20:16:38.052Z'] }),
            ),
            is_public: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
            pre_built: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
            version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['4'] })),
            attributes: Schema.optionalKey(Schema.Struct({})),
            input: Schema.optionalKey(Schema.Struct({})),
            returns: Schema.optionalKey(Schema.Struct({})),
            description: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: [
                  "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                ],
              }),
            ),
            scopes: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['public_repo'] })),
            ),
            endpoints: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            models: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.String,
                  fields: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                }),
              ),
            ),
          }),
        ).annotate({
          description: 'Deprecated action definitions. Use tools for new on-demand functions.',
        }),
      ),
      'on-events': Schema.optionalKey(Schema.Array(Schema.String)),
      provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['github'] })),
    }),
  ),
})

export const postFunctionsCompileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FunctionCompileRequestSchema),
  response: Schema.toStandardSchemaV1(FunctionCompileResponseSchema),
})

export const postFunctionsDryrunsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FunctionDryrunRequestSchema),
  response: Schema.toStandardSchemaV1(FunctionDryrunCreateResponseSchema),
})

export const getFunctionsDryrunsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(FunctionDryrunResponseSchema),
})

export const postFunctionsDeploymentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FunctionDeploymentRequestSchema),
  response: Schema.toStandardSchemaV1(FunctionDeploymentResponseSchema),
})

export const getFunctionsDeploymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(FunctionDeploymentResultResponseSchema),
})

export const getRecordsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      model: Schema.String,
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      ),
      filter: Schema.optionalKey(Schema.Literals(['added', 'updated', 'deleted'])),
      modified_after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      delta: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
        ),
      ),
      variant: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'connection-id': Schema.String, 'provider-config-key': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      records: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            'your-properties': Schema.optionalKey(
              Schema.String.annotate({
                description: 'The data Nango synced in for you',
                jsonSchemaExamples: [
                  'Your synced data, in the schema you (or Nango) defined in script',
                ],
              }),
            ),
            _nango_metadata: Schema.optionalKey(
              Schema.Struct({
                deleted_at: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    Schema.Null,
                  ]).annotate({
                    description: 'The timestamp at which Nango detected the record as deleted',
                  }),
                ),
                last_action: Schema.optionalKey(
                  Schema.Literals(['ADDED', 'UPDATED', 'DELETED']).annotate({
                    description: 'The last action seen on this record',
                  }),
                ),
                first_seen_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'The timestamp at which Nango first saw this record',
                    jsonSchemaExamples: ['2023-09-18T15:20:35.941305+00:00'],
                  }),
                ),
                last_modified_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The timestamp at which Nango last detected a change to this record',
                    jsonSchemaExamples: ['2023-09-18T15:20:35.941305+00:00'],
                  }),
                ),
                cursor: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The current cursor of the record. Use this to fetch records updated after this record',
                    jsonSchemaExamples: [
                      'MjAyNC0wMy0wNFQwNjo1OTo1MS40NzE0NDEtMDU6MDB8fDE1Y2NjODA1LTY0ZDUtNDk0MC1hN2UwLTQ1ZmM3MDQ5OTdhMQ==',
                    ],
                  }),
                ),
                pruned_at: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    Schema.Null,
                  ]).annotate({
                    description: 'The timestamp at which the record payload was pruned (emptied)',
                  }),
                ),
              }),
            ),
          }),
        ),
      ),
      next_cursor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The base64-encoded cursor for pagination',
          jsonSchemaExamples: [
            'MjAyMy0xMS0xN1QxMTo0NzoxNC40NDcrMDI6MDB8fDAzZTA1NzIxLWNiZmQtNGYxNS1iYTNhLWFlNjM2Y2MwNmEw==',
          ],
        }),
      ),
    }),
  ),
})

export const patchRecordsPruneHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'connection-id': Schema.String, 'provider-config-key': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      model: Schema.String.annotate({ description: 'The data model to prune records from' }),
      variant: Schema.optionalKey(
        Schema.String.annotate({ description: 'The variant of the model' }),
      ),
      until_cursor: Schema.String.annotate({
        description:
          'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
      }),
      limit: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(10000),
        ).annotate({
          description: 'The maximum number of records to prune in this request. Defaults to 1000.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of records pruned in this request',
        jsonSchemaExamples: [150],
      }),
      has_more: Schema.Boolean.annotate({
        description:
          'Indicates if there are potentially more records to prune.\n- `true`: There may be more records that need pruning\n- `false`: All records up to the cursor have been pruned',
        jsonSchemaExamples: [true],
      }),
    }),
  ),
})

export const postSyncTriggerHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider_config_key: Schema.String.annotate({
        description: 'The ID of the integration that you established within Nango.',
      }),
      connection_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
        }),
      ),
      syncs: Schema.Union([
        Schema.Array(
          Schema.String.annotate({
            description: 'Sync name',
            jsonSchemaExamples: ['github-issues'],
          }),
        ).annotate({
          description:
            'A list of sync names that you wish to pause. If empty, all syncs are triggered',
        }),
        Schema.Array(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'The name of the sync' }),
            variant: Schema.optionalKey(
              Schema.String.annotate({ description: 'The variant name' }),
            ),
          }).annotate({
            jsonSchemaExamples: [{ name: 'github-issues', variant: 'custom-variant' }],
          }),
        ).annotate({
          description:
            'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
        }),
      ]),
      opts: Schema.optionalKey(
        Schema.Struct({
          reset: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
            }),
          ),
          emptyCache: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
            }),
          ),
        }).annotate({ description: 'Options for triggering the sync.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })),
})

export const postSyncStartHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider_config_key: Schema.String.annotate({
        description: 'The ID of the integration that you established within Nango.',
      }),
      connection_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
        }),
      ),
      syncs: Schema.Union([
        Schema.Array(
          Schema.String.annotate({
            description: 'Sync name',
            jsonSchemaExamples: ['github-issues'],
          }),
        ).annotate({
          description:
            'A list of sync names that you wish to start. If empty, all syncs are triggered',
        }),
        Schema.Array(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'The name of the sync' }),
            variant: Schema.optionalKey(
              Schema.String.annotate({ description: 'The variant name' }),
            ),
          }).annotate({
            jsonSchemaExamples: [{ name: 'github-issues', variant: 'custom-variant' }],
          }),
        ).annotate({
          description:
            'A list of sync object (with a name and variant properties) that you wish to start.',
        }),
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })),
})

export const postSyncPauseHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider_config_key: Schema.String.annotate({
        description: 'The ID of the integration that you established within Nango.',
      }),
      connection_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
        }),
      ),
      syncs: Schema.Union([
        Schema.Array(
          Schema.String.annotate({
            description: 'Sync name',
            jsonSchemaExamples: ['github-issues'],
          }),
        ).annotate({
          description:
            'A list of sync names that you wish to pause. If empty, all syncs are triggered',
        }),
        Schema.Array(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'The name of the sync' }),
            variant: Schema.optionalKey(
              Schema.String.annotate({ description: 'The variant name' }),
            ),
          }).annotate({
            jsonSchemaExamples: [{ name: 'github-issues', variant: 'custom-variant' }],
          }),
        ).annotate({
          description:
            'A list of sync object (with a name and variant properties) that you wish to start.',
        }),
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })),
})

export const getSyncStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider_config_key: Schema.String,
      syncs: Schema.String,
      connection_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      syncs: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'The unique identifier for the sync.' }),
            ),
            connection_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'The ID of the connection' }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of the sync.' }),
            ),
            variant: Schema.optionalKey(
              Schema.String.annotate({ description: 'The variant of the sync.' }),
            ),
            status: Schema.optionalKey(
              Schema.Literals(['RUNNING', 'PAUSED', 'STOPPED', 'SUCCESS', 'ERROR']).annotate({
                description: 'The current status of the sync.',
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(['INCREMENTAL', 'INITIAL']).annotate({
                description: 'The most recent sync type completed',
                jsonSchemaDeprecated: true,
              }),
            ),
            finishedAt: Schema.optionalKey(
              Schema.String.annotate({
                description: 'ISO string of the most recently completed sync',
              }),
            ),
            nextScheduledSyncAt: Schema.optionalKey(
              Schema.String.annotate({ description: 'ISO string of the next scheduled sync time' }),
            ),
            frequency: Schema.optionalKey(
              Schema.String.annotate({ description: 'The execution frequency of the sync' }),
            ),
            latestResult: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
              }),
            ),
            recordCount: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'Total count of records for each model synced by the sync',
              }),
            ),
            checkpoint: Schema.optionalKey(
              Schema.Union([Schema.Struct({}), Schema.Null]).annotate({
                description:
                  'Last checkpoint saved during sync execution. Null if no checkpoint exists.',
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postSyncNameVariantVariantHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, variant: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider_config_key: Schema.String.annotate({
        description: 'The integration ID used when creating the connection',
      }),
      connection_id: Schema.String.annotate({
        description: 'The ID of the connection to create the sync variant for',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier for the created sync variant',
      }),
      name: Schema.String.annotate({ description: 'The name of the sync' }),
      variant: Schema.String.annotate({ description: 'The name of the variant' }),
    }),
  ),
})

export const deleteSyncNameVariantVariantHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, variant: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider_config_key: Schema.String.annotate({
        description: 'The integration ID used when creating the connection',
      }),
      connection_id: Schema.String.annotate({
        description: 'The ID of the connection the sync variant belongs to',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.Boolean.annotate({ description: 'Indicates if the deletion was successful' }),
    }),
  ),
})

export const putSyncUpdateConnectionFrequencyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider_config_key: Schema.String.annotate({
        description: 'The ID of the integration you established within Nango',
      }),
      connection_id: Schema.String.annotate({ description: 'The ID of the connection' }),
      sync_name: Schema.String.annotate({ description: 'The name of the sync you want to update' }),
      sync_variant: Schema.optionalKey(
        Schema.String.annotate({ description: 'The variant of the sync you want to update' }),
      ),
      frequency: Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      frequency: Schema.optionalKey(
        Schema.String.annotate({ description: 'The updated frequency value' }),
      ),
    }),
  ),
})

export const getActionActionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'your-properties': Schema.optionalKey(
        Schema.String.annotate({
          description: 'The data returned by the action',
          jsonSchemaExamples: ['The data returned by the action'],
        }),
      ),
    }).annotate({ description: 'The data returned by the action' }),
  ),
})

export const postActionTriggerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connection-id': Schema.String,
      'provider-config-key': Schema.String,
      'x-async': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'x-max-retries': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(5))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action_name: Schema.String.annotate({ description: 'The name of the action to trigger.' }),
      input: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: "The necessary input for your action's 'exec' function.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        'your-properties': Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'The data returned by the action',
            jsonSchemaExamples: ['The data returned by the action'],
          }),
        ),
      }).annotate({
        description:
          'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
      }),
      Schema.Struct({
        statusUrl: Schema.String.annotate({
          description: 'URL to poll for the action result',
          jsonSchemaExamples: ['/action/35f461d4-e681-4957-ab14-c0ae1609431d'],
        }),
        id: Schema.String.annotate({
          description: 'Unique identifier for the asynchronous action',
          jsonSchemaExamples: ['35f461d4-e681-4957-ab14-c0ae1609431d'],
        }),
      }).annotate({
        description:
          'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
      }),
    ]),
  ),
})

export const getEnvironmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-z0-9_-]+$/),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Numeric environment ID.',
            jsonSchemaExamples: [123],
          }),
          uuid: Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Environment UUID. Use this in account-level API calls for this environment.',
            jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
          }),
          name: Schema.String.annotate({
            description: 'The environment name.',
            jsonSchemaExamples: ['staging'],
          }),
          is_production: Schema.Boolean.annotate({
            description: 'Whether the environment is production.',
          }),
        }),
      ),
    }),
  ),
})

export const postEnvironmentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String.check(
          Schema.isPattern(/^[a-z0-9_-]+$/),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved name `prod` is always treated as production.',
          jsonSchemaExamples: ['staging'],
        }),
        is_production: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether to mark the environment as production. Defaults to false, except for the reserved name `prod`.',
          }),
        ),
        callback_url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'Custom OAuth callback URL for this environment.',
          }),
        ),
        hmac_key: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({
            description:
              'Legacy public-key authorization HMAC key. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
            jsonSchemaDeprecated: true,
          }),
        ),
        hmac_enabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether legacy public-key authorization HMAC verification is enabled. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
            jsonSchemaDeprecated: true,
          }),
        ),
        slack_notifications: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether Slack notifications are enabled for this environment.',
          }),
        ),
        otlp_endpoint: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
          }),
        ),
        otlp_headers: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ),
                value: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 4000, {
                    expected: 'a string of at most 4000 characters',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['name', 'value'].includes(key)),
              ),
            ),
          )
            .check(Schema.isMaxLength(100))
            .annotate({
              description:
                'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Maximum 100 headers.',
            }),
        ),
        webhooks: Schema.StructWithRest(
          Schema.Struct({
            primary_url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'First webhook destination. Use an empty string for no destination.',
              }),
            ),
            secondary_url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination.',
              }),
            ),
            on_sync_completion_always: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({
              description:
                'Send sync completion webhooks even when no records were added, updated, or deleted.',
            }),
            on_auth_creation: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({ description: 'Send webhooks when connections are created.' }),
            on_auth_refresh_error: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({
              description: 'Send webhooks when refreshing connection credentials fails.',
            }),
            on_sync_error: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({ description: 'Send webhooks when sync functions fail.' }),
            on_async_action_completion: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({
              description: 'Send webhooks when deprecated asynchronous action functions complete.',
            }),
            on_connection_deletion: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({ description: 'Send webhooks when connections are deleted.' }),
            signing_key: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description:
                  'Key used to sign webhooks sent from this environment. Must be a UUID. Defaults to a randomly generated UUID.',
                jsonSchemaExamples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'primary_url',
                  'secondary_url',
                  'on_sync_completion_always',
                  'on_auth_creation',
                  'on_auth_refresh_error',
                  'on_sync_error',
                  'on_async_action_completion',
                  'on_connection_deletion',
                  'signing_key',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'Initial webhook settings. Omitted URLs default to null; omitted subscription flags default to true.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'name',
            'is_production',
            'callback_url',
            'hmac_key',
            'hmac_enabled',
            'slack_notifications',
            'otlp_endpoint',
            'otlp_headers',
            'webhooks',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
        uuid: Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
        }),
        name: Schema.String.annotate({ jsonSchemaExamples: ['staging'] }),
        is_production: Schema.Boolean,
        callback_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        slack_notifications: Schema.Boolean,
        otlp_endpoint: Schema.NullOr(Schema.String),
        otlp_headers: Schema.Array(Schema.Struct({ name: Schema.String, value: Schema.String })),
        webhooks: Schema.Struct({
          primary_url: Schema.NullOr(Schema.String),
          secondary_url: Schema.NullOr(Schema.String),
          on_sync_completion_always: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          on_auth_creation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          on_auth_refresh_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          on_sync_error: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          on_async_action_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          on_connection_deletion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          signing_key: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
          }),
        }),
      }),
    }),
  ),
})

export const getEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentUuid: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      with_secrets: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
        uuid: Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
        }),
        name: Schema.String.annotate({ jsonSchemaExamples: ['staging'] }),
        is_production: Schema.Boolean,
        callback_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        slack_notifications: Schema.Boolean,
        otlp_endpoint: Schema.NullOr(Schema.String),
        otlp_headers: Schema.optionalKey(
          Schema.Array(Schema.Struct({ name: Schema.String, value: Schema.String })).annotate({
            description: 'Only included when with_secrets=true.',
          }),
        ),
        webhooks: Schema.Struct({
          primary_url: Schema.NullOr(Schema.String),
          secondary_url: Schema.NullOr(Schema.String),
          on_sync_completion_always: Schema.Boolean,
          on_auth_creation: Schema.Boolean,
          on_auth_refresh_error: Schema.Boolean,
          on_sync_error: Schema.Boolean,
          on_async_action_completion: Schema.Boolean,
          on_connection_deletion: Schema.Boolean,
          signing_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Current webhook signing key. Only included when with_secrets=true.',
              jsonSchemaExamples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
            }),
          ),
        }),
      }),
    }),
  ),
})

export const deleteEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentUuid: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const patchEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentUuid: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[a-z0-9_-]+$/),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved prod environment cannot be renamed.',
            jsonSchemaExamples: ['staging'],
          }),
        ),
        is_production: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Change the production flag. Requires account:environments:set_production in addition to account:environments:update. The reserved prod environment cannot have its production flag changed.',
          }),
        ),
        callback_url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'Custom OAuth callback URL for this environment.',
          }),
        ),
        slack_notifications: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether Slack notifications are enabled for this environment.',
          }),
        ),
        otlp_endpoint: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
          }),
        ),
        otlp_headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
              value: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4000, {
                  expected: 'a string of at most 4000 characters',
                }),
              ),
            }),
          )
            .check(Schema.isMaxLength(100))
            .annotate({
              description:
                'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Replaces the entire header set; pass an empty array to clear it. Omitted headers are preserved. Maximum 100 headers.',
            }),
        ),
        webhooks: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              primary_url: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'First webhook destination. Use an empty string for no destination. Pass null to clear the URL.',
                }),
              ),
              secondary_url: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination. Pass null to clear the URL.',
                }),
              ),
              on_sync_completion_always: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Send sync completion webhooks even when no records were added, updated, or deleted.',
                }),
              ),
              on_auth_creation: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Send webhooks when connections are created.',
                }),
              ),
              on_auth_refresh_error: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Send webhooks when refreshing connection credentials fails.',
                }),
              ),
              on_sync_error: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Send webhooks when sync functions fail.' }),
              ),
              on_async_action_completion: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Send webhooks when asynchronous action functions complete.',
                }),
              ),
              on_connection_deletion: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Send webhooks when connections are deleted.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'primary_url',
                    'secondary_url',
                    'on_sync_completion_always',
                    'on_auth_creation',
                    'on_auth_refresh_error',
                    'on_sync_error',
                    'on_async_action_completion',
                    'on_connection_deletion',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              description: 'Partial webhook settings. Omitted fields retain their existing values.',
            }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'name',
            'is_production',
            'callback_url',
            'slack_notifications',
            'otlp_endpoint',
            'otlp_headers',
            'webhooks',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.Literal(true).annotate({ jsonSchemaExamples: [true] }) }),
  ),
})

export const getEnvironmentsEnvironmentUuidApiKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentUuid: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      display_name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Numeric API-key ID.',
            jsonSchemaExamples: [456],
          }),
          uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'API-key UUID.',
            jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174001'],
          }),
          display_name: Schema.String.annotate({ jsonSchemaExamples: ['provisioned-ci'] }),
          scopes: Schema.Array(Schema.String),
          last_used_at: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    }),
  ),
})

export const postEnvironmentsEnvironmentUuidApiKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentUuid: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        display_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description: 'Display name for the key. Must be unique within the environment.',
          jsonSchemaExamples: ['provisioned-ci'],
        }),
        scopes: Schema.optionalKey(
          Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
              jsonSchemaExamples: [['environment:deploy']],
            }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['display_name', 'scopes'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Numeric key ID.',
          jsonSchemaExamples: [456],
        }),
        uuid: Schema.String.check(Schema.isUUID()).annotate({
          description: 'API key UUID. Use this to delete the key later.',
          jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174001'],
        }),
        display_name: Schema.String.annotate({ jsonSchemaExamples: ['provisioned-ci'] }),
        scopes: Schema.Array(Schema.String).annotate({
          description: 'Scopes granted to the key. `environment:*` when no scopes were specified.',
          jsonSchemaExamples: [['environment:deploy']],
        }),
        secret: Schema.String.annotate({
          description: 'The API key secret. Store it now; it is not returned again.',
        }),
        created_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    }),
  ),
})

export const getEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environmentUuid: Schema.String.check(Schema.isUUID()),
      keyUuid: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [456] }),
        uuid: Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174001'],
        }),
        display_name: Schema.String.annotate({ jsonSchemaExamples: ['provisioned-ci'] }),
        scopes: Schema.Array(Schema.String),
        secret: Schema.String.annotate({ description: 'The Environment API-key secret.' }),
        last_used_at: Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    }),
  ),
})

export const deleteEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environmentUuid: Schema.String.check(Schema.isUUID()),
      keyUuid: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }) }),
  ),
})

export const patchEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environmentUuid: Schema.String.check(Schema.isUUID()),
      keyUuid: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        display_name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'New display name for the key. Must be unique within the environment.',
            jsonSchemaExamples: ['provisioned-ci'],
          }),
        ),
        scopes: Schema.optionalKey(
          Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
              jsonSchemaExamples: [['environment:deploy']],
            }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).length >= 1),
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['display_name', 'scopes'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [456] }),
        uuid: Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174001'],
        }),
        display_name: Schema.String.annotate({ jsonSchemaExamples: ['provisioned-ci'] }),
        scopes: Schema.Array(Schema.String).annotate({
          jsonSchemaExamples: [['environment:deploy']],
        }),
        last_used_at: Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    }),
  ),
})

export const getEnvironmentVariablesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the environment variable',
            jsonSchemaExamples: ['MY_SECRET_KEY'],
          }),
        ),
        value: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The value of the environment variable',
            jsonSchemaExamples: ['SK_373892NSHFNCOWFO...'],
          }),
        ),
      }),
    ),
  ),
})

export const postEnvironmentWebhookSigningKeyRotateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        webhook_signing_key: Schema.optionalKey(
          Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
            ),
          ).annotate({
            description:
              'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
            jsonSchemaExamples: ['8a27fe09-327c-43ec-8f75-b1f212904f45'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['webhook_signing_key'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        webhook_signing_key: Schema.String.annotate({
          description: 'The new webhook signing key',
          jsonSchemaExamples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
        }),
      }),
    }),
  ),
})

export const getProxyAnyPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ $ANY_QUERY_PARAMS: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connection-id': Schema.String,
      'provider-config-key': Schema.String,
      retries: Schema.optionalKey(Schema.String),
      'retry-on': Schema.optionalKey(Schema.String),
      'base-url-override': Schema.optionalKey(Schema.String),
      decompress: Schema.optionalKey(Schema.String),
      'nango-proxy-$any_header': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putProxyAnyPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connection-id': Schema.String,
      'provider-config-key': Schema.String,
      retries: Schema.optionalKey(Schema.String),
      'base-url-override': Schema.optionalKey(Schema.String),
      decompress: Schema.optionalKey(Schema.String),
      'nango-proxy-$any_header': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ $ANY_BODY_PARAMS: Schema.optionalKey(Schema.String) }),
  ),
})

export const postProxyAnyPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connection-id': Schema.String,
      'provider-config-key': Schema.String,
      retries: Schema.optionalKey(Schema.String),
      'base-url-override': Schema.optionalKey(Schema.String),
      decompress: Schema.optionalKey(Schema.String),
      'nango-proxy-$any_header': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ $ANY_BODY_PARAMS: Schema.optionalKey(Schema.String) }),
  ),
})

export const deleteProxyAnyPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ $ANY_QUERY_PARAMS: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connection-id': Schema.String,
      'provider-config-key': Schema.String,
      retries: Schema.optionalKey(Schema.String),
      'base-url-override': Schema.optionalKey(Schema.String),
      decompress: Schema.optionalKey(Schema.String),
      'nango-proxy-$any_header': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchProxyAnyPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connection-id': Schema.String,
      'provider-config-key': Schema.String,
      retries: Schema.optionalKey(Schema.String),
      'base-url-override': Schema.optionalKey(Schema.String),
      decompress: Schema.optionalKey(Schema.String),
      'nango-proxy-$any_header': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ $ANY_BODY_PARAMS: Schema.optionalKey(Schema.String) }),
  ),
})

export const postConnectSessionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectSessionInputSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: ConnectSessionSchema })),
})

export const postConnectSessionsReconnectHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectSessionReconnectInputSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: ConnectSessionSchema })),
})

export const getConnectSessionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: ConnectSessionSchema })),
})

export const deleteConnectSessionHandler = defineHandler({})
