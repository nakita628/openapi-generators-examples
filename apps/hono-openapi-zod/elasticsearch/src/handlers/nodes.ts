import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesFieldSchema,
  TypesNodeIdSchema,
  TypesCommonStatsFlagSchema,
  NodesClearRepositoriesMeteringArchiveResponseBaseSchema,
  NodesGetRepositoriesMeteringInfoResponseBaseSchema,
  TypesThreadTypeSchema,
  TypesThreadSortOrderSchema,
  NodesInfoNodesInfoMetricSchema,
  TypesPasswordSchema,
  NodesStatsNodeStatsMetricSchema,
  TypesNodeStatsLevelSchema,
  NodesUsageNodesUsageMetricSchema,
  NodesHotThreads200Response,
  NodesInfo200Response,
  NodesReloadSecureSettings200Response,
  NodesStats200Response,
  NodesUsage200Response,
} from '../components'

export const nodesHandler = new Hono()
  .delete(
    '/_nodes/:node_id/_repositories_metering/:max_archive_version',
    describeRoute({
      tags: ['cluster'],
      summary: 'Clear the archived repositories metering',
      description:
        'Clear the archived repositories metering information in the cluster.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-clear-repositories-metering-archive',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(NodesClearRepositoriesMeteringArchiveResponseBaseSchema),
            },
          },
        },
      },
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
        max_archive_version: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/_repositories_metering',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get cluster repositories metering',
      description:
        'Get repositories metering information for a cluster.\nThis API exposes monotonically non-decreasing counters and it is expected that clients would durably store the information needed to compute aggregations over a period of time.\nAdditionally, the information exposed by this API is volatile, meaning that it will not be present after node restarts.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-get-repositories-metering-info',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(NodesGetRepositoriesMeteringInfoResponseBaseSchema),
            },
          },
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/hot_threads',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get the hot threads for nodes',
      description:
        'Get a breakdown of the hot threads on each selected node in the cluster.\nThe output is plain text with a breakdown of the top hot threads for each node.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-hot-threads',
      responses: { '200': NodesHotThreads200Response },
    }),
    validator(
      'query',
      z.object({
        ignore_idle_threads: z.stringbool().default(true).exactOptional(),
        interval: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('500ms')
          .exactOptional(),
        snapshots: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10)
          .exactOptional(),
        threads: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(3)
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
        type: TypesThreadTypeSchema.default('cpu').exactOptional(),
        sort: TypesThreadSortOrderSchema.default('total').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/hot_threads',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get the hot threads for nodes',
      description:
        'Get a breakdown of the hot threads on each selected node in the cluster.\nThe output is plain text with a breakdown of the top hot threads for each node.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-hot-threads-1',
      responses: { '200': NodesHotThreads200Response },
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
        ignore_idle_threads: z.stringbool().default(true).exactOptional(),
        interval: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('500ms')
          .exactOptional(),
        snapshots: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10)
          .exactOptional(),
        threads: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(3)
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
        type: TypesThreadTypeSchema.default('cpu').exactOptional(),
        sort: TypesThreadSortOrderSchema.default('total').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get node information',
      description:
        'By default, the API returns all attributes and core settings for cluster nodes.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-info',
      responses: { '200': NodesInfo200Response },
    }),
    validator(
      'query',
      z.object({
        flat_settings: z.stringbool().default(false).exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get node information',
      description:
        'By default, the API returns all attributes and core settings for cluster nodes.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-info-1',
      responses: { '200': NodesInfo200Response },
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
        flat_settings: z.stringbool().default(false).exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:metric',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get node information',
      description:
        'By default, the API returns all attributes and core settings for cluster nodes.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-info-2',
      responses: { '200': NodesInfo200Response },
    }),
    validator(
      'param',
      z.object({
        metric: z.union([
          NodesInfoNodesInfoMetricSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesInfoNodesInfoMetricSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        flat_settings: z.stringbool().default(false).exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/:metric',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get node information',
      description:
        'By default, the API returns all attributes and core settings for cluster nodes.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-info-3',
      responses: { '200': NodesInfo200Response },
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
        metric: z.union([
          NodesInfoNodesInfoMetricSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesInfoNodesInfoMetricSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        flat_settings: z.stringbool().default(false).exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_nodes/reload_secure_settings',
    describeRoute({
      tags: ['cluster'],
      summary: 'Reload the keystore on nodes in the cluster',
      description:
        'Secure settings are stored in an on-disk keystore. Certain of these settings are reloadable.\nThat is, you can change them on disk and reload them without restarting any nodes in the cluster.\nWhen you have updated reloadable secure settings in your keystore, you can use this API to reload those settings on each node.\n\nWhen the Elasticsearch keystore is password protected and not simply obfuscated, you must provide the password for the keystore when you reload the secure settings.\nReloading the settings for the whole cluster assumes that the keystores for all nodes are protected with the same password; this method is allowed only when inter-node communications are encrypted.\nAlternatively, you can reload the secure settings on each node by locally accessing the API and passing the node-specific Elasticsearch keystore password.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'nodes-reload-secure-settings',
      responses: { '200': NodesReloadSecureSettings200Response },
    }),
    validator(
      'query',
      z.object({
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
      }),
    ),
    validator(
      'json',
      z.object({
        secure_settings_password: TypesPasswordSchema.meta({
          description: 'The password for the Elasticsearch keystore.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_nodes/:node_id/reload_secure_settings',
    describeRoute({
      tags: ['cluster'],
      summary: 'Reload the keystore on nodes in the cluster',
      description:
        'Secure settings are stored in an on-disk keystore. Certain of these settings are reloadable.\nThat is, you can change them on disk and reload them without restarting any nodes in the cluster.\nWhen you have updated reloadable secure settings in your keystore, you can use this API to reload those settings on each node.\n\nWhen the Elasticsearch keystore is password protected and not simply obfuscated, you must provide the password for the keystore when you reload the secure settings.\nReloading the settings for the whole cluster assumes that the keystores for all nodes are protected with the same password; this method is allowed only when inter-node communications are encrypted.\nAlternatively, you can reload the secure settings on each node by locally accessing the API and passing the node-specific Elasticsearch keystore password.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'nodes-reload-secure-settings-1',
      responses: { '200': NodesReloadSecureSettings200Response },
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
      }),
    ),
    validator(
      'json',
      z.object({
        secure_settings_password: TypesPasswordSchema.meta({
          description: 'The password for the Elasticsearch keystore.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/stats',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get node statistics',
      description:
        'Get statistics for nodes in a cluster.\nBy default, all stats are returned. You can limit the returned information by using metrics.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-stats',
      responses: { '200': NodesStats200Response },
    }),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fielddata_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        groups: z.stringbool().exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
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
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/stats',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get node statistics',
      description:
        'Get statistics for nodes in a cluster.\nBy default, all stats are returned. You can limit the returned information by using metrics.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-stats-1',
      responses: { '200': NodesStats200Response },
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
        completion_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fielddata_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        groups: z.stringbool().exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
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
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/stats/:metric',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get node statistics',
      description:
        'Get statistics for nodes in a cluster.\nBy default, all stats are returned. You can limit the returned information by using metrics.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-stats-2',
      responses: { '200': NodesStats200Response },
    }),
    validator(
      'param',
      z.object({
        metric: z.union([
          NodesStatsNodeStatsMetricSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesStatsNodeStatsMetricSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fielddata_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        groups: z.stringbool().exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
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
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/stats/:metric',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get node statistics',
      description:
        'Get statistics for nodes in a cluster.\nBy default, all stats are returned. You can limit the returned information by using metrics.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-stats-3',
      responses: { '200': NodesStats200Response },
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
        metric: z.union([
          NodesStatsNodeStatsMetricSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesStatsNodeStatsMetricSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fielddata_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        groups: z.stringbool().exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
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
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/stats/:metric/:index_metric',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get node statistics',
      description:
        'Get statistics for nodes in a cluster.\nBy default, all stats are returned. You can limit the returned information by using metrics.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-stats-4',
      responses: { '200': NodesStats200Response },
    }),
    validator(
      'param',
      z.object({
        metric: z.union([
          NodesStatsNodeStatsMetricSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesStatsNodeStatsMetricSchema),
          ),
        ]),
        index_metric: z.union([
          TypesCommonStatsFlagSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesCommonStatsFlagSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fielddata_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        groups: z.stringbool().exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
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
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/stats/:metric/:index_metric',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get node statistics',
      description:
        'Get statistics for nodes in a cluster.\nBy default, all stats are returned. You can limit the returned information by using metrics.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-stats-5',
      responses: { '200': NodesStats200Response },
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
        metric: z.union([
          NodesStatsNodeStatsMetricSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesStatsNodeStatsMetricSchema),
          ),
        ]),
        index_metric: z.union([
          TypesCommonStatsFlagSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesCommonStatsFlagSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fielddata_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        groups: z.stringbool().exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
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
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/usage',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get feature usage information',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-usage',
      responses: { '200': NodesUsage200Response },
    }),
    validator(
      'query',
      z.object({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/usage',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get feature usage information',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-usage-1',
      responses: { '200': NodesUsage200Response },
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/usage/:metric',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get feature usage information',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-usage-2',
      responses: { '200': NodesUsage200Response },
    }),
    validator(
      'param',
      z.object({
        metric: z.union([
          NodesUsageNodesUsageMetricSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesUsageNodesUsageMetricSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/usage/:metric',
    describeRoute({
      tags: ['cluster'],
      summary: 'Get feature usage information',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
      operationId: 'nodes-usage-3',
      responses: { '200': NodesUsage200Response },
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
        metric: z.union([
          NodesUsageNodesUsageMetricSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesUsageNodesUsageMetricSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
