import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonIdSchema,
  CommonIndexNameSchema,
  CommonNameSchema,
  CommonNodeIdSchema,
  CommonVersionNumberSchema,
  ClusterHealthLevelSchema,
  ClusterRerouteCommandSchema,
  ClusterStateMetricSchema,
  ClusterStatsIndexMetricSchema,
  ClusterStatsMetricSchema,
  ClusterWeightedRoutingWeightsBaseSchema,
  ClusterAllocationExplain200Response,
  ClusterDeleteDecommissionAwareness200Response,
  ClusterDeleteVotingConfigExclusions200Response,
  ClusterDeleteWeightedRouting200Response,
  ClusterGetDecommissionAwareness200Response,
  ClusterGetSettings200Response,
  ClusterGetWeightedRouting200Response,
  ClusterHealth200Response,
  ClusterPendingTasks200Response,
  ClusterPostVotingConfigExclusions200Response,
  ClusterPutDecommissionAwareness200Response,
  ClusterPutSettings200Response,
  ClusterPutWeightedRouting200Response,
  ClusterReroute200Response,
  ClusterState200Response,
  ClusterStats200Response,
  NodesHotThreads200Response,
} from '../components'

export const clusterHandler = new Hono()
  .get(
    '/_cluster/allocation/explain',
    describeRoute({
      operationId: 'cluster.allocation_explain.0',
      description:
        "Explains how shards are allocated in the current cluster and provides an explanation for why unassigned shards can't be allocated to a node.",
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-allocation/',
      },
      responses: { '200': ClusterAllocationExplain200Response },
    }),
    validator(
      'query',
      z.object({
        include_disk_info: z.stringbool().default(false).exactOptional(),
        include_yes_decisions: z.stringbool().default(false).exactOptional(),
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
        .object({
          current_node: z
            .string()
            .meta({
              description:
                'Specifies the node ID or the name of the node to only explain a shard that is currently located on the specified node.',
            })
            .exactOptional(),
          index: CommonIndexNameSchema.exactOptional(),
          primary: z
            .boolean()
            .meta({
              description:
                'When `true`, returns a routing explanation for the primary shard based on the node ID.',
            })
            .exactOptional(),
          shard: z
            .int32()
            .meta({
              description: 'Specifies the ID of the shard that you would like an explanation for.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The index, shard, and primary flag for which to generate an explanation. Leave this empty to generate an explanation for the first unassigned shard.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_cluster/allocation/explain',
    describeRoute({
      operationId: 'cluster.allocation_explain.1',
      description:
        "Explains how shards are allocated in the current cluster and provides an explanation for why unassigned shards can't be allocated to a node.",
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-allocation/',
      },
      responses: { '200': ClusterAllocationExplain200Response },
    }),
    validator(
      'query',
      z.object({
        include_disk_info: z.stringbool().default(false).exactOptional(),
        include_yes_decisions: z.stringbool().default(false).exactOptional(),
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
        .object({
          current_node: z
            .string()
            .meta({
              description:
                'Specifies the node ID or the name of the node to only explain a shard that is currently located on the specified node.',
            })
            .exactOptional(),
          index: CommonIndexNameSchema.exactOptional(),
          primary: z
            .boolean()
            .meta({
              description:
                'When `true`, returns a routing explanation for the primary shard based on the node ID.',
            })
            .exactOptional(),
          shard: z
            .int32()
            .meta({
              description: 'Specifies the ID of the shard that you would like an explanation for.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The index, shard, and primary flag for which to generate an explanation. Leave this empty to generate an explanation for the first unassigned shard.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_cluster/decommission/awareness',
    describeRoute({
      operationId: 'cluster.delete_decommission_awareness.0',
      description: 'Recommissions a decommissioned zone.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-decommission/#example-decommissioning-and-recommissioning-a-zone',
      },
      responses: { '200': ClusterDeleteDecommissionAwareness200Response },
    }),
    validator(
      'query',
      z.object({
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
    '/_cluster/decommission/awareness/:awareness_attribute_name/_status',
    describeRoute({
      operationId: 'cluster.get_decommission_awareness.0',
      description: 'Retrieves the decommission status for all zones.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-decommission/#example-getting-zone-decommission-status',
      },
      responses: { '200': ClusterGetDecommissionAwareness200Response },
    }),
    validator(
      'param',
      z.object({
        awareness_attribute_name: z
          .string()
          .meta({ description: 'The name of the awareness attribute.' }),
      }),
    ),
    validator(
      'query',
      z.object({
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
  .put(
    '/_cluster/decommission/awareness/:awareness_attribute_name/:awareness_attribute_value',
    describeRoute({
      operationId: 'cluster.put_decommission_awareness.0',
      description:
        'Decommissions a cluster zone based on awareness. This can greatly benefit multi-zone deployments, where awareness attributes can aid in applying new upgrades to a cluster in a controlled fashion.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-decommission/#example-decommissioning-and-recommissioning-a-zone',
      },
      responses: { '200': ClusterPutDecommissionAwareness200Response },
    }),
    validator(
      'param',
      z.object({
        awareness_attribute_name: z
          .string()
          .meta({ description: 'The name of the awareness attribute.' }),
        awareness_attribute_value: z
          .string()
          .meta({
            description:
              'The value of the awareness attribute. For example, if you have shards allocated in two different zones, you can give each zone a value of `zone-a` or `zoneb`. The cluster decommission operation decommissions the zone listed in the method.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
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
    '/_cluster/health',
    describeRoute({
      operationId: 'cluster.health.0',
      description: 'Returns basic information about the health of the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-health/',
      },
      responses: { '200': ClusterHealth200Response },
    }),
    validator(
      'query',
      z.object({
        awareness_attribute: z
          .string()
          .meta({
            description:
              'The name of the awareness attribute for which to return the cluster health status (for example, `zone`). Applicable only if `level` is set to `awareness_attributes`.',
          })
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .default('open')
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        level: ClusterHealthLevelSchema.default('cluster').exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .default(0)
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        wait_for_events: z
          .union([
            z
              .literal('immediate')
              .meta({ description: 'Highest priority, processed as soon as possible.' }),
            z
              .literal('urgent')
              .meta({ description: 'Very high priority, processed after immediate events.' }),
            z
              .literal('high')
              .meta({ description: 'High priority, processed after urgent events.' }),
            z
              .literal('normal')
              .meta({ description: 'Default priority, processed after high priority events.' }),
            z.literal('low').meta({ description: 'Low priority, processed after normal events.' }),
            z
              .literal('languid')
              .meta({ description: 'Lowest priority, processed after all other events.' }),
          ])
          .meta({
            description:
              'Waits until all currently queued events with the given priority are processed.',
          })
          .exactOptional(),
        wait_for_no_initializing_shards: z.stringbool().default(false).exactOptional(),
        wait_for_no_relocating_shards: z.stringbool().default(false).exactOptional(),
        wait_for_nodes: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
            z.string(),
          ])
          .meta({
            description:
              'Waits until the specified number of nodes (`N`) is available. Accepts `>=N`, `<=N`, `>N`, and `<N`. You can also use `ge(N)`, `le(N)`, `gt(N)`, and `lt(N)` notation.',
          })
          .exactOptional(),
        wait_for_status: z
          .union([
            z.enum(['green', 'GREEN']).meta({ description: 'All shards are assigned.' }),
            z
              .enum(['yellow', 'YELLOW'])
              .meta({
                description:
                  'All primary shards are assigned, but one or more replica shards are\nunassigned. If a node in the cluster fails, some data could be unavailable\nuntil that node is repaired.\n',
              }),
            z
              .enum(['red', 'RED'])
              .meta({
                description:
                  'One or more primary shards are unassigned, so some data is unavailable. This\ncan occur briefly during cluster startup as primary shards are assigned.\n',
              }),
          ])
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
    '/_cluster/health/:index',
    describeRoute({
      operationId: 'cluster.health.1',
      description: 'Returns basic information about the health of the cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-health/',
      },
      responses: { '200': ClusterHealth200Response },
    }),
    validator(
      'param',
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        awareness_attribute: z
          .string()
          .meta({
            description:
              'The name of the awareness attribute for which to return the cluster health status (for example, `zone`). Applicable only if `level` is set to `awareness_attributes`.',
          })
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .default('open')
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        level: ClusterHealthLevelSchema.default('cluster').exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .default(0)
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        wait_for_events: z
          .union([
            z
              .literal('immediate')
              .meta({ description: 'Highest priority, processed as soon as possible.' }),
            z
              .literal('urgent')
              .meta({ description: 'Very high priority, processed after immediate events.' }),
            z
              .literal('high')
              .meta({ description: 'High priority, processed after urgent events.' }),
            z
              .literal('normal')
              .meta({ description: 'Default priority, processed after high priority events.' }),
            z.literal('low').meta({ description: 'Low priority, processed after normal events.' }),
            z
              .literal('languid')
              .meta({ description: 'Lowest priority, processed after all other events.' }),
          ])
          .meta({
            description:
              'Waits until all currently queued events with the given priority are processed.',
          })
          .exactOptional(),
        wait_for_no_initializing_shards: z.stringbool().default(false).exactOptional(),
        wait_for_no_relocating_shards: z.stringbool().default(false).exactOptional(),
        wait_for_nodes: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
            z.string(),
          ])
          .meta({
            description:
              'Waits until the specified number of nodes (`N`) is available. Accepts `>=N`, `<=N`, `>N`, and `<N`. You can also use `ge(N)`, `le(N)`, `gt(N)`, and `lt(N)` notation.',
          })
          .exactOptional(),
        wait_for_status: z
          .union([
            z.enum(['green', 'GREEN']).meta({ description: 'All shards are assigned.' }),
            z
              .enum(['yellow', 'YELLOW'])
              .meta({
                description:
                  'All primary shards are assigned, but one or more replica shards are\nunassigned. If a node in the cluster fails, some data could be unavailable\nuntil that node is repaired.\n',
              }),
            z
              .enum(['red', 'RED'])
              .meta({
                description:
                  'One or more primary shards are unassigned, so some data is unavailable. This\ncan occur briefly during cluster startup as primary shards are assigned.\n',
              }),
          ])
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
    '/_cluster/nodes/:node_id/hot_threads',
    describeRoute({
      operationId: 'nodes.hot_threads.2',
      deprecated: true,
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
  .get(
    '/_cluster/nodes/hot_threads',
    describeRoute({
      operationId: 'nodes.hot_threads.0',
      deprecated: true,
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
  .get(
    '/_cluster/pending_tasks',
    describeRoute({
      operationId: 'cluster.pending_tasks.0',
      description:
        'Returns a list of pending cluster-level tasks, such as index creation, mapping updates,\nor new allocations.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': ClusterPendingTasks200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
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
    '/_cluster/reroute',
    describeRoute({
      operationId: 'cluster.reroute.0',
      description: 'Allows to manually change the allocation of individual shards in the cluster.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': ClusterReroute200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        dry_run: z.stringbool().exactOptional(),
        explain: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        metric: z
          .union([
            z.union([
              z.literal('_all').meta({ description: 'Returns all available metrics.' }),
              z
                .literal('blocks')
                .meta({ description: 'Returns information about cluster-level blocks.' }),
              z
                .literal('cluster_manager_node')
                .meta({
                  description: 'Returns information about the current cluster manager node.',
                }),
              z
                .literal('master_node')
                .meta({
                  description:
                    'The alias for `cluster_manager_node`. Deprecated, but maintained for backwards compatibility.',
                }),
              z.literal('metadata').meta({ description: 'Returns the cluster state metadata.' }),
              z
                .literal('nodes')
                .meta({ description: 'Returns information about nodes in the cluster.' }),
              z
                .literal('routing_nodes')
                .meta({ description: 'Returns the node-level shard allocations.' }),
              z
                .literal('routing_table')
                .meta({ description: 'Returns index-level shard allocations.' }),
              z.literal('version').meta({ description: 'Returns the cluster state version.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('_all').meta({ description: 'Returns all available metrics.' }),
                  z
                    .literal('blocks')
                    .meta({ description: 'Returns information about cluster-level blocks.' }),
                  z
                    .literal('cluster_manager_node')
                    .meta({
                      description: 'Returns information about the current cluster manager node.',
                    }),
                  z
                    .literal('master_node')
                    .meta({
                      description:
                        'The alias for `cluster_manager_node`. Deprecated, but maintained for backwards compatibility.',
                    }),
                  z
                    .literal('metadata')
                    .meta({ description: 'Returns the cluster state metadata.' }),
                  z
                    .literal('nodes')
                    .meta({ description: 'Returns information about nodes in the cluster.' }),
                  z
                    .literal('routing_nodes')
                    .meta({ description: 'Returns the node-level shard allocations.' }),
                  z
                    .literal('routing_table')
                    .meta({ description: 'Returns index-level shard allocations.' }),
                  z.literal('version').meta({ description: 'Returns the cluster state version.' }),
                ]),
              ),
            ),
          ])
          .exactOptional(),
        retry_failed: z.stringbool().exactOptional(),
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
        .object({
          commands: z
            .array(ClusterRerouteCommandSchema)
            .meta({
              description:
                'Defines the reroute commands to perform, either `move`, `cancel`, or `allocate`.',
            })
            .exactOptional(),
        })
        .meta({
          description: 'The definition of `commands` to perform (`move`, `cancel`, `allocate`)',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cluster/routing/awareness/:attribute/weights',
    describeRoute({
      operationId: 'cluster.get_weighted_routing.0',
      description: 'Fetches weighted shard routing weights.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-awareness/#example-getting-weights-for-all-zones',
      },
      responses: { '200': ClusterGetWeightedRouting200Response },
    }),
    validator(
      'param',
      z.object({
        attribute: z.string().meta({ description: 'The name of the awareness attribute.' }),
      }),
    ),
    validator(
      'query',
      z.object({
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
  .put(
    '/_cluster/routing/awareness/:attribute/weights',
    describeRoute({
      operationId: 'cluster.put_weighted_routing.0',
      description: 'Updates weighted shard routing weights.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-awareness/#example-weighted-round-robin-search',
      },
      responses: { '200': ClusterPutWeightedRouting200Response },
    }),
    validator(
      'param',
      z.object({
        attribute: z
          .string()
          .meta({ description: 'The name of awareness attribute, usually `zone`.' }),
      }),
    ),
    validator(
      'query',
      z.object({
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
    validator('json', z.intersection(ClusterWeightedRoutingWeightsBaseSchema, z.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_cluster/routing/awareness/weights',
    describeRoute({
      operationId: 'cluster.delete_weighted_routing.0',
      description: 'Delete weighted shard routing weights.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-awareness/#example-deleting-weights',
      },
      responses: { '200': ClusterDeleteWeightedRouting200Response },
    }),
    validator(
      'query',
      z.object({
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
    validator('json', z.object({ _version: CommonVersionNumberSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cluster/settings',
    describeRoute({
      operationId: 'cluster.get_settings.0',
      description: 'Returns cluster settings.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-settings/',
      },
      responses: { '200': ClusterGetSettings200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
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
  .put(
    '/_cluster/settings',
    describeRoute({
      operationId: 'cluster.put_settings.0',
      description: 'Updates the cluster settings.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cluster-settings/' },
      responses: { '200': ClusterPutSettings200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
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
        .object({
          persistent: z.record(z.string(), z.any()).exactOptional(),
          transient: z.record(z.string(), z.any()).exactOptional(),
        })
        .meta({ description: 'The cluster settings to update.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cluster/state',
    describeRoute({
      operationId: 'cluster.state.0',
      description: 'Returns comprehensive information about the state of the cluster.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': ClusterState200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        wait_for_metadata_version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        wait_for_timeout: CommonDurationSchema.exactOptional(),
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
    '/_cluster/state/:metric',
    describeRoute({
      operationId: 'cluster.state.1',
      description: 'Returns comprehensive information about the state of the cluster.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': ClusterState200Response },
    }),
    validator(
      'param',
      z.object({
        metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ClusterStateMetricSchema),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        wait_for_metadata_version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        wait_for_timeout: CommonDurationSchema.exactOptional(),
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
    '/_cluster/state/:metric/:index',
    describeRoute({
      operationId: 'cluster.state.2',
      description: 'Returns comprehensive information about the state of the cluster.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': ClusterState200Response },
    }),
    validator(
      'param',
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
        metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ClusterStateMetricSchema),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        wait_for_metadata_version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        wait_for_timeout: CommonDurationSchema.exactOptional(),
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
    '/_cluster/stats',
    describeRoute({
      operationId: 'cluster.stats.0',
      description: 'Returns a high-level overview of cluster statistics.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-stats/',
      },
      responses: { '200': ClusterStats200Response },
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
    '/_cluster/stats/:metric/:index_metric/nodes/:node_id',
    describeRoute({
      operationId: 'cluster.stats.3',
      description: 'Returns a high-level overview of cluster statistics.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-stats/',
      },
      responses: { '200': ClusterStats200Response },
    }),
    validator(
      'param',
      z.object({
        index_metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ClusterStatsIndexMetricSchema),
        ),
        metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ClusterStatsMetricSchema),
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
    '/_cluster/stats/:metric/nodes/:node_id',
    describeRoute({
      operationId: 'cluster.stats.2',
      description: 'Returns a high-level overview of cluster statistics.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-stats/',
      },
      responses: { '200': ClusterStats200Response },
    }),
    validator(
      'param',
      z.object({
        metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ClusterStatsMetricSchema),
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
    '/_cluster/stats/nodes/:node_id',
    describeRoute({
      operationId: 'cluster.stats.1',
      description: 'Returns a high-level overview of cluster statistics.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cluster-api/cluster-stats/',
      },
      responses: { '200': ClusterStats200Response },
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
  .post(
    '/_cluster/voting_config_exclusions',
    describeRoute({
      operationId: 'cluster.post_voting_config_exclusions.0',
      description:
        'Updates the cluster voting configuration by excluding certain node IDs or names.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': ClusterPostVotingConfigExclusions200Response },
    }),
    validator(
      'query',
      z.object({
        node_ids: z
          .union([
            CommonIdSchema.meta({ description: 'A single document ID.' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIdSchema.meta({ description: 'An array of document IDs.' })),
            ),
          ])
          .exactOptional(),
        node_names: z
          .union([
            CommonNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          })
          .exactOptional(),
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
  .delete(
    '/_cluster/voting_config_exclusions',
    describeRoute({
      operationId: 'cluster.delete_voting_config_exclusions.0',
      description: 'Clears any cluster voting configuration exclusions.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': ClusterDeleteVotingConfigExclusions200Response },
    }),
    validator(
      'query',
      z.object({
        wait_for_removal: z.stringbool().default(true).exactOptional(),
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
    '/_cluster/nodes/hotthreads',
    describeRoute({
      operationId: 'nodes.hot_threads.0_superseded',
      deprecated: true,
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
  .get(
    '/_cluster/nodes/:node_id/hotthreads',
    describeRoute({
      operationId: 'nodes.hot_threads.2_superseded',
      deprecated: true,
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
