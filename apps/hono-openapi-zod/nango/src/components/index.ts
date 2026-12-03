import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StdErrorSchema = z
  .strictObject({
    error: z
      .strictObject({
        code: z.string(),
        message: z.string().exactOptional(),
        errors: z.array(z.object({})).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'StdError' })

export type StdError = z.infer<typeof StdErrorSchema>

export const RunnableFunctionTypeSchema = z
  .enum(['action', 'sync', 'tool', 'function'])
  .meta({
    description:
      'Function type for code deployments and dry runs. The `action` value is deprecated; use `tool` for new tools.',
  })
  .meta({ ref: 'RunnableFunctionType' })

export type RunnableFunctionType = z.infer<typeof RunnableFunctionTypeSchema>

export const FunctionAvailabilitySchema = z
  .object({
    id: z
      .number()
      .nullable()
      .meta({
        description:
          'Deployed function id. `null` for a Nango catalog tool and for a tool, which is identified by its `uuid`.',
      }),
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether the function is enabled. Always `true` for deprecated action definitions, including a deployed action whose stored configuration is disabled. Syncs, on-event functions, and tools report the stored value.',
      }),
    last_deployed: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'ISO-8601 timestamp. `null` for a Nango catalog tool.' }),
    source: z
      .enum(['catalog', 'standalone', 'repo', 'tools-catalog'])
      .meta({
        description:
          '`tools-catalog` is a Nango catalog tool that has not been deployed. `catalog`, `standalone`, and `repo` are deployed functions.',
      }),
  })
  .meta({
    description:
      'Availability metadata attached to a listed function. Catalog tools have `id: null`, `last_deployed: null`, `enabled: true`, and `source: tools-catalog`. Deployed functions have an id and a `last_deployed` timestamp.',
  })
  .meta({ ref: 'FunctionAvailability' })

export type FunctionAvailability = z.infer<typeof FunctionAvailabilitySchema>

export const NangoSyncFunctionSchema = z
  .object({
    name: z.string(),
    description: z.string().exactOptional(),
    scopes: z.array(z.string()).exactOptional(),
    type: z.literal('sync'),
    input: z.string().exactOptional(),
    returns: z.array(z.string()),
    json_schema: z.object({}).nullable(),
    runs: z.string().nullable().meta({ description: 'Schedule expression, e.g. `every day`.' }),
    auto_start: z.boolean(),
    track_deletes: z.boolean(),
  })
  .meta({ ref: 'NangoSyncFunction' })

export type NangoSyncFunction = z.infer<typeof NangoSyncFunctionSchema>

export const NangoActionFunctionSchema = z
  .object({
    name: z.string(),
    description: z.string().exactOptional(),
    scopes: z.array(z.string()).exactOptional(),
    type: z.literal('action'),
    input: z.string().exactOptional(),
    returns: z.array(z.string()),
    json_schema: z.object({}).nullable(),
  })
  .meta({
    description:
      'Deprecated action definition format, also used by some catalog tools. Use createTool for new custom implementations.',
    deprecated: true,
  })
  .meta({ ref: 'NangoActionFunction' })

export type NangoActionFunction = z.infer<typeof NangoActionFunctionSchema>

export const NangoOnEventFunctionSchema = z
  .object({
    name: z.string(),
    description: z.string().exactOptional(),
    scopes: z.array(z.string()).exactOptional(),
    type: z.literal('on-event'),
    event: z.enum(['post-connection-creation', 'pre-connection-deletion', 'validate-connection']),
  })
  .meta({ ref: 'NangoOnEventFunction' })

export type NangoOnEventFunction = z.infer<typeof NangoOnEventFunctionSchema>

export const RequiredScopesSchema = z
  .xor([
    z
      .strictObject({ all: z.array(z.string()).min(1) })
      .meta({ description: 'Every listed scope is required.' }),
    z
      .strictObject({ any: z.array(z.string()).min(1) })
      .meta({ description: 'At least one listed scope is required.' }),
    z.strictObject({ none: z.literal(true) }).meta({ description: 'No scopes are required.' }),
  ])
  .meta({ ref: 'RequiredScopes' })

export type RequiredScopes = z.infer<typeof RequiredScopesSchema>

export const FunctionMetaSchema = z
  .object({
    instructions: z
      .string()
      .meta({ description: 'Guidance on when and how to call the tool. Tools only.' })
      .exactOptional(),
    required_scopes: RequiredScopesSchema.meta({
      description:
        "The provider scopes the function needs. Indicative; Nango doesn't enforce them. Absent when unknown.",
    }).exactOptional(),
    tags: z
      .record(z.string(), z.xor([z.string(), z.array(z.string())]))
      .meta({
        description:
          'Other tool tags, such as `read_only_hint`, `destructive_hint` and `idempotent_hint`. Empty for actions and syncs.',
      }),
  })
  .meta({ ref: 'FunctionMeta' })

export type FunctionMeta = z.infer<typeof FunctionMetaSchema>

export const NangoToolFunctionSchema = z
  .object({
    name: z.string(),
    type: z.literal('tool'),
    uuid: z.uuid(),
    integration_id: z.string(),
    provider: z.string(),
    description: z.string(),
    input_json_schema: z
      .object({})
      .nullable()
      .meta({
        description:
          'Input JSON Schema with its referenced definitions, or null when absent or unresolved.',
      }),
    output_json_schema: z
      .object({})
      .nullable()
      .meta({
        description:
          'Output JSON Schema with its referenced definitions, or null when absent or unresolved.',
      }),
    meta: FunctionMetaSchema,
  })
  .meta({ description: 'An HTTP-triggered function with resolved input and output schemas.' })
  .meta({ ref: 'NangoToolFunction' })

export type NangoToolFunction = z.infer<typeof NangoToolFunctionSchema>

export const ProviderTemplateToolFunctionSchema = z
  .object({
    name: z.string(),
    type: z.literal('tool'),
    description: z.string(),
    scopes: z.array(z.string()).exactOptional(),
    input_json_schema: z
      .object({})
      .nullable()
      .meta({
        description:
          'Input JSON Schema with its referenced definitions, or null when absent or unresolved.',
      }),
    output_json_schema: z
      .object({})
      .nullable()
      .meta({
        description:
          'Output JSON Schema with its referenced definitions, or null when absent or unresolved.',
      }),
  })
  .meta({ description: 'A catalog tool definition.' })
  .meta({ ref: 'ProviderTemplateToolFunction' })

export type ProviderTemplateToolFunction = z.infer<typeof ProviderTemplateToolFunctionSchema>

export const CatalogProviderSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The provider slug. Pass it as `provider` when you create an integration.',
      }),
    display_name: z.string(),
    categories: z.array(z.string()),
    auth_mode: z
      .string()
      .meta({
        description: 'How end users authenticate with this API, for example `OAUTH2` or `API_KEY`',
      }),
    logo_url: z.string(),
    docs: z.string().meta({ description: "The provider's page in the Nango docs" }),
    docs_connect: z
      .string()
      .nullable()
      .meta({ description: 'The guide for end users connecting their account' }),
    setup_guide_url: z
      .string()
      .nullable()
      .meta({ description: 'The guide for registering your own OAuth app with this API' }),
    default_scopes: z.array(z.string()),
    setup: z
      .xor([
        z
          .object({
            type: z.literal('nango-managed-app'),
            scopes: z
              .array(z.string())
              .meta({
                description:
                  "The scopes Nango's managed app requests. Compare them with a function's `meta.required_scopes`.",
              }),
          })
          .meta({
            description:
              'You can create the integration right away with Nango\'s managed OAuth app, by passing `credentials: { "type": "NANGO_MANAGED" }` to `POST /integrations`. Registering your own OAuth app is optional.\n',
          }),
        z
          .object({ type: z.literal('none') })
          .meta({
            description:
              'Nothing to set up. End users authorize or enter their own credentials in Connect.',
          }),
        z
          .object({ type: z.literal('required') })
          .meta({
            description:
              'Register your own OAuth app or fill in required integration settings first. See `setup_guide_url` and `docs`.',
          }),
      ])
      .meta({
        description:
          'What you need to do before you create the integration. `type` says which case applies.',
      }),
    function_counts: z.object({
      tool: z.int().meta({ description: 'Prebuilt tools' }),
      sync: z.int().meta({ description: 'Prebuilt sync functions' }),
    }),
  })
  .meta({ ref: 'CatalogProvider' })

export type CatalogProvider = z.infer<typeof CatalogProviderSchema>

export const CatalogFunctionSchema = z
  .object({
    name: z.string(),
    type: z
      .enum(['sync', 'tool'])
      .meta({
        description:
          'The function type. Tools are available on an integration as soon as you create it. Syncs run only after you deploy them with `POST /functions/deployments` (`type: template`).\n',
      }),
    description: z.string().nullable(),
    meta: FunctionMetaSchema,
  })
  .meta({ ref: 'CatalogFunction' })

export type CatalogFunction = z.infer<typeof CatalogFunctionSchema>

export const CatalogFunctionDetailSchema = z
  .xor([
    z.intersection(
      CatalogFunctionSchema,
      z.object({
        type: z.literal('tool'),
        input_json_schema: z
          .object({})
          .nullable()
          .meta({
            description: 'Input JSON Schema with its referenced definitions, or null when absent.',
          }),
        output_json_schema: z
          .object({})
          .nullable()
          .meta({
            description: 'Output JSON Schema with its referenced definitions, or null when absent.',
          }),
      }),
    ),
    z.intersection(
      CatalogFunctionSchema,
      z.object({
        type: z.literal('sync'),
        input: z.string().nullable().meta({ description: 'The metadata model name' }),
        returns: z.array(z.string()).meta({ description: 'The record model names' }),
        json_schema: z.object({}).nullable().meta({ description: 'JSON Schema for the models' }),
        runs: z.string().nullable().meta({ description: 'Schedule expression, e.g. `every day`.' }),
        auto_start: z.boolean(),
      }),
    ),
  ])
  .meta({ description: 'A catalog function with its schemas. The extra fields depend on `type`.' })
  .meta({ ref: 'CatalogFunctionDetail' })

export type CatalogFunctionDetail = z.infer<typeof CatalogFunctionDetailSchema>

export const ProviderTemplateFunctionSchema = z
  .xor([NangoSyncFunctionSchema, NangoActionFunctionSchema, ProviderTemplateToolFunctionSchema])
  .meta({ description: 'A sync template or catalog tool definition (no deployment metadata).' })
  .meta({ ref: 'ProviderTemplateFunction' })

export type ProviderTemplateFunction = z.infer<typeof ProviderTemplateFunctionSchema>

export const ListedNangoFunctionSchema = z
  .xor([
    z.intersection(NangoSyncFunctionSchema, FunctionAvailabilitySchema),
    z.intersection(NangoActionFunctionSchema, FunctionAvailabilitySchema),
    z.intersection(NangoOnEventFunctionSchema, FunctionAvailabilitySchema),
    z.intersection(NangoToolFunctionSchema, FunctionAvailabilitySchema),
  ])
  .meta({
    description:
      'A listed function (sync, deprecated action, on-event, or tool) merged with its availability metadata.',
  })
  .meta({ ref: 'ListedNangoFunction' })

export type ListedNangoFunction = z.infer<typeof ListedNangoFunctionSchema>

export const FunctionCompileRequestSchema = z
  .strictObject({
    code: z.string().min(1).meta({ description: 'The TypeScript source code for the function.' }),
  })
  .meta({ ref: 'FunctionCompileRequest' })

export type FunctionCompileRequest = z.infer<typeof FunctionCompileRequestSchema>

export const FunctionCompileResponseSchema = z
  .strictObject({
    bundle_size_bytes: z.int().min(0),
    bundled_js: z.string().meta({ description: 'The bundled JavaScript output.' }),
    compiled_at: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'FunctionCompileResponse' })

export type FunctionCompileResponse = z.infer<typeof FunctionCompileResponseSchema>

export const FunctionDryrunRequestSchema = z
  .strictObject({
    integration_id: z
      .string()
      .meta({ description: 'The integration ID (unique_key) that you created in Nango.' }),
    function_type: RunnableFunctionTypeSchema,
    code: z.string().min(1).meta({ description: 'The TypeScript source code for the function.' }),
    connection_id: z.string().meta({ description: 'The connection ID to use for the dry run.' }),
    input: z
      .any()
      .meta({ description: 'Optional JSON input payload passed to the function.' })
      .exactOptional(),
    metadata: z
      .any()
      .meta({ description: 'Optional metadata available to the function during the dry run.' })
      .exactOptional(),
    checkpoint: z
      .any()
      .meta({
        description: 'Optional checkpoint payload available to sync functions during the dry run.',
      })
      .exactOptional(),
    last_sync_date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Optional last sync date available to sync functions during the dry run.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FunctionDryrunRequest' })

export type FunctionDryrunRequest = z.infer<typeof FunctionDryrunRequestSchema>

export const FunctionDryrunStatusSchema = z
  .enum(['waiting', 'running', 'success', 'failed'])
  .meta({ ref: 'FunctionDryrunStatus' })

export type FunctionDryrunStatus = z.infer<typeof FunctionDryrunStatusSchema>

export const FunctionDryrunCreateResponseSchema = z
  .strictObject({
    id: z.uuid(),
    status: z.enum(['waiting', 'running']),
    created_at: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'FunctionDryrunCreateResponse' })

export type FunctionDryrunCreateResponse = z.infer<typeof FunctionDryrunCreateResponseSchema>

export const FunctionDryrunResponseSchema = z
  .strictObject({
    id: z.uuid(),
    status: FunctionDryrunStatusSchema,
    integration_id: z.string(),
    function_type: RunnableFunctionTypeSchema,
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    completed_at: z.iso.datetime({ offset: true }).exactOptional(),
    duration_ms: z.int().min(0).exactOptional(),
    output: z.string().meta({ description: 'Dry run command output.' }).exactOptional(),
    result: z
      .any()
      .meta({ description: 'The function result, when the dry run emits one.' })
      .exactOptional(),
    error: z
      .strictObject({
        code: z.string(),
        message: z.string(),
        payload: z.any().meta({ description: 'Optional error payload.' }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'FunctionDryrunResponse' })

export type FunctionDryrunResponse = z.infer<typeof FunctionDryrunResponseSchema>

export const FunctionDeploymentCodeRequestSchema = z
  .strictObject({
    type: z.literal('function').meta({ description: 'Deploy submitted function source code.' }),
    integration_id: z
      .string()
      .meta({ description: 'The integration ID (unique_key) that you created in Nango.' }),
    function_name: z.string().meta({ description: 'The function name.' }),
    function_type: RunnableFunctionTypeSchema,
    code: z.string().min(1).meta({ description: 'The TypeScript source code for the function.' }),
    version: z
      .string()
      .meta({
        description: 'Optional version tag for this deployment. Ignored for tools and functions.',
      })
      .exactOptional(),
    allow_destructive: z
      .boolean()
      .meta({
        description: 'Allow overwriting an existing standalone function with the same name.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FunctionDeploymentCodeRequest' })

export type FunctionDeploymentCodeRequest = z.infer<typeof FunctionDeploymentCodeRequestSchema>

export const FunctionDeploymentTemplateRequestSchema = z
  .strictObject({
    type: z
      .literal('template')
      .meta({ description: 'Deploy a template from the provider catalog onto the integration.' }),
    integration_id: z
      .string()
      .meta({ description: 'The integration ID (unique_key) that you created in Nango.' }),
    template: z
      .string()
      .meta({
        description:
          'The template name to deploy, as listed by `GET /providers/{provider}/templates`.',
      }),
    function_type: z.enum(['action', 'sync']).exactOptional(),
  })
  .meta({ ref: 'FunctionDeploymentTemplateRequest' })

export type FunctionDeploymentTemplateRequest = z.infer<
  typeof FunctionDeploymentTemplateRequestSchema
>

export const FunctionDeploymentRequestSchema = z
  .xor([
    z.intersection(FunctionDeploymentCodeRequestSchema, z.object({ type: z.literal('function') })),
    z.intersection(
      FunctionDeploymentTemplateRequestSchema,
      z.object({ type: z.literal('template') }),
    ),
  ])
  .meta({ ref: 'FunctionDeploymentRequest' })

export type FunctionDeploymentRequest = z.infer<typeof FunctionDeploymentRequestSchema>

export const FunctionDeploymentResponseSchema = z
  .strictObject({
    id: z.string(),
    status: z
      .enum(['waiting', 'running', 'success', 'failed'])
      .meta({
        description:
          'The status of the function deployment. Poll `GET /functions/deployments/{id}` to get the final status.',
      }),
    created_at: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'FunctionDeploymentResponse' })

export type FunctionDeploymentResponse = z.infer<typeof FunctionDeploymentResponseSchema>

export const FunctionDeploymentResultResponseSchema = z
  .strictObject({
    id: z.uuid(),
    status: z
      .enum(['waiting', 'running', 'success', 'failed'])
      .meta({ description: 'The status of the function deployment.' }),
    integration_id: z
      .string()
      .meta({ description: 'The integration ID (unique_key) that you created in Nango.' }),
    function_name: z.string().meta({ description: 'The function name.' }),
    function_type: RunnableFunctionTypeSchema,
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    completed_at: z.iso.datetime({ offset: true }).exactOptional(),
    duration_ms: z.int().min(0).exactOptional(),
    deployed: z
      .boolean()
      .meta({ description: 'Whether the deployment updated any functions.' })
      .exactOptional(),
    deployed_functions: z
      .array(
        z.strictObject({
          name: z.string(),
          version: z
            .string()
            .meta({ description: 'Only set for actions and syncs.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Functions updated by the deployment.' })
      .exactOptional(),
    output: z.string().meta({ description: 'Deployment command output.' }).exactOptional(),
    error: z
      .strictObject({
        code: z.string(),
        message: z.string(),
        payload: z.any().meta({ description: 'Optional error payload.' }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'FunctionDeploymentResultResponse' })

export type FunctionDeploymentResultResponse = z.infer<
  typeof FunctionDeploymentResultResponseSchema
>

export const TokenUrlObjectSchema = z
  .strictObject({
    OAUTH1: z.string().exactOptional(),
    OAUTH2: z.string().exactOptional(),
    OAUTH2CC: z.string().exactOptional(),
    BASIC: z.string().exactOptional(),
    API_KEY: z.string().exactOptional(),
    APP_STORE: z.string().exactOptional(),
    CUSTOM: z.string().exactOptional(),
    APP: z.string().exactOptional(),
    NONE: z.string().exactOptional(),
  })
  .meta({ ref: 'TokenUrlObject' })

export type TokenUrlObject = z.infer<typeof TokenUrlObjectSchema>

export const SimplifiedJSONSchemaSchema = z
  .strictObject({
    type: z.literal('string'),
    title: z.string(),
    description: z.string(),
    example: z.string().exactOptional(),
    pattern: z.string().exactOptional(),
    format: z.enum(['hostname', 'uri', 'uuid', 'email']).exactOptional(),
    optional: z.boolean().exactOptional(),
    order: z.number().exactOptional(),
    default_value: z.string().exactOptional(),
    hidden: z.boolean().exactOptional(),
    prefix: z.string().exactOptional(),
    suffix: z.string().exactOptional(),
    doc_section: z.string().exactOptional(),
    secret: z
      .boolean()
      .meta({ description: 'The value is sensitive and is masked once saved.' })
      .exactOptional(),
    automated: z
      .boolean()
      .meta({ description: 'The value is set by Nango, not entered by the user.' })
      .exactOptional(),
    enum: z.array(z.string()).exactOptional(),
    warnings: z
      .record(z.string(), z.string())
      .meta({
        description: 'Warning shown when the field is set to a given value, keyed by that value.',
      })
      .exactOptional(),
    visible_when: z
      .object({ field: z.string(), equals: z.string() })
      .meta({
        description: 'Only show and validate this field when another field holds the given value.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SimplifiedJSONSchema' })

export type SimplifiedJSONSchema = z.infer<typeof SimplifiedJSONSchemaSchema>

export const BaseProviderSchema = z
  .strictObject({
    name: z.string(),
    display_name: z.string(),
    auth_mode: z.enum([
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
    proxy: z
      .strictObject({
        base_url: z.string(),
        headers: z.object({}).exactOptional(),
        query: z.strictObject({ api_key: z.string() }).exactOptional(),
        retry: z
          .object({ at: z.string().exactOptional(), after: z.string().exactOptional() })
          .exactOptional(),
        decompress: z.boolean().exactOptional(),
        paginate: z.any().exactOptional(),
        verification: z
          .strictObject({
            method: z.string(),
            endpoint: z.string(),
            base_url_override: z.string().exactOptional(),
            headers: z.object({}).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    authorization_url: z.string().exactOptional(),
    authorization_url_encode: z.boolean().exactOptional(),
    access_token_url: z.string().exactOptional(),
    token_url_encode: z.boolean().exactOptional(),
    authorization_params: z.object({}).exactOptional(),
    scope_separator: z.string().exactOptional(),
    default_scopes: z.array(z.string()).exactOptional(),
    token_url: z.union([z.string(), TokenUrlObjectSchema]).exactOptional(),
    token_params: z.object({}).exactOptional(),
    authorization_url_replacements: z.object({}).exactOptional(),
    authorization_url_fragment: z.string().exactOptional(),
    redirect_uri_metadata: z.array(z.string()).exactOptional(),
    token_response_metadata: z.array(z.string()).exactOptional(),
    docs: z.string(),
    token_expiration_buffer: z.number().exactOptional(),
    webhook_routing_script: z.string().exactOptional(),
    webhook_user_defined_secret: z.boolean().exactOptional(),
    post_connection_script: z.string().exactOptional(),
    pre_connection_deletion_script: z.string().exactOptional(),
    categories: z.array(z.string()).exactOptional(),
    connection_configuration: z.array(z.string()).exactOptional(),
    connection_config: SimplifiedJSONSchemaSchema.exactOptional(),
    credentials: z.object({ apiKey: SimplifiedJSONSchemaSchema.exactOptional() }).exactOptional(),
    integration_config: z
      .record(z.string(), SimplifiedJSONSchemaSchema)
      .meta({
        description:
          'Fields set on the integration (in `integration_config` on create or update) rather than on each connection, keyed by field name.\n',
      })
      .exactOptional(),
    client_registration: z
      .enum(['dynamic', 'static', 'cimd'])
      .meta({
        description:
          'MCP_OAUTH2 providers only. How the OAuth client is registered: `static` requires `client_id` and `client_secret` in the integration credentials; `dynamic` and `cimd` are registered by Nango.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'BaseProvider' })

export type BaseProvider = z.infer<typeof BaseProviderSchema>

export const ProviderOAuth2Schema = z
  .strictObject({
    auth_mode: z.enum(['OAUTH2', 'CUSTOM']),
    token_params: z
      .strictObject({
        grant_type: z.enum(['authorization_code', 'client_credentials']).exactOptional(),
      })
      .exactOptional(),
    disable_pkce: z.boolean().exactOptional(),
    refresh_params: z.strictObject({ grant_type: z.literal('refresh_token') }).exactOptional(),
    authorization_method: z.enum(['body', 'header']).exactOptional(),
    body_format: z.enum(['form', 'json']).exactOptional(),
    refresh_url: z.string().exactOptional(),
    expires_in_unit: z.literal('milliseconds').exactOptional(),
    token_request_auth_method: z
      .enum(['basic', 'custom', 'private_key_jwt', 'none'])
      .exactOptional(),
  })
  .meta({ ref: 'ProviderOAuth2' })

export type ProviderOAuth2 = z.infer<typeof ProviderOAuth2Schema>

export const ProviderOAuth1Schema = z
  .strictObject({
    auth_mode: z.literal('OAUTH1'),
    request_url: z.string(),
    request_params: z.object({}).exactOptional(),
    request_http_method: z.enum(['GET', 'PUT', 'POST']).exactOptional(),
    token_http_method: z.enum(['GET', 'PUT', 'POST']).exactOptional(),
    signature_method: z.enum(['HMAC-SHA1', 'RSA-SHA1', 'PLAINTEXT']),
  })
  .meta({ ref: 'ProviderOAuth1' })

export type ProviderOAuth1 = z.infer<typeof ProviderOAuth1Schema>

export const ProviderSchema = z
  .union([BaseProviderSchema, ProviderOAuth1Schema, ProviderOAuth2Schema])
  .meta({ ref: 'Provider' })

export type Provider = z.infer<typeof ProviderSchema>

export const IntegrationSchema = z
  .strictObject({
    unique_key: z.string().meta({ description: 'The integration ID that you created in Nango.' }),
    display_name: z.string().meta({ description: 'The provider display name.' }),
    provider: z.string().meta({ description: 'The Nango API Configuration.' }),
    logo: z
      .string()
      .meta({ description: 'Absolute path to the logo of this integration (svg)' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ description: 'When it was created' }),
    updated_at: z.iso.datetime({ offset: true }).meta({ description: 'Last time it was updated' }),
    forward_webhooks: z
      .boolean()
      .meta({
        description:
          "Whether webhooks received from this integration's provider are forwarded to your backend.",
      })
      .exactOptional(),
    missing_fields: z
      .array(z.string())
      .meta({
        description:
          'Credential fields the integration is missing, e.g. `oauth_client_id`. Empty when the integration is fully configured, when it uses Nango-provided credentials, or when the auth mode collects everything at connection time. Field names only, never values.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Integration' })

export type Integration = z.infer<typeof IntegrationSchema>

export const IntegrationCredentialsSchema = z
  .xor([
    z.object({
      type: z.enum(['OAUTH1', 'OAUTH2', 'TBA']),
      client_id: z.string().min(1).max(255),
      client_secret: z.string().min(1),
      scopes: z
        .union([z.string().regex(/^[0-9a-zA-Z:\/_.-]+(,[0-9a-zA-Z:\/_.-]+)*$/), z.null()])
        .exactOptional(),
      webhook_secret: z.union([z.string().max(255), z.null()]).exactOptional(),
    }),
    z.object({
      type: z.literal('APP'),
      app_id: z.string().min(1).max(255),
      app_link: z.string().min(1),
      private_key: z
        .string()
        .regex(/^-----BEGIN RSA PRIVATE KEY----.*-----END RSA PRIVATE KEY-----$/),
    }),
    z.object({
      type: z.literal('CUSTOM'),
      client_id: z.string().min(1).max(255),
      client_secret: z.string().min(1),
      app_id: z.string().min(1).max(255),
      app_link: z.string().min(1),
      private_key: z
        .string()
        .regex(/^-----BEGIN RSA PRIVATE KEY----.*-----END RSA PRIVATE KEY-----$/),
    }),
    z.object({
      type: z.literal('MCP_OAUTH2_GENERIC'),
      client_name: z.union([z.string().min(1).max(255), z.null()]).exactOptional(),
      client_uri: z.union([z.string().max(255), z.null()]).exactOptional(),
      client_logo_uri: z.union([z.string().max(255), z.null()]).exactOptional(),
    }),
    z.object({
      type: z.literal('MCP_OAUTH2'),
      client_id: z.union([z.string().min(1).max(255), z.null()]).exactOptional(),
      client_secret: z.union([z.string().min(1), z.null()]).exactOptional(),
      scopes: z
        .union([
          z.string().regex(/^(?:[0-9a-zA-Z:\/_.*-]+([, ]+[0-9a-zA-Z:\/_.*-]+)*)?$/),
          z.null(),
        ])
        .exactOptional(),
    }),
  ])
  .meta({
    description:
      'Integration credentials schema for different authentication types, as returned in API responses (fields may be null).',
  })
  .meta({ ref: 'IntegrationCredentials' })

export type IntegrationCredentials = z.infer<typeof IntegrationCredentialsSchema>

export const IntegrationCredentialsWithConfigSchema = z
  .xor([
    IntegrationCredentialsSchema,
    z.object({
      type: z.literal('INTEGRATION_CONFIG'),
      auth_mode: z
        .string()
        .meta({
          description: "The provider's actual auth mode (e.g. AWS_SIGV4, TWO_STEP, API_KEY).",
        }),
      integration_config: z
        .record(z.string(), z.string())
        .meta({
          description:
            "The provider's `integration_config` values, keyed by the fields it declares.",
        }),
    }),
  ])
  .meta({
    description:
      "Same as IntegrationCredentials, plus the shape returned for providers that declare an `integration_config` schema (e.g. aws-sigv4, epic, private-api-generic), alongside or instead of fixed credential fields. This variant is response-only -- it can't be submitted on create or update.\n",
  })
  .meta({ ref: 'IntegrationCredentialsWithConfig' })

export type IntegrationCredentialsWithConfig = z.infer<
  typeof IntegrationCredentialsWithConfigSchema
>

export const IntegrationFullSchema = z
  .intersection(
    IntegrationSchema,
    z.strictObject({
      webhook_url: z
        .union([z.string(), z.null()])
        .meta({ description: 'Configure your integration webhooks to point to this URL' })
        .exactOptional(),
      credentials: z.union([IntegrationCredentialsWithConfigSchema, z.null()]).exactOptional(),
    }),
  )
  .meta({ ref: 'IntegrationFull' })

export type IntegrationFull = z.infer<typeof IntegrationFullSchema>

export const TagsSchema = z
  .record(z.string(), z.string().max(255))
  .meta({ description: 'Connection tags (key/value strings). Keys are normalized to lowercase.' })
  .meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const EndUserSchema = z
  .object({
    id: z.string().meta({ description: 'Uniquely identifies the end user.', deprecated: true }),
    email: z.string().meta({ deprecated: true }).exactOptional(),
    display_name: z.string().meta({ deprecated: true }).exactOptional(),
    tags: z
      .record(z.string(), z.string().max(64))
      .meta({
        description:
          'Tags associated with the end user. Only accepts strings values, up to 64 keys.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ deprecated: true })
  .meta({ ref: 'EndUser' })

export type EndUser = z.infer<typeof EndUserSchema>

export const ConnectSessionInputSchema = z
  .object({
    tags: TagsSchema.exactOptional(),
    end_user: EndUserSchema.meta({
      description: 'Deprecated, use tags instead',
      deprecated: true,
    }).exactOptional(),
    organization: z
      .object({
        id: z
          .string()
          .meta({ description: 'Uniquely identifies the organization the end user belongs to' }),
        display_name: z.string().exactOptional(),
      })
      .meta({ description: 'Deprecated, use tags instead', deprecated: true })
      .exactOptional(),
    allowed_integrations: z
      .array(z.string())
      .meta({ description: 'Filters which integrations the end user can interact with' })
      .exactOptional(),
    integrations_config_defaults: z
      .record(
        z.string(),
        z
          .strictObject({
            user_scopes: z
              .string()
              .meta({ description: 'User scopes (for Slack only)' })
              .exactOptional(),
            authorization_params: z
              .any()
              .meta({ description: 'Query params passed to the OAuth flow (for OAuth2 only)' })
              .exactOptional(),
            connection_config: z
              .looseObject({
                oauth_scopes_override: z
                  .string()
                  .meta({ description: 'Override oauth scopes' })
                  .exactOptional(),
                oauth_client_id_override: z
                  .string()
                  .meta({
                    description:
                      'Set to empty string to allow end-users to provide their own OAuth client ID in Connect UI',
                  })
                  .exactOptional(),
                oauth_client_secret_override: z
                  .string()
                  .meta({
                    description:
                      'Set to empty string to allow end-users to provide their own OAuth client secret in Connect UI',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .meta({ description: 'the unique name of an integration' }),
      )
      .exactOptional(),
    overrides: z
      .record(
        z.string(),
        z
          .strictObject({
            docs_connect: z
              .string()
              .meta({ description: 'Override the url of the docs we point to in the connect flow' })
              .exactOptional(),
          })
          .meta({ description: 'The unique name of an integration' }),
      )
      .exactOptional(),
    webhook_url_override: z
      .string()
      .meta({
        description:
          "Override the environment's webhook URLs for the connection created by this session. When set, that connection's webhooks are sent only to this URL (the environment's primary and secondary URLs are bypassed).",
      })
      .exactOptional(),
  })
  .meta({ ref: 'ConnectSessionInput' })

export type ConnectSessionInput = z.infer<typeof ConnectSessionInputSchema>

export const ConnectSessionReconnectInputSchema = z
  .object({
    connection_id: z.string(),
    integration_id: z.string(),
    tags: TagsSchema.exactOptional(),
    end_user: z.unknown().exactOptional(),
    organization: z.unknown().exactOptional(),
    integrations_config_defaults: z.unknown().exactOptional(),
    overrides: z.unknown().exactOptional(),
    webhook_url_override: z.unknown().exactOptional(),
  })
  .meta({ ref: 'ConnectSessionReconnectInput' })

export type ConnectSessionReconnectInput = z.infer<typeof ConnectSessionReconnectInputSchema>

export const ConnectSessionSchema = z
  .object({
    token: z.string().meta({ description: 'The connect session token' }),
    connect_link: z
      .string()
      .meta({
        description:
          'The URL to directly connect the user to the integration. This can be used as a magic link.',
      })
      .exactOptional(),
    expires_at: z.iso.datetime({ offset: true }).meta({ description: 'When the token expires' }),
    browser_binding_token: z
      .string()
      .meta({
        description:
          'Value for the `nango_connect_session_binding` cookie. Returned only by `POST /connect/sessions` and `POST /connect/sessions/reconnect`, and absent when the instance has no signing key. Set it as an HttpOnly cookie on the Nango host so the session is bound to that browser. Only enforced on self-hosted instances that enable connect session browser binding.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ConnectSession' })

export type ConnectSession = z.infer<typeof ConnectSessionSchema>

export const OAuth1CredentialsSchema = z
  .strictObject({
    oauth_token: z.string(),
    oauth_token_secret: z.string(),
    type: z.literal('OAUTH1'),
  })
  .meta({ ref: 'OAuth1Credentials' })

export type OAuth1Credentials = z.infer<typeof OAuth1CredentialsSchema>

export const OAuth1CredentialsWithRawSchema = z
  .intersection(OAuth1CredentialsSchema, z.strictObject({ raw: z.object({}) }))
  .meta({ ref: 'OAuth1CredentialsWithRaw' })

export type OAuth1CredentialsWithRaw = z.infer<typeof OAuth1CredentialsWithRawSchema>

export const OAuth2CredentialsSchema = z
  .strictObject({
    access_token: z.string(),
    config_override: z
      .strictObject({
        client_id: z.string().exactOptional(),
        client_secret: z.string().exactOptional(),
      })
      .exactOptional(),
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
    refresh_token: z.string().exactOptional(),
    type: z.literal('OAUTH2'),
  })
  .meta({ ref: 'OAuth2Credentials' })

export type OAuth2Credentials = z.infer<typeof OAuth2CredentialsSchema>

export const OAuth2CredentialsWithRawSchema = z
  .intersection(OAuth2CredentialsSchema, z.strictObject({ raw: z.object({}) }))
  .meta({ ref: 'OAuth2CredentialsWithRaw' })

export type OAuth2CredentialsWithRaw = z.infer<typeof OAuth2CredentialsWithRawSchema>

export const BasicApiCredentialsSchema = z
  .strictObject({ password: z.string(), type: z.literal('BASIC'), username: z.string() })
  .meta({ ref: 'BasicApiCredentials' })

export type BasicApiCredentials = z.infer<typeof BasicApiCredentialsSchema>

export const ApiKeyCredentialsSchema = z
  .strictObject({ apiKey: z.string(), type: z.literal('API_KEY') })
  .meta({ ref: 'ApiKeyCredentials' })

export type ApiKeyCredentials = z.infer<typeof ApiKeyCredentialsSchema>

export const AppCredentialsSchema = z
  .strictObject({
    access_token: z.string(),
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
    raw: z.object({}),
    type: z.literal('APP'),
  })
  .meta({ ref: 'AppCredentials' })

export type AppCredentials = z.infer<typeof AppCredentialsSchema>

export const JwtCredentialsSchema = z
  .strictObject({
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
    issuerId: z.string().exactOptional(),
    privateKey: z.union([z.strictObject({ id: z.string(), secret: z.string() }), z.string()]),
    privateKeyId: z.string().exactOptional(),
    token: z.string().exactOptional(),
    type: z.literal('JWT'),
  })
  .meta({ ref: 'JwtCredentials' })

export type JwtCredentials = z.infer<typeof JwtCredentialsSchema>

export const OAuth2ClientCredentialsSchema = z
  .strictObject({
    client_id: z.string(),
    client_secret: z.string(),
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
    token: z.string(),
    type: z.literal('OAUTH2_CC'),
  })
  .meta({ ref: 'OAuth2ClientCredentials' })

export type OAuth2ClientCredentials = z.infer<typeof OAuth2ClientCredentialsSchema>

export const OAuth2ClientCredentialsWithRawSchema = z
  .intersection(OAuth2ClientCredentialsSchema, z.strictObject({ raw: z.object({}) }))
  .meta({ ref: 'OAuth2ClientCredentialsWithRaw' })

export type OAuth2ClientCredentialsWithRaw = z.infer<typeof OAuth2ClientCredentialsWithRawSchema>

export const AppStoreCredentialsSchema = z
  .strictObject({
    access_token: z.string(),
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
    private_key: z.string(),
    type: z.literal('APP_STORE').exactOptional(),
  })
  .meta({ ref: 'AppStoreCredentials' })

export type AppStoreCredentials = z.infer<typeof AppStoreCredentialsSchema>

export const AppStoreCredentialsWithRawSchema = z
  .intersection(AppStoreCredentialsSchema, z.strictObject({ raw: z.object({}) }))
  .meta({ ref: 'AppStoreCredentialsWithRaw' })

export type AppStoreCredentialsWithRaw = z.infer<typeof AppStoreCredentialsWithRawSchema>

export const UnauthCredentialsSchema = z.strictObject({}).meta({ ref: 'UnauthCredentials' })

export type UnauthCredentials = z.infer<typeof UnauthCredentialsSchema>

export const CustomCredentialsSchema = z
  .strictObject({ raw: z.object({}), type: z.literal('CUSTOM') })
  .meta({ ref: 'CustomCredentials' })

export type CustomCredentials = z.infer<typeof CustomCredentialsSchema>

export const TbaCredentialsSchema = z
  .strictObject({
    config_override: z.strictObject({
      client_id: z.string().exactOptional(),
      client_secret: z.string().exactOptional(),
    }),
    token_id: z.string(),
    token_secret: z.string(),
    type: z.literal('TBA'),
  })
  .meta({ ref: 'TbaCredentials' })

export type TbaCredentials = z.infer<typeof TbaCredentialsSchema>

export const BillCredentialsSchema = z
  .strictObject({
    dev_key: z.string(),
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
    organization_id: z.string(),
    password: z.string(),
    session_id: z.string().exactOptional(),
    type: z.literal('BILL'),
    user_id: z.string().exactOptional(),
    username: z.string(),
  })
  .refine((val) => ['raw'].every((key) => key in val))
  .meta({ ref: 'BillCredentials' })

export type BillCredentials = z.infer<typeof BillCredentialsSchema>

export const BillCredentialsWithRawSchema = z
  .intersection(BillCredentialsSchema, z.strictObject({ raw: z.object({}) }))
  .meta({ ref: 'BillCredentialsWithRaw' })

export type BillCredentialsWithRaw = z.infer<typeof BillCredentialsWithRawSchema>

export const TwoStepCredentialsSchema = z
  .strictObject({
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
    raw: z.object({}),
    token: z.string().exactOptional(),
    type: z.literal('TWO_STEP'),
  })
  .meta({ ref: 'TwoStepCredentials' })

export type TwoStepCredentials = z.infer<typeof TwoStepCredentialsSchema>

export const SignatureCredentialsSchema = z
  .strictObject({
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
    password: z.string(),
    token: z.string().exactOptional(),
    type: z.literal('SIGNATURE'),
    username: z.string(),
  })
  .meta({ ref: 'SignatureCredentials' })

export type SignatureCredentials = z.infer<typeof SignatureCredentialsSchema>

export const AllAuthCredentialsSchema = z
  .union([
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
  .meta({ ref: 'AllAuthCredentials' })

export type AllAuthCredentials = z.infer<typeof AllAuthCredentialsSchema>

export const UnauthCredentialsWithTypeSchema = z
  .strictObject({ type: z.literal('NONE') })
  .meta({ ref: 'UnauthCredentialsWithType' })

export type UnauthCredentialsWithType = z.infer<typeof UnauthCredentialsWithTypeSchema>

export const ConnectionEndUserSchema = z
  .object({
    id: z.string().meta({ description: 'Uniquely identifies the end user.', deprecated: true }),
    email: z.union([z.string(), z.null()]).meta({ deprecated: true }).exactOptional(),
    display_name: z.union([z.string(), z.null()]).meta({ deprecated: true }).exactOptional(),
    tags: z
      .any()
      .meta({
        description:
          'Tags associated with the end user. Only accepts strings values, up to 64 keys.',
        deprecated: true,
      })
      .exactOptional(),
    organization: z
      .union([
        z.object({
          id: z
            .string()
            .meta({ description: 'Uniquely identifies the organization the end user belongs to' }),
          display_name: z.union([z.string(), z.null()]).exactOptional(),
        }),
        z.null(),
      ])
      .meta({ deprecated: true })
      .exactOptional(),
  })
  .meta({ deprecated: true })
  .meta({ ref: 'ConnectionEndUser' })

export type ConnectionEndUser = z.infer<typeof ConnectionEndUserSchema>

export const ConnectionErrorSchema = z
  .object({
    type: z.enum(['auth', 'sync']).meta({ examples: ['auth'] }),
    log_id: z.string().meta({ examples: ['VrnbtykXJFckCm3HP93t'] }),
  })
  .meta({ ref: 'ConnectionError' })

export type ConnectionError = z.infer<typeof ConnectionErrorSchema>

export const ConnectionFullSchema = z
  .object({
    id: z.int(),
    connection_id: z.string(),
    provider_config_key: z.string(),
    provider: z.string(),
    errors: z.array(ConnectionErrorSchema),
    end_user: z
      .union([ConnectionEndUserSchema, z.null()])
      .meta({ deprecated: true })
      .exactOptional(),
    metadata: z.any(),
    connection_config: z.any(),
    tags: TagsSchema,
    created_at: z.string(),
    updated_at: z.string(),
    last_fetched_at: z.string(),
    credentials: AllAuthCredentialsSchema,
  })
  .meta({ ref: 'ConnectionFull' })

export type ConnectionFull = z.infer<typeof ConnectionFullSchema>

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

export const NangoModelFieldSchema: z.ZodType<NangoModelFieldType> = z
  .strictObject({
    array: z.boolean().exactOptional(),
    dynamic: z.boolean().exactOptional(),
    model: z.boolean().exactOptional(),
    name: z.string(),
    optional: z.boolean().exactOptional(),
    tsType: z.boolean().exactOptional(),
    union: z.boolean().exactOptional(),
    value: z.union([z.string(), z.number(), z.boolean(), z.any()]),
  })
  .meta({ ref: 'NangoModelField' })

export type NangoModelField = z.infer<typeof NangoModelFieldSchema>

export const NangoModelSchema = z
  .strictObject({
    fields: z.array(NangoModelFieldSchema),
    isAnon: z.boolean().exactOptional(),
    name: z.string(),
  })
  .meta({ ref: 'NangoModel' })

export type NangoModel = z.infer<typeof NangoModelSchema>

export const IntegrationNangoManagedCredentialsInputSchema = z
  .strictObject({ type: z.literal('NANGO_MANAGED') })
  .meta({
    description:
      "Uses a Nango-managed developer app instead of your own credentials. Only available when creating an integration for an `OAUTH1`, `OAUTH2`, or `APP` provider that Nango has a managed app for. Can't be combined with `integration_config` or `custom`, and the credentials can't be edited afterwards.\n",
  })
  .meta({ ref: 'IntegrationNangoManagedCredentialsInput' })

export type IntegrationNangoManagedCredentialsInput = z.infer<
  typeof IntegrationNangoManagedCredentialsInputSchema
>

export const IntegrationCredentialsInputSchema = z
  .xor([
    z.strictObject({
      type: z.enum(['OAUTH1', 'OAUTH2', 'TBA']),
      client_id: z.string().min(1).max(255).exactOptional(),
      client_secret: z.string().min(1).exactOptional(),
      scopes: z
        .string()
        .regex(/^(?:[0-9a-zA-Z:\/_.*-]+(,[0-9a-zA-Z:\/_.*-]+)*)?$/)
        .exactOptional(),
      webhook_secret: z.string().max(255).exactOptional(),
    }),
    z.strictObject({
      type: z.literal('APP'),
      app_id: z.string().min(1).max(255).exactOptional(),
      app_link: z.string().min(1).exactOptional(),
      private_key: z
        .string()
        .regex(/^-----BEGIN RSA PRIVATE KEY----[\s\S]*-----END RSA PRIVATE KEY-----$/)
        .exactOptional(),
    }),
    z.strictObject({
      type: z.literal('CUSTOM'),
      client_id: z.string().min(1).max(255).exactOptional(),
      client_secret: z.string().min(1).exactOptional(),
      app_id: z.string().min(1).max(255).exactOptional(),
      app_link: z.string().min(1).exactOptional(),
      private_key: z
        .string()
        .regex(/^-----BEGIN RSA PRIVATE KEY----[\s\S]*-----END RSA PRIVATE KEY-----$/)
        .exactOptional(),
    }),
    z.strictObject({
      type: z.literal('MCP_OAUTH2_GENERIC'),
      client_name: z.string().min(1).max(255).exactOptional(),
      client_uri: z
        .string()
        .max(255)
        .meta({ description: 'A URL, or an empty string.' })
        .exactOptional(),
      client_logo_uri: z.url().max(255).exactOptional(),
    }),
    z.strictObject({
      type: z.literal('MCP_OAUTH2'),
      client_id: z.string().min(1).max(255).exactOptional(),
      client_secret: z.string().min(1).exactOptional(),
      scopes: z
        .string()
        .regex(/^(?:[0-9a-zA-Z:\/_.*-]+([, ]+[0-9a-zA-Z:\/_.*-]+)*)?$/)
        .exactOptional(),
    }),
  ])
  .meta({
    description:
      'Integration credentials schema accepted in create/update request bodies. Only `type` is required: developer app credentials can be omitted at creation and supplied later, either with an update request or per connection at connection time. Fields left out of an update are kept as-is rather than cleared. MCP_OAUTH2 is the exception — static creation requires both client_id and client_secret, while dynamic and CIMD providers reject those fields because Nango manages them. Optional fields must not be null.\n',
  })
  .meta({ ref: 'IntegrationCredentialsInput' })

export type IntegrationCredentialsInput = z.infer<typeof IntegrationCredentialsInputSchema>

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'An Environment API key from your Nango environment, or an Account API key for account-level endpoints.',
}

export const BadRequestResponse = {
  description: 'Bad request',
  content: { 'application/json': { schema: resolver(StdErrorSchema) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: resolver(StdErrorSchema) } },
}
export const NotFoundResponse = {
  description: 'Not Found',
  content: { 'application/json': { schema: resolver(StdErrorSchema) } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: resolver(StdErrorSchema) } },
}
export const ServerErrorResponse = {
  description: 'Server error',
  content: { 'application/json': { schema: resolver(StdErrorSchema) } },
}
export const ServiceUnavailableResponse = {
  description: 'Service unavailable',
  content: { 'application/json': { schema: resolver(StdErrorSchema) } },
}
export const GatewayTimeoutResponse = {
  description: 'Gateway timeout',
  content: { 'application/json': { schema: resolver(StdErrorSchema) } },
}
