import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const McpRequestSchema = type({
  jsonrpc: "'2.0'",
  id: 'number.integer | string',
  method: 'string',
  params: type({
    _meta: type({
      'io.modelcontextprotocol/protocolVersion': "'2026-07-28'",
      'io.modelcontextprotocol/clientCapabilities': type({}),
      'io.modelcontextprotocol/clientInfo?': type({}).describe(
        'Optional self-reported implementation metadata, not authenticated identity.',
      ),
    }),
    '+': 'delete',
  }),
})

export type McpRequest = typeof McpRequestSchema.infer

export const AdapterSchema = type({
  'id?': 'string',
  'name?': 'string',
  'imageName?': 'string',
  'imageVersion?': 'string',
  'environmentVariables?': type({}),
  'replicaCount?': 'number.integer',
  'protocol?': 'string',
  'connectionType?': 'string',
  'description?': 'string',
  'createdBy?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastUpdatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Adapter = typeof AdapterSchema.infer

export const McpToolSchema = type({
  name: type('string').describe('The unique name of the MCP tool'),
  'title?': type('string').describe('Human-readable title of the tool'),
  'description?': type('string').describe('Human-readable description of what the tool does'),
  'type?': type("'http' | 'function'").describe('The type of tool execution'),
  'properties?': type({
    'method?': type("'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'").describe(
      'HTTP method for the tool execution',
    ),
    'path?': type('string').describe('Path for the tool execution endpoint'),
  }).describe('Tool-specific properties like HTTP method and path'),
  inputSchema: type({
    'type?': "'object'",
    'properties?': 'unknown',
    'required?': 'string[]',
  }).describe("JSON Schema defining the tool's input parameters"),
  'annotations?': type({
    'readOnly?': type('boolean').describe('Indicates if the tool is read-only'),
    '+': 'delete',
  }).describe('Additional metadata annotations for the tool'),
})

export type McpTool = typeof McpToolSchema.infer

export const ToolDefinitionSchema = type({
  tool: McpToolSchema,
  'port?': type('number.integer').describe('Port for the tool server endpoint'),
})

export type ToolDefinition = typeof ToolDefinitionSchema.infer

export const ToolDataSchema = type({
  name: type('string').describe(
    'Unique name of the tool, must match the tool name in toolDefinition',
  ),
  imageName: type('string').describe('Container image name for the tool server'),
  imageVersion: type('string').describe('Container image version/tag'),
  toolDefinition: ToolDefinitionSchema,
  'environmentVariables?': type({ '[string]': 'string' }).describe(
    'Environment variables for the tool server',
  ),
  'replicaCount?': type('number.integer').describe('Number of replicas for the tool server'),
  'description?': type('string').describe('Human-readable description of the tool'),
  'useWorkloadIdentity?': type('boolean').describe(
    'Whether to use Azure Workload Identity for authentication. Requires the mcp.admin role or a role listed in WorkloadIdentitySettings:RequiredRoles; otherwise the request is rejected with 403.',
  ),
})

export type ToolData = typeof ToolDataSchema.infer

export const ToolResourceSchema = type(ToolDataSchema).and(
  type({
    'id?': type('string').describe('Unique identifier for the tool resource'),
    'createdBy?': type('string').describe('User who created the tool'),
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Timestamp when the tool was created'),
    'lastUpdatedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Timestamp when the tool was last updated'),
  }),
)

export type ToolResource = typeof ToolResourceSchema.infer

export const McpProtocolVersionParamsSchema = type("'2026-07-28'")
export const McpMethodParamsSchema = type('string')
export const McpNameParamsSchema = type('string')
export const McpAcceptParamsSchema = type('string')

export const McpRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: McpRequestSchema } },
}

export const McpResponseResponse = {
  description:
    'JSON-RPC response or an incremental SSE response scoped to this request. Modern results include resultType; complete discovery/list/read results carry ttlMs and cacheScope. A subscription stream stays open until cancelled or completed. No transport session ID is returned.',
  content: {
    'application/json': { schema: type({}) },
    'text/event-stream': { schema: type('string') },
  },
}
export const McpBadRequestResponse = {
  description:
    'Missing/malformed headers or metadata, HeaderMismatch (-32020), MissingRequiredClientCapability (-32021), or UnsupportedProtocolVersion (-32022). Backend status and error body are preserved; no legacy fallback.',
  content: { 'application/json': { schema: type({}) } },
}
export const McpMethodNotAllowedResponse = {
  description: 'MCP endpoints support POST, not standalone GET streams or session DELETE.',
  headers: { Allow: { schema: type('string') } },
}

export const getAdaptersHandler = defineHandler({
  response: { '~standard': type(AdapterSchema).array()['~standard'] },
})

export const postAdaptersHandler = defineHandler({
  json: {
    '~standard': type({
      name: 'string',
      imageName: 'string',
      imageVersion: 'string',
      'description?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdapterSchema['~standard'] },
})

export const getAdaptersNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': AdapterSchema['~standard'] },
})

export const putAdaptersNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': AdapterSchema['~standard'] },
  response: { '~standard': AdapterSchema['~standard'] },
})

export const deleteAdaptersNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const getAdaptersNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'readyReplicas?': 'number.integer',
      'updatedReplicas?': 'number.integer',
      'availableReplicas?': 'number.integer',
      'image?': 'string',
      'replicaStatus?': 'string',
    })['~standard'],
  },
})

export const getAdaptersNameLogsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const postAdaptersNameMcpHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'mcp-protocol-version': "'2026-07-28'",
      'mcp-method': 'string',
      'mcp-name?': 'string',
      accept: 'string',
    })['~standard'],
  },
  json: { '~standard': McpRequestSchema['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getToolsHandler = defineHandler({
  response: { '~standard': type(ToolResourceSchema).array()['~standard'] },
})

export const postToolsHandler = defineHandler({
  json: { '~standard': ToolDataSchema['~standard'] },
  response: { '~standard': ToolResourceSchema['~standard'] },
})

export const getToolsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': ToolResourceSchema['~standard'] },
})

export const putToolsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': ToolDataSchema['~standard'] },
  response: { '~standard': ToolResourceSchema['~standard'] },
})

export const deleteToolsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const getToolsNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'readyReplicas?': 'number.integer',
      'updatedReplicas?': 'number.integer',
      'availableReplicas?': 'number.integer',
      'image?': 'string',
      'replicaStatus?': 'string',
    })['~standard'],
  },
})

export const getToolsNameLogsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'instance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postMcpHandler = defineHandler({
  header: {
    '~standard': type({
      'mcp-protocol-version': "'2026-07-28'",
      'mcp-method': 'string',
      'mcp-name?': 'string',
      accept: 'string',
    })['~standard'],
  },
  json: { '~standard': McpRequestSchema['~standard'] },
  response: { '~standard': type({})['~standard'] },
})
