import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
})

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
})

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
})

export type McpTool = Schema.Schema.Type<typeof McpToolSchema>

export const ToolDefinitionSchema = Schema.Struct({
  tool: McpToolSchema,
  port: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(8000)))
    .annotate({ description: 'Port for the tool server endpoint' }),
})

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
})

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
})()

export type ToolResource = Schema.Schema.Type<typeof ToolResourceSchema>

export const McpProtocolVersionParamsSchema = Schema.Literal('2026-07-28')
export const McpMethodParamsSchema = Schema.String
export const McpNameParamsSchema = Schema.String
export const McpAcceptParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['application/json, text/event-stream'],
})

export const McpRequestRequestBody = {
  required: true,
  content: { 'application/json': { schema: McpRequestSchema } },
}

export const McpResponseResponse = {
  description:
    'JSON-RPC response or an incremental SSE response scoped to this request. Modern results include resultType; complete discovery/list/read results carry ttlMs and cacheScope. A subscription stream stays open until cancelled or completed. No transport session ID is returned.',
  content: {
    'application/json': { schema: Schema.Struct({}) },
    'text/event-stream': { schema: Schema.String },
  },
}
export const McpBadRequestResponse = {
  description:
    'Missing/malformed headers or metadata, HeaderMismatch (-32020), MissingRequiredClientCapability (-32021), or UnsupportedProtocolVersion (-32022). Backend status and error body are preserved; no legacy fallback.',
  content: { 'application/json': { schema: Schema.Struct({}) } },
}
export const McpMethodNotAllowedResponse = {
  description: 'MCP endpoints support POST, not standalone GET streams or session DELETE.',
  headers: { Allow: { schema: Schema.String.annotate({ jsonSchemaExamples: ['POST'] }) } },
}

export const getAdaptersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AdapterSchema)),
})

export const postAdaptersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      imageName: Schema.String,
      imageVersion: Schema.String,
      description: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdapterSchema),
})

export const getAdaptersNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(AdapterSchema),
})

export const putAdaptersNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(AdapterSchema),
  response: Schema.toStandardSchemaV1(AdapterSchema),
})

export const deleteAdaptersNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const getAdaptersNameStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      readyReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      updatedReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      availableReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      image: Schema.optionalKey(Schema.String),
      replicaStatus: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAdaptersNameLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const postAdaptersNameMcpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'mcp-protocol-version': Schema.Literal('2026-07-28'),
      'mcp-method': Schema.String,
      'mcp-name': Schema.optionalKey(Schema.String),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json, text/event-stream'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(McpRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getToolsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ToolResourceSchema)),
})

export const postToolsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ToolDataSchema),
  response: Schema.toStandardSchemaV1(ToolResourceSchema),
})

export const getToolsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(ToolResourceSchema),
})

export const putToolsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(ToolDataSchema),
  response: Schema.toStandardSchemaV1(ToolResourceSchema),
})

export const deleteToolsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const getToolsNameStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      readyReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      updatedReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      availableReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      image: Schema.optionalKey(Schema.String),
      replicaStatus: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getToolsNameLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      instance: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const postMcpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'mcp-protocol-version': Schema.Literal('2026-07-28'),
      'mcp-method': Schema.String,
      'mcp-name': Schema.optionalKey(Schema.String),
      accept: Schema.String.annotate({
        jsonSchemaExamples: ['application/json, text/event-stream'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(McpRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})
