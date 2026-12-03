import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StdErrorSchema = z.strictObject({
  error: z
    .strictObject({
      code: z.string(),
      message: z.string().exactOptional(),
      errors: z.array(z.object({})).exactOptional(),
    })
    .exactOptional(),
})

export type StdError = z.infer<typeof StdErrorSchema>

export const RunnableFunctionTypeSchema = z
  .enum(['action', 'sync', 'tool', 'function'])
  .meta({
    description:
      'Function type for code deployments and dry runs. The `action` value is deprecated; use `tool` for new tools.',
  })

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

export type FunctionAvailability = z.infer<typeof FunctionAvailabilitySchema>

export const NangoSyncFunctionSchema = z.object({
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

export type NangoActionFunction = z.infer<typeof NangoActionFunctionSchema>

export const NangoOnEventFunctionSchema = z.object({
  name: z.string(),
  description: z.string().exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  type: z.literal('on-event'),
  event: z.enum(['post-connection-creation', 'pre-connection-deletion', 'validate-connection']),
})

export type NangoOnEventFunction = z.infer<typeof NangoOnEventFunctionSchema>

export const RequiredScopesSchema = z.xor([
  z
    .strictObject({ all: z.array(z.string()).min(1) })
    .meta({ description: 'Every listed scope is required.' }),
  z
    .strictObject({ any: z.array(z.string()).min(1) })
    .meta({ description: 'At least one listed scope is required.' }),
  z.strictObject({ none: z.literal(true) }).meta({ description: 'No scopes are required.' }),
])

export type RequiredScopes = z.infer<typeof RequiredScopesSchema>

export const FunctionMetaSchema = z.object({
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

export type ProviderTemplateToolFunction = z.infer<typeof ProviderTemplateToolFunctionSchema>

export const CatalogProviderSchema = z.object({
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

export type CatalogProvider = z.infer<typeof CatalogProviderSchema>

export const CatalogFunctionSchema = z.object({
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

export type CatalogFunctionDetail = z.infer<typeof CatalogFunctionDetailSchema>

export const ProviderTemplateFunctionSchema = z
  .xor([NangoSyncFunctionSchema, NangoActionFunctionSchema, ProviderTemplateToolFunctionSchema])
  .meta({ description: 'A sync template or catalog tool definition (no deployment metadata).' })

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

export type ListedNangoFunction = z.infer<typeof ListedNangoFunctionSchema>

export const FunctionCompileRequestSchema = z.strictObject({
  code: z.string().min(1).meta({ description: 'The TypeScript source code for the function.' }),
})

export type FunctionCompileRequest = z.infer<typeof FunctionCompileRequestSchema>

export const FunctionCompileResponseSchema = z.strictObject({
  bundle_size_bytes: z.int().min(0),
  bundled_js: z.string().meta({ description: 'The bundled JavaScript output.' }),
  compiled_at: z.iso.datetime({ offset: true }),
})

export type FunctionCompileResponse = z.infer<typeof FunctionCompileResponseSchema>

export const FunctionDryrunRequestSchema = z.strictObject({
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

export type FunctionDryrunRequest = z.infer<typeof FunctionDryrunRequestSchema>

export const FunctionDryrunStatusSchema = z.enum(['waiting', 'running', 'success', 'failed'])

export type FunctionDryrunStatus = z.infer<typeof FunctionDryrunStatusSchema>

export const FunctionDryrunCreateResponseSchema = z.strictObject({
  id: z.uuid(),
  status: z.enum(['waiting', 'running']),
  created_at: z.iso.datetime({ offset: true }),
})

export type FunctionDryrunCreateResponse = z.infer<typeof FunctionDryrunCreateResponseSchema>

export const FunctionDryrunResponseSchema = z.strictObject({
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

export type FunctionDryrunResponse = z.infer<typeof FunctionDryrunResponseSchema>

export const FunctionDeploymentCodeRequestSchema = z.strictObject({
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
    .meta({ description: 'Allow overwriting an existing standalone function with the same name.' })
    .exactOptional(),
})

export type FunctionDeploymentCodeRequest = z.infer<typeof FunctionDeploymentCodeRequestSchema>

export const FunctionDeploymentTemplateRequestSchema = z.strictObject({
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

export type FunctionDeploymentTemplateRequest = z.infer<
  typeof FunctionDeploymentTemplateRequestSchema
>

export const FunctionDeploymentRequestSchema = z.xor([
  z.intersection(FunctionDeploymentCodeRequestSchema, z.object({ type: z.literal('function') })),
  z.intersection(
    FunctionDeploymentTemplateRequestSchema,
    z.object({ type: z.literal('template') }),
  ),
])

export type FunctionDeploymentRequest = z.infer<typeof FunctionDeploymentRequestSchema>

export const FunctionDeploymentResponseSchema = z.strictObject({
  id: z.string(),
  status: z
    .enum(['waiting', 'running', 'success', 'failed'])
    .meta({
      description:
        'The status of the function deployment. Poll `GET /functions/deployments/{id}` to get the final status.',
    }),
  created_at: z.iso.datetime({ offset: true }),
})

export type FunctionDeploymentResponse = z.infer<typeof FunctionDeploymentResponseSchema>

export const FunctionDeploymentResultResponseSchema = z.strictObject({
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

export type FunctionDeploymentResultResponse = z.infer<
  typeof FunctionDeploymentResultResponseSchema
>

export const TokenUrlObjectSchema = z.strictObject({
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

export type TokenUrlObject = z.infer<typeof TokenUrlObjectSchema>

export const SimplifiedJSONSchemaSchema = z.strictObject({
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

export type SimplifiedJSONSchema = z.infer<typeof SimplifiedJSONSchemaSchema>

export const BaseProviderSchema = z.strictObject({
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

export type BaseProvider = z.infer<typeof BaseProviderSchema>

export const ProviderOAuth2Schema = z.strictObject({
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
  token_request_auth_method: z.enum(['basic', 'custom', 'private_key_jwt', 'none']).exactOptional(),
})

export type ProviderOAuth2 = z.infer<typeof ProviderOAuth2Schema>

export const ProviderOAuth1Schema = z.strictObject({
  auth_mode: z.literal('OAUTH1'),
  request_url: z.string(),
  request_params: z.object({}).exactOptional(),
  request_http_method: z.enum(['GET', 'PUT', 'POST']).exactOptional(),
  token_http_method: z.enum(['GET', 'PUT', 'POST']).exactOptional(),
  signature_method: z.enum(['HMAC-SHA1', 'RSA-SHA1', 'PLAINTEXT']),
})

export type ProviderOAuth1 = z.infer<typeof ProviderOAuth1Schema>

export const ProviderSchema = z.union([
  BaseProviderSchema,
  ProviderOAuth1Schema,
  ProviderOAuth2Schema,
])

export type Provider = z.infer<typeof ProviderSchema>

export const IntegrationSchema = z.strictObject({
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

export type IntegrationCredentialsWithConfig = z.infer<
  typeof IntegrationCredentialsWithConfigSchema
>

export const IntegrationFullSchema = z.intersection(
  IntegrationSchema,
  z.strictObject({
    webhook_url: z
      .union([z.string(), z.null()])
      .meta({ description: 'Configure your integration webhooks to point to this URL' })
      .exactOptional(),
    credentials: z.union([IntegrationCredentialsWithConfigSchema, z.null()]).exactOptional(),
  }),
)

export type IntegrationFull = z.infer<typeof IntegrationFullSchema>

export const TagsSchema = z
  .record(z.string(), z.string().max(255))
  .meta({ description: 'Connection tags (key/value strings). Keys are normalized to lowercase.' })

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

export type EndUser = z.infer<typeof EndUserSchema>

export const ConnectSessionInputSchema = z.object({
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

export type ConnectSessionInput = z.infer<typeof ConnectSessionInputSchema>

export const ConnectSessionReconnectInputSchema = z.object({
  connection_id: z.string(),
  integration_id: z.string(),
  tags: TagsSchema.exactOptional(),
  end_user: z.unknown().exactOptional(),
  organization: z.unknown().exactOptional(),
  integrations_config_defaults: z.unknown().exactOptional(),
  overrides: z.unknown().exactOptional(),
  webhook_url_override: z.unknown().exactOptional(),
})

export type ConnectSessionReconnectInput = z.infer<typeof ConnectSessionReconnectInputSchema>

export const ConnectSessionSchema = z.object({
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

export type ConnectSession = z.infer<typeof ConnectSessionSchema>

export const OAuth1CredentialsSchema = z.strictObject({
  oauth_token: z.string(),
  oauth_token_secret: z.string(),
  type: z.literal('OAUTH1'),
})

export type OAuth1Credentials = z.infer<typeof OAuth1CredentialsSchema>

export const OAuth1CredentialsWithRawSchema = z.intersection(
  OAuth1CredentialsSchema,
  z.strictObject({ raw: z.object({}) }),
)

export type OAuth1CredentialsWithRaw = z.infer<typeof OAuth1CredentialsWithRawSchema>

export const OAuth2CredentialsSchema = z.strictObject({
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

export type OAuth2Credentials = z.infer<typeof OAuth2CredentialsSchema>

export const OAuth2CredentialsWithRawSchema = z.intersection(
  OAuth2CredentialsSchema,
  z.strictObject({ raw: z.object({}) }),
)

export type OAuth2CredentialsWithRaw = z.infer<typeof OAuth2CredentialsWithRawSchema>

export const BasicApiCredentialsSchema = z.strictObject({
  password: z.string(),
  type: z.literal('BASIC'),
  username: z.string(),
})

export type BasicApiCredentials = z.infer<typeof BasicApiCredentialsSchema>

export const ApiKeyCredentialsSchema = z.strictObject({
  apiKey: z.string(),
  type: z.literal('API_KEY'),
})

export type ApiKeyCredentials = z.infer<typeof ApiKeyCredentialsSchema>

export const AppCredentialsSchema = z.strictObject({
  access_token: z.string(),
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  raw: z.object({}),
  type: z.literal('APP'),
})

export type AppCredentials = z.infer<typeof AppCredentialsSchema>

export const JwtCredentialsSchema = z.strictObject({
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  issuerId: z.string().exactOptional(),
  privateKey: z.union([z.strictObject({ id: z.string(), secret: z.string() }), z.string()]),
  privateKeyId: z.string().exactOptional(),
  token: z.string().exactOptional(),
  type: z.literal('JWT'),
})

export type JwtCredentials = z.infer<typeof JwtCredentialsSchema>

export const OAuth2ClientCredentialsSchema = z.strictObject({
  client_id: z.string(),
  client_secret: z.string(),
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  token: z.string(),
  type: z.literal('OAUTH2_CC'),
})

export type OAuth2ClientCredentials = z.infer<typeof OAuth2ClientCredentialsSchema>

export const OAuth2ClientCredentialsWithRawSchema = z.intersection(
  OAuth2ClientCredentialsSchema,
  z.strictObject({ raw: z.object({}) }),
)

export type OAuth2ClientCredentialsWithRaw = z.infer<typeof OAuth2ClientCredentialsWithRawSchema>

export const AppStoreCredentialsSchema = z.strictObject({
  access_token: z.string(),
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  private_key: z.string(),
  type: z.literal('APP_STORE').exactOptional(),
})

export type AppStoreCredentials = z.infer<typeof AppStoreCredentialsSchema>

export const AppStoreCredentialsWithRawSchema = z.intersection(
  AppStoreCredentialsSchema,
  z.strictObject({ raw: z.object({}) }),
)

export type AppStoreCredentialsWithRaw = z.infer<typeof AppStoreCredentialsWithRawSchema>

export const UnauthCredentialsSchema = z.strictObject({})

export type UnauthCredentials = z.infer<typeof UnauthCredentialsSchema>

export const CustomCredentialsSchema = z.strictObject({
  raw: z.object({}),
  type: z.literal('CUSTOM'),
})

export type CustomCredentials = z.infer<typeof CustomCredentialsSchema>

export const TbaCredentialsSchema = z.strictObject({
  config_override: z.strictObject({
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
  }),
  token_id: z.string(),
  token_secret: z.string(),
  type: z.literal('TBA'),
})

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

export type BillCredentials = z.infer<typeof BillCredentialsSchema>

export const BillCredentialsWithRawSchema = z.intersection(
  BillCredentialsSchema,
  z.strictObject({ raw: z.object({}) }),
)

export type BillCredentialsWithRaw = z.infer<typeof BillCredentialsWithRawSchema>

export const TwoStepCredentialsSchema = z.strictObject({
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  raw: z.object({}),
  token: z.string().exactOptional(),
  type: z.literal('TWO_STEP'),
})

export type TwoStepCredentials = z.infer<typeof TwoStepCredentialsSchema>

export const SignatureCredentialsSchema = z.strictObject({
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  password: z.string(),
  token: z.string().exactOptional(),
  type: z.literal('SIGNATURE'),
  username: z.string(),
})

export type SignatureCredentials = z.infer<typeof SignatureCredentialsSchema>

export const AllAuthCredentialsSchema = z.union([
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

export type AllAuthCredentials = z.infer<typeof AllAuthCredentialsSchema>

export const UnauthCredentialsWithTypeSchema = z.strictObject({ type: z.literal('NONE') })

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

export type ConnectionEndUser = z.infer<typeof ConnectionEndUserSchema>

export const ConnectionErrorSchema = z.object({
  type: z.enum(['auth', 'sync']).meta({ examples: ['auth'] }),
  log_id: z.string().meta({ examples: ['VrnbtykXJFckCm3HP93t'] }),
})

export type ConnectionError = z.infer<typeof ConnectionErrorSchema>

export const ConnectionFullSchema = z.object({
  id: z.int(),
  connection_id: z.string(),
  provider_config_key: z.string(),
  provider: z.string(),
  errors: z.array(ConnectionErrorSchema),
  end_user: z.union([ConnectionEndUserSchema, z.null()]).meta({ deprecated: true }).exactOptional(),
  metadata: z.any(),
  connection_config: z.any(),
  tags: TagsSchema,
  created_at: z.string(),
  updated_at: z.string(),
  last_fetched_at: z.string(),
  credentials: AllAuthCredentialsSchema,
})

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

export const NangoModelFieldSchema: z.ZodType<NangoModelFieldType> = z.strictObject({
  array: z.boolean().exactOptional(),
  dynamic: z.boolean().exactOptional(),
  model: z.boolean().exactOptional(),
  name: z.string(),
  optional: z.boolean().exactOptional(),
  tsType: z.boolean().exactOptional(),
  union: z.boolean().exactOptional(),
  value: z.union([z.string(), z.number(), z.boolean(), z.any()]),
})

export type NangoModelField = z.infer<typeof NangoModelFieldSchema>

export const NangoModelSchema = z.strictObject({
  fields: z.array(NangoModelFieldSchema),
  isAnon: z.boolean().exactOptional(),
  name: z.string(),
})

export type NangoModel = z.infer<typeof NangoModelSchema>

export const IntegrationNangoManagedCredentialsInputSchema = z
  .strictObject({ type: z.literal('NANGO_MANAGED') })
  .meta({
    description:
      "Uses a Nango-managed developer app instead of your own credentials. Only available when creating an integration for an `OAUTH1`, `OAUTH2`, or `APP` provider that Nango has a managed app for. Can't be combined with `integration_config` or `custom`, and the credentials can't be edited afterwards.\n",
  })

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

export type IntegrationCredentialsInput = z.infer<typeof IntegrationCredentialsInputSchema>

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
  query: z.object({
    search: z.string().min(1).max(255).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(CatalogProviderSchema),
    pagination: z.object({ total: z.int(), page: z.int(), limit: z.int() }),
  }),
})

export const getCatalogProvidersProviderHandler = defineHandler({
  param: z.object({ provider: z.string() }),
  response: z.object({ data: CatalogProviderSchema }),
})

export const getCatalogProvidersProviderFunctionsHandler = defineHandler({
  param: z.object({ provider: z.string() }),
  query: z.object({
    type: z.enum(['sync', 'tool']).exactOptional(),
    search: z.string().min(1).max(255).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(CatalogFunctionSchema),
    pagination: z.object({ total: z.int(), page: z.int(), limit: z.int() }),
  }),
})

export const getCatalogProvidersProviderFunctionsNameHandler = defineHandler({
  param: z.object({ provider: z.string(), name: z.string() }),
  query: z.object({ type: z.enum(['sync', 'tool']).exactOptional() }),
  response: z.object({ data: CatalogFunctionDetailSchema }),
})

export const getProvidersHandler = defineHandler({
  response: z.object({ data: z.array(ProviderSchema) }),
})

export const getProvidersProviderHandler = defineHandler({
  param: z.object({ provider: z.string() }),
  response: z.object({ data: ProviderSchema }),
})

export const getProvidersProviderTemplatesHandler = defineHandler({
  param: z.object({ provider: z.string() }),
  response: z.object({ data: z.array(ProviderTemplateFunctionSchema) }),
})

export const getIntegrationsHandler = defineHandler({
  response: z.object({ data: z.array(IntegrationSchema) }),
})

export const postIntegrationsHandler = defineHandler({
  json: z.object({
    unique_key: z
      .string()
      .meta({
        description:
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
      }),
    provider: z.string().meta({ description: 'The provider unique name.' }),
    display_name: z.string().meta({ description: 'The integration display name.' }).exactOptional(),
    forward_webhooks: z
      .boolean()
      .meta({
        description: 'Whether to forward webhooks received for this integration. Defaults to true.',
      })
      .exactOptional(),
    credentials: z
      .xor([IntegrationCredentialsInputSchema, IntegrationNangoManagedCredentialsInputSchema])
      .meta({
        description:
          'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
      })
      .exactOptional(),
    integration_config: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
      })
      .exactOptional(),
    custom: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
      })
      .exactOptional(),
  }),
  response: z.object({ data: IntegrationSchema }),
})

export const postIntegrationsQuickstartHandler = defineHandler({
  json: z.object({
    unique_key: z
      .string()
      .meta({
        description:
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
      }),
    provider: z.string().meta({ description: 'The provider unique name.' }),
    display_name: z.string().meta({ description: 'The integration display name.' }).exactOptional(),
    forward_webhooks: z
      .boolean()
      .meta({ description: 'Whether to forward webhooks for this integration.' })
      .exactOptional(),
  }),
  response: z.object({ data: IntegrationSchema }),
})

export const getIntegrationsUniqueKeyHandler = defineHandler({
  param: z.object({ uniqueKey: z.string() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['webhook', 'credentials'])),
      )
      .exactOptional(),
  }),
  response: z.object({ data: IntegrationFullSchema }),
})

export const deleteIntegrationsUniqueKeyHandler = defineHandler({
  param: z.object({ uniqueKey: z.string() }),
  response: z.object({ success: z.boolean() }),
})

export const patchIntegrationsUniqueKeyHandler = defineHandler({
  param: z.object({ uniqueKey: z.string() }),
  json: z.object({
    unique_key: z
      .string()
      .meta({
        description:
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
      })
      .exactOptional(),
    display_name: z.string().meta({ description: 'The integration display name.' }).exactOptional(),
    forward_webhooks: z
      .boolean()
      .meta({ description: 'Whether to forward webhooks received for this integration.' })
      .exactOptional(),
    credentials: IntegrationCredentialsInputSchema.meta({
      description:
        'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
    }).exactOptional(),
    integration_config: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
      })
      .exactOptional(),
    custom: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
      })
      .exactOptional(),
  }),
  response: z.object({ data: IntegrationSchema }),
})

export const getIntegrationsUniqueKeyFunctionsHandler = defineHandler({
  param: z.object({ uniqueKey: z.string() }),
  query: z.object({
    type: z.enum(['sync', 'on-event', 'tool']).exactOptional(),
    search: z.string().min(1).max(255).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(ListedNangoFunctionSchema),
    pagination: z.object({ total: z.int(), page: z.int(), limit: z.int() }),
  }),
})

export const getIntegrationsUniqueKeyFunctionsNameHandler = defineHandler({
  param: z.object({ uniqueKey: z.string(), name: z.string() }),
  query: z.object({ type: z.enum(['sync', 'on-event', 'tool']).exactOptional() }),
  response: z.object({ data: ListedNangoFunctionSchema }),
})

export const deleteIntegrationsUniqueKeyFunctionsNameHandler = defineHandler({
  param: z.object({ uniqueKey: z.string(), name: z.string() }),
  query: z.object({ type: z.enum(['action', 'sync', 'tool', 'function']) }),
  response: z.object({ data: z.object({ success: z.boolean() }) }),
})

export const getIntegrationsUniqueKeyFunctionsNameCodeHandler = defineHandler({
  param: z.object({ uniqueKey: z.string(), name: z.string() }),
  query: z.object({ type: z.enum(['sync', 'on-event', 'tool']).exactOptional() }),
  response: z.object({
    type: z
      .enum(['sync', 'action', 'on-event', 'tool'])
      .meta({ description: 'The function type. `action` is deprecated.' }),
    code: z.string().meta({ description: 'The TypeScript source code of the function.' }),
  }),
})

export const getConnectionHandler = defineHandler({
  query: z.object({
    connectionId: z.string().exactOptional(),
    search: z.string().exactOptional(),
    endUserId: z.string().exactOptional(),
    endUserOrganizationId: z.string().exactOptional(),
    tags: TagsSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    connections: z.array(
      z.object({
        id: z.int().meta({ description: 'The internal Nango ID used for the connection.' }),
        connection_id: z
          .string()
          .meta({ description: 'The connection ID used to create the connection.' }),
        provider: z.string().meta({ description: 'The Nango API Configuration.' }),
        provider_config_key: z
          .string()
          .meta({
            description:
              'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
          }),
        created: z.string().meta({ description: 'Connection creation date.' }),
        metadata: z
          .union([z.object({}), z.null()])
          .meta({ description: 'Custom metadata attached to the connection' }),
        tags: TagsSchema,
        errors: z
          .array(ConnectionErrorSchema)
          .meta({
            description:
              'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
          }),
        end_user: z
          .union([ConnectionEndUserSchema, z.null()])
          .meta({ deprecated: true })
          .exactOptional(),
      }),
    ),
  }),
})

export const postConnectionHandler = defineHandler({
  json: z.object({
    connection_id: z
      .string()
      .meta({ description: 'The connection ID used to create the connection.' })
      .exactOptional(),
    provider_config_key: z
      .string()
      .meta({ description: 'The integration ID that you created on Nango.' }),
    access_token: z
      .string()
      .meta({ description: '(OAuth 2, required) Existing access token.' })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({ description: '(OAuth 2, optional) Pass the refresh token if you have it.' })
      .exactOptional(),
    expires_at: z.iso
      .date()
      .meta({ description: '(OAuth 2, optional) Safer and preferred.' })
      .exactOptional(),
    expires_in: z.int().meta({ description: '(OAuth 2, optional) In seconds.' }).exactOptional(),
    no_expiration: z
      .boolean()
      .meta({
        description:
          "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
      })
      .exactOptional(),
    oauth_client_id_override: z
      .string()
      .meta({ description: "(OAuth2, optional) Override the integration's OAuth client id" })
      .exactOptional(),
    oauth_client_secret_override: z
      .string()
      .meta({ description: "(OAuth2, optional) Override the integration's OAuth client secret" })
      .exactOptional(),
    oauth_token: z
      .string()
      .meta({
        description: '(OAuth 1, required) The client token to be attached to the connection.',
      })
      .exactOptional(),
    oauth_token_secret: z
      .string()
      .meta({
        description:
          '(OAuth 1, required) The client token secret to be attached to the connection.',
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: '(OAuth, required for some APIs) Metadata to be attached to the connection.',
      })
      .exactOptional(),
    connection_config: z
      .object({})
      .meta({
        description:
          '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: '(Basic, required) username to be attached to the connection.' })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: '(Basic, required) password to be attached to the connection.' })
      .exactOptional(),
    api_key: z
      .string()
      .meta({ description: '(API Key, required) API key to be attached to the connection.' })
      .exactOptional(),
  }),
})

export const getConnectionConnectionIdHandler = defineHandler({
  param: z.object({ connectionId: z.string() }),
  query: z.object({
    provider_config_key: z.string(),
    force_refresh: z.stringbool().exactOptional(),
    refresh_token: z.stringbool().exactOptional(),
  }),
  response: ConnectionFullSchema,
})

export const deleteConnectionConnectionIdHandler = defineHandler({
  param: z.object({ connectionId: z.string() }),
  query: z.object({ provider_config_key: z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postConnectionMetadataHandler = defineHandler({
  json: z.object({
    connection_id: z.xor([
      z
        .string()
        .meta({
          description: 'The connection ID used to set the metadata on.',
          examples: ['connection-123'],
        }),
      z
        .array(z.string().meta({ examples: ['connection-123'] }))
        .meta({
          description:
            'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        }),
    ]),
    provider_config_key: z
      .string()
      .meta({ description: 'The integration ID used to create the connection (aka Unique Key).' }),
    metadata: z.object({}),
  }),
  response: z.object({
    connection_id: z
      .xor([
        z
          .string()
          .meta({
            description:
              'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
            examples: ['connection-123'],
          }),
        z
          .array(z.string().meta({ examples: ['connection-123'] }))
          .meta({
            description:
              'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          }),
      ])
      .exactOptional(),
    provider_config_key: z
      .string()
      .meta({ description: 'The integration ID used to create the connection (aka Unique Key).' })
      .exactOptional(),
    metadata: z.object({}).exactOptional(),
  }),
})

export const patchConnectionMetadataHandler = defineHandler({
  json: z.object({
    connection_id: z.xor([
      z
        .string()
        .meta({
          description:
            'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
          examples: ['connection-123'],
        }),
      z
        .array(z.string().meta({ examples: ['connection-123'] }))
        .meta({
          description:
            'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        }),
    ]),
    provider_config_key: z
      .string()
      .meta({ description: 'The integration ID used to create the connection (aka Unique Key).' }),
    metadata: z.object({}),
  }),
  response: z.object({
    connection_id: z
      .xor([
        z
          .string()
          .meta({
            description:
              'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
            examples: ['connection-123'],
          }),
        z
          .array(z.string().meta({ examples: ['connection-123'] }))
          .meta({
            description:
              'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          }),
      ])
      .exactOptional(),
    provider_config_key: z
      .string()
      .meta({ description: 'The integration ID used to create the connection (aka Unique Key).' })
      .exactOptional(),
    metadata: z.object({}).exactOptional(),
  }),
})

export const postConnectionConnectionIdMetadataHandler = defineHandler({
  param: z.object({ connectionId: z.string() }),
  header: z.object({ 'provider-config-key': z.string() }),
  json: z.object({}),
})

export const patchConnectionConnectionIdMetadataHandler = defineHandler({
  param: z.object({ connectionId: z.string() }),
  header: z.object({ 'provider-config-key': z.string() }),
  json: z.object({}),
  response: z.object({}),
})

export const getConnectionsHandler = defineHandler({
  query: z.object({
    connectionId: z.string().exactOptional(),
    search: z.string().exactOptional(),
    endUserId: z.string().exactOptional(),
    endUserOrganizationId: z.string().exactOptional(),
    tags: TagsSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    connections: z.array(
      z.object({
        id: z.int().meta({ description: 'The internal Nango ID used for the connection.' }),
        connection_id: z
          .string()
          .meta({ description: 'The connection ID used to create the connection.' }),
        provider: z.string().meta({ description: 'The Nango API Configuration.' }),
        provider_config_key: z
          .string()
          .meta({
            description:
              'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
          }),
        created: z.string().meta({ description: 'Connection creation date.' }),
        metadata: z
          .union([z.object({}), z.null()])
          .meta({ description: 'Custom metadata attached to the connection' }),
        tags: TagsSchema,
        errors: z
          .array(ConnectionErrorSchema)
          .meta({
            description:
              'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
          }),
        end_user: z
          .union([ConnectionEndUserSchema, z.null()])
          .meta({ deprecated: true })
          .exactOptional(),
      }),
    ),
  }),
})

export const postConnectionsHandler = defineHandler({
  json: z.object({
    provider_config_key: z
      .string()
      .meta({ description: 'The integration ID that you created on Nango.' }),
    metadata: z
      .object({})
      .meta({
        description: '(OAuth, required for some APIs) Metadata to be attached to the connection.',
      })
      .exactOptional(),
    connection_id: z
      .string()
      .meta({ description: 'The connection ID used to create the connection.' })
      .exactOptional(),
    connection_config: z
      .object({})
      .meta({
        description:
          '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
      })
      .exactOptional(),
    credentials: z
      .union([
        OAuth1CredentialsSchema,
        OAuth2CredentialsSchema,
        BasicApiCredentialsSchema,
        ApiKeyCredentialsSchema,
        OAuth2ClientCredentialsSchema,
        UnauthCredentialsWithTypeSchema,
        TbaCredentialsSchema,
        z.strictObject({ type: z.literal('APP'), app_id: z.string(), installation_id: z.string() }),
      ])
      .meta({ description: 'The credentials to be attached to the connection.' }),
    tags: TagsSchema.exactOptional(),
    end_user: EndUserSchema.meta({
      description: 'Deprecated, use tags instead',
      deprecated: true,
    }).exactOptional(),
  }),
  response: ConnectionFullSchema,
})

export const getConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connectionId: z.string() }),
  query: z.object({
    provider_config_key: z.string(),
    force_refresh: z.stringbool().exactOptional(),
    refresh_token: z.stringbool().exactOptional(),
    refresh_github_app_jwt_token: z.stringbool().exactOptional(),
  }),
  response: ConnectionFullSchema,
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connectionId: z.string() }),
  query: z.object({ provider_config_key: z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const patchConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connectionId: z.string() }),
  query: z.object({ provider_config_key: z.string() }),
  json: z.object({
    tags: TagsSchema.exactOptional(),
    webhook_url_override: z
      .string()
      .meta({
        description:
          "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
      })
      .exactOptional(),
    end_user: EndUserSchema.meta({
      description: 'Deprecated, use tags instead',
      deprecated: true,
    }).exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postConnectionsMetadataHandler = defineHandler({
  json: z.object({
    connection_id: z.xor([
      z
        .string()
        .meta({
          description: 'The connection ID used to set the metadata on.',
          examples: ['connection-123'],
        }),
      z
        .array(z.string().meta({ examples: ['connection-123'] }))
        .meta({
          description:
            'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        }),
    ]),
    provider_config_key: z
      .string()
      .meta({ description: 'The integration ID used to create the connection (aka Unique Key).' }),
    metadata: z.object({}),
  }),
  response: z.object({
    connection_id: z
      .xor([
        z
          .string()
          .meta({
            description:
              'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
            examples: ['connection-123'],
          }),
        z
          .array(z.string().meta({ examples: ['connection-123'] }))
          .meta({
            description:
              'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          }),
      ])
      .exactOptional(),
    provider_config_key: z
      .string()
      .meta({ description: 'The integration ID used to create the connection (aka Unique Key).' })
      .exactOptional(),
    metadata: z.object({}).exactOptional(),
  }),
})

export const patchConnectionsMetadataHandler = defineHandler({
  json: z.object({
    connection_id: z.xor([
      z
        .string()
        .meta({
          description:
            'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
          examples: ['connection-123'],
        }),
      z
        .array(z.string().meta({ examples: ['connection-123'] }))
        .meta({
          description:
            'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        }),
    ]),
    provider_config_key: z
      .string()
      .meta({ description: 'The integration ID used to create the connection (aka Unique Key).' }),
    metadata: z.object({}),
  }),
  response: z.object({
    connection_id: z
      .xor([
        z
          .string()
          .meta({
            description:
              'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
            examples: ['connection-123'],
          }),
        z
          .array(z.string().meta({ examples: ['connection-123'] }))
          .meta({
            description:
              'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          }),
      ])
      .exactOptional(),
    provider_config_key: z
      .string()
      .meta({ description: 'The integration ID used to create the connection (aka Unique Key).' })
      .exactOptional(),
    metadata: z.object({}).exactOptional(),
  }),
})

export const postConnectionsConnectionIdToolsNameCallsHandler = defineHandler({
  param: z.object({ connectionId: z.string(), name: z.string() }),
  header: z.object({ 'provider-config-key': z.string().exactOptional() }),
  json: z.strictObject({
    input: z
      .any()
      .meta({ description: "Input matching the tool's schema. Omit for tools that take no input." })
      .exactOptional(),
  }),
  response: z.any(),
})

export const getScriptsConfigHandler = defineHandler({
  query: z.object({ format: z.enum(['nango', 'openai']).exactOptional() }),
  response: z.object({
    providerConfigKey: z.string().exactOptional(),
    syncs: z
      .array(
        z.object({
          id: z.number().exactOptional(),
          name: z
            .string()
            .meta({ examples: ['github-issues'] })
            .exactOptional(),
          enabled: z.boolean().exactOptional(),
          type: z
            .string()
            .meta({ examples: ['sync'] })
            .exactOptional(),
          json_schema: z.object({}).exactOptional(),
          runs: z
            .string()
            .meta({ examples: ['every 30 minutes'] })
            .exactOptional(),
          track_deletes: z.boolean().exactOptional(),
          auto_start: z.boolean().exactOptional(),
          last_deployed: z
            .string()
            .meta({ examples: ['2024-02-01T09:09:03.502Z'] })
            .exactOptional(),
          is_public: z.boolean().exactOptional(),
          pre_built: z.boolean().exactOptional(),
          version: z
            .string()
            .meta({ examples: ['0.0.3'] })
            .exactOptional(),
          attributes: z.object({}).exactOptional(),
          input: z.object({}).exactOptional(),
          returns: z.array(z.string().meta({ examples: ['GithubIssue'] })).exactOptional(),
          description: z
            .string()
            .meta({
              examples: [
                "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
              ],
            })
            .exactOptional(),
          scopes: z.array(z.string().meta({ examples: ['public_repo'] })).exactOptional(),
          endpoints: z.array(z.object({})).exactOptional(),
          webhookSubscriptions: z.array(z.string()).exactOptional(),
          models: z
            .array(z.object({ name: z.string(), fields: z.array(z.any()).exactOptional() }))
            .exactOptional(),
        }),
      )
      .exactOptional(),
    actions: z
      .array(
        z.object({
          id: z.number().exactOptional(),
          name: z
            .string()
            .meta({ examples: ['github-issues'] })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['action'] })
            .exactOptional(),
          last_deployed: z
            .string()
            .meta({ examples: ['2024-02-28T20:16:38.052Z'] })
            .exactOptional(),
          is_public: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
          pre_built: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
          version: z
            .string()
            .meta({ examples: ['4'] })
            .exactOptional(),
          attributes: z.object({}).exactOptional(),
          input: z.object({}).exactOptional(),
          returns: z.object({}).exactOptional(),
          description: z
            .string()
            .meta({
              examples: [
                "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
              ],
            })
            .exactOptional(),
          scopes: z.array(z.string().meta({ examples: ['public_repo'] })).exactOptional(),
          endpoints: z.array(z.object({})).exactOptional(),
          models: z
            .array(z.object({ name: z.string(), fields: z.array(z.any()).exactOptional() }))
            .exactOptional(),
        }),
      )
      .meta({
        description: 'Deprecated action definitions. Use tools for new on-demand functions.',
      })
      .exactOptional(),
    'on-events': z.array(z.string()).exactOptional(),
    provider: z
      .string()
      .meta({ examples: ['github'] })
      .exactOptional(),
  }),
})

export const postFunctionsCompileHandler = defineHandler({
  json: FunctionCompileRequestSchema,
  response: FunctionCompileResponseSchema,
})

export const postFunctionsDryrunsHandler = defineHandler({
  json: FunctionDryrunRequestSchema,
  response: FunctionDryrunCreateResponseSchema,
})

export const getFunctionsDryrunsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: FunctionDryrunResponseSchema,
})

export const postFunctionsDeploymentsHandler = defineHandler({
  json: FunctionDeploymentRequestSchema,
  response: FunctionDeploymentResponseSchema,
})

export const getFunctionsDeploymentsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: FunctionDeploymentResultResponseSchema,
})

export const getRecordsHandler = defineHandler({
  query: z.object({
    model: z.string(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.enum(['added', 'updated', 'deleted']).exactOptional(),
    modified_after: z.iso.datetime({ offset: true }).exactOptional(),
    delta: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(100),
      )
      .exactOptional(),
    variant: z.string().exactOptional(),
  }),
  header: z.object({ 'connection-id': z.string(), 'provider-config-key': z.string() }),
  response: z.object({
    records: z
      .array(
        z.object({
          'your-properties': z
            .string()
            .meta({
              description: 'The data Nango synced in for you',
              examples: ['Your synced data, in the schema you (or Nango) defined in script'],
            })
            .exactOptional(),
          _nango_metadata: z
            .object({
              deleted_at: z
                .union([z.iso.datetime({ offset: true }), z.null()])
                .meta({
                  description: 'The timestamp at which Nango detected the record as deleted',
                })
                .exactOptional(),
              last_action: z
                .enum(['ADDED', 'UPDATED', 'DELETED'])
                .meta({ description: 'The last action seen on this record' })
                .exactOptional(),
              first_seen_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'The timestamp at which Nango first saw this record',
                  examples: ['2023-09-18T15:20:35.941305+00:00'],
                })
                .exactOptional(),
              last_modified_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'The timestamp at which Nango last detected a change to this record',
                  examples: ['2023-09-18T15:20:35.941305+00:00'],
                })
                .exactOptional(),
              cursor: z
                .string()
                .meta({
                  description:
                    'The current cursor of the record. Use this to fetch records updated after this record',
                  examples: [
                    'MjAyNC0wMy0wNFQwNjo1OTo1MS40NzE0NDEtMDU6MDB8fDE1Y2NjODA1LTY0ZDUtNDk0MC1hN2UwLTQ1ZmM3MDQ5OTdhMQ==',
                  ],
                })
                .exactOptional(),
              pruned_at: z
                .union([z.iso.datetime({ offset: true }), z.null()])
                .meta({
                  description: 'The timestamp at which the record payload was pruned (emptied)',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    next_cursor: z
      .string()
      .meta({
        description: 'The base64-encoded cursor for pagination',
        examples: [
          'MjAyMy0xMS0xN1QxMTo0NzoxNC40NDcrMDI6MDB8fDAzZTA1NzIxLWNiZmQtNGYxNS1iYTNhLWFlNjM2Y2MwNmEw==',
        ],
      })
      .exactOptional(),
  }),
})

export const patchRecordsPruneHandler = defineHandler({
  header: z.object({ 'connection-id': z.string(), 'provider-config-key': z.string() }),
  json: z.object({
    model: z.string().meta({ description: 'The data model to prune records from' }),
    variant: z.string().meta({ description: 'The variant of the model' }).exactOptional(),
    until_cursor: z
      .string()
      .meta({
        description:
          'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
      }),
    limit: z
      .int()
      .min(1)
      .max(10000)
      .meta({
        description: 'The maximum number of records to prune in this request. Defaults to 1000.',
      })
      .exactOptional(),
  }),
  response: z.object({
    count: z
      .int()
      .meta({ description: 'The number of records pruned in this request', examples: [150] }),
    has_more: z
      .boolean()
      .meta({
        description:
          'Indicates if there are potentially more records to prune.\n- `true`: There may be more records that need pruning\n- `false`: All records up to the cursor have been pruned',
        examples: [true],
      }),
  }),
})

export const postSyncTriggerHandler = defineHandler({
  json: z.object({
    provider_config_key: z
      .string()
      .meta({ description: 'The ID of the integration that you established within Nango.' }),
    connection_id: z
      .string()
      .meta({
        description:
          'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
      })
      .exactOptional(),
    syncs: z.xor([
      z
        .array(z.string().meta({ description: 'Sync name', examples: ['github-issues'] }))
        .meta({
          description:
            'A list of sync names that you wish to pause. If empty, all syncs are triggered',
        }),
      z
        .array(
          z
            .object({
              name: z.string().meta({ description: 'The name of the sync' }),
              variant: z.string().meta({ description: 'The variant name' }).exactOptional(),
            })
            .meta({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
        )
        .meta({
          description:
            'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
        }),
    ]),
    opts: z
      .object({
        reset: z
          .boolean()
          .meta({
            description:
              'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
          })
          .exactOptional(),
        emptyCache: z
          .boolean()
          .meta({
            description:
              'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Options for triggering the sync.' })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean() }),
})

export const postSyncStartHandler = defineHandler({
  json: z.object({
    provider_config_key: z
      .string()
      .meta({ description: 'The ID of the integration that you established within Nango.' }),
    connection_id: z
      .string()
      .meta({
        description:
          'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
      })
      .exactOptional(),
    syncs: z.xor([
      z
        .array(z.string().meta({ description: 'Sync name', examples: ['github-issues'] }))
        .meta({
          description:
            'A list of sync names that you wish to start. If empty, all syncs are triggered',
        }),
      z
        .array(
          z
            .object({
              name: z.string().meta({ description: 'The name of the sync' }),
              variant: z.string().meta({ description: 'The variant name' }).exactOptional(),
            })
            .meta({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
        )
        .meta({
          description:
            'A list of sync object (with a name and variant properties) that you wish to start.',
        }),
    ]),
  }),
  response: z.object({ success: z.boolean() }),
})

export const postSyncPauseHandler = defineHandler({
  json: z.object({
    provider_config_key: z
      .string()
      .meta({ description: 'The ID of the integration that you established within Nango.' }),
    connection_id: z
      .string()
      .meta({
        description:
          'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
      })
      .exactOptional(),
    syncs: z.xor([
      z
        .array(z.string().meta({ description: 'Sync name', examples: ['github-issues'] }))
        .meta({
          description:
            'A list of sync names that you wish to pause. If empty, all syncs are triggered',
        }),
      z
        .array(
          z
            .object({
              name: z.string().meta({ description: 'The name of the sync' }),
              variant: z.string().meta({ description: 'The variant name' }).exactOptional(),
            })
            .meta({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
        )
        .meta({
          description:
            'A list of sync object (with a name and variant properties) that you wish to start.',
        }),
    ]),
  }),
  response: z.object({ success: z.boolean() }),
})

export const getSyncStatusHandler = defineHandler({
  query: z.object({
    provider_config_key: z.string(),
    syncs: z.string(),
    connection_id: z.string().exactOptional(),
  }),
  response: z.object({
    syncs: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ description: 'The unique identifier for the sync.' })
            .exactOptional(),
          connection_id: z
            .string()
            .meta({ description: 'The ID of the connection' })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the sync.' }).exactOptional(),
          variant: z.string().meta({ description: 'The variant of the sync.' }).exactOptional(),
          status: z
            .enum(['RUNNING', 'PAUSED', 'STOPPED', 'SUCCESS', 'ERROR'])
            .meta({ description: 'The current status of the sync.' })
            .exactOptional(),
          type: z
            .enum(['INCREMENTAL', 'INITIAL'])
            .meta({ description: 'The most recent sync type completed', deprecated: true })
            .exactOptional(),
          finishedAt: z
            .string()
            .meta({ description: 'ISO string of the most recently completed sync' })
            .exactOptional(),
          nextScheduledSyncAt: z
            .string()
            .meta({ description: 'ISO string of the next scheduled sync time' })
            .exactOptional(),
          frequency: z
            .string()
            .meta({ description: 'The execution frequency of the sync' })
            .exactOptional(),
          latestResult: z
            .object({})
            .meta({
              description:
                'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
            })
            .exactOptional(),
          recordCount: z
            .object({})
            .meta({ description: 'Total count of records for each model synced by the sync' })
            .exactOptional(),
          checkpoint: z
            .union([z.object({}), z.null()])
            .meta({
              description:
                'Last checkpoint saved during sync execution. Null if no checkpoint exists.',
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postSyncNameVariantVariantHandler = defineHandler({
  param: z.object({ name: z.string(), variant: z.string() }),
  json: z.object({
    provider_config_key: z
      .string()
      .meta({ description: 'The integration ID used when creating the connection' }),
    connection_id: z
      .string()
      .meta({ description: 'The ID of the connection to create the sync variant for' }),
  }),
  response: z.object({
    id: z.string().meta({ description: 'The unique identifier for the created sync variant' }),
    name: z.string().meta({ description: 'The name of the sync' }),
    variant: z.string().meta({ description: 'The name of the variant' }),
  }),
})

export const deleteSyncNameVariantVariantHandler = defineHandler({
  param: z.object({ name: z.string(), variant: z.string() }),
  json: z.object({
    provider_config_key: z
      .string()
      .meta({ description: 'The integration ID used when creating the connection' }),
    connection_id: z
      .string()
      .meta({ description: 'The ID of the connection the sync variant belongs to' }),
  }),
  response: z.object({
    success: z.boolean().meta({ description: 'Indicates if the deletion was successful' }),
  }),
})

export const putSyncUpdateConnectionFrequencyHandler = defineHandler({
  json: z.object({
    provider_config_key: z
      .string()
      .meta({ description: 'The ID of the integration you established within Nango' }),
    connection_id: z.string().meta({ description: 'The ID of the connection' }),
    sync_name: z.string().meta({ description: 'The name of the sync you want to update' }),
    sync_variant: z
      .string()
      .meta({ description: 'The variant of the sync you want to update' })
      .exactOptional(),
    frequency: z
      .union([z.string(), z.null()])
      .meta({
        description:
          "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
      }),
  }),
  response: z.object({
    frequency: z.string().meta({ description: 'The updated frequency value' }).exactOptional(),
  }),
})

export const getActionActionIdHandler = defineHandler({
  param: z.object({ actionId: z.string() }),
  response: z
    .object({
      'your-properties': z
        .string()
        .meta({
          description: 'The data returned by the action',
          examples: ['The data returned by the action'],
        })
        .exactOptional(),
    })
    .meta({ description: 'The data returned by the action' }),
})

export const postActionTriggerHandler = defineHandler({
  header: z.object({
    'connection-id': z.string(),
    'provider-config-key': z.string(),
    'x-async': z.stringbool().exactOptional(),
    'x-max-retries': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(5),
      )
      .default(0)
      .exactOptional(),
  }),
  json: z.object({
    action_name: z.string().meta({ description: 'The name of the action to trigger.' }),
    input: z
      .object({})
      .meta({ description: "The necessary input for your action's 'exec' function." })
      .exactOptional(),
  }),
  response: z.xor([
    z
      .object({
        'your-properties': z
          .object({})
          .meta({
            description: 'The data returned by the action',
            examples: ['The data returned by the action'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
      }),
    z
      .object({
        statusUrl: z
          .string()
          .meta({
            description: 'URL to poll for the action result',
            examples: ['/action/35f461d4-e681-4957-ab14-c0ae1609431d'],
          }),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the asynchronous action',
            examples: ['35f461d4-e681-4957-ab14-c0ae1609431d'],
          }),
      })
      .meta({
        description:
          'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
      }),
  ]),
})

export const getEnvironmentsHandler = defineHandler({
  query: z.object({
    name: z
      .string()
      .regex(/^[a-z0-9_-]+$/)
      .max(255)
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(
      z.object({
        id: z.int().meta({ description: 'Numeric environment ID.', examples: [123] }),
        uuid: z
          .uuid()
          .meta({
            description:
              'Environment UUID. Use this in account-level API calls for this environment.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          }),
        name: z.string().meta({ description: 'The environment name.', examples: ['staging'] }),
        is_production: z.boolean().meta({ description: 'Whether the environment is production.' }),
      }),
    ),
  }),
})

export const postEnvironmentsHandler = defineHandler({
  json: z.strictObject({
    name: z
      .string()
      .regex(/^[a-z0-9_-]+$/)
      .max(255)
      .meta({
        description:
          'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved name `prod` is always treated as production.',
        examples: ['staging'],
      }),
    is_production: z
      .boolean()
      .meta({
        description:
          'Whether to mark the environment as production. Defaults to false, except for the reserved name `prod`.',
      })
      .exactOptional(),
    callback_url: z
      .url()
      .meta({ description: 'Custom OAuth callback URL for this environment.' })
      .exactOptional(),
    hmac_key: z
      .string()
      .max(1000)
      .meta({
        description:
          'Legacy public-key authorization HMAC key. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
        deprecated: true,
      })
      .exactOptional(),
    hmac_enabled: z
      .boolean()
      .meta({
        description:
          'Whether legacy public-key authorization HMAC verification is enabled. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
        deprecated: true,
      })
      .exactOptional(),
    slack_notifications: z
      .boolean()
      .meta({ description: 'Whether Slack notifications are enabled for this environment.' })
      .exactOptional(),
    otlp_endpoint: z
      .string()
      .meta({
        description:
          'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
      })
      .exactOptional(),
    otlp_headers: z
      .array(
        z.strictObject({ name: z.string().min(1).max(256), value: z.string().min(1).max(4000) }),
      )
      .max(100)
      .meta({
        description:
          'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Maximum 100 headers.',
      })
      .exactOptional(),
    webhooks: z
      .strictObject({
        primary_url: z
          .string()
          .meta({
            description: 'First webhook destination. Use an empty string for no destination.',
          })
          .exactOptional(),
        secondary_url: z
          .string()
          .meta({
            description:
              'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination.',
          })
          .exactOptional(),
        on_sync_completion_always: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Send sync completion webhooks even when no records were added, updated, or deleted.',
          })
          .exactOptional(),
        on_auth_creation: z
          .boolean()
          .default(true)
          .meta({ description: 'Send webhooks when connections are created.' })
          .exactOptional(),
        on_auth_refresh_error: z
          .boolean()
          .default(true)
          .meta({ description: 'Send webhooks when refreshing connection credentials fails.' })
          .exactOptional(),
        on_sync_error: z
          .boolean()
          .default(true)
          .meta({ description: 'Send webhooks when sync functions fail.' })
          .exactOptional(),
        on_async_action_completion: z
          .boolean()
          .default(true)
          .meta({
            description: 'Send webhooks when deprecated asynchronous action functions complete.',
          })
          .exactOptional(),
        on_connection_deletion: z
          .boolean()
          .default(true)
          .meta({ description: 'Send webhooks when connections are deleted.' })
          .exactOptional(),
        signing_key: z
          .uuid()
          .meta({
            description:
              'Key used to sign webhooks sent from this environment. Must be a UUID. Defaults to a randomly generated UUID.',
            examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Initial webhook settings. Omitted URLs default to null; omitted subscription flags default to true.',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: z.object({
      id: z.int().meta({ examples: [123] }),
      uuid: z.uuid().meta({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      name: z.string().meta({ examples: ['staging'] }),
      is_production: z.boolean(),
      callback_url: z.url(),
      slack_notifications: z.boolean(),
      otlp_endpoint: z.string().nullable(),
      otlp_headers: z.array(z.object({ name: z.string(), value: z.string() })),
      webhooks: z.object({
        primary_url: z.string().nullable(),
        secondary_url: z.string().nullable(),
        on_sync_completion_always: z.boolean().default(true),
        on_auth_creation: z.boolean().default(true),
        on_auth_refresh_error: z.boolean().default(true),
        on_sync_error: z.boolean().default(true),
        on_async_action_completion: z.boolean().default(true),
        on_connection_deletion: z.boolean().default(true),
        signing_key: z.uuid().meta({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
      }),
    }),
  }),
})

export const getEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: z.object({ environmentUuid: z.uuid() }),
  query: z.object({ with_secrets: z.stringbool().default(false).exactOptional() }),
  response: z.object({
    data: z.object({
      id: z.int().meta({ examples: [123] }),
      uuid: z.uuid().meta({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      name: z.string().meta({ examples: ['staging'] }),
      is_production: z.boolean(),
      callback_url: z.url(),
      slack_notifications: z.boolean(),
      otlp_endpoint: z.string().nullable(),
      otlp_headers: z
        .array(z.object({ name: z.string(), value: z.string() }))
        .meta({ description: 'Only included when with_secrets=true.' })
        .exactOptional(),
      webhooks: z.object({
        primary_url: z.string().nullable(),
        secondary_url: z.string().nullable(),
        on_sync_completion_always: z.boolean(),
        on_auth_creation: z.boolean(),
        on_auth_refresh_error: z.boolean(),
        on_sync_error: z.boolean(),
        on_async_action_completion: z.boolean(),
        on_connection_deletion: z.boolean(),
        signing_key: z
          .string()
          .meta({
            description: 'Current webhook signing key. Only included when with_secrets=true.',
            examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
          })
          .exactOptional(),
      }),
    }),
  }),
})

export const deleteEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: z.object({ environmentUuid: z.uuid() }),
})

export const patchEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: z.object({ environmentUuid: z.uuid() }),
  json: z.strictObject({
    name: z
      .string()
      .regex(/^[a-z0-9_-]+$/)
      .max(255)
      .meta({
        description:
          'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved prod environment cannot be renamed.',
        examples: ['staging'],
      })
      .exactOptional(),
    is_production: z
      .boolean()
      .meta({
        description:
          'Change the production flag. Requires account:environments:set_production in addition to account:environments:update. The reserved prod environment cannot have its production flag changed.',
      })
      .exactOptional(),
    callback_url: z
      .url()
      .meta({ description: 'Custom OAuth callback URL for this environment.' })
      .exactOptional(),
    slack_notifications: z
      .boolean()
      .meta({ description: 'Whether Slack notifications are enabled for this environment.' })
      .exactOptional(),
    otlp_endpoint: z
      .string()
      .meta({
        description:
          'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
      })
      .exactOptional(),
    otlp_headers: z
      .array(z.object({ name: z.string().min(1).max(256), value: z.string().min(1).max(4000) }))
      .max(100)
      .meta({
        description:
          'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Replaces the entire header set; pass an empty array to clear it. Omitted headers are preserved. Maximum 100 headers.',
      })
      .exactOptional(),
    webhooks: z
      .strictObject({
        primary_url: z
          .string()
          .nullable()
          .meta({
            description:
              'First webhook destination. Use an empty string for no destination. Pass null to clear the URL.',
          })
          .exactOptional(),
        secondary_url: z
          .string()
          .nullable()
          .meta({
            description:
              'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination. Pass null to clear the URL.',
          })
          .exactOptional(),
        on_sync_completion_always: z
          .boolean()
          .meta({
            description:
              'Send sync completion webhooks even when no records were added, updated, or deleted.',
          })
          .exactOptional(),
        on_auth_creation: z
          .boolean()
          .meta({ description: 'Send webhooks when connections are created.' })
          .exactOptional(),
        on_auth_refresh_error: z
          .boolean()
          .meta({ description: 'Send webhooks when refreshing connection credentials fails.' })
          .exactOptional(),
        on_sync_error: z
          .boolean()
          .meta({ description: 'Send webhooks when sync functions fail.' })
          .exactOptional(),
        on_async_action_completion: z
          .boolean()
          .meta({ description: 'Send webhooks when asynchronous action functions complete.' })
          .exactOptional(),
        on_connection_deletion: z
          .boolean()
          .meta({ description: 'Send webhooks when connections are deleted.' })
          .exactOptional(),
      })
      .meta({
        description: 'Partial webhook settings. Omitted fields retain their existing values.',
      })
      .exactOptional(),
  }),
  response: z.object({ success: z.literal(true).meta({ examples: [true] }) }),
})

export const getEnvironmentsEnvironmentUuidApiKeysHandler = defineHandler({
  param: z.object({ environmentUuid: z.uuid() }),
  query: z.object({ display_name: z.string().min(1).max(255).exactOptional() }),
  response: z.object({
    data: z.array(
      z.object({
        id: z.int().meta({ description: 'Numeric API-key ID.', examples: [456] }),
        uuid: z
          .uuid()
          .meta({
            description: 'API-key UUID.',
            examples: ['123e4567-e89b-12d3-a456-426614174001'],
          }),
        display_name: z.string().meta({ examples: ['provisioned-ci'] }),
        scopes: z.array(z.string()),
        last_used_at: z.iso.datetime({ offset: true }).nullable(),
        created_at: z.iso.datetime({ offset: true }),
      }),
    ),
  }),
})

export const postEnvironmentsEnvironmentUuidApiKeysHandler = defineHandler({
  param: z.object({ environmentUuid: z.uuid() }),
  json: z.strictObject({
    display_name: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description: 'Display name for the key. Must be unique within the environment.',
        examples: ['provisioned-ci'],
      }),
    scopes: z
      .array(z.string())
      .min(1)
      .meta({
        description:
          'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
        examples: [['environment:deploy']],
      })
      .exactOptional(),
  }),
  response: z.object({
    data: z.object({
      id: z.int().meta({ description: 'Numeric key ID.', examples: [456] }),
      uuid: z
        .uuid()
        .meta({
          description: 'API key UUID. Use this to delete the key later.',
          examples: ['123e4567-e89b-12d3-a456-426614174001'],
        }),
      display_name: z.string().meta({ examples: ['provisioned-ci'] }),
      scopes: z
        .array(z.string())
        .meta({
          description: 'Scopes granted to the key. `environment:*` when no scopes were specified.',
          examples: [['environment:deploy']],
        }),
      secret: z
        .string()
        .meta({ description: 'The API key secret. Store it now; it is not returned again.' }),
      created_at: z.iso.datetime({ offset: true }),
    }),
  }),
})

export const getEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler = defineHandler({
  param: z.object({ environmentUuid: z.uuid(), keyUuid: z.uuid() }),
  response: z.object({
    data: z.object({
      id: z.int().meta({ examples: [456] }),
      uuid: z.uuid().meta({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
      display_name: z.string().meta({ examples: ['provisioned-ci'] }),
      scopes: z.array(z.string()),
      secret: z.string().meta({ description: 'The Environment API-key secret.' }),
      last_used_at: z.iso.datetime({ offset: true }).nullable(),
      created_at: z.iso.datetime({ offset: true }),
    }),
  }),
})

export const deleteEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler = defineHandler({
  param: z.object({ environmentUuid: z.uuid(), keyUuid: z.uuid() }),
  response: z.object({ success: z.boolean().meta({ examples: [true] }) }),
})

export const patchEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler = defineHandler({
  param: z.object({ environmentUuid: z.uuid(), keyUuid: z.uuid() }),
  json: z
    .strictObject({
      display_name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description: 'New display name for the key. Must be unique within the environment.',
          examples: ['provisioned-ci'],
        })
        .exactOptional(),
      scopes: z
        .array(z.string())
        .min(1)
        .meta({
          description:
            "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
          examples: [['environment:deploy']],
        })
        .exactOptional(),
    })
    .refine((val) => Object.keys(val).length >= 1),
  response: z.object({
    data: z.object({
      id: z.int().meta({ examples: [456] }),
      uuid: z.uuid().meta({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
      display_name: z.string().meta({ examples: ['provisioned-ci'] }),
      scopes: z.array(z.string()).meta({ examples: [['environment:deploy']] }),
      last_used_at: z.iso.datetime({ offset: true }).nullable(),
      created_at: z.iso.datetime({ offset: true }),
    }),
  }),
})

export const getEnvironmentVariablesHandler = defineHandler({
  response: z.array(
    z.object({
      name: z
        .string()
        .meta({ description: 'The name of the environment variable', examples: ['MY_SECRET_KEY'] })
        .exactOptional(),
      value: z
        .string()
        .meta({
          description: 'The value of the environment variable',
          examples: ['SK_373892NSHFNCOWFO...'],
        })
        .exactOptional(),
    }),
  ),
})

export const postEnvironmentWebhookSigningKeyRotateHandler = defineHandler({
  json: z.strictObject({
    webhook_signing_key: z
      .uuid()
      .regex(
        /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
      )
      .meta({
        description:
          'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
        examples: ['8a27fe09-327c-43ec-8f75-b1f212904f45'],
      })
      .exactOptional(),
  }),
  response: z.object({
    data: z.object({
      webhook_signing_key: z
        .string()
        .meta({
          description: 'The new webhook signing key',
          examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
        }),
    }),
  }),
})

export const getProxyAnyPathHandler = defineHandler({
  param: z.object({ anyPath: z.string() }),
  query: z.object({ $ANY_QUERY_PARAMS: z.string() }),
  header: z.object({
    'connection-id': z.string(),
    'provider-config-key': z.string(),
    retries: z.string().exactOptional(),
    'retry-on': z.string().exactOptional(),
    'base-url-override': z.string().exactOptional(),
    decompress: z.string().exactOptional(),
    'nango-proxy-$any_header': z.string().exactOptional(),
  }),
})

export const putProxyAnyPathHandler = defineHandler({
  param: z.object({ anyPath: z.string() }),
  header: z.object({
    'connection-id': z.string(),
    'provider-config-key': z.string(),
    retries: z.string().exactOptional(),
    'base-url-override': z.string().exactOptional(),
    decompress: z.string().exactOptional(),
    'nango-proxy-$any_header': z.string().exactOptional(),
  }),
  json: z.object({ $ANY_BODY_PARAMS: z.string().exactOptional() }),
})

export const postProxyAnyPathHandler = defineHandler({
  param: z.object({ anyPath: z.string() }),
  header: z.object({
    'connection-id': z.string(),
    'provider-config-key': z.string(),
    retries: z.string().exactOptional(),
    'base-url-override': z.string().exactOptional(),
    decompress: z.string().exactOptional(),
    'nango-proxy-$any_header': z.string().exactOptional(),
  }),
  json: z.object({ $ANY_BODY_PARAMS: z.string().exactOptional() }),
})

export const deleteProxyAnyPathHandler = defineHandler({
  param: z.object({ anyPath: z.string() }),
  query: z.object({ $ANY_QUERY_PARAMS: z.string() }),
  header: z.object({
    'connection-id': z.string(),
    'provider-config-key': z.string(),
    retries: z.string().exactOptional(),
    'base-url-override': z.string().exactOptional(),
    decompress: z.string().exactOptional(),
    'nango-proxy-$any_header': z.string().exactOptional(),
  }),
})

export const patchProxyAnyPathHandler = defineHandler({
  param: z.object({ anyPath: z.string() }),
  header: z.object({
    'connection-id': z.string(),
    'provider-config-key': z.string(),
    retries: z.string().exactOptional(),
    'base-url-override': z.string().exactOptional(),
    decompress: z.string().exactOptional(),
    'nango-proxy-$any_header': z.string().exactOptional(),
  }),
  json: z.object({ $ANY_BODY_PARAMS: z.string().exactOptional() }),
})

export const postConnectSessionsHandler = defineHandler({
  json: ConnectSessionInputSchema,
  response: z.object({ data: ConnectSessionSchema }),
})

export const postConnectSessionsReconnectHandler = defineHandler({
  json: ConnectSessionReconnectInputSchema,
  response: z.object({ data: ConnectSessionSchema }),
})

export const getConnectSessionHandler = defineHandler({
  response: z.object({ data: ConnectSessionSchema }),
})

export const deleteConnectSessionHandler = defineHandler({})
