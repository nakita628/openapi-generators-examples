import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const StdErrorSchema = type({
  'error?': type({
    code: 'string',
    'message?': 'string',
    'errors?': type(type({})).array(),
    '+': 'reject',
  }),
  '+': 'reject',
}).configure({ ref: 'StdError' })

export type StdError = typeof StdErrorSchema.infer

export const RunnableFunctionTypeSchema = type("'action' | 'sync' | 'tool' | 'function'")
  .describe(
    'Function type for code deployments and dry runs. The `action` value is deprecated; use `tool` for new tools.',
  )
  .configure({ ref: 'RunnableFunctionType' })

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
})
  .describe(
    'Availability metadata attached to a listed function. Catalog tools have `id: null`, `last_deployed: null`, `enabled: true`, and `source: tools-catalog`. Deployed functions have an id and a `last_deployed` timestamp.',
  )
  .configure({ ref: 'FunctionAvailability' })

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
}).configure({ ref: 'NangoSyncFunction' })

export type NangoSyncFunction = typeof NangoSyncFunctionSchema.infer

export const NangoActionFunctionSchema = type({
  name: 'string',
  'description?': 'string',
  'scopes?': 'string[]',
  type: "'action'",
  'input?': 'string',
  returns: 'string[]',
  json_schema: type(type({})).or('null'),
})
  .describe(
    'Deprecated action definition format, also used by some catalog tools. Use createTool for new custom implementations.',
  )
  .configure({ ref: 'NangoActionFunction' })

export type NangoActionFunction = typeof NangoActionFunctionSchema.infer

export const NangoOnEventFunctionSchema = type({
  name: 'string',
  'description?': 'string',
  'scopes?': 'string[]',
  type: "'on-event'",
  event: "'post-connection-creation' | 'pre-connection-deletion' | 'validate-connection'",
}).configure({ ref: 'NangoOnEventFunction' })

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
)
  .or(type({ none: 'true', '+': 'reject' }).describe('No scopes are required.'))
  .configure({ ref: 'RequiredScopes' })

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
}).configure({ ref: 'FunctionMeta' })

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
})
  .describe('An HTTP-triggered function with resolved input and output schemas.')
  .configure({ ref: 'NangoToolFunction' })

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
})
  .describe('A catalog tool definition.')
  .configure({ ref: 'ProviderTemplateToolFunction' })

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
}).configure({ ref: 'CatalogProvider' })

export type CatalogProvider = typeof CatalogProviderSchema.infer

export const CatalogFunctionSchema = type({
  name: 'string',
  type: type("'sync' | 'tool'").describe(
    'The function type. Tools are available on an integration as soon as you create it. Syncs run only after you deploy them with `POST /functions/deployments` (`type: template`).\n',
  ),
  description: 'string | null',
  meta: FunctionMetaSchema,
}).configure({ ref: 'CatalogFunction' })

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
  .configure({ ref: 'CatalogFunctionDetail' })

export type CatalogFunctionDetail = typeof CatalogFunctionDetailSchema.infer

export const ProviderTemplateFunctionSchema = type(
  type(NangoSyncFunctionSchema).or(NangoActionFunctionSchema),
)
  .or(ProviderTemplateToolFunctionSchema)
  .describe('A sync template or catalog tool definition (no deployment metadata).')
  .configure({ ref: 'ProviderTemplateFunction' })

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
  .configure({ ref: 'ListedNangoFunction' })

export type ListedNangoFunction = typeof ListedNangoFunctionSchema.infer

export const FunctionCompileRequestSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The TypeScript source code for the function.'),
  '+': 'reject',
}).configure({ ref: 'FunctionCompileRequest' })

export type FunctionCompileRequest = typeof FunctionCompileRequestSchema.infer

export const FunctionCompileResponseSchema = type({
  bundle_size_bytes: 'number.integer >= 0',
  bundled_js: type('string').describe('The bundled JavaScript output.'),
  compiled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'FunctionCompileResponse' })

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
}).configure({ ref: 'FunctionDryrunRequest' })

export type FunctionDryrunRequest = typeof FunctionDryrunRequestSchema.infer

export const FunctionDryrunStatusSchema = type(
  "'waiting' | 'running' | 'success' | 'failed'",
).configure({ ref: 'FunctionDryrunStatus' })

export type FunctionDryrunStatus = typeof FunctionDryrunStatusSchema.infer

export const FunctionDryrunCreateResponseSchema = type({
  id: 'string.uuid',
  status: "'waiting' | 'running'",
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'FunctionDryrunCreateResponse' })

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
}).configure({ ref: 'FunctionDryrunResponse' })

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
}).configure({ ref: 'FunctionDeploymentCodeRequest' })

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
}).configure({ ref: 'FunctionDeploymentTemplateRequest' })

export type FunctionDeploymentTemplateRequest = typeof FunctionDeploymentTemplateRequestSchema.infer

export const FunctionDeploymentRequestSchema = type(
  type(FunctionDeploymentCodeRequestSchema).and({ type: "'function'" }),
)
  .or(type(FunctionDeploymentTemplateRequestSchema).and({ type: "'template'" }))
  .configure({ ref: 'FunctionDeploymentRequest' })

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
}).configure({ ref: 'FunctionDeploymentResponse' })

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
}).configure({ ref: 'FunctionDeploymentResultResponse' })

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
}).configure({ ref: 'TokenUrlObject' })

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
}).configure({ ref: 'SimplifiedJSONSchema' })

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
}).configure({ ref: 'BaseProvider' })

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
}).configure({ ref: 'ProviderOAuth2' })

export type ProviderOAuth2 = typeof ProviderOAuth2Schema.infer

export const ProviderOAuth1Schema = type({
  auth_mode: "'OAUTH1'",
  request_url: 'string',
  'request_params?': type({}),
  'request_http_method?': "'GET' | 'PUT' | 'POST'",
  'token_http_method?': "'GET' | 'PUT' | 'POST'",
  signature_method: "'HMAC-SHA1' | 'RSA-SHA1' | 'PLAINTEXT'",
  '+': 'reject',
}).configure({ ref: 'ProviderOAuth1' })

export type ProviderOAuth1 = typeof ProviderOAuth1Schema.infer

export const ProviderSchema = type(type(BaseProviderSchema).or(ProviderOAuth1Schema))
  .or(ProviderOAuth2Schema)
  .configure({ ref: 'Provider' })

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
}).configure({ ref: 'Integration' })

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
  .configure({ ref: 'IntegrationCredentials' })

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
  .configure({ ref: 'IntegrationCredentialsWithConfig' })

export type IntegrationCredentialsWithConfig = typeof IntegrationCredentialsWithConfigSchema.infer

export const IntegrationFullSchema = type(IntegrationSchema)
  .and(
    type({
      'webhook_url?': type('string | null').describe(
        'Configure your integration webhooks to point to this URL',
      ),
      'credentials?': type(IntegrationCredentialsWithConfigSchema).or('null'),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'IntegrationFull' })

export type IntegrationFull = typeof IntegrationFullSchema.infer

export const TagsSchema = type({
  '[string]': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
})
  .describe('Connection tags (key/value strings). Keys are normalized to lowercase.')
  .configure({ ref: 'Tags' })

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
}).configure({ ref: 'EndUser' })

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
}).configure({ ref: 'ConnectSessionInput' })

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
}).configure({ ref: 'ConnectSessionReconnectInput' })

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
}).configure({ ref: 'ConnectSession' })

export type ConnectSession = typeof ConnectSessionSchema.infer

export const OAuth1CredentialsSchema = type({
  oauth_token: 'string',
  oauth_token_secret: 'string',
  type: "'OAUTH1'",
  '+': 'reject',
}).configure({ ref: 'OAuth1Credentials' })

export type OAuth1Credentials = typeof OAuth1CredentialsSchema.infer

export const OAuth1CredentialsWithRawSchema = type(OAuth1CredentialsSchema)
  .and(type({ raw: type({}), '+': 'reject' }))
  .configure({ ref: 'OAuth1CredentialsWithRaw' })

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
}).configure({ ref: 'OAuth2Credentials' })

export type OAuth2Credentials = typeof OAuth2CredentialsSchema.infer

export const OAuth2CredentialsWithRawSchema = type(OAuth2CredentialsSchema)
  .and(type({ raw: type({}), '+': 'reject' }))
  .configure({ ref: 'OAuth2CredentialsWithRaw' })

export type OAuth2CredentialsWithRaw = typeof OAuth2CredentialsWithRawSchema.infer

export const BasicApiCredentialsSchema = type({
  password: 'string',
  type: "'BASIC'",
  username: 'string',
  '+': 'reject',
}).configure({ ref: 'BasicApiCredentials' })

export type BasicApiCredentials = typeof BasicApiCredentialsSchema.infer

export const ApiKeyCredentialsSchema = type({
  apiKey: 'string',
  type: "'API_KEY'",
  '+': 'reject',
}).configure({ ref: 'ApiKeyCredentials' })

export type ApiKeyCredentials = typeof ApiKeyCredentialsSchema.infer

export const AppCredentialsSchema = type({
  access_token: 'string',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  raw: type({}),
  type: "'APP'",
  '+': 'reject',
}).configure({ ref: 'AppCredentials' })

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
}).configure({ ref: 'JwtCredentials' })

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
}).configure({ ref: 'OAuth2ClientCredentials' })

export type OAuth2ClientCredentials = typeof OAuth2ClientCredentialsSchema.infer

export const OAuth2ClientCredentialsWithRawSchema = type(OAuth2ClientCredentialsSchema)
  .and(type({ raw: type({}), '+': 'reject' }))
  .configure({ ref: 'OAuth2ClientCredentialsWithRaw' })

export type OAuth2ClientCredentialsWithRaw = typeof OAuth2ClientCredentialsWithRawSchema.infer

export const AppStoreCredentialsSchema = type({
  access_token: 'string',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  private_key: 'string',
  'type?': "'APP_STORE'",
  '+': 'reject',
}).configure({ ref: 'AppStoreCredentials' })

export type AppStoreCredentials = typeof AppStoreCredentialsSchema.infer

export const AppStoreCredentialsWithRawSchema = type(AppStoreCredentialsSchema)
  .and(type({ raw: type({}), '+': 'reject' }))
  .configure({ ref: 'AppStoreCredentialsWithRaw' })

export type AppStoreCredentialsWithRaw = typeof AppStoreCredentialsWithRawSchema.infer

export const UnauthCredentialsSchema = type({ '+': 'reject' }).configure({
  ref: 'UnauthCredentials',
})

export type UnauthCredentials = typeof UnauthCredentialsSchema.infer

export const CustomCredentialsSchema = type({
  raw: type({}),
  type: "'CUSTOM'",
  '+': 'reject',
}).configure({ ref: 'CustomCredentials' })

export type CustomCredentials = typeof CustomCredentialsSchema.infer

export const TbaCredentialsSchema = type({
  config_override: type({ 'client_id?': 'string', 'client_secret?': 'string', '+': 'reject' }),
  token_id: 'string',
  token_secret: 'string',
  type: "'TBA'",
  '+': 'reject',
}).configure({ ref: 'TbaCredentials' })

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
}).configure({ ref: 'BillCredentials' })

export type BillCredentials = typeof BillCredentialsSchema.infer

export const BillCredentialsWithRawSchema = type(BillCredentialsSchema)
  .and(type({ raw: type({}), '+': 'reject' }))
  .configure({ ref: 'BillCredentialsWithRaw' })

export type BillCredentialsWithRaw = typeof BillCredentialsWithRawSchema.infer

export const TwoStepCredentialsSchema = type({
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  raw: type({}),
  'token?': 'string',
  type: "'TWO_STEP'",
  '+': 'reject',
}).configure({ ref: 'TwoStepCredentials' })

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
}).configure({ ref: 'SignatureCredentials' })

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
)
  .or(SignatureCredentialsSchema)
  .configure({ ref: 'AllAuthCredentials' })

export type AllAuthCredentials = typeof AllAuthCredentialsSchema.infer

export const UnauthCredentialsWithTypeSchema = type({ type: "'NONE'", '+': 'reject' }).configure({
  ref: 'UnauthCredentialsWithType',
})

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
}).configure({ ref: 'ConnectionEndUser' })

export type ConnectionEndUser = typeof ConnectionEndUserSchema.infer

export const ConnectionErrorSchema = type({ type: "'auth' | 'sync'", log_id: 'string' }).configure({
  ref: 'ConnectionError',
})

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
}).configure({ ref: 'ConnectionFull' })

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
})
  .export()
  .NangoModelFieldSchema.configure({ ref: 'NangoModelField' })

export type NangoModelField = typeof NangoModelFieldSchema.infer

export const NangoModelSchema = type({
  fields: type(NangoModelFieldSchema).array(),
  'isAnon?': 'boolean',
  name: 'string',
  '+': 'reject',
}).configure({ ref: 'NangoModel' })

export type NangoModel = typeof NangoModelSchema.infer

export const IntegrationNangoManagedCredentialsInputSchema = type({
  type: "'NANGO_MANAGED'",
  '+': 'reject',
})
  .describe(
    "Uses a Nango-managed developer app instead of your own credentials. Only available when creating an integration for an `OAUTH1`, `OAUTH2`, or `APP` provider that Nango has a managed app for. Can't be combined with `integration_config` or `custom`, and the credentials can't be edited afterwards.\n",
  )
  .configure({ ref: 'IntegrationNangoManagedCredentialsInput' })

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
  .configure({ ref: 'IntegrationCredentialsInput' })

export type IntegrationCredentialsInput = typeof IntegrationCredentialsInputSchema.infer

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
