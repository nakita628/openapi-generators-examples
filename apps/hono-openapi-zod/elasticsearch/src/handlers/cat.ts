import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesFieldSchema,
  TypesNodeIdSchema,
  TypesNameSchema,
  TypesExpandWildcardSchema,
  CatTypesCatAliasesColumnSchema,
  TypesBytesSchema,
  TypesTimeUnitSchema,
  CatTypesCatAllocationColumnSchema,
  CatTypesCatCircuitBreakerColumnSchema,
  CatTypesCatComponentColumnSchema,
  CatTypesCatCountColumnSchema,
  CatTypesCatFieldDataColumnSchema,
  CatTypesCatHealthColumnSchema,
  CatHealthHealthRecordSchema,
  TypesHealthStatusSchema,
  CatTypesCatIndicesColumnSchema,
  CatTypesCatMasterColumnSchema,
  CatMasterMasterRecordSchema,
  CatTypesCatDfaColumnSchema,
  CatTypesCatDatafeedColumnSchema,
  CatTypesCatAnomalyDetectorColumnSchema,
  CatTypesCatTrainedModelsColumnSchema,
  CatTypesCatNodeattrsColumnSchema,
  CatNodeattrsNodeAttributesRecordSchema,
  CatTypesCatNodeColumnSchema,
  CatNodesNodesRecordSchema,
  CatTypesCatPendingTasksColumnSchema,
  CatPendingTasksPendingTasksRecordSchema,
  CatTypesCatPluginsColumnSchema,
  CatPluginsPluginsRecordSchema,
  CatTypesCatRecoveryColumnSchema,
  CatRepositoriesRepositoriesRecordSchema,
  CatTypesCatSegmentsColumnSchema,
  CatTypesCatShardColumnSchema,
  CatTypesCatSnapshotsColumnSchema,
  CatTypesCatTasksColumnSchema,
  CatTasksTasksRecordSchema,
  CatTypesCatTemplatesColumnSchema,
  CatTypesCatThreadPoolColumnSchema,
  CatTypesCatTransformColumnSchema,
  CatAliases200Response,
  CatAllocation200Response,
  CatCircuitBreaker200Response,
  CatComponentTemplates200Response,
  CatCount200Response,
  CatFielddata200Response,
  CatIndices200Response,
  CatMlDataFrameAnalytics200Response,
  CatMlDatafeeds200Response,
  CatMlJobs200Response,
  CatMlTrainedModels200Response,
  CatRecovery200Response,
  CatSegments200Response,
  CatShards200Response,
  CatSnapshots200Response,
  CatTemplates200Response,
  CatThreadPool200Response,
  CatTransforms200Response,
} from '../components'

export const catHandler = new Hono()
  .get(
    '/_cat/aliases',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a compact list of aliases',
      description:
        "Get the cluster's index aliases, including filter and routing information.\nThis API does not return data stream aliases.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or the Kibana console. They are not intended for use by applications. For application consumption, use the aliases API.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
      operationId: 'cat-aliases',
      responses: { '200': CatAliases200Response },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatAliasesColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAliasesColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('all')
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/aliases/:name',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a compact list of aliases',
      description:
        "Get the cluster's index aliases, including filter and routing information.\nThis API does not return data stream aliases.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or the Kibana console. They are not intended for use by applications. For application consumption, use the aliases API.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
      operationId: 'cat-aliases-1',
      responses: { '200': CatAliases200Response },
    }),
    validator(
      'param',
      z.object({
        name: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatAliasesColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAliasesColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('all')
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/allocation',
    describeRoute({
      tags: ['cat'],
      summary: 'Get shard allocation information',
      description:
        'Get a snapshot of the number of shards allocated to each data node and their disk space.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-allocation',
      responses: { '200': CatAllocation200Response },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatAllocationColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAllocationColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/allocation/:node_id',
    describeRoute({
      tags: ['cat'],
      summary: 'Get shard allocation information',
      description:
        'Get a snapshot of the number of shards allocated to each data node and their disk space.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-allocation-1',
      responses: { '200': CatAllocation200Response },
    }),
    validator(
      'param',
      z.object({
        node_id: z.union([
          TypesNodeIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNodeIdSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatAllocationColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAllocationColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/circuit_breaker',
    describeRoute({
      tags: ['cat'],
      summary: 'Get circuit breakers statistics',
      description:
        'IMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-circuit-breaker',
      responses: { '200': CatCircuitBreaker200Response },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatCircuitBreakerColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatCircuitBreakerColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/circuit_breaker/:circuit_breaker_patterns',
    describeRoute({
      tags: ['cat'],
      summary: 'Get circuit breakers statistics',
      description:
        'IMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-circuit-breaker-1',
      responses: { '200': CatCircuitBreaker200Response },
    }),
    validator(
      'param',
      z.object({
        circuit_breaker_patterns: z.union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatCircuitBreakerColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatCircuitBreakerColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/component_templates',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a compact list of component templates',
      description:
        'Get information about component templates in a cluster.\nComponent templates are building blocks for constructing index templates that specify index mappings, settings, and aliases.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the get component template API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-component-templates',
      responses: { '200': CatComponentTemplates200Response },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatComponentColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatComponentColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/component_templates/:name',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a compact list of component templates',
      description:
        'Get information about component templates in a cluster.\nComponent templates are building blocks for constructing index templates that specify index mappings, settings, and aliases.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the get component template API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-component-templates-1',
      responses: { '200': CatComponentTemplates200Response },
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatComponentColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatComponentColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/count',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a document count',
      description:
        'Get quick access to a document count for a data stream, an index, or an entire cluster.\nThe document count only includes live documents, not deleted documents which have not yet been removed by the merge process.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the count API.\n\nNOTE: Starting in Elasticsearch 9.3.0, this endpoint also supports the `POST` method. This is primarily intended for project routing in serverless environments.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'cat-count-1',
      responses: { '200': CatCount200Response },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatCountColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatCountColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_cat/count',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a document count',
      description:
        'Get quick access to a document count for a data stream, an index, or an entire cluster.\nThe document count only includes live documents, not deleted documents which have not yet been removed by the merge process.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the count API.\n\nNOTE: Starting in Elasticsearch 9.3.0, this endpoint also supports the `POST` method. This is primarily intended for project routing in serverless environments.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'cat-count',
      responses: { '200': CatCount200Response },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatCountColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatCountColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/count/:index',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a document count',
      description:
        'Get quick access to a document count for a data stream, an index, or an entire cluster.\nThe document count only includes live documents, not deleted documents which have not yet been removed by the merge process.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the count API.\n\nNOTE: Starting in Elasticsearch 9.3.0, this endpoint also supports the `POST` method. This is primarily intended for project routing in serverless environments.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'cat-count-3',
      responses: { '200': CatCount200Response },
    }),
    validator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatCountColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatCountColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_cat/count/:index',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a document count',
      description:
        'Get quick access to a document count for a data stream, an index, or an entire cluster.\nThe document count only includes live documents, not deleted documents which have not yet been removed by the merge process.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the count API.\n\nNOTE: Starting in Elasticsearch 9.3.0, this endpoint also supports the `POST` method. This is primarily intended for project routing in serverless environments.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'cat-count-2',
      responses: { '200': CatCount200Response },
    }),
    validator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatCountColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatCountColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/fielddata',
    describeRoute({
      tags: ['cat'],
      summary: 'Get field data cache information',
      description:
        'Get the amount of heap memory currently used by the field data cache on every data node in the cluster.\n\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the nodes stats API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-fielddata',
      responses: { '200': CatFielddata200Response },
    }),
    validator(
      'query',
      z.object({
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        h: z
          .union([
            CatTypesCatFieldDataColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatFieldDataColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/fielddata/:fields',
    describeRoute({
      tags: ['cat'],
      summary: 'Get field data cache information',
      description:
        'Get the amount of heap memory currently used by the field data cache on every data node in the cluster.\n\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the nodes stats API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-fielddata-1',
      responses: { '200': CatFielddata200Response },
    }),
    validator(
      'param',
      z.object({
        fields: z.union([
          TypesFieldSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesFieldSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        h: z
          .union([
            CatTypesCatFieldDataColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatFieldDataColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/health',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a compact cluster health summary',
      description:
        'IMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the cluster health API.\nThis API is often used to check malfunctioning clusters.\nTo help you track cluster health alongside log files and alerting systems, the API returns timestamps in two formats:\n`HH:MM:SS`, which is human-readable but includes no date information;\n`Unix epoch time`, which is machine-sortable and includes date information.\nThe latter format is useful for cluster recoveries that take multiple days.\nYou can use the cat health API to verify cluster health across multiple nodes.\nYou also can use the API to track the recovery of a large cluster over a longer period of time.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-health',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.array(CatHealthHealthRecordSchema)),
              examples: {
                CatHealthResponseExample1: {
                  description:
                    'A successful response from `GET /_cat/health?v=true&format=json`. By default, it returns `HH:MM:SS` and Unix epoch timestamps.\n',
                  value:
                    '[\n  {\n    "epoch": "1475871424",\n    "timestamp": "16:17:04",\n    "cluster": "elasticsearch",\n    "status": "green",\n    "node.total": "1",\n    "node.data": "1",\n    "shards": "1",\n    "pri": "1",\n    "relo": "0",\n    "init": "0",\n    "unassign": "0",\n    "unassign.pri": "0",\n    "pending_tasks": "0",\n    "max_task_wait_time": "-",\n    "active_shards_percent": "100.0%"\n  }\n]',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ts: z.stringbool().default(true).exactOptional(),
        h: z
          .union([
            CatTypesCatHealthColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatHealthColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat',
    describeRoute({
      tags: ['cat'],
      summary: 'Get CAT help',
      description: 'Get help for the CAT APIs.',
      operationId: 'cat-help',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/indices',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a compact list of indices',
      description:
        'Get high-level information about indices in a cluster, including backing indices for data streams.\n\nUse this request to get the following information for each index in a cluster:\n- shard count\n- document count\n- deleted document count\n- primary store size\n- total store size of all shards, including shard replicas\n\nThese metrics are retrieved directly from Lucene, which Elasticsearch uses internally to power indexing and search. As a result, all document counts include hidden nested documents.\nTo get an accurate count of Elasticsearch documents, use the cat count or count APIs.\n\nNOTE: Storage metrics reported by this API reflect the post-compression size of the indices on disk. Because these values are calculated after Elasticsearch compresses the data and processes deletions, they are typically significantly smaller than the raw, uncompressed data volume ingested.\n\nIMPORTANT: For Elastic Cloud Serverless, ingest billing is based on the raw, uncompressed data volume, not the post-compression metrics reported here. To learn more, refer to [Elasticsearch billing dimensions](https://www.elastic.co/docs/deploy-manage/cloud-organization/billing/elasticsearch-billing-dimensions).\n\nCAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use an index endpoint.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-indices',
      responses: { '200': CatIndices200Response },
    }),
    validator(
      'query',
      z.object({
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open,closed')
          .exactOptional(),
        health: TypesHealthStatusSchema.exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        pri: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        h: z
          .union([
            CatTypesCatIndicesColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatIndicesColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/indices/:index',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a compact list of indices',
      description:
        'Get high-level information about indices in a cluster, including backing indices for data streams.\n\nUse this request to get the following information for each index in a cluster:\n- shard count\n- document count\n- deleted document count\n- primary store size\n- total store size of all shards, including shard replicas\n\nThese metrics are retrieved directly from Lucene, which Elasticsearch uses internally to power indexing and search. As a result, all document counts include hidden nested documents.\nTo get an accurate count of Elasticsearch documents, use the cat count or count APIs.\n\nNOTE: Storage metrics reported by this API reflect the post-compression size of the indices on disk. Because these values are calculated after Elasticsearch compresses the data and processes deletions, they are typically significantly smaller than the raw, uncompressed data volume ingested.\n\nIMPORTANT: For Elastic Cloud Serverless, ingest billing is based on the raw, uncompressed data volume, not the post-compression metrics reported here. To learn more, refer to [Elasticsearch billing dimensions](https://www.elastic.co/docs/deploy-manage/cloud-organization/billing/elasticsearch-billing-dimensions).\n\nCAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use an index endpoint.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-indices-1',
      responses: { '200': CatIndices200Response },
    }),
    validator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open,closed')
          .exactOptional(),
        health: TypesHealthStatusSchema.exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        pri: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        h: z
          .union([
            CatTypesCatIndicesColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatIndicesColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/master',
    describeRoute({
      tags: ['cat'],
      summary: 'Get master node information',
      description:
        'Get information about the master node, including the ID, bound IP address, and name.\n\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-master',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.array(CatMasterMasterRecordSchema)),
              examples: {
                CatMasterResponseExample1: {
                  description:
                    'A successful response from `GET /_cat/master?v=true&format=json`.\n',
                  value:
                    '[\n  {\n    "id": "YzWoH_2BT-6UjVGDyPdqYg",\n    "host": "127.0.0.1",\n    "ip": "127.0.0.1",\n    "node": "YzWoH_2"\n  }\n]',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatMasterColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatMasterColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/data_frame/analytics',
    describeRoute({
      tags: ['cat'],
      summary: 'Get data frame analytics jobs',
      description:
        'Get configuration and usage information about data frame analytics jobs.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get data frame analytics jobs statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-data-frame-analytics',
      responses: { '200': CatMlDataFrameAnalytics200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(false).exactOptional(),
        h: z
          .union([
            CatTypesCatDfaColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDfaColumnSchema),
            ),
          ])
          .default('create_time,id,state,type')
          .exactOptional(),
        s: z
          .union([
            CatTypesCatDfaColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDfaColumnSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/data_frame/analytics/:id',
    describeRoute({
      tags: ['cat'],
      summary: 'Get data frame analytics jobs',
      description:
        'Get configuration and usage information about data frame analytics jobs.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get data frame analytics jobs statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-data-frame-analytics-1',
      responses: { '200': CatMlDataFrameAnalytics200Response },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(false).exactOptional(),
        h: z
          .union([
            CatTypesCatDfaColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDfaColumnSchema),
            ),
          ])
          .default('create_time,id,state,type')
          .exactOptional(),
        s: z
          .union([
            CatTypesCatDfaColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDfaColumnSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/datafeeds',
    describeRoute({
      tags: ['cat'],
      summary: 'Get datafeeds',
      description:
        'Get configuration and usage information about datafeeds.\nThis API returns a maximum of 10,000 datafeeds.\nIf the Elasticsearch security features are enabled, you must have `monitor_ml`, `monitor`, `manage_ml`, or `manage`\ncluster privileges to use this API.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get datafeed statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-datafeeds',
      responses: { '200': CatMlDatafeeds200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        h: z
          .union([
            CatTypesCatDatafeedColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDatafeedColumnSchema),
            ),
          ])
          .default('id,state,buckets.count,search.count')
          .exactOptional(),
        s: z
          .union([
            CatTypesCatDatafeedColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDatafeedColumnSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/datafeeds/:datafeed_id',
    describeRoute({
      tags: ['cat'],
      summary: 'Get datafeeds',
      description:
        'Get configuration and usage information about datafeeds.\nThis API returns a maximum of 10,000 datafeeds.\nIf the Elasticsearch security features are enabled, you must have `monitor_ml`, `monitor`, `manage_ml`, or `manage`\ncluster privileges to use this API.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get datafeed statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-datafeeds-1',
      responses: { '200': CatMlDatafeeds200Response },
    }),
    validator('param', z.object({ datafeed_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        h: z
          .union([
            CatTypesCatDatafeedColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDatafeedColumnSchema),
            ),
          ])
          .default('id,state,buckets.count,search.count')
          .exactOptional(),
        s: z
          .union([
            CatTypesCatDatafeedColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDatafeedColumnSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/anomaly_detectors',
    describeRoute({
      tags: ['cat'],
      summary: 'Get anomaly detection jobs',
      description:
        'Get configuration and usage information for anomaly detection jobs.\nThis API returns a maximum of 10,000 jobs.\nIf the Elasticsearch security features are enabled, you must have `monitor_ml`,\n`monitor`, `manage_ml`, or `manage` cluster privileges to use this API.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get anomaly detection job statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-jobs',
      responses: { '200': CatMlJobs200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        h: z
          .union([
            CatTypesCatAnomalyDetectorColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAnomalyDetectorColumnSchema),
            ),
          ])
          .default(
            'buckets.count,data.processed_records,forecasts.total,id,model.bytes,model.memory_status,state',
          )
          .exactOptional(),
        s: z
          .union([
            CatTypesCatAnomalyDetectorColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAnomalyDetectorColumnSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/anomaly_detectors/:job_id',
    describeRoute({
      tags: ['cat'],
      summary: 'Get anomaly detection jobs',
      description:
        'Get configuration and usage information for anomaly detection jobs.\nThis API returns a maximum of 10,000 jobs.\nIf the Elasticsearch security features are enabled, you must have `monitor_ml`,\n`monitor`, `manage_ml`, or `manage` cluster privileges to use this API.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get anomaly detection job statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-jobs-1',
      responses: { '200': CatMlJobs200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        h: z
          .union([
            CatTypesCatAnomalyDetectorColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAnomalyDetectorColumnSchema),
            ),
          ])
          .default(
            'buckets.count,data.processed_records,forecasts.total,id,model.bytes,model.memory_status,state',
          )
          .exactOptional(),
        s: z
          .union([
            CatTypesCatAnomalyDetectorColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAnomalyDetectorColumnSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/trained_models',
    describeRoute({
      tags: ['cat'],
      summary: 'Get trained models',
      description:
        'Get configuration and usage information about inference trained models.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get trained models statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-trained-models',
      responses: { '200': CatMlTrainedModels200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        h: z
          .union([
            CatTypesCatTrainedModelsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTrainedModelsColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            CatTypesCatTrainedModelsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTrainedModelsColumnSchema),
            ),
          ])
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/trained_models/:model_id',
    describeRoute({
      tags: ['cat'],
      summary: 'Get trained models',
      description:
        'Get configuration and usage information about inference trained models.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get trained models statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-trained-models-1',
      responses: { '200': CatMlTrainedModels200Response },
    }),
    validator('param', z.object({ model_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        h: z
          .union([
            CatTypesCatTrainedModelsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTrainedModelsColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            CatTypesCatTrainedModelsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTrainedModelsColumnSchema),
            ),
          ])
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/nodeattrs',
    describeRoute({
      tags: ['cat'],
      summary: 'Get node attribute information',
      description:
        'Get information about custom node attributes.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-nodeattrs',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.array(CatNodeattrsNodeAttributesRecordSchema)),
              examples: {
                CatNodeAttributesResponseExample1: {
                  summary: 'Default columns',
                  description:
                    'A successful response from `GET /_cat/nodeattrs?v=true&format=json`. The `node`, `host`, and `ip` columns provide basic information about each node. The `attr` and `value` columns return custom node attributes, one per line.\n',
                  value:
                    '[\n  {\n    "node": "node-0",\n    "host": "127.0.0.1",\n    "ip": "127.0.0.1",\n    "attr": "testattr",\n    "value": "test"\n  }\n]',
                },
                CatNodeAttributesResponseExample2: {
                  summary: 'Explicit columns',
                  description:
                    'A successful response from `GET /_cat/nodeattrs?v=true&h=name,pid,attr,value`. It returns the `name`, `pid`, `attr`, and `value` columns.\n',
                  value:
                    '[\n  {\n    "name": "node-0",\n    "pid": "19566",\n    "attr": "testattr",\n    "value": "test"\n  }\n]',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatNodeattrsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatNodeattrsColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/nodes',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a compact list of nodes',
      description:
        'Get information about the nodes in a cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-nodes',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.array(CatNodesNodesRecordSchema)),
              examples: {
                CatNodesResponseExample1: {
                  summary: 'Default columns',
                  description:
                    'A successful response from `GET /_cat/nodes?v=true&format=json`. The `ip`, `heap.percent`, `ram.percent`, `cpu`, and `load_*` columns provide the IP addresses and performance information of each node. The `node.role`, `master`, and `name` columns provide information useful for monitoring an entire cluster, particularly large ones.\n',
                  value:
                    '[\n  {\n    "ip": "127.0.0.1",\n    "heap.percent": "65",\n    "ram.percent": "99",\n    "cpu": "42",\n    "load_1m": "3.07",\n    "load_5m": null,\n    "load_15m": null,\n    "node.role": "cdfhilmrstw",\n    "master": "*",\n    "name": "mJw06l1"\n  }\n]',
                },
                CatNodesResponseExample2: {
                  summary: 'Explicit columns',
                  description:
                    'A successful response from `GET /_cat/nodes?v=true&h=id,ip,port,v,m&format=json`. It returns the `id`, `ip`, `port`, `v` (version), and `m` (master) columns.\n',
                  value:
                    '[\n  {\n    "id": "veJR",\n    "ip": "127.0.0.1",\n    "port": "59938",\n    "v": "9.0.0",\n    "m": "*"\n  }\n]',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        full_id: z.stringbool().default(false).exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        h: z
          .union([
            CatTypesCatNodeColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatNodeColumnSchema),
            ),
          ])
          .default('ip,heap.percent,ram.percent,cpu,load_1m,load_5m,load_15m,node.role,master,name')
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/pending_tasks',
    describeRoute({
      tags: ['cat'],
      summary: 'Get pending task information',
      description:
        'Get information about cluster-level changes that have not yet taken effect.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the pending cluster tasks API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-pending-tasks',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.array(CatPendingTasksPendingTasksRecordSchema)),
              examples: {
                CatPendingTasksResponseExample1: {
                  description:
                    'A successful response from `GET /_cat/pending_tasks?v=true&h=insertOrder,timeInQueue,priority,source&format=json`.\n',
                  value:
                    '[\n  { "insertOrder": "1685", "timeInQueue": "855ms", "priority": "HIGH", "source": "update-mapping [foo][t]"},\n    { "insertOrder": "1686", "timeInQueue": "843ms", "priority": "HIGH", "source": "update-mapping [foo][t]"},\n    { "insertOrder": "1693", "timeInQueue": "753ms", "priority": "HIGH", "source": "refresh-mapping [foo][[t]]"},\n    { "insertOrder": "1688", "timeInQueue": "816ms", "priority": "HIGH", "source": "update-mapping [foo][t]"},\n    { "insertOrder": "1689", "timeInQueue": "802ms", "priority": "HIGH", "source": "update-mapping [foo][t]"},\n    { "insertOrder": "1690", "timeInQueue": "787ms", "priority": "HIGH", "source": "update-mapping [foo][t]"},\n    { "insertOrder": "1691", "timeInQueue": "773ms", "priority": "HIGH", "source": "update-mapping [foo][t]"}\n]',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatPendingTasksColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatPendingTasksColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/plugins',
    describeRoute({
      tags: ['cat'],
      summary: 'Get plugin information',
      description:
        'Get a list of plugins running on each node of a cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-plugins',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.array(CatPluginsPluginsRecordSchema)),
              examples: {
                CatPluginsResponseExample1: {
                  description:
                    'A successful response from `GET /_cat/plugins?v=true&s=component&h=name,component,version,description&format=json`.\n',
                  value:
                    '[\n  { "name": "U7321H6", "component": "analysis-icu", "version": "8.17.0", "description": "The ICU Analysis plugin integrates the Lucene ICU module into Elasticsearch, adding ICU-related analysis components."},\n  {"name": "U7321H6", "component": "analysis-kuromoji",   "verison":  "8.17.0", description: "The Japanese (kuromoji) Analysis plugin integrates Lucene kuromoji analysis module into elasticsearch."},\n  {"name" "U7321H6", "component": "analysis-nori", "version":         "8.17.0", "description": "The Korean (nori) Analysis plugin integrates Lucene nori analysis module into elasticsearch."},\n  {"name": "U7321H6", "component": "analysis-phonetic",   "verison":  "8.17.0", "description": "The Phonetic Analysis plugin integrates phonetic token filter analysis with elasticsearch."},\n  {"name": "U7321H6", "component": "analysis-smartcn",   "verison":  "8.17.0", "description": "Smart Chinese Analysis plugin integrates Lucene Smart Chinese analysis module into elasticsearch."},\n  {"name": "U7321H6", "component": "analysis-stempel",   "verison":  "8.17.0", "description": "The Stempel (Polish) Analysis plugin integrates Lucene stempel (polish) analysis module into elasticsearch."},\n  {"name": "U7321H6", "component": "analysis-ukrainian",   "verison":  "8.17.0", "description": "The Ukrainian Analysis plugin integrates the Lucene UkrainianMorfologikAnalyzer into elasticsearch."},\n  {"name": "U7321H6", "component": "discovery-azure-classic",   "verison":  "8.17.0", "description": "The Azure Classic Discovery plugin allows to use Azure Classic API for the unicast discovery mechanism"},\n  {"name": "U7321H6", "component": "discovery-ec2",   "verison":  "8.17.0", "description": "The EC2 discovery plugin allows to use AWS API for the unicast discovery mechanism."},\n  {"name": "U7321H6", "component": "discovery-gce",   "verison":  "8.17.0", "description": "The Google Compute Engine (GCE) Discovery plugin allows to use GCE API for the unicast discovery mechanism."},\n  {"name": "U7321H6", "component": "mapper-annotated-text",   "verison":  "8.17.0", "description": "The Mapper Annotated_text plugin adds support for text fields with markup used to inject annotation tokens into the index."},\n  {"name": "U7321H6", "component": "mapper-murmur3",   "verison":  "8.17.0", "description": "The Mapper Murmur3 plugin allows to compute hashes of a field\'s values at index-time and to store them in the index."},\n  {"name": "U7321H6", "component": "mapper-size",   "verison":  "8.17.0", "description": "The Mapper Size plugin allows document to record their uncompressed size at index time."},\n  {"name": "U7321H6", "component": "store-smb",   "verison":  "8.17.0", "description": "The Store SMB plugin adds support for SMB stores."}\n]',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatPluginsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatPluginsColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        include_bootstrap: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/recovery',
    describeRoute({
      tags: ['cat'],
      summary: 'Get shard recovery information',
      description:
        'Get information about ongoing and completed shard recoveries.\nShard recovery is the process of initializing a shard copy, such as restoring a primary shard from a snapshot or syncing a replica shard from a primary shard. When a shard recovery completes, the recovered shard is available for search and indexing.\nFor data streams, the API returns information about the stream’s backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the index recovery API.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-recovery',
      responses: { '200': CatRecovery200Response },
    }),
    validator(
      'query',
      z.object({
        active_only: z.stringbool().default(false).exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        index: z
          .union([
            TypesIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesIndexNameSchema),
            ),
          ])
          .exactOptional(),
        h: z
          .union([
            CatTypesCatRecoveryColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatRecoveryColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/recovery/:index',
    describeRoute({
      tags: ['cat'],
      summary: 'Get shard recovery information',
      description:
        'Get information about ongoing and completed shard recoveries.\nShard recovery is the process of initializing a shard copy, such as restoring a primary shard from a snapshot or syncing a replica shard from a primary shard. When a shard recovery completes, the recovered shard is available for search and indexing.\nFor data streams, the API returns information about the stream’s backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the index recovery API.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-recovery-1',
      responses: { '200': CatRecovery200Response },
    }),
    validator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        active_only: z.stringbool().default(false).exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        index: z
          .union([
            TypesIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesIndexNameSchema),
            ),
          ])
          .exactOptional(),
        h: z
          .union([
            CatTypesCatRecoveryColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatRecoveryColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/repositories',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a compact list of snapshot repositories',
      description:
        'Get a list of snapshot repositories for a cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get snapshot repository API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
      operationId: 'cat-repositories',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.array(CatRepositoriesRepositoriesRecordSchema)),
              examples: {
                CatRepositoriesResponseExample1: {
                  description:
                    'A successful response from `GET /_cat/repositories?v=true&format=json`.\n',
                  value:
                    '[\n  {\n    "id": "repo1",\n    "type": "fs"\n  },\n  {\n    "id": "repo2",\n    "type": "s3"\n  }\n]',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/segments',
    describeRoute({
      tags: ['cat'],
      summary: 'Get segment information',
      description:
        'Get low-level information about the Lucene segments in index shards.\nFor data streams, the API returns information about the backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the index segments API.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-segments',
      responses: { '200': CatSegments200Response },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatSegmentsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatSegmentsColumnSchema),
            ),
          ])
          .default(
            'index,shard,prirep,ip,segment,generation,docs.count,docs.deleted,size,size.memory,committed,searchable,version,compound',
          )
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        ignore_throttled: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        allow_closed: z.stringbool().default(false).exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/segments/:index',
    describeRoute({
      tags: ['cat'],
      summary: 'Get segment information',
      description:
        'Get low-level information about the Lucene segments in index shards.\nFor data streams, the API returns information about the backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the index segments API.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-segments-1',
      responses: { '200': CatSegments200Response },
    }),
    validator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatSegmentsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatSegmentsColumnSchema),
            ),
          ])
          .default(
            'index,shard,prirep,ip,segment,generation,docs.count,docs.deleted,size,size.memory,committed,searchable,version,compound',
          )
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        ignore_throttled: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        allow_closed: z.stringbool().default(false).exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/shards',
    describeRoute({
      tags: ['cat'],
      summary: 'Get shard information',
      description:
        'Get information about the shards in a cluster.\nFor data streams, the API returns information about the backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-shards',
      responses: { '200': CatShards200Response },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatShardColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatShardColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/shards/:index',
    describeRoute({
      tags: ['cat'],
      summary: 'Get shard information',
      description:
        'Get information about the shards in a cluster.\nFor data streams, the API returns information about the backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-shards-1',
      responses: { '200': CatShards200Response },
    }),
    validator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatShardColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatShardColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/snapshots',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a compact list of snapshots',
      description:
        'Get information about the snapshots stored in one or more repositories.\nA snapshot is a backup of an index or running Elasticsearch cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get snapshot API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
      operationId: 'cat-snapshots',
      responses: { '200': CatSnapshots200Response },
    }),
    validator(
      'query',
      z.object({
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        h: z
          .union([
            CatTypesCatSnapshotsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatSnapshotsColumnSchema),
            ),
          ])
          .default(
            'id,repository,status,start_epoch,start_time,end_epoch,end_time,duration,indices,successful_shards,failed_shards,total_shards',
          )
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/snapshots/:repository',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a compact list of snapshots',
      description:
        'Get information about the snapshots stored in one or more repositories.\nA snapshot is a backup of an index or running Elasticsearch cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get snapshot API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
      operationId: 'cat-snapshots-1',
      responses: { '200': CatSnapshots200Response },
    }),
    validator(
      'param',
      z.object({
        repository: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        h: z
          .union([
            CatTypesCatSnapshotsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatSnapshotsColumnSchema),
            ),
          ])
          .default(
            'id,repository,status,start_epoch,start_time,end_epoch,end_time,duration,indices,successful_shards,failed_shards,total_shards',
          )
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/tasks',
    describeRoute({
      tags: ['cat'],
      summary: 'Get a compact list of running tasks',
      description:
        'Get information about tasks currently running in the cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the task management API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-tasks',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.array(CatTasksTasksRecordSchema)),
              examples: {
                CatTasksResponseExample1: {
                  description: 'A successful response from `GET _cat/tasks?v=true&format=json`.',
                  value:
                    '[\n  {\n    "action": "cluster:monitor/tasks/lists[n]",\n    "task_id": "oTUltX4IQMOUUVeiohTt8A:124",\n    "parent_task_id": "oTUltX4IQMOUUVeiohTt8A:123",\n    "type": "direct",\n    "start_time": "1458585884904",\n    "timestamp": "01:48:24",\n    "running_time": "44.1micros",\n    "ip": "127.0.0.1:9300",\n    "node": "oTUltX4IQMOUUVeiohTt8A"\n  },\n  {\n    "action": "cluster:monitor/tasks/lists",\n    "task_id": "oTUltX4IQMOUUVeiohTt8A:123",\n    "parent_task_id": "-",\n    "type": "transport",\n    "start_time": "1458585884904",\n    "timestamp": "01:48:24",\n    "running_time": "186.2micros",\n    "ip": "127.0.0.1:9300",\n    "node": "oTUltX4IQMOUUVeiohTt8A"\n  }\n]',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        nodes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        parent_task_id: z.string().exactOptional(),
        h: z
          .union([
            CatTypesCatTasksColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTasksColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/templates',
    describeRoute({
      tags: ['cat'],
      summary: 'Get index template information',
      description:
        'Get information about the index templates in a cluster.\nYou can use index templates to apply index settings and field mappings to new indices at creation.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get index template API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-templates',
      responses: { '200': CatTemplates200Response },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatTemplatesColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTemplatesColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/templates/:name',
    describeRoute({
      tags: ['cat'],
      summary: 'Get index template information',
      description:
        'Get information about the index templates in a cluster.\nYou can use index templates to apply index settings and field mappings to new indices at creation.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get index template API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-templates-1',
      responses: { '200': CatTemplates200Response },
    }),
    validator('param', z.object({ name: TypesNameSchema })),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatTemplatesColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTemplatesColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/thread_pool',
    describeRoute({
      tags: ['cat'],
      summary: 'Get thread pool statistics',
      description:
        'Get thread pool statistics for each node in a cluster.\nReturned information includes all built-in thread pools and custom thread pools.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-thread-pool',
      responses: { '200': CatThreadPool200Response },
    }),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatThreadPoolColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatThreadPoolColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/thread_pool/:thread_pool_patterns',
    describeRoute({
      tags: ['cat'],
      summary: 'Get thread pool statistics',
      description:
        'Get thread pool statistics for each node in a cluster.\nReturned information includes all built-in thread pools and custom thread pools.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-thread-pool-1',
      responses: { '200': CatThreadPool200Response },
    }),
    validator(
      'param',
      z.object({
        thread_pool_patterns: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatThreadPoolColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatThreadPoolColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/transforms',
    describeRoute({
      tags: ['cat'],
      summary: 'Get transform information',
      description:
        'Get configuration and usage information about transforms.\n\nCAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get transform statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_transform`\n',
      operationId: 'cat-transforms',
      responses: { '200': CatTransforms200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        h: z
          .union([
            CatTypesCatTransformColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTransformColumnSchema),
            ),
          ])
          .default(
            'changes_last_detection_time,checkpoint,checkpoint_progress,documents_processed,id,last_search_time,state',
          )
          .exactOptional(),
        s: z
          .union([
            CatTypesCatTransformColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTransformColumnSchema),
            ),
          ])
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/transforms/:transform_id',
    describeRoute({
      tags: ['cat'],
      summary: 'Get transform information',
      description:
        'Get configuration and usage information about transforms.\n\nCAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get transform statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_transform`\n',
      operationId: 'cat-transforms-1',
      responses: { '200': CatTransforms200Response },
    }),
    validator('param', z.object({ transform_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        h: z
          .union([
            CatTypesCatTransformColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTransformColumnSchema),
            ),
          ])
          .default(
            'changes_last_detection_time,checkpoint,checkpoint_progress,documents_processed,id,last_search_time,state',
          )
          .exactOptional(),
        s: z
          .union([
            CatTypesCatTransformColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTransformColumnSchema),
            ),
          ])
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
