import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TypesDurationSchema,
  TypesFieldSchema,
  TypesNodeIdSchema,
  TypesCommonStatsFlagSchema,
  TypesThreadTypeSchema,
  TypesThreadSortOrderSchema,
  NodesInfoNodesInfoMetricSchema,
  TypesPasswordSchema,
  NodesStatsNodeStatsMetricSchema,
  TypesNodeStatsLevelSchema,
  NodesUsageNodesUsageMetricSchema,
} from '../components'

export const nodesHandler = new Hono()
  .delete(
    '/_nodes/:node_id/_repositories_metering/:max_archive_version',
    sValidator(
      'param',
      v.object({
        node_id: v.union([
          TypesNodeIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNodeIdSchema),
          ),
        ]),
        max_archive_version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/_repositories_metering',
    sValidator(
      'param',
      v.object({
        node_id: v.union([
          TypesNodeIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNodeIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/hot_threads',
    sValidator(
      'query',
      v.object({
        ignore_idle_threads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        interval: v.optional(TypesDurationSchema, '500ms'),
        snapshots: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        threads: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '3',
          ),
          v.metadata({ default: 3 }),
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
        type: v.optional(TypesThreadTypeSchema, 'cpu'),
        sort: v.optional(TypesThreadSortOrderSchema, 'total'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/hot_threads',
    sValidator(
      'param',
      v.object({
        node_id: v.union([
          TypesNodeIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNodeIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        ignore_idle_threads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        interval: v.optional(TypesDurationSchema, '500ms'),
        snapshots: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        threads: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '3',
          ),
          v.metadata({ default: 3 }),
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
        type: v.optional(TypesThreadTypeSchema, 'cpu'),
        sort: v.optional(TypesThreadSortOrderSchema, 'total'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes',
    sValidator(
      'query',
      v.object({
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id',
    sValidator(
      'param',
      v.object({
        node_id: v.union([
          TypesNodeIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNodeIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:metric',
    sValidator(
      'param',
      v.object({
        metric: v.union([
          NodesInfoNodesInfoMetricSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NodesInfoNodesInfoMetricSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/:metric',
    sValidator(
      'param',
      v.object({
        node_id: v.union([
          TypesNodeIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNodeIdSchema),
          ),
        ]),
        metric: v.union([
          NodesInfoNodesInfoMetricSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NodesInfoNodesInfoMetricSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_nodes/reload_secure_settings',
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.partial(
        v.object({
          secure_settings_password: v.pipe(
            TypesPasswordSchema,
            v.description('The password for the Elasticsearch keystore.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_nodes/:node_id/reload_secure_settings',
    sValidator(
      'param',
      v.object({
        node_id: v.union([
          TypesNodeIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNodeIdSchema),
          ),
        ]),
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.partial(
        v.object({
          secure_settings_password: v.pipe(
            TypesPasswordSchema,
            v.description('The password for the Elasticsearch keystore.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/stats',
    sValidator(
      'query',
      v.object({
        completion_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        fielddata_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        groups: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_segment_file_sizes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        level: v.optional(TypesNodeStatsLevelSchema, 'node'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include_unloaded_segments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/stats',
    sValidator(
      'param',
      v.object({
        node_id: v.union([
          TypesNodeIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNodeIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        completion_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        fielddata_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        groups: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_segment_file_sizes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        level: v.optional(TypesNodeStatsLevelSchema, 'node'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include_unloaded_segments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/stats/:metric',
    sValidator(
      'param',
      v.object({
        metric: v.union([
          NodesStatsNodeStatsMetricSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NodesStatsNodeStatsMetricSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        completion_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        fielddata_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        groups: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_segment_file_sizes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        level: v.optional(TypesNodeStatsLevelSchema, 'node'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include_unloaded_segments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/stats/:metric',
    sValidator(
      'param',
      v.object({
        node_id: v.union([
          TypesNodeIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNodeIdSchema),
          ),
        ]),
        metric: v.union([
          NodesStatsNodeStatsMetricSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NodesStatsNodeStatsMetricSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        completion_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        fielddata_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        groups: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_segment_file_sizes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        level: v.optional(TypesNodeStatsLevelSchema, 'node'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include_unloaded_segments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/stats/:metric/:index_metric',
    sValidator(
      'param',
      v.object({
        metric: v.union([
          NodesStatsNodeStatsMetricSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NodesStatsNodeStatsMetricSchema),
          ),
        ]),
        index_metric: v.union([
          TypesCommonStatsFlagSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesCommonStatsFlagSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        completion_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        fielddata_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        groups: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_segment_file_sizes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        level: v.optional(TypesNodeStatsLevelSchema, 'node'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include_unloaded_segments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/stats/:metric/:index_metric',
    sValidator(
      'param',
      v.object({
        node_id: v.union([
          TypesNodeIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNodeIdSchema),
          ),
        ]),
        metric: v.union([
          NodesStatsNodeStatsMetricSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NodesStatsNodeStatsMetricSchema),
          ),
        ]),
        index_metric: v.union([
          TypesCommonStatsFlagSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesCommonStatsFlagSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        completion_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        fielddata_fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        fields: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        groups: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_segment_file_sizes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        level: v.optional(TypesNodeStatsLevelSchema, 'node'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include_unloaded_segments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/usage',
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/usage',
    sValidator(
      'param',
      v.object({
        node_id: v.union([
          TypesNodeIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNodeIdSchema),
          ),
        ]),
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/usage/:metric',
    sValidator(
      'param',
      v.object({
        metric: v.union([
          NodesUsageNodesUsageMetricSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NodesUsageNodesUsageMetricSchema),
          ),
        ]),
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_nodes/:node_id/usage/:metric',
    sValidator(
      'param',
      v.object({
        node_id: v.union([
          TypesNodeIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNodeIdSchema),
          ),
        ]),
        metric: v.union([
          NodesUsageNodesUsageMetricSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NodesUsageNodesUsageMetricSchema),
          ),
        ]),
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
