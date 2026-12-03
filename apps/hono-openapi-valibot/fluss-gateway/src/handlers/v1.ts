import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AlterTableBodySchema,
  ClustersResponseSchema,
  CreateDatabaseBodySchema,
  CreatePartitionBodySchema,
  CreateTableBodySchema,
  DatabaseResponseSchema,
  DatabasesResponseSchema,
  ErrorEnvelopeSchema,
  PartitionResponseSchema,
  PartitionsResponseSchema,
  TableResponseSchema,
  TablesResponseSchema,
  ValidateOnlyResponseSchema,
  WriteBodyValueSchema,
  WriteResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/clusters',
    describeRoute({
      description:
        'This is a configuration echo: it touches no connection, so it answers at the same speed whether\nFluss is up or down, and a caller polling it cannot turn into a burst of connection attempts. It\ndeliberately carries **no** reachability field — the gateway has no background probe, so any such\nfield would report the outcome of some earlier request rather than the current state. Whether a\ncluster can be served shows up in the errors of its own requests and in the `connections_*` metrics.',
      operationId: 'listClusters',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClustersResponseSchema) } },
          description: 'Configured cluster IDs in lexical order',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'This operation accepts no query parameters',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Wrong method for this route',
        },
        '413': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request body above the configured limit',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Gateway starting or shutting down',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request deadline exceeded',
        },
      },
      summary: 'Lists the configured clusters.',
      tags: ['metadata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases',
    describeRoute({
      operationId: 'listDatabases',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatabasesResponseSchema) } },
          description: 'Databases in lexical order',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Invalid page parameter or page token',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unknown cluster',
        },
        '413': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request body above the configured limit',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Metadata concurrency limit exceeded',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss backend failure',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss does not support the operation or API version',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss is unavailable, or the gateway is starting or shutting down',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request deadline exceeded',
        },
      },
      summary: 'Lists the databases of one configured cluster.',
      tags: ['metadata'],
    }),
    validator('param', v.object({ cluster: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          page_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases',
    describeRoute({
      operationId: 'createDatabase',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DatabaseResponseSchema) } },
          description: 'The created database',
          headers: {
            Location: { description: 'Created database URL', schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Malformed body or invalid definition',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unknown cluster',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'The database already exists',
        },
        '413': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request body above the configured limit',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'The body is not JSON',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Metadata concurrency limit exceeded',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss backend failure',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss does not support the operation or API version',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss is unavailable, or the gateway is starting or shutting down',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request deadline exceeded',
        },
      },
      summary: 'Creates one database.',
      tags: ['ddl'],
    }),
    validator('param', v.object({ cluster: v.string() })),
    validator('json', CreateDatabaseBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database',
    describeRoute({
      operationId: 'dropDatabase',
      responses: {
        '204': { description: 'The database was dropped' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unsupported query parameter',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unknown cluster or database',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'The database still holds tables',
        },
        '413': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request body above the configured limit',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Metadata concurrency limit exceeded',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss backend failure',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss does not support the operation or API version',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss is unavailable, or the gateway is starting or shutting down',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request deadline exceeded',
        },
      },
      summary: 'Drops a database only if it contains no tables.',
      tags: ['ddl'],
    }),
    validator('param', v.object({ cluster: v.string(), database: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables',
    describeRoute({
      operationId: 'listTables',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TablesResponseSchema) } },
          description: 'Tables in lexical order',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Invalid page parameter or page token',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unknown cluster or database',
        },
        '413': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request body above the configured limit',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Metadata concurrency limit exceeded',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss backend failure',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss does not support the operation or API version',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss is unavailable, or the gateway is starting or shutting down',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request deadline exceeded',
        },
      },
      summary: 'Lists the tables of one database.',
      tags: ['metadata'],
    }),
    validator('param', v.object({ cluster: v.string(), database: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          page_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables',
    describeRoute({
      operationId: 'createTable',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ValidateOnlyResponseSchema) } },
          description: 'Dry run: fluss-rs accepted the definition and nothing was created',
        },
        '201': {
          description: 'The table was created; GET Location to read its metadata',
          headers: { Location: { description: 'Created table URL', schema: { type: 'string' } } },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Malformed body or invalid definition',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unknown cluster or database',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'The table already exists',
        },
        '413': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request body above the configured limit',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'The body is not JSON',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Metadata concurrency limit exceeded',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss backend failure',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss does not support the operation or API version',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss is unavailable, or the gateway is starting or shutting down',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request deadline exceeded',
        },
      },
      summary: 'Creates one table, or validates its definition without creating it.',
      tags: ['ddl'],
    }),
    validator('param', v.object({ cluster: v.string(), database: v.string() })),
    validator('json', CreateTableBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    describeRoute({
      operationId: 'describeTable',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TableResponseSchema) } },
          description: 'The table metadata',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unsupported query parameter',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unknown cluster, database, or table',
        },
        '413': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request body above the configured limit',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Metadata concurrency limit exceeded',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss backend failure',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss does not support the operation or API version',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss is unavailable, or the gateway is starting or shutting down',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request deadline exceeded',
        },
      },
      summary: 'Describes one table: its schema, keys, distribution, partitioning, and properties.',
      tags: ['metadata'],
    }),
    validator('param', v.object({ cluster: v.string(), database: v.string(), table: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    describeRoute({
      operationId: 'dropTable',
      responses: {
        '204': { description: 'The table was dropped' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unsupported query parameter',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unknown cluster, database, or table',
        },
        '413': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request body above the configured limit',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Metadata concurrency limit exceeded',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss backend failure',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss does not support the operation or API version',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss is unavailable, or the gateway is starting or shutting down',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request deadline exceeded',
        },
      },
      summary: 'Drops one table.',
      tags: ['ddl'],
    }),
    validator('param', v.object({ cluster: v.string(), database: v.string(), table: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    describeRoute({
      operationId: 'alterTable',
      responses: {
        '204': { description: 'The table was altered; GET the same URL to read its metadata' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Malformed body or invalid change',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unknown cluster, database, or table',
        },
        '413': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request body above the configured limit',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'The body is not JSON',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Metadata concurrency limit exceeded',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss backend failure',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss does not support the operation or API version',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss is unavailable, or the gateway is starting or shutting down',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request deadline exceeded',
        },
      },
      summary: 'Applies one group of schema or config changes to a table.',
      tags: ['ddl'],
    }),
    validator('param', v.object({ cluster: v.string(), database: v.string(), table: v.string() })),
    validator('json', AlterTableBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions',
    describeRoute({
      operationId: 'listPartitions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PartitionsResponseSchema) } },
          description: 'Partitions in partition-name order',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Invalid page parameter or page token',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unknown cluster, database, or table',
        },
        '413': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request body above the configured limit',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Metadata concurrency limit exceeded',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss backend failure',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss does not support the operation or API version',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss is unavailable, or the gateway is starting or shutting down',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request deadline exceeded',
        },
      },
      summary: 'Lists the partitions of one partitioned table.',
      tags: ['metadata'],
    }),
    validator('param', v.object({ cluster: v.string(), database: v.string(), table: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          page_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions',
    describeRoute({
      operationId: 'createPartition',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PartitionResponseSchema) } },
          description: 'The created partition',
          headers: {
            Location: { description: 'Created partition URL', schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Malformed body, or a spec that does not match the partition keys',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unknown cluster, database, or table',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: "The partition already exists or the table's partition limit was reached",
        },
        '413': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request body above the configured limit',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'The body is not JSON',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Metadata concurrency limit exceeded',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss backend failure',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss does not support the operation or API version',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss is unavailable, or the gateway is starting or shutting down',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request deadline exceeded',
        },
      },
      summary: 'Creates one partition of a partitioned table.',
      tags: ['ddl'],
    }),
    validator('param', v.object({ cluster: v.string(), database: v.string(), table: v.string() })),
    validator('json', CreatePartitionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions/:partition',
    describeRoute({
      operationId: 'dropPartition',
      responses: {
        '204': { description: 'The partition was dropped' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description:
            'Unsupported query parameter, or a name that does not match the partition keys',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unknown cluster, database, table, or partition',
        },
        '413': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request body above the configured limit',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Metadata concurrency limit exceeded',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss backend failure',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss does not support the operation or API version',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss is unavailable, or the gateway is starting or shutting down',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request deadline exceeded',
        },
      },
      summary: 'Drops one partition by its Fluss name.',
      tags: ['ddl'],
    }),
    validator(
      'param',
      v.object({
        cluster: v.string(),
        database: v.string(),
        table: v.string(),
        partition: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables/:table/records',
    describeRoute({
      description:
        "Writes a batch in input order after validating every row against the table schema. A validation failure rejects the whole batch with 400 before anything is submitted. Delivery is at least once from the caller's perspective: the gateway never resubmits after submission, but client retries and caller retries can duplicate log appends. An entry whose code is `timeout` may have been applied, and entries sharing one accumulator batch can share a verdict.",
      operationId: 'writeRecords',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WriteResponseSchema) } },
          description: 'Ordered entry outcomes; completion can be indeterminate after submission',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Malformed request, or preflight rejected the whole batch',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unknown cluster or table',
        },
        '406': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'A JSON response is not acceptable',
        },
        '413': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Body or row limit exceeded',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Unsupported request media type',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description:
            'The write concurrency gate or rate limit is exhausted; retry after the `Retry-After` pause',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss backend failure',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Fluss does not support the operation or API version',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description:
            'Fluss is unavailable, the gateway is starting or shutting down, or the table/schema changed before submission',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'The request deadline passed; writes may still complete after submission',
        },
      },
      summary: 'Writes a batch of records to a table',
      tags: ['records'],
    }),
    validator('param', v.object({ cluster: v.string(), database: v.string(), table: v.string() })),
    validator('json', WriteBodyValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/openapi.json',
    describeRoute({
      operationId: 'getOpenApi',
      responses: {
        '200': { description: 'OpenAPI 3.1 document' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'This operation accepts no query parameters',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Wrong method for this route',
        },
        '413': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request body above the configured limit',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Gateway starting or shutting down',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorEnvelopeSchema) } },
          description: 'Request deadline exceeded',
        },
      },
      summary: 'Serves the generated OpenAPI 3.1 document as JSON.',
      tags: ['metadata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
