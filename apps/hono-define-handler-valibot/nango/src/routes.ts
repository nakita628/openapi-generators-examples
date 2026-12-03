import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StdErrorSchema = v.partial(
  v.strictObject({
    error: v.strictObject({
      code: v.string(),
      message: v.optional(v.string()),
      errors: v.optional(v.array(v.object({}))),
    }),
  }),
)

export type StdError = v.InferOutput<typeof StdErrorSchema>

export const RunnableFunctionTypeSchema = v.pipe(
  v.picklist(['action', 'sync', 'tool', 'function']),
  v.description(
    'Function type for code deployments and dry runs. The `action` value is deprecated; use `tool` for new tools.',
  ),
)

export type RunnableFunctionType = v.InferOutput<typeof RunnableFunctionTypeSchema>

export const FunctionAvailabilitySchema = v.pipe(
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
)

export type FunctionAvailability = v.InferOutput<typeof FunctionAvailabilitySchema>

export const NangoSyncFunctionSchema = v.object({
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
})

export type NangoSyncFunction = v.InferOutput<typeof NangoSyncFunctionSchema>

export const NangoActionFunctionSchema = v.pipe(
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
)

export type NangoActionFunction = v.InferOutput<typeof NangoActionFunctionSchema>

export const NangoOnEventFunctionSchema = v.object({
  name: v.string(),
  description: v.optional(v.string()),
  scopes: v.optional(v.array(v.string())),
  type: v.literal('on-event'),
  event: v.picklist(['post-connection-creation', 'pre-connection-deletion', 'validate-connection']),
})

export type NangoOnEventFunction = v.InferOutput<typeof NangoOnEventFunctionSchema>

export const RequiredScopesSchema = v.union([
  v.pipe(
    v.strictObject({ all: v.pipe(v.array(v.string()), v.minLength(1)) }),
    v.description('Every listed scope is required.'),
  ),
  v.pipe(
    v.strictObject({ any: v.pipe(v.array(v.string()), v.minLength(1)) }),
    v.description('At least one listed scope is required.'),
  ),
  v.pipe(v.strictObject({ none: v.literal(true) }), v.description('No scopes are required.')),
])

export type RequiredScopes = v.InferOutput<typeof RequiredScopesSchema>

export const FunctionMetaSchema = v.object({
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
})

export type FunctionMeta = v.InferOutput<typeof FunctionMetaSchema>

export const NangoToolFunctionSchema = v.pipe(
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
)

export type NangoToolFunction = v.InferOutput<typeof NangoToolFunctionSchema>

export const ProviderTemplateToolFunctionSchema = v.pipe(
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
)

export type ProviderTemplateToolFunction = v.InferOutput<typeof ProviderTemplateToolFunctionSchema>

export const CatalogProviderSchema = v.object({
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
})

export type CatalogProvider = v.InferOutput<typeof CatalogProviderSchema>

export const CatalogFunctionSchema = v.object({
  name: v.string(),
  type: v.pipe(
    v.picklist(['sync', 'tool']),
    v.description(
      'The function type. Tools are available on an integration as soon as you create it. Syncs run only after you deploy them with `POST /functions/deployments` (`type: template`).\n',
    ),
  ),
  description: v.nullable(v.string()),
  meta: FunctionMetaSchema,
})

export type CatalogFunction = v.InferOutput<typeof CatalogFunctionSchema>

export const CatalogFunctionDetailSchema = v.pipe(
  v.union([
    v.intersect([
      CatalogFunctionSchema,
      v.object({
        type: v.literal('tool'),
        input_json_schema: v.pipe(
          v.nullable(v.object({})),
          v.description('Input JSON Schema with its referenced definitions, or null when absent.'),
        ),
        output_json_schema: v.pipe(
          v.nullable(v.object({})),
          v.description('Output JSON Schema with its referenced definitions, or null when absent.'),
        ),
      }),
    ]),
    v.intersect([
      CatalogFunctionSchema,
      v.object({
        type: v.literal('sync'),
        input: v.pipe(v.nullable(v.string()), v.description('The metadata model name')),
        returns: v.pipe(v.array(v.string()), v.description('The record model names')),
        json_schema: v.pipe(v.nullable(v.object({})), v.description('JSON Schema for the models')),
        runs: v.pipe(
          v.nullable(v.string()),
          v.description('Schedule expression, e.g. `every day`.'),
        ),
        auto_start: v.boolean(),
      }),
    ]),
  ]),
  v.description('A catalog function with its schemas. The extra fields depend on `type`.'),
)

export type CatalogFunctionDetail = v.InferOutput<typeof CatalogFunctionDetailSchema>

export const ProviderTemplateFunctionSchema = v.pipe(
  v.union([NangoSyncFunctionSchema, NangoActionFunctionSchema, ProviderTemplateToolFunctionSchema]),
  v.description('A sync template or catalog tool definition (no deployment metadata).'),
)

export type ProviderTemplateFunction = v.InferOutput<typeof ProviderTemplateFunctionSchema>

export const ListedNangoFunctionSchema = v.pipe(
  v.union([
    v.intersect([NangoSyncFunctionSchema, FunctionAvailabilitySchema]),
    v.intersect([NangoActionFunctionSchema, FunctionAvailabilitySchema]),
    v.intersect([NangoOnEventFunctionSchema, FunctionAvailabilitySchema]),
    v.intersect([NangoToolFunctionSchema, FunctionAvailabilitySchema]),
  ]),
  v.description(
    'A listed function (sync, deprecated action, on-event, or tool) merged with its availability metadata.',
  ),
)

export type ListedNangoFunction = v.InferOutput<typeof ListedNangoFunctionSchema>

export const FunctionCompileRequestSchema = v.strictObject({
  code: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The TypeScript source code for the function.'),
  ),
})

export type FunctionCompileRequest = v.InferOutput<typeof FunctionCompileRequestSchema>

export const FunctionCompileResponseSchema = v.strictObject({
  bundle_size_bytes: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bundled_js: v.pipe(v.string(), v.description('The bundled JavaScript output.')),
  compiled_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type FunctionCompileResponse = v.InferOutput<typeof FunctionCompileResponseSchema>

export const FunctionDryrunRequestSchema = v.strictObject({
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
      v.description('Optional checkpoint payload available to sync functions during the dry run.'),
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
})

export type FunctionDryrunRequest = v.InferOutput<typeof FunctionDryrunRequestSchema>

export const FunctionDryrunStatusSchema = v.picklist(['waiting', 'running', 'success', 'failed'])

export type FunctionDryrunStatus = v.InferOutput<typeof FunctionDryrunStatusSchema>

export const FunctionDryrunCreateResponseSchema = v.strictObject({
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
})

export type FunctionDryrunCreateResponse = v.InferOutput<typeof FunctionDryrunCreateResponseSchema>

export const FunctionDryrunResponseSchema = v.strictObject({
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
})

export type FunctionDryrunResponse = v.InferOutput<typeof FunctionDryrunResponseSchema>

export const FunctionDeploymentCodeRequestSchema = v.strictObject({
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
})

export type FunctionDeploymentCodeRequest = v.InferOutput<
  typeof FunctionDeploymentCodeRequestSchema
>

export const FunctionDeploymentTemplateRequestSchema = v.strictObject({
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
})

export type FunctionDeploymentTemplateRequest = v.InferOutput<
  typeof FunctionDeploymentTemplateRequestSchema
>

export const FunctionDeploymentRequestSchema = v.union([
  v.intersect([FunctionDeploymentCodeRequestSchema, v.object({ type: v.literal('function') })]),
  v.intersect([FunctionDeploymentTemplateRequestSchema, v.object({ type: v.literal('template') })]),
])

export type FunctionDeploymentRequest = v.InferOutput<typeof FunctionDeploymentRequestSchema>

export const FunctionDeploymentResponseSchema = v.strictObject({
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
})

export type FunctionDeploymentResponse = v.InferOutput<typeof FunctionDeploymentResponseSchema>

export const FunctionDeploymentResultResponseSchema = v.strictObject({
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
          version: v.optional(v.pipe(v.string(), v.description('Only set for actions and syncs.'))),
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
})

export type FunctionDeploymentResultResponse = v.InferOutput<
  typeof FunctionDeploymentResultResponseSchema
>

export const TokenUrlObjectSchema = v.partial(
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
)

export type TokenUrlObject = v.InferOutput<typeof TokenUrlObjectSchema>

export const SimplifiedJSONSchemaSchema = v.strictObject({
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
      v.description('Only show and validate this field when another field holds the given value.'),
    ),
  ),
})

export type SimplifiedJSONSchema = v.InferOutput<typeof SimplifiedJSONSchemaSchema>

export const BaseProviderSchema = v.strictObject({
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
})

export type BaseProvider = v.InferOutput<typeof BaseProviderSchema>

export const ProviderOAuth2Schema = v.strictObject({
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
  token_request_auth_method: v.optional(v.picklist(['basic', 'custom', 'private_key_jwt', 'none'])),
})

export type ProviderOAuth2 = v.InferOutput<typeof ProviderOAuth2Schema>

export const ProviderOAuth1Schema = v.strictObject({
  auth_mode: v.literal('OAUTH1'),
  request_url: v.string(),
  request_params: v.optional(v.object({})),
  request_http_method: v.optional(v.picklist(['GET', 'PUT', 'POST'])),
  token_http_method: v.optional(v.picklist(['GET', 'PUT', 'POST'])),
  signature_method: v.picklist(['HMAC-SHA1', 'RSA-SHA1', 'PLAINTEXT']),
})

export type ProviderOAuth1 = v.InferOutput<typeof ProviderOAuth1Schema>

export const ProviderSchema = v.union([
  BaseProviderSchema,
  ProviderOAuth1Schema,
  ProviderOAuth2Schema,
])

export type Provider = v.InferOutput<typeof ProviderSchema>

export const IntegrationSchema = v.strictObject({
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
})

export type Integration = v.InferOutput<typeof IntegrationSchema>

export const IntegrationCredentialsSchema = v.pipe(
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
)

export type IntegrationCredentials = v.InferOutput<typeof IntegrationCredentialsSchema>

export const IntegrationCredentialsWithConfigSchema = v.pipe(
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
)

export type IntegrationCredentialsWithConfig = v.InferOutput<
  typeof IntegrationCredentialsWithConfigSchema
>

export const IntegrationFullSchema = v.intersect([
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
])

export type IntegrationFull = v.InferOutput<typeof IntegrationFullSchema>

export const TagsSchema = v.pipe(
  v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(255))),
  v.description('Connection tags (key/value strings). Keys are normalized to lowercase.'),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const EndUserSchema = v.pipe(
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
)

export type EndUser = v.InferOutput<typeof EndUserSchema>

export const ConnectSessionInputSchema = v.partial(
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
)

export type ConnectSessionInput = v.InferOutput<typeof ConnectSessionInputSchema>

export const ConnectSessionReconnectInputSchema = v.object({
  connection_id: v.string(),
  integration_id: v.string(),
  tags: v.optional(TagsSchema),
  end_user: v.optional(v.unknown()),
  organization: v.optional(v.unknown()),
  integrations_config_defaults: v.optional(v.unknown()),
  overrides: v.optional(v.unknown()),
  webhook_url_override: v.optional(v.unknown()),
})

export type ConnectSessionReconnectInput = v.InferOutput<typeof ConnectSessionReconnectInputSchema>

export const ConnectSessionSchema = v.object({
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
})

export type ConnectSession = v.InferOutput<typeof ConnectSessionSchema>

export const OAuth1CredentialsSchema = v.strictObject({
  oauth_token: v.string(),
  oauth_token_secret: v.string(),
  type: v.literal('OAUTH1'),
})

export type OAuth1Credentials = v.InferOutput<typeof OAuth1CredentialsSchema>

export const OAuth1CredentialsWithRawSchema = v.intersect([
  OAuth1CredentialsSchema,
  v.strictObject({ raw: v.object({}) }),
])

export type OAuth1CredentialsWithRaw = v.InferOutput<typeof OAuth1CredentialsWithRawSchema>

export const OAuth2CredentialsSchema = v.strictObject({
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
})

export type OAuth2Credentials = v.InferOutput<typeof OAuth2CredentialsSchema>

export const OAuth2CredentialsWithRawSchema = v.intersect([
  OAuth2CredentialsSchema,
  v.strictObject({ raw: v.object({}) }),
])

export type OAuth2CredentialsWithRaw = v.InferOutput<typeof OAuth2CredentialsWithRawSchema>

export const BasicApiCredentialsSchema = v.strictObject({
  password: v.string(),
  type: v.literal('BASIC'),
  username: v.string(),
})

export type BasicApiCredentials = v.InferOutput<typeof BasicApiCredentialsSchema>

export const ApiKeyCredentialsSchema = v.strictObject({
  apiKey: v.string(),
  type: v.literal('API_KEY'),
})

export type ApiKeyCredentials = v.InferOutput<typeof ApiKeyCredentialsSchema>

export const AppCredentialsSchema = v.strictObject({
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
})

export type AppCredentials = v.InferOutput<typeof AppCredentialsSchema>

export const JwtCredentialsSchema = v.strictObject({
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
})

export type JwtCredentials = v.InferOutput<typeof JwtCredentialsSchema>

export const OAuth2ClientCredentialsSchema = v.strictObject({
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
})

export type OAuth2ClientCredentials = v.InferOutput<typeof OAuth2ClientCredentialsSchema>

export const OAuth2ClientCredentialsWithRawSchema = v.intersect([
  OAuth2ClientCredentialsSchema,
  v.strictObject({ raw: v.object({}) }),
])

export type OAuth2ClientCredentialsWithRaw = v.InferOutput<
  typeof OAuth2ClientCredentialsWithRawSchema
>

export const AppStoreCredentialsSchema = v.strictObject({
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
})

export type AppStoreCredentials = v.InferOutput<typeof AppStoreCredentialsSchema>

export const AppStoreCredentialsWithRawSchema = v.intersect([
  AppStoreCredentialsSchema,
  v.strictObject({ raw: v.object({}) }),
])

export type AppStoreCredentialsWithRaw = v.InferOutput<typeof AppStoreCredentialsWithRawSchema>

export const UnauthCredentialsSchema = v.partial(v.strictObject({}))

export type UnauthCredentials = v.InferOutput<typeof UnauthCredentialsSchema>

export const CustomCredentialsSchema = v.strictObject({
  raw: v.object({}),
  type: v.literal('CUSTOM'),
})

export type CustomCredentials = v.InferOutput<typeof CustomCredentialsSchema>

export const TbaCredentialsSchema = v.strictObject({
  config_override: v.partial(v.strictObject({ client_id: v.string(), client_secret: v.string() })),
  token_id: v.string(),
  token_secret: v.string(),
  type: v.literal('TBA'),
})

export type TbaCredentials = v.InferOutput<typeof TbaCredentialsSchema>

export const BillCredentialsSchema = v.pipe(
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
)

export type BillCredentials = v.InferOutput<typeof BillCredentialsSchema>

export const BillCredentialsWithRawSchema = v.intersect([
  BillCredentialsSchema,
  v.strictObject({ raw: v.object({}) }),
])

export type BillCredentialsWithRaw = v.InferOutput<typeof BillCredentialsWithRawSchema>

export const TwoStepCredentialsSchema = v.strictObject({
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
})

export type TwoStepCredentials = v.InferOutput<typeof TwoStepCredentialsSchema>

export const SignatureCredentialsSchema = v.strictObject({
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
})

export type SignatureCredentials = v.InferOutput<typeof SignatureCredentialsSchema>

export const AllAuthCredentialsSchema = v.union([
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

export type AllAuthCredentials = v.InferOutput<typeof AllAuthCredentialsSchema>

export const UnauthCredentialsWithTypeSchema = v.strictObject({ type: v.literal('NONE') })

export type UnauthCredentialsWithType = v.InferOutput<typeof UnauthCredentialsWithTypeSchema>

export const ConnectionEndUserSchema = v.pipe(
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
)

export type ConnectionEndUser = v.InferOutput<typeof ConnectionEndUserSchema>

export const ConnectionErrorSchema = v.object({
  type: v.pipe(v.picklist(['auth', 'sync']), v.metadata({ examples: ['auth'] })),
  log_id: v.pipe(v.string(), v.metadata({ examples: ['VrnbtykXJFckCm3HP93t'] })),
})

export type ConnectionError = v.InferOutput<typeof ConnectionErrorSchema>

export const ConnectionFullSchema = v.object({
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
})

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

export const NangoModelFieldSchema: v.GenericSchema<NangoModelFieldType> = v.strictObject({
  array: v.optional(v.boolean()),
  dynamic: v.optional(v.boolean()),
  model: v.optional(v.boolean()),
  name: v.string(),
  optional: v.optional(v.boolean()),
  tsType: v.optional(v.boolean()),
  union: v.optional(v.boolean()),
  value: v.union([v.string(), v.number(), v.boolean(), v.any()]),
})

export type NangoModelField = v.InferOutput<typeof NangoModelFieldSchema>

export const NangoModelSchema = v.strictObject({
  fields: v.array(NangoModelFieldSchema),
  isAnon: v.optional(v.boolean()),
  name: v.string(),
})

export type NangoModel = v.InferOutput<typeof NangoModelSchema>

export const IntegrationNangoManagedCredentialsInputSchema = v.pipe(
  v.strictObject({ type: v.literal('NANGO_MANAGED') }),
  v.description(
    "Uses a Nango-managed developer app instead of your own credentials. Only available when creating an integration for an `OAUTH1`, `OAUTH2`, or `APP` provider that Nango has a managed app for. Can't be combined with `integration_config` or `custom`, and the credentials can't be edited afterwards.\n",
  ),
)

export type IntegrationNangoManagedCredentialsInput = v.InferOutput<
  typeof IntegrationNangoManagedCredentialsInputSchema
>

export const IntegrationCredentialsInputSchema = v.pipe(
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
  query: v.object({
    search: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.object({
    data: v.array(CatalogProviderSchema),
    pagination: v.object({
      total: v.pipe(v.number(), v.integer()),
      page: v.pipe(v.number(), v.integer()),
      limit: v.pipe(v.number(), v.integer()),
    }),
  }),
})

export const getCatalogProvidersProviderHandler = defineHandler({
  param: v.object({ provider: v.string() }),
  response: v.object({ data: CatalogProviderSchema }),
})

export const getCatalogProvidersProviderFunctionsHandler = defineHandler({
  param: v.object({ provider: v.string() }),
  query: v.object({
    type: v.optional(v.picklist(['sync', 'tool'])),
    search: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.object({
    data: v.array(CatalogFunctionSchema),
    pagination: v.object({
      total: v.pipe(v.number(), v.integer()),
      page: v.pipe(v.number(), v.integer()),
      limit: v.pipe(v.number(), v.integer()),
    }),
  }),
})

export const getCatalogProvidersProviderFunctionsNameHandler = defineHandler({
  param: v.object({ provider: v.string(), name: v.string() }),
  query: v.partial(v.object({ type: v.picklist(['sync', 'tool']) })),
  response: v.object({ data: CatalogFunctionDetailSchema }),
})

export const getProvidersHandler = defineHandler({
  response: v.object({ data: v.array(ProviderSchema) }),
})

export const getProvidersProviderHandler = defineHandler({
  param: v.object({ provider: v.string() }),
  response: v.object({ data: ProviderSchema }),
})

export const getProvidersProviderTemplatesHandler = defineHandler({
  param: v.object({ provider: v.string() }),
  response: v.object({ data: v.array(ProviderTemplateFunctionSchema) }),
})

export const getIntegrationsHandler = defineHandler({
  response: v.object({ data: v.array(IntegrationSchema) }),
})

export const postIntegrationsHandler = defineHandler({
  json: v.object({
    unique_key: v.pipe(
      v.string(),
      v.description(
        'A unique integration ID, which you will use in the other API calls to reference this integration.',
      ),
    ),
    provider: v.pipe(v.string(), v.description('The provider unique name.')),
    display_name: v.optional(v.pipe(v.string(), v.description('The integration display name.'))),
    forward_webhooks: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether to forward webhooks received for this integration. Defaults to true.',
        ),
      ),
    ),
    credentials: v.optional(
      v.pipe(
        v.union([IntegrationCredentialsInputSchema, IntegrationNangoManagedCredentialsInputSchema]),
        v.description(
          'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
        ),
      ),
    ),
    integration_config: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
        ),
      ),
    ),
    custom: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
        ),
      ),
    ),
  }),
  response: v.object({ data: IntegrationSchema }),
})

export const postIntegrationsQuickstartHandler = defineHandler({
  json: v.object({
    unique_key: v.pipe(
      v.string(),
      v.description(
        'A unique integration ID, which you will use in the other API calls to reference this integration.',
      ),
    ),
    provider: v.pipe(v.string(), v.description('The provider unique name.')),
    display_name: v.optional(v.pipe(v.string(), v.description('The integration display name.'))),
    forward_webhooks: v.optional(
      v.pipe(v.boolean(), v.description('Whether to forward webhooks for this integration.')),
    ),
  }),
  response: v.object({ data: IntegrationSchema }),
})

export const getIntegrationsUniqueKeyHandler = defineHandler({
  param: v.object({ uniqueKey: v.string() }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['webhook', 'credentials'])),
      ),
    }),
  ),
  response: v.object({ data: IntegrationFullSchema }),
})

export const deleteIntegrationsUniqueKeyHandler = defineHandler({
  param: v.object({ uniqueKey: v.string() }),
  response: v.object({ success: v.boolean() }),
})

export const patchIntegrationsUniqueKeyHandler = defineHandler({
  param: v.object({ uniqueKey: v.string() }),
  json: v.partial(
    v.object({
      unique_key: v.pipe(
        v.string(),
        v.description(
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
        ),
      ),
      display_name: v.pipe(v.string(), v.description('The integration display name.')),
      forward_webhooks: v.pipe(
        v.boolean(),
        v.description('Whether to forward webhooks received for this integration.'),
      ),
      credentials: v.pipe(
        IntegrationCredentialsInputSchema,
        v.description(
          'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
        ),
      ),
      integration_config: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
        ),
      ),
      custom: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
        ),
      ),
    }),
  ),
  response: v.object({ data: IntegrationSchema }),
})

export const getIntegrationsUniqueKeyFunctionsHandler = defineHandler({
  param: v.object({ uniqueKey: v.string() }),
  query: v.object({
    type: v.optional(v.picklist(['sync', 'on-event', 'tool'])),
    search: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.object({
    data: v.array(ListedNangoFunctionSchema),
    pagination: v.object({
      total: v.pipe(v.number(), v.integer()),
      page: v.pipe(v.number(), v.integer()),
      limit: v.pipe(v.number(), v.integer()),
    }),
  }),
})

export const getIntegrationsUniqueKeyFunctionsNameHandler = defineHandler({
  param: v.object({ uniqueKey: v.string(), name: v.string() }),
  query: v.partial(v.object({ type: v.picklist(['sync', 'on-event', 'tool']) })),
  response: v.object({ data: ListedNangoFunctionSchema }),
})

export const deleteIntegrationsUniqueKeyFunctionsNameHandler = defineHandler({
  param: v.object({ uniqueKey: v.string(), name: v.string() }),
  query: v.object({ type: v.picklist(['action', 'sync', 'tool', 'function']) }),
  response: v.object({ data: v.object({ success: v.boolean() }) }),
})

export const getIntegrationsUniqueKeyFunctionsNameCodeHandler = defineHandler({
  param: v.object({ uniqueKey: v.string(), name: v.string() }),
  query: v.partial(v.object({ type: v.picklist(['sync', 'on-event', 'tool']) })),
  response: v.object({
    type: v.pipe(
      v.picklist(['sync', 'action', 'on-event', 'tool']),
      v.description('The function type. `action` is deprecated.'),
    ),
    code: v.pipe(v.string(), v.description('The TypeScript source code of the function.')),
  }),
})

export const getConnectionHandler = defineHandler({
  query: v.partial(
    v.object({
      connectionId: v.string(),
      search: v.string(),
      endUserId: v.string(),
      endUserOrganizationId: v.string(),
      tags: TagsSchema,
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    connections: v.array(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The internal Nango ID used for the connection.'),
        ),
        connection_id: v.pipe(
          v.string(),
          v.description('The connection ID used to create the connection.'),
        ),
        provider: v.pipe(v.string(), v.description('The Nango API Configuration.')),
        provider_config_key: v.pipe(
          v.string(),
          v.description(
            'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
          ),
        ),
        created: v.pipe(v.string(), v.description('Connection creation date.')),
        metadata: v.pipe(
          v.union([v.object({}), v.null()]),
          v.description('Custom metadata attached to the connection'),
        ),
        tags: TagsSchema,
        errors: v.pipe(
          v.array(ConnectionErrorSchema),
          v.description(
            'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
          ),
        ),
        end_user: v.optional(
          v.pipe(v.union([ConnectionEndUserSchema, v.null()]), v.metadata({ deprecated: true })),
        ),
      }),
    ),
  }),
})

export const postConnectionHandler = defineHandler({
  json: v.object({
    connection_id: v.optional(
      v.pipe(v.string(), v.description('The connection ID used to create the connection.')),
    ),
    provider_config_key: v.pipe(
      v.string(),
      v.description('The integration ID that you created on Nango.'),
    ),
    access_token: v.optional(
      v.pipe(v.string(), v.description('(OAuth 2, required) Existing access token.')),
    ),
    refresh_token: v.optional(
      v.pipe(
        v.string(),
        v.description('(OAuth 2, optional) Pass the refresh token if you have it.'),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('(OAuth 2, optional) Safer and preferred.'),
      ),
    ),
    expires_in: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('(OAuth 2, optional) In seconds.')),
    ),
    no_expiration: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
        ),
      ),
    ),
    oauth_client_id_override: v.optional(
      v.pipe(
        v.string(),
        v.description("(OAuth2, optional) Override the integration's OAuth client id"),
      ),
    ),
    oauth_client_secret_override: v.optional(
      v.pipe(
        v.string(),
        v.description("(OAuth2, optional) Override the integration's OAuth client secret"),
      ),
    ),
    oauth_token: v.optional(
      v.pipe(
        v.string(),
        v.description('(OAuth 1, required) The client token to be attached to the connection.'),
      ),
    ),
    oauth_token_secret: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '(OAuth 1, required) The client token secret to be attached to the connection.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description('(OAuth, required for some APIs) Metadata to be attached to the connection.'),
      ),
    ),
    connection_config: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
        ),
      ),
    ),
    username: v.optional(
      v.pipe(
        v.string(),
        v.description('(Basic, required) username to be attached to the connection.'),
      ),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description('(Basic, required) password to be attached to the connection.'),
      ),
    ),
    api_key: v.optional(
      v.pipe(
        v.string(),
        v.description('(API Key, required) API key to be attached to the connection.'),
      ),
    ),
  }),
})

export const getConnectionConnectionIdHandler = defineHandler({
  param: v.object({ connectionId: v.string() }),
  query: v.object({
    provider_config_key: v.string(),
    force_refresh: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    refresh_token: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: ConnectionFullSchema,
})

export const deleteConnectionConnectionIdHandler = defineHandler({
  param: v.object({ connectionId: v.string() }),
  query: v.object({ provider_config_key: v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postConnectionMetadataHandler = defineHandler({
  json: v.object({
    connection_id: v.union([
      v.pipe(
        v.string(),
        v.description('The connection ID used to set the metadata on.'),
        v.metadata({ examples: ['connection-123'] }),
      ),
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
        v.description(
          'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
    ]),
    provider_config_key: v.pipe(
      v.string(),
      v.description('The integration ID used to create the connection (aka Unique Key).'),
    ),
    metadata: v.object({}),
  }),
  response: v.partial(
    v.object({
      connection_id: v.union([
        v.pipe(
          v.string(),
          v.description(
            'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
          ),
          v.metadata({ examples: ['connection-123'] }),
        ),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
          v.description(
            'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          ),
        ),
      ]),
      provider_config_key: v.pipe(
        v.string(),
        v.description('The integration ID used to create the connection (aka Unique Key).'),
      ),
      metadata: v.object({}),
    }),
  ),
})

export const patchConnectionMetadataHandler = defineHandler({
  json: v.object({
    connection_id: v.union([
      v.pipe(
        v.string(),
        v.description(
          'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
        ),
        v.metadata({ examples: ['connection-123'] }),
      ),
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
        v.description(
          'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
    ]),
    provider_config_key: v.pipe(
      v.string(),
      v.description('The integration ID used to create the connection (aka Unique Key).'),
    ),
    metadata: v.object({}),
  }),
  response: v.partial(
    v.object({
      connection_id: v.union([
        v.pipe(
          v.string(),
          v.description(
            'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
          ),
          v.metadata({ examples: ['connection-123'] }),
        ),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
          v.description(
            'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          ),
        ),
      ]),
      provider_config_key: v.pipe(
        v.string(),
        v.description('The integration ID used to create the connection (aka Unique Key).'),
      ),
      metadata: v.object({}),
    }),
  ),
})

export const postConnectionConnectionIdMetadataHandler = defineHandler({
  param: v.object({ connectionId: v.string() }),
  header: v.object({ 'provider-config-key': v.string() }),
  json: v.object({}),
})

export const patchConnectionConnectionIdMetadataHandler = defineHandler({
  param: v.object({ connectionId: v.string() }),
  header: v.object({ 'provider-config-key': v.string() }),
  json: v.object({}),
  response: v.object({}),
})

export const getConnectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      connectionId: v.string(),
      search: v.string(),
      endUserId: v.string(),
      endUserOrganizationId: v.string(),
      tags: TagsSchema,
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    connections: v.array(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The internal Nango ID used for the connection.'),
        ),
        connection_id: v.pipe(
          v.string(),
          v.description('The connection ID used to create the connection.'),
        ),
        provider: v.pipe(v.string(), v.description('The Nango API Configuration.')),
        provider_config_key: v.pipe(
          v.string(),
          v.description(
            'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
          ),
        ),
        created: v.pipe(v.string(), v.description('Connection creation date.')),
        metadata: v.pipe(
          v.union([v.object({}), v.null()]),
          v.description('Custom metadata attached to the connection'),
        ),
        tags: TagsSchema,
        errors: v.pipe(
          v.array(ConnectionErrorSchema),
          v.description(
            'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
          ),
        ),
        end_user: v.optional(
          v.pipe(v.union([ConnectionEndUserSchema, v.null()]), v.metadata({ deprecated: true })),
        ),
      }),
    ),
  }),
})

export const postConnectionsHandler = defineHandler({
  json: v.object({
    provider_config_key: v.pipe(
      v.string(),
      v.description('The integration ID that you created on Nango.'),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description('(OAuth, required for some APIs) Metadata to be attached to the connection.'),
      ),
    ),
    connection_id: v.optional(
      v.pipe(v.string(), v.description('The connection ID used to create the connection.')),
    ),
    connection_config: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
        ),
      ),
    ),
    credentials: v.pipe(
      v.union([
        OAuth1CredentialsSchema,
        OAuth2CredentialsSchema,
        BasicApiCredentialsSchema,
        ApiKeyCredentialsSchema,
        OAuth2ClientCredentialsSchema,
        UnauthCredentialsWithTypeSchema,
        TbaCredentialsSchema,
        v.strictObject({ type: v.literal('APP'), app_id: v.string(), installation_id: v.string() }),
      ]),
      v.description('The credentials to be attached to the connection.'),
    ),
    tags: v.optional(TagsSchema),
    end_user: v.optional(
      v.pipe(
        EndUserSchema,
        v.description('Deprecated, use tags instead'),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  response: ConnectionFullSchema,
})

export const getConnectionsConnectionIdHandler = defineHandler({
  param: v.object({ connectionId: v.string() }),
  query: v.object({
    provider_config_key: v.string(),
    force_refresh: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    refresh_token: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    refresh_github_app_jwt_token: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: ConnectionFullSchema,
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: v.object({ connectionId: v.string() }),
  query: v.object({ provider_config_key: v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const patchConnectionsConnectionIdHandler = defineHandler({
  param: v.object({ connectionId: v.string() }),
  query: v.object({ provider_config_key: v.string() }),
  json: v.partial(
    v.object({
      tags: TagsSchema,
      webhook_url_override: v.pipe(
        v.string(),
        v.description(
          "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
        ),
      ),
      end_user: v.pipe(
        EndUserSchema,
        v.description('Deprecated, use tags instead'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postConnectionsMetadataHandler = defineHandler({
  json: v.object({
    connection_id: v.union([
      v.pipe(
        v.string(),
        v.description('The connection ID used to set the metadata on.'),
        v.metadata({ examples: ['connection-123'] }),
      ),
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
        v.description(
          'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
    ]),
    provider_config_key: v.pipe(
      v.string(),
      v.description('The integration ID used to create the connection (aka Unique Key).'),
    ),
    metadata: v.object({}),
  }),
  response: v.partial(
    v.object({
      connection_id: v.union([
        v.pipe(
          v.string(),
          v.description(
            'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
          ),
          v.metadata({ examples: ['connection-123'] }),
        ),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
          v.description(
            'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          ),
        ),
      ]),
      provider_config_key: v.pipe(
        v.string(),
        v.description('The integration ID used to create the connection (aka Unique Key).'),
      ),
      metadata: v.object({}),
    }),
  ),
})

export const patchConnectionsMetadataHandler = defineHandler({
  json: v.object({
    connection_id: v.union([
      v.pipe(
        v.string(),
        v.description(
          'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
        ),
        v.metadata({ examples: ['connection-123'] }),
      ),
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
        v.description(
          'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
    ]),
    provider_config_key: v.pipe(
      v.string(),
      v.description('The integration ID used to create the connection (aka Unique Key).'),
    ),
    metadata: v.object({}),
  }),
  response: v.partial(
    v.object({
      connection_id: v.union([
        v.pipe(
          v.string(),
          v.description(
            'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
          ),
          v.metadata({ examples: ['connection-123'] }),
        ),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
          v.description(
            'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          ),
        ),
      ]),
      provider_config_key: v.pipe(
        v.string(),
        v.description('The integration ID used to create the connection (aka Unique Key).'),
      ),
      metadata: v.object({}),
    }),
  ),
})

export const postConnectionsConnectionIdToolsNameCallsHandler = defineHandler({
  param: v.object({ connectionId: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'provider-config-key': v.string() })),
  json: v.partial(
    v.strictObject({
      input: v.pipe(
        v.any(),
        v.description("Input matching the tool's schema. Omit for tools that take no input."),
      ),
    }),
  ),
  response: v.any(),
})

export const getScriptsConfigHandler = defineHandler({
  query: v.partial(v.object({ format: v.picklist(['nango', 'openai']) })),
  response: v.partial(
    v.object({
      providerConfigKey: v.string(),
      syncs: v.array(
        v.partial(
          v.object({
            id: v.number(),
            name: v.pipe(v.string(), v.metadata({ examples: ['github-issues'] })),
            enabled: v.boolean(),
            type: v.pipe(v.string(), v.metadata({ examples: ['sync'] })),
            json_schema: v.object({}),
            runs: v.pipe(v.string(), v.metadata({ examples: ['every 30 minutes'] })),
            track_deletes: v.boolean(),
            auto_start: v.boolean(),
            last_deployed: v.pipe(
              v.string(),
              v.metadata({ examples: ['2024-02-01T09:09:03.502Z'] }),
            ),
            is_public: v.boolean(),
            pre_built: v.boolean(),
            version: v.pipe(v.string(), v.metadata({ examples: ['0.0.3'] })),
            attributes: v.object({}),
            input: v.object({}),
            returns: v.array(v.pipe(v.string(), v.metadata({ examples: ['GithubIssue'] }))),
            description: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                ],
              }),
            ),
            scopes: v.array(v.pipe(v.string(), v.metadata({ examples: ['public_repo'] }))),
            endpoints: v.array(v.object({})),
            webhookSubscriptions: v.array(v.string()),
            models: v.array(v.object({ name: v.string(), fields: v.optional(v.array(v.any())) })),
          }),
        ),
      ),
      actions: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.number(),
              name: v.pipe(v.string(), v.metadata({ examples: ['github-issues'] })),
              type: v.pipe(v.string(), v.metadata({ examples: ['action'] })),
              last_deployed: v.pipe(
                v.string(),
                v.metadata({ examples: ['2024-02-28T20:16:38.052Z'] }),
              ),
              is_public: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              pre_built: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              version: v.pipe(v.string(), v.metadata({ examples: ['4'] })),
              attributes: v.object({}),
              input: v.object({}),
              returns: v.object({}),
              description: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                  ],
                }),
              ),
              scopes: v.array(v.pipe(v.string(), v.metadata({ examples: ['public_repo'] }))),
              endpoints: v.array(v.object({})),
              models: v.array(v.object({ name: v.string(), fields: v.optional(v.array(v.any())) })),
            }),
          ),
        ),
        v.description('Deprecated action definitions. Use tools for new on-demand functions.'),
      ),
      'on-events': v.array(v.string()),
      provider: v.pipe(v.string(), v.metadata({ examples: ['github'] })),
    }),
  ),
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
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FunctionDryrunResponseSchema,
})

export const postFunctionsDeploymentsHandler = defineHandler({
  json: FunctionDeploymentRequestSchema,
  response: FunctionDeploymentResponseSchema,
})

export const getFunctionsDeploymentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FunctionDeploymentResultResponseSchema,
})

export const getRecordsHandler = defineHandler({
  query: v.object({
    model: v.string(),
    cursor: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.picklist(['added', 'updated', 'deleted'])),
    modified_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    delta: v.optional(v.string()),
    ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.maxLength(100),
      ),
    ),
    variant: v.optional(v.string()),
  }),
  header: v.object({ 'connection-id': v.string(), 'provider-config-key': v.string() }),
  response: v.partial(
    v.object({
      records: v.array(
        v.partial(
          v.object({
            'your-properties': v.pipe(
              v.string(),
              v.description('The data Nango synced in for you'),
              v.metadata({
                examples: ['Your synced data, in the schema you (or Nango) defined in script'],
              }),
            ),
            _nango_metadata: v.partial(
              v.object({
                deleted_at: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description('The timestamp at which Nango detected the record as deleted'),
                ),
                last_action: v.pipe(
                  v.picklist(['ADDED', 'UPDATED', 'DELETED']),
                  v.description('The last action seen on this record'),
                ),
                first_seen_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The timestamp at which Nango first saw this record'),
                  v.metadata({ examples: ['2023-09-18T15:20:35.941305+00:00'] }),
                ),
                last_modified_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which Nango last detected a change to this record',
                  ),
                  v.metadata({ examples: ['2023-09-18T15:20:35.941305+00:00'] }),
                ),
                cursor: v.pipe(
                  v.string(),
                  v.description(
                    'The current cursor of the record. Use this to fetch records updated after this record',
                  ),
                  v.metadata({
                    examples: [
                      'MjAyNC0wMy0wNFQwNjo1OTo1MS40NzE0NDEtMDU6MDB8fDE1Y2NjODA1LTY0ZDUtNDk0MC1hN2UwLTQ1ZmM3MDQ5OTdhMQ==',
                    ],
                  }),
                ),
                pruned_at: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description('The timestamp at which the record payload was pruned (emptied)'),
                ),
              }),
            ),
          }),
        ),
      ),
      next_cursor: v.pipe(
        v.string(),
        v.description('The base64-encoded cursor for pagination'),
        v.metadata({
          examples: [
            'MjAyMy0xMS0xN1QxMTo0NzoxNC40NDcrMDI6MDB8fDAzZTA1NzIxLWNiZmQtNGYxNS1iYTNhLWFlNjM2Y2MwNmEw==',
          ],
        }),
      ),
    }),
  ),
})

export const patchRecordsPruneHandler = defineHandler({
  header: v.object({ 'connection-id': v.string(), 'provider-config-key': v.string() }),
  json: v.object({
    model: v.pipe(v.string(), v.description('The data model to prune records from')),
    variant: v.optional(v.pipe(v.string(), v.description('The variant of the model'))),
    until_cursor: v.pipe(
      v.string(),
      v.description(
        'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
        v.description('The maximum number of records to prune in this request. Defaults to 1000.'),
      ),
    ),
  }),
  response: v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of records pruned in this request'),
      v.metadata({ examples: [150] }),
    ),
    has_more: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if there are potentially more records to prune.\n- `true`: There may be more records that need pruning\n- `false`: All records up to the cursor have been pruned',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
})

export const postSyncTriggerHandler = defineHandler({
  json: v.object({
    provider_config_key: v.pipe(
      v.string(),
      v.description('The ID of the integration that you established within Nango.'),
    ),
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
        ),
      ),
    ),
    syncs: v.union([
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('Sync name'),
            v.metadata({ examples: ['github-issues'] }),
          ),
        ),
        v.description(
          'A list of sync names that you wish to pause. If empty, all syncs are triggered',
        ),
      ),
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              name: v.pipe(v.string(), v.description('The name of the sync')),
              variant: v.optional(v.pipe(v.string(), v.description('The variant name'))),
            }),
            v.metadata({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
          ),
        ),
        v.description(
          'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
        ),
      ),
    ]),
    opts: v.optional(
      v.pipe(
        v.partial(
          v.object({
            reset: v.pipe(
              v.boolean(),
              v.description(
                'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
              ),
            ),
            emptyCache: v.pipe(
              v.boolean(),
              v.description(
                'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
              ),
            ),
          }),
        ),
        v.description('Options for triggering the sync.'),
      ),
    ),
  }),
  response: v.object({ success: v.boolean() }),
})

export const postSyncStartHandler = defineHandler({
  json: v.object({
    provider_config_key: v.pipe(
      v.string(),
      v.description('The ID of the integration that you established within Nango.'),
    ),
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
        ),
      ),
    ),
    syncs: v.union([
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('Sync name'),
            v.metadata({ examples: ['github-issues'] }),
          ),
        ),
        v.description(
          'A list of sync names that you wish to start. If empty, all syncs are triggered',
        ),
      ),
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              name: v.pipe(v.string(), v.description('The name of the sync')),
              variant: v.optional(v.pipe(v.string(), v.description('The variant name'))),
            }),
            v.metadata({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
          ),
        ),
        v.description(
          'A list of sync object (with a name and variant properties) that you wish to start.',
        ),
      ),
    ]),
  }),
  response: v.object({ success: v.boolean() }),
})

export const postSyncPauseHandler = defineHandler({
  json: v.object({
    provider_config_key: v.pipe(
      v.string(),
      v.description('The ID of the integration that you established within Nango.'),
    ),
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
        ),
      ),
    ),
    syncs: v.union([
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('Sync name'),
            v.metadata({ examples: ['github-issues'] }),
          ),
        ),
        v.description(
          'A list of sync names that you wish to pause. If empty, all syncs are triggered',
        ),
      ),
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              name: v.pipe(v.string(), v.description('The name of the sync')),
              variant: v.optional(v.pipe(v.string(), v.description('The variant name'))),
            }),
            v.metadata({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
          ),
        ),
        v.description(
          'A list of sync object (with a name and variant properties) that you wish to start.',
        ),
      ),
    ]),
  }),
  response: v.object({ success: v.boolean() }),
})

export const getSyncStatusHandler = defineHandler({
  query: v.object({
    provider_config_key: v.string(),
    syncs: v.string(),
    connection_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      syncs: v.array(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.description('The unique identifier for the sync.')),
            connection_id: v.pipe(v.string(), v.description('The ID of the connection')),
            name: v.pipe(v.string(), v.description('The name of the sync.')),
            variant: v.pipe(v.string(), v.description('The variant of the sync.')),
            status: v.pipe(
              v.picklist(['RUNNING', 'PAUSED', 'STOPPED', 'SUCCESS', 'ERROR']),
              v.description('The current status of the sync.'),
            ),
            type: v.pipe(
              v.picklist(['INCREMENTAL', 'INITIAL']),
              v.description('The most recent sync type completed'),
              v.metadata({ deprecated: true }),
            ),
            finishedAt: v.pipe(
              v.string(),
              v.description('ISO string of the most recently completed sync'),
            ),
            nextScheduledSyncAt: v.pipe(
              v.string(),
              v.description('ISO string of the next scheduled sync time'),
            ),
            frequency: v.pipe(v.string(), v.description('The execution frequency of the sync')),
            latestResult: v.pipe(
              v.object({}),
              v.description(
                'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
              ),
            ),
            recordCount: v.pipe(
              v.object({}),
              v.description('Total count of records for each model synced by the sync'),
            ),
            checkpoint: v.pipe(
              v.union([v.object({}), v.null()]),
              v.description(
                'Last checkpoint saved during sync execution. Null if no checkpoint exists.',
              ),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postSyncNameVariantVariantHandler = defineHandler({
  param: v.object({ name: v.string(), variant: v.string() }),
  json: v.object({
    provider_config_key: v.pipe(
      v.string(),
      v.description('The integration ID used when creating the connection'),
    ),
    connection_id: v.pipe(
      v.string(),
      v.description('The ID of the connection to create the sync variant for'),
    ),
  }),
  response: v.object({
    id: v.pipe(v.string(), v.description('The unique identifier for the created sync variant')),
    name: v.pipe(v.string(), v.description('The name of the sync')),
    variant: v.pipe(v.string(), v.description('The name of the variant')),
  }),
})

export const deleteSyncNameVariantVariantHandler = defineHandler({
  param: v.object({ name: v.string(), variant: v.string() }),
  json: v.object({
    provider_config_key: v.pipe(
      v.string(),
      v.description('The integration ID used when creating the connection'),
    ),
    connection_id: v.pipe(
      v.string(),
      v.description('The ID of the connection the sync variant belongs to'),
    ),
  }),
  response: v.object({
    success: v.pipe(v.boolean(), v.description('Indicates if the deletion was successful')),
  }),
})

export const putSyncUpdateConnectionFrequencyHandler = defineHandler({
  json: v.object({
    provider_config_key: v.pipe(
      v.string(),
      v.description('The ID of the integration you established within Nango'),
    ),
    connection_id: v.pipe(v.string(), v.description('The ID of the connection')),
    sync_name: v.pipe(v.string(), v.description('The name of the sync you want to update')),
    sync_variant: v.optional(
      v.pipe(v.string(), v.description('The variant of the sync you want to update')),
    ),
    frequency: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
      ),
    ),
  }),
  response: v.partial(
    v.object({ frequency: v.pipe(v.string(), v.description('The updated frequency value')) }),
  ),
})

export const getActionActionIdHandler = defineHandler({
  param: v.object({ actionId: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        'your-properties': v.pipe(
          v.string(),
          v.description('The data returned by the action'),
          v.metadata({ examples: ['The data returned by the action'] }),
        ),
      }),
    ),
    v.description('The data returned by the action'),
  ),
})

export const postActionTriggerHandler = defineHandler({
  header: v.object({
    'connection-id': v.string(),
    'provider-config-key': v.string(),
    'x-async': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'x-max-retries': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(5),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  json: v.object({
    action_name: v.pipe(v.string(), v.description('The name of the action to trigger.')),
    input: v.optional(
      v.pipe(v.object({}), v.description("The necessary input for your action's 'exec' function.")),
    ),
  }),
  response: v.union([
    v.pipe(
      v.partial(
        v.object({
          'your-properties': v.pipe(
            v.object({}),
            v.description('The data returned by the action'),
            v.metadata({ examples: ['The data returned by the action'] }),
          ),
        }),
      ),
      v.description(
        'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
      ),
    ),
    v.pipe(
      v.object({
        statusUrl: v.pipe(
          v.string(),
          v.description('URL to poll for the action result'),
          v.metadata({ examples: ['/action/35f461d4-e681-4957-ab14-c0ae1609431d'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('Unique identifier for the asynchronous action'),
          v.metadata({ examples: ['35f461d4-e681-4957-ab14-c0ae1609431d'] }),
        ),
      }),
      v.description(
        'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
      ),
    ),
  ]),
})

export const getEnvironmentsHandler = defineHandler({
  query: v.partial(
    v.object({ name: v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.maxCodePoints(255)) }),
  ),
  response: v.object({
    data: v.array(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Numeric environment ID.'),
          v.metadata({ examples: [123] }),
        ),
        uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Environment UUID. Use this in account-level API calls for this environment.',
          ),
          v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The environment name.'),
          v.metadata({ examples: ['staging'] }),
        ),
        is_production: v.pipe(v.boolean(), v.description('Whether the environment is production.')),
      }),
    ),
  }),
})

export const postEnvironmentsHandler = defineHandler({
  json: v.strictObject({
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.maxCodePoints(255)),
      v.description(
        'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved name `prod` is always treated as production.',
      ),
      v.metadata({ examples: ['staging'] }),
    ),
    is_production: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether to mark the environment as production. Defaults to false, except for the reserved name `prod`.',
        ),
      ),
    ),
    callback_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Custom OAuth callback URL for this environment.'),
      ),
    ),
    hmac_key: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1000)),
        v.description(
          'Legacy public-key authorization HMAC key. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    hmac_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether legacy public-key authorization HMAC verification is enabled. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    slack_notifications: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether Slack notifications are enabled for this environment.'),
      ),
    ),
    otlp_endpoint: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
        ),
      ),
    ),
    otlp_headers: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.strictObject({
              name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
              value: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4000)),
            }),
          ),
          v.maxLength(100),
        ),
        v.description(
          'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Maximum 100 headers.',
        ),
      ),
    ),
    webhooks: v.optional(
      v.pipe(
        v.strictObject({
          primary_url: v.optional(
            v.pipe(
              v.string(),
              v.description('First webhook destination. Use an empty string for no destination.'),
            ),
          ),
          secondary_url: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination.',
              ),
            ),
          ),
          on_sync_completion_always: v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Send sync completion webhooks even when no records were added, updated, or deleted.',
            ),
          ),
          on_auth_creation: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Send webhooks when connections are created.'),
          ),
          on_auth_refresh_error: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Send webhooks when refreshing connection credentials fails.'),
          ),
          on_sync_error: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Send webhooks when sync functions fail.'),
          ),
          on_async_action_completion: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Send webhooks when deprecated asynchronous action functions complete.'),
          ),
          on_connection_deletion: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Send webhooks when connections are deleted.'),
          ),
          signing_key: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Key used to sign webhooks sent from this environment. Must be a UUID. Defaults to a randomly generated UUID.',
              ),
              v.metadata({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
            ),
          ),
        }),
        v.description(
          'Initial webhook settings. Omitted URLs default to null; omitted subscription flags default to true.',
        ),
      ),
    ),
  }),
  response: v.object({
    data: v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
      uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['staging'] })),
      is_production: v.boolean(),
      callback_url: v.pipe(v.string(), v.url()),
      slack_notifications: v.boolean(),
      otlp_endpoint: v.nullable(v.string()),
      otlp_headers: v.array(v.object({ name: v.string(), value: v.string() })),
      webhooks: v.object({
        primary_url: v.nullable(v.string()),
        secondary_url: v.nullable(v.string()),
        on_sync_completion_always: v.optional(v.boolean(), true),
        on_auth_creation: v.optional(v.boolean(), true),
        on_auth_refresh_error: v.optional(v.boolean(), true),
        on_sync_error: v.optional(v.boolean(), true),
        on_async_action_completion: v.optional(v.boolean(), true),
        on_connection_deletion: v.optional(v.boolean(), true),
        signing_key: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
        ),
      }),
    }),
  }),
})

export const getEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: v.object({
    environmentUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    with_secrets: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.object({
    data: v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
      uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['staging'] })),
      is_production: v.boolean(),
      callback_url: v.pipe(v.string(), v.url()),
      slack_notifications: v.boolean(),
      otlp_endpoint: v.nullable(v.string()),
      otlp_headers: v.optional(
        v.pipe(
          v.array(v.object({ name: v.string(), value: v.string() })),
          v.description('Only included when with_secrets=true.'),
        ),
      ),
      webhooks: v.object({
        primary_url: v.nullable(v.string()),
        secondary_url: v.nullable(v.string()),
        on_sync_completion_always: v.boolean(),
        on_auth_creation: v.boolean(),
        on_auth_refresh_error: v.boolean(),
        on_sync_error: v.boolean(),
        on_async_action_completion: v.boolean(),
        on_connection_deletion: v.boolean(),
        signing_key: v.optional(
          v.pipe(
            v.string(),
            v.description('Current webhook signing key. Only included when with_secrets=true.'),
            v.metadata({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
          ),
        ),
      }),
    }),
  }),
})

export const deleteEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: v.object({
    environmentUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: v.object({
    environmentUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.strictObject({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.maxCodePoints(255)),
        v.description(
          'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved prod environment cannot be renamed.',
        ),
        v.metadata({ examples: ['staging'] }),
      ),
      is_production: v.pipe(
        v.boolean(),
        v.description(
          'Change the production flag. Requires account:environments:set_production in addition to account:environments:update. The reserved prod environment cannot have its production flag changed.',
        ),
      ),
      callback_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Custom OAuth callback URL for this environment.'),
      ),
      slack_notifications: v.pipe(
        v.boolean(),
        v.description('Whether Slack notifications are enabled for this environment.'),
      ),
      otlp_endpoint: v.pipe(
        v.string(),
        v.description(
          'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
        ),
      ),
      otlp_headers: v.pipe(
        v.pipe(
          v.array(
            v.object({
              name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
              value: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4000)),
            }),
          ),
          v.maxLength(100),
        ),
        v.description(
          'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Replaces the entire header set; pass an empty array to clear it. Omitted headers are preserved. Maximum 100 headers.',
        ),
      ),
      webhooks: v.pipe(
        v.partial(
          v.strictObject({
            primary_url: v.pipe(
              v.nullable(v.string()),
              v.description(
                'First webhook destination. Use an empty string for no destination. Pass null to clear the URL.',
              ),
            ),
            secondary_url: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination. Pass null to clear the URL.',
              ),
            ),
            on_sync_completion_always: v.pipe(
              v.boolean(),
              v.description(
                'Send sync completion webhooks even when no records were added, updated, or deleted.',
              ),
            ),
            on_auth_creation: v.pipe(
              v.boolean(),
              v.description('Send webhooks when connections are created.'),
            ),
            on_auth_refresh_error: v.pipe(
              v.boolean(),
              v.description('Send webhooks when refreshing connection credentials fails.'),
            ),
            on_sync_error: v.pipe(
              v.boolean(),
              v.description('Send webhooks when sync functions fail.'),
            ),
            on_async_action_completion: v.pipe(
              v.boolean(),
              v.description('Send webhooks when asynchronous action functions complete.'),
            ),
            on_connection_deletion: v.pipe(
              v.boolean(),
              v.description('Send webhooks when connections are deleted.'),
            ),
          }),
        ),
        v.description('Partial webhook settings. Omitted fields retain their existing values.'),
      ),
    }),
  ),
  response: v.object({ success: v.pipe(v.literal(true), v.metadata({ examples: [true] })) }),
})

export const getEnvironmentsEnvironmentUuidApiKeysHandler = defineHandler({
  param: v.object({
    environmentUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({ display_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  ),
  response: v.object({
    data: v.array(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Numeric API-key ID.'),
          v.metadata({ examples: [456] }),
        ),
        uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('API-key UUID.'),
          v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
        ),
        display_name: v.pipe(v.string(), v.metadata({ examples: ['provisioned-ci'] })),
        scopes: v.array(v.string()),
        last_used_at: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  }),
})

export const postEnvironmentsEnvironmentUuidApiKeysHandler = defineHandler({
  param: v.object({
    environmentUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.strictObject({
    display_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Display name for the key. Must be unique within the environment.'),
      v.metadata({ examples: ['provisioned-ci'] }),
    ),
    scopes: v.optional(
      v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1)),
        v.description(
          'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
        ),
        v.metadata({ examples: [['environment:deploy']] }),
      ),
    ),
  }),
  response: v.object({
    data: v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric key ID.'),
        v.metadata({ examples: [456] }),
      ),
      uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('API key UUID. Use this to delete the key later.'),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
      ),
      display_name: v.pipe(v.string(), v.metadata({ examples: ['provisioned-ci'] })),
      scopes: v.pipe(
        v.array(v.string()),
        v.description('Scopes granted to the key. `environment:*` when no scopes were specified.'),
        v.metadata({ examples: [['environment:deploy']] }),
      ),
      secret: v.pipe(
        v.string(),
        v.description('The API key secret. Store it now; it is not returned again.'),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  }),
})

export const getEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler = defineHandler({
  param: v.object({
    environmentUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    keyUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.object({
    data: v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [456] })),
      uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
      ),
      display_name: v.pipe(v.string(), v.metadata({ examples: ['provisioned-ci'] })),
      scopes: v.array(v.string()),
      secret: v.pipe(v.string(), v.description('The Environment API-key secret.')),
      last_used_at: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  }),
})

export const deleteEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler = defineHandler({
  param: v.object({
    environmentUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    keyUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
})

export const patchEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler = defineHandler({
  param: v.object({
    environmentUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    keyUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.strictObject({
        display_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('New display name for the key. Must be unique within the environment.'),
          v.metadata({ examples: ['provisioned-ci'] }),
        ),
        scopes: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.description(
            "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
          ),
          v.metadata({ examples: [['environment:deploy']] }),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  response: v.object({
    data: v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [456] })),
      uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
      ),
      display_name: v.pipe(v.string(), v.metadata({ examples: ['provisioned-ci'] })),
      scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['environment:deploy']] })),
      last_used_at: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  }),
})

export const getEnvironmentVariablesHandler = defineHandler({
  response: v.array(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the environment variable'),
          v.metadata({ examples: ['MY_SECRET_KEY'] }),
        ),
        value: v.pipe(
          v.string(),
          v.description('The value of the environment variable'),
          v.metadata({ examples: ['SK_373892NSHFNCOWFO...'] }),
        ),
      }),
    ),
  ),
})

export const postEnvironmentWebhookSigningKeyRotateHandler = defineHandler({
  json: v.partial(
    v.strictObject({
      webhook_signing_key: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
          ),
        ),
        v.description(
          'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
        ),
        v.metadata({ examples: ['8a27fe09-327c-43ec-8f75-b1f212904f45'] }),
      ),
    }),
  ),
  response: v.object({
    data: v.object({
      webhook_signing_key: v.pipe(
        v.string(),
        v.description('The new webhook signing key'),
        v.metadata({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
      ),
    }),
  }),
})

export const getProxyAnyPathHandler = defineHandler({
  param: v.object({ anyPath: v.string() }),
  query: v.object({ $ANY_QUERY_PARAMS: v.string() }),
  header: v.object({
    'connection-id': v.string(),
    'provider-config-key': v.string(),
    retries: v.optional(v.string()),
    'retry-on': v.optional(v.string()),
    'base-url-override': v.optional(v.string()),
    decompress: v.optional(v.string()),
    'nango-proxy-$any_header': v.optional(v.string()),
  }),
})

export const putProxyAnyPathHandler = defineHandler({
  param: v.object({ anyPath: v.string() }),
  header: v.object({
    'connection-id': v.string(),
    'provider-config-key': v.string(),
    retries: v.optional(v.string()),
    'base-url-override': v.optional(v.string()),
    decompress: v.optional(v.string()),
    'nango-proxy-$any_header': v.optional(v.string()),
  }),
  json: v.partial(v.object({ $ANY_BODY_PARAMS: v.string() })),
})

export const postProxyAnyPathHandler = defineHandler({
  param: v.object({ anyPath: v.string() }),
  header: v.object({
    'connection-id': v.string(),
    'provider-config-key': v.string(),
    retries: v.optional(v.string()),
    'base-url-override': v.optional(v.string()),
    decompress: v.optional(v.string()),
    'nango-proxy-$any_header': v.optional(v.string()),
  }),
  json: v.partial(v.object({ $ANY_BODY_PARAMS: v.string() })),
})

export const deleteProxyAnyPathHandler = defineHandler({
  param: v.object({ anyPath: v.string() }),
  query: v.object({ $ANY_QUERY_PARAMS: v.string() }),
  header: v.object({
    'connection-id': v.string(),
    'provider-config-key': v.string(),
    retries: v.optional(v.string()),
    'base-url-override': v.optional(v.string()),
    decompress: v.optional(v.string()),
    'nango-proxy-$any_header': v.optional(v.string()),
  }),
})

export const patchProxyAnyPathHandler = defineHandler({
  param: v.object({ anyPath: v.string() }),
  header: v.object({
    'connection-id': v.string(),
    'provider-config-key': v.string(),
    retries: v.optional(v.string()),
    'base-url-override': v.optional(v.string()),
    decompress: v.optional(v.string()),
    'nango-proxy-$any_header': v.optional(v.string()),
  }),
  json: v.partial(v.object({ $ANY_BODY_PARAMS: v.string() })),
})

export const postConnectSessionsHandler = defineHandler({
  json: ConnectSessionInputSchema,
  response: v.object({ data: ConnectSessionSchema }),
})

export const postConnectSessionsReconnectHandler = defineHandler({
  json: ConnectSessionReconnectInputSchema,
  response: v.object({ data: ConnectSessionSchema }),
})

export const getConnectSessionHandler = defineHandler({
  response: v.object({ data: ConnectSessionSchema }),
})

export const deleteConnectSessionHandler = defineHandler({})
