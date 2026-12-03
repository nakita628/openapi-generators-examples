import { t } from 'elysia'

export const StdErrorSchema = t.Object(
  {
    error: t.Optional(
      t.Object(
        {
          code: t.String(),
          message: t.Optional(t.String()),
          errors: t.Optional(t.Array(t.Object({}))),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const RunnableFunctionTypeSchema = t.UnionEnum(['action', 'sync', 'tool', 'function'], {
  description:
    'Function type for code deployments and dry runs. The `action` value is deprecated; use `tool` for new tools.',
  default: undefined,
})

export const FunctionAvailabilitySchema = t.Object(
  {
    id: t.Union([
      t.Number({
        description:
          'Deployed function id. `null` for a Nango catalog tool and for a tool, which is identified by its `uuid`.',
      }),
      t.Null(),
    ]),
    enabled: t.Boolean({
      description:
        'Whether the function is enabled. Always `true` for deprecated action definitions, including a deployed action whose stored configuration is disabled. Syncs, on-event functions, and tools report the stored value.',
    }),
    last_deployed: t.Union([
      t.Date({ description: 'ISO-8601 timestamp. `null` for a Nango catalog tool.' }),
      t.Null(),
    ]),
    source: t.UnionEnum(['catalog', 'standalone', 'repo', 'tools-catalog'], {
      description:
        '`tools-catalog` is a Nango catalog tool that has not been deployed. `catalog`, `standalone`, and `repo` are deployed functions.',
      default: undefined,
    }),
  },
  {
    description:
      'Availability metadata attached to a listed function. Catalog tools have `id: null`, `last_deployed: null`, `enabled: true`, and `source: tools-catalog`. Deployed functions have an id and a `last_deployed` timestamp.',
  },
)

export const NangoSyncFunctionSchema = t.Object({
  name: t.String(),
  description: t.Optional(t.String()),
  scopes: t.Optional(t.Array(t.String())),
  type: t.Literal('sync'),
  input: t.Optional(t.String()),
  returns: t.Array(t.String()),
  json_schema: t.Union([t.Object({}), t.Null()]),
  runs: t.Union([t.String({ description: 'Schedule expression, e.g. `every day`.' }), t.Null()]),
  auto_start: t.Boolean(),
  track_deletes: t.Boolean(),
})

export const NangoActionFunctionSchema = t.Object(
  {
    name: t.String(),
    description: t.Optional(t.String()),
    scopes: t.Optional(t.Array(t.String())),
    type: t.Literal('action'),
    input: t.Optional(t.String()),
    returns: t.Array(t.String()),
    json_schema: t.Union([t.Object({}), t.Null()]),
  },
  {
    description:
      'Deprecated action definition format, also used by some catalog tools. Use createTool for new custom implementations.',
    deprecated: true,
  },
)

export const NangoOnEventFunctionSchema = t.Object({
  name: t.String(),
  description: t.Optional(t.String()),
  scopes: t.Optional(t.Array(t.String())),
  type: t.Literal('on-event'),
  event: t.UnionEnum(
    ['post-connection-creation', 'pre-connection-deletion', 'validate-connection'],
    { default: undefined },
  ),
})

export const RequiredScopesSchema = t.Union([
  t.Object(
    { all: t.Array(t.String(), { minItems: 1 }) },
    { additionalProperties: false, description: 'Every listed scope is required.' },
  ),
  t.Object(
    { any: t.Array(t.String(), { minItems: 1 }) },
    { additionalProperties: false, description: 'At least one listed scope is required.' },
  ),
  t.Object(
    { none: t.Literal(true) },
    { additionalProperties: false, description: 'No scopes are required.' },
  ),
])

export const FunctionMetaSchema = t.Object({
  instructions: t.Optional(
    t.String({ description: 'Guidance on when and how to call the tool. Tools only.' }),
  ),
  required_scopes: t.Optional(RequiredScopesSchema),
  tags: t.Record(t.String(), t.Union([t.String(), t.Array(t.String())]), {
    description:
      'Other tool tags, such as `read_only_hint`, `destructive_hint` and `idempotent_hint`. Empty for actions and syncs.',
  }),
})

export const NangoToolFunctionSchema = t.Object(
  {
    name: t.String(),
    type: t.Literal('tool'),
    uuid: t.String({ format: 'uuid' }),
    integration_id: t.String(),
    provider: t.String(),
    description: t.String(),
    input_json_schema: t.Union([
      t.Object(
        {},
        {
          description:
            'Input JSON Schema with its referenced definitions, or null when absent or unresolved.',
        },
      ),
      t.Null(),
    ]),
    output_json_schema: t.Union([
      t.Object(
        {},
        {
          description:
            'Output JSON Schema with its referenced definitions, or null when absent or unresolved.',
        },
      ),
      t.Null(),
    ]),
    meta: FunctionMetaSchema,
  },
  { description: 'An HTTP-triggered function with resolved input and output schemas.' },
)

export const ProviderTemplateToolFunctionSchema = t.Object(
  {
    name: t.String(),
    type: t.Literal('tool'),
    description: t.String(),
    scopes: t.Optional(t.Array(t.String())),
    input_json_schema: t.Union([
      t.Object(
        {},
        {
          description:
            'Input JSON Schema with its referenced definitions, or null when absent or unresolved.',
        },
      ),
      t.Null(),
    ]),
    output_json_schema: t.Union([
      t.Object(
        {},
        {
          description:
            'Output JSON Schema with its referenced definitions, or null when absent or unresolved.',
        },
      ),
      t.Null(),
    ]),
  },
  { description: 'A catalog tool definition.' },
)

export const CatalogProviderSchema = t.Object({
  name: t.String({
    description: 'The provider slug. Pass it as `provider` when you create an integration.',
  }),
  display_name: t.String(),
  categories: t.Array(t.String()),
  auth_mode: t.String({
    description: 'How end users authenticate with this API, for example `OAUTH2` or `API_KEY`',
  }),
  logo_url: t.String(),
  docs: t.String({ description: "The provider's page in the Nango docs" }),
  docs_connect: t.Union([
    t.String({ description: 'The guide for end users connecting their account' }),
    t.Null(),
  ]),
  setup_guide_url: t.Union([
    t.String({ description: 'The guide for registering your own OAuth app with this API' }),
    t.Null(),
  ]),
  default_scopes: t.Array(t.String()),
  setup: t.Union(
    [
      t.Object(
        {
          type: t.Literal('nango-managed-app'),
          scopes: t.Array(t.String(), {
            description:
              "The scopes Nango's managed app requests. Compare them with a function's `meta.required_scopes`.",
          }),
        },
        {
          description:
            'You can create the integration right away with Nango\'s managed OAuth app, by passing `credentials: { "type": "NANGO_MANAGED" }` to `POST /integrations`. Registering your own OAuth app is optional.\n',
        },
      ),
      t.Object(
        { type: t.Literal('none') },
        {
          description:
            'Nothing to set up. End users authorize or enter their own credentials in Connect.',
        },
      ),
      t.Object(
        { type: t.Literal('required') },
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
  function_counts: t.Object({
    tool: t.Integer({ maximum: 9007199254740991, description: 'Prebuilt tools' }),
    sync: t.Integer({ maximum: 9007199254740991, description: 'Prebuilt sync functions' }),
  }),
})

export const CatalogFunctionSchema = t.Object({
  name: t.String(),
  type: t.UnionEnum(['sync', 'tool'], {
    description:
      'The function type. Tools are available on an integration as soon as you create it. Syncs run only after you deploy them with `POST /functions/deployments` (`type: template`).\n',
    default: undefined,
  }),
  description: t.Union([t.String(), t.Null()]),
  meta: FunctionMetaSchema,
})

export const CatalogFunctionDetailSchema = t.Union(
  [
    t.Intersect([
      CatalogFunctionSchema,
      t.Object({
        type: t.Literal('tool'),
        input_json_schema: t.Union([
          t.Object(
            {},
            {
              description:
                'Input JSON Schema with its referenced definitions, or null when absent.',
            },
          ),
          t.Null(),
        ]),
        output_json_schema: t.Union([
          t.Object(
            {},
            {
              description:
                'Output JSON Schema with its referenced definitions, or null when absent.',
            },
          ),
          t.Null(),
        ]),
      }),
    ]),
    t.Intersect([
      CatalogFunctionSchema,
      t.Object({
        type: t.Literal('sync'),
        input: t.Union([t.String({ description: 'The metadata model name' }), t.Null()]),
        returns: t.Array(t.String(), { description: 'The record model names' }),
        json_schema: t.Union([
          t.Object({}, { description: 'JSON Schema for the models' }),
          t.Null(),
        ]),
        runs: t.Union([
          t.String({ description: 'Schedule expression, e.g. `every day`.' }),
          t.Null(),
        ]),
        auto_start: t.Boolean(),
      }),
    ]),
  ],
  { description: 'A catalog function with its schemas. The extra fields depend on `type`.' },
)

export const ProviderTemplateFunctionSchema = t.Union(
  [NangoSyncFunctionSchema, NangoActionFunctionSchema, ProviderTemplateToolFunctionSchema],
  { description: 'A sync template or catalog tool definition (no deployment metadata).' },
)

export const ListedNangoFunctionSchema = t.Union(
  [
    t.Intersect([NangoSyncFunctionSchema, FunctionAvailabilitySchema]),
    t.Intersect([NangoActionFunctionSchema, FunctionAvailabilitySchema]),
    t.Intersect([NangoOnEventFunctionSchema, FunctionAvailabilitySchema]),
    t.Intersect([NangoToolFunctionSchema, FunctionAvailabilitySchema]),
  ],
  {
    description:
      'A listed function (sync, deprecated action, on-event, or tool) merged with its availability metadata.',
  },
)

export const FunctionCompileRequestSchema = t.Object(
  { code: t.String({ minLength: 1, description: 'The TypeScript source code for the function.' }) },
  { additionalProperties: false },
)

export const FunctionCompileResponseSchema = t.Object(
  {
    bundle_size_bytes: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    bundled_js: t.String({ description: 'The bundled JavaScript output.' }),
    compiled_at: t.Date(),
  },
  { additionalProperties: false },
)

export const FunctionDryrunRequestSchema = t.Object(
  {
    integration_id: t.String({
      description: 'The integration ID (unique_key) that you created in Nango.',
    }),
    function_type: RunnableFunctionTypeSchema,
    code: t.String({ minLength: 1, description: 'The TypeScript source code for the function.' }),
    connection_id: t.String({ description: 'The connection ID to use for the dry run.' }),
    input: t.Optional(t.Unknown()),
    metadata: t.Optional(
      t.Object(
        {},
        { description: 'Optional metadata available to the function during the dry run.' },
      ),
    ),
    checkpoint: t.Optional(
      t.Object(
        {},
        {
          description:
            'Optional checkpoint payload available to sync functions during the dry run.',
        },
      ),
    ),
    last_sync_date: t.Optional(
      t.Date({
        description: 'Optional last sync date available to sync functions during the dry run.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const FunctionDryrunStatusSchema = t.UnionEnum(['waiting', 'running', 'success', 'failed'], {
  default: undefined,
})

export const FunctionDryrunCreateResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    status: t.UnionEnum(['waiting', 'running'], { default: undefined }),
    created_at: t.Date(),
  },
  { additionalProperties: false },
)

export const FunctionDryrunResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    status: FunctionDryrunStatusSchema,
    integration_id: t.String(),
    function_type: RunnableFunctionTypeSchema,
    created_at: t.Date(),
    updated_at: t.Date(),
    started_at: t.Optional(t.Date()),
    completed_at: t.Optional(t.Date()),
    duration_ms: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    output: t.Optional(t.String({ description: 'Dry run command output.' })),
    result: t.Optional(t.Unknown()),
    error: t.Optional(
      t.Object(
        { code: t.String(), message: t.String(), payload: t.Optional(t.Unknown()) },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const FunctionDeploymentCodeRequestSchema = t.Object(
  {
    type: t.Literal('function', { description: 'Deploy submitted function source code.' }),
    integration_id: t.String({
      description: 'The integration ID (unique_key) that you created in Nango.',
    }),
    function_name: t.String({ description: 'The function name.' }),
    function_type: RunnableFunctionTypeSchema,
    code: t.String({ minLength: 1, description: 'The TypeScript source code for the function.' }),
    version: t.Optional(
      t.String({
        description: 'Optional version tag for this deployment. Ignored for tools and functions.',
      }),
    ),
    allow_destructive: t.Optional(
      t.Boolean({
        description: 'Allow overwriting an existing standalone function with the same name.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const FunctionDeploymentTemplateRequestSchema = t.Object(
  {
    type: t.Literal('template', {
      description: 'Deploy a template from the provider catalog onto the integration.',
    }),
    integration_id: t.String({
      description: 'The integration ID (unique_key) that you created in Nango.',
    }),
    template: t.String({
      description:
        'The template name to deploy, as listed by `GET /providers/{provider}/templates`.',
    }),
    function_type: t.Optional(t.UnionEnum(['action', 'sync'], { default: undefined })),
  },
  { additionalProperties: false },
)

export const FunctionDeploymentRequestSchema = t.Union([
  FunctionDeploymentCodeRequestSchema,
  FunctionDeploymentTemplateRequestSchema,
])

export const FunctionDeploymentResponseSchema = t.Object(
  {
    id: t.String(),
    status: t.UnionEnum(['waiting', 'running', 'success', 'failed'], {
      description:
        'The status of the function deployment. Poll `GET /functions/deployments/{id}` to get the final status.',
      default: undefined,
    }),
    created_at: t.Date(),
  },
  { additionalProperties: false },
)

export const FunctionDeploymentResultResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    status: t.UnionEnum(['waiting', 'running', 'success', 'failed'], {
      description: 'The status of the function deployment.',
      default: undefined,
    }),
    integration_id: t.String({
      description: 'The integration ID (unique_key) that you created in Nango.',
    }),
    function_name: t.String({ description: 'The function name.' }),
    function_type: RunnableFunctionTypeSchema,
    created_at: t.Date(),
    updated_at: t.Date(),
    started_at: t.Optional(t.Date()),
    completed_at: t.Optional(t.Date()),
    duration_ms: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    deployed: t.Optional(
      t.Boolean({ description: 'Whether the deployment updated any functions.' }),
    ),
    deployed_functions: t.Optional(
      t.Array(
        t.Object(
          {
            name: t.String(),
            version: t.Optional(t.String({ description: 'Only set for actions and syncs.' })),
          },
          { additionalProperties: false },
        ),
        { description: 'Functions updated by the deployment.' },
      ),
    ),
    output: t.Optional(t.String({ description: 'Deployment command output.' })),
    error: t.Optional(
      t.Object(
        { code: t.String(), message: t.String(), payload: t.Optional(t.Unknown()) },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const TokenUrlObjectSchema = t.Object(
  {
    OAUTH1: t.Optional(t.String()),
    OAUTH2: t.Optional(t.String()),
    OAUTH2CC: t.Optional(t.String()),
    BASIC: t.Optional(t.String()),
    API_KEY: t.Optional(t.String()),
    APP_STORE: t.Optional(t.String()),
    CUSTOM: t.Optional(t.String()),
    APP: t.Optional(t.String()),
    NONE: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const SimplifiedJSONSchemaSchema = t.Object(
  {
    type: t.Literal('string'),
    title: t.String(),
    description: t.String(),
    example: t.Optional(t.String()),
    pattern: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['hostname', 'uri', 'uuid', 'email'], { default: undefined })),
    optional: t.Optional(t.Boolean()),
    order: t.Optional(t.Number()),
    default_value: t.Optional(t.String()),
    hidden: t.Optional(t.Boolean()),
    prefix: t.Optional(t.String()),
    suffix: t.Optional(t.String()),
    doc_section: t.Optional(t.String()),
    secret: t.Optional(
      t.Boolean({ description: 'The value is sensitive and is masked once saved.' }),
    ),
    automated: t.Optional(
      t.Boolean({ description: 'The value is set by Nango, not entered by the user.' }),
    ),
    enum: t.Optional(t.Array(t.String())),
    warnings: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Warning shown when the field is set to a given value, keyed by that value.',
      }),
    ),
    visible_when: t.Optional(
      t.Object(
        { field: t.String(), equals: t.String() },
        {
          description:
            'Only show and validate this field when another field holds the given value.',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const BaseProviderSchema = t.Object(
  {
    name: t.String(),
    display_name: t.String(),
    auth_mode: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    proxy: t.Optional(
      t.Object(
        {
          base_url: t.String(),
          headers: t.Optional(t.Object({})),
          query: t.Optional(t.Object({ api_key: t.String() }, { additionalProperties: false })),
          retry: t.Optional(
            t.Object({ at: t.Optional(t.String()), after: t.Optional(t.String()) }),
          ),
          decompress: t.Optional(t.Boolean()),
          paginate: t.Optional(t.Never()),
          verification: t.Optional(
            t.Object(
              {
                method: t.String(),
                endpoint: t.String(),
                base_url_override: t.Optional(t.String()),
                headers: t.Optional(t.Object({})),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    authorization_url: t.Optional(t.String()),
    authorization_url_encode: t.Optional(t.Boolean()),
    access_token_url: t.Optional(t.String()),
    token_url_encode: t.Optional(t.Boolean()),
    authorization_params: t.Optional(t.Object({})),
    scope_separator: t.Optional(t.String()),
    default_scopes: t.Optional(t.Array(t.String())),
    token_url: t.Optional(t.Union([t.String(), TokenUrlObjectSchema])),
    token_params: t.Optional(t.Object({})),
    authorization_url_replacements: t.Optional(t.Object({})),
    authorization_url_fragment: t.Optional(t.String()),
    redirect_uri_metadata: t.Optional(t.Array(t.String())),
    token_response_metadata: t.Optional(t.Array(t.String())),
    docs: t.String(),
    token_expiration_buffer: t.Optional(t.Number()),
    webhook_routing_script: t.Optional(t.String()),
    webhook_user_defined_secret: t.Optional(t.Boolean()),
    post_connection_script: t.Optional(t.String()),
    pre_connection_deletion_script: t.Optional(t.String()),
    categories: t.Optional(t.Array(t.String())),
    connection_configuration: t.Optional(t.Array(t.String())),
    connection_config: t.Optional(SimplifiedJSONSchemaSchema),
    credentials: t.Optional(t.Object({ apiKey: t.Optional(SimplifiedJSONSchemaSchema) })),
    integration_config: t.Optional(
      t.Record(t.String(), SimplifiedJSONSchemaSchema, {
        description:
          'Fields set on the integration (in `integration_config` on create or update) rather than on each connection, keyed by field name.\n',
      }),
    ),
    client_registration: t.Optional(
      t.UnionEnum(['dynamic', 'static', 'cimd'], {
        description:
          'MCP_OAUTH2 providers only. How the OAuth client is registered: `static` requires `client_id` and `client_secret` in the integration credentials; `dynamic` and `cimd` are registered by Nango.\n',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const ProviderOAuth2Schema = t.Object(
  {
    auth_mode: t.UnionEnum(['OAUTH2', 'CUSTOM'], { default: undefined }),
    token_params: t.Optional(
      t.Object(
        {
          grant_type: t.Optional(
            t.UnionEnum(['authorization_code', 'client_credentials'], { default: undefined }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    disable_pkce: t.Optional(t.Boolean()),
    refresh_params: t.Optional(
      t.Object({ grant_type: t.Literal('refresh_token') }, { additionalProperties: false }),
    ),
    authorization_method: t.Optional(t.UnionEnum(['body', 'header'], { default: undefined })),
    body_format: t.Optional(t.UnionEnum(['form', 'json'], { default: undefined })),
    refresh_url: t.Optional(t.String()),
    expires_in_unit: t.Optional(t.Literal('milliseconds')),
    token_request_auth_method: t.Optional(
      t.UnionEnum(['basic', 'custom', 'private_key_jwt', 'none'], { default: undefined }),
    ),
  },
  { additionalProperties: false },
)

export const ProviderOAuth1Schema = t.Object(
  {
    auth_mode: t.Literal('OAUTH1'),
    request_url: t.String(),
    request_params: t.Optional(t.Object({})),
    request_http_method: t.Optional(t.UnionEnum(['GET', 'PUT', 'POST'], { default: undefined })),
    token_http_method: t.Optional(t.UnionEnum(['GET', 'PUT', 'POST'], { default: undefined })),
    signature_method: t.UnionEnum(['HMAC-SHA1', 'RSA-SHA1', 'PLAINTEXT'], { default: undefined }),
  },
  { additionalProperties: false },
)

export const ProviderSchema = t.Union([
  BaseProviderSchema,
  ProviderOAuth1Schema,
  ProviderOAuth2Schema,
])

export const IntegrationSchema = t.Object(
  {
    unique_key: t.String({ description: 'The integration ID that you created in Nango.' }),
    display_name: t.String({ description: 'The provider display name.' }),
    provider: t.String({ description: 'The Nango API Configuration.' }),
    logo: t.Optional(
      t.String({ description: 'Absolute path to the logo of this integration (svg)' }),
    ),
    created_at: t.Date({ description: 'When it was created' }),
    updated_at: t.Date({ description: 'Last time it was updated' }),
    forward_webhooks: t.Optional(
      t.Boolean({
        description:
          "Whether webhooks received from this integration's provider are forwarded to your backend.",
      }),
    ),
    missing_fields: t.Optional(
      t.Array(t.String(), {
        description:
          'Credential fields the integration is missing, e.g. `oauth_client_id`. Empty when the integration is fully configured, when it uses Nango-provided credentials, or when the auth mode collects everything at connection time. Field names only, never values.\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const IntegrationCredentialsSchema = t.Union(
  [
    t.Object({
      type: t.UnionEnum(['OAUTH1', 'OAUTH2', 'TBA'], { default: undefined }),
      client_id: t.String({ minLength: 1, maxLength: 255 }),
      client_secret: t.String({ minLength: 1 }),
      scopes: t.Optional(
        t.Union([t.String({ pattern: '^[0-9a-zA-Z:/_.-]+(,[0-9a-zA-Z:/_.-]+)*$' }), t.Null()]),
      ),
      webhook_secret: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
    }),
    t.Object({
      type: t.Literal('APP'),
      app_id: t.String({ minLength: 1, maxLength: 255 }),
      app_link: t.String({ minLength: 1 }),
      private_key: t.String({
        pattern: '^-----BEGIN RSA PRIVATE KEY----.*-----END RSA PRIVATE KEY-----$',
      }),
    }),
    t.Object({
      type: t.Literal('CUSTOM'),
      client_id: t.String({ minLength: 1, maxLength: 255 }),
      client_secret: t.String({ minLength: 1 }),
      app_id: t.String({ minLength: 1, maxLength: 255 }),
      app_link: t.String({ minLength: 1 }),
      private_key: t.String({
        pattern: '^-----BEGIN RSA PRIVATE KEY----.*-----END RSA PRIVATE KEY-----$',
      }),
    }),
    t.Object({
      type: t.Literal('MCP_OAUTH2_GENERIC'),
      client_name: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 255 }), t.Null()])),
      client_uri: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
      client_logo_uri: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
    }),
    t.Object({
      type: t.Literal('MCP_OAUTH2'),
      client_id: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 255 }), t.Null()])),
      client_secret: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
      scopes: t.Optional(
        t.Union([
          t.String({ pattern: '^(?:[0-9a-zA-Z:/_.*-]+([, ]+[0-9a-zA-Z:/_.*-]+)*)?$' }),
          t.Null(),
        ]),
      ),
    }),
  ],
  {
    description:
      'Integration credentials schema for different authentication types, as returned in API responses (fields may be null).',
  },
)

export const IntegrationCredentialsWithConfigSchema = t.Union(
  [
    IntegrationCredentialsSchema,
    t.Object({
      type: t.Literal('INTEGRATION_CONFIG'),
      auth_mode: t.String({
        description: "The provider's actual auth mode (e.g. AWS_SIGV4, TWO_STEP, API_KEY).",
      }),
      integration_config: t.Record(t.String(), t.String(), {
        description: "The provider's `integration_config` values, keyed by the fields it declares.",
      }),
    }),
  ],
  {
    description:
      "Same as IntegrationCredentials, plus the shape returned for providers that declare an `integration_config` schema (e.g. aws-sigv4, epic, private-api-generic), alongside or instead of fixed credential fields. This variant is response-only -- it can't be submitted on create or update.\n",
  },
)

export const IntegrationFullSchema = t.Intersect([
  IntegrationSchema,
  t.Object(
    {
      webhook_url: t.Optional(
        t.Union([t.String(), t.Null()], {
          description: 'Configure your integration webhooks to point to this URL',
        }),
      ),
      credentials: t.Optional(t.Union([IntegrationCredentialsWithConfigSchema, t.Null()])),
    },
    { additionalProperties: false },
  ),
])

export const TagsSchema = t.Record(t.String(), t.String({ maxLength: 255 }), {
  maxProperties: 10,
  description: 'Connection tags (key/value strings). Keys are normalized to lowercase.',
})

export const EndUserSchema = t.Object(
  {
    id: t.String({ description: 'Uniquely identifies the end user.', deprecated: true }),
    email: t.Optional(t.String({ deprecated: true })),
    display_name: t.Optional(t.String({ deprecated: true })),
    tags: t.Optional(
      t.Record(t.String(), t.String({ maxLength: 64 }), {
        description:
          'Tags associated with the end user. Only accepts strings values, up to 64 keys.',
        deprecated: true,
      }),
    ),
  },
  { deprecated: true },
)

export const ConnectSessionInputSchema = t.Object({
  tags: t.Optional(TagsSchema),
  end_user: t.Optional(EndUserSchema),
  organization: t.Optional(
    t.Object(
      {
        id: t.String({
          description: 'Uniquely identifies the organization the end user belongs to',
        }),
        display_name: t.Optional(t.String()),
      },
      { description: 'Deprecated, use tags instead', deprecated: true },
    ),
  ),
  allowed_integrations: t.Optional(
    t.Array(t.String(), {
      description: 'Filters which integrations the end user can interact with',
    }),
  ),
  integrations_config_defaults: t.Optional(
    t.Record(
      t.String(),
      t.Object(
        {
          user_scopes: t.Optional(t.String({ description: 'User scopes (for Slack only)' })),
          authorization_params: t.Optional(
            t.Object(
              {},
              { description: 'Query params passed to the OAuth flow (for OAuth2 only)' },
            ),
          ),
          connection_config: t.Optional(
            t.Object({
              oauth_scopes_override: t.Optional(t.String({ description: 'Override oauth scopes' })),
              oauth_client_id_override: t.Optional(
                t.String({
                  description:
                    'Set to empty string to allow end-users to provide their own OAuth client ID in Connect UI',
                }),
              ),
              oauth_client_secret_override: t.Optional(
                t.String({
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
  overrides: t.Optional(
    t.Record(
      t.String(),
      t.Object(
        {
          docs_connect: t.Optional(
            t.String({
              description: 'Override the url of the docs we point to in the connect flow',
            }),
          ),
        },
        { additionalProperties: false, description: 'The unique name of an integration' },
      ),
    ),
  ),
  webhook_url_override: t.Optional(
    t.String({
      description:
        "Override the environment's webhook URLs for the connection created by this session. When set, that connection's webhooks are sent only to this URL (the environment's primary and secondary URLs are bypassed).",
    }),
  ),
})

export const ConnectSessionReconnectInputSchema = t.Object({
  connection_id: t.String(),
  integration_id: t.String(),
  tags: t.Optional(TagsSchema),
  end_user: t.Optional(t.Unknown()),
  organization: t.Optional(t.Unknown()),
  integrations_config_defaults: t.Optional(t.Unknown()),
  overrides: t.Optional(t.Unknown()),
  webhook_url_override: t.Optional(t.Unknown()),
})

export const ConnectSessionSchema = t.Object({
  token: t.String({ description: 'The connect session token' }),
  connect_link: t.Optional(
    t.String({
      description:
        'The URL to directly connect the user to the integration. This can be used as a magic link.',
    }),
  ),
  expires_at: t.Date({ description: 'When the token expires' }),
  browser_binding_token: t.Optional(
    t.String({
      description:
        'Value for the `nango_connect_session_binding` cookie. Returned only by `POST /connect/sessions` and `POST /connect/sessions/reconnect`, and absent when the instance has no signing key. Set it as an HttpOnly cookie on the Nango host so the session is bound to that browser. Only enforced on self-hosted instances that enable connect session browser binding.',
    }),
  ),
})

export const OAuth1CredentialsSchema = t.Object(
  { oauth_token: t.String(), oauth_token_secret: t.String(), type: t.Literal('OAUTH1') },
  { additionalProperties: false, title: 'OAuth1' },
)

export const OAuth1CredentialsWithRawSchema = t.Intersect(
  [OAuth1CredentialsSchema, t.Object({ raw: t.Object({}) }, { additionalProperties: false })],
  { title: 'OAuth1' },
)

export const OAuth2CredentialsSchema = t.Object(
  {
    access_token: t.String(),
    config_override: t.Optional(
      t.Object(
        { client_id: t.Optional(t.String()), client_secret: t.Optional(t.String()) },
        { additionalProperties: false },
      ),
    ),
    expires_at: t.Optional(t.Date()),
    refresh_token: t.Optional(t.String()),
    type: t.Literal('OAUTH2'),
  },
  { additionalProperties: false, title: 'OAuth2' },
)

export const OAuth2CredentialsWithRawSchema = t.Intersect(
  [OAuth2CredentialsSchema, t.Object({ raw: t.Object({}) }, { additionalProperties: false })],
  { title: 'OAuth2' },
)

export const BasicApiCredentialsSchema = t.Object(
  { password: t.String(), type: t.Literal('BASIC'), username: t.String() },
  { additionalProperties: false, title: 'Basic Auth' },
)

export const ApiKeyCredentialsSchema = t.Object(
  { apiKey: t.String(), type: t.Literal('API_KEY') },
  { additionalProperties: false, title: 'Api Key' },
)

export const AppCredentialsSchema = t.Object(
  {
    access_token: t.String(),
    expires_at: t.Optional(t.Date()),
    raw: t.Object({}),
    type: t.Literal('APP'),
  },
  { additionalProperties: false, title: 'GitHub App' },
)

export const JwtCredentialsSchema = t.Object(
  {
    expires_at: t.Optional(t.Date()),
    issuerId: t.Optional(t.String()),
    privateKey: t.Union([
      t.Object({ id: t.String(), secret: t.String() }, { additionalProperties: false }),
      t.String(),
    ]),
    privateKeyId: t.Optional(t.String()),
    token: t.Optional(t.String()),
    type: t.Literal('JWT'),
  },
  { additionalProperties: false, title: 'JWT' },
)

export const OAuth2ClientCredentialsSchema = t.Object(
  {
    client_id: t.String(),
    client_secret: t.String(),
    expires_at: t.Optional(t.Date()),
    token: t.String(),
    type: t.Literal('OAUTH2_CC'),
  },
  { additionalProperties: false, title: 'OAuth2 Client' },
)

export const OAuth2ClientCredentialsWithRawSchema = t.Intersect(
  [OAuth2ClientCredentialsSchema, t.Object({ raw: t.Object({}) }, { additionalProperties: false })],
  { title: 'OAuth2 Client' },
)

export const AppStoreCredentialsSchema = t.Object(
  {
    access_token: t.String(),
    expires_at: t.Optional(t.Date()),
    private_key: t.String(),
    type: t.Optional(t.Literal('APP_STORE')),
  },
  { additionalProperties: false, title: 'App Store' },
)

export const AppStoreCredentialsWithRawSchema = t.Intersect(
  [AppStoreCredentialsSchema, t.Object({ raw: t.Object({}) }, { additionalProperties: false })],
  { title: 'App Store' },
)

export const UnauthCredentialsSchema = t.Object(
  {},
  { additionalProperties: false, title: 'Unauthenticated' },
)

export const CustomCredentialsSchema = t.Object(
  { raw: t.Object({}), type: t.Literal('CUSTOM') },
  { additionalProperties: false, title: 'Custom' },
)

export const TbaCredentialsSchema = t.Object(
  {
    config_override: t.Object(
      { client_id: t.Optional(t.String()), client_secret: t.Optional(t.String()) },
      { additionalProperties: false },
    ),
    token_id: t.String(),
    token_secret: t.String(),
    type: t.Literal('TBA'),
  },
  { additionalProperties: false, title: 'TBA' },
)

export const BillCredentialsSchema = t.Object(
  {
    dev_key: t.String(),
    expires_at: t.Optional(t.Date()),
    organization_id: t.String(),
    password: t.String(),
    session_id: t.Optional(t.String()),
    type: t.Literal('BILL'),
    user_id: t.Optional(t.String()),
    username: t.String(),
  },
  { additionalProperties: false, title: 'Bill' },
)

export const BillCredentialsWithRawSchema = t.Intersect(
  [BillCredentialsSchema, t.Object({ raw: t.Object({}) }, { additionalProperties: false })],
  { title: 'Bill' },
)

export const TwoStepCredentialsSchema = t.Object(
  {
    expires_at: t.Optional(t.Date()),
    raw: t.Object({}),
    token: t.Optional(t.String()),
    type: t.Literal('TWO_STEP'),
  },
  { additionalProperties: false, title: 'Two Step' },
)

export const SignatureCredentialsSchema = t.Object(
  {
    expires_at: t.Optional(t.Date()),
    password: t.String(),
    token: t.Optional(t.String()),
    type: t.Literal('SIGNATURE'),
    username: t.String(),
  },
  { additionalProperties: false, title: 'Signature' },
)

export const AllAuthCredentialsSchema = t.Union([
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

export const UnauthCredentialsWithTypeSchema = t.Object(
  { type: t.Literal('NONE') },
  { additionalProperties: false, title: 'Unauthenticated' },
)

export const ConnectionEndUserSchema = t.Object(
  {
    id: t.String({ description: 'Uniquely identifies the end user.', deprecated: true }),
    email: t.Optional(t.Union([t.String(), t.Null()], { deprecated: true })),
    display_name: t.Optional(t.Union([t.String(), t.Null()], { deprecated: true })),
    tags: t.Optional(
      t.Object(
        {},
        {
          description:
            'Tags associated with the end user. Only accepts strings values, up to 64 keys.',
          deprecated: true,
        },
      ),
    ),
    organization: t.Optional(
      t.Union(
        [
          t.Object({
            id: t.String({
              description: 'Uniquely identifies the organization the end user belongs to',
            }),
            display_name: t.Optional(t.Union([t.String(), t.Null()])),
          }),
          t.Null(),
        ],
        { deprecated: true },
      ),
    ),
  },
  { deprecated: true },
)

export const ConnectionErrorSchema = t.Object({
  type: t.UnionEnum(['auth', 'sync'], { example: 'auth', default: undefined }),
  log_id: t.String({ example: 'VrnbtykXJFckCm3HP93t' }),
})

export const ConnectionFullSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991 }),
  connection_id: t.String(),
  provider_config_key: t.String(),
  provider: t.String(),
  errors: t.Array(ConnectionErrorSchema),
  end_user: t.Optional(t.Union([ConnectionEndUserSchema, t.Null()], { deprecated: true })),
  metadata: t.Object({}),
  connection_config: t.Object({}),
  tags: TagsSchema,
  created_at: t.String(),
  updated_at: t.String(),
  last_fetched_at: t.String(),
  credentials: AllAuthCredentialsSchema,
})

export const NangoModelFieldSchema = t.Recursive((Self) =>
  t.Object(
    {
      array: t.Optional(t.Boolean()),
      dynamic: t.Optional(t.Boolean()),
      model: t.Optional(t.Boolean()),
      name: t.String(),
      optional: t.Optional(t.Boolean()),
      tsType: t.Optional(t.Boolean()),
      union: t.Optional(t.Boolean()),
      value: t.Union([t.String(), t.Number(), t.Boolean(), t.Array(Self)]),
    },
    { additionalProperties: false },
  ),
)

export const NangoModelSchema = t.Object(
  { fields: t.Array(NangoModelFieldSchema), isAnon: t.Optional(t.Boolean()), name: t.String() },
  { additionalProperties: false },
)

export const IntegrationNangoManagedCredentialsInputSchema = t.Object(
  { type: t.Literal('NANGO_MANAGED') },
  {
    additionalProperties: false,
    description:
      "Uses a Nango-managed developer app instead of your own credentials. Only available when creating an integration for an `OAUTH1`, `OAUTH2`, or `APP` provider that Nango has a managed app for. Can't be combined with `integration_config` or `custom`, and the credentials can't be edited afterwards.\n",
  },
)

export const IntegrationCredentialsInputSchema = t.Union(
  [
    t.Object(
      {
        type: t.UnionEnum(['OAUTH1', 'OAUTH2', 'TBA'], { default: undefined }),
        client_id: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
        client_secret: t.Optional(t.String({ minLength: 1 })),
        scopes: t.Optional(
          t.String({ pattern: '^(?:[0-9a-zA-Z:/_.*-]+(,[0-9a-zA-Z:/_.*-]+)*)?$' }),
        ),
        webhook_secret: t.Optional(t.String({ maxLength: 255 })),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('APP'),
        app_id: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
        app_link: t.Optional(t.String({ minLength: 1 })),
        private_key: t.Optional(
          t.String({
            pattern: '^-----BEGIN RSA PRIVATE KEY----[\\s\\S]*-----END RSA PRIVATE KEY-----$',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('CUSTOM'),
        client_id: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
        client_secret: t.Optional(t.String({ minLength: 1 })),
        app_id: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
        app_link: t.Optional(t.String({ minLength: 1 })),
        private_key: t.Optional(
          t.String({
            pattern: '^-----BEGIN RSA PRIVATE KEY----[\\s\\S]*-----END RSA PRIVATE KEY-----$',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('MCP_OAUTH2_GENERIC'),
        client_name: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
        client_uri: t.Optional(
          t.String({ maxLength: 255, description: 'A URL, or an empty string.' }),
        ),
        client_logo_uri: t.Optional(t.String({ format: 'uri', maxLength: 255 })),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('MCP_OAUTH2'),
        client_id: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
        client_secret: t.Optional(t.String({ minLength: 1 })),
        scopes: t.Optional(
          t.String({ pattern: '^(?:[0-9a-zA-Z:/_.*-]+([, ]+[0-9a-zA-Z:/_.*-]+)*)?$' }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    description:
      'Integration credentials schema accepted in create/update request bodies. Only `type` is required: developer app credentials can be omitted at creation and supplied later, either with an update request or per connection at connection time. Fields left out of an update are kept as-is rather than cleared. MCP_OAUTH2 is the exception — static creation requires both client_id and client_secret, while dynamic and CIMD providers reject those fields because Nango manages them. Optional fields must not be null.\n',
  },
)
