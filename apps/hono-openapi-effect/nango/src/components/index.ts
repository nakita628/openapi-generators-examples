import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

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
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['error'].includes(key))))
  .annotate({ identifier: 'StdError' })

export type StdError = Schema.Schema.Type<typeof StdErrorSchema>

export const RunnableFunctionTypeSchema = Schema.Literals(['action', 'sync', 'tool', 'function'])
  .annotate({
    description:
      'Function type for code deployments and dry runs. The `action` value is deprecated; use `tool` for new tools.',
  })
  .annotate({ identifier: 'RunnableFunctionType' })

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
})
  .annotate({
    description:
      'Availability metadata attached to a listed function. Catalog tools have `id: null`, `last_deployed: null`, `enabled: true`, and `source: tools-catalog`. Deployed functions have an id and a `last_deployed` timestamp.',
  })
  .annotate({ identifier: 'FunctionAvailability' })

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
}).annotate({ identifier: 'NangoSyncFunction' })

export type NangoSyncFunction = Schema.Schema.Type<typeof NangoSyncFunctionSchema>

export const NangoActionFunctionSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.optionalKey(Schema.String),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.Literal('action'),
  input: Schema.optionalKey(Schema.String),
  returns: Schema.Array(Schema.String),
  json_schema: Schema.NullOr(Schema.Struct({})),
})
  .annotate({
    description:
      'Deprecated action definition format, also used by some catalog tools. Use createTool for new custom implementations.',
    jsonSchemaDeprecated: true,
  })
  .annotate({ identifier: 'NangoActionFunction' })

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
}).annotate({ identifier: 'NangoOnEventFunction' })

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
]).annotate({ identifier: 'RequiredScopes' })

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
}).annotate({ identifier: 'FunctionMeta' })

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
})
  .annotate({ description: 'An HTTP-triggered function with resolved input and output schemas.' })
  .annotate({ identifier: 'NangoToolFunction' })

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
})
  .annotate({ description: 'A catalog tool definition.' })
  .annotate({ identifier: 'ProviderTemplateToolFunction' })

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
}).annotate({ identifier: 'CatalogProvider' })

export type CatalogProvider = Schema.Schema.Type<typeof CatalogProviderSchema>

export const CatalogFunctionSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.Literals(['sync', 'tool']).annotate({
    description:
      'The function type. Tools are available on an integration as soon as you create it. Syncs run only after you deploy them with `POST /functions/deployments` (`type: template`).\n',
  }),
  description: Schema.NullOr(Schema.String),
  meta: FunctionMetaSchema,
}).annotate({ identifier: 'CatalogFunction' })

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
])
  .annotate({
    description: 'A catalog function with its schemas. The extra fields depend on `type`.',
  })
  .annotate({ identifier: 'CatalogFunctionDetail' })

export type CatalogFunctionDetail = Schema.Schema.Type<typeof CatalogFunctionDetailSchema>

export const ProviderTemplateFunctionSchema = Schema.Union([
  NangoSyncFunctionSchema,
  NangoActionFunctionSchema,
  ProviderTemplateToolFunctionSchema,
])
  .annotate({ description: 'A sync template or catalog tool definition (no deployment metadata).' })
  .annotate({ identifier: 'ProviderTemplateFunction' })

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
])
  .annotate({
    description:
      'A listed function (sync, deprecated action, on-event, or tool) merged with its availability metadata.',
  })
  .annotate({ identifier: 'ListedNangoFunction' })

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
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))))
  .annotate({ identifier: 'FunctionCompileRequest' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['bundle_size_bytes', 'bundled_js', 'compiled_at'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FunctionCompileResponse' })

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
)
  .check(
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
  .annotate({ identifier: 'FunctionDryrunRequest' })

export type FunctionDryrunRequest = Schema.Schema.Type<typeof FunctionDryrunRequestSchema>

export const FunctionDryrunStatusSchema = Schema.Literals([
  'waiting',
  'running',
  'success',
  'failed',
]).annotate({ identifier: 'FunctionDryrunStatus' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'status', 'created_at'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FunctionDryrunCreateResponse' })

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
)
  .check(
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
  .annotate({ identifier: 'FunctionDryrunResponse' })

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
)
  .check(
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
  .annotate({ identifier: 'FunctionDeploymentCodeRequest' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'integration_id', 'template', 'function_type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FunctionDeploymentTemplateRequest' })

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
]).annotate({ identifier: 'FunctionDeploymentRequest' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'status', 'created_at'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FunctionDeploymentResponse' })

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
)
  .check(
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
  .annotate({ identifier: 'FunctionDeploymentResultResponse' })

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
)
  .check(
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
  .annotate({ identifier: 'TokenUrlObject' })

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
)
  .check(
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
  .annotate({ identifier: 'SimplifiedJSONSchema' })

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
)
  .check(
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
  .annotate({ identifier: 'BaseProvider' })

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
)
  .check(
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
  .annotate({ identifier: 'ProviderOAuth2' })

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
)
  .check(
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
  .annotate({ identifier: 'ProviderOAuth1' })

export type ProviderOAuth1 = Schema.Schema.Type<typeof ProviderOAuth1Schema>

export const ProviderSchema = Schema.Union([
  BaseProviderSchema,
  ProviderOAuth1Schema,
  ProviderOAuth2Schema,
]).annotate({ identifier: 'Provider' })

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
)
  .check(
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
  .annotate({ identifier: 'Integration' })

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
])
  .annotate({
    description:
      'Integration credentials schema for different authentication types, as returned in API responses (fields may be null).',
  })
  .annotate({ identifier: 'IntegrationCredentials' })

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
])
  .annotate({
    description:
      "Same as IntegrationCredentials, plus the shape returned for providers that declare an `integration_config` schema (e.g. aws-sigv4, epic, private-api-generic), alongside or instead of fixed credential fields. This variant is response-only -- it can't be submitted on create or update.\n",
  })
  .annotate({ identifier: 'IntegrationCredentialsWithConfig' })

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
})().annotate({ identifier: 'IntegrationFull' })

export type IntegrationFull = Schema.Schema.Type<typeof IntegrationFullSchema>

export const TagsSchema = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
)
  .annotate({
    description: 'Connection tags (key/value strings). Keys are normalized to lowercase.',
  })
  .annotate({ identifier: 'Tags' })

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
})
  .annotate({ jsonSchemaDeprecated: true })
  .annotate({ identifier: 'EndUser' })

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
}).annotate({ identifier: 'ConnectSessionInput' })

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
}).annotate({ identifier: 'ConnectSessionReconnectInput' })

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
}).annotate({ identifier: 'ConnectSession' })

export type ConnectSession = Schema.Schema.Type<typeof ConnectSessionSchema>

export const OAuth1CredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    oauth_token: Schema.String,
    oauth_token_secret: Schema.String,
    type: Schema.Literal('OAUTH1'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['oauth_token', 'oauth_token_secret', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OAuth1Credentials' })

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
})().annotate({ identifier: 'OAuth1CredentialsWithRaw' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['access_token', 'config_override', 'expires_at', 'refresh_token', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OAuth2Credentials' })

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
})().annotate({ identifier: 'OAuth2CredentialsWithRaw' })

export type OAuth2CredentialsWithRaw = Schema.Schema.Type<typeof OAuth2CredentialsWithRawSchema>

export const BasicApiCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    password: Schema.String,
    type: Schema.Literal('BASIC'),
    username: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['password', 'type', 'username'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BasicApiCredentials' })

export type BasicApiCredentials = Schema.Schema.Type<typeof BasicApiCredentialsSchema>

export const ApiKeyCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({ apiKey: Schema.String, type: Schema.Literal('API_KEY') }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['apiKey', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ApiKeyCredentials' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['access_token', 'expires_at', 'raw', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AppCredentials' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['expires_at', 'issuerId', 'privateKey', 'privateKeyId', 'token', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'JwtCredentials' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['client_id', 'client_secret', 'expires_at', 'token', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OAuth2ClientCredentials' })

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
})().annotate({ identifier: 'OAuth2ClientCredentialsWithRaw' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['access_token', 'expires_at', 'private_key', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AppStoreCredentials' })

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
})().annotate({ identifier: 'AppStoreCredentialsWithRaw' })

export type AppStoreCredentialsWithRaw = Schema.Schema.Type<typeof AppStoreCredentialsWithRawSchema>

export const UnauthCredentialsSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ identifier: 'UnauthCredentials' })

export type UnauthCredentials = Schema.Schema.Type<typeof UnauthCredentialsSchema>

export const CustomCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({ raw: Schema.Struct({}), type: Schema.Literal('CUSTOM') }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['raw', 'type'].includes(key))),
  )
  .annotate({ identifier: 'CustomCredentials' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['config_override', 'token_id', 'token_secret', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TbaCredentials' })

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
)
  .check(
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
  .annotate({ identifier: 'BillCredentials' })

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
})().annotate({ identifier: 'BillCredentialsWithRaw' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['expires_at', 'raw', 'token', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TwoStepCredentials' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['expires_at', 'password', 'token', 'type', 'username'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SignatureCredentials' })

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
]).annotate({ identifier: 'AllAuthCredentials' })

export type AllAuthCredentials = Schema.Schema.Type<typeof AllAuthCredentialsSchema>

export const UnauthCredentialsWithTypeSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('NONE') }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
  .annotate({ identifier: 'UnauthCredentialsWithType' })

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
})
  .annotate({ jsonSchemaDeprecated: true })
  .annotate({ identifier: 'ConnectionEndUser' })

export type ConnectionEndUser = Schema.Schema.Type<typeof ConnectionEndUserSchema>

export const ConnectionErrorSchema = Schema.Struct({
  type: Schema.Literals(['auth', 'sync']).annotate({ jsonSchemaExamples: ['auth'] }),
  log_id: Schema.String.annotate({ jsonSchemaExamples: ['VrnbtykXJFckCm3HP93t'] }),
}).annotate({ identifier: 'ConnectionError' })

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
}).annotate({ identifier: 'ConnectionFull' })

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
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['array', 'dynamic', 'model', 'name', 'optional', 'tsType', 'union', 'value'].includes(
            key,
          ),
        ),
      ),
    )
    .annotate({ identifier: 'NangoModelField' })

export type NangoModelField = Schema.Schema.Type<typeof NangoModelFieldSchema>

export const NangoModelSchema = Schema.StructWithRest(
  Schema.Struct({
    fields: Schema.Array(NangoModelFieldSchema),
    isAnon: Schema.optionalKey(Schema.Boolean),
    name: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['fields', 'isAnon', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'NangoModel' })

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
  .annotate({ identifier: 'IntegrationNangoManagedCredentialsInput' })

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
])
  .annotate({
    description:
      'Integration credentials schema accepted in create/update request bodies. Only `type` is required: developer app credentials can be omitted at creation and supplied later, either with an update request or per connection at connection time. Fields left out of an update are kept as-is rather than cleared. MCP_OAUTH2 is the exception — static creation requires both client_id and client_secret, while dynamic and CIMD providers reject those fields because Nango manages them. Optional fields must not be null.\n',
  })
  .annotate({ identifier: 'IntegrationCredentialsInput' })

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
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(StdErrorSchema)) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(StdErrorSchema)) } },
}
export const NotFoundResponse = {
  description: 'Not Found',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(StdErrorSchema)) } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(StdErrorSchema)) } },
}
export const ServerErrorResponse = {
  description: 'Server error',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(StdErrorSchema)) } },
}
export const ServiceUnavailableResponse = {
  description: 'Service unavailable',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(StdErrorSchema)) } },
}
export const GatewayTimeoutResponse = {
  description: 'Gateway timeout',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(StdErrorSchema)) } },
}
