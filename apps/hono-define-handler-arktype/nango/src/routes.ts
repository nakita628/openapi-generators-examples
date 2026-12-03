import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const StdErrorSchema = type({
  'error?': type({
    code: 'string',
    'message?': 'string',
    'errors?': type(type({})).array(),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type StdError = typeof StdErrorSchema.infer

export const RunnableFunctionTypeSchema = type("'action' | 'sync' | 'tool' | 'function'").describe(
  'Function type for code deployments and dry runs. The `action` value is deprecated; use `tool` for new tools.',
)

export type RunnableFunctionType = typeof RunnableFunctionTypeSchema.infer

export const FunctionAvailabilitySchema = type({
  id: type('number | null').describe(
    'Deployed function id. `null` for a Nango catalog tool and for a tool, which is identified by its `uuid`.',
  ),
  enabled: type('boolean').describe(
    'Whether the function is enabled. Always `true` for deprecated action definitions, including a deployed action whose stored configuration is disabled. Syncs, on-event functions, and tools report the stored value.',
  ),
  last_deployed: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('ISO-8601 timestamp. `null` for a Nango catalog tool.'),
  source: type("'catalog' | 'standalone' | 'repo' | 'tools-catalog'").describe(
    '`tools-catalog` is a Nango catalog tool that has not been deployed. `catalog`, `standalone`, and `repo` are deployed functions.',
  ),
}).describe(
  'Availability metadata attached to a listed function. Catalog tools have `id: null`, `last_deployed: null`, `enabled: true`, and `source: tools-catalog`. Deployed functions have an id and a `last_deployed` timestamp.',
)

export type FunctionAvailability = typeof FunctionAvailabilitySchema.infer

export const NangoSyncFunctionSchema = type({
  name: 'string',
  'description?': 'string',
  'scopes?': 'string[]',
  type: "'sync'",
  'input?': 'string',
  returns: 'string[]',
  json_schema: type(type({})).or('null'),
  runs: type('string | null').describe('Schedule expression, e.g. `every day`.'),
  auto_start: 'boolean',
  track_deletes: 'boolean',
})

export type NangoSyncFunction = typeof NangoSyncFunctionSchema.infer

export const NangoActionFunctionSchema = type({
  name: 'string',
  'description?': 'string',
  'scopes?': 'string[]',
  type: "'action'",
  'input?': 'string',
  returns: 'string[]',
  json_schema: type(type({})).or('null'),
}).describe(
  'Deprecated action definition format, also used by some catalog tools. Use createTool for new custom implementations.',
)

export type NangoActionFunction = typeof NangoActionFunctionSchema.infer

export const NangoOnEventFunctionSchema = type({
  name: 'string',
  'description?': 'string',
  'scopes?': 'string[]',
  type: "'on-event'",
  event: "'post-connection-creation' | 'pre-connection-deletion' | 'validate-connection'",
})

export type NangoOnEventFunction = typeof NangoOnEventFunctionSchema.infer

export const RequiredScopesSchema = type(
  type(
    type({ all: type('string[]').and(type('unknown[] >= 1')), '+': 'reject' }).describe(
      'Every listed scope is required.',
    ),
  ).or(
    type({ any: type('string[]').and(type('unknown[] >= 1')), '+': 'reject' }).describe(
      'At least one listed scope is required.',
    ),
  ),
).or(type({ none: 'true', '+': 'reject' }).describe('No scopes are required.'))

export type RequiredScopes = typeof RequiredScopesSchema.infer

export const FunctionMetaSchema = type({
  'instructions?': type('string').describe(
    'Guidance on when and how to call the tool. Tools only.',
  ),
  'required_scopes?': RequiredScopesSchema.describe(
    "The provider scopes the function needs. Indicative; Nango doesn't enforce them. Absent when unknown.",
  ),
  tags: type({ '[string]': 'string | string[]' }).describe(
    'Other tool tags, such as `read_only_hint`, `destructive_hint` and `idempotent_hint`. Empty for actions and syncs.',
  ),
})

export type FunctionMeta = typeof FunctionMetaSchema.infer

export const NangoToolFunctionSchema = type({
  name: 'string',
  type: "'tool'",
  uuid: 'string.uuid',
  integration_id: 'string',
  provider: 'string',
  description: 'string',
  input_json_schema: type(type({}))
    .or('null')
    .describe(
      'Input JSON Schema with its referenced definitions, or null when absent or unresolved.',
    ),
  output_json_schema: type(type({}))
    .or('null')
    .describe(
      'Output JSON Schema with its referenced definitions, or null when absent or unresolved.',
    ),
  meta: FunctionMetaSchema,
}).describe('An HTTP-triggered function with resolved input and output schemas.')

export type NangoToolFunction = typeof NangoToolFunctionSchema.infer

export const ProviderTemplateToolFunctionSchema = type({
  name: 'string',
  type: "'tool'",
  description: 'string',
  'scopes?': 'string[]',
  input_json_schema: type(type({}))
    .or('null')
    .describe(
      'Input JSON Schema with its referenced definitions, or null when absent or unresolved.',
    ),
  output_json_schema: type(type({}))
    .or('null')
    .describe(
      'Output JSON Schema with its referenced definitions, or null when absent or unresolved.',
    ),
}).describe('A catalog tool definition.')

export type ProviderTemplateToolFunction = typeof ProviderTemplateToolFunctionSchema.infer

export const CatalogProviderSchema = type({
  name: type('string').describe(
    'The provider slug. Pass it as `provider` when you create an integration.',
  ),
  display_name: 'string',
  categories: 'string[]',
  auth_mode: type('string').describe(
    'How end users authenticate with this API, for example `OAUTH2` or `API_KEY`',
  ),
  logo_url: 'string',
  docs: type('string').describe("The provider's page in the Nango docs"),
  docs_connect: type('string | null').describe('The guide for end users connecting their account'),
  setup_guide_url: type('string | null').describe(
    'The guide for registering your own OAuth app with this API',
  ),
  default_scopes: 'string[]',
  setup: type(
    type(
      type({
        type: "'nango-managed-app'",
        scopes: type('string[]').describe(
          "The scopes Nango's managed app requests. Compare them with a function's `meta.required_scopes`.",
        ),
      }).describe(
        'You can create the integration right away with Nango\'s managed OAuth app, by passing `credentials: { "type": "NANGO_MANAGED" }` to `POST /integrations`. Registering your own OAuth app is optional.\n',
      ),
    ).or(
      type({ type: "'none'" }).describe(
        'Nothing to set up. End users authorize or enter their own credentials in Connect.',
      ),
    ),
  )
    .or(
      type({ type: "'required'" }).describe(
        'Register your own OAuth app or fill in required integration settings first. See `setup_guide_url` and `docs`.',
      ),
    )
    .describe(
      'What you need to do before you create the integration. `type` says which case applies.',
    ),
  function_counts: type({
    tool: type('number.integer').describe('Prebuilt tools'),
    sync: type('number.integer').describe('Prebuilt sync functions'),
  }),
})

export type CatalogProvider = typeof CatalogProviderSchema.infer

export const CatalogFunctionSchema = type({
  name: 'string',
  type: type("'sync' | 'tool'").describe(
    'The function type. Tools are available on an integration as soon as you create it. Syncs run only after you deploy them with `POST /functions/deployments` (`type: template`).\n',
  ),
  description: 'string | null',
  meta: FunctionMetaSchema,
})

export type CatalogFunction = typeof CatalogFunctionSchema.infer

export const CatalogFunctionDetailSchema = type(
  type(CatalogFunctionSchema).and(
    type({
      type: "'tool'",
      input_json_schema: type(type({}))
        .or('null')
        .describe('Input JSON Schema with its referenced definitions, or null when absent.'),
      output_json_schema: type(type({}))
        .or('null')
        .describe('Output JSON Schema with its referenced definitions, or null when absent.'),
    }),
  ),
)
  .or(
    type(CatalogFunctionSchema).and(
      type({
        type: "'sync'",
        input: type('string | null').describe('The metadata model name'),
        returns: type('string[]').describe('The record model names'),
        json_schema: type(type({})).or('null').describe('JSON Schema for the models'),
        runs: type('string | null').describe('Schedule expression, e.g. `every day`.'),
        auto_start: 'boolean',
      }),
    ),
  )
  .describe('A catalog function with its schemas. The extra fields depend on `type`.')

export type CatalogFunctionDetail = typeof CatalogFunctionDetailSchema.infer

export const ProviderTemplateFunctionSchema = type(
  type(NangoSyncFunctionSchema).or(NangoActionFunctionSchema),
)
  .or(ProviderTemplateToolFunctionSchema)
  .describe('A sync template or catalog tool definition (no deployment metadata).')

export type ProviderTemplateFunction = typeof ProviderTemplateFunctionSchema.infer

export const ListedNangoFunctionSchema = type(
  type(
    type(type(NangoSyncFunctionSchema).and(FunctionAvailabilitySchema)).or(
      type(NangoActionFunctionSchema).and(FunctionAvailabilitySchema),
    ),
  ).or(type(NangoOnEventFunctionSchema).and(FunctionAvailabilitySchema)),
)
  .or(type(NangoToolFunctionSchema).and(FunctionAvailabilitySchema))
  .describe(
    'A listed function (sync, deprecated action, on-event, or tool) merged with its availability metadata.',
  )

export type ListedNangoFunction = typeof ListedNangoFunctionSchema.infer

export const FunctionCompileRequestSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The TypeScript source code for the function.'),
  '+': 'reject',
})

export type FunctionCompileRequest = typeof FunctionCompileRequestSchema.infer

export const FunctionCompileResponseSchema = type({
  bundle_size_bytes: 'number.integer >= 0',
  bundled_js: type('string').describe('The bundled JavaScript output.'),
  compiled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type FunctionCompileResponse = typeof FunctionCompileResponseSchema.infer

export const FunctionDryrunRequestSchema = type({
  integration_id: type('string').describe(
    'The integration ID (unique_key) that you created in Nango.',
  ),
  function_type: RunnableFunctionTypeSchema,
  code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The TypeScript source code for the function.'),
  connection_id: type('string').describe('The connection ID to use for the dry run.'),
  'input?': type('unknown').describe('Optional JSON input payload passed to the function.'),
  'metadata?': type('unknown').describe(
    'Optional metadata available to the function during the dry run.',
  ),
  'checkpoint?': type('unknown').describe(
    'Optional checkpoint payload available to sync functions during the dry run.',
  ),
  'last_sync_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Optional last sync date available to sync functions during the dry run.'),
  '+': 'reject',
})

export type FunctionDryrunRequest = typeof FunctionDryrunRequestSchema.infer

export const FunctionDryrunStatusSchema = type("'waiting' | 'running' | 'success' | 'failed'")

export type FunctionDryrunStatus = typeof FunctionDryrunStatusSchema.infer

export const FunctionDryrunCreateResponseSchema = type({
  id: 'string.uuid',
  status: "'waiting' | 'running'",
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type FunctionDryrunCreateResponse = typeof FunctionDryrunCreateResponseSchema.infer

export const FunctionDryrunResponseSchema = type({
  id: 'string.uuid',
  status: FunctionDryrunStatusSchema,
  integration_id: 'string',
  function_type: RunnableFunctionTypeSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'duration_ms?': 'number.integer >= 0',
  'output?': type('string').describe('Dry run command output.'),
  'result?': type('unknown').describe('The function result, when the dry run emits one.'),
  'error?': type({
    code: 'string',
    message: 'string',
    'payload?': type('unknown').describe('Optional error payload.'),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FunctionDryrunResponse = typeof FunctionDryrunResponseSchema.infer

export const FunctionDeploymentCodeRequestSchema = type({
  type: type("'function'").describe('Deploy submitted function source code.'),
  integration_id: type('string').describe(
    'The integration ID (unique_key) that you created in Nango.',
  ),
  function_name: type('string').describe('The function name.'),
  function_type: RunnableFunctionTypeSchema,
  code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The TypeScript source code for the function.'),
  'version?': type('string').describe(
    'Optional version tag for this deployment. Ignored for tools and functions.',
  ),
  'allow_destructive?': type('boolean').describe(
    'Allow overwriting an existing standalone function with the same name.',
  ),
  '+': 'reject',
})

export type FunctionDeploymentCodeRequest = typeof FunctionDeploymentCodeRequestSchema.infer

export const FunctionDeploymentTemplateRequestSchema = type({
  type: type("'template'").describe(
    'Deploy a template from the provider catalog onto the integration.',
  ),
  integration_id: type('string').describe(
    'The integration ID (unique_key) that you created in Nango.',
  ),
  template: type('string').describe(
    'The template name to deploy, as listed by `GET /providers/{provider}/templates`.',
  ),
  'function_type?': "'action' | 'sync'",
  '+': 'reject',
})

export type FunctionDeploymentTemplateRequest = typeof FunctionDeploymentTemplateRequestSchema.infer

export const FunctionDeploymentRequestSchema = type(
  type(FunctionDeploymentCodeRequestSchema).and({ type: "'function'" }),
).or(type(FunctionDeploymentTemplateRequestSchema).and({ type: "'template'" }))

export type FunctionDeploymentRequest = typeof FunctionDeploymentRequestSchema.infer

export const FunctionDeploymentResponseSchema = type({
  id: 'string',
  status: type("'waiting' | 'running' | 'success' | 'failed'").describe(
    'The status of the function deployment. Poll `GET /functions/deployments/{id}` to get the final status.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type FunctionDeploymentResponse = typeof FunctionDeploymentResponseSchema.infer

export const FunctionDeploymentResultResponseSchema = type({
  id: 'string.uuid',
  status: type("'waiting' | 'running' | 'success' | 'failed'").describe(
    'The status of the function deployment.',
  ),
  integration_id: type('string').describe(
    'The integration ID (unique_key) that you created in Nango.',
  ),
  function_name: type('string').describe('The function name.'),
  function_type: RunnableFunctionTypeSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'duration_ms?': 'number.integer >= 0',
  'deployed?': type('boolean').describe('Whether the deployment updated any functions.'),
  'deployed_functions?': type(
    type({
      name: 'string',
      'version?': type('string').describe('Only set for actions and syncs.'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Functions updated by the deployment.'),
  'output?': type('string').describe('Deployment command output.'),
  'error?': type({
    code: 'string',
    message: 'string',
    'payload?': type('unknown').describe('Optional error payload.'),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FunctionDeploymentResultResponse = typeof FunctionDeploymentResultResponseSchema.infer

export const TokenUrlObjectSchema = type({
  'OAUTH1?': 'string',
  'OAUTH2?': 'string',
  'OAUTH2CC?': 'string',
  'BASIC?': 'string',
  'API_KEY?': 'string',
  'APP_STORE?': 'string',
  'CUSTOM?': 'string',
  'APP?': 'string',
  'NONE?': 'string',
  '+': 'reject',
})

export type TokenUrlObject = typeof TokenUrlObjectSchema.infer

export const SimplifiedJSONSchemaSchema = type({
  type: "'string'",
  title: 'string',
  description: 'string',
  'example?': 'string',
  'pattern?': 'string',
  'format?': "'hostname' | 'uri' | 'uuid' | 'email'",
  'optional?': 'boolean',
  'order?': 'number',
  'default_value?': 'string',
  'hidden?': 'boolean',
  'prefix?': 'string',
  'suffix?': 'string',
  'doc_section?': 'string',
  'secret?': type('boolean').describe('The value is sensitive and is masked once saved.'),
  'automated?': type('boolean').describe('The value is set by Nango, not entered by the user.'),
  'enum?': 'string[]',
  'warnings?': type({ '[string]': 'string' }).describe(
    'Warning shown when the field is set to a given value, keyed by that value.',
  ),
  'visible_when?': type({ field: 'string', equals: 'string' }).describe(
    'Only show and validate this field when another field holds the given value.',
  ),
  '+': 'reject',
})

export type SimplifiedJSONSchema = typeof SimplifiedJSONSchemaSchema.infer

export const BaseProviderSchema = type({
  name: 'string',
  display_name: 'string',
  auth_mode: type.enumerated(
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
  ),
  'proxy?': type({
    base_url: 'string',
    'headers?': type({}),
    'query?': type({ api_key: 'string', '+': 'reject' }),
    'retry?': type({ 'at?': 'string', 'after?': 'string' }),
    'decompress?': 'boolean',
    'paginate?': 'unknown',
    'verification?': type({
      method: 'string',
      endpoint: 'string',
      'base_url_override?': 'string',
      'headers?': type({}),
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  'authorization_url?': 'string',
  'authorization_url_encode?': 'boolean',
  'access_token_url?': 'string',
  'token_url_encode?': 'boolean',
  'authorization_params?': type({}),
  'scope_separator?': 'string',
  'default_scopes?': 'string[]',
  'token_url?': type('string').or(TokenUrlObjectSchema),
  'token_params?': type({}),
  'authorization_url_replacements?': type({}),
  'authorization_url_fragment?': 'string',
  'redirect_uri_metadata?': 'string[]',
  'token_response_metadata?': 'string[]',
  docs: 'string',
  'token_expiration_buffer?': 'number',
  'webhook_routing_script?': 'string',
  'webhook_user_defined_secret?': 'boolean',
  'post_connection_script?': 'string',
  'pre_connection_deletion_script?': 'string',
  'categories?': 'string[]',
  'connection_configuration?': 'string[]',
  'connection_config?': SimplifiedJSONSchemaSchema,
  'credentials?': type({ 'apiKey?': SimplifiedJSONSchemaSchema }),
  'integration_config?': type({ '[string]': SimplifiedJSONSchemaSchema }).describe(
    'Fields set on the integration (in `integration_config` on create or update) rather than on each connection, keyed by field name.\n',
  ),
  'client_registration?': type("'dynamic' | 'static' | 'cimd'").describe(
    'MCP_OAUTH2 providers only. How the OAuth client is registered: `static` requires `client_id` and `client_secret` in the integration credentials; `dynamic` and `cimd` are registered by Nango.\n',
  ),
  '+': 'reject',
})

export type BaseProvider = typeof BaseProviderSchema.infer

export const ProviderOAuth2Schema = type({
  auth_mode: "'OAUTH2' | 'CUSTOM'",
  'token_params?': type({
    'grant_type?': "'authorization_code' | 'client_credentials'",
    '+': 'reject',
  }),
  'disable_pkce?': 'boolean',
  'refresh_params?': type({ grant_type: "'refresh_token'", '+': 'reject' }),
  'authorization_method?': "'body' | 'header'",
  'body_format?': "'form' | 'json'",
  'refresh_url?': 'string',
  'expires_in_unit?': "'milliseconds'",
  'token_request_auth_method?': "'basic' | 'custom' | 'private_key_jwt' | 'none'",
  '+': 'reject',
})

export type ProviderOAuth2 = typeof ProviderOAuth2Schema.infer

export const ProviderOAuth1Schema = type({
  auth_mode: "'OAUTH1'",
  request_url: 'string',
  'request_params?': type({}),
  'request_http_method?': "'GET' | 'PUT' | 'POST'",
  'token_http_method?': "'GET' | 'PUT' | 'POST'",
  signature_method: "'HMAC-SHA1' | 'RSA-SHA1' | 'PLAINTEXT'",
  '+': 'reject',
})

export type ProviderOAuth1 = typeof ProviderOAuth1Schema.infer

export const ProviderSchema = type(type(BaseProviderSchema).or(ProviderOAuth1Schema)).or(
  ProviderOAuth2Schema,
)

export type Provider = typeof ProviderSchema.infer

export const IntegrationSchema = type({
  unique_key: type('string').describe('The integration ID that you created in Nango.'),
  display_name: type('string').describe('The provider display name.'),
  provider: type('string').describe('The Nango API Configuration.'),
  'logo?': type('string').describe('Absolute path to the logo of this integration (svg)'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When it was created'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last time it was updated'),
  'forward_webhooks?': type('boolean').describe(
    "Whether webhooks received from this integration's provider are forwarded to your backend.",
  ),
  'missing_fields?': type('string[]').describe(
    'Credential fields the integration is missing, e.g. `oauth_client_id`. Empty when the integration is fully configured, when it uses Nango-provided credentials, or when the auth mode collects everything at connection time. Field names only, never values.\n',
  ),
  '+': 'reject',
})

export type Integration = typeof IntegrationSchema.infer

export const IntegrationCredentialsSchema = type(
  type(
    type(
      type(
        type({
          type: "'OAUTH1' | 'OAUTH2' | 'TBA'",
          client_id: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
          client_secret: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'scopes?': type(type('string').and(/^[0-9a-zA-Z:\/_.-]+(,[0-9a-zA-Z:\/_.-]+)*$/)).or(
            'null',
          ),
          'webhook_secret?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).or('null'),
        }),
      ).or(
        type({
          type: "'APP'",
          app_id: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
          app_link: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          private_key: type('string').and(
            /^-----BEGIN RSA PRIVATE KEY----.*-----END RSA PRIVATE KEY-----$/,
          ),
        }),
      ),
    ).or(
      type({
        type: "'CUSTOM'",
        client_id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        client_secret: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        app_id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        app_link: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        private_key: type('string').and(
          /^-----BEGIN RSA PRIVATE KEY----.*-----END RSA PRIVATE KEY-----$/,
        ),
      }),
    ),
  ).or(
    type({
      type: "'MCP_OAUTH2_GENERIC'",
      'client_name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ).or('null'),
      'client_uri?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      ).or('null'),
      'client_logo_uri?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      ).or('null'),
    }),
  ),
)
  .or(
    type({
      type: "'MCP_OAUTH2'",
      'client_id?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ).or('null'),
      'client_secret?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      'scopes?': type(
        type('string').and(/^(?:[0-9a-zA-Z:\/_.*-]+([, ]+[0-9a-zA-Z:\/_.*-]+)*)?$/),
      ).or('null'),
    }),
  )
  .describe(
    'Integration credentials schema for different authentication types, as returned in API responses (fields may be null).',
  )

export type IntegrationCredentials = typeof IntegrationCredentialsSchema.infer

export const IntegrationCredentialsWithConfigSchema = type(IntegrationCredentialsSchema)
  .or(
    type({
      type: "'INTEGRATION_CONFIG'",
      auth_mode: type('string').describe(
        "The provider's actual auth mode (e.g. AWS_SIGV4, TWO_STEP, API_KEY).",
      ),
      integration_config: type({ '[string]': 'string' }).describe(
        "The provider's `integration_config` values, keyed by the fields it declares.",
      ),
    }),
  )
  .describe(
    "Same as IntegrationCredentials, plus the shape returned for providers that declare an `integration_config` schema (e.g. aws-sigv4, epic, private-api-generic), alongside or instead of fixed credential fields. This variant is response-only -- it can't be submitted on create or update.\n",
  )

export type IntegrationCredentialsWithConfig = typeof IntegrationCredentialsWithConfigSchema.infer

export const IntegrationFullSchema = type(IntegrationSchema).and(
  type({
    'webhook_url?': type('string | null').describe(
      'Configure your integration webhooks to point to this URL',
    ),
    'credentials?': type(IntegrationCredentialsWithConfigSchema).or('null'),
    '+': 'reject',
  }),
)

export type IntegrationFull = typeof IntegrationFullSchema.infer

export const TagsSchema = type({
  '[string]': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
}).describe('Connection tags (key/value strings). Keys are normalized to lowercase.')

export type Tags = typeof TagsSchema.infer

export const EndUserSchema = type({
  id: type('string').describe('Uniquely identifies the end user.'),
  'email?': 'string',
  'display_name?': 'string',
  'tags?': type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
    ),
  }).describe('Tags associated with the end user. Only accepts strings values, up to 64 keys.'),
})

export type EndUser = typeof EndUserSchema.infer

export const ConnectSessionInputSchema = type({
  'tags?': TagsSchema,
  'end_user?': EndUserSchema.describe('Deprecated, use tags instead'),
  'organization?': type({
    id: type('string').describe('Uniquely identifies the organization the end user belongs to'),
    'display_name?': 'string',
  }).describe('Deprecated, use tags instead'),
  'allowed_integrations?': type('string[]').describe(
    'Filters which integrations the end user can interact with',
  ),
  'integrations_config_defaults?': type({
    '[string]': type({
      'user_scopes?': type('string').describe('User scopes (for Slack only)'),
      'authorization_params?': type('unknown').describe(
        'Query params passed to the OAuth flow (for OAuth2 only)',
      ),
      'connection_config?': type({
        'oauth_scopes_override?': type('string').describe('Override oauth scopes'),
        'oauth_client_id_override?': type('string').describe(
          'Set to empty string to allow end-users to provide their own OAuth client ID in Connect UI',
        ),
        'oauth_client_secret_override?': type('string').describe(
          'Set to empty string to allow end-users to provide their own OAuth client secret in Connect UI',
        ),
        '+': 'delete',
      }),
      '+': 'reject',
    }).describe('the unique name of an integration'),
  }),
  'overrides?': type({
    '[string]': type({
      'docs_connect?': type('string').describe(
        'Override the url of the docs we point to in the connect flow',
      ),
      '+': 'reject',
    }).describe('The unique name of an integration'),
  }),
  'webhook_url_override?': type('string').describe(
    "Override the environment's webhook URLs for the connection created by this session. When set, that connection's webhooks are sent only to this URL (the environment's primary and secondary URLs are bypassed).",
  ),
})

export type ConnectSessionInput = typeof ConnectSessionInputSchema.infer

export const ConnectSessionReconnectInputSchema = type({
  connection_id: 'string',
  integration_id: 'string',
  'tags?': TagsSchema,
  'end_user?': 'unknown',
  'organization?': 'unknown',
  'integrations_config_defaults?': 'unknown',
  'overrides?': 'unknown',
  'webhook_url_override?': 'unknown',
})

export type ConnectSessionReconnectInput = typeof ConnectSessionReconnectInputSchema.infer

export const ConnectSessionSchema = type({
  token: type('string').describe('The connect session token'),
  'connect_link?': type('string').describe(
    'The URL to directly connect the user to the integration. This can be used as a magic link.',
  ),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the token expires'),
  'browser_binding_token?': type('string').describe(
    'Value for the `nango_connect_session_binding` cookie. Returned only by `POST /connect/sessions` and `POST /connect/sessions/reconnect`, and absent when the instance has no signing key. Set it as an HttpOnly cookie on the Nango host so the session is bound to that browser. Only enforced on self-hosted instances that enable connect session browser binding.',
  ),
})

export type ConnectSession = typeof ConnectSessionSchema.infer

export const OAuth1CredentialsSchema = type({
  oauth_token: 'string',
  oauth_token_secret: 'string',
  type: "'OAUTH1'",
  '+': 'reject',
})

export type OAuth1Credentials = typeof OAuth1CredentialsSchema.infer

export const OAuth1CredentialsWithRawSchema = type(OAuth1CredentialsSchema).and(
  type({ raw: type({}), '+': 'reject' }),
)

export type OAuth1CredentialsWithRaw = typeof OAuth1CredentialsWithRawSchema.infer

export const OAuth2CredentialsSchema = type({
  access_token: 'string',
  'config_override?': type({ 'client_id?': 'string', 'client_secret?': 'string', '+': 'reject' }),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'refresh_token?': 'string',
  type: "'OAUTH2'",
  '+': 'reject',
})

export type OAuth2Credentials = typeof OAuth2CredentialsSchema.infer

export const OAuth2CredentialsWithRawSchema = type(OAuth2CredentialsSchema).and(
  type({ raw: type({}), '+': 'reject' }),
)

export type OAuth2CredentialsWithRaw = typeof OAuth2CredentialsWithRawSchema.infer

export const BasicApiCredentialsSchema = type({
  password: 'string',
  type: "'BASIC'",
  username: 'string',
  '+': 'reject',
})

export type BasicApiCredentials = typeof BasicApiCredentialsSchema.infer

export const ApiKeyCredentialsSchema = type({ apiKey: 'string', type: "'API_KEY'", '+': 'reject' })

export type ApiKeyCredentials = typeof ApiKeyCredentialsSchema.infer

export const AppCredentialsSchema = type({
  access_token: 'string',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  raw: type({}),
  type: "'APP'",
  '+': 'reject',
})

export type AppCredentials = typeof AppCredentialsSchema.infer

export const JwtCredentialsSchema = type({
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'issuerId?': 'string',
  privateKey: type(type({ id: 'string', secret: 'string', '+': 'reject' })).or('string'),
  'privateKeyId?': 'string',
  'token?': 'string',
  type: "'JWT'",
  '+': 'reject',
})

export type JwtCredentials = typeof JwtCredentialsSchema.infer

export const OAuth2ClientCredentialsSchema = type({
  client_id: 'string',
  client_secret: 'string',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  token: 'string',
  type: "'OAUTH2_CC'",
  '+': 'reject',
})

export type OAuth2ClientCredentials = typeof OAuth2ClientCredentialsSchema.infer

export const OAuth2ClientCredentialsWithRawSchema = type(OAuth2ClientCredentialsSchema).and(
  type({ raw: type({}), '+': 'reject' }),
)

export type OAuth2ClientCredentialsWithRaw = typeof OAuth2ClientCredentialsWithRawSchema.infer

export const AppStoreCredentialsSchema = type({
  access_token: 'string',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  private_key: 'string',
  'type?': "'APP_STORE'",
  '+': 'reject',
})

export type AppStoreCredentials = typeof AppStoreCredentialsSchema.infer

export const AppStoreCredentialsWithRawSchema = type(AppStoreCredentialsSchema).and(
  type({ raw: type({}), '+': 'reject' }),
)

export type AppStoreCredentialsWithRaw = typeof AppStoreCredentialsWithRawSchema.infer

export const UnauthCredentialsSchema = type({ '+': 'reject' })

export type UnauthCredentials = typeof UnauthCredentialsSchema.infer

export const CustomCredentialsSchema = type({ raw: type({}), type: "'CUSTOM'", '+': 'reject' })

export type CustomCredentials = typeof CustomCredentialsSchema.infer

export const TbaCredentialsSchema = type({
  config_override: type({ 'client_id?': 'string', 'client_secret?': 'string', '+': 'reject' }),
  token_id: 'string',
  token_secret: 'string',
  type: "'TBA'",
  '+': 'reject',
})

export type TbaCredentials = typeof TbaCredentialsSchema.infer

export const BillCredentialsSchema = type({
  dev_key: 'string',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  organization_id: 'string',
  password: 'string',
  'session_id?': 'string',
  type: "'BILL'",
  'user_id?': 'string',
  username: 'string',
  raw: 'unknown',
  '+': 'reject',
})

export type BillCredentials = typeof BillCredentialsSchema.infer

export const BillCredentialsWithRawSchema = type(BillCredentialsSchema).and(
  type({ raw: type({}), '+': 'reject' }),
)

export type BillCredentialsWithRaw = typeof BillCredentialsWithRawSchema.infer

export const TwoStepCredentialsSchema = type({
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  raw: type({}),
  'token?': 'string',
  type: "'TWO_STEP'",
  '+': 'reject',
})

export type TwoStepCredentials = typeof TwoStepCredentialsSchema.infer

export const SignatureCredentialsSchema = type({
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  password: 'string',
  'token?': 'string',
  type: "'SIGNATURE'",
  username: 'string',
  '+': 'reject',
})

export type SignatureCredentials = typeof SignatureCredentialsSchema.infer

export const AllAuthCredentialsSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(OAuth1CredentialsWithRawSchema).or(OAuth2CredentialsWithRawSchema),
                      ).or(BasicApiCredentialsSchema),
                    ).or(ApiKeyCredentialsSchema),
                  ).or(AppCredentialsSchema),
                ).or(JwtCredentialsSchema),
              ).or(OAuth2ClientCredentialsWithRawSchema),
            ).or(AppStoreCredentialsWithRawSchema),
          ).or(UnauthCredentialsSchema),
        ).or(CustomCredentialsSchema),
      ).or(TbaCredentialsSchema),
    ).or(BillCredentialsWithRawSchema),
  ).or(TwoStepCredentialsSchema),
).or(SignatureCredentialsSchema)

export type AllAuthCredentials = typeof AllAuthCredentialsSchema.infer

export const UnauthCredentialsWithTypeSchema = type({ type: "'NONE'", '+': 'reject' })

export type UnauthCredentialsWithType = typeof UnauthCredentialsWithTypeSchema.infer

export const ConnectionEndUserSchema = type({
  id: type('string').describe('Uniquely identifies the end user.'),
  'email?': 'string | null',
  'display_name?': 'string | null',
  'tags?': type('unknown').describe(
    'Tags associated with the end user. Only accepts strings values, up to 64 keys.',
  ),
  'organization?': type(
    type({
      id: type('string').describe('Uniquely identifies the organization the end user belongs to'),
      'display_name?': 'string | null',
    }),
  ).or('null'),
})

export type ConnectionEndUser = typeof ConnectionEndUserSchema.infer

export const ConnectionErrorSchema = type({ type: "'auth' | 'sync'", log_id: 'string' })

export type ConnectionError = typeof ConnectionErrorSchema.infer

export const ConnectionFullSchema = type({
  id: 'number.integer',
  connection_id: 'string',
  provider_config_key: 'string',
  provider: 'string',
  errors: type(ConnectionErrorSchema).array(),
  'end_user?': type(ConnectionEndUserSchema).or('null'),
  metadata: 'unknown',
  connection_config: 'unknown',
  tags: TagsSchema,
  created_at: 'string',
  updated_at: 'string',
  last_fetched_at: 'string',
  credentials: AllAuthCredentialsSchema,
})

export type ConnectionFull = typeof ConnectionFullSchema.infer

export const NangoModelFieldSchema = scope({
  NangoModelFieldSchema: {
    'array?': 'boolean',
    'dynamic?': 'boolean',
    'model?': 'boolean',
    name: 'string',
    'optional?': 'boolean',
    'tsType?': 'boolean',
    'union?': 'boolean',
    value: 'string | number | boolean | unknown',
    '+': 'reject',
  },
}).export().NangoModelFieldSchema

export type NangoModelField = typeof NangoModelFieldSchema.infer

export const NangoModelSchema = type({
  fields: type(NangoModelFieldSchema).array(),
  'isAnon?': 'boolean',
  name: 'string',
  '+': 'reject',
})

export type NangoModel = typeof NangoModelSchema.infer

export const IntegrationNangoManagedCredentialsInputSchema = type({
  type: "'NANGO_MANAGED'",
  '+': 'reject',
}).describe(
  "Uses a Nango-managed developer app instead of your own credentials. Only available when creating an integration for an `OAUTH1`, `OAUTH2`, or `APP` provider that Nango has a managed app for. Can't be combined with `integration_config` or `custom`, and the credentials can't be edited afterwards.\n",
)

export type IntegrationNangoManagedCredentialsInput =
  typeof IntegrationNangoManagedCredentialsInputSchema.infer

export const IntegrationCredentialsInputSchema = type(
  type(
    type(
      type(
        type({
          type: "'OAUTH1' | 'OAUTH2' | 'TBA'",
          'client_id?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
          'client_secret?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'scopes?': type('string').and(/^(?:[0-9a-zA-Z:\/_.*-]+(,[0-9a-zA-Z:\/_.*-]+)*)?$/),
          'webhook_secret?': type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
          '+': 'reject',
        }),
      ).or(
        type({
          type: "'APP'",
          'app_id?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
          'app_link?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'private_key?': type('string').and(
            /^-----BEGIN RSA PRIVATE KEY----[\s\S]*-----END RSA PRIVATE KEY-----$/,
          ),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        type: "'CUSTOM'",
        'client_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'app_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'app_link?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'private_key?': type('string').and(
          /^-----BEGIN RSA PRIVATE KEY----[\s\S]*-----END RSA PRIVATE KEY-----$/,
        ),
        '+': 'reject',
      }),
    ),
  ).or(
    type({
      type: "'MCP_OAUTH2_GENERIC'",
      'client_name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'client_uri?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A URL, or an empty string.'),
      'client_logo_uri?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      '+': 'reject',
    }),
  ),
)
  .or(
    type({
      type: "'MCP_OAUTH2'",
      'client_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'client_secret?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'scopes?': type('string').and(/^(?:[0-9a-zA-Z:\/_.*-]+([, ]+[0-9a-zA-Z:\/_.*-]+)*)?$/),
      '+': 'reject',
    }),
  )
  .describe(
    'Integration credentials schema accepted in create/update request bodies. Only `type` is required: developer app credentials can be omitted at creation and supplied later, either with an update request or per connection at connection time. Fields left out of an update are kept as-is rather than cleared. MCP_OAUTH2 is the exception — static creation requires both client_id and client_secret, while dynamic and CIMD providers reject those fields because Nango manages them. Optional fields must not be null.\n',
  )

export type IntegrationCredentialsInput = typeof IntegrationCredentialsInputSchema.infer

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
  query: {
    '~standard': type({
      'search?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(CatalogProviderSchema).array(),
      pagination: type({
        total: 'number.integer',
        page: 'number.integer',
        limit: 'number.integer',
      }),
    })['~standard'],
  },
})

export const getCatalogProvidersProviderHandler = defineHandler({
  param: { '~standard': type({ provider: 'string' })['~standard'] },
  response: { '~standard': type({ data: CatalogProviderSchema })['~standard'] },
})

export const getCatalogProvidersProviderFunctionsHandler = defineHandler({
  param: { '~standard': type({ provider: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'type?': "'sync' | 'tool'",
      'search?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(CatalogFunctionSchema).array(),
      pagination: type({
        total: 'number.integer',
        page: 'number.integer',
        limit: 'number.integer',
      }),
    })['~standard'],
  },
})

export const getCatalogProvidersProviderFunctionsNameHandler = defineHandler({
  param: { '~standard': type({ provider: 'string', name: 'string' })['~standard'] },
  query: { '~standard': type({ 'type?': "'sync' | 'tool'" })['~standard'] },
  response: { '~standard': type({ data: CatalogFunctionDetailSchema })['~standard'] },
})

export const getProvidersHandler = defineHandler({
  response: { '~standard': type({ data: type(ProviderSchema).array() })['~standard'] },
})

export const getProvidersProviderHandler = defineHandler({
  param: { '~standard': type({ provider: 'string' })['~standard'] },
  response: { '~standard': type({ data: ProviderSchema })['~standard'] },
})

export const getProvidersProviderTemplatesHandler = defineHandler({
  param: { '~standard': type({ provider: 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(ProviderTemplateFunctionSchema).array() })['~standard'],
  },
})

export const getIntegrationsHandler = defineHandler({
  response: { '~standard': type({ data: type(IntegrationSchema).array() })['~standard'] },
})

export const postIntegrationsHandler = defineHandler({
  json: {
    '~standard': type({
      unique_key: type('string').describe(
        'A unique integration ID, which you will use in the other API calls to reference this integration.',
      ),
      provider: type('string').describe('The provider unique name.'),
      'display_name?': type('string').describe('The integration display name.'),
      'forward_webhooks?': type('boolean').describe(
        'Whether to forward webhooks received for this integration. Defaults to true.',
      ),
      'credentials?': type(IntegrationCredentialsInputSchema)
        .or(IntegrationNangoManagedCredentialsInputSchema)
        .describe(
          'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
        ),
      'integration_config?': type({ '[string]': 'string' }).describe(
        'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
      ),
      'custom?': type({ '[string]': 'string' }).describe(
        'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ data: IntegrationSchema })['~standard'] },
})

export const postIntegrationsQuickstartHandler = defineHandler({
  json: {
    '~standard': type({
      unique_key: type('string').describe(
        'A unique integration ID, which you will use in the other API calls to reference this integration.',
      ),
      provider: type('string').describe('The provider unique name.'),
      'display_name?': type('string').describe('The integration display name.'),
      'forward_webhooks?': type('boolean').describe(
        'Whether to forward webhooks for this integration.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ data: IntegrationSchema })['~standard'] },
})

export const getIntegrationsUniqueKeyHandler = defineHandler({
  param: { '~standard': type({ uniqueKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'webhook' | 'credentials'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ data: IntegrationFullSchema })['~standard'] },
})

export const deleteIntegrationsUniqueKeyHandler = defineHandler({
  param: { '~standard': type({ uniqueKey: 'string' })['~standard'] },
  response: { '~standard': type({ success: 'boolean' })['~standard'] },
})

export const patchIntegrationsUniqueKeyHandler = defineHandler({
  param: { '~standard': type({ uniqueKey: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'unique_key?': type('string').describe(
        'A unique integration ID, which you will use in the other API calls to reference this integration.',
      ),
      'display_name?': type('string').describe('The integration display name.'),
      'forward_webhooks?': type('boolean').describe(
        'Whether to forward webhooks received for this integration.',
      ),
      'credentials?': IntegrationCredentialsInputSchema.describe(
        'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
      ),
      'integration_config?': type({ '[string]': 'string' }).describe(
        'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
      ),
      'custom?': type({ '[string]': 'string' }).describe(
        'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ data: IntegrationSchema })['~standard'] },
})

export const getIntegrationsUniqueKeyFunctionsHandler = defineHandler({
  param: { '~standard': type({ uniqueKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'type?': "'sync' | 'on-event' | 'tool'",
      'search?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(ListedNangoFunctionSchema).array(),
      pagination: type({
        total: 'number.integer',
        page: 'number.integer',
        limit: 'number.integer',
      }),
    })['~standard'],
  },
})

export const getIntegrationsUniqueKeyFunctionsNameHandler = defineHandler({
  param: { '~standard': type({ uniqueKey: 'string', name: 'string' })['~standard'] },
  query: { '~standard': type({ 'type?': "'sync' | 'on-event' | 'tool'" })['~standard'] },
  response: { '~standard': type({ data: ListedNangoFunctionSchema })['~standard'] },
})

export const deleteIntegrationsUniqueKeyFunctionsNameHandler = defineHandler({
  param: { '~standard': type({ uniqueKey: 'string', name: 'string' })['~standard'] },
  query: { '~standard': type({ type: "'action' | 'sync' | 'tool' | 'function'" })['~standard'] },
  response: { '~standard': type({ data: type({ success: 'boolean' }) })['~standard'] },
})

export const getIntegrationsUniqueKeyFunctionsNameCodeHandler = defineHandler({
  param: { '~standard': type({ uniqueKey: 'string', name: 'string' })['~standard'] },
  query: { '~standard': type({ 'type?': "'sync' | 'on-event' | 'tool'" })['~standard'] },
  response: {
    '~standard': type({
      type: type("'sync' | 'action' | 'on-event' | 'tool'").describe(
        'The function type. `action` is deprecated.',
      ),
      code: type('string').describe('The TypeScript source code of the function.'),
    })['~standard'],
  },
})

export const getConnectionHandler = defineHandler({
  query: {
    '~standard': type({
      'connectionId?': 'string',
      'search?': 'string',
      'endUserId?': 'string',
      'endUserOrganizationId?': 'string',
      'tags?': TagsSchema,
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      connections: type(
        type({
          id: type('number.integer').describe('The internal Nango ID used for the connection.'),
          connection_id: type('string').describe(
            'The connection ID used to create the connection.',
          ),
          provider: type('string').describe('The Nango API Configuration.'),
          provider_config_key: type('string').describe(
            'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
          ),
          created: type('string').describe('Connection creation date.'),
          metadata: type(type({}))
            .or('null')
            .describe('Custom metadata attached to the connection'),
          tags: TagsSchema,
          errors: type(ConnectionErrorSchema)
            .array()
            .describe(
              'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
            ),
          'end_user?': type(ConnectionEndUserSchema).or('null'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postConnectionHandler = defineHandler({
  json: {
    '~standard': type({
      'connection_id?': type('string').describe('The connection ID used to create the connection.'),
      provider_config_key: type('string').describe('The integration ID that you created on Nango.'),
      'access_token?': type('string').describe('(OAuth 2, required) Existing access token.'),
      'refresh_token?': type('string').describe(
        '(OAuth 2, optional) Pass the refresh token if you have it.',
      ),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('(OAuth 2, optional) Safer and preferred.'),
      'expires_in?': type('number.integer').describe('(OAuth 2, optional) In seconds.'),
      'no_expiration?': type('boolean').describe(
        "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
      ),
      'oauth_client_id_override?': type('string').describe(
        "(OAuth2, optional) Override the integration's OAuth client id",
      ),
      'oauth_client_secret_override?': type('string').describe(
        "(OAuth2, optional) Override the integration's OAuth client secret",
      ),
      'oauth_token?': type('string').describe(
        '(OAuth 1, required) The client token to be attached to the connection.',
      ),
      'oauth_token_secret?': type('string').describe(
        '(OAuth 1, required) The client token secret to be attached to the connection.',
      ),
      'metadata?': type({}).describe(
        '(OAuth, required for some APIs) Metadata to be attached to the connection.',
      ),
      'connection_config?': type({}).describe(
        '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
      ),
      'username?': type('string').describe(
        '(Basic, required) username to be attached to the connection.',
      ),
      'password?': type('string').describe(
        '(Basic, required) password to be attached to the connection.',
      ),
      'api_key?': type('string').describe(
        '(API Key, required) API key to be attached to the connection.',
      ),
    })['~standard'],
  },
})

export const getConnectionConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      provider_config_key: 'string',
      'force_refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'refresh_token?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ConnectionFullSchema['~standard'] },
})

export const deleteConnectionConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string' })['~standard'] },
  query: { '~standard': type({ provider_config_key: 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postConnectionMetadataHandler = defineHandler({
  json: {
    '~standard': type({
      connection_id: type(
        type('string').describe('The connection ID used to set the metadata on.'),
      ).or(
        type('string[]').describe(
          'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
      provider_config_key: type('string').describe(
        'The integration ID used to create the connection (aka Unique Key).',
      ),
      metadata: type({}),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'connection_id?': type(
        type('string').describe(
          'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
        ),
      ).or(
        type('string[]').describe(
          'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
      'provider_config_key?': type('string').describe(
        'The integration ID used to create the connection (aka Unique Key).',
      ),
      'metadata?': type({}),
    })['~standard'],
  },
})

export const patchConnectionMetadataHandler = defineHandler({
  json: {
    '~standard': type({
      connection_id: type(
        type('string').describe(
          'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
        ),
      ).or(
        type('string[]').describe(
          'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
      provider_config_key: type('string').describe(
        'The integration ID used to create the connection (aka Unique Key).',
      ),
      metadata: type({}),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'connection_id?': type(
        type('string').describe(
          'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
        ),
      ).or(
        type('string[]').describe(
          'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
      'provider_config_key?': type('string').describe(
        'The integration ID used to create the connection (aka Unique Key).',
      ),
      'metadata?': type({}),
    })['~standard'],
  },
})

export const postConnectionConnectionIdMetadataHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'provider-config-key': 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
})

export const patchConnectionConnectionIdMetadataHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'provider-config-key': 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getConnectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'connectionId?': 'string',
      'search?': 'string',
      'endUserId?': 'string',
      'endUserOrganizationId?': 'string',
      'tags?': TagsSchema,
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      connections: type(
        type({
          id: type('number.integer').describe('The internal Nango ID used for the connection.'),
          connection_id: type('string').describe(
            'The connection ID used to create the connection.',
          ),
          provider: type('string').describe('The Nango API Configuration.'),
          provider_config_key: type('string').describe(
            'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
          ),
          created: type('string').describe('Connection creation date.'),
          metadata: type(type({}))
            .or('null')
            .describe('Custom metadata attached to the connection'),
          tags: TagsSchema,
          errors: type(ConnectionErrorSchema)
            .array()
            .describe(
              'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
            ),
          'end_user?': type(ConnectionEndUserSchema).or('null'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postConnectionsHandler = defineHandler({
  json: {
    '~standard': type({
      provider_config_key: type('string').describe('The integration ID that you created on Nango.'),
      'metadata?': type({}).describe(
        '(OAuth, required for some APIs) Metadata to be attached to the connection.',
      ),
      'connection_id?': type('string').describe('The connection ID used to create the connection.'),
      'connection_config?': type({}).describe(
        '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
      ),
      credentials: type(
        type(
          type(
            type(
              type(
                type(type(OAuth1CredentialsSchema).or(OAuth2CredentialsSchema)).or(
                  BasicApiCredentialsSchema,
                ),
              ).or(ApiKeyCredentialsSchema),
            ).or(OAuth2ClientCredentialsSchema),
          ).or(UnauthCredentialsWithTypeSchema),
        ).or(TbaCredentialsSchema),
      )
        .or(type({ type: "'APP'", app_id: 'string', installation_id: 'string', '+': 'reject' }))
        .describe('The credentials to be attached to the connection.'),
      'tags?': TagsSchema,
      'end_user?': EndUserSchema.describe('Deprecated, use tags instead'),
    })['~standard'],
  },
  response: { '~standard': ConnectionFullSchema['~standard'] },
})

export const getConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      provider_config_key: 'string',
      'force_refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'refresh_token?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'refresh_github_app_jwt_token?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ConnectionFullSchema['~standard'] },
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string' })['~standard'] },
  query: { '~standard': type({ provider_config_key: 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const patchConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string' })['~standard'] },
  query: { '~standard': type({ provider_config_key: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'tags?': TagsSchema,
      'webhook_url_override?': type('string').describe(
        "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
      ),
      'end_user?': EndUserSchema.describe('Deprecated, use tags instead'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postConnectionsMetadataHandler = defineHandler({
  json: {
    '~standard': type({
      connection_id: type(
        type('string').describe('The connection ID used to set the metadata on.'),
      ).or(
        type('string[]').describe(
          'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
      provider_config_key: type('string').describe(
        'The integration ID used to create the connection (aka Unique Key).',
      ),
      metadata: type({}),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'connection_id?': type(
        type('string').describe(
          'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
        ),
      ).or(
        type('string[]').describe(
          'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
      'provider_config_key?': type('string').describe(
        'The integration ID used to create the connection (aka Unique Key).',
      ),
      'metadata?': type({}),
    })['~standard'],
  },
})

export const patchConnectionsMetadataHandler = defineHandler({
  json: {
    '~standard': type({
      connection_id: type(
        type('string').describe(
          'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
        ),
      ).or(
        type('string[]').describe(
          'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
      provider_config_key: type('string').describe(
        'The integration ID used to create the connection (aka Unique Key).',
      ),
      metadata: type({}),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'connection_id?': type(
        type('string').describe(
          'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
        ),
      ).or(
        type('string[]').describe(
          'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
      'provider_config_key?': type('string').describe(
        'The integration ID used to create the connection (aka Unique Key).',
      ),
      'metadata?': type({}),
    })['~standard'],
  },
})

export const postConnectionsConnectionIdToolsNameCallsHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'provider-config-key?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'input?': type('unknown').describe(
        "Input matching the tool's schema. Omit for tools that take no input.",
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getScriptsConfigHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'nango' | 'openai'" })['~standard'] },
  response: {
    '~standard': type({
      'providerConfigKey?': 'string',
      'syncs?': type(
        type({
          'id?': 'number',
          'name?': 'string',
          'enabled?': 'boolean',
          'type?': 'string',
          'json_schema?': type({}),
          'runs?': 'string',
          'track_deletes?': 'boolean',
          'auto_start?': 'boolean',
          'last_deployed?': 'string',
          'is_public?': 'boolean',
          'pre_built?': 'boolean',
          'version?': 'string',
          'attributes?': type({}),
          'input?': type({}),
          'returns?': 'string[]',
          'description?': 'string',
          'scopes?': 'string[]',
          'endpoints?': type(type({})).array(),
          'webhookSubscriptions?': 'string[]',
          'models?': type(type({ name: 'string', 'fields?': 'unknown[]' })).array(),
        }),
      ).array(),
      'actions?': type(
        type({
          'id?': 'number',
          'name?': 'string',
          'type?': 'string',
          'last_deployed?': 'string',
          'is_public?': 'boolean',
          'pre_built?': 'boolean',
          'version?': 'string',
          'attributes?': type({}),
          'input?': type({}),
          'returns?': type({}),
          'description?': 'string',
          'scopes?': 'string[]',
          'endpoints?': type(type({})).array(),
          'models?': type(type({ name: 'string', 'fields?': 'unknown[]' })).array(),
        }),
      )
        .array()
        .describe('Deprecated action definitions. Use tools for new on-demand functions.'),
      'on-events?': 'string[]',
      'provider?': 'string',
    })['~standard'],
  },
})

export const postFunctionsCompileHandler = defineHandler({
  json: { '~standard': FunctionCompileRequestSchema['~standard'] },
  response: { '~standard': FunctionCompileResponseSchema['~standard'] },
})

export const postFunctionsDryrunsHandler = defineHandler({
  json: { '~standard': FunctionDryrunRequestSchema['~standard'] },
  response: { '~standard': FunctionDryrunCreateResponseSchema['~standard'] },
})

export const getFunctionsDryrunsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': FunctionDryrunResponseSchema['~standard'] },
})

export const postFunctionsDeploymentsHandler = defineHandler({
  json: { '~standard': FunctionDeploymentRequestSchema['~standard'] },
  response: { '~standard': FunctionDeploymentResponseSchema['~standard'] },
})

export const getFunctionsDeploymentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': FunctionDeploymentResultResponseSchema['~standard'] },
})

export const getRecordsHandler = defineHandler({
  query: {
    '~standard': type({
      model: 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': "'added' | 'updated' | 'deleted'",
      'modified_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'delta?': 'string',
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 100')),
      ),
      'variant?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'connection-id': 'string', 'provider-config-key': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'records?': type(
        type({
          'your-properties?': type('string').describe('The data Nango synced in for you'),
          '_nango_metadata?': type({
            'deleted_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('The timestamp at which Nango detected the record as deleted'),
            'last_action?': type("'ADDED' | 'UPDATED' | 'DELETED'").describe(
              'The last action seen on this record',
            ),
            'first_seen_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The timestamp at which Nango first saw this record'),
            'last_modified_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The timestamp at which Nango last detected a change to this record'),
            'cursor?': type('string').describe(
              'The current cursor of the record. Use this to fetch records updated after this record',
            ),
            'pruned_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('The timestamp at which the record payload was pruned (emptied)'),
          }),
        }),
      ).array(),
      'next_cursor?': type('string').describe('The base64-encoded cursor for pagination'),
    })['~standard'],
  },
})

export const patchRecordsPruneHandler = defineHandler({
  header: {
    '~standard': type({ 'connection-id': 'string', 'provider-config-key': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      model: type('string').describe('The data model to prune records from'),
      'variant?': type('string').describe('The variant of the model'),
      until_cursor: type('string').describe(
        'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
      ),
      'limit?': type('number.integer >= 1 & number.integer <= 10000').describe(
        'The maximum number of records to prune in this request. Defaults to 1000.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: type('number.integer').describe('The number of records pruned in this request'),
      has_more: type('boolean').describe(
        'Indicates if there are potentially more records to prune.\n- `true`: There may be more records that need pruning\n- `false`: All records up to the cursor have been pruned',
      ),
    })['~standard'],
  },
})

export const postSyncTriggerHandler = defineHandler({
  json: {
    '~standard': type({
      provider_config_key: type('string').describe(
        'The ID of the integration that you established within Nango.',
      ),
      'connection_id?': type('string').describe(
        'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
      ),
      syncs: type(
        type(type('string').describe('Sync name'))
          .array()
          .describe(
            'A list of sync names that you wish to pause. If empty, all syncs are triggered',
          ),
      ).or(
        type(
          type({
            name: type('string').describe('The name of the sync'),
            'variant?': type('string').describe('The variant name'),
          }),
        )
          .array()
          .describe(
            'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
          ),
      ),
      'opts?': type({
        'reset?': type('boolean').describe(
          'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
        ),
        'emptyCache?': type('boolean').describe(
          'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
        ),
      }).describe('Options for triggering the sync.'),
    })['~standard'],
  },
  response: { '~standard': type({ success: 'boolean' })['~standard'] },
})

export const postSyncStartHandler = defineHandler({
  json: {
    '~standard': type({
      provider_config_key: type('string').describe(
        'The ID of the integration that you established within Nango.',
      ),
      'connection_id?': type('string').describe(
        'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
      ),
      syncs: type(
        type(type('string').describe('Sync name'))
          .array()
          .describe(
            'A list of sync names that you wish to start. If empty, all syncs are triggered',
          ),
      ).or(
        type(
          type({
            name: type('string').describe('The name of the sync'),
            'variant?': type('string').describe('The variant name'),
          }),
        )
          .array()
          .describe(
            'A list of sync object (with a name and variant properties) that you wish to start.',
          ),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ success: 'boolean' })['~standard'] },
})

export const postSyncPauseHandler = defineHandler({
  json: {
    '~standard': type({
      provider_config_key: type('string').describe(
        'The ID of the integration that you established within Nango.',
      ),
      'connection_id?': type('string').describe(
        'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
      ),
      syncs: type(
        type(type('string').describe('Sync name'))
          .array()
          .describe(
            'A list of sync names that you wish to pause. If empty, all syncs are triggered',
          ),
      ).or(
        type(
          type({
            name: type('string').describe('The name of the sync'),
            'variant?': type('string').describe('The variant name'),
          }),
        )
          .array()
          .describe(
            'A list of sync object (with a name and variant properties) that you wish to start.',
          ),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ success: 'boolean' })['~standard'] },
})

export const getSyncStatusHandler = defineHandler({
  query: {
    '~standard': type({
      provider_config_key: 'string',
      syncs: 'string',
      'connection_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'syncs?': type(
        type({
          'id?': type('string').describe('The unique identifier for the sync.'),
          'connection_id?': type('string').describe('The ID of the connection'),
          'name?': type('string').describe('The name of the sync.'),
          'variant?': type('string').describe('The variant of the sync.'),
          'status?': type("'RUNNING' | 'PAUSED' | 'STOPPED' | 'SUCCESS' | 'ERROR'").describe(
            'The current status of the sync.',
          ),
          'type?': type("'INCREMENTAL' | 'INITIAL'").describe(
            'The most recent sync type completed',
          ),
          'finishedAt?': type('string').describe('ISO string of the most recently completed sync'),
          'nextScheduledSyncAt?': type('string').describe(
            'ISO string of the next scheduled sync time',
          ),
          'frequency?': type('string').describe('The execution frequency of the sync'),
          'latestResult?': type({}).describe(
            'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
          ),
          'recordCount?': type({}).describe(
            'Total count of records for each model synced by the sync',
          ),
          'checkpoint?': type(type({}))
            .or('null')
            .describe('Last checkpoint saved during sync execution. Null if no checkpoint exists.'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postSyncNameVariantVariantHandler = defineHandler({
  param: { '~standard': type({ name: 'string', variant: 'string' })['~standard'] },
  json: {
    '~standard': type({
      provider_config_key: type('string').describe(
        'The integration ID used when creating the connection',
      ),
      connection_id: type('string').describe(
        'The ID of the connection to create the sync variant for',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('string').describe('The unique identifier for the created sync variant'),
      name: type('string').describe('The name of the sync'),
      variant: type('string').describe('The name of the variant'),
    })['~standard'],
  },
})

export const deleteSyncNameVariantVariantHandler = defineHandler({
  param: { '~standard': type({ name: 'string', variant: 'string' })['~standard'] },
  json: {
    '~standard': type({
      provider_config_key: type('string').describe(
        'The integration ID used when creating the connection',
      ),
      connection_id: type('string').describe(
        'The ID of the connection the sync variant belongs to',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      success: type('boolean').describe('Indicates if the deletion was successful'),
    })['~standard'],
  },
})

export const putSyncUpdateConnectionFrequencyHandler = defineHandler({
  json: {
    '~standard': type({
      provider_config_key: type('string').describe(
        'The ID of the integration you established within Nango',
      ),
      connection_id: type('string').describe('The ID of the connection'),
      sync_name: type('string').describe('The name of the sync you want to update'),
      'sync_variant?': type('string').describe('The variant of the sync you want to update'),
      frequency: type('string | null').describe(
        "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'frequency?': type('string').describe('The updated frequency value') })[
      '~standard'
    ],
  },
})

export const getActionActionIdHandler = defineHandler({
  param: { '~standard': type({ actionId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'your-properties?': type('string').describe('The data returned by the action'),
    }).describe('The data returned by the action')['~standard'],
  },
})

export const postActionTriggerHandler = defineHandler({
  header: {
    '~standard': type({
      'connection-id': 'string',
      'provider-config-key': 'string',
      'x-async?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'x-max-retries?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 5'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      action_name: type('string').describe('The name of the action to trigger.'),
      'input?': type({}).describe("The necessary input for your action's 'exec' function."),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ 'your-properties?': type({}).describe('The data returned by the action') }).describe(
        'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
      ),
    ).or(
      type({
        statusUrl: type('string').describe('URL to poll for the action result'),
        id: type('string').describe('Unique identifier for the asynchronous action'),
      }).describe(
        'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
      ),
    )['~standard'],
  },
})

export const getEnvironmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('string')
        .and(/^[a-z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          id: type('number.integer').describe('Numeric environment ID.'),
          uuid: type('string.uuid').describe(
            'Environment UUID. Use this in account-level API calls for this environment.',
          ),
          name: type('string').describe('The environment name.'),
          is_production: type('boolean').describe('Whether the environment is production.'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postEnvironmentsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[a-z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved name `prod` is always treated as production.',
        ),
      'is_production?': type('boolean').describe(
        'Whether to mark the environment as production. Defaults to false, except for the reserved name `prod`.',
      ),
      'callback_url?': type('string.url').describe(
        'Custom OAuth callback URL for this environment.',
      ),
      'hmac_key?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'Legacy public-key authorization HMAC key. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
        ),
      'hmac_enabled?': type('boolean').describe(
        'Whether legacy public-key authorization HMAC verification is enabled. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
      ),
      'slack_notifications?': type('boolean').describe(
        'Whether Slack notifications are enabled for this environment.',
      ),
      'otlp_endpoint?': type('string').describe(
        'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
      ),
      'otlp_headers?': type(
        type(
          type({
            name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            value: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
              ),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('unknown[] <= 100'))
        .describe(
          'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Maximum 100 headers.',
        ),
      'webhooks?': type({
        'primary_url?': type('string').describe(
          'First webhook destination. Use an empty string for no destination.',
        ),
        'secondary_url?': type('string').describe(
          'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination.',
        ),
        'on_sync_completion_always?': type('boolean').describe(
          'Send sync completion webhooks even when no records were added, updated, or deleted.',
        ),
        'on_auth_creation?': type('boolean').describe(
          'Send webhooks when connections are created.',
        ),
        'on_auth_refresh_error?': type('boolean').describe(
          'Send webhooks when refreshing connection credentials fails.',
        ),
        'on_sync_error?': type('boolean').describe('Send webhooks when sync functions fail.'),
        'on_async_action_completion?': type('boolean').describe(
          'Send webhooks when deprecated asynchronous action functions complete.',
        ),
        'on_connection_deletion?': type('boolean').describe(
          'Send webhooks when connections are deleted.',
        ),
        'signing_key?': type('string.uuid').describe(
          'Key used to sign webhooks sent from this environment. Must be a UUID. Defaults to a randomly generated UUID.',
        ),
        '+': 'reject',
      }).describe(
        'Initial webhook settings. Omitted URLs default to null; omitted subscription flags default to true.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type({
        id: 'number.integer',
        uuid: 'string.uuid',
        name: 'string',
        is_production: 'boolean',
        callback_url: 'string.url',
        slack_notifications: 'boolean',
        otlp_endpoint: 'string | null',
        otlp_headers: type(type({ name: 'string', value: 'string' })).array(),
        webhooks: type({
          primary_url: 'string | null',
          secondary_url: 'string | null',
          on_sync_completion_always: 'boolean',
          on_auth_creation: 'boolean',
          on_auth_refresh_error: 'boolean',
          on_sync_error: 'boolean',
          on_async_action_completion: 'boolean',
          on_connection_deletion: 'boolean',
          signing_key: 'string.uuid',
        }),
      }),
    })['~standard'],
  },
})

export const getEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: { '~standard': type({ environmentUuid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'with_secrets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type({
        id: 'number.integer',
        uuid: 'string.uuid',
        name: 'string',
        is_production: 'boolean',
        callback_url: 'string.url',
        slack_notifications: 'boolean',
        otlp_endpoint: 'string | null',
        'otlp_headers?': type(type({ name: 'string', value: 'string' }))
          .array()
          .describe('Only included when with_secrets=true.'),
        webhooks: type({
          primary_url: 'string | null',
          secondary_url: 'string | null',
          on_sync_completion_always: 'boolean',
          on_auth_creation: 'boolean',
          on_auth_refresh_error: 'boolean',
          on_sync_error: 'boolean',
          on_async_action_completion: 'boolean',
          on_connection_deletion: 'boolean',
          'signing_key?': type('string').describe(
            'Current webhook signing key. Only included when with_secrets=true.',
          ),
        }),
      }),
    })['~standard'],
  },
})

export const deleteEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: { '~standard': type({ environmentUuid: 'string.uuid' })['~standard'] },
})

export const patchEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: { '~standard': type({ environmentUuid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .and(/^[a-z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved prod environment cannot be renamed.',
        ),
      'is_production?': type('boolean').describe(
        'Change the production flag. Requires account:environments:set_production in addition to account:environments:update. The reserved prod environment cannot have its production flag changed.',
      ),
      'callback_url?': type('string.url').describe(
        'Custom OAuth callback URL for this environment.',
      ),
      'slack_notifications?': type('boolean').describe(
        'Whether Slack notifications are enabled for this environment.',
      ),
      'otlp_endpoint?': type('string').describe(
        'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
      ),
      'otlp_headers?': type(
        type(
          type({
            name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            value: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
              ),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 100'))
        .describe(
          'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Replaces the entire header set; pass an empty array to clear it. Omitted headers are preserved. Maximum 100 headers.',
        ),
      'webhooks?': type({
        'primary_url?': type('string | null').describe(
          'First webhook destination. Use an empty string for no destination. Pass null to clear the URL.',
        ),
        'secondary_url?': type('string | null').describe(
          'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination. Pass null to clear the URL.',
        ),
        'on_sync_completion_always?': type('boolean').describe(
          'Send sync completion webhooks even when no records were added, updated, or deleted.',
        ),
        'on_auth_creation?': type('boolean').describe(
          'Send webhooks when connections are created.',
        ),
        'on_auth_refresh_error?': type('boolean').describe(
          'Send webhooks when refreshing connection credentials fails.',
        ),
        'on_sync_error?': type('boolean').describe('Send webhooks when sync functions fail.'),
        'on_async_action_completion?': type('boolean').describe(
          'Send webhooks when asynchronous action functions complete.',
        ),
        'on_connection_deletion?': type('boolean').describe(
          'Send webhooks when connections are deleted.',
        ),
        '+': 'reject',
      }).describe('Partial webhook settings. Omitted fields retain their existing values.'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ success: 'true' })['~standard'] },
})

export const getEnvironmentsEnvironmentUuidApiKeysHandler = defineHandler({
  param: { '~standard': type({ environmentUuid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'display_name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          id: type('number.integer').describe('Numeric API-key ID.'),
          uuid: type('string.uuid').describe('API-key UUID.'),
          display_name: 'string',
          scopes: 'string[]',
          last_used_at: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postEnvironmentsEnvironmentUuidApiKeysHandler = defineHandler({
  param: { '~standard': type({ environmentUuid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      display_name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Display name for the key. Must be unique within the environment.'),
      'scopes?': type('string[]')
        .and(type('unknown[] >= 1'))
        .describe(
          'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
        ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type({
        id: type('number.integer').describe('Numeric key ID.'),
        uuid: type('string.uuid').describe('API key UUID. Use this to delete the key later.'),
        display_name: 'string',
        scopes: type('string[]').describe(
          'Scopes granted to the key. `environment:*` when no scopes were specified.',
        ),
        secret: type('string').describe(
          'The API key secret. Store it now; it is not returned again.',
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    })['~standard'],
  },
})

export const getEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler = defineHandler({
  param: {
    '~standard': type({ environmentUuid: 'string.uuid', keyUuid: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      data: type({
        id: 'number.integer',
        uuid: 'string.uuid',
        display_name: 'string',
        scopes: 'string[]',
        secret: type('string').describe('The Environment API-key secret.'),
        last_used_at: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    })['~standard'],
  },
})

export const deleteEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler = defineHandler({
  param: {
    '~standard': type({ environmentUuid: 'string.uuid', keyUuid: 'string.uuid' })['~standard'],
  },
  response: { '~standard': type({ success: 'boolean' })['~standard'] },
})

export const patchEnvironmentsEnvironmentUuidApiKeysKeyUuidHandler = defineHandler({
  param: {
    '~standard': type({ environmentUuid: 'string.uuid', keyUuid: 'string.uuid' })['~standard'],
  },
  json: {
    '~standard': type({
      'display_name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('New display name for the key. Must be unique within the environment.'),
      'scopes?': type('string[]')
        .and(type('unknown[] >= 1'))
        .describe(
          "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
        ),
      '+': 'reject',
    }).narrow((data) => Object.keys(data).length >= 1)['~standard'],
  },
  response: {
    '~standard': type({
      data: type({
        id: 'number.integer',
        uuid: 'string.uuid',
        display_name: 'string',
        scopes: 'string[]',
        last_used_at: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    })['~standard'],
  },
})

export const getEnvironmentVariablesHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'name?': type('string').describe('The name of the environment variable'),
        'value?': type('string').describe('The value of the environment variable'),
      }),
    ).array()['~standard'],
  },
})

export const postEnvironmentWebhookSigningKeyRotateHandler = defineHandler({
  json: {
    '~standard': type({
      'webhook_signing_key?': type('string.uuid')
        .and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
        )
        .describe(
          'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
        ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type({ webhook_signing_key: type('string').describe('The new webhook signing key') }),
    })['~standard'],
  },
})

export const getProxyAnyPathHandler = defineHandler({
  param: { '~standard': type({ anyPath: 'string' })['~standard'] },
  query: { '~standard': type({ $ANY_QUERY_PARAMS: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'connection-id': 'string',
      'provider-config-key': 'string',
      'retries?': 'string',
      'retry-on?': 'string',
      'base-url-override?': 'string',
      'decompress?': 'string',
      'nango-proxy-$any_header?': 'string',
    })['~standard'],
  },
})

export const putProxyAnyPathHandler = defineHandler({
  param: { '~standard': type({ anyPath: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'connection-id': 'string',
      'provider-config-key': 'string',
      'retries?': 'string',
      'base-url-override?': 'string',
      'decompress?': 'string',
      'nango-proxy-$any_header?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ '$ANY_BODY_PARAMS?': 'string' })['~standard'] },
})

export const postProxyAnyPathHandler = defineHandler({
  param: { '~standard': type({ anyPath: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'connection-id': 'string',
      'provider-config-key': 'string',
      'retries?': 'string',
      'base-url-override?': 'string',
      'decompress?': 'string',
      'nango-proxy-$any_header?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ '$ANY_BODY_PARAMS?': 'string' })['~standard'] },
})

export const deleteProxyAnyPathHandler = defineHandler({
  param: { '~standard': type({ anyPath: 'string' })['~standard'] },
  query: { '~standard': type({ $ANY_QUERY_PARAMS: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'connection-id': 'string',
      'provider-config-key': 'string',
      'retries?': 'string',
      'base-url-override?': 'string',
      'decompress?': 'string',
      'nango-proxy-$any_header?': 'string',
    })['~standard'],
  },
})

export const patchProxyAnyPathHandler = defineHandler({
  param: { '~standard': type({ anyPath: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'connection-id': 'string',
      'provider-config-key': 'string',
      'retries?': 'string',
      'base-url-override?': 'string',
      'decompress?': 'string',
      'nango-proxy-$any_header?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ '$ANY_BODY_PARAMS?': 'string' })['~standard'] },
})

export const postConnectSessionsHandler = defineHandler({
  json: { '~standard': ConnectSessionInputSchema['~standard'] },
  response: { '~standard': type({ data: ConnectSessionSchema })['~standard'] },
})

export const postConnectSessionsReconnectHandler = defineHandler({
  json: { '~standard': ConnectSessionReconnectInputSchema['~standard'] },
  response: { '~standard': type({ data: ConnectSessionSchema })['~standard'] },
})

export const getConnectSessionHandler = defineHandler({
  response: { '~standard': type({ data: ConnectSessionSchema })['~standard'] },
})

export const deleteConnectSessionHandler = defineHandler({})
