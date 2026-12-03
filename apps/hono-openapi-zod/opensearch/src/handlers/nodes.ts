import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonFieldSchema,
  CommonLevelSchema,
  CommonNodeIdSchema,
  CommonPasswordSchema,
  NodesStatsIndexMetricSchema,
  NodesStatsMetricSchema,
  NodesUsageMetricSchema,
  NodesHotThreads200Response,
  NodesInfo200Response,
  NodesReloadSecureSettings200Response,
  NodesStats200Response,
  NodesUsage200Response,
} from '../components'

export const nodesHandler = new Hono()
  .get(
    '/_nodes',
    describeRoute({
      operationId: 'nodes.info.0',
      description: 'Returns information about nodes in the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-info/',
      },
      responses: { '200': NodesInfo200Response },
    }),
    validator(
      'query',
      z.object({
        flat_settings: z.stringbool().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id_or_metric',
    describeRoute({
      operationId: 'nodes.info.1',
      description: 'Returns information about nodes in the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-info/',
      },
      responses: { '200': NodesInfo200Response },
    }),
    validator(
      'param',
      z.object({
        node_id_or_metric: z.union([
          z
            .union([
              CommonNodeIdSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CommonNodeIdSchema),
              ),
            ])
            .meta({
              description:
                'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
            }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .union([
                  z.literal('_all').meta({ description: 'Returns all metrics.' }),
                  z
                    .literal('aggregations')
                    .meta({ description: 'Returns aggregation information.' }),
                  z.literal('http').meta({ description: 'Returns HTTP connection information.' }),
                  z.literal('indices').meta({ description: 'Returns indices stats and settings.' }),
                  z.literal('ingest').meta({ description: 'Returns ingest pipeline information.' }),
                  z
                    .literal('jvm')
                    .meta({
                      description: 'Returns JVM stats, process information, and memory usage.',
                    }),
                  z
                    .literal('os')
                    .meta({ description: 'Returns operating system information and stats.' }),
                  z
                    .literal('plugins')
                    .meta({ description: 'Returns installed plugins information.' }),
                  z.literal('process').meta({ description: 'Returns process statistics.' }),
                  z
                    .literal('search_pipelines')
                    .meta({ description: 'Returns search pipeline configurations.' }),
                  z.literal('settings').meta({ description: 'Returns node settings information.' }),
                  z
                    .literal('thread_pool')
                    .meta({ description: 'Returns thread pool information.' }),
                  z
                    .literal('transport')
                    .meta({ description: 'Returns transport layer information.' }),
                ])
                .meta({ description: 'The nodes metrics to retrieve.' }),
            ),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        flat_settings: z.stringbool().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/:metric',
    describeRoute({
      operationId: 'nodes.info.3',
      description: 'Returns information about nodes in the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-info/',
      },
      responses: { '200': NodesInfo200Response },
    }),
    validator(
      'param',
      z.object({
        metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .union([
                z.literal('_all').meta({ description: 'Returns all metrics.' }),
                z.literal('aggregations').meta({ description: 'Returns aggregation information.' }),
                z.literal('http').meta({ description: 'Returns HTTP connection information.' }),
                z.literal('indices').meta({ description: 'Returns indices stats and settings.' }),
                z.literal('ingest').meta({ description: 'Returns ingest pipeline information.' }),
                z
                  .literal('jvm')
                  .meta({
                    description: 'Returns JVM stats, process information, and memory usage.',
                  }),
                z
                  .literal('os')
                  .meta({ description: 'Returns operating system information and stats.' }),
                z
                  .literal('plugins')
                  .meta({ description: 'Returns installed plugins information.' }),
                z.literal('process').meta({ description: 'Returns process statistics.' }),
                z
                  .literal('search_pipelines')
                  .meta({ description: 'Returns search pipeline configurations.' }),
                z.literal('settings').meta({ description: 'Returns node settings information.' }),
                z.literal('thread_pool').meta({ description: 'Returns thread pool information.' }),
                z
                  .literal('transport')
                  .meta({ description: 'Returns transport layer information.' }),
              ])
              .meta({ description: 'The nodes metrics to retrieve.' }),
          ),
        ),
        node_id: z
          .union([
            CommonNodeIdSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNodeIdSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        flat_settings: z.stringbool().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/hot_threads',
    describeRoute({
      operationId: 'nodes.hot_threads.6',
      description: 'Returns information about hot threads on each node in the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-hot-threads/',
      },
      responses: { '200': NodesHotThreads200Response },
    }),
    validator(
      'param',
      z.object({
        node_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        ignore_idle_threads: z.stringbool().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        threads: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(3)
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .union([
            z.literal('block').meta({ description: 'Samples block I/O operations.' }),
            z.literal('cpu').meta({ description: 'Samples CPU utilization.' }),
            z.literal('wait').meta({ description: 'Samples process wait times.' }),
          ])
          .meta({ description: 'The type of resource to sample.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_nodes/:node_id/reload_secure_settings',
    describeRoute({
      operationId: 'nodes.reload_secure_settings.1',
      description: 'Reloads secure settings.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-reload-secure/',
      },
      responses: { '200': NodesReloadSecureSettings200Response },
    }),
    validator(
      'param',
      z.object({
        node_id: z
          .union([
            CommonNodeIdSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNodeIdSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({ secure_settings_password: CommonPasswordSchema.exactOptional() })
        .meta({ description: 'An object containing the password for the OpenSearch keystore.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/stats',
    describeRoute({
      operationId: 'nodes.stats.3',
      description: 'Returns statistical information about nodes in the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-usage/',
      },
      responses: { '200': NodesStats200Response },
    }),
    validator(
      'param',
      z.object({
        node_id: z
          .union([
            CommonNodeIdSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNodeIdSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        fielddata_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/stats/:metric',
    describeRoute({
      operationId: 'nodes.stats.4',
      description: 'Returns statistical information about nodes in the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-usage/',
      },
      responses: { '200': NodesStats200Response },
    }),
    validator(
      'param',
      z.object({
        metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesStatsMetricSchema),
        ),
        node_id: z
          .union([
            CommonNodeIdSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNodeIdSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        fielddata_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/stats/:metric/:index_metric',
    describeRoute({
      operationId: 'nodes.stats.5',
      description: 'Returns statistical information about nodes in the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-usage/',
      },
      responses: { '200': NodesStats200Response },
    }),
    validator(
      'param',
      z.object({
        index_metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesStatsIndexMetricSchema),
        ),
        metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesStatsMetricSchema),
        ),
        node_id: z
          .union([
            CommonNodeIdSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNodeIdSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        fielddata_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/usage',
    describeRoute({
      operationId: 'nodes.usage.2',
      description: 'Returns low-level information about REST actions usage on nodes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': NodesUsage200Response },
    }),
    validator(
      'param',
      z.object({
        node_id: z
          .union([
            CommonNodeIdSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNodeIdSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/usage/:metric',
    describeRoute({
      operationId: 'nodes.usage.3',
      description: 'Returns low-level information about REST actions usage on nodes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': NodesUsage200Response },
    }),
    validator(
      'param',
      z.object({
        metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesUsageMetricSchema),
        ),
        node_id: z
          .union([
            CommonNodeIdSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNodeIdSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/hot_threads',
    describeRoute({
      operationId: 'nodes.hot_threads.4',
      description: 'Returns information about hot threads on each node in the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-hot-threads/',
      },
      responses: { '200': NodesHotThreads200Response },
    }),
    validator(
      'query',
      z.object({
        ignore_idle_threads: z.stringbool().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        threads: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(3)
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .union([
            z.literal('block').meta({ description: 'Samples block I/O operations.' }),
            z.literal('cpu').meta({ description: 'Samples CPU utilization.' }),
            z.literal('wait').meta({ description: 'Samples process wait times.' }),
          ])
          .meta({ description: 'The type of resource to sample.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_nodes/reload_secure_settings',
    describeRoute({
      operationId: 'nodes.reload_secure_settings.0',
      description: 'Reloads secure settings.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-reload-secure/',
      },
      responses: { '200': NodesReloadSecureSettings200Response },
    }),
    validator(
      'query',
      z.object({
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({ secure_settings_password: CommonPasswordSchema.exactOptional() })
        .meta({ description: 'An object containing the password for the OpenSearch keystore.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/stats',
    describeRoute({
      operationId: 'nodes.stats.0',
      description: 'Returns statistical information about nodes in the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-usage/',
      },
      responses: { '200': NodesStats200Response },
    }),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        fielddata_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/stats/:metric',
    describeRoute({
      operationId: 'nodes.stats.1',
      description: 'Returns statistical information about nodes in the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-usage/',
      },
      responses: { '200': NodesStats200Response },
    }),
    validator(
      'param',
      z.object({
        metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesStatsMetricSchema),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        fielddata_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/stats/:metric/:index_metric',
    describeRoute({
      operationId: 'nodes.stats.2',
      description: 'Returns statistical information about nodes in the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-usage/',
      },
      responses: { '200': NodesStats200Response },
    }),
    validator(
      'param',
      z.object({
        index_metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesStatsIndexMetricSchema),
        ),
        metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesStatsMetricSchema),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        fielddata_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/usage',
    describeRoute({
      operationId: 'nodes.usage.0',
      description: 'Returns low-level information about REST actions usage on nodes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': NodesUsage200Response },
    }),
    validator(
      'query',
      z.object({
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/usage/:metric',
    describeRoute({
      operationId: 'nodes.usage.1',
      description: 'Returns low-level information about REST actions usage on nodes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': NodesUsage200Response },
    }),
    validator(
      'param',
      z.object({
        metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesUsageMetricSchema),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/hotthreads',
    describeRoute({
      operationId: 'nodes.hot_threads.6_superseded',
      description: 'Returns information about hot threads on each node in the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-hot-threads/',
      },
      responses: { '200': NodesHotThreads200Response },
      deprecated: true,
    }),
    validator(
      'param',
      z.object({
        node_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        ignore_idle_threads: z.stringbool().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        threads: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(3)
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .union([
            z.literal('block').meta({ description: 'Samples block I/O operations.' }),
            z.literal('cpu').meta({ description: 'Samples CPU utilization.' }),
            z.literal('wait').meta({ description: 'Samples process wait times.' }),
          ])
          .meta({ description: 'The type of resource to sample.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/hotthreads',
    describeRoute({
      operationId: 'nodes.hot_threads.4_superseded',
      description: 'Returns information about hot threads on each node in the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/nodes-apis/nodes-hot-threads/',
      },
      responses: { '200': NodesHotThreads200Response },
      deprecated: true,
    }),
    validator(
      'query',
      z.object({
        ignore_idle_threads: z.stringbool().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        threads: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(3)
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .union([
            z.literal('block').meta({ description: 'Samples block I/O operations.' }),
            z.literal('cpu').meta({ description: 'Samples CPU utilization.' }),
            z.literal('wait').meta({ description: 'Samples process wait times.' }),
          ])
          .meta({ description: 'The type of resource to sample.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
