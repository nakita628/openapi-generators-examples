import { t } from 'elysia'

export const McpRequestSchema = t.Object({
  jsonrpc: t.Literal('2.0'),
  id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()]),
  method: t.String({ example: 'server/discover' }),
  params: t.Object({
    _meta: t.Object({
      'io.modelcontextprotocol/protocolVersion': t.Literal('2026-07-28'),
      'io.modelcontextprotocol/clientCapabilities': t.Object({}),
      'io.modelcontextprotocol/clientInfo': t.Optional(
        t.Object(
          {},
          {
            description:
              'Optional self-reported implementation metadata, not authenticated identity.',
          },
        ),
      ),
    }),
  }),
})

export const AdapterSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  imageName: t.Optional(t.String()),
  imageVersion: t.Optional(t.String()),
  environmentVariables: t.Optional(t.Object({})),
  replicaCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  protocol: t.Optional(t.String()),
  connectionType: t.Optional(t.String()),
  description: t.Optional(t.String()),
  createdBy: t.Optional(t.String()),
  createdAt: t.Optional(t.Date()),
  lastUpdatedAt: t.Optional(t.Date()),
})

export const McpToolSchema = t.Object({
  name: t.String({ description: 'The unique name of the MCP tool' }),
  title: t.Optional(t.String({ description: 'Human-readable title of the tool' })),
  description: t.Optional(
    t.String({ description: 'Human-readable description of what the tool does' }),
  ),
  type: t.Optional(
    t.UnionEnum(['http', 'function'], {
      description: 'The type of tool execution',
      default: 'http',
    }),
  ),
  properties: t.Optional(
    t.Object(
      {
        method: t.Optional(
          t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'], {
            description: 'HTTP method for the tool execution',
            default: undefined,
          }),
        ),
        path: t.Optional(t.String({ description: 'Path for the tool execution endpoint' })),
      },
      { description: 'Tool-specific properties like HTTP method and path' },
    ),
  ),
  inputSchema: t.Object(
    {
      type: t.Optional(t.Literal('object')),
      properties: t.Optional(t.Object({})),
      required: t.Optional(t.Array(t.String())),
    },
    { description: "JSON Schema defining the tool's input parameters" },
  ),
  annotations: t.Optional(
    t.Object(
      { readOnly: t.Optional(t.Boolean({ description: 'Indicates if the tool is read-only' })) },
      { description: 'Additional metadata annotations for the tool' },
    ),
  ),
})

export const ToolDefinitionSchema = t.Object({
  tool: McpToolSchema,
  port: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Port for the tool server endpoint',
      default: 8000,
    }),
  ),
})

export const ToolDataSchema = t.Object({
  name: t.String({
    description: 'Unique name of the tool, must match the tool name in toolDefinition',
  }),
  imageName: t.String({ description: 'Container image name for the tool server' }),
  imageVersion: t.String({ description: 'Container image version/tag' }),
  toolDefinition: ToolDefinitionSchema,
  environmentVariables: t.Optional(
    t.Record(t.String(), t.String(), { description: 'Environment variables for the tool server' }),
  ),
  replicaCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of replicas for the tool server',
      default: 1,
    }),
  ),
  description: t.Optional(t.String({ description: 'Human-readable description of the tool' })),
  useWorkloadIdentity: t.Optional(
    t.Boolean({
      description:
        'Whether to use Azure Workload Identity for authentication. Requires the mcp.admin role or a role listed in WorkloadIdentitySettings:RequiredRoles; otherwise the request is rejected with 403.',
      default: false,
    }),
  ),
})

export const ToolResourceSchema = t.Intersect([
  ToolDataSchema,
  t.Object({
    id: t.Optional(t.String({ description: 'Unique identifier for the tool resource' })),
    createdBy: t.Optional(t.String({ description: 'User who created the tool' })),
    createdAt: t.Optional(t.Date({ description: 'Timestamp when the tool was created' })),
    lastUpdatedAt: t.Optional(t.Date({ description: 'Timestamp when the tool was last updated' })),
  }),
])
