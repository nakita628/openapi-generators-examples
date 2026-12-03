import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
} from '../components'

export const clusterHandler = new Hono()
  .get(
    '/_cluster/allocation/explain',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        awareness_attribute_name: z
          .string()
          .meta({ description: 'The name of the awareness attribute.' }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    '/_cluster/nodes/hot_threads',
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
    '/_cluster/pending_tasks',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        attribute: z.string().meta({ description: 'The name of the awareness attribute.' }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        attribute: z
          .string()
          .meta({ description: 'The name of awareness attribute, usually `zone`.' }),
      }),
    ),
    sValidator(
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
    sValidator('json', z.intersection(ClusterWeightedRoutingWeightsBaseSchema, z.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_cluster/routing/awareness/weights',
    sValidator(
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
    sValidator('json', z.object({ _version: CommonVersionNumberSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cluster/settings',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        metric: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ClusterStateMetricSchema),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    '/_cluster/stats/:metric/:index_metric/nodes/:node_id',
    sValidator(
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
    '/_cluster/stats/:metric/nodes/:node_id',
    sValidator(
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
    '/_cluster/stats/nodes/:node_id',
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
    sValidator(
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
    sValidator(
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
    '/_cluster/nodes/:node_id/hotthreads',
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
