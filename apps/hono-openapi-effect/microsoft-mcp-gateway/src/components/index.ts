import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const McpRequestSchema = Schema.Struct({
  jsonrpc: Schema.Literal('2.0'),
  id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
  method: Schema.String.annotate({ jsonSchemaExamples: ['server/discover'] }),
  params: Schema.Struct({
    _meta: Schema.Struct({
      'io.modelcontextprotocol/protocolVersion': Schema.Literal('2026-07-28'),
      'io.modelcontextprotocol/clientCapabilities': Schema.Struct({}),
      'io.modelcontextprotocol/clientInfo': Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'Optional self-reported implementation metadata, not authenticated identity.',
        }),
      ),
    }),
  }),
}).annotate({ identifier: 'McpRequest' })

export type McpRequest = Schema.Schema.Type<typeof McpRequestSchema>

export const AdapterSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  imageName: Schema.optionalKey(Schema.String),
  imageVersion: Schema.optionalKey(Schema.String),
  environmentVariables: Schema.optionalKey(Schema.Struct({})),
  replicaCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  protocol: Schema.optionalKey(Schema.String),
  connectionType: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  createdBy: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastUpdatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'Adapter' })

export type Adapter = Schema.Schema.Type<typeof AdapterSchema>

export const McpToolSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The unique name of the MCP tool' }),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable title of the tool' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable description of what the tool does' }),
  ),
  type: Schema.Literals(['http', 'function'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('http')))
    .annotate({ description: 'The type of tool execution' }),
  properties: Schema.optionalKey(
    Schema.Struct({
      method: Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']).annotate({
          description: 'HTTP method for the tool execution',
        }),
      ),
      path: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path for the tool execution endpoint' }),
      ),
    }).annotate({ description: 'Tool-specific properties like HTTP method and path' }),
  ),
  inputSchema: Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('object')),
    properties: Schema.optionalKey(Schema.Unknown),
    required: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ description: "JSON Schema defining the tool's input parameters" }),
  annotations: Schema.optionalKey(
    Schema.Struct({
      readOnly: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Indicates if the tool is read-only' }),
      ),
    }).annotate({ description: 'Additional metadata annotations for the tool' }),
  ),
}).annotate({ identifier: 'McpTool' })

export type McpTool = Schema.Schema.Type<typeof McpToolSchema>

export const ToolDefinitionSchema = Schema.Struct({
  tool: McpToolSchema,
  port: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(8000)))
    .annotate({ description: 'Port for the tool server endpoint' }),
}).annotate({ identifier: 'ToolDefinition' })

export type ToolDefinition = Schema.Schema.Type<typeof ToolDefinitionSchema>

export const ToolDataSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Unique name of the tool, must match the tool name in toolDefinition',
  }),
  imageName: Schema.String.annotate({ description: 'Container image name for the tool server' }),
  imageVersion: Schema.String.annotate({ description: 'Container image version/tag' }),
  toolDefinition: ToolDefinitionSchema,
  environmentVariables: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Environment variables for the tool server',
    }),
  ),
  replicaCount: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Number of replicas for the tool server' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable description of the tool' }),
  ),
  useWorkloadIdentity: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether to use Azure Workload Identity for authentication. Requires the mcp.admin role or a role listed in WorkloadIdentitySettings:RequiredRoles; otherwise the request is rejected with 403.',
  }),
}).annotate({ identifier: 'ToolData' })

export type ToolData = Schema.Schema.Type<typeof ToolDataSchema>

export const ToolResourceSchema = (() => {
  const M0 = ToolDataSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the tool resource' }),
    ),
    createdBy: Schema.optionalKey(
      Schema.String.annotate({ description: 'User who created the tool' }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp when the tool was created' }),
    ),
    lastUpdatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp when the tool was last updated' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ToolResource' })

export type ToolResource = Schema.Schema.Type<typeof ToolResourceSchema>

export const McpProtocolVersionParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('2026-07-28')),
)
export const McpMethodParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const McpNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const McpAcceptParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['application/json, text/event-stream'] }),
  ),
)

export const McpRequestRequestBody = {
  required: true,
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(McpRequestSchema)) },
  },
}

export const McpResponseResponse = {
  description:
    'JSON-RPC response or an incremental SSE response scoped to this request. Modern results include resultType; complete discovery/list/read results carry ttlMs and cacheScope. A subscription stream stays open until cancelled or completed. No transport session ID is returned.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
    'text/event-stream': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
  },
}
export const McpBadRequestResponse = {
  description:
    'Missing/malformed headers or metadata, HeaderMismatch (-32020), MissingRequiredClientCapability (-32021), or UnsupportedProtocolVersion (-32022). Backend status and error body are preserved; no legacy fallback.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
  },
}
export const McpMethodNotAllowedResponse = {
  description: 'MCP endpoints support POST, not standalone GET streams or session DELETE.',
  headers: {
    Allow: {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['POST'] })),
      ),
    },
  },
}
