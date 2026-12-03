import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const McpRequestSchema = v.object({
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
})

export type McpRequest = v.InferOutput<typeof McpRequestSchema>

export const AdapterSchema = v.partial(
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
)

export type Adapter = v.InferOutput<typeof AdapterSchema>

export const McpToolSchema = v.object({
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
})

export type McpTool = v.InferOutput<typeof McpToolSchema>

export const ToolDefinitionSchema = v.object({
  tool: McpToolSchema,
  port: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 8000),
    v.description('Port for the tool server endpoint'),
  ),
})

export type ToolDefinition = v.InferOutput<typeof ToolDefinitionSchema>

export const ToolDataSchema = v.object({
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
})

export type ToolData = v.InferOutput<typeof ToolDataSchema>

export const ToolResourceSchema = v.intersect([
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
])

export type ToolResource = v.InferOutput<typeof ToolResourceSchema>

export const McpProtocolVersionParamsSchema = v.literal('2026-07-28')
export const McpMethodParamsSchema = v.string()
export const McpNameParamsSchema = v.string()
export const McpAcceptParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['application/json, text/event-stream'] }),
)

export const McpRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: McpRequestSchema } },
}

export const McpResponseResponse = {
  description:
    'JSON-RPC response or an incremental SSE response scoped to this request. Modern results include resultType; complete discovery/list/read results carry ttlMs and cacheScope. A subscription stream stays open until cancelled or completed. No transport session ID is returned.',
  content: {
    'application/json': { schema: v.object({}) },
    'text/event-stream': { schema: v.string() },
  },
}
export const McpBadRequestResponse = {
  description:
    'Missing/malformed headers or metadata, HeaderMismatch (-32020), MissingRequiredClientCapability (-32021), or UnsupportedProtocolVersion (-32022). Backend status and error body are preserved; no legacy fallback.',
  content: { 'application/json': { schema: v.object({}) } },
}
export const McpMethodNotAllowedResponse = {
  description: 'MCP endpoints support POST, not standalone GET streams or session DELETE.',
  headers: { Allow: { schema: v.pipe(v.string(), v.metadata({ examples: ['POST'] })) } },
}

export const getAdaptersHandler = defineHandler({ response: v.array(AdapterSchema) })

export const postAdaptersHandler = defineHandler({
  json: v.object({
    name: v.string(),
    imageName: v.string(),
    imageVersion: v.string(),
    description: v.optional(v.string()),
  }),
  response: AdapterSchema,
})

export const getAdaptersNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: AdapterSchema,
})

export const putAdaptersNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: AdapterSchema,
  response: AdapterSchema,
})

export const deleteAdaptersNameHandler = defineHandler({ param: v.object({ name: v.string() }) })

export const getAdaptersNameStatusHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: v.partial(
    v.object({
      readyReplicas: v.pipe(v.number(), v.integer()),
      updatedReplicas: v.pipe(v.number(), v.integer()),
      availableReplicas: v.pipe(v.number(), v.integer()),
      image: v.string(),
      replicaStatus: v.string(),
    }),
  ),
})

export const getAdaptersNameLogsHandler = defineHandler({ param: v.object({ name: v.string() }) })

export const postAdaptersNameMcpHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.object({
    'mcp-protocol-version': v.literal('2026-07-28'),
    'mcp-method': v.string(),
    'mcp-name': v.optional(v.string()),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json, text/event-stream'] })),
  }),
  json: McpRequestSchema,
  response: v.object({}),
})

export const getToolsHandler = defineHandler({ response: v.array(ToolResourceSchema) })

export const postToolsHandler = defineHandler({
  json: ToolDataSchema,
  response: ToolResourceSchema,
})

export const getToolsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: ToolResourceSchema,
})

export const putToolsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: ToolDataSchema,
  response: ToolResourceSchema,
})

export const deleteToolsNameHandler = defineHandler({ param: v.object({ name: v.string() }) })

export const getToolsNameStatusHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: v.partial(
    v.object({
      readyReplicas: v.pipe(v.number(), v.integer()),
      updatedReplicas: v.pipe(v.number(), v.integer()),
      availableReplicas: v.pipe(v.number(), v.integer()),
      image: v.string(),
      replicaStatus: v.string(),
    }),
  ),
})

export const getToolsNameLogsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    instance: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const postMcpHandler = defineHandler({
  header: v.object({
    'mcp-protocol-version': v.literal('2026-07-28'),
    'mcp-method': v.string(),
    'mcp-name': v.optional(v.string()),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json, text/event-stream'] })),
  }),
  json: McpRequestSchema,
  response: v.object({}),
})
