import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TypesDurationSchema,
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
      type({
        node_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNodeIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNodeIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        max_archive_version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
      type({
        node_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNodeIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNodeIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        'ignore_idle_threads?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'interval?': TypesDurationSchema,
        'snapshots?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'threads?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': TypesDurationSchema,
        'type?': TypesThreadTypeSchema,
        'sort?': TypesThreadSortOrderSchema,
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
      type({
        node_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNodeIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNodeIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'ignore_idle_threads?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'interval?': TypesDurationSchema,
        'snapshots?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'threads?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': TypesDurationSchema,
        'type?': TypesThreadTypeSchema,
        'sort?': TypesThreadSortOrderSchema,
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
      type({
        'flat_settings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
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
      type({
        node_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNodeIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNodeIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'flat_settings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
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
      type({
        metric: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            NodesInfoNodesInfoMetricSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(NodesInfoNodesInfoMetricSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'flat_settings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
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
      type({
        node_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNodeIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNodeIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        metric: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            NodesInfoNodesInfoMetricSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(NodesInfoNodesInfoMetricSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'flat_settings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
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
    validator('query', type({ 'timeout?': TypesDurationSchema })),
    validator(
      'json',
      type({
        'secure_settings_password?': TypesPasswordSchema.describe(
          'The password for the Elasticsearch keystore.',
        ),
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
      type({
        node_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNodeIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNodeIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator('query', type({ 'timeout?': TypesDurationSchema })),
    validator(
      'json',
      type({
        'secure_settings_password?': TypesPasswordSchema.describe(
          'The password for the Elasticsearch keystore.',
        ),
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
      type({
        'completion_fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fielddata_fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_segment_file_sizes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'level?': TypesNodeStatsLevelSchema,
        'timeout?': TypesDurationSchema,
        'types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include_unloaded_segments?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        node_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNodeIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNodeIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'completion_fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fielddata_fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_segment_file_sizes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'level?': TypesNodeStatsLevelSchema,
        'timeout?': TypesDurationSchema,
        'types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include_unloaded_segments?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        metric: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            NodesStatsNodeStatsMetricSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(NodesStatsNodeStatsMetricSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'completion_fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fielddata_fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_segment_file_sizes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'level?': TypesNodeStatsLevelSchema,
        'timeout?': TypesDurationSchema,
        'types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include_unloaded_segments?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        node_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNodeIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNodeIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        metric: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            NodesStatsNodeStatsMetricSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(NodesStatsNodeStatsMetricSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'completion_fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fielddata_fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_segment_file_sizes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'level?': TypesNodeStatsLevelSchema,
        'timeout?': TypesDurationSchema,
        'types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include_unloaded_segments?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        metric: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            NodesStatsNodeStatsMetricSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(NodesStatsNodeStatsMetricSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        index_metric: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesCommonStatsFlagSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesCommonStatsFlagSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'completion_fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fielddata_fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_segment_file_sizes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'level?': TypesNodeStatsLevelSchema,
        'timeout?': TypesDurationSchema,
        'types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include_unloaded_segments?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        node_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNodeIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNodeIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        metric: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            NodesStatsNodeStatsMetricSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(NodesStatsNodeStatsMetricSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        index_metric: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesCommonStatsFlagSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesCommonStatsFlagSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'completion_fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fielddata_fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_segment_file_sizes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'level?': TypesNodeStatsLevelSchema,
        'timeout?': TypesDurationSchema,
        'types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include_unloaded_segments?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    validator('query', type({ 'timeout?': TypesDurationSchema })),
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
      type({
        node_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNodeIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNodeIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator('query', type({ 'timeout?': TypesDurationSchema })),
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
      type({
        metric: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            NodesUsageNodesUsageMetricSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(NodesUsageNodesUsageMetricSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator('query', type({ 'timeout?': TypesDurationSchema })),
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
      type({
        node_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNodeIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNodeIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        metric: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            NodesUsageNodesUsageMetricSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(NodesUsageNodesUsageMetricSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator('query', type({ 'timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
