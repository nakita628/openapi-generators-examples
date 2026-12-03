import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const McpRequestSchema = z.object({
  jsonrpc: z.literal('2.0'),
  id: z.xor([z.int(), z.string()]),
  method: z.string().meta({ examples: ['server/discover'] }),
  params: z.looseObject({
    _meta: z.object({
      'io.modelcontextprotocol/protocolVersion': z.literal('2026-07-28'),
      'io.modelcontextprotocol/clientCapabilities': z.object({}),
      'io.modelcontextprotocol/clientInfo': z
        .object({})
        .meta({
          description:
            'Optional self-reported implementation metadata, not authenticated identity.',
        })
        .exactOptional(),
    }),
  }),
})

export type McpRequest = z.infer<typeof McpRequestSchema>

export const AdapterSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  imageName: z.string().exactOptional(),
  imageVersion: z.string().exactOptional(),
  environmentVariables: z.object({}).exactOptional(),
  replicaCount: z.int().exactOptional(),
  protocol: z.string().exactOptional(),
  connectionType: z.string().exactOptional(),
  description: z.string().exactOptional(),
  createdBy: z.string().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  lastUpdatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Adapter = z.infer<typeof AdapterSchema>

export const McpToolSchema = z.object({
  name: z.string().meta({ description: 'The unique name of the MCP tool' }),
  title: z.string().meta({ description: 'Human-readable title of the tool' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'Human-readable description of what the tool does' })
    .exactOptional(),
  type: z
    .enum(['http', 'function'])
    .default('http')
    .meta({ description: 'The type of tool execution' })
    .exactOptional(),
  properties: z
    .object({
      method: z
        .enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'])
        .meta({ description: 'HTTP method for the tool execution' })
        .exactOptional(),
      path: z
        .string()
        .meta({ description: 'Path for the tool execution endpoint' })
        .exactOptional(),
    })
    .meta({ description: 'Tool-specific properties like HTTP method and path' })
    .exactOptional(),
  inputSchema: z
    .object({
      type: z.literal('object').exactOptional(),
      properties: z.any().exactOptional(),
      required: z.array(z.string()).exactOptional(),
    })
    .meta({ description: "JSON Schema defining the tool's input parameters" }),
  annotations: z
    .looseObject({
      readOnly: z
        .boolean()
        .meta({ description: 'Indicates if the tool is read-only' })
        .exactOptional(),
    })
    .meta({ description: 'Additional metadata annotations for the tool' })
    .exactOptional(),
})

export type McpTool = z.infer<typeof McpToolSchema>

export const ToolDefinitionSchema = z.object({
  tool: McpToolSchema,
  port: z
    .int()
    .default(8000)
    .meta({ description: 'Port for the tool server endpoint' })
    .exactOptional(),
})

export type ToolDefinition = z.infer<typeof ToolDefinitionSchema>

export const ToolDataSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Unique name of the tool, must match the tool name in toolDefinition' }),
  imageName: z.string().meta({ description: 'Container image name for the tool server' }),
  imageVersion: z.string().meta({ description: 'Container image version/tag' }),
  toolDefinition: ToolDefinitionSchema,
  environmentVariables: z
    .record(z.string(), z.string())
    .meta({ description: 'Environment variables for the tool server' })
    .exactOptional(),
  replicaCount: z
    .int()
    .default(1)
    .meta({ description: 'Number of replicas for the tool server' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Human-readable description of the tool' })
    .exactOptional(),
  useWorkloadIdentity: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether to use Azure Workload Identity for authentication. Requires the mcp.admin role or a role listed in WorkloadIdentitySettings:RequiredRoles; otherwise the request is rejected with 403.',
    })
    .exactOptional(),
})

export type ToolData = z.infer<typeof ToolDataSchema>

export const ToolResourceSchema = z.intersection(
  ToolDataSchema,
  z.object({
    id: z.string().meta({ description: 'Unique identifier for the tool resource' }).exactOptional(),
    createdBy: z.string().meta({ description: 'User who created the tool' }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the tool was created' })
      .exactOptional(),
    lastUpdatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the tool was last updated' })
      .exactOptional(),
  }),
)

export type ToolResource = z.infer<typeof ToolResourceSchema>

export const McpProtocolVersionParamsSchema = z.literal('2026-07-28')
export const McpMethodParamsSchema = z.string()
export const McpNameParamsSchema = z.string()
export const McpAcceptParamsSchema = z
  .string()
  .meta({ examples: ['application/json, text/event-stream'] })

export const McpRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: McpRequestSchema } },
}

export const McpResponseResponse = {
  description:
    'JSON-RPC response or an incremental SSE response scoped to this request. Modern results include resultType; complete discovery/list/read results carry ttlMs and cacheScope. A subscription stream stays open until cancelled or completed. No transport session ID is returned.',
  content: {
    'application/json': { schema: z.object({}) },
    'text/event-stream': { schema: z.string() },
  },
}
export const McpBadRequestResponse = {
  description:
    'Missing/malformed headers or metadata, HeaderMismatch (-32020), MissingRequiredClientCapability (-32021), or UnsupportedProtocolVersion (-32022). Backend status and error body are preserved; no legacy fallback.',
  content: { 'application/json': { schema: z.object({}) } },
}
export const McpMethodNotAllowedResponse = {
  description: 'MCP endpoints support POST, not standalone GET streams or session DELETE.',
  headers: { Allow: { schema: z.string().meta({ examples: ['POST'] }) } },
}

export const getAdaptersHandler = defineHandler({ response: z.array(AdapterSchema) })

export const postAdaptersHandler = defineHandler({
  json: z.object({
    name: z.string(),
    imageName: z.string(),
    imageVersion: z.string(),
    description: z.string().exactOptional(),
  }),
  response: AdapterSchema,
})

export const getAdaptersNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: AdapterSchema,
})

export const putAdaptersNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: AdapterSchema,
  response: AdapterSchema,
})

export const deleteAdaptersNameHandler = defineHandler({ param: z.object({ name: z.string() }) })

export const getAdaptersNameStatusHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({
    readyReplicas: z.int().exactOptional(),
    updatedReplicas: z.int().exactOptional(),
    availableReplicas: z.int().exactOptional(),
    image: z.string().exactOptional(),
    replicaStatus: z.string().exactOptional(),
  }),
})

export const getAdaptersNameLogsHandler = defineHandler({ param: z.object({ name: z.string() }) })

export const postAdaptersNameMcpHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({
    'mcp-protocol-version': z.literal('2026-07-28'),
    'mcp-method': z.string(),
    'mcp-name': z.string().exactOptional(),
    accept: z.string().meta({ examples: ['application/json, text/event-stream'] }),
  }),
  json: McpRequestSchema,
  response: z.object({}),
})

export const getToolsHandler = defineHandler({ response: z.array(ToolResourceSchema) })

export const postToolsHandler = defineHandler({
  json: ToolDataSchema,
  response: ToolResourceSchema,
})

export const getToolsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ToolResourceSchema,
})

export const putToolsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: ToolDataSchema,
  response: ToolResourceSchema,
})

export const deleteToolsNameHandler = defineHandler({ param: z.object({ name: z.string() }) })

export const getToolsNameStatusHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({
    readyReplicas: z.int().exactOptional(),
    updatedReplicas: z.int().exactOptional(),
    availableReplicas: z.int().exactOptional(),
    image: z.string().exactOptional(),
    replicaStatus: z.string().exactOptional(),
  }),
})

export const getToolsNameLogsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    instance: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const postMcpHandler = defineHandler({
  header: z.object({
    'mcp-protocol-version': z.literal('2026-07-28'),
    'mcp-method': z.string(),
    'mcp-name': z.string().exactOptional(),
    accept: z.string().meta({ examples: ['application/json, text/event-stream'] }),
  }),
  json: McpRequestSchema,
  response: z.object({}),
})
