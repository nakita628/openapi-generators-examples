import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StdErrorSchema = v.pipe(
  v.partial(
    v.strictObject({
      error: v.strictObject({
        code: v.string(),
        message: v.optional(v.string()),
        errors: v.optional(v.array(v.object({}))),
      }),
    }),
  ),
  v.metadata({ ref: 'StdError' }),
)

export type StdError = v.InferOutput<typeof StdErrorSchema>

export const RunnableFunctionTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['action', 'sync', 'tool', 'function']),
    v.description(
      'Function type for code deployments and dry runs. The `action` value is deprecated; use `tool` for new tools.',
    ),
  ),
  v.metadata({ ref: 'RunnableFunctionType' }),
)

export type RunnableFunctionType = v.InferOutput<typeof RunnableFunctionTypeSchema>

export const FunctionAvailabilitySchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.nullable(v.number()),
        v.description(
          'Deployed function id. `null` for a Nango catalog tool and for a tool, which is identified by its `uuid`.',
        ),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the function is enabled. Always `true` for deprecated action definitions, including a deployed action whose stored configuration is disabled. Syncs, on-event functions, and tools report the stored value.',
        ),
      ),
      last_deployed: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('ISO-8601 timestamp. `null` for a Nango catalog tool.'),
      ),
      source: v.pipe(
        v.picklist(['catalog', 'standalone', 'repo', 'tools-catalog']),
        v.description(
          '`tools-catalog` is a Nango catalog tool that has not been deployed. `catalog`, `standalone`, and `repo` are deployed functions.',
        ),
      ),
    }),
    v.description(
      'Availability metadata attached to a listed function. Catalog tools have `id: null`, `last_deployed: null`, `enabled: true`, and `source: tools-catalog`. Deployed functions have an id and a `last_deployed` timestamp.',
    ),
  ),
  v.metadata({ ref: 'FunctionAvailability' }),
)

export type FunctionAvailability = v.InferOutput<typeof FunctionAvailabilitySchema>

export const NangoSyncFunctionSchema = v.pipe(
  v.object({
    name: v.string(),
    description: v.optional(v.string()),
    scopes: v.optional(v.array(v.string())),
    type: v.literal('sync'),
    input: v.optional(v.string()),
    returns: v.array(v.string()),
    json_schema: v.nullable(v.object({})),
    runs: v.pipe(v.nullable(v.string()), v.description('Schedule expression, e.g. `every day`.')),
    auto_start: v.boolean(),
    track_deletes: v.boolean(),
  }),
  v.metadata({ ref: 'NangoSyncFunction' }),
)

export type NangoSyncFunction = v.InferOutput<typeof NangoSyncFunctionSchema>

export const NangoActionFunctionSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.string(),
      description: v.optional(v.string()),
      scopes: v.optional(v.array(v.string())),
      type: v.literal('action'),
      input: v.optional(v.string()),
      returns: v.array(v.string()),
      json_schema: v.nullable(v.object({})),
    }),
    v.description(
      'Deprecated action definition format, also used by some catalog tools. Use createTool for new custom implementations.',
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'NangoActionFunction' }),
)

export type NangoActionFunction = v.InferOutput<typeof NangoActionFunctionSchema>

export const NangoOnEventFunctionSchema = v.pipe(
  v.object({
    name: v.string(),
    description: v.optional(v.string()),
    scopes: v.optional(v.array(v.string())),
    type: v.literal('on-event'),
    event: v.picklist([
      'post-connection-creation',
      'pre-connection-deletion',
      'validate-connection',
    ]),
  }),
  v.metadata({ ref: 'NangoOnEventFunction' }),
)

export type NangoOnEventFunction = v.InferOutput<typeof NangoOnEventFunctionSchema>

export const RequiredScopesSchema = v.pipe(
  v.union([
    v.pipe(
      v.strictObject({ all: v.pipe(v.array(v.string()), v.minLength(1)) }),
      v.description('Every listed scope is required.'),
    ),
    v.pipe(
      v.strictObject({ any: v.pipe(v.array(v.string()), v.minLength(1)) }),
      v.description('At least one listed scope is required.'),
    ),
    v.pipe(v.strictObject({ none: v.literal(true) }), v.description('No scopes are required.')),
  ]),
  v.metadata({ ref: 'RequiredScopes' }),
)

export type RequiredScopes = v.InferOutput<typeof RequiredScopesSchema>

export const FunctionMetaSchema = v.pipe(
  v.object({
    instructions: v.optional(
      v.pipe(v.string(), v.description('Guidance on when and how to call the tool. Tools only.')),
    ),
    required_scopes: v.optional(
      v.pipe(
        RequiredScopesSchema,
        v.description(
          "The provider scopes the function needs. Indicative; Nango doesn't enforce them. Absent when unknown.",
        ),
      ),
    ),
    tags: v.pipe(
      v.record(v.string(), v.union([v.string(), v.array(v.string())])),
      v.description(
        'Other tool tags, such as `read_only_hint`, `destructive_hint` and `idempotent_hint`. Empty for actions and syncs.',
      ),
    ),
  }),
  v.metadata({ ref: 'FunctionMeta' }),
)

export type FunctionMeta = v.InferOutput<typeof FunctionMetaSchema>

export const NangoToolFunctionSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.string(),
      type: v.literal('tool'),
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      integration_id: v.string(),
      provider: v.string(),
      description: v.string(),
      input_json_schema: v.pipe(
        v.nullable(v.object({})),
        v.description(
          'Input JSON Schema with its referenced definitions, or null when absent or unresolved.',
        ),
      ),
      output_json_schema: v.pipe(
        v.nullable(v.object({})),
        v.description(
          'Output JSON Schema with its referenced definitions, or null when absent or unresolved.',
        ),
      ),
      meta: FunctionMetaSchema,
    }),
    v.description('An HTTP-triggered function with resolved input and output schemas.'),
  ),
  v.metadata({ ref: 'NangoToolFunction' }),
)

export type NangoToolFunction = v.InferOutput<typeof NangoToolFunctionSchema>

export const ProviderTemplateToolFunctionSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.string(),
      type: v.literal('tool'),
      description: v.string(),
      scopes: v.optional(v.array(v.string())),
      input_json_schema: v.pipe(
        v.nullable(v.object({})),
        v.description(
          'Input JSON Schema with its referenced definitions, or null when absent or unresolved.',
        ),
      ),
      output_json_schema: v.pipe(
        v.nullable(v.object({})),
        v.description(
          'Output JSON Schema with its referenced definitions, or null when absent or unresolved.',
        ),
      ),
    }),
    v.description('A catalog tool definition.'),
  ),
  v.metadata({ ref: 'ProviderTemplateToolFunction' }),
)

export type ProviderTemplateToolFunction = v.InferOutput<typeof ProviderTemplateToolFunctionSchema>

export const CatalogProviderSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The provider slug. Pass it as `provider` when you create an integration.'),
    ),
    display_name: v.string(),
    categories: v.array(v.string()),
    auth_mode: v.pipe(
      v.string(),
      v.description('How end users authenticate with this API, for example `OAUTH2` or `API_KEY`'),
    ),
    logo_url: v.string(),
    docs: v.pipe(v.string(), v.description("The provider's page in the Nango docs")),
    docs_connect: v.pipe(
      v.nullable(v.string()),
      v.description('The guide for end users connecting their account'),
    ),
    setup_guide_url: v.pipe(
      v.nullable(v.string()),
      v.description('The guide for registering your own OAuth app with this API'),
    ),
    default_scopes: v.array(v.string()),
    setup: v.pipe(
      v.union([
        v.pipe(
          v.object({
            type: v.literal('nango-managed-app'),
            scopes: v.pipe(
              v.array(v.string()),
              v.description(
                "The scopes Nango's managed app requests. Compare them with a function's `meta.required_scopes`.",
              ),
            ),
          }),
          v.description(
            'You can create the integration right away with Nango\'s managed OAuth app, by passing `credentials: { "type": "NANGO_MANAGED" }` to `POST /integrations`. Registering your own OAuth app is optional.\n',
          ),
        ),
        v.pipe(
          v.object({ type: v.literal('none') }),
          v.description(
            'Nothing to set up. End users authorize or enter their own credentials in Connect.',
          ),
        ),
        v.pipe(
          v.object({ type: v.literal('required') }),
          v.description(
            'Register your own OAuth app or fill in required integration settings first. See `setup_guide_url` and `docs`.',
          ),
        ),
      ]),
      v.description(
        'What you need to do before you create the integration. `type` says which case applies.',
      ),
    ),
    function_counts: v.object({
      tool: v.pipe(v.pipe(v.number(), v.integer()), v.description('Prebuilt tools')),
      sync: v.pipe(v.pipe(v.number(), v.integer()), v.description('Prebuilt sync functions')),
    }),
  }),
  v.metadata({ ref: 'CatalogProvider' }),
)

export type CatalogProvider = v.InferOutput<typeof CatalogProviderSchema>

export const CatalogFunctionSchema = v.pipe(
  v.object({
    name: v.string(),
    type: v.pipe(
      v.picklist(['sync', 'tool']),
      v.description(
        'The function type. Tools are available on an integration as soon as you create it. Syncs run only after you deploy them with `POST /functions/deployments` (`type: template`).\n',
      ),
    ),
    description: v.nullable(v.string()),
    meta: FunctionMetaSchema,
  }),
  v.metadata({ ref: 'CatalogFunction' }),
)

export type CatalogFunction = v.InferOutput<typeof CatalogFunctionSchema>

export const CatalogFunctionDetailSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        CatalogFunctionSchema,
        v.object({
          type: v.literal('tool'),
          input_json_schema: v.pipe(
            v.nullable(v.object({})),
            v.description(
              'Input JSON Schema with its referenced definitions, or null when absent.',
            ),
          ),
          output_json_schema: v.pipe(
            v.nullable(v.object({})),
            v.description(
              'Output JSON Schema with its referenced definitions, or null when absent.',
            ),
          ),
        }),
      ]),
      v.intersect([
        CatalogFunctionSchema,
        v.object({
          type: v.literal('sync'),
          input: v.pipe(v.nullable(v.string()), v.description('The metadata model name')),
          returns: v.pipe(v.array(v.string()), v.description('The record model names')),
          json_schema: v.pipe(
            v.nullable(v.object({})),
            v.description('JSON Schema for the models'),
          ),
          runs: v.pipe(
            v.nullable(v.string()),
            v.description('Schedule expression, e.g. `every day`.'),
          ),
          auto_start: v.boolean(),
        }),
      ]),
    ]),
    v.description('A catalog function with its schemas. The extra fields depend on `type`.'),
  ),
  v.metadata({ ref: 'CatalogFunctionDetail' }),
)

export type CatalogFunctionDetail = v.InferOutput<typeof CatalogFunctionDetailSchema>

export const ProviderTemplateFunctionSchema = v.pipe(
  v.pipe(
    v.union([
      NangoSyncFunctionSchema,
      NangoActionFunctionSchema,
      ProviderTemplateToolFunctionSchema,
    ]),
    v.description('A sync template or catalog tool definition (no deployment metadata).'),
  ),
  v.metadata({ ref: 'ProviderTemplateFunction' }),
)

export type ProviderTemplateFunction = v.InferOutput<typeof ProviderTemplateFunctionSchema>

export const ListedNangoFunctionSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([NangoSyncFunctionSchema, FunctionAvailabilitySchema]),
      v.intersect([NangoActionFunctionSchema, FunctionAvailabilitySchema]),
      v.intersect([NangoOnEventFunctionSchema, FunctionAvailabilitySchema]),
      v.intersect([NangoToolFunctionSchema, FunctionAvailabilitySchema]),
    ]),
    v.description(
      'A listed function (sync, deprecated action, on-event, or tool) merged with its availability metadata.',
    ),
  ),
  v.metadata({ ref: 'ListedNangoFunction' }),
)

export type ListedNangoFunction = v.InferOutput<typeof ListedNangoFunctionSchema>

export const FunctionCompileRequestSchema = v.pipe(
  v.strictObject({
    code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The TypeScript source code for the function.'),
    ),
  }),
  v.metadata({ ref: 'FunctionCompileRequest' }),
)

export type FunctionCompileRequest = v.InferOutput<typeof FunctionCompileRequestSchema>

export const FunctionCompileResponseSchema = v.pipe(
  v.strictObject({
    bundle_size_bytes: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bundled_js: v.pipe(v.string(), v.description('The bundled JavaScript output.')),
    compiled_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'FunctionCompileResponse' }),
)

export type FunctionCompileResponse = v.InferOutput<typeof FunctionCompileResponseSchema>

export const FunctionDryrunRequestSchema = v.pipe(
  v.strictObject({
    integration_id: v.pipe(
      v.string(),
      v.description('The integration ID (unique_key) that you created in Nango.'),
    ),
    function_type: RunnableFunctionTypeSchema,
    code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The TypeScript source code for the function.'),
    ),
    connection_id: v.pipe(v.string(), v.description('The connection ID to use for the dry run.')),
    input: v.optional(
      v.pipe(v.any(), v.description('Optional JSON input payload passed to the function.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.any(),
        v.description('Optional metadata available to the function during the dry run.'),
      ),
    ),
    checkpoint: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Optional checkpoint payload available to sync functions during the dry run.',
        ),
      ),
    ),
    last_sync_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Optional last sync date available to sync functions during the dry run.'),
      ),
    ),
  }),
  v.metadata({ ref: 'FunctionDryrunRequest' }),
)

export type FunctionDryrunRequest = v.InferOutput<typeof FunctionDryrunRequestSchema>

export const FunctionDryrunStatusSchema = v.pipe(
  v.picklist(['waiting', 'running', 'success', 'failed']),
  v.metadata({ ref: 'FunctionDryrunStatus' }),
)

export type FunctionDryrunStatus = v.InferOutput<typeof FunctionDryrunStatusSchema>

export const FunctionDryrunCreateResponseSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    status: v.picklist(['waiting', 'running']),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'FunctionDryrunCreateResponse' }),
)

export type FunctionDryrunCreateResponse = v.InferOutput<typeof FunctionDryrunCreateResponseSchema>

export const FunctionDryrunResponseSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    status: FunctionDryrunStatusSchema,
    integration_id: v.string(),
    function_type: RunnableFunctionTypeSchema,
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    started_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completed_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    duration_ms: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
    output: v.optional(v.pipe(v.string(), v.description('Dry run command output.'))),
    result: v.optional(
      v.pipe(v.any(), v.description('The function result, when the dry run emits one.')),
    ),
    error: v.optional(
      v.strictObject({
        code: v.string(),
        message: v.string(),
        payload: v.optional(v.pipe(v.any(), v.description('Optional error payload.'))),
      }),
    ),
  }),
  v.metadata({ ref: 'FunctionDryrunResponse' }),
)

export type FunctionDryrunResponse = v.InferOutput<typeof FunctionDryrunResponseSchema>

export const FunctionDeploymentCodeRequestSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.literal('function'), v.description('Deploy submitted function source code.')),
    integration_id: v.pipe(
      v.string(),
      v.description('The integration ID (unique_key) that you created in Nango.'),
    ),
    function_name: v.pipe(v.string(), v.description('The function name.')),
    function_type: RunnableFunctionTypeSchema,
    code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The TypeScript source code for the function.'),
    ),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional version tag for this deployment. Ignored for tools and functions.'),
      ),
    ),
    allow_destructive: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Allow overwriting an existing standalone function with the same name.'),
      ),
    ),
  }),
  v.metadata({ ref: 'FunctionDeploymentCodeRequest' }),
)

export type FunctionDeploymentCodeRequest = v.InferOutput<
  typeof FunctionDeploymentCodeRequestSchema
>

export const FunctionDeploymentTemplateRequestSchema = v.pipe(
  v.strictObject({
    type: v.pipe(
      v.literal('template'),
      v.description('Deploy a template from the provider catalog onto the integration.'),
    ),
    integration_id: v.pipe(
      v.string(),
      v.description('The integration ID (unique_key) that you created in Nango.'),
    ),
    template: v.pipe(
      v.string(),
      v.description(
        'The template name to deploy, as listed by `GET /providers/{provider}/templates`.',
      ),
    ),
    function_type: v.optional(v.picklist(['action', 'sync'])),
  }),
  v.metadata({ ref: 'FunctionDeploymentTemplateRequest' }),
)

export type FunctionDeploymentTemplateRequest = v.InferOutput<
  typeof FunctionDeploymentTemplateRequestSchema
>

export const FunctionDeploymentRequestSchema = v.pipe(
  v.union([
    v.intersect([FunctionDeploymentCodeRequestSchema, v.object({ type: v.literal('function') })]),
    v.intersect([
      FunctionDeploymentTemplateRequestSchema,
      v.object({ type: v.literal('template') }),
    ]),
  ]),
  v.metadata({ ref: 'FunctionDeploymentRequest' }),
)

export type FunctionDeploymentRequest = v.InferOutput<typeof FunctionDeploymentRequestSchema>

export const FunctionDeploymentResponseSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    status: v.pipe(
      v.picklist(['waiting', 'running', 'success', 'failed']),
      v.description(
        'The status of the function deployment. Poll `GET /functions/deployments/{id}` to get the final status.',
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'FunctionDeploymentResponse' }),
)

export type FunctionDeploymentResponse = v.InferOutput<typeof FunctionDeploymentResponseSchema>

export const FunctionDeploymentResultResponseSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    status: v.pipe(
      v.picklist(['waiting', 'running', 'success', 'failed']),
      v.description('The status of the function deployment.'),
    ),
    integration_id: v.pipe(
      v.string(),
      v.description('The integration ID (unique_key) that you created in Nango.'),
    ),
    function_name: v.pipe(v.string(), v.description('The function name.')),
    function_type: RunnableFunctionTypeSchema,
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    started_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completed_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    duration_ms: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
    deployed: v.optional(
      v.pipe(v.boolean(), v.description('Whether the deployment updated any functions.')),
    ),
    deployed_functions: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            name: v.string(),
            version: v.optional(
              v.pipe(v.string(), v.description('Only set for actions and syncs.')),
            ),
          }),
        ),
        v.description('Functions updated by the deployment.'),
      ),
    ),
    output: v.optional(v.pipe(v.string(), v.description('Deployment command output.'))),
    error: v.optional(
      v.strictObject({
        code: v.string(),
        message: v.string(),
        payload: v.optional(v.pipe(v.any(), v.description('Optional error payload.'))),
      }),
    ),
  }),
  v.metadata({ ref: 'FunctionDeploymentResultResponse' }),
)

export type FunctionDeploymentResultResponse = v.InferOutput<
  typeof FunctionDeploymentResultResponseSchema
>

export const TokenUrlObjectSchema = v.pipe(
  v.partial(
    v.strictObject({
      OAUTH1: v.string(),
      OAUTH2: v.string(),
      OAUTH2CC: v.string(),
      BASIC: v.string(),
      API_KEY: v.string(),
      APP_STORE: v.string(),
      CUSTOM: v.string(),
      APP: v.string(),
      NONE: v.string(),
    }),
  ),
  v.metadata({ ref: 'TokenUrlObject' }),
)

export type TokenUrlObject = v.InferOutput<typeof TokenUrlObjectSchema>

export const SimplifiedJSONSchemaSchema = v.pipe(
  v.strictObject({
    type: v.literal('string'),
    title: v.string(),
    description: v.string(),
    example: v.optional(v.string()),
    pattern: v.optional(v.string()),
    format: v.optional(v.picklist(['hostname', 'uri', 'uuid', 'email'])),
    optional: v.optional(v.boolean()),
    order: v.optional(v.number()),
    default_value: v.optional(v.string()),
    hidden: v.optional(v.boolean()),
    prefix: v.optional(v.string()),
    suffix: v.optional(v.string()),
    doc_section: v.optional(v.string()),
    secret: v.optional(
      v.pipe(v.boolean(), v.description('The value is sensitive and is masked once saved.')),
    ),
    automated: v.optional(
      v.pipe(v.boolean(), v.description('The value is set by Nango, not entered by the user.')),
    ),
    enum: v.optional(v.array(v.string())),
    warnings: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Warning shown when the field is set to a given value, keyed by that value.'),
      ),
    ),
    visible_when: v.optional(
      v.pipe(
        v.object({ field: v.string(), equals: v.string() }),
        v.description(
          'Only show and validate this field when another field holds the given value.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SimplifiedJSONSchema' }),
)

export type SimplifiedJSONSchema = v.InferOutput<typeof SimplifiedJSONSchemaSchema>

export const BaseProviderSchema = v.pipe(
  v.strictObject({
    name: v.string(),
    display_name: v.string(),
    auth_mode: v.picklist([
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
    proxy: v.optional(
      v.strictObject({
        base_url: v.string(),
        headers: v.optional(v.object({})),
        query: v.optional(v.strictObject({ api_key: v.string() })),
        retry: v.optional(v.partial(v.object({ at: v.string(), after: v.string() }))),
        decompress: v.optional(v.boolean()),
        paginate: v.optional(v.any()),
        verification: v.optional(
          v.strictObject({
            method: v.string(),
            endpoint: v.string(),
            base_url_override: v.optional(v.string()),
            headers: v.optional(v.object({})),
          }),
        ),
      }),
    ),
    authorization_url: v.optional(v.string()),
    authorization_url_encode: v.optional(v.boolean()),
    access_token_url: v.optional(v.string()),
    token_url_encode: v.optional(v.boolean()),
    authorization_params: v.optional(v.object({})),
    scope_separator: v.optional(v.string()),
    default_scopes: v.optional(v.array(v.string())),
    token_url: v.optional(v.union([v.string(), TokenUrlObjectSchema])),
    token_params: v.optional(v.object({})),
    authorization_url_replacements: v.optional(v.object({})),
    authorization_url_fragment: v.optional(v.string()),
    redirect_uri_metadata: v.optional(v.array(v.string())),
    token_response_metadata: v.optional(v.array(v.string())),
    docs: v.string(),
    token_expiration_buffer: v.optional(v.number()),
    webhook_routing_script: v.optional(v.string()),
    webhook_user_defined_secret: v.optional(v.boolean()),
    post_connection_script: v.optional(v.string()),
    pre_connection_deletion_script: v.optional(v.string()),
    categories: v.optional(v.array(v.string())),
    connection_configuration: v.optional(v.array(v.string())),
    connection_config: v.optional(SimplifiedJSONSchemaSchema),
    credentials: v.optional(v.partial(v.object({ apiKey: SimplifiedJSONSchemaSchema }))),
    integration_config: v.optional(
      v.pipe(
        v.record(v.string(), SimplifiedJSONSchemaSchema),
        v.description(
          'Fields set on the integration (in `integration_config` on create or update) rather than on each connection, keyed by field name.\n',
        ),
      ),
    ),
    client_registration: v.optional(
      v.pipe(
        v.picklist(['dynamic', 'static', 'cimd']),
        v.description(
          'MCP_OAUTH2 providers only. How the OAuth client is registered: `static` requires `client_id` and `client_secret` in the integration credentials; `dynamic` and `cimd` are registered by Nango.\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'BaseProvider' }),
)

export type BaseProvider = v.InferOutput<typeof BaseProviderSchema>

export const ProviderOAuth2Schema = v.pipe(
  v.strictObject({
    auth_mode: v.picklist(['OAUTH2', 'CUSTOM']),
    token_params: v.optional(
      v.partial(
        v.strictObject({ grant_type: v.picklist(['authorization_code', 'client_credentials']) }),
      ),
    ),
    disable_pkce: v.optional(v.boolean()),
    refresh_params: v.optional(v.strictObject({ grant_type: v.literal('refresh_token') })),
    authorization_method: v.optional(v.picklist(['body', 'header'])),
    body_format: v.optional(v.picklist(['form', 'json'])),
    refresh_url: v.optional(v.string()),
    expires_in_unit: v.optional(v.literal('milliseconds')),
    token_request_auth_method: v.optional(
      v.picklist(['basic', 'custom', 'private_key_jwt', 'none']),
    ),
  }),
  v.metadata({ ref: 'ProviderOAuth2' }),
)

export type ProviderOAuth2 = v.InferOutput<typeof ProviderOAuth2Schema>

export const ProviderOAuth1Schema = v.pipe(
  v.strictObject({
    auth_mode: v.literal('OAUTH1'),
    request_url: v.string(),
    request_params: v.optional(v.object({})),
    request_http_method: v.optional(v.picklist(['GET', 'PUT', 'POST'])),
    token_http_method: v.optional(v.picklist(['GET', 'PUT', 'POST'])),
    signature_method: v.picklist(['HMAC-SHA1', 'RSA-SHA1', 'PLAINTEXT']),
  }),
  v.metadata({ ref: 'ProviderOAuth1' }),
)

export type ProviderOAuth1 = v.InferOutput<typeof ProviderOAuth1Schema>

export const ProviderSchema = v.pipe(
  v.union([BaseProviderSchema, ProviderOAuth1Schema, ProviderOAuth2Schema]),
  v.metadata({ ref: 'Provider' }),
)

export type Provider = v.InferOutput<typeof ProviderSchema>

export const IntegrationSchema = v.pipe(
  v.strictObject({
    unique_key: v.pipe(v.string(), v.description('The integration ID that you created in Nango.')),
    display_name: v.pipe(v.string(), v.description('The provider display name.')),
    provider: v.pipe(v.string(), v.description('The Nango API Configuration.')),
    logo: v.optional(
      v.pipe(v.string(), v.description('Absolute path to the logo of this integration (svg)')),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When it was created'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last time it was updated'),
    ),
    forward_webhooks: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether webhooks received from this integration's provider are forwarded to your backend.",
        ),
      ),
    ),
    missing_fields: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Credential fields the integration is missing, e.g. `oauth_client_id`. Empty when the integration is fully configured, when it uses Nango-provided credentials, or when the auth mode collects everything at connection time. Field names only, never values.\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Integration' }),
)

export type Integration = v.InferOutput<typeof IntegrationSchema>

export const IntegrationCredentialsSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        type: v.picklist(['OAUTH1', 'OAUTH2', 'TBA']),
        client_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        client_secret: v.pipe(v.string(), v.minCodePoints(1)),
        scopes: v.optional(
          v.union([
            v.pipe(v.string(), v.regex(/^[0-9a-zA-Z:\/_.-]+(,[0-9a-zA-Z:\/_.-]+)*$/)),
            v.null(),
          ]),
        ),
        webhook_secret: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()])),
      }),
      v.object({
        type: v.literal('APP'),
        app_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        app_link: v.pipe(v.string(), v.minCodePoints(1)),
        private_key: v.pipe(
          v.string(),
          v.regex(/^-----BEGIN RSA PRIVATE KEY----.*-----END RSA PRIVATE KEY-----$/),
        ),
      }),
      v.object({
        type: v.literal('CUSTOM'),
        client_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        client_secret: v.pipe(v.string(), v.minCodePoints(1)),
        app_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        app_link: v.pipe(v.string(), v.minCodePoints(1)),
        private_key: v.pipe(
          v.string(),
          v.regex(/^-----BEGIN RSA PRIVATE KEY----.*-----END RSA PRIVATE KEY-----$/),
        ),
      }),
      v.object({
        type: v.literal('MCP_OAUTH2_GENERIC'),
        client_name: v.optional(
          v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)), v.null()]),
        ),
        client_uri: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()])),
        client_logo_uri: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()])),
      }),
      v.object({
        type: v.literal('MCP_OAUTH2'),
        client_id: v.optional(
          v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)), v.null()]),
        ),
        client_secret: v.optional(v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()])),
        scopes: v.optional(
          v.union([
            v.pipe(v.string(), v.regex(/^(?:[0-9a-zA-Z:\/_.*-]+([, ]+[0-9a-zA-Z:\/_.*-]+)*)?$/)),
            v.null(),
          ]),
        ),
      }),
    ]),
    v.description(
      'Integration credentials schema for different authentication types, as returned in API responses (fields may be null).',
    ),
  ),
  v.metadata({ ref: 'IntegrationCredentials' }),
)

export type IntegrationCredentials = v.InferOutput<typeof IntegrationCredentialsSchema>

export const IntegrationCredentialsWithConfigSchema = v.pipe(
  v.pipe(
    v.union([
      IntegrationCredentialsSchema,
      v.object({
        type: v.literal('INTEGRATION_CONFIG'),
        auth_mode: v.pipe(
          v.string(),
          v.description("The provider's actual auth mode (e.g. AWS_SIGV4, TWO_STEP, API_KEY)."),
        ),
        integration_config: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            "The provider's `integration_config` values, keyed by the fields it declares.",
          ),
        ),
      }),
    ]),
    v.description(
      "Same as IntegrationCredentials, plus the shape returned for providers that declare an `integration_config` schema (e.g. aws-sigv4, epic, private-api-generic), alongside or instead of fixed credential fields. This variant is response-only -- it can't be submitted on create or update.\n",
    ),
  ),
  v.metadata({ ref: 'IntegrationCredentialsWithConfig' }),
)

export type IntegrationCredentialsWithConfig = v.InferOutput<
  typeof IntegrationCredentialsWithConfigSchema
>

export const IntegrationFullSchema = v.pipe(
  v.intersect([
    IntegrationSchema,
    v.partial(
      v.strictObject({
        webhook_url: v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Configure your integration webhooks to point to this URL'),
        ),
        credentials: v.union([IntegrationCredentialsWithConfigSchema, v.null()]),
      }),
    ),
  ]),
  v.metadata({ ref: 'IntegrationFull' }),
)

export type IntegrationFull = v.InferOutput<typeof IntegrationFullSchema>

export const TagsSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(255))),
    v.description('Connection tags (key/value strings). Keys are normalized to lowercase.'),
  ),
  v.metadata({ ref: 'Tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const EndUserSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Uniquely identifies the end user.'),
        v.metadata({ deprecated: true }),
      ),
      email: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      display_name: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(64))),
          v.description(
            'Tags associated with the end user. Only accepts strings values, up to 64 keys.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
    }),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'EndUser' }),
)

export type EndUser = v.InferOutput<typeof EndUserSchema>

export const ConnectSessionInputSchema = v.pipe(
  v.partial(
    v.object({
      tags: TagsSchema,
      end_user: v.pipe(
        EndUserSchema,
        v.description('Deprecated, use tags instead'),
        v.metadata({ deprecated: true }),
      ),
      organization: v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('Uniquely identifies the organization the end user belongs to'),
          ),
          display_name: v.optional(v.string()),
        }),
        v.description('Deprecated, use tags instead'),
        v.metadata({ deprecated: true }),
      ),
      allowed_integrations: v.pipe(
        v.array(v.string()),
        v.description('Filters which integrations the end user can interact with'),
      ),
      integrations_config_defaults: v.record(
        v.string(),
        v.pipe(
          v.partial(
            v.strictObject({
              user_scopes: v.pipe(v.string(), v.description('User scopes (for Slack only)')),
              authorization_params: v.pipe(
                v.any(),
                v.description('Query params passed to the OAuth flow (for OAuth2 only)'),
              ),
              connection_config: v.partial(
                v.looseObject({
                  oauth_scopes_override: v.pipe(v.string(), v.description('Override oauth scopes')),
                  oauth_client_id_override: v.pipe(
                    v.string(),
                    v.description(
                      'Set to empty string to allow end-users to provide their own OAuth client ID in Connect UI',
                    ),
                  ),
                  oauth_client_secret_override: v.pipe(
                    v.string(),
                    v.description(
                      'Set to empty string to allow end-users to provide their own OAuth client secret in Connect UI',
                    ),
                  ),
                }),
              ),
            }),
          ),
          v.description('the unique name of an integration'),
        ),
      ),
      overrides: v.record(
        v.string(),
        v.pipe(
          v.partial(
            v.strictObject({
              docs_connect: v.pipe(
                v.string(),
                v.description('Override the url of the docs we point to in the connect flow'),
              ),
            }),
          ),
          v.description('The unique name of an integration'),
        ),
      ),
      webhook_url_override: v.pipe(
        v.string(),
        v.description(
          "Override the environment's webhook URLs for the connection created by this session. When set, that connection's webhooks are sent only to this URL (the environment's primary and secondary URLs are bypassed).",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ConnectSessionInput' }),
)

export type ConnectSessionInput = v.InferOutput<typeof ConnectSessionInputSchema>

export const ConnectSessionReconnectInputSchema = v.pipe(
  v.object({
    connection_id: v.string(),
    integration_id: v.string(),
    tags: v.optional(TagsSchema),
    end_user: v.optional(v.unknown()),
    organization: v.optional(v.unknown()),
    integrations_config_defaults: v.optional(v.unknown()),
    overrides: v.optional(v.unknown()),
    webhook_url_override: v.optional(v.unknown()),
  }),
  v.metadata({ ref: 'ConnectSessionReconnectInput' }),
)

export type ConnectSessionReconnectInput = v.InferOutput<typeof ConnectSessionReconnectInputSchema>

export const ConnectSessionSchema = v.pipe(
  v.object({
    token: v.pipe(v.string(), v.description('The connect session token')),
    connect_link: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL to directly connect the user to the integration. This can be used as a magic link.',
        ),
      ),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the token expires'),
    ),
    browser_binding_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Value for the `nango_connect_session_binding` cookie. Returned only by `POST /connect/sessions` and `POST /connect/sessions/reconnect`, and absent when the instance has no signing key. Set it as an HttpOnly cookie on the Nango host so the session is bound to that browser. Only enforced on self-hosted instances that enable connect session browser binding.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ConnectSession' }),
)

export type ConnectSession = v.InferOutput<typeof ConnectSessionSchema>

export const OAuth1CredentialsSchema = v.pipe(
  v.strictObject({
    oauth_token: v.string(),
    oauth_token_secret: v.string(),
    type: v.literal('OAUTH1'),
  }),
  v.metadata({ ref: 'OAuth1Credentials' }),
)

export type OAuth1Credentials = v.InferOutput<typeof OAuth1CredentialsSchema>

export const OAuth1CredentialsWithRawSchema = v.pipe(
  v.intersect([OAuth1CredentialsSchema, v.strictObject({ raw: v.object({}) })]),
  v.metadata({ ref: 'OAuth1CredentialsWithRaw' }),
)

export type OAuth1CredentialsWithRaw = v.InferOutput<typeof OAuth1CredentialsWithRawSchema>

export const OAuth2CredentialsSchema = v.pipe(
  v.strictObject({
    access_token: v.string(),
    config_override: v.optional(
      v.partial(v.strictObject({ client_id: v.string(), client_secret: v.string() })),
    ),
    expires_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    refresh_token: v.optional(v.string()),
    type: v.literal('OAUTH2'),
  }),
  v.metadata({ ref: 'OAuth2Credentials' }),
)

export type OAuth2Credentials = v.InferOutput<typeof OAuth2CredentialsSchema>

export const OAuth2CredentialsWithRawSchema = v.pipe(
  v.intersect([OAuth2CredentialsSchema, v.strictObject({ raw: v.object({}) })]),
  v.metadata({ ref: 'OAuth2CredentialsWithRaw' }),
)

export type OAuth2CredentialsWithRaw = v.InferOutput<typeof OAuth2CredentialsWithRawSchema>

export const BasicApiCredentialsSchema = v.pipe(
  v.strictObject({ password: v.string(), type: v.literal('BASIC'), username: v.string() }),
  v.metadata({ ref: 'BasicApiCredentials' }),
)

export type BasicApiCredentials = v.InferOutput<typeof BasicApiCredentialsSchema>

export const ApiKeyCredentialsSchema = v.pipe(
  v.strictObject({ apiKey: v.string(), type: v.literal('API_KEY') }),
  v.metadata({ ref: 'ApiKeyCredentials' }),
)

export type ApiKeyCredentials = v.InferOutput<typeof ApiKeyCredentialsSchema>

export const AppCredentialsSchema = v.pipe(
  v.strictObject({
    access_token: v.string(),
    expires_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    raw: v.object({}),
    type: v.literal('APP'),
  }),
  v.metadata({ ref: 'AppCredentials' }),
)

export type AppCredentials = v.InferOutput<typeof AppCredentialsSchema>

export const JwtCredentialsSchema = v.pipe(
  v.strictObject({
    expires_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    issuerId: v.optional(v.string()),
    privateKey: v.union([v.strictObject({ id: v.string(), secret: v.string() }), v.string()]),
    privateKeyId: v.optional(v.string()),
    token: v.optional(v.string()),
    type: v.literal('JWT'),
  }),
  v.metadata({ ref: 'JwtCredentials' }),
)

export type JwtCredentials = v.InferOutput<typeof JwtCredentialsSchema>

export const OAuth2ClientCredentialsSchema = v.pipe(
  v.strictObject({
    client_id: v.string(),
    client_secret: v.string(),
    expires_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    token: v.string(),
    type: v.literal('OAUTH2_CC'),
  }),
  v.metadata({ ref: 'OAuth2ClientCredentials' }),
)

export type OAuth2ClientCredentials = v.InferOutput<typeof OAuth2ClientCredentialsSchema>

export const OAuth2ClientCredentialsWithRawSchema = v.pipe(
  v.intersect([OAuth2ClientCredentialsSchema, v.strictObject({ raw: v.object({}) })]),
  v.metadata({ ref: 'OAuth2ClientCredentialsWithRaw' }),
)

export type OAuth2ClientCredentialsWithRaw = v.InferOutput<
  typeof OAuth2ClientCredentialsWithRawSchema
>

export const AppStoreCredentialsSchema = v.pipe(
  v.strictObject({
    access_token: v.string(),
    expires_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    private_key: v.string(),
    type: v.optional(v.literal('APP_STORE')),
  }),
  v.metadata({ ref: 'AppStoreCredentials' }),
)

export type AppStoreCredentials = v.InferOutput<typeof AppStoreCredentialsSchema>

export const AppStoreCredentialsWithRawSchema = v.pipe(
  v.intersect([AppStoreCredentialsSchema, v.strictObject({ raw: v.object({}) })]),
  v.metadata({ ref: 'AppStoreCredentialsWithRaw' }),
)

export type AppStoreCredentialsWithRaw = v.InferOutput<typeof AppStoreCredentialsWithRawSchema>

export const UnauthCredentialsSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'UnauthCredentials' }),
)

export type UnauthCredentials = v.InferOutput<typeof UnauthCredentialsSchema>

export const CustomCredentialsSchema = v.pipe(
  v.strictObject({ raw: v.object({}), type: v.literal('CUSTOM') }),
  v.metadata({ ref: 'CustomCredentials' }),
)

export type CustomCredentials = v.InferOutput<typeof CustomCredentialsSchema>

export const TbaCredentialsSchema = v.pipe(
  v.strictObject({
    config_override: v.partial(
      v.strictObject({ client_id: v.string(), client_secret: v.string() }),
    ),
    token_id: v.string(),
    token_secret: v.string(),
    type: v.literal('TBA'),
  }),
  v.metadata({ ref: 'TbaCredentials' }),
)

export type TbaCredentials = v.InferOutput<typeof TbaCredentialsSchema>

export const BillCredentialsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      dev_key: v.string(),
      expires_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      organization_id: v.string(),
      password: v.string(),
      session_id: v.optional(v.string()),
      type: v.literal('BILL'),
      user_id: v.optional(v.string()),
      username: v.string(),
    }),
    v.check((input) => ['raw'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'BillCredentials' }),
)

export type BillCredentials = v.InferOutput<typeof BillCredentialsSchema>

export const BillCredentialsWithRawSchema = v.pipe(
  v.intersect([BillCredentialsSchema, v.strictObject({ raw: v.object({}) })]),
  v.metadata({ ref: 'BillCredentialsWithRaw' }),
)

export type BillCredentialsWithRaw = v.InferOutput<typeof BillCredentialsWithRawSchema>

export const TwoStepCredentialsSchema = v.pipe(
  v.strictObject({
    expires_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    raw: v.object({}),
    token: v.optional(v.string()),
    type: v.literal('TWO_STEP'),
  }),
  v.metadata({ ref: 'TwoStepCredentials' }),
)

export type TwoStepCredentials = v.InferOutput<typeof TwoStepCredentialsSchema>

export const SignatureCredentialsSchema = v.pipe(
  v.strictObject({
    expires_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    password: v.string(),
    token: v.optional(v.string()),
    type: v.literal('SIGNATURE'),
    username: v.string(),
  }),
  v.metadata({ ref: 'SignatureCredentials' }),
)

export type SignatureCredentials = v.InferOutput<typeof SignatureCredentialsSchema>

export const AllAuthCredentialsSchema = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'AllAuthCredentials' }),
)

export type AllAuthCredentials = v.InferOutput<typeof AllAuthCredentialsSchema>

export const UnauthCredentialsWithTypeSchema = v.pipe(
  v.strictObject({ type: v.literal('NONE') }),
  v.metadata({ ref: 'UnauthCredentialsWithType' }),
)

export type UnauthCredentialsWithType = v.InferOutput<typeof UnauthCredentialsWithTypeSchema>

export const ConnectionEndUserSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Uniquely identifies the end user.'),
        v.metadata({ deprecated: true }),
      ),
      email: v.optional(v.pipe(v.union([v.string(), v.null()]), v.metadata({ deprecated: true }))),
      display_name: v.optional(
        v.pipe(v.union([v.string(), v.null()]), v.metadata({ deprecated: true })),
      ),
      tags: v.optional(
        v.pipe(
          v.any(),
          v.description(
            'Tags associated with the end user. Only accepts strings values, up to 64 keys.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      organization: v.optional(
        v.pipe(
          v.union([
            v.object({
              id: v.pipe(
                v.string(),
                v.description('Uniquely identifies the organization the end user belongs to'),
              ),
              display_name: v.optional(v.union([v.string(), v.null()])),
            }),
            v.null(),
          ]),
          v.metadata({ deprecated: true }),
        ),
      ),
    }),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'ConnectionEndUser' }),
)

export type ConnectionEndUser = v.InferOutput<typeof ConnectionEndUserSchema>

export const ConnectionErrorSchema = v.pipe(
  v.object({
    type: v.pipe(v.picklist(['auth', 'sync']), v.metadata({ examples: ['auth'] })),
    log_id: v.pipe(v.string(), v.metadata({ examples: ['VrnbtykXJFckCm3HP93t'] })),
  }),
  v.metadata({ ref: 'ConnectionError' }),
)

export type ConnectionError = v.InferOutput<typeof ConnectionErrorSchema>

export const ConnectionFullSchema = v.pipe(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    connection_id: v.string(),
    provider_config_key: v.string(),
    provider: v.string(),
    errors: v.array(ConnectionErrorSchema),
    end_user: v.optional(
      v.pipe(v.union([ConnectionEndUserSchema, v.null()]), v.metadata({ deprecated: true })),
    ),
    metadata: v.any(),
    connection_config: v.any(),
    tags: TagsSchema,
    created_at: v.string(),
    updated_at: v.string(),
    last_fetched_at: v.string(),
    credentials: AllAuthCredentialsSchema,
  }),
  v.metadata({ ref: 'ConnectionFull' }),
)

export type ConnectionFull = v.InferOutput<typeof ConnectionFullSchema>

type NangoModelFieldType = {
  array?: boolean | undefined
  dynamic?: boolean | undefined
  model?: boolean | undefined
  name: string
  optional?: boolean | undefined
  tsType?: boolean | undefined
  union?: boolean | undefined
  value: string | number | boolean | { [key: string]: unknown }
}

export const NangoModelFieldSchema: v.GenericSchema<NangoModelFieldType> = v.pipe(
  v.strictObject({
    array: v.optional(v.boolean()),
    dynamic: v.optional(v.boolean()),
    model: v.optional(v.boolean()),
    name: v.string(),
    optional: v.optional(v.boolean()),
    tsType: v.optional(v.boolean()),
    union: v.optional(v.boolean()),
    value: v.union([v.string(), v.number(), v.boolean(), v.any()]),
  }),
  v.metadata({ ref: 'NangoModelField' }),
)

export type NangoModelField = v.InferOutput<typeof NangoModelFieldSchema>

export const NangoModelSchema = v.pipe(
  v.strictObject({
    fields: v.array(NangoModelFieldSchema),
    isAnon: v.optional(v.boolean()),
    name: v.string(),
  }),
  v.metadata({ ref: 'NangoModel' }),
)

export type NangoModel = v.InferOutput<typeof NangoModelSchema>

export const IntegrationNangoManagedCredentialsInputSchema = v.pipe(
  v.pipe(
    v.strictObject({ type: v.literal('NANGO_MANAGED') }),
    v.description(
      "Uses a Nango-managed developer app instead of your own credentials. Only available when creating an integration for an `OAUTH1`, `OAUTH2`, or `APP` provider that Nango has a managed app for. Can't be combined with `integration_config` or `custom`, and the credentials can't be edited afterwards.\n",
    ),
  ),
  v.metadata({ ref: 'IntegrationNangoManagedCredentialsInput' }),
)

export type IntegrationNangoManagedCredentialsInput = v.InferOutput<
  typeof IntegrationNangoManagedCredentialsInputSchema
>

export const IntegrationCredentialsInputSchema = v.pipe(
  v.pipe(
    v.union([
      v.strictObject({
        type: v.picklist(['OAUTH1', 'OAUTH2', 'TBA']),
        client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        client_secret: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        scopes: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[0-9a-zA-Z:\/_.*-]+(,[0-9a-zA-Z:\/_.*-]+)*)?$/)),
        ),
        webhook_secret: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      }),
      v.strictObject({
        type: v.literal('APP'),
        app_id: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        app_link: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        private_key: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-----BEGIN RSA PRIVATE KEY----[\s\S]*-----END RSA PRIVATE KEY-----$/),
          ),
        ),
      }),
      v.strictObject({
        type: v.literal('CUSTOM'),
        client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        client_secret: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        app_id: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        app_link: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        private_key: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-----BEGIN RSA PRIVATE KEY----[\s\S]*-----END RSA PRIVATE KEY-----$/),
          ),
        ),
      }),
      v.strictObject({
        type: v.literal('MCP_OAUTH2_GENERIC'),
        client_name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        client_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A URL, or an empty string.'),
          ),
        ),
        client_logo_uri: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(255))),
      }),
      v.strictObject({
        type: v.literal('MCP_OAUTH2'),
        client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        client_secret: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        scopes: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[0-9a-zA-Z:\/_.*-]+([, ]+[0-9a-zA-Z:\/_.*-]+)*)?$/)),
        ),
      }),
    ]),
    v.description(
      'Integration credentials schema accepted in create/update request bodies. Only `type` is required: developer app credentials can be omitted at creation and supplied later, either with an update request or per connection at connection time. Fields left out of an update are kept as-is rather than cleared. MCP_OAUTH2 is the exception — static creation requires both client_id and client_secret, while dynamic and CIMD providers reject those fields because Nango manages them. Optional fields must not be null.\n',
    ),
  ),
  v.metadata({ ref: 'IntegrationCredentialsInput' }),
)

export type IntegrationCredentialsInput = v.InferOutput<typeof IntegrationCredentialsInputSchema>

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
