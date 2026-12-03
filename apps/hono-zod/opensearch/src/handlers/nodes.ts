import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
} from '../components'

export const nodesHandler = new Hono()
  .get(
    '/_nodes',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      z
        .object({ secure_settings_password: CommonPasswordSchema.exactOptional() })
        .meta({ description: 'An object containing the password for the OpenSearch keystore.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/stats',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      z
        .object({ secure_settings_password: CommonPasswordSchema.exactOptional() })
        .meta({ description: 'An object containing the password for the OpenSearch keystore.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/stats',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesStatsMetricSchema),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesUsageMetricSchema),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
