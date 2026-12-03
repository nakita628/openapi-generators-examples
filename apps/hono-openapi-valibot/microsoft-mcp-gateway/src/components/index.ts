import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const McpRequestSchema = v.pipe(
  v.object({
    jsonrpc: v.literal('2.0'),
    id: v.union([v.pipe(v.number(), v.integer()), v.string()]),
    method: v.pipe(v.string(), v.metadata({ examples: ['server/discover'] })),
    params: v.looseObject({
      _meta: v.object({
        'io.modelcontextprotocol/protocolVersion': v.literal('2026-07-28'),
        'io.modelcontextprotocol/clientCapabilities': v.object({}),
        'io.modelcontextprotocol/clientInfo': v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Optional self-reported implementation metadata, not authenticated identity.',
            ),
          ),
        ),
      }),
    }),
  }),
  v.metadata({ ref: 'McpRequest' }),
)

export type McpRequest = v.InferOutput<typeof McpRequestSchema>

export const AdapterSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      imageName: v.string(),
      imageVersion: v.string(),
      environmentVariables: v.object({}),
      replicaCount: v.pipe(v.number(), v.integer()),
      protocol: v.string(),
      connectionType: v.string(),
      description: v.string(),
      createdBy: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      lastUpdatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Adapter' }),
)

export type Adapter = v.InferOutput<typeof AdapterSchema>

export const McpToolSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The unique name of the MCP tool')),
    title: v.optional(v.pipe(v.string(), v.description('Human-readable title of the tool'))),
    description: v.optional(
      v.pipe(v.string(), v.description('Human-readable description of what the tool does')),
    ),
    type: v.pipe(
      v.optional(v.picklist(['http', 'function']), 'http'),
      v.description('The type of tool execution'),
    ),
    properties: v.optional(
      v.pipe(
        v.partial(
          v.object({
            method: v.pipe(
              v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']),
              v.description('HTTP method for the tool execution'),
            ),
            path: v.pipe(v.string(), v.description('Path for the tool execution endpoint')),
          }),
        ),
        v.description('Tool-specific properties like HTTP method and path'),
      ),
    ),
    inputSchema: v.pipe(
      v.partial(
        v.object({ type: v.literal('object'), properties: v.any(), required: v.array(v.string()) }),
      ),
      v.description("JSON Schema defining the tool's input parameters"),
    ),
    annotations: v.optional(
      v.pipe(
        v.partial(
          v.looseObject({
            readOnly: v.pipe(v.boolean(), v.description('Indicates if the tool is read-only')),
          }),
        ),
        v.description('Additional metadata annotations for the tool'),
      ),
    ),
  }),
  v.metadata({ ref: 'McpTool' }),
)

export type McpTool = v.InferOutput<typeof McpToolSchema>

export const ToolDefinitionSchema = v.pipe(
  v.object({
    tool: McpToolSchema,
    port: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 8000),
      v.description('Port for the tool server endpoint'),
    ),
  }),
  v.metadata({ ref: 'ToolDefinition' }),
)

export type ToolDefinition = v.InferOutput<typeof ToolDefinitionSchema>

export const ToolDataSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Unique name of the tool, must match the tool name in toolDefinition'),
    ),
    imageName: v.pipe(v.string(), v.description('Container image name for the tool server')),
    imageVersion: v.pipe(v.string(), v.description('Container image version/tag')),
    toolDefinition: ToolDefinitionSchema,
    environmentVariables: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Environment variables for the tool server'),
      ),
    ),
    replicaCount: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1),
      v.description('Number of replicas for the tool server'),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('Human-readable description of the tool')),
    ),
    useWorkloadIdentity: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether to use Azure Workload Identity for authentication. Requires the mcp.admin role or a role listed in WorkloadIdentitySettings:RequiredRoles; otherwise the request is rejected with 403.',
      ),
    ),
  }),
  v.metadata({ ref: 'ToolData' }),
)

export type ToolData = v.InferOutput<typeof ToolDataSchema>

export const ToolResourceSchema = v.pipe(
  v.intersect([
    ToolDataSchema,
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('Unique identifier for the tool resource')),
        createdBy: v.pipe(v.string(), v.description('User who created the tool')),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the tool was created'),
        ),
        lastUpdatedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the tool was last updated'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'ToolResource' }),
)

export type ToolResource = v.InferOutput<typeof ToolResourceSchema>

export const McpProtocolVersionParamsSchema = resolver(v.literal('2026-07-28'))
export const McpMethodParamsSchema = resolver(v.string())
export const McpNameParamsSchema = resolver(v.string())
export const McpAcceptParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['application/json, text/event-stream'] })),
)

export const McpRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(McpRequestSchema) } },
}

export const McpResponseResponse = {
  description:
    'JSON-RPC response or an incremental SSE response scoped to this request. Modern results include resultType; complete discovery/list/read results carry ttlMs and cacheScope. A subscription stream stays open until cancelled or completed. No transport session ID is returned.',
  content: {
    'application/json': { schema: resolver(v.object({})) },
    'text/event-stream': { schema: resolver(v.string()) },
  },
}
export const McpBadRequestResponse = {
  description:
    'Missing/malformed headers or metadata, HeaderMismatch (-32020), MissingRequiredClientCapability (-32021), or UnsupportedProtocolVersion (-32022). Backend status and error body are preserved; no legacy fallback.',
  content: { 'application/json': { schema: resolver(v.object({})) } },
}
export const McpMethodNotAllowedResponse = {
  description: 'MCP endpoints support POST, not standalone GET streams or session DELETE.',
  headers: { Allow: { schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['POST'] }))) } },
}
