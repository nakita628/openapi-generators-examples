import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const StdErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Object(
        {
          code: Type.String(),
          message: Type.Optional(Type.String()),
          errors: Type.Optional(Type.Array(Type.Object({}))),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'StdError', additionalProperties: false },
)

export type StdError = Static<typeof StdErrorSchema>

export const RunnableFunctionTypeSchema = Type.Union(
  [Type.Literal('action'), Type.Literal('sync'), Type.Literal('tool'), Type.Literal('function')],
  {
    ref: 'RunnableFunctionType',
    description:
      'Function type for code deployments and dry runs. The `action` value is deprecated; use `tool` for new tools.',
  },
)

export type RunnableFunctionType = Static<typeof RunnableFunctionTypeSchema>

export const FunctionAvailabilitySchema = Type.Object(
  {
    id: Type.Union([
      Type.Number({
        description:
          'Deployed function id. `null` for a Nango catalog tool and for a tool, which is identified by its `uuid`.',
      }),
      Type.Null(),
    ]),
    enabled: Type.Boolean({
      description:
        'Whether the function is enabled. Always `true` for deprecated action definitions, including a deployed action whose stored configuration is disabled. Syncs, on-event functions, and tools report the stored value.',
    }),
    last_deployed: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'ISO-8601 timestamp. `null` for a Nango catalog tool.',
      }),
      Type.Null(),
    ]),
    source: Type.Union(
      [
        Type.Literal('catalog'),
        Type.Literal('standalone'),
        Type.Literal('repo'),
        Type.Literal('tools-catalog'),
      ],
      {
        description:
          '`tools-catalog` is a Nango catalog tool that has not been deployed. `catalog`, `standalone`, and `repo` are deployed functions.',
      },
    ),
  },
  {
    ref: 'FunctionAvailability',
    description:
      'Availability metadata attached to a listed function. Catalog tools have `id: null`, `last_deployed: null`, `enabled: true`, and `source: tools-catalog`. Deployed functions have an id and a `last_deployed` timestamp.',
  },
)

export type FunctionAvailability = Static<typeof FunctionAvailabilitySchema>

export const NangoSyncFunctionSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(Type.String()),
    scopes: Type.Optional(Type.Array(Type.String())),
    type: Type.Literal('sync'),
    input: Type.Optional(Type.String()),
    returns: Type.Array(Type.String()),
    json_schema: Type.Union([Type.Object({}), Type.Null()]),
    runs: Type.Union([
      Type.String({ description: 'Schedule expression, e.g. `every day`.' }),
      Type.Null(),
    ]),
    auto_start: Type.Boolean(),
    track_deletes: Type.Boolean(),
  },
  { ref: 'NangoSyncFunction' },
)

export type NangoSyncFunction = Static<typeof NangoSyncFunctionSchema>

export const NangoActionFunctionSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(Type.String()),
    scopes: Type.Optional(Type.Array(Type.String())),
    type: Type.Literal('action'),
    input: Type.Optional(Type.String()),
    returns: Type.Array(Type.String()),
    json_schema: Type.Union([Type.Object({}), Type.Null()]),
  },
  {
    ref: 'NangoActionFunction',
    description:
      'Deprecated action definition format, also used by some catalog tools. Use createTool for new custom implementations.',
    deprecated: true,
  },
)

export type NangoActionFunction = Static<typeof NangoActionFunctionSchema>

export const NangoOnEventFunctionSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(Type.String()),
    scopes: Type.Optional(Type.Array(Type.String())),
    type: Type.Literal('on-event'),
    event: Type.Union([
      Type.Literal('post-connection-creation'),
      Type.Literal('pre-connection-deletion'),
      Type.Literal('validate-connection'),
    ]),
  },
  { ref: 'NangoOnEventFunction' },
)

export type NangoOnEventFunction = Static<typeof NangoOnEventFunctionSchema>

export const RequiredScopesSchema = Type.Union(
  [
    Type.Object(
      { all: Type.Array(Type.String(), { minItems: 1 }) },
      { additionalProperties: false, description: 'Every listed scope is required.' },
    ),
    Type.Object(
      { any: Type.Array(Type.String(), { minItems: 1 }) },
      { additionalProperties: false, description: 'At least one listed scope is required.' },
    ),
    Type.Object(
      { none: Type.Literal(true) },
      { additionalProperties: false, description: 'No scopes are required.' },
    ),
  ],
  { ref: 'RequiredScopes' },
)

export type RequiredScopes = Static<typeof RequiredScopesSchema>

export const FunctionMetaSchema = Type.Object(
  {
    instructions: Type.Optional(
      Type.String({ description: 'Guidance on when and how to call the tool. Tools only.' }),
    ),
    required_scopes: Type.Optional(RequiredScopesSchema),
    tags: Type.Record(Type.String(), Type.Union([Type.String(), Type.Array(Type.String())]), {
      description:
        'Other tool tags, such as `read_only_hint`, `destructive_hint` and `idempotent_hint`. Empty for actions and syncs.',
    }),
  },
  { ref: 'FunctionMeta' },
)

export type FunctionMeta = Static<typeof FunctionMetaSchema>

export const NangoToolFunctionSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Literal('tool'),
    uuid: Type.String({ format: 'uuid' }),
    integration_id: Type.String(),
    provider: Type.String(),
    description: Type.String(),
    input_json_schema: Type.Union([
      Type.Object(
        {},
        {
          description:
            'Input JSON Schema with its referenced definitions, or null when absent or unresolved.',
        },
      ),
      Type.Null(),
    ]),
    output_json_schema: Type.Union([
      Type.Object(
        {},
        {
          description:
            'Output JSON Schema with its referenced definitions, or null when absent or unresolved.',
        },
      ),
      Type.Null(),
    ]),
    meta: FunctionMetaSchema,
  },
  {
    ref: 'NangoToolFunction',
    description: 'An HTTP-triggered function with resolved input and output schemas.',
  },
)

export type NangoToolFunction = Static<typeof NangoToolFunctionSchema>

export const ProviderTemplateToolFunctionSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Literal('tool'),
    description: Type.String(),
    scopes: Type.Optional(Type.Array(Type.String())),
    input_json_schema: Type.Union([
      Type.Object(
        {},
        {
          description:
            'Input JSON Schema with its referenced definitions, or null when absent or unresolved.',
        },
      ),
      Type.Null(),
    ]),
    output_json_schema: Type.Union([
      Type.Object(
        {},
        {
          description:
            'Output JSON Schema with its referenced definitions, or null when absent or unresolved.',
        },
      ),
      Type.Null(),
    ]),
  },
  { ref: 'ProviderTemplateToolFunction', description: 'A catalog tool definition.' },
)

export type ProviderTemplateToolFunction = Static<typeof ProviderTemplateToolFunctionSchema>

export const CatalogProviderSchema = Type.Object(
  {
    name: Type.String({
      description: 'The provider slug. Pass it as `provider` when you create an integration.',
    }),
    display_name: Type.String(),
    categories: Type.Array(Type.String()),
    auth_mode: Type.String({
      description: 'How end users authenticate with this API, for example `OAUTH2` or `API_KEY`',
    }),
    logo_url: Type.String(),
    docs: Type.String({ description: "The provider's page in the Nango docs" }),
    docs_connect: Type.Union([
      Type.String({ description: 'The guide for end users connecting their account' }),
      Type.Null(),
    ]),
    setup_guide_url: Type.Union([
      Type.String({ description: 'The guide for registering your own OAuth app with this API' }),
      Type.Null(),
    ]),
    default_scopes: Type.Array(Type.String()),
    setup: Type.Union(
      [
        Type.Object(
          {
            type: Type.Literal('nango-managed-app'),
            scopes: Type.Array(Type.String(), {
              description:
                "The scopes Nango's managed app requests. Compare them with a function's `meta.required_scopes`.",
            }),
          },
          {
            description:
              'You can create the integration right away with Nango\'s managed OAuth app, by passing `credentials: { "type": "NANGO_MANAGED" }` to `POST /integrations`. Registering your own OAuth app is optional.\n',
          },
        ),
        Type.Object(
          { type: Type.Literal('none') },
          {
            description:
              'Nothing to set up. End users authorize or enter their own credentials in Connect.',
          },
        ),
        Type.Object(
          { type: Type.Literal('required') },
          {
            description:
              'Register your own OAuth app or fill in required integration settings first. See `setup_guide_url` and `docs`.',
          },
        ),
      ],
      {
        description:
          'What you need to do before you create the integration. `type` says which case applies.',
      },
    ),
    function_counts: Type.Object({
      tool: Type.Integer({ description: 'Prebuilt tools' }),
      sync: Type.Integer({ description: 'Prebuilt sync functions' }),
    }),
  },
  { ref: 'CatalogProvider' },
)

export type CatalogProvider = Static<typeof CatalogProviderSchema>

export const CatalogFunctionSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Union([Type.Literal('sync'), Type.Literal('tool')], {
      description:
        'The function type. Tools are available on an integration as soon as you create it. Syncs run only after you deploy them with `POST /functions/deployments` (`type: template`).\n',
    }),
    description: Type.Union([Type.String(), Type.Null()]),
    meta: FunctionMetaSchema,
  },
  { ref: 'CatalogFunction' },
)

export type CatalogFunction = Static<typeof CatalogFunctionSchema>

export const CatalogFunctionDetailSchema = Type.Union(
  [
    Type.Intersect([
      CatalogFunctionSchema,
      Type.Object({
        type: Type.Literal('tool'),
        input_json_schema: Type.Union([
          Type.Object(
            {},
            {
              description:
                'Input JSON Schema with its referenced definitions, or null when absent.',
            },
          ),
          Type.Null(),
        ]),
        output_json_schema: Type.Union([
          Type.Object(
            {},
            {
              description:
                'Output JSON Schema with its referenced definitions, or null when absent.',
            },
          ),
          Type.Null(),
        ]),
      }),
    ]),
    Type.Intersect([
      CatalogFunctionSchema,
      Type.Object({
        type: Type.Literal('sync'),
        input: Type.Union([Type.String({ description: 'The metadata model name' }), Type.Null()]),
        returns: Type.Array(Type.String(), { description: 'The record model names' }),
        json_schema: Type.Union([
          Type.Object({}, { description: 'JSON Schema for the models' }),
          Type.Null(),
        ]),
        runs: Type.Union([
          Type.String({ description: 'Schedule expression, e.g. `every day`.' }),
          Type.Null(),
        ]),
        auto_start: Type.Boolean(),
      }),
    ]),
  ],
  {
    ref: 'CatalogFunctionDetail',
    description: 'A catalog function with its schemas. The extra fields depend on `type`.',
  },
)

export type CatalogFunctionDetail = Static<typeof CatalogFunctionDetailSchema>

export const ProviderTemplateFunctionSchema = Type.Union(
  [NangoSyncFunctionSchema, NangoActionFunctionSchema, ProviderTemplateToolFunctionSchema],
  {
    ref: 'ProviderTemplateFunction',
    description: 'A sync template or catalog tool definition (no deployment metadata).',
  },
)

export type ProviderTemplateFunction = Static<typeof ProviderTemplateFunctionSchema>

export const ListedNangoFunctionSchema = Type.Union(
  [
    Type.Intersect([NangoSyncFunctionSchema, FunctionAvailabilitySchema]),
    Type.Intersect([NangoActionFunctionSchema, FunctionAvailabilitySchema]),
    Type.Intersect([NangoOnEventFunctionSchema, FunctionAvailabilitySchema]),
    Type.Intersect([NangoToolFunctionSchema, FunctionAvailabilitySchema]),
  ],
  {
    ref: 'ListedNangoFunction',
    description:
      'A listed function (sync, deprecated action, on-event, or tool) merged with its availability metadata.',
  },
)

export type ListedNangoFunction = Static<typeof ListedNangoFunctionSchema>

export const FunctionCompileRequestSchema = Type.Object(
  {
    code: Type.String({
      minLength: 1,
      description: 'The TypeScript source code for the function.',
    }),
  },
  { ref: 'FunctionCompileRequest', additionalProperties: false },
)

export type FunctionCompileRequest = Static<typeof FunctionCompileRequestSchema>

export const FunctionCompileResponseSchema = Type.Object(
  {
    bundle_size_bytes: Type.Integer({ minimum: 0 }),
    bundled_js: Type.String({ description: 'The bundled JavaScript output.' }),
    compiled_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'FunctionCompileResponse', additionalProperties: false },
)

export type FunctionCompileResponse = Static<typeof FunctionCompileResponseSchema>

export const FunctionDryrunRequestSchema = Type.Object(
  {
    integration_id: Type.String({
      description: 'The integration ID (unique_key) that you created in Nango.',
    }),
    function_type: RunnableFunctionTypeSchema,
    code: Type.String({
      minLength: 1,
      description: 'The TypeScript source code for the function.',
    }),
    connection_id: Type.String({ description: 'The connection ID to use for the dry run.' }),
    input: Type.Optional(
      Type.Any({ description: 'Optional JSON input payload passed to the function.' }),
    ),
    metadata: Type.Optional(
      Type.Any({ description: 'Optional metadata available to the function during the dry run.' }),
    ),
    checkpoint: Type.Optional(
      Type.Any({
        description: 'Optional checkpoint payload available to sync functions during the dry run.',
      }),
    ),
    last_sync_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Optional last sync date available to sync functions during the dry run.',
      }),
    ),
  },
  { ref: 'FunctionDryrunRequest', additionalProperties: false },
)

export type FunctionDryrunRequest = Static<typeof FunctionDryrunRequestSchema>

export const FunctionDryrunStatusSchema = Type.Union(
  [
    Type.Literal('waiting'),
    Type.Literal('running'),
    Type.Literal('success'),
    Type.Literal('failed'),
  ],
  { ref: 'FunctionDryrunStatus' },
)

export type FunctionDryrunStatus = Static<typeof FunctionDryrunStatusSchema>

export const FunctionDryrunCreateResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    status: Type.Union([Type.Literal('waiting'), Type.Literal('running')]),
    created_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'FunctionDryrunCreateResponse', additionalProperties: false },
)

export type FunctionDryrunCreateResponse = Static<typeof FunctionDryrunCreateResponseSchema>

export const FunctionDryrunResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    status: FunctionDryrunStatusSchema,
    integration_id: Type.String(),
    function_type: RunnableFunctionTypeSchema,
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    started_at: Type.Optional(Type.String({ format: 'date-time' })),
    completed_at: Type.Optional(Type.String({ format: 'date-time' })),
    duration_ms: Type.Optional(Type.Integer({ minimum: 0 })),
    output: Type.Optional(Type.String({ description: 'Dry run command output.' })),
    result: Type.Optional(
      Type.Any({ description: 'The function result, when the dry run emits one.' }),
    ),
    error: Type.Optional(
      Type.Object(
        {
          code: Type.String(),
          message: Type.String(),
          payload: Type.Optional(Type.Any({ description: 'Optional error payload.' })),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'FunctionDryrunResponse', additionalProperties: false },
)

export type FunctionDryrunResponse = Static<typeof FunctionDryrunResponseSchema>

export const FunctionDeploymentCodeRequestSchema = Type.Object(
  {
    type: Type.Literal('function', { description: 'Deploy submitted function source code.' }),
    integration_id: Type.String({
      description: 'The integration ID (unique_key) that you created in Nango.',
    }),
    function_name: Type.String({ description: 'The function name.' }),
    function_type: RunnableFunctionTypeSchema,
    code: Type.String({
      minLength: 1,
      description: 'The TypeScript source code for the function.',
    }),
    version: Type.Optional(
      Type.String({
        description: 'Optional version tag for this deployment. Ignored for tools and functions.',
      }),
    ),
    allow_destructive: Type.Optional(
      Type.Boolean({
        description: 'Allow overwriting an existing standalone function with the same name.',
      }),
    ),
  },
  { ref: 'FunctionDeploymentCodeRequest', additionalProperties: false },
)

export type FunctionDeploymentCodeRequest = Static<typeof FunctionDeploymentCodeRequestSchema>

export const FunctionDeploymentTemplateRequestSchema = Type.Object(
  {
    type: Type.Literal('template', {
      description: 'Deploy a template from the provider catalog onto the integration.',
    }),
    integration_id: Type.String({
      description: 'The integration ID (unique_key) that you created in Nango.',
    }),
    template: Type.String({
      description:
        'The template name to deploy, as listed by `GET /providers/{provider}/templates`.',
    }),
    function_type: Type.Optional(Type.Union([Type.Literal('action'), Type.Literal('sync')])),
  },
  { ref: 'FunctionDeploymentTemplateRequest', additionalProperties: false },
)

export type FunctionDeploymentTemplateRequest = Static<
  typeof FunctionDeploymentTemplateRequestSchema
>

export const FunctionDeploymentRequestSchema = Type.Union(
  [
    Type.Intersect([
      FunctionDeploymentCodeRequestSchema,
      Type.Object({ type: Type.Literal('function') }),
    ]),
    Type.Intersect([
      FunctionDeploymentTemplateRequestSchema,
      Type.Object({ type: Type.Literal('template') }),
    ]),
  ],
  { ref: 'FunctionDeploymentRequest' },
)

export type FunctionDeploymentRequest = Static<typeof FunctionDeploymentRequestSchema>

export const FunctionDeploymentResponseSchema = Type.Object(
  {
    id: Type.String(),
    status: Type.Union(
      [
        Type.Literal('waiting'),
        Type.Literal('running'),
        Type.Literal('success'),
        Type.Literal('failed'),
      ],
      {
        description:
          'The status of the function deployment. Poll `GET /functions/deployments/{id}` to get the final status.',
      },
    ),
    created_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'FunctionDeploymentResponse', additionalProperties: false },
)

export type FunctionDeploymentResponse = Static<typeof FunctionDeploymentResponseSchema>

export const FunctionDeploymentResultResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    status: Type.Union(
      [
        Type.Literal('waiting'),
        Type.Literal('running'),
        Type.Literal('success'),
        Type.Literal('failed'),
      ],
      { description: 'The status of the function deployment.' },
    ),
    integration_id: Type.String({
      description: 'The integration ID (unique_key) that you created in Nango.',
    }),
    function_name: Type.String({ description: 'The function name.' }),
    function_type: RunnableFunctionTypeSchema,
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    started_at: Type.Optional(Type.String({ format: 'date-time' })),
    completed_at: Type.Optional(Type.String({ format: 'date-time' })),
    duration_ms: Type.Optional(Type.Integer({ minimum: 0 })),
    deployed: Type.Optional(
      Type.Boolean({ description: 'Whether the deployment updated any functions.' }),
    ),
    deployed_functions: Type.Optional(
      Type.Array(
        Type.Object(
          {
            name: Type.String(),
            version: Type.Optional(Type.String({ description: 'Only set for actions and syncs.' })),
          },
          { additionalProperties: false },
        ),
        { description: 'Functions updated by the deployment.' },
      ),
    ),
    output: Type.Optional(Type.String({ description: 'Deployment command output.' })),
    error: Type.Optional(
      Type.Object(
        {
          code: Type.String(),
          message: Type.String(),
          payload: Type.Optional(Type.Any({ description: 'Optional error payload.' })),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'FunctionDeploymentResultResponse', additionalProperties: false },
)

export type FunctionDeploymentResultResponse = Static<typeof FunctionDeploymentResultResponseSchema>

export const TokenUrlObjectSchema = Type.Object(
  {
    OAUTH1: Type.Optional(Type.String()),
    OAUTH2: Type.Optional(Type.String()),
    OAUTH2CC: Type.Optional(Type.String()),
    BASIC: Type.Optional(Type.String()),
    API_KEY: Type.Optional(Type.String()),
    APP_STORE: Type.Optional(Type.String()),
    CUSTOM: Type.Optional(Type.String()),
    APP: Type.Optional(Type.String()),
    NONE: Type.Optional(Type.String()),
  },
  { ref: 'TokenUrlObject', additionalProperties: false },
)

export type TokenUrlObject = Static<typeof TokenUrlObjectSchema>

export const SimplifiedJSONSchemaSchema = Type.Object(
  {
    type: Type.Literal('string'),
    title: Type.String(),
    description: Type.String(),
    example: Type.Optional(Type.String()),
    pattern: Type.Optional(Type.String()),
    format: Type.Optional(
      Type.Union([
        Type.Literal('hostname'),
        Type.Literal('uri'),
        Type.Literal('uuid'),
        Type.Literal('email'),
      ]),
    ),
    optional: Type.Optional(Type.Boolean()),
    order: Type.Optional(Type.Number()),
    default_value: Type.Optional(Type.String()),
    hidden: Type.Optional(Type.Boolean()),
    prefix: Type.Optional(Type.String()),
    suffix: Type.Optional(Type.String()),
    doc_section: Type.Optional(Type.String()),
    secret: Type.Optional(
      Type.Boolean({ description: 'The value is sensitive and is masked once saved.' }),
    ),
    automated: Type.Optional(
      Type.Boolean({ description: 'The value is set by Nango, not entered by the user.' }),
    ),
    enum: Type.Optional(Type.Array(Type.String())),
    warnings: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Warning shown when the field is set to a given value, keyed by that value.',
      }),
    ),
    visible_when: Type.Optional(
      Type.Object(
        { field: Type.String(), equals: Type.String() },
        {
          description:
            'Only show and validate this field when another field holds the given value.',
        },
      ),
    ),
  },
  { ref: 'SimplifiedJSONSchema', additionalProperties: false },
)

export type SimplifiedJSONSchema = Static<typeof SimplifiedJSONSchemaSchema>

export const BaseProviderSchema = Type.Object(
  {
    name: Type.String(),
    display_name: Type.String(),
    auth_mode: Type.Union([
      Type.Literal('OAUTH1'),
      Type.Literal('OAUTH2'),
      Type.Literal('OAUTH2_CC'),
      Type.Literal('BASIC'),
      Type.Literal('API_KEY'),
      Type.Literal('CUSTOM'),
      Type.Literal('APP'),
      Type.Literal('NONE'),
      Type.Literal('TBA'),
      Type.Literal('JWT'),
      Type.Literal('BILL'),
      Type.Literal('TWO_STEP'),
      Type.Literal('SIGNATURE'),
      Type.Literal('MCP_OAUTH2'),
      Type.Literal('MCP_OAUTH2_GENERIC'),
      Type.Literal('INSTALL_PLUGIN'),
      Type.Literal('AWS_SIGV4'),
    ]),
    proxy: Type.Optional(
      Type.Object(
        {
          base_url: Type.String(),
          headers: Type.Optional(Type.Object({})),
          query: Type.Optional(
            Type.Object({ api_key: Type.String() }, { additionalProperties: false }),
          ),
          retry: Type.Optional(
            Type.Object({ at: Type.Optional(Type.String()), after: Type.Optional(Type.String()) }),
          ),
          decompress: Type.Optional(Type.Boolean()),
          paginate: Type.Optional(Type.Any()),
          verification: Type.Optional(
            Type.Object(
              {
                method: Type.String(),
                endpoint: Type.String(),
                base_url_override: Type.Optional(Type.String()),
                headers: Type.Optional(Type.Object({})),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    authorization_url: Type.Optional(Type.String()),
    authorization_url_encode: Type.Optional(Type.Boolean()),
    access_token_url: Type.Optional(Type.String()),
    token_url_encode: Type.Optional(Type.Boolean()),
    authorization_params: Type.Optional(Type.Object({})),
    scope_separator: Type.Optional(Type.String()),
    default_scopes: Type.Optional(Type.Array(Type.String())),
    token_url: Type.Optional(Type.Union([Type.String(), TokenUrlObjectSchema])),
    token_params: Type.Optional(Type.Object({})),
    authorization_url_replacements: Type.Optional(Type.Object({})),
    authorization_url_fragment: Type.Optional(Type.String()),
    redirect_uri_metadata: Type.Optional(Type.Array(Type.String())),
    token_response_metadata: Type.Optional(Type.Array(Type.String())),
    docs: Type.String(),
    token_expiration_buffer: Type.Optional(Type.Number()),
    webhook_routing_script: Type.Optional(Type.String()),
    webhook_user_defined_secret: Type.Optional(Type.Boolean()),
    post_connection_script: Type.Optional(Type.String()),
    pre_connection_deletion_script: Type.Optional(Type.String()),
    categories: Type.Optional(Type.Array(Type.String())),
    connection_configuration: Type.Optional(Type.Array(Type.String())),
    connection_config: Type.Optional(SimplifiedJSONSchemaSchema),
    credentials: Type.Optional(Type.Object({ apiKey: Type.Optional(SimplifiedJSONSchemaSchema) })),
    integration_config: Type.Optional(
      Type.Record(Type.String(), SimplifiedJSONSchemaSchema, {
        description:
          'Fields set on the integration (in `integration_config` on create or update) rather than on each connection, keyed by field name.\n',
      }),
    ),
    client_registration: Type.Optional(
      Type.Union([Type.Literal('dynamic'), Type.Literal('static'), Type.Literal('cimd')], {
        description:
          'MCP_OAUTH2 providers only. How the OAuth client is registered: `static` requires `client_id` and `client_secret` in the integration credentials; `dynamic` and `cimd` are registered by Nango.\n',
      }),
    ),
  },
  { ref: 'BaseProvider', additionalProperties: false },
)

export type BaseProvider = Static<typeof BaseProviderSchema>

export const ProviderOAuth2Schema = Type.Object(
  {
    auth_mode: Type.Union([Type.Literal('OAUTH2'), Type.Literal('CUSTOM')]),
    token_params: Type.Optional(
      Type.Object(
        {
          grant_type: Type.Optional(
            Type.Union([Type.Literal('authorization_code'), Type.Literal('client_credentials')]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    disable_pkce: Type.Optional(Type.Boolean()),
    refresh_params: Type.Optional(
      Type.Object({ grant_type: Type.Literal('refresh_token') }, { additionalProperties: false }),
    ),
    authorization_method: Type.Optional(Type.Union([Type.Literal('body'), Type.Literal('header')])),
    body_format: Type.Optional(Type.Union([Type.Literal('form'), Type.Literal('json')])),
    refresh_url: Type.Optional(Type.String()),
    expires_in_unit: Type.Optional(Type.Literal('milliseconds')),
    token_request_auth_method: Type.Optional(
      Type.Union([
        Type.Literal('basic'),
        Type.Literal('custom'),
        Type.Literal('private_key_jwt'),
        Type.Literal('none'),
      ]),
    ),
  },
  { ref: 'ProviderOAuth2', additionalProperties: false },
)

export type ProviderOAuth2 = Static<typeof ProviderOAuth2Schema>

export const ProviderOAuth1Schema = Type.Object(
  {
    auth_mode: Type.Literal('OAUTH1'),
    request_url: Type.String(),
    request_params: Type.Optional(Type.Object({})),
    request_http_method: Type.Optional(
      Type.Union([Type.Literal('GET'), Type.Literal('PUT'), Type.Literal('POST')]),
    ),
    token_http_method: Type.Optional(
      Type.Union([Type.Literal('GET'), Type.Literal('PUT'), Type.Literal('POST')]),
    ),
    signature_method: Type.Union([
      Type.Literal('HMAC-SHA1'),
      Type.Literal('RSA-SHA1'),
      Type.Literal('PLAINTEXT'),
    ]),
  },
  { ref: 'ProviderOAuth1', additionalProperties: false },
)

export type ProviderOAuth1 = Static<typeof ProviderOAuth1Schema>

export const ProviderSchema = Type.Union(
  [BaseProviderSchema, ProviderOAuth1Schema, ProviderOAuth2Schema],
  { ref: 'Provider' },
)

export type Provider = Static<typeof ProviderSchema>

export const IntegrationSchema = Type.Object(
  {
    unique_key: Type.String({ description: 'The integration ID that you created in Nango.' }),
    display_name: Type.String({ description: 'The provider display name.' }),
    provider: Type.String({ description: 'The Nango API Configuration.' }),
    logo: Type.Optional(
      Type.String({ description: 'Absolute path to the logo of this integration (svg)' }),
    ),
    created_at: Type.String({ format: 'date-time', description: 'When it was created' }),
    updated_at: Type.String({ format: 'date-time', description: 'Last time it was updated' }),
    forward_webhooks: Type.Optional(
      Type.Boolean({
        description:
          "Whether webhooks received from this integration's provider are forwarded to your backend.",
      }),
    ),
    missing_fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Credential fields the integration is missing, e.g. `oauth_client_id`. Empty when the integration is fully configured, when it uses Nango-provided credentials, or when the auth mode collects everything at connection time. Field names only, never values.\n',
      }),
    ),
  },
  { ref: 'Integration', additionalProperties: false },
)

export type Integration = Static<typeof IntegrationSchema>

export const IntegrationCredentialsSchema = Type.Union(
  [
    Type.Object({
      type: Type.Union([Type.Literal('OAUTH1'), Type.Literal('OAUTH2'), Type.Literal('TBA')]),
      client_id: Type.String({ minLength: 1, maxLength: 255 }),
      client_secret: Type.String({ minLength: 1 }),
      scopes: Type.Optional(
        Type.Union([
          Type.String({ pattern: '^[0-9a-zA-Z:/_.-]+(,[0-9a-zA-Z:/_.-]+)*$' }),
          Type.Null(),
        ]),
      ),
      webhook_secret: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    }),
    Type.Object({
      type: Type.Literal('APP'),
      app_id: Type.String({ minLength: 1, maxLength: 255 }),
      app_link: Type.String({ minLength: 1 }),
      private_key: Type.String({
        pattern: '^-----BEGIN RSA PRIVATE KEY----.*-----END RSA PRIVATE KEY-----$',
      }),
    }),
    Type.Object({
      type: Type.Literal('CUSTOM'),
      client_id: Type.String({ minLength: 1, maxLength: 255 }),
      client_secret: Type.String({ minLength: 1 }),
      app_id: Type.String({ minLength: 1, maxLength: 255 }),
      app_link: Type.String({ minLength: 1 }),
      private_key: Type.String({
        pattern: '^-----BEGIN RSA PRIVATE KEY----.*-----END RSA PRIVATE KEY-----$',
      }),
    }),
    Type.Object({
      type: Type.Literal('MCP_OAUTH2_GENERIC'),
      client_name: Type.Optional(
        Type.Union([Type.String({ minLength: 1, maxLength: 255 }), Type.Null()]),
      ),
      client_uri: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
      client_logo_uri: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    }),
    Type.Object({
      type: Type.Literal('MCP_OAUTH2'),
      client_id: Type.Optional(
        Type.Union([Type.String({ minLength: 1, maxLength: 255 }), Type.Null()]),
      ),
      client_secret: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
      scopes: Type.Optional(
        Type.Union([
          Type.String({ pattern: '^(?:[0-9a-zA-Z:/_.*-]+([, ]+[0-9a-zA-Z:/_.*-]+)*)?$' }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'IntegrationCredentials',
    description:
      'Integration credentials schema for different authentication types, as returned in API responses (fields may be null).',
  },
)

export type IntegrationCredentials = Static<typeof IntegrationCredentialsSchema>

export const IntegrationCredentialsWithConfigSchema = Type.Union(
  [
    IntegrationCredentialsSchema,
    Type.Object({
      type: Type.Literal('INTEGRATION_CONFIG'),
      auth_mode: Type.String({
        description: "The provider's actual auth mode (e.g. AWS_SIGV4, TWO_STEP, API_KEY).",
      }),
      integration_config: Type.Record(Type.String(), Type.String(), {
        description: "The provider's `integration_config` values, keyed by the fields it declares.",
      }),
    }),
  ],
  {
    ref: 'IntegrationCredentialsWithConfig',
    description:
      "Same as IntegrationCredentials, plus the shape returned for providers that declare an `integration_config` schema (e.g. aws-sigv4, epic, private-api-generic), alongside or instead of fixed credential fields. This variant is response-only -- it can't be submitted on create or update.\n",
  },
)

export type IntegrationCredentialsWithConfig = Static<typeof IntegrationCredentialsWithConfigSchema>

export const IntegrationFullSchema = Type.Intersect(
  [
    IntegrationSchema,
    Type.Object(
      {
        webhook_url: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Configure your integration webhooks to point to this URL',
          }),
        ),
        credentials: Type.Optional(
          Type.Union([IntegrationCredentialsWithConfigSchema, Type.Null()]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'IntegrationFull' },
)

export type IntegrationFull = Static<typeof IntegrationFullSchema>

export const TagsSchema = Type.Record(Type.String(), Type.String({ maxLength: 255 }), {
  ref: 'Tags',
  maxProperties: 10,
  description: 'Connection tags (key/value strings). Keys are normalized to lowercase.',
})

export type Tags = Static<typeof TagsSchema>

export const EndUserSchema = Type.Object(
  {
    id: Type.String({ description: 'Uniquely identifies the end user.', deprecated: true }),
    email: Type.Optional(Type.String({ deprecated: true })),
    display_name: Type.Optional(Type.String({ deprecated: true })),
    tags: Type.Optional(
      Type.Record(Type.String(), Type.String({ maxLength: 64 }), {
        description:
          'Tags associated with the end user. Only accepts strings values, up to 64 keys.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'EndUser', deprecated: true },
)

export type EndUser = Static<typeof EndUserSchema>

export const ConnectSessionInputSchema = Type.Object(
  {
    tags: Type.Optional(TagsSchema),
    end_user: Type.Optional(EndUserSchema),
    organization: Type.Optional(
      Type.Object(
        {
          id: Type.String({
            description: 'Uniquely identifies the organization the end user belongs to',
          }),
          display_name: Type.Optional(Type.String()),
        },
        { description: 'Deprecated, use tags instead', deprecated: true },
      ),
    ),
    allowed_integrations: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Filters which integrations the end user can interact with',
      }),
    ),
    integrations_config_defaults: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
          {
            user_scopes: Type.Optional(
              Type.String({ description: 'User scopes (for Slack only)' }),
            ),
            authorization_params: Type.Optional(
              Type.Any({ description: 'Query params passed to the OAuth flow (for OAuth2 only)' }),
            ),
            connection_config: Type.Optional(
              Type.Object({
                oauth_scopes_override: Type.Optional(
                  Type.String({ description: 'Override oauth scopes' }),
                ),
                oauth_client_id_override: Type.Optional(
                  Type.String({
                    description:
                      'Set to empty string to allow end-users to provide their own OAuth client ID in Connect UI',
                  }),
                ),
                oauth_client_secret_override: Type.Optional(
                  Type.String({
                    description:
                      'Set to empty string to allow end-users to provide their own OAuth client secret in Connect UI',
                  }),
                ),
              }),
            ),
          },
          { additionalProperties: false, description: 'the unique name of an integration' },
        ),
      ),
    ),
    overrides: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
          {
            docs_connect: Type.Optional(
              Type.String({
                description: 'Override the url of the docs we point to in the connect flow',
              }),
            ),
          },
          { additionalProperties: false, description: 'The unique name of an integration' },
        ),
      ),
    ),
    webhook_url_override: Type.Optional(
      Type.String({
        description:
          "Override the environment's webhook URLs for the connection created by this session. When set, that connection's webhooks are sent only to this URL (the environment's primary and secondary URLs are bypassed).",
      }),
    ),
  },
  { ref: 'ConnectSessionInput' },
)

export type ConnectSessionInput = Static<typeof ConnectSessionInputSchema>

export const ConnectSessionReconnectInputSchema = Type.Object(
  {
    connection_id: Type.String(),
    integration_id: Type.String(),
    tags: Type.Optional(TagsSchema),
    end_user: Type.Optional(Type.Unknown()),
    organization: Type.Optional(Type.Unknown()),
    integrations_config_defaults: Type.Optional(Type.Unknown()),
    overrides: Type.Optional(Type.Unknown()),
    webhook_url_override: Type.Optional(Type.Unknown()),
  },
  { ref: 'ConnectSessionReconnectInput' },
)

export type ConnectSessionReconnectInput = Static<typeof ConnectSessionReconnectInputSchema>

export const ConnectSessionSchema = Type.Object(
  {
    token: Type.String({ description: 'The connect session token' }),
    connect_link: Type.Optional(
      Type.String({
        description:
          'The URL to directly connect the user to the integration. This can be used as a magic link.',
      }),
    ),
    expires_at: Type.String({ format: 'date-time', description: 'When the token expires' }),
    browser_binding_token: Type.Optional(
      Type.String({
        description:
          'Value for the `nango_connect_session_binding` cookie. Returned only by `POST /connect/sessions` and `POST /connect/sessions/reconnect`, and absent when the instance has no signing key. Set it as an HttpOnly cookie on the Nango host so the session is bound to that browser. Only enforced on self-hosted instances that enable connect session browser binding.',
      }),
    ),
  },
  { ref: 'ConnectSession' },
)

export type ConnectSession = Static<typeof ConnectSessionSchema>

export const OAuth1CredentialsSchema = Type.Object(
  { oauth_token: Type.String(), oauth_token_secret: Type.String(), type: Type.Literal('OAUTH1') },
  { ref: 'OAuth1Credentials', additionalProperties: false },
)

export type OAuth1Credentials = Static<typeof OAuth1CredentialsSchema>

export const OAuth1CredentialsWithRawSchema = Type.Intersect(
  [OAuth1CredentialsSchema, Type.Object({ raw: Type.Object({}) }, { additionalProperties: false })],
  { ref: 'OAuth1CredentialsWithRaw' },
)

export type OAuth1CredentialsWithRaw = Static<typeof OAuth1CredentialsWithRawSchema>

export const OAuth2CredentialsSchema = Type.Object(
  {
    access_token: Type.String(),
    config_override: Type.Optional(
      Type.Object(
        { client_id: Type.Optional(Type.String()), client_secret: Type.Optional(Type.String()) },
        { additionalProperties: false },
      ),
    ),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    refresh_token: Type.Optional(Type.String()),
    type: Type.Literal('OAUTH2'),
  },
  { ref: 'OAuth2Credentials', additionalProperties: false },
)

export type OAuth2Credentials = Static<typeof OAuth2CredentialsSchema>

export const OAuth2CredentialsWithRawSchema = Type.Intersect(
  [OAuth2CredentialsSchema, Type.Object({ raw: Type.Object({}) }, { additionalProperties: false })],
  { ref: 'OAuth2CredentialsWithRaw' },
)

export type OAuth2CredentialsWithRaw = Static<typeof OAuth2CredentialsWithRawSchema>

export const BasicApiCredentialsSchema = Type.Object(
  { password: Type.String(), type: Type.Literal('BASIC'), username: Type.String() },
  { ref: 'BasicApiCredentials', additionalProperties: false },
)

export type BasicApiCredentials = Static<typeof BasicApiCredentialsSchema>

export const ApiKeyCredentialsSchema = Type.Object(
  { apiKey: Type.String(), type: Type.Literal('API_KEY') },
  { ref: 'ApiKeyCredentials', additionalProperties: false },
)

export type ApiKeyCredentials = Static<typeof ApiKeyCredentialsSchema>

export const AppCredentialsSchema = Type.Object(
  {
    access_token: Type.String(),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    raw: Type.Object({}),
    type: Type.Literal('APP'),
  },
  { ref: 'AppCredentials', additionalProperties: false },
)

export type AppCredentials = Static<typeof AppCredentialsSchema>

export const JwtCredentialsSchema = Type.Object(
  {
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    issuerId: Type.Optional(Type.String()),
    privateKey: Type.Union([
      Type.Object({ id: Type.String(), secret: Type.String() }, { additionalProperties: false }),
      Type.String(),
    ]),
    privateKeyId: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    type: Type.Literal('JWT'),
  },
  { ref: 'JwtCredentials', additionalProperties: false },
)

export type JwtCredentials = Static<typeof JwtCredentialsSchema>

export const OAuth2ClientCredentialsSchema = Type.Object(
  {
    client_id: Type.String(),
    client_secret: Type.String(),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    token: Type.String(),
    type: Type.Literal('OAUTH2_CC'),
  },
  { ref: 'OAuth2ClientCredentials', additionalProperties: false },
)

export type OAuth2ClientCredentials = Static<typeof OAuth2ClientCredentialsSchema>

export const OAuth2ClientCredentialsWithRawSchema = Type.Intersect(
  [
    OAuth2ClientCredentialsSchema,
    Type.Object({ raw: Type.Object({}) }, { additionalProperties: false }),
  ],
  { ref: 'OAuth2ClientCredentialsWithRaw' },
)

export type OAuth2ClientCredentialsWithRaw = Static<typeof OAuth2ClientCredentialsWithRawSchema>

export const AppStoreCredentialsSchema = Type.Object(
  {
    access_token: Type.String(),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    private_key: Type.String(),
    type: Type.Optional(Type.Literal('APP_STORE')),
  },
  { ref: 'AppStoreCredentials', additionalProperties: false },
)

export type AppStoreCredentials = Static<typeof AppStoreCredentialsSchema>

export const AppStoreCredentialsWithRawSchema = Type.Intersect(
  [
    AppStoreCredentialsSchema,
    Type.Object({ raw: Type.Object({}) }, { additionalProperties: false }),
  ],
  { ref: 'AppStoreCredentialsWithRaw' },
)

export type AppStoreCredentialsWithRaw = Static<typeof AppStoreCredentialsWithRawSchema>

export const UnauthCredentialsSchema = Type.Object(
  {},
  { ref: 'UnauthCredentials', additionalProperties: false },
)

export type UnauthCredentials = Static<typeof UnauthCredentialsSchema>

export const CustomCredentialsSchema = Type.Object(
  { raw: Type.Object({}), type: Type.Literal('CUSTOM') },
  { ref: 'CustomCredentials', additionalProperties: false },
)

export type CustomCredentials = Static<typeof CustomCredentialsSchema>

export const TbaCredentialsSchema = Type.Object(
  {
    config_override: Type.Object(
      { client_id: Type.Optional(Type.String()), client_secret: Type.Optional(Type.String()) },
      { additionalProperties: false },
    ),
    token_id: Type.String(),
    token_secret: Type.String(),
    type: Type.Literal('TBA'),
  },
  { ref: 'TbaCredentials', additionalProperties: false },
)

export type TbaCredentials = Static<typeof TbaCredentialsSchema>

export const BillCredentialsSchema = Type.Object(
  {
    dev_key: Type.String(),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    organization_id: Type.String(),
    password: Type.String(),
    session_id: Type.Optional(Type.String()),
    type: Type.Literal('BILL'),
    user_id: Type.Optional(Type.String()),
    username: Type.String(),
    raw: Type.Unknown(),
  },
  { ref: 'BillCredentials', additionalProperties: false },
)

export type BillCredentials = Static<typeof BillCredentialsSchema>

export const BillCredentialsWithRawSchema = Type.Intersect(
  [BillCredentialsSchema, Type.Object({ raw: Type.Object({}) }, { additionalProperties: false })],
  { ref: 'BillCredentialsWithRaw' },
)

export type BillCredentialsWithRaw = Static<typeof BillCredentialsWithRawSchema>

export const TwoStepCredentialsSchema = Type.Object(
  {
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    raw: Type.Object({}),
    token: Type.Optional(Type.String()),
    type: Type.Literal('TWO_STEP'),
  },
  { ref: 'TwoStepCredentials', additionalProperties: false },
)

export type TwoStepCredentials = Static<typeof TwoStepCredentialsSchema>

export const SignatureCredentialsSchema = Type.Object(
  {
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    password: Type.String(),
    token: Type.Optional(Type.String()),
    type: Type.Literal('SIGNATURE'),
    username: Type.String(),
  },
  { ref: 'SignatureCredentials', additionalProperties: false },
)

export type SignatureCredentials = Static<typeof SignatureCredentialsSchema>

export const AllAuthCredentialsSchema = Type.Union(
  [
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
  ],
  { ref: 'AllAuthCredentials' },
)

export type AllAuthCredentials = Static<typeof AllAuthCredentialsSchema>

export const UnauthCredentialsWithTypeSchema = Type.Object(
  { type: Type.Literal('NONE') },
  { ref: 'UnauthCredentialsWithType', additionalProperties: false },
)

export type UnauthCredentialsWithType = Static<typeof UnauthCredentialsWithTypeSchema>

export const ConnectionEndUserSchema = Type.Object(
  {
    id: Type.String({ description: 'Uniquely identifies the end user.', deprecated: true }),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()], { deprecated: true })),
    display_name: Type.Optional(Type.Union([Type.String(), Type.Null()], { deprecated: true })),
    tags: Type.Optional(
      Type.Any({
        description:
          'Tags associated with the end user. Only accepts strings values, up to 64 keys.',
        deprecated: true,
      }),
    ),
    organization: Type.Optional(
      Type.Union(
        [
          Type.Object({
            id: Type.String({
              description: 'Uniquely identifies the organization the end user belongs to',
            }),
            display_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          }),
          Type.Null(),
        ],
        { deprecated: true },
      ),
    ),
  },
  { ref: 'ConnectionEndUser', deprecated: true },
)

export type ConnectionEndUser = Static<typeof ConnectionEndUserSchema>

export const ConnectionErrorSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('auth'), Type.Literal('sync')], { examples: ['auth'] }),
    log_id: Type.String({ examples: ['VrnbtykXJFckCm3HP93t'] }),
  },
  { ref: 'ConnectionError' },
)

export type ConnectionError = Static<typeof ConnectionErrorSchema>

export const ConnectionFullSchema = Type.Object(
  {
    id: Type.Integer(),
    connection_id: Type.String(),
    provider_config_key: Type.String(),
    provider: Type.String(),
    errors: Type.Array(ConnectionErrorSchema),
    end_user: Type.Optional(
      Type.Union([ConnectionEndUserSchema, Type.Null()], { deprecated: true }),
    ),
    metadata: Type.Any(),
    connection_config: Type.Any(),
    tags: TagsSchema,
    created_at: Type.String(),
    updated_at: Type.String(),
    last_fetched_at: Type.String(),
    credentials: AllAuthCredentialsSchema,
  },
  { ref: 'ConnectionFull' },
)

export type ConnectionFull = Static<typeof ConnectionFullSchema>

export const NangoModelFieldSchema = Type.Cyclic(
  {
    NangoModelFieldSchema: Type.Object(
      {
        array: Type.Optional(Type.Boolean()),
        dynamic: Type.Optional(Type.Boolean()),
        model: Type.Optional(Type.Boolean()),
        name: Type.String(),
        optional: Type.Optional(Type.Boolean()),
        tsType: Type.Optional(Type.Boolean()),
        union: Type.Optional(Type.Boolean()),
        value: Type.Union([Type.String(), Type.Number(), Type.Boolean(), Type.Any()]),
      },
      { additionalProperties: false },
    ),
  },
  'NangoModelFieldSchema',
  { ref: 'NangoModelField' },
)

export type NangoModelField = Static<typeof NangoModelFieldSchema>

export const NangoModelSchema = Type.Object(
  {
    fields: Type.Array(NangoModelFieldSchema),
    isAnon: Type.Optional(Type.Boolean()),
    name: Type.String(),
  },
  { ref: 'NangoModel', additionalProperties: false },
)

export type NangoModel = Static<typeof NangoModelSchema>

export const IntegrationNangoManagedCredentialsInputSchema = Type.Object(
  { type: Type.Literal('NANGO_MANAGED') },
  {
    ref: 'IntegrationNangoManagedCredentialsInput',
    additionalProperties: false,
    description:
      "Uses a Nango-managed developer app instead of your own credentials. Only available when creating an integration for an `OAUTH1`, `OAUTH2`, or `APP` provider that Nango has a managed app for. Can't be combined with `integration_config` or `custom`, and the credentials can't be edited afterwards.\n",
  },
)

export type IntegrationNangoManagedCredentialsInput = Static<
  typeof IntegrationNangoManagedCredentialsInputSchema
>

export const IntegrationCredentialsInputSchema = Type.Union(
  [
    Type.Object(
      {
        type: Type.Union([Type.Literal('OAUTH1'), Type.Literal('OAUTH2'), Type.Literal('TBA')]),
        client_id: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
        client_secret: Type.Optional(Type.String({ minLength: 1 })),
        scopes: Type.Optional(
          Type.String({ pattern: '^(?:[0-9a-zA-Z:/_.*-]+(,[0-9a-zA-Z:/_.*-]+)*)?$' }),
        ),
        webhook_secret: Type.Optional(Type.String({ maxLength: 255 })),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        type: Type.Literal('APP'),
        app_id: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
        app_link: Type.Optional(Type.String({ minLength: 1 })),
        private_key: Type.Optional(
          Type.String({
            pattern: '^-----BEGIN RSA PRIVATE KEY----[\\s\\S]*-----END RSA PRIVATE KEY-----$',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        type: Type.Literal('CUSTOM'),
        client_id: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
        client_secret: Type.Optional(Type.String({ minLength: 1 })),
        app_id: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
        app_link: Type.Optional(Type.String({ minLength: 1 })),
        private_key: Type.Optional(
          Type.String({
            pattern: '^-----BEGIN RSA PRIVATE KEY----[\\s\\S]*-----END RSA PRIVATE KEY-----$',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        type: Type.Literal('MCP_OAUTH2_GENERIC'),
        client_name: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
        client_uri: Type.Optional(
          Type.String({ maxLength: 255, description: 'A URL, or an empty string.' }),
        ),
        client_logo_uri: Type.Optional(Type.String({ format: 'uri', maxLength: 255 })),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        type: Type.Literal('MCP_OAUTH2'),
        client_id: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
        client_secret: Type.Optional(Type.String({ minLength: 1 })),
        scopes: Type.Optional(
          Type.String({ pattern: '^(?:[0-9a-zA-Z:/_.*-]+([, ]+[0-9a-zA-Z:/_.*-]+)*)?$' }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'IntegrationCredentialsInput',
    description:
      'Integration credentials schema accepted in create/update request bodies. Only `type` is required: developer app credentials can be omitted at creation and supplied later, either with an update request or per connection at connection time. Fields left out of an update are kept as-is rather than cleared. MCP_OAUTH2 is the exception — static creation requires both client_id and client_secret, while dynamic and CIMD providers reject those fields because Nango manages them. Optional fields must not be null.\n',
  },
)

export type IntegrationCredentialsInput = Static<typeof IntegrationCredentialsInputSchema>

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'An Environment API key from your Nango environment, or an Account API key for account-level endpoints.',
}

export const BadRequestResponse = {
  description: 'Bad request',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(StdErrorSchema)) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(StdErrorSchema)) } },
}
export const NotFoundResponse = {
  description: 'Not Found',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(StdErrorSchema)) } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(StdErrorSchema)) } },
}
export const ServerErrorResponse = {
  description: 'Server error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(StdErrorSchema)) } },
}
export const ServiceUnavailableResponse = {
  description: 'Service unavailable',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(StdErrorSchema)) } },
}
export const GatewayTimeoutResponse = {
  description: 'Gateway timeout',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(StdErrorSchema)) } },
}
