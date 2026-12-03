import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const McpRequestSchema = Type.Object(
  {
    jsonrpc: Type.Literal('2.0'),
    id: Type.Union([Type.Integer(), Type.String()]),
    method: Type.String({ examples: ['server/discover'] }),
    params: Type.Object({
      _meta: Type.Object({
        'io.modelcontextprotocol/protocolVersion': Type.Literal('2026-07-28'),
        'io.modelcontextprotocol/clientCapabilities': Type.Object({}),
        'io.modelcontextprotocol/clientInfo': Type.Optional(
          Type.Object(
            {},
            {
              description:
                'Optional self-reported implementation metadata, not authenticated identity.',
            },
          ),
        ),
      }),
    }),
  },
  { ref: 'McpRequest' },
)

export type McpRequest = Static<typeof McpRequestSchema>

export const AdapterSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    imageName: Type.Optional(Type.String()),
    imageVersion: Type.Optional(Type.String()),
    environmentVariables: Type.Optional(Type.Object({})),
    replicaCount: Type.Optional(Type.Integer()),
    protocol: Type.Optional(Type.String()),
    connectionType: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    createdBy: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    lastUpdatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Adapter' },
)

export type Adapter = Static<typeof AdapterSchema>

export const McpToolSchema = Type.Object(
  {
    name: Type.String({ description: 'The unique name of the MCP tool' }),
    title: Type.Optional(Type.String({ description: 'Human-readable title of the tool' })),
    description: Type.Optional(
      Type.String({ description: 'Human-readable description of what the tool does' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('http'), Type.Literal('function')], {
        description: 'The type of tool execution',
        default: 'http',
      }),
    ),
    properties: Type.Optional(
      Type.Object(
        {
          method: Type.Optional(
            Type.Union(
              [
                Type.Literal('GET'),
                Type.Literal('POST'),
                Type.Literal('PUT'),
                Type.Literal('DELETE'),
                Type.Literal('PATCH'),
              ],
              { description: 'HTTP method for the tool execution' },
            ),
          ),
          path: Type.Optional(Type.String({ description: 'Path for the tool execution endpoint' })),
        },
        { description: 'Tool-specific properties like HTTP method and path' },
      ),
    ),
    inputSchema: Type.Object(
      {
        type: Type.Optional(Type.Literal('object')),
        properties: Type.Optional(Type.Any()),
        required: Type.Optional(Type.Array(Type.String())),
      },
      { description: "JSON Schema defining the tool's input parameters" },
    ),
    annotations: Type.Optional(
      Type.Object(
        {
          readOnly: Type.Optional(
            Type.Boolean({ description: 'Indicates if the tool is read-only' }),
          ),
        },
        { description: 'Additional metadata annotations for the tool' },
      ),
    ),
  },
  { ref: 'McpTool' },
)

export type McpTool = Static<typeof McpToolSchema>

export const ToolDefinitionSchema = Type.Object(
  {
    tool: McpToolSchema,
    port: Type.Optional(
      Type.Integer({ description: 'Port for the tool server endpoint', default: 8000 }),
    ),
  },
  { ref: 'ToolDefinition' },
)

export type ToolDefinition = Static<typeof ToolDefinitionSchema>

export const ToolDataSchema = Type.Object(
  {
    name: Type.String({
      description: 'Unique name of the tool, must match the tool name in toolDefinition',
    }),
    imageName: Type.String({ description: 'Container image name for the tool server' }),
    imageVersion: Type.String({ description: 'Container image version/tag' }),
    toolDefinition: ToolDefinitionSchema,
    environmentVariables: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Environment variables for the tool server',
      }),
    ),
    replicaCount: Type.Optional(
      Type.Integer({ description: 'Number of replicas for the tool server', default: 1 }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Human-readable description of the tool' }),
    ),
    useWorkloadIdentity: Type.Optional(
      Type.Boolean({
        description:
          'Whether to use Azure Workload Identity for authentication. Requires the mcp.admin role or a role listed in WorkloadIdentitySettings:RequiredRoles; otherwise the request is rejected with 403.',
        default: false,
      }),
    ),
  },
  { ref: 'ToolData' },
)

export type ToolData = Static<typeof ToolDataSchema>

export const ToolResourceSchema = Type.Intersect(
  [
    ToolDataSchema,
    Type.Object({
      id: Type.Optional(Type.String({ description: 'Unique identifier for the tool resource' })),
      createdBy: Type.Optional(Type.String({ description: 'User who created the tool' })),
      createdAt: Type.Optional(
        Type.String({ format: 'date-time', description: 'Timestamp when the tool was created' }),
      ),
      lastUpdatedAt: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'Timestamp when the tool was last updated',
        }),
      ),
    }),
  ],
  { ref: 'ToolResource' },
)

export type ToolResource = Static<typeof ToolResourceSchema>

export const McpProtocolVersionParamsSchema = resolver(
  toStandardSchemaV1(Type.Literal('2026-07-28')),
)
export const McpMethodParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const McpNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const McpAcceptParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['application/json, text/event-stream'] })),
)

export const McpRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(McpRequestSchema)) } },
}

export const McpResponseResponse = {
  description:
    'JSON-RPC response or an incremental SSE response scoped to this request. Modern results include resultType; complete discovery/list/read results carry ttlMs and cacheScope. A subscription stream stays open until cancelled or completed. No transport session ID is returned.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
    'text/event-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
  },
}
export const McpBadRequestResponse = {
  description:
    'Missing/malformed headers or metadata, HeaderMismatch (-32020), MissingRequiredClientCapability (-32021), or UnsupportedProtocolVersion (-32022). Backend status and error body are preserved; no legacy fallback.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
}
export const McpMethodNotAllowedResponse = {
  description: 'MCP endpoints support POST, not standalone GET streams or session DELETE.',
  headers: { Allow: { schema: resolver(toStandardSchemaV1(Type.String({ examples: ['POST'] }))) } },
}
