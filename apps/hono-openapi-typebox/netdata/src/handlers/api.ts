import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BearerProtectionValueSchema,
  InfoSchema,
  ChartSummarySchema,
  ChartSchema,
  ContextSummarySchema,
  ContextSchema,
  AlarmVariablesSchema,
  Jsonwrap2Schema,
  ApiSchema,
  AgentsSchema,
  VersionsSchema,
  NodeFullSchema,
  Contexts2Schema,
  Jsonwrap1Schema,
  DataJsonFormats1Schema,
  DataJsonFormats2Schema,
  AlarmsSchema,
  AlarmLogEntrySchema,
  AlarmsValuesSchema,
  AclkStateSchema,
  MetricCorrelationsSchema,
  Weights2Schema,
  WeightsSchema,
  ConfigSchemaSchema,
  ConfigTreeSchema,
  ConfigDefaultResponseSchema,
  ClaimResponseSchema,
} from '../components'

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

export const apiHandler = new Hono()
  .get(
    '/api/v2/nodes',
    describeRoute({
      deprecated: true,
      operationId: 'getNodes2',
      tags: ['nodes'],
      summary: 'Nodes Info v2',
      description:
        'Get a list of all nodes hosted by this Netdata Agent.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      api: Type.Optional(ApiSchema),
                      agents: Type.Optional(AgentsSchema),
                      versions: Type.Optional(VersionsSchema),
                      nodes: Type.Optional(Type.Array(NodeFullSchema)),
                    },
                    {
                      description:
                        '`/api/v2/nodes` response for all nodes hosted by a Netdata Agent.\n',
                    },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          scope_contexts: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          contexts: Type.Optional(Type.String({ default: '*' })),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('config'),
                Type.Literal('instances'),
                Type.Literal('values'),
                Type.Literal('summary'),
                Type.Literal('mcp'),
                Type.Literal('dimensions'),
                Type.Literal('labels'),
                Type.Literal('priorities'),
                Type.Literal('titles'),
                Type.Literal('rfc3339'),
              ]),
              { default: [] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/nodes',
    describeRoute({
      operationId: 'getNodes3',
      tags: ['nodes'],
      summary: 'Nodes Info v3',
      description:
        'Get a list of all nodes hosted by this Netdata Agent.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      api: Type.Optional(ApiSchema),
                      agents: Type.Optional(AgentsSchema),
                      versions: Type.Optional(VersionsSchema),
                      nodes: Type.Optional(Type.Array(NodeFullSchema)),
                    },
                    {
                      description:
                        '`/api/v3/nodes` response for all nodes hosted by a Netdata Agent.\n',
                    },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          scope_contexts: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          contexts: Type.Optional(Type.String({ default: '*' })),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('config'),
                Type.Literal('instances'),
                Type.Literal('values'),
                Type.Literal('summary'),
                Type.Literal('mcp'),
                Type.Literal('dimensions'),
                Type.Literal('labels'),
                Type.Literal('priorities'),
                Type.Literal('titles'),
                Type.Literal('rfc3339'),
              ]),
              { default: [] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/contexts',
    describeRoute({
      deprecated: true,
      operationId: 'getContexts2',
      tags: ['contexts'],
      summary: 'Contexts Info v2',
      description:
        'Get a list of all contexts, across all nodes, hosted by this Netdata Agent.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Contexts2Schema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          scope_contexts: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          contexts: Type.Optional(Type.String({ default: '*' })),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('config'),
                Type.Literal('instances'),
                Type.Literal('values'),
                Type.Literal('summary'),
                Type.Literal('mcp'),
                Type.Literal('dimensions'),
                Type.Literal('labels'),
                Type.Literal('priorities'),
                Type.Literal('titles'),
                Type.Literal('rfc3339'),
              ]),
              { default: [] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/contexts',
    describeRoute({
      operationId: 'getContexts3',
      tags: ['contexts'],
      summary: 'Contexts Info v3',
      description:
        'Get a list of all contexts, across all nodes, hosted by this Netdata Agent.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Contexts2Schema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          scope_contexts: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          contexts: Type.Optional(Type.String({ default: '*' })),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('config'),
                Type.Literal('instances'),
                Type.Literal('values'),
                Type.Literal('summary'),
                Type.Literal('mcp'),
                Type.Literal('dimensions'),
                Type.Literal('labels'),
                Type.Literal('priorities'),
                Type.Literal('titles'),
                Type.Literal('rfc3339'),
              ]),
              { default: [] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/q',
    describeRoute({
      deprecated: true,
      operationId: 'q2',
      tags: ['contexts'],
      summary: 'Full Text Search v2',
      description:
        'Get a list of contexts, across all nodes, hosted by this Netdata Agent, matching a string expression\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Contexts2Schema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.String(),
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          scope_contexts: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          contexts: Type.Optional(Type.String({ default: '*' })),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('config'),
                Type.Literal('instances'),
                Type.Literal('values'),
                Type.Literal('summary'),
                Type.Literal('mcp'),
                Type.Literal('dimensions'),
                Type.Literal('labels'),
                Type.Literal('priorities'),
                Type.Literal('titles'),
                Type.Literal('rfc3339'),
              ]),
              { default: [] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/q',
    describeRoute({
      operationId: 'q3',
      tags: ['contexts'],
      summary: 'Full Text Search v3',
      description:
        'Get a list of contexts, across all nodes, hosted by this Netdata Agent, matching a string expression.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Contexts2Schema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.String(),
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          scope_contexts: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          contexts: Type.Optional(Type.String({ default: '*' })),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('config'),
                Type.Literal('instances'),
                Type.Literal('values'),
                Type.Literal('summary'),
                Type.Literal('mcp'),
                Type.Literal('dimensions'),
                Type.Literal('labels'),
                Type.Literal('priorities'),
                Type.Literal('titles'),
                Type.Literal('rfc3339'),
              ]),
              { default: [] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/info',
    describeRoute({
      deprecated: true,
      operationId: 'getNodeInfo1',
      tags: ['nodes'],
      summary: 'Node Info v1',
      description:
        'The info endpoint returns basic information about netdata. It provides:\n* netdata version\n* netdata unique id\n* list of hosts mirrored (includes itself)\n* Operating System, Virtualization, K8s nodes and Container technology information\n* List of active collector plugins and modules\n* Streaming information\n* number of alarms in the host\n  * number of alarms in normal state\n  * number of alarms in warning state\n  * number of alarms in critical state\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'netdata basic information.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InfoSchema)) } },
        },
        '503': { description: 'netdata daemon not ready (used for health checks).' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/charts',
    describeRoute({
      deprecated: true,
      operationId: 'getNodeCharts1',
      tags: ['charts'],
      summary: 'List all charts v1 - EOL',
      description:
        'The charts endpoint returns a summary about all charts stored in the netdata server.\n**Security & Access Control:** - 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply - **Default Access:** Public (no authentication required) - **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token - **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf - **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'An array of charts.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ChartSummarySchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart',
    describeRoute({
      deprecated: true,
      operationId: 'getNodeChart1',
      tags: ['charts'],
      summary: 'Get one chart v1 - EOL',
      description:
        'The chart endpoint returns detailed information about a chart.\n**Security & Access Control:** - 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply - **Default Access:** Public (no authentication required) - **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token - **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf - **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A javascript object with detailed information about the chart.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ChartSchema)) } },
        },
        '400': { description: 'No chart id was supplied in the request.' },
        '404': { description: 'No chart with the given id is found.' },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ chart: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/contexts',
    describeRoute({
      deprecated: true,
      operationId: 'getNodeContexts1',
      tags: ['contexts'],
      summary: 'Get a list of all node contexts available v1',
      description:
        'The contexts endpoint returns a summary about all contexts stored in the netdata server.\n**Security & Access Control:** - 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply - **Default Access:** Public (no authentication required) - **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token - **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf - **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'An array of contexts.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContextSummarySchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          dimensions: Type.Optional(Type.String()),
          chart_label_key: Type.Optional(Type.String()),
          chart_labels_filter: Type.Optional(Type.String()),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('full'),
                Type.Literal('all'),
                Type.Literal('charts'),
                Type.Literal('dimensions'),
                Type.Literal('labels'),
                Type.Literal('uuids'),
                Type.Literal('queue'),
                Type.Literal('flags'),
                Type.Literal('deleted'),
                Type.Literal('deepscan'),
                Type.Literal('rfc3339'),
              ]),
            ),
          ),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/context',
    describeRoute({
      deprecated: true,
      operationId: 'getNodeContext1',
      tags: ['contexts'],
      summary: 'Get info about a specific context',
      description:
        'The context endpoint returns detailed information about a given context.\nThe `context` parameter is required for this call.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A javascript object with detailed information about the context.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContextSchema)) } },
        },
        '400': { description: 'No context id was supplied in the request.' },
        '404': { description: 'No context with the given id is found.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          context: Type.Optional(Type.String()),
          dimensions: Type.Optional(Type.String()),
          chart_label_key: Type.Optional(Type.String()),
          chart_labels_filter: Type.Optional(Type.String()),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('full'),
                Type.Literal('all'),
                Type.Literal('charts'),
                Type.Literal('dimensions'),
                Type.Literal('labels'),
                Type.Literal('uuids'),
                Type.Literal('queue'),
                Type.Literal('flags'),
                Type.Literal('deleted'),
                Type.Literal('deepscan'),
                Type.Literal('rfc3339'),
              ]),
            ),
          ),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/context',
    describeRoute({
      operationId: 'getNodeContext3',
      tags: ['contexts'],
      summary: 'Get info about a specific context - Latest API',
      description:
        'The context endpoint returns detailed information about a specific monitoring context across all nodes.\n\nThis is the latest version (v3) of the context API. It provides the same functionality as v1 but may include additional features in the future.\n\n**What is a Context?**\nA context is a grouping of charts that monitor the same type of metric across different instances. For example:\n- `system.cpu` - CPU usage (one chart per node)\n- `disk.io` - Disk I/O operations (one chart per disk)\n- `net.packets` - Network packets (one chart per network interface)\n\n**Use Cases:**\n- Get metadata about a specific metric type across all instances and nodes\n- Discover which charts belong to a context\n- Filter charts by labels or dimensions\n- Understand metric families, units, and chart types\n- Build dynamic dashboards that adapt to available instances\n\nThe response includes all charts that belong to the specified context, with their metadata, dimensions, labels, and current availability status.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Success. Returns detailed information about the requested context.\n\nThe response is a JSON object containing:\n- Context metadata (name, title, family, units, chart type)\n- List of charts belonging to this context (when options=charts)\n- Dimension information (when options=dimensions)\n- Chart labels (when options=labels)\n- Alert configurations (when options=alerts)\n- Collection statistics (when options=queue)\n\n**Response Structure:**\nThe exact structure depends on the options parameter. With `options=full`, you get complete information including all charts, their dimensions, labels, and current states.\n',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContextSchema)) } },
        },
        '400': {
          description:
            "Bad request. Common causes:\n- Missing required 'context' parameter\n- Invalid parameter values\n- Malformed filter patterns\n",
        },
        '404': {
          description:
            'Not found. The specified context does not exist on this Netdata agent.\n\nThis can occur when:\n- The context name is misspelled\n- The context is not being collected on this agent\n- The context was available but is now obsolete\n',
        },
        '500': {
          description: 'Internal server error. Usually indicates the server is out of memory.',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          context: Type.String(),
          dimensions: Type.Optional(Type.String()),
          chart_label_key: Type.Optional(Type.String()),
          chart_labels_filter: Type.Optional(Type.String()),
          options: Type.Optional(Type.String()),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config',
    describeRoute({
      deprecated: true,
      operationId: 'getConfig',
      tags: ['dyncfg'],
      description:
        'Get dynamic configuration information.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The call was successful.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([ConfigDefaultResponseSchema, ConfigTreeSchema, ConfigSchemaSchema]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Something is wrong with the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConfigDefaultResponseSchema)),
            },
          },
        },
        '404': {
          description: 'The configurable entity requests is not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConfigDefaultResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(
            Type.Union(
              [
                Type.Literal('tree'),
                Type.Literal('schema'),
                Type.Literal('get'),
                Type.Literal('enable'),
                Type.Literal('disable'),
                Type.Literal('restart'),
              ],
              { default: 'tree' },
            ),
          ),
          id: Type.Optional(Type.String()),
          path: Type.Optional(Type.String({ default: '/' })),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '120',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/config',
    describeRoute({
      operationId: 'postConfig',
      tags: ['dyncfg'],
      description: 'Post dynamic configuration to Netdata.\n',
      responses: {
        '200': {
          description:
            'The call was successful. This also means the configuration is currently running.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConfigDefaultResponseSchema)),
            },
          },
        },
        '202': {
          description:
            'The call was successful. The configuration has been accepted, but its status is not yet known.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConfigDefaultResponseSchema)),
            },
          },
        },
        '299': {
          description:
            'The call was successful. The configuration has been accepted, but a restart is required to apply it.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConfigDefaultResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Something is wrong with the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConfigDefaultResponseSchema)),
            },
          },
        },
        '404': {
          description: 'The configurable entity requests is not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConfigDefaultResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(
            Type.Union([Type.Literal('add'), Type.Literal('test'), Type.Literal('update')]),
          ),
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '120',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/data',
    describeRoute({
      deprecated: true,
      operationId: 'dataQuery2',
      tags: ['data'],
      summary: 'Data Query v2',
      description:
        'Multi-node, multi-context, multi-instance, multi-dimension data queries, with time and metric aggregation.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'The call was successful. The response includes the data in the format requested.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Jsonwrap2Schema, DataJsonFormats2Schema])),
              ),
            },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/x-javascript': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': {
          description: 'Bad request - the body will include a message stating what is wrong.\n',
        },
        '500': {
          description: 'Internal server error. This usually means the server is out of memory.\n',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          group_by: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('dimension'),
                Type.Literal('instance'),
                Type.Literal('percentage-of-instance'),
                Type.Literal('label'),
                Type.Literal('node'),
                Type.Literal('context'),
                Type.Literal('units'),
                Type.Literal('selected'),
              ]),
              { default: ['dimension'] },
            ),
          ),
          group_by_label: Type.Optional(Type.String({ default: '' })),
          aggregation: Type.Optional(
            Type.Union(
              [
                Type.Literal('min'),
                Type.Literal('max'),
                Type.Literal('avg'),
                Type.Literal('average'),
                Type.Literal('sum'),
                Type.Literal('percentage'),
                Type.Literal('extremes'),
              ],
              { default: 'average' },
            ),
          ),
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          scope_contexts: Type.Optional(Type.String({ default: '*' })),
          scope_instances: Type.Optional(Type.String({ default: '*' })),
          scope_labels: Type.Optional(Type.String({ default: '*' })),
          scope_dimensions: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          contexts: Type.Optional(Type.String({ default: '*' })),
          instances: Type.Optional(Type.String({ default: '*' })),
          labels: Type.Optional(Type.String({ default: '*' })),
          alerts: Type.Optional(Type.String({ default: '*' })),
          dimensions: Type.Optional(Type.String({ default: '*' })),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          points: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          time_group: Type.Optional(
            Type.Union(
              [
                Type.Literal('min'),
                Type.Literal('max'),
                Type.Literal('avg'),
                Type.Literal('average'),
                Type.Literal('median'),
                Type.Literal('stddev'),
                Type.Literal('sum'),
                Type.Literal('incremental-sum'),
                Type.Literal('ses'),
                Type.Literal('des'),
                Type.Literal('cv'),
                Type.Literal('percentage-of-samples'),
                Type.Literal('countif'),
                Type.Literal('percentage-of-time'),
                Type.Literal('number-of-flaps'),
                Type.Literal('number-of-times'),
                Type.Literal('percentile'),
                Type.Literal('percentile25'),
                Type.Literal('percentile50'),
                Type.Literal('percentile75'),
                Type.Literal('percentile80'),
                Type.Literal('percentile90'),
                Type.Literal('percentile95'),
                Type.Literal('percentile97'),
                Type.Literal('percentile98'),
                Type.Literal('percentile99'),
                Type.Literal('trimmed-mean'),
                Type.Literal('trimmed-mean1'),
                Type.Literal('trimmed-mean2'),
                Type.Literal('trimmed-mean3'),
                Type.Literal('trimmed-mean5'),
                Type.Literal('trimmed-mean10'),
                Type.Literal('trimmed-mean15'),
                Type.Literal('trimmed-mean20'),
                Type.Literal('trimmed-mean25'),
                Type.Literal('trimmed-median'),
                Type.Literal('trimmed-median1'),
                Type.Literal('trimmed-median2'),
                Type.Literal('trimmed-median3'),
                Type.Literal('trimmed-median5'),
                Type.Literal('trimmed-median10'),
                Type.Literal('trimmed-median15'),
                Type.Literal('trimmed-median20'),
                Type.Literal('trimmed-median25'),
                Type.Literal('ema'),
                Type.Literal('extremes'),
                Type.Literal('latest'),
              ],
              { default: 'average' },
            ),
          ),
          time_group_options: Type.Optional(Type.String()),
          time_resampling: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          format: Type.Optional(
            Type.Union(
              [
                Type.Literal('json'),
                Type.Literal('json2'),
                Type.Literal('jsonp'),
                Type.Literal('csv'),
                Type.Literal('tsv'),
                Type.Literal('tsv-excel'),
                Type.Literal('ssv'),
                Type.Literal('ssvcomma'),
                Type.Literal('datatable'),
                Type.Literal('datasource'),
                Type.Literal('html'),
                Type.Literal('markdown'),
                Type.Literal('array'),
                Type.Literal('csvjsonarray'),
              ],
              { default: 'json2' },
            ),
          ),
          cardinality_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          callback: Type.Optional(Type.String()),
          filename: Type.Optional(Type.String()),
          tqx: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/data',
    describeRoute({
      operationId: 'dataQuery3',
      tags: ['data'],
      summary: 'Data Query v3',
      description:
        'Multi-node, multi-context, multi-instance, multi-dimension data queries, with time and metric aggregation.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'The call was successful. The response includes the data in the format requested.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Jsonwrap2Schema, DataJsonFormats2Schema])),
              ),
            },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/x-javascript': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': {
          description: 'Bad request - the body will include a message stating what is wrong.\n',
        },
        '500': {
          description: 'Internal server error. This usually means the server is out of memory.\n',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          group_by: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('dimension'),
                Type.Literal('instance'),
                Type.Literal('percentage-of-instance'),
                Type.Literal('label'),
                Type.Literal('node'),
                Type.Literal('context'),
                Type.Literal('units'),
                Type.Literal('selected'),
              ]),
              { default: ['dimension'] },
            ),
          ),
          group_by_label: Type.Optional(Type.String({ default: '' })),
          aggregation: Type.Optional(
            Type.Union(
              [
                Type.Literal('min'),
                Type.Literal('max'),
                Type.Literal('avg'),
                Type.Literal('average'),
                Type.Literal('sum'),
                Type.Literal('percentage'),
                Type.Literal('extremes'),
              ],
              { default: 'average' },
            ),
          ),
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          scope_contexts: Type.Optional(Type.String({ default: '*' })),
          scope_instances: Type.Optional(Type.String({ default: '*' })),
          scope_labels: Type.Optional(Type.String({ default: '*' })),
          scope_dimensions: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          contexts: Type.Optional(Type.String({ default: '*' })),
          instances: Type.Optional(Type.String({ default: '*' })),
          labels: Type.Optional(Type.String({ default: '*' })),
          alerts: Type.Optional(Type.String({ default: '*' })),
          dimensions: Type.Optional(Type.String({ default: '*' })),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          points: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          time_group: Type.Optional(
            Type.Union(
              [
                Type.Literal('min'),
                Type.Literal('max'),
                Type.Literal('avg'),
                Type.Literal('average'),
                Type.Literal('median'),
                Type.Literal('stddev'),
                Type.Literal('sum'),
                Type.Literal('incremental-sum'),
                Type.Literal('ses'),
                Type.Literal('des'),
                Type.Literal('cv'),
                Type.Literal('percentage-of-samples'),
                Type.Literal('countif'),
                Type.Literal('percentage-of-time'),
                Type.Literal('number-of-flaps'),
                Type.Literal('number-of-times'),
                Type.Literal('percentile'),
                Type.Literal('percentile25'),
                Type.Literal('percentile50'),
                Type.Literal('percentile75'),
                Type.Literal('percentile80'),
                Type.Literal('percentile90'),
                Type.Literal('percentile95'),
                Type.Literal('percentile97'),
                Type.Literal('percentile98'),
                Type.Literal('percentile99'),
                Type.Literal('trimmed-mean'),
                Type.Literal('trimmed-mean1'),
                Type.Literal('trimmed-mean2'),
                Type.Literal('trimmed-mean3'),
                Type.Literal('trimmed-mean5'),
                Type.Literal('trimmed-mean10'),
                Type.Literal('trimmed-mean15'),
                Type.Literal('trimmed-mean20'),
                Type.Literal('trimmed-mean25'),
                Type.Literal('trimmed-median'),
                Type.Literal('trimmed-median1'),
                Type.Literal('trimmed-median2'),
                Type.Literal('trimmed-median3'),
                Type.Literal('trimmed-median5'),
                Type.Literal('trimmed-median10'),
                Type.Literal('trimmed-median15'),
                Type.Literal('trimmed-median20'),
                Type.Literal('trimmed-median25'),
                Type.Literal('ema'),
                Type.Literal('extremes'),
                Type.Literal('latest'),
              ],
              { default: 'average' },
            ),
          ),
          time_group_options: Type.Optional(Type.String()),
          time_resampling: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          format: Type.Optional(
            Type.Union(
              [
                Type.Literal('json'),
                Type.Literal('json2'),
                Type.Literal('jsonp'),
                Type.Literal('csv'),
                Type.Literal('tsv'),
                Type.Literal('tsv-excel'),
                Type.Literal('ssv'),
                Type.Literal('ssvcomma'),
                Type.Literal('datatable'),
                Type.Literal('datasource'),
                Type.Literal('html'),
                Type.Literal('markdown'),
                Type.Literal('array'),
                Type.Literal('csvjsonarray'),
              ],
              { default: 'json2' },
            ),
          ),
          cardinality_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          callback: Type.Optional(Type.String()),
          filename: Type.Optional(Type.String()),
          tqx: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/data',
    describeRoute({
      deprecated: true,
      operationId: 'dataQuery1',
      tags: ['data'],
      summary: 'Data Query v1 - Single node, single chart or context queries. without group-by.',
      description:
        'Query metric data of a chart or context of a node and return a dataset having time-series data for all dimensions available.\nFor group-by functionality, use `/api/v2/data`.\nAt least a `chart` or a `context` have to be given for the data query to be executed.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'The call was successful. The response includes the data in the format requested.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Jsonwrap1Schema, DataJsonFormats1Schema])),
              ),
            },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/x-javascript': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': {
          description: 'Bad request - the body will include a message stating what is wrong.',
        },
        '404': {
          description:
            'Chart or context is not found. The supplied chart or context will be reported.',
        },
        '500': {
          description: 'Internal server error. This usually means the server is out of memory.',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          chart: Type.Optional(Type.String()),
          context: Type.Optional(Type.String()),
          dimension: Type.Optional(Type.Array(Type.String())),
          chart_label_key: Type.Optional(Type.String()),
          chart_labels_filter: Type.Optional(Type.String()),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          points: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          format: Type.Optional(
            Type.Union(
              [
                Type.Literal('json'),
                Type.Literal('jsonp'),
                Type.Literal('csv'),
                Type.Literal('tsv'),
                Type.Literal('tsv-excel'),
                Type.Literal('ssv'),
                Type.Literal('ssvcomma'),
                Type.Literal('datatable'),
                Type.Literal('datasource'),
                Type.Literal('html'),
                Type.Literal('markdown'),
                Type.Literal('array'),
                Type.Literal('csvjsonarray'),
              ],
              { default: 'json' },
            ),
          ),
          group: Type.Optional(
            Type.Union(
              [
                Type.Literal('min'),
                Type.Literal('max'),
                Type.Literal('avg'),
                Type.Literal('average'),
                Type.Literal('median'),
                Type.Literal('stddev'),
                Type.Literal('sum'),
                Type.Literal('incremental-sum'),
                Type.Literal('ses'),
                Type.Literal('des'),
                Type.Literal('cv'),
                Type.Literal('percentage-of-samples'),
                Type.Literal('countif'),
                Type.Literal('percentage-of-time'),
                Type.Literal('number-of-flaps'),
                Type.Literal('number-of-times'),
                Type.Literal('percentile'),
                Type.Literal('percentile25'),
                Type.Literal('percentile50'),
                Type.Literal('percentile75'),
                Type.Literal('percentile80'),
                Type.Literal('percentile90'),
                Type.Literal('percentile95'),
                Type.Literal('percentile97'),
                Type.Literal('percentile98'),
                Type.Literal('percentile99'),
                Type.Literal('trimmed-mean'),
                Type.Literal('trimmed-mean1'),
                Type.Literal('trimmed-mean2'),
                Type.Literal('trimmed-mean3'),
                Type.Literal('trimmed-mean5'),
                Type.Literal('trimmed-mean10'),
                Type.Literal('trimmed-mean15'),
                Type.Literal('trimmed-mean20'),
                Type.Literal('trimmed-mean25'),
                Type.Literal('trimmed-median'),
                Type.Literal('trimmed-median1'),
                Type.Literal('trimmed-median2'),
                Type.Literal('trimmed-median3'),
                Type.Literal('trimmed-median5'),
                Type.Literal('trimmed-median10'),
                Type.Literal('trimmed-median15'),
                Type.Literal('trimmed-median20'),
                Type.Literal('trimmed-median25'),
                Type.Literal('ema'),
                Type.Literal('extremes'),
                Type.Literal('latest'),
              ],
              { default: 'average' },
            ),
          ),
          group_options: Type.Optional(Type.String()),
          gtime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          callback: Type.Optional(Type.String()),
          filename: Type.Optional(Type.String()),
          tqx: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/allmetrics',
    describeRoute({
      deprecated: true,
      operationId: 'allMetrics1',
      tags: ['data'],
      summary: 'All Metrics v1 - Fetch latest value for all metrics',
      description:
        'The `allmetrics` endpoint returns the latest value of all metrics maintained for a netdata node.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': { description: 'All the metrics returned in the format requested.' },
        '400': { description: 'The format requested is not supported.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union(
              [
                Type.Literal('shell'),
                Type.Literal('prometheus'),
                Type.Literal('prometheus_all_hosts'),
                Type.Literal('json'),
              ],
              { default: 'shell' },
            ),
          ),
          filter: Type.Optional(Type.String()),
          variables: Type.Optional(
            Type.Union(
              [
                Type.Literal('yes'),
                Type.Literal('no'),
                Type.Literal('1'),
                Type.Literal('0'),
                Type.Literal('true'),
                Type.Literal('false'),
              ],
              { default: 'no' },
            ),
          ),
          timestamps: Type.Optional(
            Type.Union(
              [
                Type.Literal('yes'),
                Type.Literal('no'),
                Type.Literal('1'),
                Type.Literal('0'),
                Type.Literal('true'),
                Type.Literal('false'),
              ],
              { default: 'yes' },
            ),
          ),
          names: Type.Optional(
            Type.Union(
              [
                Type.Literal('yes'),
                Type.Literal('no'),
                Type.Literal('1'),
                Type.Literal('0'),
                Type.Literal('true'),
                Type.Literal('false'),
              ],
              { default: 'yes' },
            ),
          ),
          oldunits: Type.Optional(
            Type.Union(
              [
                Type.Literal('yes'),
                Type.Literal('no'),
                Type.Literal('1'),
                Type.Literal('0'),
                Type.Literal('true'),
                Type.Literal('false'),
              ],
              { default: 'yes' },
            ),
          ),
          hideunits: Type.Optional(
            Type.Union(
              [
                Type.Literal('yes'),
                Type.Literal('no'),
                Type.Literal('1'),
                Type.Literal('0'),
                Type.Literal('true'),
                Type.Literal('false'),
              ],
              { default: 'yes' },
            ),
          ),
          server: Type.Optional(Type.String()),
          prefix: Type.Optional(Type.String()),
          data: Type.Optional(
            Type.Union(
              [Type.Literal('as-collected'), Type.Literal('average'), Type.Literal('sum')],
              { default: 'average' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/badge.svg',
    describeRoute({
      deprecated: true,
      operationId: 'badge1',
      tags: ['badges'],
      summary: 'Generate a badge in form of SVG image for a chart (or dimension)',
      description:
        'Successful responses are SVG images.\n**Security & Access Control:** - 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply - **Default Access:** Public (no authentication required) - **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token - **IP Restrictions:** Subject to `allow badges from` in netdata.conf - **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': { description: 'The call was successful. The response should be an SVG image.' },
        '400': {
          description: 'Bad request - the body will include a message stating what is wrong.',
        },
        '404': { description: 'No chart with the given id is found.' },
        '500': {
          description: 'Internal server error. This usually means the server is out of memory.',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          chart: Type.Optional(Type.String()),
          dimension: Type.Optional(Type.Array(Type.String())),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          group: Type.Optional(
            Type.Union(
              [
                Type.Literal('min'),
                Type.Literal('max'),
                Type.Literal('avg'),
                Type.Literal('average'),
                Type.Literal('median'),
                Type.Literal('stddev'),
                Type.Literal('sum'),
                Type.Literal('incremental-sum'),
                Type.Literal('ses'),
                Type.Literal('des'),
                Type.Literal('cv'),
                Type.Literal('percentage-of-samples'),
                Type.Literal('countif'),
                Type.Literal('percentage-of-time'),
                Type.Literal('number-of-flaps'),
                Type.Literal('number-of-times'),
                Type.Literal('percentile'),
                Type.Literal('percentile25'),
                Type.Literal('percentile50'),
                Type.Literal('percentile75'),
                Type.Literal('percentile80'),
                Type.Literal('percentile90'),
                Type.Literal('percentile95'),
                Type.Literal('percentile97'),
                Type.Literal('percentile98'),
                Type.Literal('percentile99'),
                Type.Literal('trimmed-mean'),
                Type.Literal('trimmed-mean1'),
                Type.Literal('trimmed-mean2'),
                Type.Literal('trimmed-mean3'),
                Type.Literal('trimmed-mean5'),
                Type.Literal('trimmed-mean10'),
                Type.Literal('trimmed-mean15'),
                Type.Literal('trimmed-mean20'),
                Type.Literal('trimmed-mean25'),
                Type.Literal('trimmed-median'),
                Type.Literal('trimmed-median1'),
                Type.Literal('trimmed-median2'),
                Type.Literal('trimmed-median3'),
                Type.Literal('trimmed-median5'),
                Type.Literal('trimmed-median10'),
                Type.Literal('trimmed-median15'),
                Type.Literal('trimmed-median20'),
                Type.Literal('trimmed-median25'),
                Type.Literal('ema'),
                Type.Literal('extremes'),
                Type.Literal('latest'),
              ],
              { default: 'average' },
            ),
          ),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          alarm: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          units: Type.Optional(Type.String()),
          label_color: Type.Optional(
            Type.Union([
              Type.Union([
                Type.Literal('green'),
                Type.Literal('brightgreen'),
                Type.Literal('yellow'),
                Type.Literal('yellowgreen'),
                Type.Literal('orange'),
                Type.Literal('red'),
                Type.Literal('blue'),
                Type.Literal('grey'),
                Type.Literal('gray'),
                Type.Literal('lightgrey'),
                Type.Literal('lightgray'),
              ]),
              Type.String(),
            ]),
          ),
          value_color: Type.Optional(Type.String()),
          text_color_lbl: Type.Optional(
            Type.Union([
              Type.Union([
                Type.Literal('green'),
                Type.Literal('brightgreen'),
                Type.Literal('yellow'),
                Type.Literal('yellowgreen'),
                Type.Literal('orange'),
                Type.Literal('red'),
                Type.Literal('blue'),
                Type.Literal('grey'),
                Type.Literal('gray'),
                Type.Literal('lightgrey'),
                Type.Literal('lightgray'),
              ]),
              Type.String(),
            ]),
          ),
          text_color_val: Type.Optional(
            Type.Union([
              Type.Union([
                Type.Literal('green'),
                Type.Literal('brightgreen'),
                Type.Literal('yellow'),
                Type.Literal('yellowgreen'),
                Type.Literal('orange'),
                Type.Literal('red'),
                Type.Literal('blue'),
                Type.Literal('grey'),
                Type.Literal('gray'),
                Type.Literal('lightgrey'),
                Type.Literal('lightgray'),
              ]),
              Type.String(),
            ]),
          ),
          multiply: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          divide: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          scale: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fixed_width_lbl: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fixed_width_val: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          points: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          group_options: Type.Optional(Type.String()),
          precision: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          refresh: Type.Optional(
            Type.Union([
              Type.Literal('auto'),
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/badge.svg',
    describeRoute({
      operationId: 'badge3',
      tags: ['badges'],
      summary: 'Generate a badge in form of SVG image for a chart (or dimension) - Latest API',
      description:
        'Generates an SVG badge displaying real-time metric values from Netdata charts or alarms.\nThis is the latest version (v3) of the badge API. It provides the same functionality as v1 but may include additional features in the future.\n\nThe badge can display:\n- Current value of a chart dimension\n- Current status and value of an alarm\n- Custom labels and units\n- Dynamic colors based on value thresholds or alarm status\n\nSuccessful responses are SVG images that can be embedded in web pages or documentation.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow badges from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Success. The response is an SVG image that can be embedded in HTML or Markdown.\n\nWhen refresh parameter is set, the response includes:\n- Refresh header with the interval\n- Appropriate Cache-Control headers\n',
          content: { 'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '400': {
          description:
            "Bad request. The response body contains an error message explaining what is wrong.\nCommon causes:\n- Missing required 'chart' parameter\n- Invalid parameter values\n",
        },
        '404': {
          description:
            'Not found. Possible causes:\n- Chart with the specified ID does not exist\n- Specified alarm does not exist on the chart\n',
        },
        '500': {
          description: 'Internal server error. Usually indicates the server is out of memory.',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          chart: Type.Optional(Type.String()),
          dimension: Type.Optional(Type.Array(Type.String())),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          group: Type.Optional(
            Type.Union(
              [
                Type.Literal('min'),
                Type.Literal('max'),
                Type.Literal('avg'),
                Type.Literal('average'),
                Type.Literal('median'),
                Type.Literal('stddev'),
                Type.Literal('sum'),
                Type.Literal('incremental-sum'),
                Type.Literal('ses'),
                Type.Literal('des'),
                Type.Literal('cv'),
                Type.Literal('percentage-of-samples'),
                Type.Literal('countif'),
                Type.Literal('percentage-of-time'),
                Type.Literal('number-of-flaps'),
                Type.Literal('number-of-times'),
                Type.Literal('percentile'),
                Type.Literal('percentile25'),
                Type.Literal('percentile50'),
                Type.Literal('percentile75'),
                Type.Literal('percentile80'),
                Type.Literal('percentile90'),
                Type.Literal('percentile95'),
                Type.Literal('percentile97'),
                Type.Literal('percentile98'),
                Type.Literal('percentile99'),
                Type.Literal('trimmed-mean'),
                Type.Literal('trimmed-mean1'),
                Type.Literal('trimmed-mean2'),
                Type.Literal('trimmed-mean3'),
                Type.Literal('trimmed-mean5'),
                Type.Literal('trimmed-mean10'),
                Type.Literal('trimmed-mean15'),
                Type.Literal('trimmed-mean20'),
                Type.Literal('trimmed-mean25'),
                Type.Literal('trimmed-median'),
                Type.Literal('trimmed-median1'),
                Type.Literal('trimmed-median2'),
                Type.Literal('trimmed-median3'),
                Type.Literal('trimmed-median5'),
                Type.Literal('trimmed-median10'),
                Type.Literal('trimmed-median15'),
                Type.Literal('trimmed-median20'),
                Type.Literal('trimmed-median25'),
                Type.Literal('ema'),
                Type.Literal('extremes'),
                Type.Literal('latest'),
              ],
              { default: 'average' },
            ),
          ),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          alarm: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          units: Type.Optional(Type.String()),
          label_color: Type.Optional(
            Type.Union([
              Type.Union([
                Type.Literal('green'),
                Type.Literal('brightgreen'),
                Type.Literal('yellow'),
                Type.Literal('yellowgreen'),
                Type.Literal('orange'),
                Type.Literal('red'),
                Type.Literal('blue'),
                Type.Literal('grey'),
                Type.Literal('gray'),
                Type.Literal('lightgrey'),
                Type.Literal('lightgray'),
              ]),
              Type.String(),
            ]),
          ),
          value_color: Type.Optional(Type.String()),
          text_color_lbl: Type.Optional(
            Type.Union([
              Type.Union([
                Type.Literal('green'),
                Type.Literal('brightgreen'),
                Type.Literal('yellow'),
                Type.Literal('yellowgreen'),
                Type.Literal('orange'),
                Type.Literal('red'),
                Type.Literal('blue'),
                Type.Literal('grey'),
                Type.Literal('gray'),
                Type.Literal('lightgrey'),
                Type.Literal('lightgray'),
              ]),
              Type.String(),
            ]),
          ),
          text_color_val: Type.Optional(
            Type.Union([
              Type.Union([
                Type.Literal('green'),
                Type.Literal('brightgreen'),
                Type.Literal('yellow'),
                Type.Literal('yellowgreen'),
                Type.Literal('orange'),
                Type.Literal('red'),
                Type.Literal('blue'),
                Type.Literal('grey'),
                Type.Literal('gray'),
                Type.Literal('lightgrey'),
                Type.Literal('lightgray'),
              ]),
              Type.String(),
            ]),
          ),
          multiply: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          divide: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          scale: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 100,
                () => 'must be >= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fixed_width_lbl: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fixed_width_val: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          points: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          group_options: Type.Optional(Type.String()),
          precision: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          refresh: Type.Optional(
            Type.Union([
              Type.Literal('auto'),
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/allmetrics',
    describeRoute({
      operationId: 'allMetrics3',
      tags: ['data'],
      summary: 'All Metrics v3 - Export all metrics in various formats - Latest API',
      description:
        'The `allmetrics` endpoint exports the latest values of all metrics collected by Netdata in various formats suitable for integration with external monitoring systems, shell scripts, or APIs.\n\nThis is the latest version (v3) of the allmetrics API. It provides the same functionality as v1 but may include additional features in the future.\n\n**Supported Export Formats:**\n- **shell**: Bash-compatible variable assignments for scripting (NETDATA_CHARTNAME_DIMENSIONNAME="value")\n- **prometheus**: Prometheus exposition format for a single host\n- **prometheus_all_hosts**: Prometheus format including metrics from all child nodes\n- **json**: JSON format with full chart and dimension metadata\n\n**Use Cases:**\n- Integration with Prometheus or other metric collectors\n- Shell script automation and monitoring\n- Custom metric exporters\n- Multi-host metric aggregation\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Success. Metrics exported in the requested format.\n\n**Content Types:**\n- shell: text/plain\n- json: application/json\n- prometheus/prometheus_all_hosts: application/openmetrics-text (Prometheus format)\n\n**Response Characteristics:**\n- Shell format: Variables ready for sourcing in bash scripts\n- JSON format: Complete chart metadata with current values\n- Prometheus format: Ready for Prometheus scraping\n\nThe response is not cacheable as it contains current metric values.\n',
          content: {
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({ description: 'Shell format output (when format=shell)' }),
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({}, { description: 'JSON format output (when format=json)' }),
                ),
              ),
            },
            'application/openmetrics-text': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      'Prometheus format output (when format=prometheus or prometheus_all_hosts)',
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            "Bad request. The response body contains an error message.\n\nCommon causes:\n- Invalid or missing 'format' parameter\n- Unsupported format value\n- Invalid filter pattern syntax\n",
        },
        '500': {
          description:
            'Internal server error. Usually indicates the server is out of memory or a collection plugin has crashed.',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union(
              [
                Type.Literal('shell'),
                Type.Literal('prometheus'),
                Type.Literal('prometheus_all_hosts'),
                Type.Literal('json'),
              ],
              { default: 'shell' },
            ),
          ),
          filter: Type.Optional(Type.String()),
          variables: Type.Optional(
            Type.Union(
              [
                Type.Literal('yes'),
                Type.Literal('no'),
                Type.Literal('1'),
                Type.Literal('0'),
                Type.Literal('true'),
                Type.Literal('false'),
              ],
              { default: 'no' },
            ),
          ),
          timestamps: Type.Optional(
            Type.Union(
              [
                Type.Literal('yes'),
                Type.Literal('no'),
                Type.Literal('1'),
                Type.Literal('0'),
                Type.Literal('true'),
                Type.Literal('false'),
              ],
              { default: 'yes' },
            ),
          ),
          names: Type.Optional(
            Type.Union([
              Type.Literal('yes'),
              Type.Literal('no'),
              Type.Literal('1'),
              Type.Literal('0'),
              Type.Literal('true'),
              Type.Literal('false'),
            ]),
          ),
          oldunits: Type.Optional(
            Type.Union(
              [
                Type.Literal('yes'),
                Type.Literal('no'),
                Type.Literal('1'),
                Type.Literal('0'),
                Type.Literal('true'),
                Type.Literal('false'),
              ],
              { default: 'no' },
            ),
          ),
          hideunits: Type.Optional(
            Type.Union(
              [
                Type.Literal('yes'),
                Type.Literal('no'),
                Type.Literal('1'),
                Type.Literal('0'),
                Type.Literal('true'),
                Type.Literal('false'),
              ],
              { default: 'no' },
            ),
          ),
          server: Type.Optional(Type.String()),
          prefix: Type.Optional(Type.String()),
          data: Type.Optional(
            Type.Union(
              [Type.Literal('as-collected'), Type.Literal('average'), Type.Literal('sum')],
              { default: 'average' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/alerts',
    describeRoute({
      operationId: 'alerts3',
      tags: ['alerts'],
      summary: 'Current Alert Status - Multi-node Alert Information - Latest API',
      description:
        'Returns the current status of all alerts across all nodes monitored by this Netdata agent.\n\nThis is the latest version (v3) of the alerts API. It provides the same functionality as v2 but may include additional features in the future.\n\n**What This API Provides:**\n- Current state of all active, warning, and critical alerts\n- Alert values and thresholds\n- Alert configuration summaries\n- Multi-node alert aggregation\n- Filtering by alert name, context, node, or status\n\n**Use Cases:**\n- Dashboard alert widgets showing current system health\n- Alert management interfaces\n- Integration with external alerting systems\n- Monitoring alert coverage across infrastructure\n- Finding all alerts in specific states (warning/critical)\n\n**Response Content:**\nThe response includes comprehensive information about alerts including their current values, configured thresholds, time in current state, and associated context/chart information.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Success. Returns current alert status information.\n\n**Response Structure:**\n- Summary counters (when options=summary): counts by status, type, classification\n- Alert instances with their current states\n- Alert values and thresholds (when options=values)\n- Alert configurations (when options=configurations)\n- Node and context associations\n\nThe response is grouped by contexts and includes metadata about each alert including its current status, value, time in current state, and associated chart/dimension.\n\n**Response Characteristics:**\n- JSON format\n- Not cacheable (alerts change frequently)\n- May include partial results if timeout is exceeded\n- Cardinality-limited if specified\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({}, { description: 'Multi-node alert status information' }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request. Common causes:\n- Invalid parameter values\n- Malformed filter patterns\n- Invalid status values\n- Invalid timeout or cardinality values\n',
        },
        '500': {
          description: 'Internal server error. Usually indicates the server is out of memory.',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          scope_contexts: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          contexts: Type.Optional(Type.String({ default: '*' })),
          alert: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          options: Type.Optional(Type.String()),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1000,
                () => 'must be >= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/alert_transitions',
    describeRoute({
      operationId: 'alert_transitions_v3',
      tags: ['alerts'],
      summary: 'Retrieve alert state transition history across all nodes with advanced filtering',
      description:
        'Returns the historical record of alert state changes (transitions) across the monitored infrastructure. This endpoint provides detailed information about when alerts changed state (e.g., from CLEAR to WARNING to CRITICAL), allowing you to analyze alert patterns, investigate incidents, and understand system behavior over time.\n\n**What is an Alert Transition?**\nAn alert transition is a record of an alert changing from one state to another. Each transition includes:\n- Previous and new alert status (CLEAR, WARNING, CRITICAL, etc.)\n- When the transition occurred\n- How long the alert stayed in the previous state (duration)\n- Alert value at the time of transition\n- Complete alert metadata (name, context, node, etc.)\n\n**Key Features:**\n- **Multi-Node Support:** Query transitions across entire infrastructure\n- **Advanced Filtering:** Filter by status, type, component, role, node, alert name, context\n- **Faceted Search:** Use multiple filter facets simultaneously (e.g., "CRITICAL status on database nodes")\n- **Pagination:** Navigate through large result sets using anchor_gi\n- **Time Range:** Specify exact time windows for historical analysis\n\n**Use Cases:**\n- Incident investigation: "What alerts fired during the outage?"\n- Alert pattern analysis: "How often does this alert transition to CRITICAL?"\n- Alert tuning: "Which alerts flap between states most frequently?"\n- Compliance reporting: "Show all CRITICAL alerts in the last 30 days"\n- Root cause analysis: "What changed before this alert fired?"\n\n**Faceted Filtering:**\nThis endpoint supports 9 different facets for precise filtering:\n- f_status: Filter by alert status (CRITICAL, WARNING, etc.)\n- f_type: Filter by alert type (e.g., "System", "Database", "Network")\n- f_role: Filter by recipient role (who should be notified)\n- f_class: Filter by alert classification\n- f_component: Filter by alert component\n- f_node: Filter by specific node hostname\n- f_alert: Filter by alert name\n- f_instance: Filter by chart instance name\n- f_context: Filter by metric context\n\n**Examples:**\n1. Recent critical transitions: `?last=100&f_status=CRITICAL`\n2. Database alerts: `?f_type=Database&after=-86400`\n3. Specific alert history: `?f_alert=disk_space_usage&last=50`\n4. Node-specific transitions: `?f_node=web-server-01&after=-604800`\n\n**Response Format:**\nReturns a JSON array of transition records, ordered by time (newest first by default). Each record includes complete transition metadata, alert details, and timing information.\n\n**Performance Considerations:**\n- Use time ranges (after/before) to limit query scope\n- Use cardinality limits for large result sets\n- Timeout parameter prevents long-running queries\n- Pagination via anchor_gi for processing large datasets\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Success. Returns alert transition history records.\n\n**Response Structure:**\n- Array of transition records, ordered by time (newest first by default)\n- Each record includes:\n  - `global_id`: Unique transition ID for pagination\n  - `transition_id`: UUID of this specific transition\n  - `alert_name`: Name of the alert\n  - `chart`, `chart_context`: What metric triggered the alert\n  - `old_status`, `new_status`: Status change (e.g., WARNING → CRITICAL)\n  - `old_value`, `new_value`: Metric values at transition\n  - `when_key`: When the transition occurred (timestamp)\n  - `duration`: How long the alert was in old_status\n  - `non_clear_duration`: Time spent in non-CLEAR states\n  - Alert metadata: type, classification, component, role, recipient\n  - Execution details: exec, exec_code, exec_run_timestamp\n  - Node information: machine_guid, hostname\n\n**Facets:**\nWhen not in MCP mode, the response includes facet information showing all available values for each facet filter (f_status, f_type, etc.) with counts.\n\n**Pagination:**\n- Use the `global_id` from the last record with `anchor_gi` parameter for next page\n- Response indicates if more results are available\n\n**Response Characteristics:**\n- JSON format\n- Not cacheable (new transitions constantly added)\n- May be cardinality-limited if specified\n- May be timeout-limited (partial results)\n\n**Example Usage:**\n```\nGET /api/v3/alert_transitions?last=100&f_status=CRITICAL&after=-86400\n```\nReturns last 100 transitions to CRITICAL state in the past 24 hours.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {},
                    { description: 'Alert transition history with pagination support' },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request. Common causes:\n- Invalid parameter values\n- Malformed filter patterns\n- Invalid facet values\n- Invalid timeout or cardinality values\n- Invalid global_id for anchor_gi\n',
        },
        '500': { description: 'Internal server error during transition query execution.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String()),
          nodes: Type.Optional(Type.String()),
          scope_contexts: Type.Optional(Type.String()),
          contexts: Type.Optional(Type.String()),
          alert: Type.Optional(Type.String()),
          transition: Type.Optional(Type.String()),
          last: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          anchor_gi: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          f_status: Type.Optional(Type.String()),
          f_type: Type.Optional(Type.String()),
          f_role: Type.Optional(Type.String()),
          f_class: Type.Optional(Type.String()),
          f_component: Type.Optional(Type.String()),
          f_node: Type.Optional(Type.String()),
          f_alert: Type.Optional(Type.String()),
          f_instance: Type.Optional(Type.String()),
          f_context: Type.Optional(Type.String()),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1000,
                () => 'must be >= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/alert_config',
    describeRoute({
      operationId: 'alert_config_v3',
      tags: ['alerts'],
      summary: 'Retrieve the configuration of a specific alert by its config hash ID',
      description:
        'Returns the complete configuration of an alert identified by its unique configuration hash ID (UUID). This endpoint provides detailed information about how an alert is configured, including its thresholds, evaluation logic, notification settings, and metadata.\n\n**What is an Alert Configuration?**\nEach alert in Netdata has a unique configuration that defines:\n- Threshold values (warning and critical)\n- The metric expression being evaluated\n- Evaluation frequency and hysteresis\n- Who to notify (recipients and roles)\n- Notification settings and delays\n- Alert metadata (name, info, summary, classification)\n\n**Configuration Hash ID:**\nThe `config` parameter is a UUID that uniquely identifies an alert configuration. Multiple alert instances may share the same configuration hash if they use identical alert rules.\n\n**How to Get Config Hash IDs:**\n- From `/api/v3/alerts` response - each alert includes its `config_hash_id`\n- From `/api/v3/alert_transitions` response - transitions include `config_hash_id`\n- From alert notifications - config hash is often included in alert payloads\n\n**Use Cases:**\n- **Alert Investigation:** Understand exactly what thresholds triggered an alert\n- **Alert Tuning:** Review current configuration before making changes\n- **Documentation:** Generate documentation of alert configurations\n- **Audit Trails:** Track what alert configurations were in effect at specific times\n- **Troubleshooting:** Verify alert logic when investigating false positives/negatives\n- **Configuration Management:** Compare configurations across environments\n\n**Response Content:**\nThe endpoint returns the complete alert configuration in the format it was defined (typically the Netdata health configuration syntax), including:\n- Alert name and type\n- The metric expression (`on` clause)\n- Warning and critical threshold expressions\n- Calculation method and dimensions\n- Lookup parameters (duration, method)\n- Notification recipients and roles\n- Alert metadata (info, summary, classification, component)\n- Delay settings and hysteresis rules\n\n**Example Workflow:**\n1. Query alerts: `GET /api/v3/alerts?alert=disk_space_usage`\n2. Extract `config_hash_id` from response\n3. Get config: `GET /api/v3/alert_config?config=<uuid>`\n4. Review/analyze the alert configuration details\n\n**Note:** This endpoint requires the exact config hash UUID. Invalid or non-existent UUIDs will return a 400 Bad Request error.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Success. Returns the complete alert configuration.\n\n**Response Format:**\nThe response contains the alert configuration in a structured format, typically including:\n\n**Core Configuration:**\n- `name`: Alert name/identifier\n- `type`: Alert classification type\n- `on`: Metric expression being monitored\n- `class`: Alert classification category\n- `component`: System component being monitored\n- `lookup`: Metric lookup parameters (method, duration, dimensions)\n\n**Thresholds:**\n- `warn`: Warning threshold expression\n- `crit`: Critical threshold expression\n- `units`: Unit of measurement for values\n\n**Evaluation:**\n- `every`: How often the alert is evaluated\n- `green` / `red`: Hysteresis settings (when to clear/trigger)\n- `calc`: Calculation expression (if any)\n\n**Notifications:**\n- `to`: Notification recipients\n- `exec`: Script to execute on alert\n- `delay`: Notification delay settings\n- `repeat`: Repeat notification settings\n\n**Metadata:**\n- `info`: Detailed alert description\n- `summary`: Brief alert summary\n- `host_labels`: Labels for host filtering\n\n**Response Characteristics:**\n- Content-Type: Typically `text/plain` or `application/json` depending on format\n- Not cacheable (configurations may change)\n- Complete configuration as it exists in the system\n\n**Example Response Structure (JSON format):**\n```json\n{\n  "name": "disk_space_usage",\n  "on": "disk.space",\n  "class": "Utilization",\n  "type": "System",\n  "component": "Disk",\n  "lookup": "average -1m percentage of used",\n  "units": "%",\n  "warn": "$this > 80",\n  "crit": "$this > 95",\n  "info": "Disk space utilization is high",\n  "to": "sysadmin"\n}\n```\n\nThe exact format and fields depend on the alert configuration and may vary between different alert types.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({}, { description: 'Alert configuration details' })),
              ),
            },
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({ description: 'Alert configuration in text format' }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request. Common causes:\n- Missing `config` parameter (error: "A config hash ID is required. Add ?config=UUID query param")\n- Invalid UUID format\n- Malformed request\n\n**Error Response:**\nReturns plain text error message explaining what went wrong.\n',
        },
        '404': {
          description:
            'Configuration not found. The specified config hash ID does not exist or has been removed.\n\n**Common Reasons:**\n- Alert configuration was deleted\n- Alert configuration was modified (gets a new hash)\n- UUID was mistyped\n- Configuration is from a different Netdata instance\n',
        },
        '500': { description: 'Internal server error during configuration retrieval.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ config: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/variable',
    describeRoute({
      operationId: 'variable_v3',
      tags: ['variables'],
      summary: 'Retrieve the value of a specific chart variable used in alert expressions',
      description:
        'Returns the current value of a variable associated with a specific chart. Variables are used in alert expressions for dynamic threshold calculations, data transformations, and alert logic evaluation.\n\n**What are Chart Variables?**\nVariables in Netdata are named values that can be:\n- **Chart-specific metrics:** Current values from dimensions (e.g., `$used`, `$total`)\n- **Calculated values:** Derived from chart data (e.g., percentages, ratios)\n- **Statistical values:** Min, max, average values over time windows\n- **Alert-related values:** Previous alert states, thresholds\n- **System variables:** Host labels, node information\n\n**Common Use Cases:**\n- **Alert Threshold Debugging:** Understand what value triggered an alert\n- **Alert Expression Development:** Test variable values while writing alert expressions\n- **Troubleshooting:** Verify variable calculations are correct\n- **Dynamic Configuration:** Check runtime values used in alert logic\n\n**Variable Types:**\n1. **Dimension Variables:** Direct dimension values (e.g., `used`, `free`, `cached`)\n2. **Lookup Variables:** Result of lookup operations over time ranges\n3. **Calculated Variables:** Custom calculations defined in alert configs\n4. **Chart Variables:** Chart-level metadata (family, units, etc.)\n5. **Host Variables:** Host-specific values and labels\n\n**Example Variables:**\n- `$this` - The current calculated value\n- `$used` - Value of "used" dimension\n- `$total` - Value of "total" dimension\n- `$1hour_cpu_usage` - CPU usage over last hour (lookup variable)\n- `$ram_percentage` - Calculated RAM usage percentage\n\n**How Variables Work in Alerts:**\nAlert expressions like `$this > 80` use variables to dynamically evaluate conditions. This endpoint lets you see the actual runtime values of these variables.\n\n**Workflow for Alert Development:**\n1. Identify the chart: `GET /api/v1/charts` or `GET /api/v3/contexts`\n2. Get variable value: `GET /api/v3/variable?chart=system.ram&variable=$used`\n3. Test alert expression with actual values\n4. Refine alert thresholds based on variable behavior\n\n**Response Format:**\nReturns JSON with the variable value and metadata about how it was calculated, including:\n- Current value\n- Calculation trace (how the value was computed)\n- Source dimensions\n- Any transformations applied\n\n**Note:** This is a specialized endpoint primarily used for alert development and troubleshooting. For general metric values, use `/api/v3/data` instead.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Success. Returns the variable value and calculation trace.\n\n**Response Structure:**\nThe response is a JSON object containing:\n\n**Variable Lookup Trace:**\nShows the step-by-step process of how the variable value was calculated:\n- Variable name being looked up\n- Source dimensions queried\n- Calculation methods applied\n- Intermediate values\n- Final calculated value\n\n**Example Response:**\n```json\n{\n  "variable": "$used",\n  "chart": "system.ram",\n  "value": 8589934592,\n  "units": "B",\n  "trace": [\n    {\n      "step": "lookup_dimension",\n      "dimension": "used",\n      "raw_value": 8589934592\n    },\n    {\n      "step": "final_value",\n      "value": 8589934592,\n      "units": "B"\n    }\n  ]\n}\n```\n\n**Response Fields:**\n- `variable`: The requested variable name\n- `chart`: The chart ID where variable was found\n- `value`: Current numeric value of the variable\n- `units`: Unit of measurement\n- `trace`: Array of calculation steps showing how value was derived\n\n**Trace Information:**\nThe trace provides transparency into variable evaluation, showing:\n- Dimension lookups performed\n- Data aggregation methods used\n- Time ranges evaluated\n- Transformations applied\n- Why certain values were selected\n\n**Use Cases for Trace:**\n- **Debugging Alerts:** Understand why an alert triggered\n- **Validating Logic:** Verify alert expressions evaluate correctly\n- **Performance Analysis:** See which dimensions contribute to variable\n- **Education:** Learn how alert variables are calculated\n\n**Response Characteristics:**\n- Content-Type: application/json\n- Not cacheable (values change constantly)\n- Real-time evaluation at query time\n- Includes calculation metadata\n\n**Note:** The exact trace format depends on the complexity of the variable lookup. Simple dimension variables have short traces, while complex calculated variables or lookups have detailed multi-step traces.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({}, { description: 'Variable value and calculation trace' }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request. Common causes:\n- Missing `chart` parameter (error: "A chart= and a variable= are required.")\n- Missing `variable` parameter (error: "A chart= and a variable= are required.")\n- Empty parameter values\n- Malformed request\n\n**Error Response:**\nReturns plain text error message explaining what went wrong.\n\n**Example Error:**\n```\nA chart= and a variable= are required.\n```\n',
        },
        '404': {
          description:
            "Chart not found. The specified chart ID or name does not exist.\n\n**Error Response:**\nReturns plain text message indicating chart was not found.\n\n**Example Error:**\n```\nChart is not found: system.nonexistent\n```\n\n**Common Reasons:**\n- Chart ID was mistyped\n- Chart doesn't exist on this host\n- Chart was removed (plugin stopped collecting)\n- Chart is on a different node (check node parameter if in multi-node setup)\n\n**Troubleshooting:**\n1. List available charts: `GET /api/v1/charts`\n2. Verify chart ID spelling and capitalization\n3. Check if chart is actively collecting data\n4. Ensure you're querying the correct node\n",
        },
        '500': { description: 'Internal server error during variable lookup.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ chart: Type.String(), variable: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/info',
    describeRoute({
      operationId: 'info_v3',
      tags: ['nodes'],
      summary: 'Retrieve detailed Netdata agent information across all nodes',
      description:
        "Returns comprehensive information about Netdata agents running across the monitored infrastructure. This endpoint provides detailed metadata about each agent including version information, capabilities, collection status, and system configuration.\n\n**What is Netdata Agent Information?**\nThe `info` endpoint provides detailed metadata about the Netdata monitoring agent itself, including:\n- Agent version and build information\n- System capabilities and features enabled\n- Collection status and health\n- Host configuration and labels\n- Database information (storage, retention)\n- Plugin and collector status\n- Operating system details\n- Hardware information\n\n**Difference from /api/v3/nodes:**\n- **`/api/v3/nodes`:** Returns lightweight node list with basic identification\n- **`/api/v3/info`:** Returns comprehensive agent details with full capabilities and configuration\n\n**Multi-Node Support:**\nWhen queried on a Netdata Parent, this endpoint can return information for:\n- The parent agent itself\n- All child agents (streaming to the parent)\n- Filtered subsets using scope_nodes/nodes parameters\n\n**Use Cases:**\n- **Infrastructure Inventory:** Complete catalog of all Netdata installations\n- **Version Audits:** Find agents that need updates\n- **Capability Discovery:** What features are available on each node\n- **Health Monitoring:** Verify agent collection status\n- **Configuration Management:** Understand how agents are configured\n- **Troubleshooting:** Diagnose agent-specific issues\n- **License/Compliance:** Track Netdata deployments\n\n**Information Categories:**\n\n**1. Agent Identity:**\n- Unique agent ID (machine_guid)\n- Hostname\n- Agent version and commit\n- Build information\n\n**2. System Information:**\n- Operating system and kernel\n- CPU architecture\n- Virtualization platform\n- Container runtime (if applicable)\n\n**3. Database & Storage:**\n- Database mode (dbengine, ram, alloc)\n- Retention period\n- Storage capacity\n- Disk space usage\n\n**4. Features & Capabilities:**\n- ML/anomaly detection status\n- ACLK (cloud connection) status\n- Streaming capabilities\n- Available collectors\n\n**5. Collection Status:**\n- Number of charts collecting\n- Number of dimensions\n- Collection frequency\n- Last collection timestamp\n\n**6. Host Labels:**\n- Custom labels assigned to the host\n- Automatic labels (OS, architecture, etc.)\n- Cloud provider information (if detected)\n\n**Performance Characteristics:**\n- Fast query (primarily metadata lookups)\n- No time-series data processing\n- Results can be cached for reasonable duration\n- Supports filtering by node patterns\n\n**Example Usage:**\n```\n# Get info for all nodes\nGET /api/v3/info\n\n# Get info for specific nodes\nGET /api/v3/info?nodes=web-server-01,db-server-01\n\n# Get info for nodes matching pattern\nGET /api/v3/info?scope_nodes=prod-*\n\n# Include specific options\nGET /api/v3/info?options=full\n```\n\n**Response Format:**\nReturns JSON with agent information grouped by node, including complete details about each agent's capabilities, configuration, and current status.\n\n**Security & Access Control:**\n- **Route ACL:** `HTTP_ACL_NOCHECK` skips only this endpoint's route-table ACL comparison\n- **Bearer Protection:** `HTTP_ACCESS_NONE` means the generic access gate does not require a bearer token\n- **Connection/IP Admission:** Direct HTTP remains subject to `allow connections from`, listener/port ACLs, and coarse API admission\n- **Callback:** No additional authorization check is applied after the route gates\n",
      responses: {
        '200': {
          description:
            'Success. Returns detailed Netdata agent information.\n\n**Response Structure:**\nThe response is a JSON object containing comprehensive agent information grouped by node.\n\n**Top-Level Structure:**\n- `agents`: Array of agent information objects, one per node\n\n**Per-Agent Information Includes:**\n\n**1. Identity:**\n- `machine_guid`: Unique agent identifier (UUID)\n- `hostname`: Node hostname\n- `agent_version`: Netdata version string\n- `agent_commit`: Git commit hash of build\n\n**2. System Information:**\n- `os_name`: Operating system name\n- `os_version`: OS version\n- `kernel_name`: Kernel name\n- `kernel_version`: Kernel version\n- `architecture`: CPU architecture (x86_64, aarch64, etc.)\n- `virtualization`: Virtualization platform (if any)\n- `container`: Container runtime (Docker, LXC, etc.)\n- `container_detection`: How container was detected\n\n**3. Database & Storage:**\n- `database_mode`: Storage mode (dbengine, ram, alloc, none)\n- `database_retention`: Data retention period in seconds\n- `database_size`: Current database size in bytes\n- `page_cache_size`: Page cache size\n- `metrics_stored`: Number of unique metrics\n\n**4. Features & Capabilities:**\n- `ml_enabled`: Machine learning / anomaly detection enabled\n- `ml_models_running`: Number of ML models active\n- `aclk_available`: Cloud connectivity available\n- `aclk_status`: Cloud connection status\n- `stream_compression`: Streaming compression supported\n- `web_enabled`: Web server enabled\n\n**5. Collection Status:**\n- `charts_count`: Number of charts being collected\n- `dimensions_count`: Number of dimensions (time-series)\n- `collectors_count`: Number of active collectors\n- `update_every`: Collection frequency in seconds\n- `history`: Retention in seconds\n- `memory_mode`: Memory storage mode\n\n**6. Host Labels:**\n- `host_labels`: Object containing all host labels\n  - Includes automatic labels (_os_name, _architecture, etc.)\n  - Includes custom labels assigned by user\n  - May include cloud provider labels\n\n**7. Timestamps:**\n- `first_time_t`: Timestamp of oldest data point\n- `last_time_t`: Timestamp of newest data point\n- `now`: Current server time\n\n**8. Streaming Information (if applicable):**\n- `stream_status`: Streaming status (parent/child)\n- `stream_parents`: Parent nodes (if child)\n- `stream_children`: Child nodes (if parent)\n\n**Example Response Structure:**\n```json\n{\n  "agents": [\n    {\n      "machine_guid": "550e8400-e29b-41d4-a716-446655440000",\n      "hostname": "web-server-01",\n      "agent_version": "v1.40.0",\n      "os_name": "ubuntu",\n      "os_version": "22.04",\n      "kernel_version": "5.15.0",\n      "architecture": "x86_64",\n      "database_mode": "dbengine",\n      "database_retention": 86400,\n      "ml_enabled": true,\n      "charts_count": 425,\n      "dimensions_count": 2850,\n      "update_every": 1,\n      "host_labels": {\n        "_os_name": "ubuntu",\n        "_architecture": "x86_64",\n        "environment": "production",\n        "tier": "web"\n      }\n    }\n  ]\n}\n```\n\n**Response Characteristics:**\n- Content-Type: application/json\n- Can be cached (agent info changes infrequently)\n- Complete metadata without time-series data\n- Lightweight and fast to generate\n\n**Filtering:**\nResponse respects scope_nodes/nodes filters and cardinality limits.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({}, { description: 'Comprehensive Netdata agent information' }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request. Common causes:\n- Invalid parameter values\n- Malformed filter patterns\n',
        },
        '500': { description: 'Internal server error during info retrieval.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String()),
          nodes: Type.Optional(Type.String()),
          options: Type.Optional(Type.String()),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1000,
                () => 'must be >= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/node_instances',
    describeRoute({
      operationId: 'node_instances_v3',
      tags: ['nodes'],
      summary: 'Retrieve chart instances organized by node across the infrastructure',
      description:
        "Returns information about all chart instances grouped by node. This endpoint provides a comprehensive view of what metrics are being collected on each node, organized by chart instances.\n\n**What are Node Instances?**\nNode instances represent the specific chart instances (individual monitoring targets) on each node:\n- Each node may have multiple instances of the same chart type\n- Examples: Multiple disks (sda, sdb, sdc), multiple network interfaces (eth0, eth1)\n- Instances represent the specific entities being monitored\n\n**Example:**\nFor disk monitoring:\n- Node: `web-server-01`\n  - Instances: `disk.sda`, `disk.sdb`, `disk.nvme0n1`\n- Node: `db-server-01`\n  - Instances: `disk.sda`, `disk.sdb`\n\n**Difference from Other Endpoints:**\n- **`/api/v3/nodes`:** Returns lightweight node list\n- **`/api/v3/info`:** Returns detailed agent information\n- **`/api/v3/node_instances`:** Returns what chart instances each node has (what's being monitored)\n- **`/api/v3/contexts`:** Returns contexts aggregated across all nodes\n\n**Use Cases:**\n- **Infrastructure Discovery:** What devices/services are monitored on each node\n- **Capacity Planning:** Understand monitoring coverage per node\n- **Configuration Verification:** Verify expected charts are collecting\n- **Collector Status:** See which collectors are active per node\n- **Instance Inventory:** Complete catalog of monitored entities\n- **Troubleshooting:** Find which nodes monitor specific instances\n\n**Response Organization:**\nResults are organized hierarchically:\n1. **By Node:** Top-level grouping by node hostname\n2. **By Context:** Charts grouped by their context (e.g., disk.space)\n3. **By Instance:** Individual chart instances within each context\n\n**Performance Characteristics:**\n- Medium query cost (metadata aggregation across nodes)\n- Response size grows with number of nodes and instances\n- Can be filtered to reduce response size\n- Results can be cached (instances change infrequently)\n\n**Example Query Patterns:**\n```\n# Get all instances across all nodes\nGET /api/v3/node_instances\n\n# Get instances for specific nodes\nGET /api/v3/node_instances?nodes=web-server-01,db-server-01\n\n# Get instances for nodes matching pattern\nGET /api/v3/node_instances?scope_nodes=prod-*\n\n# Limit response size\nGET /api/v3/node_instances?cardinality=100\n```\n\n**Response Includes:**\n- Node identification (hostname, machine_guid)\n- Agent information (version, capabilities)\n- All chart instances organized by context\n- Instance-specific metadata (labels, units, dimensions)\n- Instance collection status\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n",
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Success. Returns chart instances organized by node.\n\n**Response Structure:**\n```json\n{\n  "nodes": [\n    {\n      "machine_guid": "uuid",\n      "hostname": "web-server-01",\n      "agent_version": "v1.40.0",\n      "contexts": [\n        {\n          "context": "disk.space",\n          "instances": [\n            {\n              "id": "disk.sda",\n              "name": "disk sda",\n              "family": "sda",\n              "labels": {...},\n              "dimensions": [...],\n              "status": "active"\n            },\n            {\n              "id": "disk.sdb",\n              "name": "disk sdb",\n              "family": "sdb",\n              "labels": {...},\n              "dimensions": [...],\n              "status": "active"\n            }\n          ]\n        },\n        {\n          "context": "net.net",\n          "instances": [\n            {\n              "id": "net.eth0",\n              "name": "eth0",\n              "family": "eth0",\n              "labels": {...},\n              "dimensions": [...],\n              "status": "active"\n            }\n          ]\n        }\n      ]\n    }\n  ]\n}\n```\n\n**Response Fields:**\n\n**Node Level:**\n- `machine_guid`: Unique node identifier\n- `hostname`: Node hostname\n- `agent_version`: Netdata version on this node\n- `contexts`: Array of contexts with their instances\n\n**Context Level:**\n- `context`: Context name (e.g., "disk.space", "system.cpu")\n- `instances`: Array of chart instances for this context\n\n**Instance Level:**\n- `id`: Chart instance ID (e.g., "disk.sda")\n- `name`: Human-readable instance name\n- `family`: Chart family/grouping\n- `labels`: Instance-specific labels\n- `dimensions`: Array of dimensions (metrics) collected\n- `status`: Collection status (active, stale, offline)\n- `units`: Unit of measurement\n- `chart_type`: Chart visualization type\n- `priority`: Display priority\n\n**Dimension Information (when options=dimensions):**\n- `id`: Dimension identifier\n- `name`: Dimension display name\n- `algorithm`: Aggregation algorithm\n- `multiplier`, `divisor`: Value transformation\n\n**Label Information (when options=labels):**\n- Instance labels provide additional metadata\n- Examples: disk_type=ssd, interface_speed=1000, mount_point=/\n\n**Response Characteristics:**\n- Content-Type: application/json\n- Cacheable (instances change infrequently)\n- Size grows with number of nodes and instances\n- Organized hierarchically for easy navigation\n\n**Filtering:**\nResponse respects scope_nodes/nodes filters and cardinality limits.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({}, { description: 'Chart instances organized by node' }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request. Common causes:\n- Invalid parameter values\n- Malformed filter patterns\n',
        },
        '500': { description: 'Internal server error during instance enumeration.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String()),
          nodes: Type.Optional(Type.String()),
          options: Type.Optional(Type.String()),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1000,
                () => 'must be >= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/stream_path',
    describeRoute({
      operationId: 'stream_path',
      tags: ['nodes'],
      summary: 'Retrieve streaming topology path for nodes',
      description:
        '**V3 SPECIFIC ENDPOINT**\n\nReturns the streaming path and topology showing how nodes are connected in the Netdata infrastructure.\nThis endpoint reveals the parent-child relationships between nodes, showing which nodes stream data\nto which parents, creating a hierarchical view of the monitoring infrastructure.\n\n**Streaming Topology:**\n- **Parent nodes**: Nodes that receive streaming data from child nodes\n- **Child nodes**: Nodes that send their metrics to parent nodes for centralization\n- **Streaming path**: The complete chain from child → parent → grandparent (if any)\n\n**Use Cases:**\n- Understand infrastructure hierarchy and data flow\n- Identify parent nodes that aggregate data from multiple children\n- Debug streaming connectivity issues\n- Plan infrastructure changes and reorganization\n- Visualize the complete monitoring topology\n\n**Common Usage Patterns:**\n\n1. **Get complete streaming topology:**\n   ```\n   /api/v3/stream_path\n   ```\n\n2. **Filter by specific nodes:**\n   ```\n   /api/v3/stream_path?nodes=child-node-1|child-node-2\n   ```\n\n3. **Scope to nodes matching pattern:**\n   ```\n   /api/v3/stream_path?scope_nodes=prod-*\n   ```\n\n**Response Structure:**\nThe response includes nodes organized by their streaming relationships, showing:\n- Node hostnames and machine GUIDs\n- Parent-child relationships\n- Streaming connection status (live/stale/offline)\n- Complete path from each child to root parent\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Successfully retrieved streaming topology path information.\n\nReturns nodes with their streaming relationships, showing parent-child hierarchy,\nconnection status, and complete paths from children to root parents.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    nodes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          hostname: Type.Optional(Type.String({ description: 'Node hostname' })),
                          machine_guid: Type.Optional(
                            Type.String({ description: 'Unique node identifier' }),
                          ),
                          parent: Type.Optional(
                            Type.String({ description: 'Hostname of parent node (if any)' }),
                          ),
                          parent_guid: Type.Optional(
                            Type.String({ description: 'Machine GUID of parent node' }),
                          ),
                          streaming_status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('live'),
                                Type.Literal('stale'),
                                Type.Literal('offline'),
                              ],
                              { description: 'Current streaming connection status' },
                            ),
                          ),
                          path: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Complete path from this node to root parent',
                            }),
                          ),
                        }),
                        { description: 'Array of nodes with streaming path information' },
                      ),
                    ),
                    omitted: Type.Optional(
                      Type.Integer({
                        description: 'Number of nodes omitted due to cardinality limit',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Invalid parameters provided (e.g., invalid pattern syntax).' },
        '500': { description: 'Internal server error during streaming topology retrieval.' },
        '504': { description: 'Query timeout - streaming topology collection took too long.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          options: Type.Optional(Type.String()),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '60' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/versions',
    describeRoute({
      operationId: 'versions3',
      tags: ['versions'],
      summary: 'Retrieve Netdata agent version information across nodes',
      description:
        'Returns version information for Netdata agents running on monitored nodes.\nThis endpoint provides visibility into the software versions deployed across your infrastructure,\nhelping identify version mismatches, outdated agents, and upgrade planning.\n\n**Version Information Includes:**\n- Netdata agent version string (e.g., "v1.40.0")\n- Build information and commit hash\n- Protocol versions supported\n- Feature capabilities based on version\n\n**Use Cases:**\n- **Version audit**: Identify which nodes run which versions\n- **Upgrade planning**: Find nodes that need updates\n- **Compatibility checking**: Ensure version compatibility across infrastructure\n- **Feature availability**: Determine which features are available on which nodes\n- **Security compliance**: Identify nodes running vulnerable versions\n\n**Common Usage Patterns:**\n\n1. **Get versions of all nodes:**\n   ```\n   /api/v3/versions\n   ```\n\n2. **Check versions of specific nodes:**\n   ```\n   /api/v3/versions?nodes=prod-*\n   ```\n\n3. **Scope to production infrastructure:**\n   ```\n   /api/v3/versions?scope_nodes=prod-*\n   ```\n\n**Response Structure:**\nReturns version information grouped by node, showing:\n- Agent version string\n- Build timestamp\n- Git commit hash\n- Protocol versions\n- Feature flags and capabilities\n\n**Security & Access Control:**\n- **Route ACL:** `HTTP_ACL_NOCHECK` skips only this endpoint\'s route-table ACL comparison\n- **Bearer Protection:** This route requires `HTTP_ACCESS_ANONYMOUS_DATA`; when bearer protection is enabled, an unauthenticated request is rejected\n- **Connection/IP Admission:** Direct HTTP remains subject to `allow connections from`, listener/port ACLs, and coarse API admission\n- **Callback:** No additional authorization check is applied after the route gates\n',
      responses: {
        '200': {
          description:
            'Successfully retrieved version information.\n\nReturns version data for each node including agent version, build info,\nprotocol versions, and feature capabilities.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    versions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          hostname: Type.Optional(Type.String({ description: 'Node hostname' })),
                          machine_guid: Type.Optional(
                            Type.String({ description: 'Unique node identifier' }),
                          ),
                          version: Type.Optional(
                            Type.String({
                              description: 'Netdata agent version string',
                              examples: ['v1.40.0'],
                            }),
                          ),
                          build_info: Type.Optional(
                            Type.String({ description: 'Build information and timestamp' }),
                          ),
                          commit_hash: Type.Optional(
                            Type.String({ description: 'Git commit hash of the build' }),
                          ),
                          protocol_version: Type.Optional(
                            Type.Integer({ description: 'Streaming protocol version supported' }),
                          ),
                          features: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Feature flags and capabilities',
                            }),
                          ),
                        }),
                        { description: 'Array of version information per node' },
                      ),
                    ),
                    omitted: Type.Optional(
                      Type.Integer({
                        description: 'Number of nodes omitted due to cardinality limit',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Invalid parameters provided (e.g., invalid pattern syntax).' },
        '500': { description: 'Internal server error during version information retrieval.' },
        '504': { description: 'Query timeout - version collection took too long.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          options: Type.Optional(Type.String()),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '60' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/progress',
    describeRoute({
      operationId: 'progress3',
      tags: ['functions'],
      summary: 'Track progress of long-running function executions',
      description:
        "Monitors the progress of long-running Netdata function executions identified by a transaction ID.\nWhen executing functions that may take significant time (e.g., data collection, analysis, exports),\nthis endpoint allows clients to poll for progress updates and track completion status.\n\n**Function Execution Flow:**\n1. Client initiates a function execution (e.g., via `/api/v3/function`)\n2. Function returns immediately with a transaction ID\n3. Client polls `/api/v3/progress?transaction=<id>` for status updates\n4. Progress endpoint returns completion percentage and status\n5. When complete, client retrieves final results\n\n**Progress Information Includes:**\n- **Percentage complete**: 0-100% progress indicator\n- **Status**: running, completed, failed, cancelled\n- **Message**: Human-readable status description\n- **Remaining time estimate**: If available\n\n**Use Cases:**\n- **Long data exports**: Track progress of large data export operations\n- **Analysis functions**: Monitor CPU-intensive analysis tasks\n- **Batch operations**: Track multi-step batch processing\n- **User experience**: Provide progress feedback in UI applications\n\n**Polling Best Practices:**\n- Poll every 1-2 seconds for responsive updates\n- Implement exponential backoff for completed/failed states\n- Set reasonable timeouts (functions may take minutes)\n- Handle cancellation gracefully\n\n**Common Usage Patterns:**\n\n1. **Poll for function progress:**\n   ```\n   /api/v3/progress?transaction=550e8400-e29b-41d4-a716-446655440000\n   ```\n\n2. **Integration with function execution:**\n   ```javascript\n   // 1. Start function\n   const response = await fetch('/api/v3/function?...');\n   const { transaction } = await response.json();\n\n   // 2. Poll for progress\n   const interval = setInterval(async () => {\n     const progress = await fetch(`/api/v3/progress?transaction=${transaction}`);\n     const { percentage, status } = await progress.json();\n\n     if (status === 'completed') {\n       clearInterval(interval);\n       // Fetch final results\n     }\n   }, 1000);\n   ```\n\n**Transaction ID Format:**\n- UUID v4 format: `xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`\n- Returned by function execution endpoints\n- Valid for the lifetime of the function execution\n- Expires after completion or timeout\n\n**Security & Access Control:**\n- **Route ACL:** `HTTP_ACL_NOCHECK` skips only this endpoint's route-table ACL comparison\n- **Bearer Protection:** This route requires `HTTP_ACCESS_ANONYMOUS_DATA`; when bearer protection is enabled, an unauthenticated request is rejected\n- **Connection/IP Admission:** Direct HTTP remains subject to `allow connections from`, listener/port ACLs, and coarse API admission\n- **Callback:** No additional authorization check is applied after the route gates\n",
      responses: {
        '200': {
          description:
            'Successfully retrieved progress information for the transaction.\n\nReturns current progress status including percentage complete, state, and optional message.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    transaction: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'The transaction ID being tracked',
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('running'),
                          Type.Literal('completed'),
                          Type.Literal('failed'),
                          Type.Literal('cancelled'),
                        ],
                        { description: 'Current status of the function execution' },
                      ),
                    ),
                    percentage: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        maximum: 100,
                        description: 'Completion percentage (0-100)',
                      }),
                    ),
                    message: Type.Optional(
                      Type.String({
                        description: 'Human-readable status message or error description',
                      }),
                    ),
                    done: Type.Optional(
                      Type.Integer({ description: 'Number of items processed (if applicable)' }),
                    ),
                    all: Type.Optional(
                      Type.Integer({
                        description: 'Total number of items to process (if applicable)',
                      }),
                    ),
                    eta_seconds: Type.Optional(
                      Type.Integer({
                        description: 'Estimated time remaining in seconds (if available)',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                running: {
                  value: {
                    transaction: '550e8400-e29b-41d4-a716-446655440000',
                    status: 'running',
                    percentage: 45,
                    message: 'Processing data...',
                    done: 450,
                    all: 1000,
                    eta_seconds: 30,
                  },
                },
                completed: {
                  value: {
                    transaction: '550e8400-e29b-41d4-a716-446655440000',
                    status: 'completed',
                    percentage: 100,
                    message: 'Function execution completed successfully',
                  },
                },
                failed: {
                  value: {
                    transaction: '550e8400-e29b-41d4-a716-446655440000',
                    status: 'failed',
                    percentage: 67,
                    message: 'Error: timeout during data collection',
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad request. Common causes:\n- Missing transaction parameter\n- Malformed UUID format\n- Invalid transaction ID format\n',
        },
        '404': {
          description:
            'Transaction not found. Possible reasons:\n- Transaction ID does not exist\n- Transaction has expired (completed/failed long ago)\n- Transaction was never created\n',
        },
        '500': { description: 'Internal server error during progress tracking.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ transaction: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/function',
    describeRoute({
      operationId: 'function3',
      tags: ['functions'],
      summary: 'Execute a Netdata function on a specific node',
      description:
        "Executes a named function on a Netdata agent to retrieve live information or trigger actions.\nFunctions are plugin-provided operations that can query system state, collect real-time data,\nor perform administrative tasks.\n\n**What are Netdata Functions?**\nFunctions extend Netdata beyond passive metric collection by allowing:\n- **Live data queries**: Get current system state (processes, connections, services)\n- **Interactive diagnostics**: Run on-demand checks and analysis\n- **Administrative operations**: Trigger actions like cache clearing or config reloading\n- **Plugin-specific features**: Access specialized capabilities provided by plugins\n\n**Common Functions Include:**\n- `systemd-list-units` - List systemd services and their status\n- `processes` - List currently running processes with resource usage\n- `network-connections` - Show active network connections\n- `mount-points` - Display mounted filesystems\n- `docker-containers` - List Docker containers (if Docker plugin enabled)\n- Many more plugin-specific functions\n\n**Function Discovery:**\nUse `/api/v3/functions` to discover available functions on each node.\n\n**Execution Model:**\n- Functions execute on the target node's agent\n- Results are collected and returned in real-time\n- Long-running functions return a transaction ID for progress tracking\n- Functions may require specific permissions or capabilities\n\n**Use Cases:**\n- **System diagnostics**: Query live system state for troubleshooting\n- **Capacity planning**: Get current resource utilization details\n- **Security auditing**: List processes, connections, open ports\n- **Service management**: Check service status across infrastructure\n- **Interactive dashboards**: Provide drill-down capabilities\n\n**Common Usage Patterns:**\n\n1. **List running processes:**\n   ```\n   /api/v3/function?function=processes\n   ```\n\n2. **List systemd services:**\n   ```\n   /api/v3/function?function=systemd-list-units&timeout=30\n   ```\n\n3. **Get network connections:**\n   ```\n   /api/v3/function?function=network-connections\n   ```\n\n4. **Execute with custom timeout for slow operations:**\n   ```\n   /api/v3/function?function=docker-containers&timeout=60\n   ```\n\n**Function Response Formats:**\n- Most functions return JSON data\n- Some may return plain text or formatted output\n- Check Content-Type header for response format\n- Long operations may return transaction ID for `/api/v3/progress` polling\n\n**Security Considerations:**\n- Functions respect user authentication and authorization\n- Some functions may require elevated permissions\n- Function execution is subject to ACL checks\n- Sensitive operations may be restricted by configuration\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n",
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Function executed successfully and returned results.\n\nThe response format depends on the specific function:\n- Most functions return JSON data\n- Some return plain text or formatted output\n- Check Content-Type header\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({}, { description: 'Function-specific response data' }),
                ),
              ),
              examples: {
                processes: {
                  value: {
                    processes: [
                      { pid: 1234, name: 'nginx', cpu: 2.5, memory: 45678 },
                      { pid: 5678, name: 'postgres', cpu: 15.3, memory: 234567 },
                    ],
                  },
                },
                systemd_units: {
                  value: {
                    units: [
                      { name: 'nginx.service', state: 'active', substate: 'running' },
                      { name: 'postgresql.service', state: 'active', substate: 'running' },
                    ],
                  },
                },
              },
            },
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({ description: 'Plain text response from function' }),
                ),
              ),
            },
          },
        },
        '202': {
          description:
            'Function execution started asynchronously. Use the returned transaction ID\nto poll `/api/v3/progress` for status and results.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    transaction: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'Transaction ID for progress tracking',
                      }),
                    ),
                    message: Type.Optional(Type.String({ description: 'Status message' })),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request. Common causes:\n- Missing required `function` parameter\n- Invalid function name format\n- Invalid request body for the function\n',
        },
        '403': {
          description:
            'Forbidden. Possible reasons:\n- Function requires higher permissions than current user has\n- Function is disabled in configuration\n- ACL restrictions prevent execution\n',
        },
        '404': {
          description:
            'Function not found. The specified function does not exist or is not available on this node.\n',
        },
        '500': { description: 'Internal server error during function execution.' },
        '503': {
          description:
            'Service unavailable. Netdata agent is not ready or function execution system is overloaded.\n',
        },
        '504': {
          description: 'Function execution timeout - operation took longer than specified timeout.',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          function: Type.String(),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '60' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 3600,
                () => 'must be <= 3600',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/function',
    describeRoute({
      operationId: 'function3_post',
      tags: ['functions'],
      summary: 'Execute a Netdata function with request body parameters',
      description:
        "Same as GET /api/v3/function, but allows passing parameters via request body for functions\nthat require complex input or configuration data.\n\nUse this method when:\n- Function requires complex parameters that don't fit in query string\n- Passing sensitive data that shouldn't be in URL\n- Function accepts JSON configuration or structured data\n\nSee GET /api/v3/function for complete documentation on functions, timeouts, and responses.\n",
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Function executed successfully (see GET method for response details)',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '202': {
          description: 'Function execution started asynchronously (see GET method for details)',
        },
        '400': { description: 'Bad request (see GET method for details)' },
        '403': { description: 'Forbidden (see GET method for details)' },
        '404': { description: 'Function not found (see GET method for details)' },
        '500': { description: 'Internal server error (see GET method for details)' },
        '503': { description: 'Service unavailable (see GET method for details)' },
        '504': { description: 'Function execution timeout (see GET method for details)' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          function: Type.String(),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '60' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 3600,
                () => 'must be <= 3600',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({}, { description: 'Function-specific parameters (varies by function)' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/functions',
    describeRoute({
      operationId: 'functions3',
      tags: ['functions'],
      summary: 'List available functions across all nodes',
      description:
        "Retrieves a catalog of available functions across the monitored infrastructure.\nFunctions are plugin-provided operations that extend Netdata's capabilities beyond\npassive metric collection, allowing live queries, diagnostics, and administrative actions.\n\n**What This Endpoint Returns:**\n- **Function inventory**: All functions available across your nodes\n- **Per-node availability**: Which functions each node supports\n- **Function metadata**: Descriptions, parameters, requirements\n- **Plugin information**: Which plugin provides each function\n\n**Function Categories:**\n- **System queries**: processes, mount-points, network-connections\n- **Service management**: systemd-list-units, docker-containers\n- **Hardware**: ipmi-sensors, smart-disk-info\n- **Application-specific**: mysql-queries, redis-info, nginx-status\n- **Diagnostics**: performance-analysis, log-queries\n- **Administrative**: config-reload, cache-clear\n\n**Use Cases:**\n- **Capability discovery**: Determine what operations are available\n- **Multi-node comparison**: See which nodes support which functions\n- **Plugin verification**: Confirm plugins are loaded and functional\n- **UI generation**: Build dynamic interfaces based on available functions\n- **Documentation**: Generate function reference for your infrastructure\n\n**Common Usage Patterns:**\n\n1. **List all functions across all nodes:**\n   ```\n   /api/v3/functions\n   ```\n\n2. **Functions for specific nodes:**\n   ```\n   /api/v3/functions?nodes=web-*\n   ```\n\n3. **Scope to production infrastructure:**\n   ```\n   /api/v3/functions?scope_nodes=prod-*\n   ```\n\n4. **Get detailed function information:**\n   ```\n   /api/v3/functions?options=debug\n   ```\n\n**Response Organization:**\nResults grouped by:\n- **Node**: Functions available on each node\n- **Function name**: Unique identifier\n- **Plugin**: Source plugin providing the function\n- **Capabilities**: What the function can do\n\n**Integration with /api/v3/function:**\n1. Use `/api/v3/functions` to discover available functions\n2. Use `/api/v3/function?function=<name>` to execute specific functions\n3. Results tell you which nodes support which operations\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n",
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Successfully retrieved functions catalog.\n\nReturns available functions organized by node, with metadata about each function\nincluding name, description, plugin source, and parameter requirements.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    nodes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          hostname: Type.Optional(Type.String({ description: 'Node hostname' })),
                          machine_guid: Type.Optional(
                            Type.String({ description: 'Unique node identifier' }),
                          ),
                          functions: Type.Optional(
                            Type.Array(
                              Type.Object({
                                name: Type.Optional(
                                  Type.String({
                                    description: 'Function name',
                                    examples: ['processes'],
                                  }),
                                ),
                                plugin: Type.Optional(
                                  Type.String({
                                    description: 'Plugin providing this function',
                                    examples: ['apps.plugin'],
                                  }),
                                ),
                                description: Type.Optional(
                                  Type.String({
                                    description: 'Human-readable function description',
                                  }),
                                ),
                                parameters: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      name: Type.Optional(Type.String()),
                                      required: Type.Optional(Type.Boolean()),
                                      description: Type.Optional(Type.String()),
                                    }),
                                    { description: 'Required or optional parameters' },
                                  ),
                                ),
                              }),
                              { description: 'Functions available on this node' },
                            ),
                          ),
                        }),
                        { description: 'Array of nodes with their available functions' },
                      ),
                    ),
                    omitted: Type.Optional(
                      Type.Integer({
                        description: 'Number of nodes omitted due to cardinality limit',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                functions_list: {
                  value: {
                    nodes: [
                      {
                        hostname: 'web-server-1',
                        machine_guid: '12345678-1234-1234-1234-123456789012',
                        functions: [
                          {
                            name: 'processes',
                            plugin: 'apps.plugin',
                            description: 'List running processes with resource usage',
                          },
                          {
                            name: 'systemd-list-units',
                            plugin: 'systemd.plugin',
                            description: 'List systemd services and their status',
                          },
                          {
                            name: 'network-connections',
                            plugin: 'network.plugin',
                            description: 'Show active network connections',
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: 'Invalid parameters provided (e.g., invalid pattern syntax).' },
        '500': { description: 'Internal server error during functions listing.' },
        '504': { description: 'Query timeout - functions collection took too long.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          options: Type.Optional(Type.String()),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '60' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config',
    describeRoute({
      operationId: 'config3',
      tags: ['config'],
      summary: 'Manage Netdata dynamic configuration',
      description:
        'Provides access to Netdata\'s dynamic configuration system, allowing retrieval, modification,\nand management of configuration across plugins and data collectors.\n\n**Dynamic Configuration System:**\nNetdata\'s dyncfg system allows runtime configuration management without restarting the agent:\n- **View configuration tree**: Browse all configurable components\n- **Get current config**: Retrieve active configuration for any component\n- **Update configuration**: Modify settings on-the-fly\n- **Add/remove jobs**: Manage data collection jobs dynamically\n- **Enable/disable**: Toggle components without editing files\n- **Test configuration**: Validate changes before applying\n\n**Configuration Hierarchy:**\n```\n/ (root)\n├── collectors/\n│   ├── plugins.d/\n│   ├── python.d/\n│   ├── go.d/\n│   └── ...\n├── health/\n└── streaming/\n```\n\n**Common Actions:**\n- `tree` - Browse configuration hierarchy\n- `get` - Retrieve current configuration\n- `schema` - Get configuration schema/template\n- `update` - Modify existing configuration\n- `add` - Create new job/instance\n- `remove` - Delete job/instance\n- `enable` - Activate disabled component\n- `disable` - Deactivate component\n- `test` - Validate configuration without applying\n- `restart` - Restart component with new config\n- `userconfig` - Get user-editable configuration\n\n**Use Cases:**\n- **Configuration management**: Centrally manage agent configuration\n- **Job provisioning**: Add new data collection jobs without restart\n- **A/B testing**: Test configuration changes before deployment\n- **Automation**: Integrate with configuration management tools\n- **Troubleshooting**: View and modify settings for debugging\n\n**Common Usage Patterns:**\n\n1. **Browse configuration tree:**\n   ```\n   /api/v3/config?action=tree&path=/\n   ```\n\n2. **Get configuration for a specific component:**\n   ```\n   /api/v3/config?action=get&id=collectors:go.d:prometheus\n   ```\n\n3. **Get configuration schema:**\n   ```\n   /api/v3/config?action=schema&id=collectors:go.d:prometheus\n   ```\n\n4. **Add new data collection job:**\n   ```\n   POST /api/v3/config?action=add&id=collectors:go.d:prometheus&name=my-app\n   Content-Type: application/json\n\n   {\n     "url": "http://my-app:9090/metrics",\n     "update_every": 10\n   }\n   ```\n\n5. **Update existing configuration:**\n   ```\n   POST /api/v3/config?action=update&id=collectors:go.d:prometheus:my-app\n   Content-Type: application/json\n\n   {\n     "update_every": 5\n   }\n   ```\n\n6. **Test configuration before applying:**\n   ```\n   POST /api/v3/config?action=test&id=collectors:go.d:prometheus&name=test-job\n   [configuration JSON]\n   ```\n\n**ID Format:**\nConfiguration IDs use colon-separated hierarchical paths:\n- `collectors:go.d:prometheus` - Plugin/collector level\n- `collectors:go.d:prometheus:job-name` - Specific job/instance\n- `health:notifications` - Health alert notifications\n\n**Request Body:**\nFor `update`, `add`, and `test` actions, provide configuration as JSON in request body.\nUse `schema` action to get the expected configuration structure.\n\n**Security:**\n- Configuration changes require appropriate permissions\n- Some actions may be restricted by ACL\n- Changes are logged for audit trail\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Configuration operation completed successfully.\n\nResponse format depends on the action:\n- `tree`: Configuration hierarchy tree\n- `get`: Current configuration JSON\n- `schema`: Configuration schema/template\n- `update`/`add`/`remove`: Success confirmation\n- `test`: Validation results\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({}, { description: 'Action-specific response data' }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request. Common causes:\n- Invalid action name\n- Missing required parameters (`id`, `name`)\n- Invalid `id` or `name` format\n- Malformed request body JSON\n',
        },
        '403': { description: 'Forbidden. Configuration change requires higher permissions.\n' },
        '404': {
          description: 'Configuration component not found. The specified `id` does not exist.\n',
        },
        '500': { description: 'Internal server error during configuration operation.' },
        '504': { description: 'Configuration operation timeout.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(
            Type.Union(
              [
                Type.Literal('tree'),
                Type.Literal('get'),
                Type.Literal('schema'),
                Type.Literal('update'),
                Type.Literal('add'),
                Type.Literal('remove'),
                Type.Literal('enable'),
                Type.Literal('disable'),
                Type.Literal('test'),
                Type.Literal('restart'),
                Type.Literal('userconfig'),
              ],
              { default: 'tree' },
            ),
          ),
          path: Type.Optional(Type.String({ default: '/' })),
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '120' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 10,
                  () => 'must be >= 10',
                ),
                (value) => Number(value) <= 3600,
                () => 'must be <= 3600',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/config',
    describeRoute({
      operationId: 'config3_post',
      tags: ['config'],
      summary: 'Manage Netdata configuration with request body data',
      description:
        'Same as GET /api/v3/config, but allows passing configuration data via request body\nfor actions like `update`, `add`, and `test`.\n\nUse this method when:\n- Updating existing configuration (`action=update`)\n- Adding new jobs/instances (`action=add`)\n- Testing configuration before applying (`action=test`)\n\nSee GET /api/v3/config for complete documentation on actions, parameters, and responses.\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Configuration operation completed successfully (see GET method for response details)',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': { description: 'Bad request (see GET method for details)' },
        '403': { description: 'Forbidden (see GET method for details)' },
        '404': { description: 'Configuration component not found (see GET method for details)' },
        '500': { description: 'Internal server error (see GET method for details)' },
        '504': { description: 'Configuration operation timeout (see GET method for details)' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(
            Type.Union(
              [
                Type.Literal('tree'),
                Type.Literal('get'),
                Type.Literal('schema'),
                Type.Literal('update'),
                Type.Literal('add'),
                Type.Literal('remove'),
                Type.Literal('enable'),
                Type.Literal('disable'),
                Type.Literal('test'),
                Type.Literal('restart'),
                Type.Literal('userconfig'),
              ],
              { default: 'tree' },
            ),
          ),
          path: Type.Optional(Type.String({ default: '/' })),
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '120' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 10,
                  () => 'must be >= 10',
                ),
                (value) => Number(value) <= 3600,
                () => 'must be <= 3600',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({}, { description: 'Configuration-specific data structure' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/settings',
    describeRoute({
      operationId: 'settings_get',
      tags: ['settings'],
      summary: 'Retrieve the agent-wide dashboard settings (GET)',
      description:
        '**V3 SPECIFIC ENDPOINT**\n\nRetrieves the agent\'s dashboard settings object.\n\n**Settings System:**\n- **One object per agent**: there is a single settings object, `default`. It is shared by every caller\n  admitted to this API, anonymous or authenticated; it is not scoped to a user.\n- **Persistent storage**: stored as `settings/default` in Netdata\'s var/lib directory; survives restarts\n- **Version-controlled**: each update increments `version` for conflict detection\n- **JSON format**: a JSON object with a mandatory integer `version` field\n\nThe dashboard keeps agent-wide preferences here, such as the preferred nodes of the agent\'s local space.\nDo not store per-user or sensitive data in it.\n\n**Version Control:**\n- A missing object reads as version 1\n- Auto-incremented on each PUT operation\n- Used for optimistic locking to prevent conflicts\n\n**Usage:**\n```\nGET /api/v3/settings?file=default\n```\n\n**Response Structure:**\n```json\n{\n  "version": 3,\n  "value": {\n    "preferred_node_ids": ["..."]\n  }\n}\n```\n\n**New Object:**\nIf the object doesn\'t exist (or its stored `version` is not an integer from 1 to 9223372036854775806), returns the initial version:\n```json\n{\n  "version": 1\n}\n```\n\n**Size Limit:**\nMaximum settings file size: 20 MiB\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Settings file retrieved successfully.\n\nReturns JSON object with at minimum a `version` field.\nMay contain any additional user-defined fields.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    version: Type.Integer({
                      minimum: 1,
                      maximum: 9223372036854776000,
                      description: 'Current version number (auto-incremented on updates)',
                    }),
                  }),
                ),
              ),
              examples: {
                new_object: { value: { version: 1 }, summary: 'No settings stored yet' },
                existing_object: {
                  value: {
                    version: 5,
                    value: { preferred_node_ids: ['11111111-2222-3333-4444-555555555555'] },
                  },
                  summary: 'Settings stored by the dashboard',
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad request. Common causes:\n- `file` is not `default`\n- The request is not for the agent node\n',
        },
        '500': { description: 'Internal server error during settings retrieval.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file: Type.Optional(
            Type.Union([Type.Literal('default'), Type.Literal('')], { default: 'default' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/settings',
    describeRoute({
      operationId: 'settings_put',
      tags: ['settings'],
      summary: 'Create or update the agent-wide dashboard settings (PUT)',
      description:
        "**V3 SPECIFIC ENDPOINT**\n\nCreates or updates the agent's single settings object (`default`), with optimistic locking to prevent\nconcurrent modification conflicts. The object is shared by every caller admitted to this API, anonymous\nor authenticated; it is not scoped to a user.\n\n**Update Process:**\n1. Client GET current settings (to get current version)\n2. Client modifies settings locally\n3. Client PUT updated settings WITH ORIGINAL VERSION\n4. Netdata validates version matches current file\n5. If match: Update succeeds, version auto-incremented\n6. If mismatch: Returns 409 Conflict\n\n**Conflict Resolution (409 Response):**\nWhen you receive 409 Conflict:\n1. Another client updated the file\n2. GET the file again to retrieve latest version\n3. Reapply your changes to the new version\n4. PUT again with the new version number\n\n**Optimistic Locking Flow:**\n```javascript\n// 1. Get current settings\nconst response = await fetch('/api/v3/settings?file=default');\nconst settings = await response.json(); // { version: 3, ... }\n\n// 2. Modify settings\nsettings.value = { ...settings.value, preferred_node_ids: nodeIds };\n\n// 3. PUT with ORIGINAL version (still 3)\nconst result = await fetch('/api/v3/settings?file=default', {\n  method: 'PUT',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify(settings) // version: 3\n});\n\nif (result.status === 409) {\n  // Conflict! File was updated by another client\n  // Must GET again and retry\n}\n// If successful, file now has version: 4\n```\n\n**Payload Requirements:**\n- MUST be valid JSON\n- MUST include an integer `version` field with the current version (1 when nothing is stored yet)\n- MAY include any additional fields\n- Maximum size: 20 MiB (20,971,520 bytes); larger payloads return 413 Payload Too Large\n\n**Version Management:**\n- Client provides current version in payload\n- Netdata verifies version matches file on disk\n- Netdata increments version before saving\n- Saved file has version + 1\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n",
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Settings updated successfully. Version has been incremented.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(Type.Integer({ examples: [200] })),
                    errorMessage: Type.Optional(Type.String({ examples: ['OK'] })),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request. Common causes:\n- `file` is not `default`\n- Missing `version` field in payload, `version` is not a valid integer, or it cannot be incremented\n- Invalid JSON payload\n- Empty payload\n',
        },
        '409': {
          description:
            'Conflict. Version mismatch detected.\n\n**Resolution Steps:**\n1. GET current settings to retrieve latest version\n2. Reapply your changes to the new version\n3. PUT again with updated version number\n\nThis prevents lost updates when multiple clients modify settings concurrently.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(Type.Integer({ examples: [409] })),
                    errorMessage: Type.Optional(
                      Type.String({
                        examples: [
                          'Payload version does not match the version of the stored object',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '413': {
          description:
            'Payload too large. The PUT payload exceeds the 20 MiB (20,971,520-byte) maximum.',
        },
        '500': { description: 'Internal server error during settings update.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file: Type.Optional(
            Type.Union([Type.Literal('default'), Type.Literal('')], { default: 'default' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          version: Type.Integer({
            minimum: 1,
            maximum: 9223372036854776000,
            description: 'Current version from GET request',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/stream_info',
    describeRoute({
      operationId: 'stream_info',
      tags: ['streaming'],
      summary: 'Get streaming information and statistics',
      description:
        "**V3 SPECIFIC ENDPOINT**\n\nReturns detailed information about Netdata's streaming connections, including sender/receiver\nstatistics, buffer usage, compression ratios, and connection health metrics.\n\n**Streaming Overview:**\nNetdata supports hierarchical streaming where:\n- **Child nodes** send metrics to **parent nodes** for centralization\n- **Parent nodes** aggregate and store metrics from multiple children\n- Streaming uses efficient binary protocol with compression\n- Connections can be TLS-encrypted and authenticated\n\n**Information Provided:**\n- **Connection status**: Active, established, disconnected\n- **Streaming statistics**: Bytes sent/received, compression ratios\n- **Buffer usage**: Current buffer fill levels, drops\n- **Performance metrics**: Streaming latency, throughput\n- **Replication status**: Data replication lag and progress\n- **Protocol version**: Streaming protocol version in use\n\n**Use Cases:**\n- **Monitor streaming health**: Ensure children are connected and streaming\n- **Troubleshoot connectivity**: Identify disconnections and buffer issues\n- **Performance analysis**: Check compression ratios and throughput\n- **Capacity planning**: Monitor buffer usage and network bandwidth\n- **Replication monitoring**: Track data replication status\n\n**Common Usage Patterns:**\n\n1. **Get streaming info for localhost:**\n   ```\n   /api/v3/stream_info\n   ```\n\n2. **Get streaming info for specific node:**\n   ```\n   /api/v3/stream_info?machine_guid=12345678-1234-1234-1234-123456789012\n   ```\n\n**Response Structure:**\nReturns streaming information including:\n- Parent/child relationship status\n- Connection uptime and reconnection count\n- Bytes sent/received with compression ratios\n- Buffer usage (current size, maximum size, drops)\n- Replication lag and status\n- Stream protocol version\n\n**Streaming Modes:**\n- **Sender mode**: Node is streaming data TO a parent\n- **Receiver mode**: Node is receiving data FROM children\n- **Both**: Node can be both sender and receiver\n\n**Health Indicators:**\n- `connected: true/false` - Connection status\n- `buffer_used_percentage` - Buffer fill level\n- `compression_ratio` - Data compression efficiency\n- `replication_lag_seconds` - Data replication delay\n\n**Security & Access Control:**\n- **Route ACL:** `HTTP_ACL_NOCHECK` skips only this endpoint's route-table ACL comparison\n- **Bearer Protection:** `HTTP_ACCESS_NONE` means the generic access gate does not require a bearer token\n- **Connection/IP Admission:** Direct HTTP remains subject to `allow connections from`, listener/port ACLs, and coarse API admission\n- **Callback:** No additional authorization check is applied after the route gates\n",
      responses: {
        '200': {
          description:
            'Successfully retrieved streaming information.\n\nReturns streaming connection details, statistics, and health metrics.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    machine_guid: Type.Optional(
                      Type.String({ format: 'uuid', description: 'Node machine GUID' }),
                    ),
                    hostname: Type.Optional(Type.String({ description: 'Node hostname' })),
                    streaming_mode: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('sender'),
                          Type.Literal('receiver'),
                          Type.Literal('both'),
                          Type.Literal('none'),
                        ],
                        { description: 'Streaming mode of this node' },
                      ),
                    ),
                    sender: Type.Optional(
                      Type.Object(
                        {
                          connected: Type.Optional(
                            Type.Boolean({
                              description: 'Whether sender is currently connected to parent',
                            }),
                          ),
                          parent_hostname: Type.Optional(
                            Type.String({ description: 'Hostname of parent node' }),
                          ),
                          uptime_seconds: Type.Optional(
                            Type.Integer({ description: 'Connection uptime in seconds' }),
                          ),
                          reconnects: Type.Optional(
                            Type.Integer({ description: 'Number of reconnection attempts' }),
                          ),
                          bytes_sent: Type.Optional(
                            Type.Integer({ description: 'Total bytes sent' }),
                          ),
                          bytes_compressed: Type.Optional(
                            Type.Integer({ description: 'Bytes after compression' }),
                          ),
                          compression_ratio: Type.Optional(
                            Type.Number({ description: 'Compression ratio (original/compressed)' }),
                          ),
                          buffer_used_bytes: Type.Optional(
                            Type.Integer({ description: 'Current send buffer usage' }),
                          ),
                          buffer_max_bytes: Type.Optional(
                            Type.Integer({ description: 'Maximum send buffer size' }),
                          ),
                          buffer_used_percentage: Type.Optional(
                            Type.Number({ description: 'Buffer fill percentage' }),
                          ),
                          drops: Type.Optional(
                            Type.Integer({
                              description: 'Number of dropped metrics due to buffer overflow',
                            }),
                          ),
                        },
                        { description: 'Sender (child→parent) streaming information' },
                      ),
                    ),
                    receiver: Type.Optional(
                      Type.Object(
                        {
                          children: Type.Optional(
                            Type.Array(
                              Type.Object({
                                machine_guid: Type.Optional(Type.String({ format: 'uuid' })),
                                hostname: Type.Optional(Type.String()),
                                connected: Type.Optional(Type.Boolean()),
                                uptime_seconds: Type.Optional(Type.Integer()),
                                bytes_received: Type.Optional(Type.Integer()),
                                replication_lag_seconds: Type.Optional(Type.Integer()),
                              }),
                              { description: 'Connected child nodes' },
                            ),
                          ),
                        },
                        { description: 'Receiver (parent←children) streaming information' },
                      ),
                    ),
                    protocol_version: Type.Optional(
                      Type.Integer({ description: 'Streaming protocol version' }),
                    ),
                  }),
                ),
              ),
              examples: {
                sender_info: {
                  value: {
                    machine_guid: '12345678-1234-1234-1234-123456789012',
                    hostname: 'child-node-1',
                    streaming_mode: 'sender',
                    sender: {
                      connected: true,
                      parent_hostname: 'parent-node',
                      uptime_seconds: 86400,
                      reconnects: 2,
                      bytes_sent: 524288000,
                      bytes_compressed: 104857600,
                      compression_ratio: 5,
                      buffer_used_bytes: 1048576,
                      buffer_max_bytes: 10485760,
                      buffer_used_percentage: 10,
                      drops: 0,
                    },
                    protocol_version: 3,
                  },
                  summary: 'Child node streaming to parent',
                },
                receiver_info: {
                  value: {
                    machine_guid: '87654321-4321-4321-4321-210987654321',
                    hostname: 'parent-node',
                    streaming_mode: 'receiver',
                    receiver: {
                      children: [
                        {
                          machine_guid: '12345678-1234-1234-1234-123456789012',
                          hostname: 'child-node-1',
                          connected: true,
                          uptime_seconds: 86400,
                          bytes_received: 524288000,
                          replication_lag_seconds: 2,
                        },
                        {
                          machine_guid: '23456789-2345-2345-2345-234567890123',
                          hostname: 'child-node-2',
                          connected: true,
                          uptime_seconds: 43200,
                          bytes_received: 262144000,
                          replication_lag_seconds: 1,
                        },
                      ],
                    },
                    protocol_version: 3,
                  },
                  summary: 'Parent node receiving from children',
                },
              },
            },
          },
        },
        '400': { description: 'Invalid machine_guid format.' },
        '404': { description: 'Node with specified machine_guid not found.' },
        '500': { description: 'Internal server error during streaming info retrieval.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ machine_guid: Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/rtc_offer',
    describeRoute({
      operationId: 'rtcOffer3',
      tags: ['webrtc'],
      summary: 'Establish WebRTC peer connection by exchanging SDP offer/answer',
      description:
        '**WebRTC Connection Establishment**\n\nThis endpoint implements the WebRTC signaling process for establishing peer-to-peer data connections with the Netdata agent. It follows the standard WebRTC negotiation flow using SDP (Session Description Protocol) offer/answer exchange.\n\n**How It Works:**\n1. Client creates a WebRTC peer connection and generates an SDP offer\n2. Client sends the SDP offer to this endpoint via POST request body\n3. Server processes the offer, configures ICE servers and connection parameters\n4. Server generates and returns an SDP answer with ICE candidates\n5. Client sets the answer to complete the WebRTC connection handshake\n6. Data channels can then be established for real-time communication\n\n**Use Cases:**\n- **Real-time dashboards:** Stream live metrics with minimal latency using WebRTC data channels\n- **Browser-based monitoring:** Enable direct peer-to-peer connections from web browsers to agents\n- **NAT traversal:** Establish connections through firewalls and NATs using ICE/STUN/TURN\n- **Low-latency updates:** Bypass HTTP polling for instant metric updates via WebRTC\n- **Bi-directional communication:** Enable interactive control and monitoring in real-time\n\n**Connection Configuration:**\n- Maximum message size: 5 MiB (local), negotiated with remote peer\n- ICE transport policy: All (both UDP and TCP)\n- Automatic ICE candidate gathering\n- Support for STUN/TURN servers\n- Automatic port range selection\n- MTU auto-detection\n\n**Important Notes:**\n- WebRTC must be enabled in agent configuration (enabled by default in debug builds)\n- The endpoint waits for ICE gathering to complete before returning the answer\n- The SDP offer must be valid and include media descriptions\n- Response includes both SDP answer and gathered ICE candidates\n- Connections are automatically cleaned up on timeout or disconnection\n\n**Example SDP Offer Structure:**\n```\nv=0\no=- 123456789 2 IN IP4 127.0.0.1\ns=-\nt=0 0\na=group:BUNDLE 0\na=msid-semantic: WMS\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\nc=IN IP4 0.0.0.0\na=ice-ufrag:XXXX\na=ice-pwd:YYYY\na=fingerprint:sha-256 ZZ:ZZ:...\na=setup:actpass\na=mid:0\na=sctp-port:5000\na=max-message-size:65536\n```\n\n**Performance Characteristics:**\n- Synchronous operation (blocks until ICE gathering completes)\n- Typical response time: 100-500ms (depending on ICE gathering)\n- Supports multiple concurrent connections\n- Automatic connection cleanup on idle timeout\n\n**Security & Access Control:**\n- ⚠️ **ACLK-Only API** - This endpoint is ONLY accessible via Netdata Cloud (ACLK connection)\n- **NOT accessible via:** Direct HTTP/HTTPS to agent, local dashboard, or external tools\n- **Authentication:** Requires Netdata Cloud authentication (`SIGNED_ID` + `SAME_SPACE`)\n- **User Requirements:** User must be authenticated and in the same cloud space as the agent\n- **Development Mode:** Can be enabled for testing with `ACL_DEV_OPEN_ACCESS` flag\n',
      security: [{ aclkAuth: [] }],
      responses: {
        '200': {
          description:
            "SDP answer successfully generated. The response contains the server's SDP answer\nincluding all gathered ICE candidates. The client should set this as the remote\ndescription to complete the WebRTC handshake.\n",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      sdp: Type.Optional(
                        Type.String({
                          description:
                            'SDP answer from the server containing session information, media descriptions,\nICE credentials, DTLS fingerprint, and all gathered ICE candidates.\n',
                        }),
                      ),
                      type: Type.Optional(
                        Type.Literal('answer', {
                          description: 'SDP message type (always "answer" for responses)',
                        }),
                      ),
                    },
                    {
                      examples: [
                        {
                          sdp: 'v=0\no=- 987654321 2 IN IP4 192.168.1.100\ns=-\nt=0 0\na=group:BUNDLE 0\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\nc=IN IP4 192.168.1.100\na=candidate:1 1 udp 2130706431 192.168.1.100 54321 typ host\na=candidate:2 1 udp 1694498815 203.0.113.1 54321 typ srflx raddr 192.168.1.100 rport 54321\na=ice-ufrag:wxyz9876\na=ice-pwd:stuv5432wxyz1098abcd7654\na=fingerprint:sha-256 12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12\na=setup:active\na=mid:0\na=sctp-port:5000\na=max-message-size:5242880\n',
                          type: 'answer',
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request due to one of the following reasons:\n- WebRTC is not enabled on this agent (check configuration)\n- No SDP offer provided in request body\n- Invalid SDP format or content\n- Missing required SDP fields (ice-ufrag, ice-pwd, fingerprint)\n',
        },
        '500': {
          description:
            'Internal server error during WebRTC connection establishment or ICE gathering.',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/claim',
    describeRoute({
      operationId: 'claim3',
      tags: ['claiming'],
      summary: 'Claim agent to Netdata Cloud',
      description:
        '**Agent Claiming to Netdata Cloud**\n\nThis endpoint initiates the process of claiming (connecting) a Netdata agent to Netdata Cloud. Claiming establishes a secure, authenticated connection between the agent and Netdata Cloud, enabling centralized monitoring, team collaboration, and cloud-based features.\n\n**Claiming Process Flow:**\n1. **Get Claim Info:** Call endpoint without parameters to get claiming status and verification command\n2. **Generate Verification Key:** Server generates random session ID and saves it to `/var/lib/netdata/netdata_random_session_id`\n3. **Verify Server Ownership:** Administrator runs provided OS-specific command to retrieve the verification key\n4. **Submit Claim Request:** Call endpoint with key, token, URL, and optionally rooms to complete claiming\n5. **Establish Connection:** Server connects to Netdata Cloud and registers the agent\n6. **Reload Connection:** Agent reloads cloud connection and waits for online status\n\n**Use Cases:**\n- **Initial Setup:** Claim a new agent to connect it to Netdata Cloud for the first time\n- **Team Onboarding:** Add agents to specific cloud rooms for team organization\n- **Infrastructure Management:** Connect agents across distributed infrastructure to centralized monitoring\n- **Security Verification:** Ensure only authorized users can claim agents through server access verification\n- **Status Checking:** Query current claiming status and cloud connection state\n\n**Claiming States:**\n- **AVAILABLE:** Agent can be claimed (not yet connected to cloud)\n- **OFFLINE:** Agent was claimed but is currently offline from cloud\n- **INDIRECT:** Agent is connected through a parent agent\n- **ONLINE:** Agent is claimed and online (cannot be re-claimed without unclaiming first)\n- **BANNED:** Agent is banned from cloud (cannot be claimed)\n\n**Security Features:**\n- Random session key verification prevents unauthorized claiming\n- Key is regenerated after a claim attempt that presented the correct key, and on a successful claim (a wrong key does not regenerate it)\n- Key stored in file system requires server access to retrieve\n- Parameter validation ensures only safe characters (alphanumeric, dots, commas, dashes, colons, slashes, underscores)\n- Different OS-specific commands for key retrieval (Linux/Docker/Windows)\n\n**Platform-Specific Key Retrieval:**\n- **Linux:** `sudo cat /var/lib/netdata/netdata_random_session_id`\n- **Docker:** `docker exec netdata cat /var/lib/netdata/netdata_random_session_id`\n- **Windows:** `more C:\\path\\to\\netdata_random_session_id`\n\n**Response Formats:**\n- **Info Response:** Returns cloud status, can_be_claimed flag, verification command, and agent info\n- **Success Response:** Includes success=true, message="ok", updated cloud status, and agent info\n- **Error Response:** Includes success=false, error message, cloud status, can_be_claimed flag, verification command, and agent info. When the agent can be claimed, a wrong key or invalid parameters return HTTP 400; a claim that Netdata Cloud rejects returns HTTP 200\n- The verification command (`key_filename`, `cmd`, `help`) is present only after the verification key file has been published successfully at least once\n\n**Important Notes:**\n- Agent must be in AVAILABLE, OFFLINE, or INDIRECT state to be claimed\n- Claiming token is obtained from Netdata Cloud UI (Space settings → Nodes tab → Add Nodes)\n- Base URL typically points to Netdata Cloud API (e.g., https://api.netdata.cloud)\n- Rooms parameter is optional - agent will be added to specified war rooms if provided\n- After successful claiming, agent automatically reloads connection and waits for online status\n- Claim attempts that present the correct key regenerate the verification key for security; a wrong key does not\n\n**Example Workflow:**\n```bash\n# 1. Get claiming info and verification command\ncurl http://localhost:19999/api/v3/claim\n\n# 2. Run the command shown in response to get the key\nsudo cat /var/lib/netdata/netdata_random_session_id\n# Output: 12345678-1234-1234-1234-123456789abc\n\n# 3. Submit claim request with key from step 2 and token from Netdata Cloud\ncurl "http://localhost:19999/api/v3/claim?key=12345678-1234-1234-1234-123456789abc&token=YOUR_CLAIM_TOKEN&url=https://api.netdata.cloud&rooms=room1,room2"\n```\n\n**Security & Access Control:**\n- **Route ACL:** `HTTP_ACL_NOCHECK` skips only this endpoint\'s route-table ACL comparison\n- **Bearer Protection:** `HTTP_ACCESS_NONE` means the generic access gate does not require a bearer token\n- **Connection/IP Admission:** Direct HTTP remains subject to `allow connections from`, listener/port ACLs, and coarse API admission\n- **Claim Mutation:** Reading status needs no callback-local credential; changing claim state requires the current rotating random session key and valid claim parameters\n',
      responses: {
        '200': {
          description:
            'Claiming request processed successfully. When `success` is present, it tells whether claiming succeeded; info responses do not carry it.\n- **Info response** (no key provided, or the agent cannot be claimed): Returns cloud status, verification command, and can_be_claimed flag\n- **Success response** (key provided, claim succeeded): Returns success=true with updated cloud status\n- **Action failed response** (valid key and parameters, claim failed): Returns success=false with failure reason\nWhen the agent can be claimed, a wrong key or invalid parameters return HTTP 400 instead (see below).\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ClaimResponseSchema)),
              examples: {
                info_response: {
                  value: {
                    cloud: {
                      id: 0,
                      status: 'available',
                      since: 1720000000,
                      age: 120,
                      url: 'https://app.netdata.cloud',
                      reason: 'Agent is not claimed yet',
                    },
                    can_be_claimed: true,
                    key_filename: '/var/lib/netdata/netdata_random_session_id',
                    cmd: 'sudo cat /var/lib/netdata/netdata_random_session_id',
                    help: 'We need to verify this server is yours. SSH to this server and run this command. It will give you a UUID. Copy and paste this UUID to this box:',
                    agent: {
                      mg: '12345678-1234-1234-1234-123456789abc',
                      nd: null,
                      nm: 'my-server',
                      now: 1720000120,
                    },
                  },
                  summary: 'Info response (no claim attempt)',
                },
                success_response: {
                  value: {
                    success: true,
                    message: 'ok',
                    cloud: {
                      id: 1,
                      status: 'online',
                      since: 1720000125,
                      age: 0,
                      url: 'https://app.netdata.cloud',
                      reason: '',
                      claim_id: '12345678-1234-1234-1234-123456789abc',
                    },
                    agent: {
                      mg: '12345678-1234-1234-1234-123456789abc',
                      nd: '87654321-4321-4321-4321-cba987654321',
                      nm: 'my-server',
                      now: 1720000125,
                    },
                  },
                  summary: 'Successful claim',
                },
                error_response: {
                  value: {
                    success: false,
                    message: 'Failed: token is expired, not found, or invalid',
                    cloud: {
                      id: 0,
                      status: 'available',
                      since: 1720000000,
                      age: 120,
                      url: 'https://app.netdata.cloud',
                      reason: 'Failed: token is expired, not found, or invalid',
                    },
                    can_be_claimed: true,
                    key_filename: '/var/lib/netdata/netdata_random_session_id',
                    cmd: 'sudo cat /var/lib/netdata/netdata_random_session_id',
                    help: 'We need to verify this server is yours. SSH to this server and run this command. It will give you a UUID. Copy and paste this UUID to this box:',
                    agent: {
                      mg: '12345678-1234-1234-1234-123456789abc',
                      nd: null,
                      nm: 'my-server',
                      now: 1720000120,
                    },
                  },
                  summary: 'Failed claim (rejected by Netdata Cloud)',
                },
              },
            },
          },
        },
        '400': {
          description:
            'The claim request was rejected before contacting Netdata Cloud (only when the agent can be claimed; otherwise\nany key is ignored and the 200 info response is returned). The body is JSON with the same\nfields as the 200 error response (`success`=false, `message`, `cloud`, `can_be_claimed`, `agent`, and\n`key_filename`, `cmd`, `help` once the verification key file has been published). Reasons:\n- `invalid key`: the key does not match the current verification key\n- `invalid parameters`: missing token/url, or invalid characters in token, url or rooms\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ClaimResponseSchema)),
              examples: {
                invalid_key: {
                  value: {
                    success: false,
                    message: 'invalid key',
                    cloud: {
                      id: 0,
                      status: 'available',
                      since: 1720000000,
                      age: 120,
                      url: 'https://app.netdata.cloud',
                      reason: 'Agent is not claimed yet',
                    },
                    can_be_claimed: true,
                    key_filename: '/var/lib/netdata/netdata_random_session_id',
                    cmd: 'sudo cat /var/lib/netdata/netdata_random_session_id',
                    help: 'We need to verify this server is yours. SSH to this server and run this command. It will give you a UUID. Copy and paste this UUID to this box:',
                    agent: {
                      mg: '12345678-1234-1234-1234-123456789abc',
                      nd: null,
                      nm: 'my-server',
                      now: 1720000120,
                    },
                  },
                  summary: 'Wrong verification key',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          key: Type.Optional(Type.String({ format: 'uuid' })),
          token: Type.Optional(Type.String()),
          url: Type.Optional(Type.String({ format: 'uri' })),
          rooms: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/bearer_protection',
    describeRoute({
      operationId: 'bearerProtection3',
      tags: ['authentication'],
      summary: 'Enable or disable bearer token authentication requirement',
      description:
        "**Bearer Token Authentication Control**\n\nThis endpoint controls whether the Netdata Agent requires bearer token authentication for API access. Bearer protection adds an additional security layer by downgrading unauthenticated requests to `HTTP_ACCESS_NONE` when enabled. To reach routes whose required access includes `HTTP_ACCESS_ANONYMOUS_DATA`, an unauthenticated direct HTTP request must present a valid bearer token in the `Authorization` header. API messages sent over an established WebRTC data channel are not parsed for an `Authorization` header (unlike the initial HTTP `rtc_offer` signaling request, which is), so an unauthenticated call made over the data channel cannot supply a bearer token and is rejected for such routes. Already-authenticated sessions (for example Netdata Cloud/ACLK) keep their permissions and are unaffected. Routes declared with `HTTP_ACCESS_NONE` do not acquire a generic bearer-token requirement; their own ACL, transport, and callback authorization still apply.\n\n**Use Cases:**\n- **Cloud Integration:** Enable bearer protection when agent is claimed to Netdata Cloud\n- **Security Hardening:** Add token-based authentication to prevent unauthorized API access\n- **Multi-Tenant Environments:** Enforce authentication in shared infrastructure\n- **Dynamic Security:** Toggle authentication requirements based on operational needs\n- **Remote Management:** Netdata Cloud can enable protection when claiming agents\n\n**How It Works:**\n1. When bearer protection is enabled, routes requiring `HTTP_ACCESS_ANONYMOUS_DATA` reject unauthenticated requests\n2. Tokens are obtained via `/api/v3/bearer_get_token` endpoint\n3. Tokens have expiration times and must be renewed periodically\n4. Invalid or missing tokens fail routes whose required access is not granted\n5. Routes requiring `HTTP_ACCESS_NONE`, including claim, do not acquire a generic bearer requirement; their other route and callback gates still apply\n\n**Security Verification:**\n- **claim_id:** Must match the agent's current claim ID (prevents requests to wrong agent)\n- **machine_guid:** Must match the agent's machine GUID (hardware fingerprint)\n- **node_id:** Must match the agent's node UUID (persistent identity)\n- All three identifiers must be present and match for the operation to succeed\n\n**Protection States:**\n- **Enabled (true):** An unauthenticated direct HTTP request needs a valid bearer token (in the `Authorization` header) to reach routes whose required access includes `HTTP_ACCESS_ANONYMOUS_DATA`; unauthenticated API messages sent over an established WebRTC data channel carry no `Authorization` header and so are rejected for such routes; already-authenticated sessions keep their permissions, and `HTTP_ACCESS_NONE` routes (such as claim) do not acquire a generic bearer-token requirement, though their own ACL, transport, and callback authorization still apply\n- **Disabled (false):** API requests do not require bearer tokens (default for unclaimed agents)\n\n**Important Notes:**\n- This endpoint itself requires authentication (typically called by Netdata Cloud during claiming)\n- Changing protection state affects all subsequent API requests immediately\n- Netdata Cloud automatically enables bearer protection when an agent is claimed\n- Local access may still work without bearer token depending on configuration\n- The endpoint validates that the request is for the correct agent using claim_id, machine_guid, and node_id\n- Mismatched identifiers return HTTP 400 Bad Request\n\n**Typical Workflow:**\n1. Agent is claimed to Netdata Cloud\n2. Cloud calls this endpoint to enable bearer protection\n3. Unauthenticated direct HTTP calls to routes whose required access includes `HTTP_ACCESS_ANONYMOUS_DATA` then require a bearer token, while unauthenticated API messages sent over an established WebRTC data channel (which carry no `Authorization` header) are rejected for such routes (already-authenticated sessions keep their permissions)\n4. Cloud obtains tokens via `/api/v3/bearer_get_token` as needed\n5. Tokens are included in Authorization headers for authenticated requests\n\n**Security & Access Control:**\n- ⚠️ **ACLK-Only API** - This endpoint is ONLY accessible via Netdata Cloud (ACLK connection)\n- **NOT accessible via:** Direct HTTP/HTTPS to agent, even with bearer token\n- **Authentication:** Requires Netdata Cloud authentication with elevated permissions\n- **Required Permissions:** `SIGNED_ID` + `SAME_SPACE` + `VIEW_AGENT_CONFIG` + `EDIT_AGENT_CONFIG`\n- **User Roles:** Typically Admin or Manager role required\n- **Development Mode:** Can be enabled for testing with `ACL_DEV_OPEN_ACCESS` flag\n",
      security: [{ aclkAuth: [] }],
      responses: {
        '200': {
          description:
            'Current bearer protection state, after applying the requested change if one was given.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    bearer_protection: Type.Optional(
                      Type.Boolean({
                        description:
                          'Current bearer protection state after the operation (true = enabled, false = disabled)',
                      }),
                    ),
                  }),
                ),
              ),
              example: { bearer_protection: true },
            },
          },
        },
        '400': {
          description:
            "Bad request due to one of the following:\n- claim_id doesn't match the agent's claim ID\n- machine_guid doesn't match the agent's machine GUID\n- node_id doesn't match or is missing\n- bearer_protection has a value other than on/off, true/false or yes/no (case-insensitive); the\n  protection state is not changed\n",
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          bearer_protection: Type.Optional(BearerProtectionValueSchema),
          claim_id: Type.String(),
          machine_guid: Type.String(),
          node_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/bearer_get_token',
    describeRoute({
      operationId: 'bearerGetToken3',
      tags: ['authentication'],
      summary: 'Obtain bearer authentication token',
      description:
        "**Bearer Token Generation**\n\nThis endpoint generates a bearer authentication token that can be used to authenticate API requests when bearer protection is enabled. Tokens are time-limited and include role-based access control information.\n\n**Use Cases:**\n- **Netdata Cloud Access:** Cloud obtains tokens to query agent metrics and execute functions\n- **API Integration:** Applications get tokens to access protected agent APIs\n- **User Authentication:** Generate tokens for users based on their roles and permissions\n- **Automated Monitoring:** Scripts obtain tokens for scheduled metric collection\n- **Temporary Access:** Create limited-lifetime tokens for specific operations\n\n**Token Characteristics:**\n- **Time-Limited:** Tokens expire after a set duration (configurable)\n- **Role-Based:** Tokens include user role information (admin, manager, viewer, etc.)\n- **Access-Scoped:** Tokens specify allowed access levels (data, functions, etc.)\n- **Cloud-Linked:** Can be associated with cloud account ID for tracking\n- **Client-Identified:** Can include client name for audit logging\n\n**Token Usage:**\n```\n# Obtain token\nTOKEN=$(curl \"http://localhost:19999/api/v3/bearer_get_token?claim_id=...&machine_guid=...&node_id=...\" | jq -r .token)\n\n# Use token in subsequent requests\ncurl -H \"Authorization: Bearer $TOKEN\" http://localhost:19999/api/v3/data?chart=system.cpu\n```\n\n**Security Verification:**\n- **claim_id:** Must match the agent's claim ID (ensures request is for correct agent)\n- **machine_guid:** Must match the agent's machine GUID (hardware verification)\n- **node_id:** Must match the agent's node UUID (persistent identity)\n- All three identifiers must be present and exact matches\n\n**Remote Agent Support:**\n- If requested for a child/remote agent (not localhost), request is forwarded via function call\n- Token is generated on the remote agent with appropriate permissions\n- Response includes remote agent's machine_guid\n\n**Token Expiration:**\n- Tokens have finite lifetime (typically hours)\n- Expired tokens return HTTP 401 Unauthorized\n- Applications should refresh tokens before expiration\n- Expiration time included in response for planning renewal\n\n**Important Notes:**\n- This endpoint typically requires existing authentication (cloud or admin access)\n- Generated token inherits user role and access permissions from requester\n- Tokens are cryptographically secure random UUIDs\n- Response includes current bearer protection state\n- Failed verification attempts do not generate tokens\n- Mismatched identifiers return HTTP 400 Bad Request\n\n**Typical Workflow:**\n1. Netdata Cloud or authorized client calls this endpoint with agent identifiers\n2. Agent verifies claim_id, machine_guid, and node_id all match\n3. Agent generates bearer token with specified role/access/account info\n4. Token and expiration time returned in JSON response\n5. Client includes token in Authorization header for subsequent API calls\n6. Token is validated on each API request until expiration\n7. Client requests new token before expiration to maintain access\n\n**Security & Access Control:**\n- ⚠️ **ACLK-Only API** - This endpoint is ONLY accessible via Netdata Cloud (ACLK connection)\n- **NOT accessible via:** Direct HTTP/HTTPS to agent, local dashboard, or external tools\n- **Authentication:** Requires Netdata Cloud authentication (`SIGNED_ID` + `SAME_SPACE`)\n- **User Requirements:** User must be authenticated and in the same cloud space as the agent\n- **Token Scope:** Generated tokens inherit the requester's role and access permissions\n- **Development Mode:** Can be enabled for testing with `ACL_DEV_OPEN_ACCESS` flag\n",
      security: [{ aclkAuth: [] }],
      responses: {
        '200': {
          description: 'Bearer token successfully generated.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(
                      Type.Integer({
                        description: 'HTTP status code (always 200 for success)',
                        examples: [200],
                      }),
                    ),
                    mg: Type.Optional(
                      Type.String({
                        description: 'Machine GUID of the agent that generated the token',
                      }),
                    ),
                    bearer_protection: Type.Optional(
                      Type.Boolean({
                        description:
                          'Current bearer protection state (true = enabled, false = disabled)',
                      }),
                    ),
                    token: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description:
                          'Bearer token UUID to use in Authorization header.\nFormat: `Authorization: Bearer <token>`\n',
                      }),
                    ),
                    expiration: Type.Optional(
                      Type.Integer({
                        description: 'Unix timestamp (seconds since epoch) when the token expires',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                status: 200,
                mg: '12345678-1234-1234-1234-123456789abc',
                bearer_protection: true,
                token: '34567890-3456-3456-3456-345678901234',
                expiration: 1704110400,
              },
            },
          },
        },
        '400': {
          description:
            "Bad request due to one of the following:\n- claim_id doesn't match any claimed agent\n- machine_guid doesn't match the agent's machine GUID\n- node_id is missing, invalid, or doesn't match\n- Request is for a different agent than the one being called\n",
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          claim_id: Type.String(),
          machine_guid: Type.String(),
          node_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/me',
    describeRoute({
      operationId: 'me3',
      tags: ['authentication'],
      summary: 'Get current authenticated user information',
      description:
        '**Current User Authentication Info**\n\nThis endpoint returns information about the currently authenticated user or session. It provides details about the authentication method, user role, access permissions, and associated cloud account if applicable.\n\n**Use Cases:**\n- **Authentication Verification:** Verify that authentication is working and check what method was used\n- **Permission Checking:** Determine what access levels the current session has\n- **Role Discovery:** Find out the user role (admin, manager, viewer, etc.) for authorization decisions\n- **Cloud Integration:** Get cloud account ID for linking with Netdata Cloud features\n- **Client Identification:** Retrieve client name for audit logging or display purposes\n- **Security Auditing:** Log authentication methods and access levels for security reviews\n\n**Authentication Methods:**\n- **cloud:** Authenticated via Netdata Cloud (most common for claimed agents)\n- **bearer:** Authenticated using bearer token (obtained via `/api/v3/bearer_get_token`)\n- **god:** God mode authentication (debug/development builds only)\n- **none:** No authentication (default for unclaimed agents without bearer protection)\n\n**User Roles:**\nRoles determine what operations a user can perform:\n- **admin:** Full administrative access (all operations allowed)\n- **manager:** Management access (most operations allowed, some restrictions)\n- **troubleshooter:** Diagnostic access (read metrics, execute diagnostic functions)\n- **observer:** Read-only access to metrics (no configuration changes)\n- **member:** Basic member access\n- **billing:** Billing-related access\n- **none:** No specific role assigned\n\n**Access Permissions:**\nAccess is a bitmask of allowed operations:\n- **registry:** Can access agent registry features\n- **dashboard:** Can view dashboards\n- **data:** Can query metrics data\n- **functions:** Can execute agent functions\n- **badges:** Can generate badges\n- **mgmt:** Can perform management operations\n- **stream:** Can receive streaming data\n- **SSL_FORCE:** SSL/TLS is required\n- **signed_id:** Has signed/verified identity\n- **sensitive_data:** Can access sensitive configuration data\n\n**Cloud Integration:**\n- **cloud_account_id:** UUID linking session to Netdata Cloud account\n- Present when authenticated via Netdata Cloud\n- Used for tracking and authorization in cloud features\n- Zero UUID (00000000-0000-0000-0000-000000000000) when not cloud-authenticated\n\n**Client Identification:**\n- **client_name:** Human-readable name identifying the client application\n- Examples: "Netdata Cloud", "API Script", "Custom Dashboard"\n- Useful for audit logs and debugging\n- May be empty for anonymous/local access\n\n**Important Notes:**\n- After request admission, this endpoint succeeds (returns HTTP 200) even without authentication\n- For unauthenticated requests, auth="none" and minimal permissions returned\n- The response reflects the current session\'s authentication state\n- Access permissions are cumulative (multiple permissions can be granted)\n- God mode is only available in debug builds with NETDATA_GOD_MODE defined\n- Bearer tokens inherit role and access from the user/cloud account that requested them\n\n**Security Considerations:**\n- Use this endpoint to verify authentication before performing sensitive operations\n- Check both user_role and access permissions for proper authorization\n- Cloud account ID can be used for cross-referencing with cloud audit logs\n- Authentication method indicates security level (cloud/bearer > none)\n\n**Example Responses:**\n\n**Netdata Cloud User:**\n```json\n{\n  "auth": "cloud",\n  "cloud_account_id": "12345678-1234-1234-1234-123456789abc",\n  "client_name": "Netdata Cloud",\n  "access": ["registry", "dashboard", "data", "functions", "badges", "mgmt", "stream", "signed_id"],\n  "user_role": "admin"\n}\n```\n\n**Bearer Token User:**\n```json\n{\n  "auth": "bearer",\n  "cloud_account_id": "12345678-1234-1234-1234-123456789abc",\n  "client_name": "API Client",\n  "access": ["data", "functions", "signed_id"],\n  "user_role": "observer"\n}\n```\n\n**Unauthenticated Local Access:**\n```json\n{\n  "auth": "none",\n  "cloud_account_id": "00000000-0000-0000-0000-000000000000",\n  "client_name": "",\n  "access": ["registry", "dashboard", "data", "badges"],\n  "user_role": "none"\n}\n```\n\n**Security & Access Control:**\n- **Route ACL:** `HTTP_ACL_NOCHECK` skips only this endpoint\'s route-table ACL comparison\n- **Bearer Protection:** `HTTP_ACCESS_NONE` means the generic access gate does not require a bearer token\n- **Connection/IP Admission:** Direct HTTP remains subject to `allow connections from`, listener/port ACLs, and coarse API admission\n- **Callback:** No additional authorization check is applied after the route gates\n',
      responses: {
        '200': {
          description: 'Current user information successfully retrieved.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    auth: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('cloud'),
                          Type.Literal('bearer'),
                          Type.Literal('god'),
                          Type.Literal('none'),
                        ],
                        {
                          description:
                            'Authentication method used for the current session.\n- cloud: Authenticated via Netdata Cloud\n- bearer: Authenticated using bearer token\n- god: God mode (debug builds only)\n- none: No authentication\n',
                        },
                      ),
                    ),
                    cloud_account_id: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description:
                          'Cloud account UUID associated with this session.\nZero UUID (00000000-0000-0000-0000-000000000000) when not cloud-authenticated.\n',
                      }),
                    ),
                    client_name: Type.Optional(
                      Type.String({
                        description:
                          'Human-readable name of the client application.\nMay be empty for anonymous/local access.\nExamples: "Netdata Cloud", "API Script", "Custom Dashboard"\n',
                      }),
                    ),
                    access: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('registry'),
                          Type.Literal('dashboard'),
                          Type.Literal('data'),
                          Type.Literal('functions'),
                          Type.Literal('badges'),
                          Type.Literal('mgmt'),
                          Type.Literal('stream'),
                          Type.Literal('SSL_FORCE'),
                          Type.Literal('signed_id'),
                          Type.Literal('sensitive_data'),
                        ]),
                        {
                          description:
                            'Array of access permissions granted to this session.\nPermissions are cumulative (multiple can be granted).\n',
                        },
                      ),
                    ),
                    user_role: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('admin'),
                          Type.Literal('manager'),
                          Type.Literal('troubleshooter'),
                          Type.Literal('observer'),
                          Type.Literal('member'),
                          Type.Literal('billing'),
                          Type.Literal('none'),
                        ],
                        {
                          description:
                            'User role determining what operations are allowed.\n- admin: Full administrative access\n- manager: Management access with some restrictions\n- troubleshooter: Diagnostic and troubleshooting access\n- observer: Read-only access to metrics\n- member: Basic member access\n- billing: Billing-related access\n- none: No specific role\n',
                        },
                      ),
                    ),
                  }),
                ),
              ),
              examples: {
                cloud_admin: {
                  value: {
                    auth: 'cloud',
                    cloud_account_id: '12345678-1234-1234-1234-123456789abc',
                    client_name: 'Netdata Cloud',
                    access: [
                      'registry',
                      'dashboard',
                      'data',
                      'functions',
                      'badges',
                      'mgmt',
                      'stream',
                      'signed_id',
                    ],
                    user_role: 'admin',
                  },
                  summary: 'Netdata Cloud admin user',
                },
                bearer_observer: {
                  value: {
                    auth: 'bearer',
                    cloud_account_id: '12345678-1234-1234-1234-123456789abc',
                    client_name: 'Monitoring Script',
                    access: ['data', 'functions', 'signed_id'],
                    user_role: 'observer',
                  },
                  summary: 'Bearer token with observer role',
                },
                unauthenticated: {
                  value: {
                    auth: 'none',
                    cloud_account_id: '00000000-0000-0000-0000-000000000000',
                    client_name: '',
                    access: ['registry', 'dashboard', 'data', 'badges'],
                    user_role: 'none',
                  },
                  summary: 'Unauthenticated local access',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/weights',
    describeRoute({
      deprecated: true,
      operationId: 'weights2',
      tags: ['weights'],
      summary:
        'Score or weight all or some of the metrics, across all nodes, according to various algorithms.',
      description:
        'This endpoint goes through all metrics and scores them according to an algorithm.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'JSON object with weights for each context, chart and dimension.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Weights2Schema)) } },
        },
        '400': { description: 'The given parameters are invalid.' },
        '403': { description: 'metrics correlations are not enabled on this Netdata Agent.' },
        '404': {
          description:
            'No charts could be found, or the method that correlated the metrics did not produce any result.\n',
        },
        '504': { description: 'Timeout - the query took too long and has been cancelled.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          method: Type.Optional(
            Type.Union([
              Type.Literal('ks2'),
              Type.Literal('volume'),
              Type.Literal('anomaly-rate'),
              Type.Literal('value'),
            ]),
          ),
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          scope_contexts: Type.Optional(Type.String({ default: '*' })),
          scope_instances: Type.Optional(Type.String({ default: '*' })),
          scope_labels: Type.Optional(Type.String({ default: '*' })),
          scope_dimensions: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          contexts: Type.Optional(Type.String({ default: '*' })),
          instances: Type.Optional(Type.String({ default: '*' })),
          labels: Type.Optional(Type.String({ default: '*' })),
          alerts: Type.Optional(Type.String({ default: '*' })),
          dimensions: Type.Optional(Type.String({ default: '*' })),
          baseline_after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          baseline_before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          points: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          time_group: Type.Optional(
            Type.Union(
              [
                Type.Literal('min'),
                Type.Literal('max'),
                Type.Literal('avg'),
                Type.Literal('average'),
                Type.Literal('median'),
                Type.Literal('stddev'),
                Type.Literal('sum'),
                Type.Literal('incremental-sum'),
                Type.Literal('ses'),
                Type.Literal('des'),
                Type.Literal('cv'),
                Type.Literal('percentage-of-samples'),
                Type.Literal('countif'),
                Type.Literal('percentage-of-time'),
                Type.Literal('number-of-flaps'),
                Type.Literal('number-of-times'),
                Type.Literal('percentile'),
                Type.Literal('percentile25'),
                Type.Literal('percentile50'),
                Type.Literal('percentile75'),
                Type.Literal('percentile80'),
                Type.Literal('percentile90'),
                Type.Literal('percentile95'),
                Type.Literal('percentile97'),
                Type.Literal('percentile98'),
                Type.Literal('percentile99'),
                Type.Literal('trimmed-mean'),
                Type.Literal('trimmed-mean1'),
                Type.Literal('trimmed-mean2'),
                Type.Literal('trimmed-mean3'),
                Type.Literal('trimmed-mean5'),
                Type.Literal('trimmed-mean10'),
                Type.Literal('trimmed-mean15'),
                Type.Literal('trimmed-mean20'),
                Type.Literal('trimmed-mean25'),
                Type.Literal('trimmed-median'),
                Type.Literal('trimmed-median1'),
                Type.Literal('trimmed-median2'),
                Type.Literal('trimmed-median3'),
                Type.Literal('trimmed-median5'),
                Type.Literal('trimmed-median10'),
                Type.Literal('trimmed-median15'),
                Type.Literal('trimmed-median20'),
                Type.Literal('trimmed-median25'),
                Type.Literal('ema'),
                Type.Literal('extremes'),
                Type.Literal('latest'),
              ],
              { default: 'average' },
            ),
          ),
          time_group_options: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/alerts',
    describeRoute({
      deprecated: true,
      operationId: 'alerts2',
      tags: ['alerts'],
      summary: 'OBSOLETE: Get current alert status across all nodes (use /api/v3/alerts instead)',
      description:
        '**⚠️ OBSOLETE API - Will be removed in future versions**\n\nThis endpoint is deprecated. Use `/api/v3/alerts` instead, which provides the same functionality.\n\n**Migration:** Replace `/api/v2/alerts` with `/api/v3/alerts` in all API calls.\n\nReturns the current status of health monitoring alerts across all nodes in the infrastructure.\nSupports filtering by status, alert name, and node selection.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': { description: 'Alert status successfully retrieved' },
        '400': { description: 'Invalid parameters' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          scope_contexts: Type.Optional(Type.String({ default: '*' })),
          contexts: Type.Optional(Type.String({ default: '*' })),
          status: Type.Optional(Type.String()),
          alert: Type.Optional(Type.String()),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/alert_transitions',
    describeRoute({
      deprecated: true,
      operationId: 'alertTransitions2',
      tags: ['alerts'],
      summary:
        'OBSOLETE: Get alert state transition history (use /api/v3/alert_transitions instead)',
      description:
        '**⚠️ OBSOLETE API - Will be removed in future versions**\n\nThis endpoint is deprecated. Use `/api/v3/alert_transitions` instead, which provides the same functionality.\n\n**Migration:** Replace `/api/v2/alert_transitions` with `/api/v3/alert_transitions` in all API calls.\n\nReturns historical alert state transitions showing how alerts changed over time.\nSupports faceted filtering by status, type, role, class, component, node, alert name, chart name, and context.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': { description: 'Alert transitions successfully retrieved' },
        '400': { description: 'Invalid parameters' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          scope_contexts: Type.Optional(Type.String({ default: '*' })),
          contexts: Type.Optional(Type.String({ default: '*' })),
          alert: Type.Optional(Type.String()),
          transition: Type.Optional(Type.String()),
          last: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          anchor_gi: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          f_status: Type.Optional(Type.String()),
          f_type: Type.Optional(Type.String()),
          f_role: Type.Optional(Type.String()),
          f_class: Type.Optional(Type.String()),
          f_component: Type.Optional(Type.String()),
          f_node: Type.Optional(Type.String()),
          f_alert: Type.Optional(Type.String()),
          f_instance: Type.Optional(Type.String()),
          f_context: Type.Optional(Type.String()),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/alert_config',
    describeRoute({
      deprecated: true,
      operationId: 'alertConfig2',
      tags: ['alerts'],
      summary: 'OBSOLETE: Get alert configuration by hash ID (use /api/v3/alert_config instead)',
      description:
        '**⚠️ OBSOLETE API - Will be removed in future versions**\n\nThis endpoint is deprecated. Use `/api/v3/alert_config` instead, which provides the same functionality.\n\n**Migration:** Replace `/api/v2/alert_config` with `/api/v3/alert_config` in all API calls.\n\nRetrieves the complete configuration for a specific alert using its configuration hash (UUID).\nReturns alert definition including conditions, thresholds, and notification settings.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': { description: 'Alert configuration successfully retrieved' },
        '400': { description: 'Missing or invalid config parameter' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ config: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/info',
    describeRoute({
      deprecated: true,
      operationId: 'info2',
      tags: ['agent'],
      summary: 'OBSOLETE: Get agent information (use /api/v3/info instead)',
      description:
        "**⚠️ OBSOLETE API - Will be removed in future versions**\n\nThis endpoint is deprecated. Use `/api/v3/info` instead, which provides the same functionality.\n\n**Migration:** Replace `/api/v2/info` with `/api/v3/info` in all API calls.\n\nReturns comprehensive agent information including version, capabilities, OS details, hardware specs,\nand configuration. Essential for discovering agent capabilities before querying metrics.\n\n**Security & Access Control:**\n- **Route ACL:** `HTTP_ACL_NOCHECK` skips only this endpoint's route-table ACL comparison\n- **Bearer Protection:** This route requires `HTTP_ACCESS_ANONYMOUS_DATA`; when bearer protection is enabled, an unauthenticated request is rejected\n- **Connection/IP Admission:** Direct HTTP remains subject to `allow connections from`, listener/port ACLs, and coarse API admission\n- **Callback:** No additional authorization check is applied after the route gates\n",
      responses: {
        '200': { description: 'Agent information successfully retrieved' },
        '400': { description: 'Invalid parameters' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/node_instances',
    describeRoute({
      deprecated: true,
      operationId: 'nodeInstances2',
      tags: ['nodes'],
      summary: 'OBSOLETE: Get node instances hierarchy (use /api/v3/node_instances instead)',
      description:
        '**⚠️ OBSOLETE API - Will be removed in future versions**\n\nThis endpoint is deprecated. Use `/api/v3/node_instances` instead, which provides the same functionality.\n\n**Migration:** Replace `/api/v2/node_instances` with `/api/v3/node_instances` in all API calls.\n\nReturns hierarchical organization of chart instances across nodes, showing relationships between\nparent and child agents and their monitored components.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': { description: 'Node instances successfully retrieved' },
        '400': { description: 'Invalid parameters' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/versions',
    describeRoute({
      deprecated: true,
      operationId: 'versions2',
      tags: ['agent'],
      summary: 'OBSOLETE: Get agent version information (use /api/v3/versions instead)',
      description:
        '**⚠️ OBSOLETE API - Will be removed in future versions**\n\nThis endpoint is deprecated. Use `/api/v3/versions` instead, which provides the same functionality.\n\n**Migration:** Replace `/api/v2/versions` with `/api/v3/versions` in all API calls.\n\nReturns agent version information across all nodes, useful for upgrade planning and compatibility checking.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': { description: 'Version information successfully retrieved' },
        '400': { description: 'Invalid parameters' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/progress',
    describeRoute({
      deprecated: true,
      operationId: 'progress2',
      tags: ['functions'],
      summary: 'OBSOLETE: Track async operation progress (use /api/v3/progress instead)',
      description:
        "**⚠️ OBSOLETE API - Will be removed in future versions**\n\nThis endpoint is deprecated. Use `/api/v3/progress` instead, which provides the same functionality.\n\n**Migration:** Replace `/api/v2/progress` with `/api/v3/progress` in all API calls.\n\nTracks progress of long-running asynchronous operations using transaction UUID.\nUsed for polling function execution status and completion percentage.\n\n**Security & Access Control:**\n- **Route ACL:** `HTTP_ACL_NOCHECK` skips only this endpoint's route-table ACL comparison\n- **Bearer Protection:** This route requires `HTTP_ACCESS_ANONYMOUS_DATA`; when bearer protection is enabled, an unauthenticated request is rejected\n- **Connection/IP Admission:** Direct HTTP remains subject to `allow connections from`, listener/port ACLs, and coarse API admission\n- **Callback:** No additional authorization check is applied after the route gates\n",
      responses: {
        '200': { description: 'Progress information successfully retrieved' },
        '400': { description: 'Missing or invalid transaction parameter' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ transaction: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/functions',
    describeRoute({
      deprecated: true,
      operationId: 'functions2',
      tags: ['functions'],
      summary: 'OBSOLETE: List available functions (use /api/v3/functions instead)',
      description:
        '**⚠️ OBSOLETE API - Will be removed in future versions**\n\nThis endpoint is deprecated. Use `/api/v3/functions` instead, which provides the same functionality.\n\n**Migration:** Replace `/api/v2/functions` with `/api/v3/functions` in all API calls.\n\nLists all functions available on agents, including their descriptions, parameters, and capabilities.\nFunctions provide live operational data and diagnostic capabilities.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': { description: 'Functions list successfully retrieved' },
        '400': { description: 'Invalid parameters' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/rtc_offer',
    describeRoute({
      deprecated: true,
      operationId: 'rtcOffer2',
      tags: ['webrtc'],
      summary: 'OBSOLETE: Establish WebRTC connection (use /api/v3/rtc_offer instead)',
      description:
        '**⚠️ OBSOLETE API - Will be removed in future versions**\n\nThis endpoint is deprecated. Use `/api/v3/rtc_offer` instead, which provides the same functionality.\n\n**Migration:** Replace `/api/v2/rtc_offer` with `/api/v3/rtc_offer` in all API calls.\n\nEstablishes WebRTC peer-to-peer connection by exchanging SDP offer/answer for real-time data channels.\n\n**Security & Access Control:**\n- ⚠️ **ACLK-Only API** - Accessible only via Netdata Cloud (ACLK connection)\n- Same access requirements as v3 version\n',
      security: [{ aclkAuth: [] }],
      responses: {
        '200': { description: 'SDP answer successfully generated' },
        '400': { description: 'Invalid or missing SDP offer' },
        '500': { description: 'Internal error during WebRTC connection establishment' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/claim',
    describeRoute({
      deprecated: true,
      operationId: 'claim2',
      tags: ['claiming'],
      summary: 'OBSOLETE: Claim agent to Netdata Cloud (use /api/v3/claim instead)',
      description:
        "**⚠️ OBSOLETE API - Will be removed in future versions**\n\nThis endpoint is deprecated. Use `/api/v3/claim` instead, which provides improved error handling.\n\n**Migration:** Replace `/api/v2/claim` with `/api/v3/claim` in all API calls.\nParameters are identical, but v3 returns errors as JSON instead of plain text for better integration.\n\nClaims (connects) agent to Netdata Cloud using server ownership verification.\nEnables centralized monitoring and team collaboration features.\n\n**Security & Access Control:**\n- **Route ACL:** `HTTP_ACL_NOCHECK` skips only this endpoint's route-table ACL comparison\n- **Bearer Protection:** `HTTP_ACCESS_NONE` means the generic access gate does not require a bearer token\n- **Connection/IP Admission:** Direct HTTP remains subject to `allow connections from`, listener/port ACLs, and coarse API admission\n- **Claim Mutation:** Reading status needs no callback-local credential; changing claim state requires the current rotating random session key and valid claim parameters\n",
      responses: {
        '200': { description: 'Claim operation processed (check response for success/failure)' },
        '400': { description: 'Invalid parameters (v2 returns plain text errors)' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          key: Type.Optional(Type.String({ format: 'uuid' })),
          token: Type.Optional(Type.String()),
          url: Type.Optional(Type.String({ format: 'uri' })),
          rooms: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/bearer_protection',
    describeRoute({
      deprecated: true,
      operationId: 'bearerProtection2',
      tags: ['authentication'],
      summary:
        'OBSOLETE: Enable/disable bearer authentication (use /api/v3/bearer_protection instead)',
      description:
        '**⚠️ OBSOLETE API - Will be removed in future versions**\n\nThis endpoint is deprecated. Use `/api/v3/bearer_protection` instead, which provides the same functionality.\n\n**Migration:** Replace `/api/v2/bearer_protection` with `/api/v3/bearer_protection` in all API calls.\n\nControls whether agent requires bearer token authentication for API access.\nUsed by Netdata Cloud to secure agents after claiming.\n\n**Security & Access Control:**\n- ⚠️ **ACLK-Only API** - Accessible only via Netdata Cloud (ACLK connection)\n- Requires elevated permissions (Admin/Manager role)\n- Same access requirements as v3 version\n',
      security: [{ aclkAuth: [] }],
      responses: {
        '200': {
          description:
            'Current bearer protection state, after applying the requested change if one was given',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    bearer_protection: Type.Optional(
                      Type.Boolean({
                        description:
                          'Current bearer protection state after the operation (true = enabled, false = disabled)',
                      }),
                    ),
                  }),
                ),
              ),
              example: { bearer_protection: true },
            },
          },
        },
        '400': {
          description:
            'Identity verification failed, or bearer_protection has a value other than on/off, true/false or yes/no (case-insensitive); the protection state is not changed',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          bearer_protection: Type.Optional(BearerProtectionValueSchema),
          claim_id: Type.String(),
          machine_guid: Type.String(),
          node_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/bearer_get_token',
    describeRoute({
      deprecated: true,
      operationId: 'bearerGetToken2',
      tags: ['authentication'],
      summary: 'OBSOLETE: Get bearer authentication token (use /api/v3/bearer_get_token instead)',
      description:
        '**⚠️ OBSOLETE API - Will be removed in future versions**\n\nThis endpoint is deprecated. Use `/api/v3/bearer_get_token` instead, which provides the same functionality.\n\n**Migration:** Replace `/api/v2/bearer_get_token` with `/api/v3/bearer_get_token` in all API calls.\n\nGenerates time-limited bearer token for authenticating API requests when bearer protection is enabled.\n\n**Security & Access Control:**\n- ⚠️ **ACLK-Only API** - Accessible only via Netdata Cloud (ACLK connection)\n- Same access requirements as v3 version\n',
      security: [{ aclkAuth: [] }],
      responses: {
        '200': { description: 'Bearer token successfully generated' },
        '400': { description: 'Invalid parameters or verification failed' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          claim_id: Type.String(),
          machine_guid: Type.String(),
          node_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/weights',
    describeRoute({
      operationId: 'weights3',
      tags: ['weights'],
      summary:
        'Score or weight all or some of the metrics, across all nodes, according to various algorithms.',
      description:
        'This endpoint goes through all metrics and scores them according to an algorithm.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'JSON object with weights for each context, chart and dimension.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Weights2Schema)) } },
        },
        '400': { description: 'The given parameters are invalid.' },
        '403': { description: 'metrics correlations are not enabled on this Netdata Agent.' },
        '404': {
          description:
            'No charts could be found, or the method that correlated the metrics did not produce any result.\n',
        },
        '504': { description: 'Timeout - the query took too long and has been cancelled.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          method: Type.Optional(
            Type.Union([
              Type.Literal('ks2'),
              Type.Literal('volume'),
              Type.Literal('anomaly-rate'),
              Type.Literal('value'),
            ]),
          ),
          scope_nodes: Type.Optional(Type.String({ default: '*' })),
          scope_contexts: Type.Optional(Type.String({ default: '*' })),
          scope_instances: Type.Optional(Type.String({ default: '*' })),
          scope_labels: Type.Optional(Type.String({ default: '*' })),
          scope_dimensions: Type.Optional(Type.String({ default: '*' })),
          nodes: Type.Optional(Type.String({ default: '*' })),
          contexts: Type.Optional(Type.String({ default: '*' })),
          instances: Type.Optional(Type.String({ default: '*' })),
          labels: Type.Optional(Type.String({ default: '*' })),
          alerts: Type.Optional(Type.String({ default: '*' })),
          dimensions: Type.Optional(Type.String({ default: '*' })),
          baseline_after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          baseline_before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          points: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          time_group: Type.Optional(
            Type.Union(
              [
                Type.Literal('min'),
                Type.Literal('max'),
                Type.Literal('avg'),
                Type.Literal('average'),
                Type.Literal('median'),
                Type.Literal('stddev'),
                Type.Literal('sum'),
                Type.Literal('incremental-sum'),
                Type.Literal('ses'),
                Type.Literal('des'),
                Type.Literal('cv'),
                Type.Literal('percentage-of-samples'),
                Type.Literal('countif'),
                Type.Literal('percentage-of-time'),
                Type.Literal('number-of-flaps'),
                Type.Literal('number-of-times'),
                Type.Literal('percentile'),
                Type.Literal('percentile25'),
                Type.Literal('percentile50'),
                Type.Literal('percentile75'),
                Type.Literal('percentile80'),
                Type.Literal('percentile90'),
                Type.Literal('percentile95'),
                Type.Literal('percentile97'),
                Type.Literal('percentile98'),
                Type.Literal('percentile99'),
                Type.Literal('trimmed-mean'),
                Type.Literal('trimmed-mean1'),
                Type.Literal('trimmed-mean2'),
                Type.Literal('trimmed-mean3'),
                Type.Literal('trimmed-mean5'),
                Type.Literal('trimmed-mean10'),
                Type.Literal('trimmed-mean15'),
                Type.Literal('trimmed-mean20'),
                Type.Literal('trimmed-mean25'),
                Type.Literal('trimmed-median'),
                Type.Literal('trimmed-median1'),
                Type.Literal('trimmed-median2'),
                Type.Literal('trimmed-median3'),
                Type.Literal('trimmed-median5'),
                Type.Literal('trimmed-median10'),
                Type.Literal('trimmed-median15'),
                Type.Literal('trimmed-median20'),
                Type.Literal('trimmed-median25'),
                Type.Literal('ema'),
                Type.Literal('extremes'),
                Type.Literal('latest'),
              ],
              { default: 'average' },
            ),
          ),
          time_group_options: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/weights',
    describeRoute({
      deprecated: true,
      operationId: 'weights1',
      tags: ['weights'],
      summary:
        'Score or weight all or some of the metrics of a single node, according to various algorithms.',
      description:
        'This endpoint goes through all metrics and scores them according to an algorithm.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'JSON object with weights for each context, chart and dimension.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WeightsSchema)) } },
        },
        '400': { description: 'The given parameters are invalid.' },
        '403': { description: 'metrics correlations are not enabled on this Netdata Agent.' },
        '404': {
          description:
            'No charts could be found, or the method that correlated the metrics did not produce any result.',
        },
        '504': { description: 'Timeout - the query took too long and has been cancelled.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          method: Type.Optional(
            Type.Union([
              Type.Literal('ks2'),
              Type.Literal('volume'),
              Type.Literal('anomaly-rate'),
              Type.Literal('value'),
            ]),
          ),
          context: Type.Optional(Type.String()),
          baseline_after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          baseline_before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          points: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          group: Type.Optional(
            Type.Union(
              [
                Type.Literal('min'),
                Type.Literal('max'),
                Type.Literal('avg'),
                Type.Literal('average'),
                Type.Literal('median'),
                Type.Literal('stddev'),
                Type.Literal('sum'),
                Type.Literal('incremental-sum'),
                Type.Literal('ses'),
                Type.Literal('des'),
                Type.Literal('cv'),
                Type.Literal('percentage-of-samples'),
                Type.Literal('countif'),
                Type.Literal('percentage-of-time'),
                Type.Literal('number-of-flaps'),
                Type.Literal('number-of-times'),
                Type.Literal('percentile'),
                Type.Literal('percentile25'),
                Type.Literal('percentile50'),
                Type.Literal('percentile75'),
                Type.Literal('percentile80'),
                Type.Literal('percentile90'),
                Type.Literal('percentile95'),
                Type.Literal('percentile97'),
                Type.Literal('percentile98'),
                Type.Literal('percentile99'),
                Type.Literal('trimmed-mean'),
                Type.Literal('trimmed-mean1'),
                Type.Literal('trimmed-mean2'),
                Type.Literal('trimmed-mean3'),
                Type.Literal('trimmed-mean5'),
                Type.Literal('trimmed-mean10'),
                Type.Literal('trimmed-mean15'),
                Type.Literal('trimmed-mean20'),
                Type.Literal('trimmed-mean25'),
                Type.Literal('trimmed-median'),
                Type.Literal('trimmed-median1'),
                Type.Literal('trimmed-median2'),
                Type.Literal('trimmed-median3'),
                Type.Literal('trimmed-median5'),
                Type.Literal('trimmed-median10'),
                Type.Literal('trimmed-median15'),
                Type.Literal('trimmed-median20'),
                Type.Literal('trimmed-median25'),
                Type.Literal('ema'),
                Type.Literal('extremes'),
                Type.Literal('latest'),
              ],
              { default: 'average' },
            ),
          ),
          group_options: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/metric_correlations',
    describeRoute({
      deprecated: true,
      operationId: 'metricCorrelations1',
      tags: ['weights'],
      summary: 'Analyze all the metrics to find their correlations - EOL',
      description:
        'THIS ENDPOINT IS OBSOLETE. Use the /weights endpoint. Given two time-windows (baseline, highlight), it goes through all the available metrics, querying both windows and tries to find how these two windows relate to each other. It supports multiple algorithms to do so. The result is a list of all metrics evaluated, weighted for 0.0 (the two windows are more different) to 1.0 (the two windows are similar). The algorithm adjusts automatically the baseline window to be a power of two multiple of the highlighted (1, 2, 4, 8, etc).\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'JSON object with weights for each chart and dimension.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MetricCorrelationsSchema)) },
          },
        },
        '400': { description: 'The given parameters are invalid.' },
        '403': { description: 'metrics correlations are not enabled on this Netdata Agent.' },
        '404': {
          description:
            'No charts could be found, or the method that correlated the metrics did not produce any result.',
        },
        '504': { description: 'Timeout - the query took too long and has been cancelled.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          method: Type.Optional(
            Type.Union([
              Type.Literal('ks2'),
              Type.Literal('volume'),
              Type.Literal('anomaly-rate'),
              Type.Literal('value'),
            ]),
          ),
          baseline_after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          baseline_before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          points: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          options: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('jsonwrap'),
                Type.Literal('raw'),
                Type.Literal('minify'),
                Type.Literal('debug'),
                Type.Literal('nonzero'),
                Type.Literal('null2zero'),
                Type.Literal('abs'),
                Type.Literal('absolute'),
                Type.Literal('display-absolute'),
                Type.Literal('flip'),
                Type.Literal('reversed'),
                Type.Literal('min2max'),
                Type.Literal('percentage'),
                Type.Literal('seconds'),
                Type.Literal('ms'),
                Type.Literal('milliseconds'),
                Type.Literal('unaligned'),
                Type.Literal('match-ids'),
                Type.Literal('match-names'),
                Type.Literal('anomaly-bit'),
                Type.Literal('jw-anomaly-rates'),
                Type.Literal('details'),
                Type.Literal('group-by-labels'),
                Type.Literal('natural-points'),
                Type.Literal('virtual-points'),
                Type.Literal('selected-tier'),
                Type.Literal('all-dimensions'),
                Type.Literal('label-quotes'),
                Type.Literal('objectrows'),
                Type.Literal('google_json'),
                Type.Literal('minimal-stats'),
                Type.Literal('minimal'),
                Type.Literal('long-json-keys'),
                Type.Literal('long-keys'),
                Type.Literal('mcp-info'),
                Type.Literal('rfc3339'),
                Type.Literal('cardinality-limit-all'),
              ]),
              { default: ['seconds', 'jsonwrap'] },
            ),
          ),
          group: Type.Optional(
            Type.Union(
              [
                Type.Literal('min'),
                Type.Literal('max'),
                Type.Literal('avg'),
                Type.Literal('average'),
                Type.Literal('median'),
                Type.Literal('stddev'),
                Type.Literal('sum'),
                Type.Literal('incremental-sum'),
                Type.Literal('ses'),
                Type.Literal('des'),
                Type.Literal('cv'),
                Type.Literal('percentage-of-samples'),
                Type.Literal('countif'),
                Type.Literal('percentage-of-time'),
                Type.Literal('number-of-flaps'),
                Type.Literal('number-of-times'),
                Type.Literal('percentile'),
                Type.Literal('percentile25'),
                Type.Literal('percentile50'),
                Type.Literal('percentile75'),
                Type.Literal('percentile80'),
                Type.Literal('percentile90'),
                Type.Literal('percentile95'),
                Type.Literal('percentile97'),
                Type.Literal('percentile98'),
                Type.Literal('percentile99'),
                Type.Literal('trimmed-mean'),
                Type.Literal('trimmed-mean1'),
                Type.Literal('trimmed-mean2'),
                Type.Literal('trimmed-mean3'),
                Type.Literal('trimmed-mean5'),
                Type.Literal('trimmed-mean10'),
                Type.Literal('trimmed-mean15'),
                Type.Literal('trimmed-mean20'),
                Type.Literal('trimmed-mean25'),
                Type.Literal('trimmed-median'),
                Type.Literal('trimmed-median1'),
                Type.Literal('trimmed-median2'),
                Type.Literal('trimmed-median3'),
                Type.Literal('trimmed-median5'),
                Type.Literal('trimmed-median10'),
                Type.Literal('trimmed-median15'),
                Type.Literal('trimmed-median20'),
                Type.Literal('trimmed-median25'),
                Type.Literal('ema'),
                Type.Literal('extremes'),
                Type.Literal('latest'),
              ],
              { default: 'average' },
            ),
          ),
          group_options: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cardinality_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/function',
    describeRoute({
      deprecated: true,
      operationId: 'function1',
      tags: ['functions'],
      description:
        '|\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'The collector function has been executed successfully. Each collector may return a different type of content.',
        },
        '400': { description: 'The request was rejected by the collector.' },
        '404': { description: 'The requested function is not found.' },
        '500': {
          description: 'Other internal error, getting this error means there is a bug in Netdata.',
        },
        '503': { description: 'The collector to execute the function is not currently available.' },
        '504': { description: 'Timeout while waiting for the collector to execute the function.' },
        '591': { description: 'The collector sent a response, but it was invalid or corrupted.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          function: Type.String(),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/functions',
    describeRoute({
      deprecated: true,
      operationId: 'functions1',
      tags: ['functions'],
      summary: 'Get a list of all registered collector functions.',
      description:
        'Collector functions are programs that can be executed on demand.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': { description: 'A JSON object containing one object per supported function.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarms',
    describeRoute({
      deprecated: true,
      operationId: 'alerts1',
      tags: ['alerts'],
      summary: 'Get a list of active or raised alarms on the server',
      description:
        'The alarms endpoint returns the list of all raised or enabled alarms on the netdata server. Called without any parameters, the raised alarms in state WARNING or CRITICAL are returned. By passing "?all", all the enabled alarms are returned.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'An object containing general info and a linked list of alarms.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AlarmsSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          all: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarms_values',
    describeRoute({
      deprecated: true,
      operationId: 'alertValues1',
      tags: ['alerts'],
      summary: 'Get a list of active or raised alarms on the server',
      description:
        "The alarms_values endpoint returns the list of all raised or enabled alarms on the netdata server. Called without any parameters, the raised alarms in state WARNING or CRITICAL are returned. By passing '?all', all the enabled alarms are returned. This option output differs from `/alarms` in the number of variables delivered. This endpoint gives to user `id`, `value`, `last_updated` time, and alarm `status`.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n",
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'An object containing general info and a linked list of alarms.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AlarmsValuesSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          all: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarm_log',
    describeRoute({
      deprecated: true,
      operationId: 'alertsLog1',
      tags: ['alerts'],
      summary: 'Retrieves the entries of the alarm log',
      description:
        'Returns an array of alarm_log entries, with historical information on raised and cleared alarms.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'An array of alarm log entries.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AlarmLogEntrySchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarm_count',
    describeRoute({
      deprecated: true,
      operationId: 'alertsCount1',
      tags: ['alerts'],
      summary: 'Get an overall status of the chart',
      description:
        'Checks multiple charts with the same context and counts number of alarms with given status.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'An object containing a count of alarms with given status for given contexts.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.Number()))) },
          },
        },
        '500': {
          description: 'Internal server error. This usually means the server is out of memory.',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          context: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('REMOVED'),
                Type.Literal('UNDEFINED'),
                Type.Literal('UNINITIALIZED'),
                Type.Literal('CLEAR'),
                Type.Literal('RAISED'),
                Type.Literal('WARNING'),
                Type.Literal('CRITICAL'),
              ],
              { default: 'RAISED' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarm_variables',
    describeRoute({
      deprecated: true,
      operationId: 'getNodeAlertVariables1',
      tags: ['alerts'],
      summary: 'List variables available to configure alarms for a chart',
      description:
        'Returns the basic information of a chart and all the variables that can be used in alarm and template health configurations for the particular chart or family.\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'A javascript object with information about the chart and the available variables.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AlarmVariablesSchema)) },
          },
        },
        '400': {
          description: 'Bad request - the body will include a message stating what is wrong.',
        },
        '404': { description: 'No chart with the given id is found.' },
        '500': {
          description: 'Internal server error. This usually means the server is out of memory.',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ chart: Type.Optional(Type.String({ default: 'system.cpu' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/manage/health',
    describeRoute({
      deprecated: true,
      operationId: 'health1',
      tags: ['management'],
      summary:
        'Accesses the health management API to control health checks and notifications at runtime.\n',
      description:
        'Available from Netdata v1.12 and above, protected via bearer authorization. Especially useful for maintenance periods, the API allows you to disable health checks completely, silence alarm notifications, or Disable/Silence specific alarms that match selectors on alarm/template name, chart, context, host and family. For the simple disable/silence all scenarios, only the cmd parameter is required. The other parameters are used to define alarm selectors. For more information and examples, refer to the netdata documentation.\n\n**Security & Access Control:**\n- 🔧 **Management API** - Subject to management ACL restrictions\n- **IP Restrictions:** Controlled by `allow management from` in netdata.conf (default: localhost only)\n- **Internal Permissions:** Each management action has its own permission requirements\n- **No Bearer Protection:** Not subject to bearer token authentication\n',
      responses: {
        '200': { description: 'A plain text response based on the result of the command.' },
        '403': { description: 'Bearer authentication error.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cmd: Type.Optional(
            Type.Union([
              Type.Literal('DISABLE ALL'),
              Type.Literal('SILENCE ALL'),
              Type.Literal('DISABLE'),
              Type.Literal('SILENCE'),
              Type.Literal('RESET'),
              Type.Literal('LIST'),
            ]),
          ),
          alarm: Type.Optional(Type.String()),
          chart: Type.Optional(Type.String()),
          context: Type.Optional(Type.String()),
          hosts: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/aclk',
    describeRoute({
      deprecated: true,
      operationId: 'aclk1',
      tags: ['management'],
      summary: 'Get information about current ACLK state',
      description:
        'ACLK endpoint returns detailed information about current state of ACLK (Agent to Cloud communication).\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'JSON object with ACLK information.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AclkStateSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/variable',
    describeRoute({
      deprecated: true,
      operationId: 'variable1',
      tags: ['data'],
      summary: '[DEPRECATED] Get a chart variable value',
      description:
        '**[DEPRECATED - Use `/api/v3/variable` instead]**\n\n**Chart Variable Retrieval**\n\nThis endpoint returns the current value of a chart variable. Variables are values computed by Netdata that can be used in alert expressions and calculations. Each chart can have multiple variables representing different aspects of its data.\n\n**Common Variables:**\n- Calculated values (averages, sums, percentages)\n- Threshold values used in alerts\n- State information (counts, flags)\n- Time-based values (last update, collection duration)\n\n**Use Cases:**\n- **Alert Debugging:** Check variable values used in alert conditions\n- **Custom Calculations:** Retrieve computed values for external processing\n- **Monitoring Verification:** Verify that calculated variables match expectations\n- **Integration:** Feed variable values to external monitoring systems\n\n**Migration to v3:**\nUse `/api/v3/variable` which provides the same functionality with enhanced error handling and clearer response format.\n\n**Security:**\n- Requires appropriate data access permissions\n- Variables may contain sensitive metrics information\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n',
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Variable value returned successfully',
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Number())), example: 42.5 },
          },
        },
        '400': { description: 'Bad request - missing chart or variable parameter' },
        '404': { description: 'Chart or variable not found' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ chart: Type.String(), variable: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/registry',
    describeRoute({
      deprecated: true,
      operationId: 'registry1',
      tags: ['registry'],
      summary: '[DEPRECATED] Registry operations for tracking dashboard access',
      description:
        "**[DEPRECATED - Registry functionality being phased out]**\n\n**Dashboard Access Registry**\n\nThe registry API tracks which dashboards (browsers) have accessed which Netdata agents, enabling features like:\n- Dashboard synchronization across multiple agents\n- Tracking which users/machines accessed which agents\n- Migrating dashboard preferences between agents\n\n**Actions:**\n\n**1. hello** - Initial registry contact\n- Identifies the dashboard to the registry\n- Returns person_guid for tracking this dashboard\n\n**2. access** - Record dashboard accessing an agent\n- Called when a dashboard accesses a Netdata agent\n- Tracks the relationship between dashboard and agent\n- Parameters: machine, url, name\n\n**3. delete** - Remove a tracked agent URL\n- Removes a specific agent URL from dashboard's history\n- Parameters: machine, url, name, delete_url\n\n**4. search** - Find all agents accessed by a dashboard\n- Returns list of all agents this dashboard has accessed\n- Parameter: for (machine_guid to search for)\n\n**5. switch** - Migrate dashboard identity\n- Transfers tracking from one person_guid to another\n- Parameters: machine, url, name, to (new person_guid)\n\n**Use Cases:**\n- **Multi-Agent Dashboards:** Track which agents a user has accessed\n- **Dashboard Migration:** Move identity between browsers/machines\n- **Access History:** See which dashboards accessed an agent\n- **Cleanup:** Remove old/invalid agent entries\n\n**Security Notes:**\n- Registry stores dashboard-agent relationships\n- person_guid is stored in browser cookies\n- machine_guid identifies Netdata agents\n- Cookie or bearer identity may supply person_guid; authorization is enforced by the callback ACL checks below\n\n**Deprecation:**\nRegistry functionality is being phased out. Modern deployments should use Netdata Cloud for multi-agent management.\n\n**Security & Access Control:**\n- **Route Gates:** The route table requires `HTTP_ACL_NONE` and `HTTP_ACCESS_NONE`; the generic bearer gate therefore does not require a token\n- **Connection/IP Admission:** Direct HTTP remains subject to `allow connections from`, listener/port ACLs, and coarse API admission\n- **Callback ACL:** `hello` requires dashboard ACL; every other action requires registry ACL\n- **Identity:** Cookie or bearer data identifies person_guid but does not replace callback authorization\n",
      responses: {
        '200': {
          description: 'Registry operation successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({}, { description: 'Response varies by action type' }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Invalid action or missing required parameters' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Union([
            Type.Literal('hello'),
            Type.Literal('access'),
            Type.Literal('delete'),
            Type.Literal('search'),
            Type.Literal('switch'),
          ]),
          machine: Type.Optional(Type.String({ format: 'uuid' })),
          name: Type.Optional(Type.String()),
          url: Type.Optional(Type.String({ format: 'uri' })),
          delete_url: Type.Optional(Type.String({ format: 'uri' })),
          for: Type.Optional(Type.String({ format: 'uuid' })),
          to: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dbengine_stats',
    describeRoute({
      deprecated: true,
      operationId: 'dbengine_stats1',
      tags: ['management'],
      summary: '[DEPRECATED] Get DBEngine storage statistics',
      description:
        "**[DEPRECATED - Use Netdata Cloud or internal metrics for storage monitoring]**\n\n**DBEngine Storage Statistics**\n\nReturns detailed statistics about Netdata's DBEngine storage system for all configured storage tiers. DBEngine is Netdata's high-performance time-series database that stores metrics on disk.\n\n**Statistics Provided (per tier):**\n\n**Datafiles:**\n- Active datafiles count\n- Total datafiles (active + archived)\n- Datafile size limits\n\n**Extents:**\n- Number of extents (storage chunks)\n- Extent compression statistics\n- Extent allocation and fragmentation\n\n**Pages:**\n- Page cache statistics\n- Page types (hot, cold, compressed)\n- Page I/O statistics\n\n**Compression:**\n- Compression ratios achieved\n- Compression algorithm efficiency\n- Space saved by compression\n\n**Retention:**\n- Actual retention achieved\n- Retention limits and targets\n- Disk space usage\n\n**Performance:**\n- Read/write rates\n- Cache hit ratios\n- I/O wait times\n\n**Use Cases:**\n- **Capacity Planning:** Monitor disk space usage trends\n- **Performance Tuning:** Analyze cache efficiency and I/O patterns\n- **Storage Optimization:** Review compression ratios and retention\n- **Troubleshooting:** Diagnose DBEngine performance issues\n\n**Storage Tiers:**\nNetdata supports multiple storage tiers with different retention periods:\n- **Tier 0:** per-second\n- **Tier 1:** per-minute\n- **Tier 2:** per-hour\n\nEach tier's retention is configurable by disk size and time.\n\n**Availability:**\nThis endpoint only works if DBEngine is enabled. Returns 404 if DBEngine is disabled.\n\n**Migration:**\nModern Netdata installations should use:\n- Netdata Cloud for storage monitoring across agents\n- Internal metrics: `netdata.dbengine_*` charts\n- System info API for aggregate statistics\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n",
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'DBEngine statistics for all tiers',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(
                    Type.String(),
                    Type.Object({}, { description: 'Statistics for this specific tier' }),
                    {
                      description:
                        'Object with one property per tier (tier0, tier1, tier2, etc.) containing detailed statistics',
                    },
                  ),
                ),
              ),
              example: {
                tier0: {
                  datafiles_active: 4,
                  datafiles_total: 12,
                  extents_total: 156789,
                  pages_total: 8934567,
                  compression_ratio: 3.2,
                  disk_space_bytes: 524288000,
                  retention_seconds: 86400,
                },
                tier1: {
                  datafiles_active: 2,
                  datafiles_total: 6,
                  extents_total: 45678,
                  pages_total: 1234567,
                  compression_ratio: 4.1,
                  disk_space_bytes: 134217728,
                  retention_seconds: 604800,
                },
              },
            },
          },
        },
        '404': { description: 'DBEngine is not enabled' },
        '503': { description: 'Service unavailable - Netdata not ready' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ml_info',
    describeRoute({
      deprecated: true,
      operationId: 'ml_info1',
      tags: ['management'],
      summary: '[DEPRECATED] Get machine learning detection information',
      description:
        "**[DEPRECATED - Use internal metrics and Netdata Cloud for ML monitoring]**\n\n**Machine Learning Detection Info**\n\nReturns information about Netdata's built-in machine learning (ML) anomaly detection system for the specified host. Netdata trains ML models on every metric to detect anomalous behavior in real-time.\n\n**Information Provided:**\n\n**Training Status:**\n- Whether ML is enabled and trained\n- Training progress and completion percentage\n- Number of models trained\n- Training time and resource usage\n\n**Detection Configuration:**\n- Detection sensitivity settings\n- Anomaly detection thresholds\n- Update frequency\n- Model parameters\n\n**Model Statistics:**\n- Number of dimensions being modeled\n- Model types in use (k-means, etc.)\n- Model accuracy metrics\n- Training data requirements\n\n**Detection State:**\n- Current anomaly detection status\n- Recent anomaly counts\n- Detection performance metrics\n\n**Use Cases:**\n- **ML Verification:** Confirm ML is trained and detecting anomalies\n- **Troubleshooting:** Diagnose why ML isn't detecting issues\n- **Configuration:** Verify ML settings are applied correctly\n- **Monitoring:** Track ML training progress on new agents\n\n**Availability:**\nThis endpoint only works if:\n- Netdata was compiled with ML support (`ENABLE_ML`)\n- ML is enabled in configuration\n- The agent has finished initial startup\n\nReturns 503 (Service Unavailable) if ML is not compiled in or not ready.\n\n**Machine Learning in Netdata:**\n- Trains individual k-means models for every metric dimension\n- Updates models continuously as new data arrives\n- Detects anomalies in real-time (within seconds)\n- No configuration required - works out of the box\n- Models stored locally, no data sent to cloud\n\n**Migration:**\nModern deployments should:\n- Use internal metrics: `netdata.ml_*` charts\n- Check Netdata Cloud for ML insights\n- Use the alert transitions API for alerts, and `/api/v2/data` for anomaly rates\n- Monitor anomaly rates via `/api/v2/data` with appropriate options\n\n**Security & Access Control:**\n- 📊 **Public Data API** - Bearer token optional, IP-based ACL restrictions apply\n- **Default Access:** Public (no authentication required)\n- **Bearer Protection:** When enabled via `/api/v3/bearer_protection`, requires bearer token\n- **IP Restrictions:** Subject to `allow dashboard from` in netdata.conf\n- **Access Methods:** Direct HTTP/HTTPS, Netdata Cloud, external tools\n",
      security: [{}, { bearerAuth: [] }],
      responses: {
        '200': {
          description: 'ML detection information for the host',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {},
                    { description: 'Machine learning detection configuration and status' },
                  ),
                ),
              ),
              example: {
                enabled: true,
                trained: true,
                training_progress: 100,
                models_trained: 1247,
                dimensions_monitored: 1247,
                detection_enabled: true,
                anomaly_detection_running: true,
              },
            },
          },
        },
        '503': {
          description:
            'Service unavailable - ML not compiled in, not enabled, or Netdata not ready',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
