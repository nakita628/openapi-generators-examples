import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'McpRequest' })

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
}).configure({ ref: 'Adapter' })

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
}).configure({ ref: 'McpTool' })

export type McpTool = typeof McpToolSchema.infer

export const ToolDefinitionSchema = type({
  tool: McpToolSchema,
  'port?': type('number.integer').describe('Port for the tool server endpoint'),
}).configure({ ref: 'ToolDefinition' })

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
}).configure({ ref: 'ToolData' })

export type ToolData = typeof ToolDataSchema.infer

export const ToolResourceSchema = type(ToolDataSchema)
  .and(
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
  .configure({ ref: 'ToolResource' })

export type ToolResource = typeof ToolResourceSchema.infer

export const McpProtocolVersionParamsSchema = resolver(type("'2026-07-28'"))
export const McpMethodParamsSchema = resolver(type('string'))
export const McpNameParamsSchema = resolver(type('string'))
export const McpAcceptParamsSchema = resolver(type('string'))

export const McpRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(McpRequestSchema) } },
}

export const McpResponseResponse = {
  description:
    'JSON-RPC response or an incremental SSE response scoped to this request. Modern results include resultType; complete discovery/list/read results carry ttlMs and cacheScope. A subscription stream stays open until cancelled or completed. No transport session ID is returned.',
  content: {
    'application/json': { schema: resolver(type({})) },
    'text/event-stream': { schema: resolver(type('string')) },
  },
}
export const McpBadRequestResponse = {
  description:
    'Missing/malformed headers or metadata, HeaderMismatch (-32020), MissingRequiredClientCapability (-32021), or UnsupportedProtocolVersion (-32022). Backend status and error body are preserved; no legacy fallback.',
  content: { 'application/json': { schema: resolver(type({})) } },
}
export const McpMethodNotAllowedResponse = {
  description: 'MCP endpoints support POST, not standalone GET streams or session DELETE.',
  headers: { Allow: { schema: resolver(type('string')) } },
}
