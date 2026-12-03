import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AssetStateStoreBodySchema,
  BackfillPostBodySchema,
  BulkBodyBulkDAGBodySchema,
  BulkBodyBulkDAGRunBodySchema,
  BulkBodyBulkTaskInstanceBodySchema,
  BulkBodyConnectionBodySchema,
  BulkBodyPoolBodySchema,
  BulkBodyVariableBodySchema,
  BulkDAGRunClearBodySchema,
  ClearPartitionsBodySchema,
  ClearTaskInstancesBodySchema,
  ConnectionBodySchema,
  ConnectionTestRequestBodySchema,
  CreateAssetEventsBodySchema,
  DAGPatchBodySchema,
  DAGRunClearBodySchema,
  DAGRunPatchBodySchema,
  DAGRunsBatchBodySchema,
  DagRunStateSchema,
  DagWarningTypeSchema,
  MaterializeAssetBodySchema,
  PatchTaskInstanceBodySchema,
  PoolBodySchema,
  PoolPatchBodySchema,
  TaskInstancesBatchBodySchema,
  TaskStateStoreBodySchema,
  TaskStateStorePatchBodySchema,
  TriggerDAGRunPostBodySchema,
  TriggerKindSchema,
  TriggerStatusSchema,
  UpdateHITLDetailPayloadSchema,
  VariableBodySchema,
  XComCreateBodySchema,
  XComUpdateBodySchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v2/assets',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        uri: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Exact-match filter on the full asset URI. Compiles to an indexed equality comparison (``uri = ...``). Repeat the parameter (``?uri=a&uri=b``) to match multiple assets.',
          })
          .exactOptional(),
        uri_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `uri_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        uri_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        trigger_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: "Return only the assets this trigger's watchers watch." })
              .nullable(),
          )
          .exactOptional(),
        only_active: z.stringbool().default(true).exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name, uri, created_at, updated_at`',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/assets/aliases',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name`',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/assets/aliases/:asset_alias_id',
    sValidator(
      'param',
      z.object({
        asset_alias_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/assets/events',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['timestamp'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `source_task_id, source_dag_id, source_run_id, source_map_index, timestamp`',
          })
          .exactOptional(),
        asset_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        trigger_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: "Return only the events of the assets this trigger's watchers watch.",
              })
              .nullable(),
          )
          .exactOptional(),
        source_dag_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        source_task_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        source_task_instance_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        source_run_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        source_map_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        partition_key: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        partition_key_regexp_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter results by matching this regular expression against the field value.',
          })
          .exactOptional(),
        name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        extra: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Filter by JSON key-value pairs. Repeat for multiple conditions (AND logic). Format: key=value (e.g. extra=region=us&extra=env=prod).',
          })
          .exactOptional(),
        timestamp_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        timestamp_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        timestamp_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        timestamp_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/assets/events', sValidator('json', CreateAssetEventsBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/assets/:asset_id/materialize',
    sValidator(
      'param',
      z.object({
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', MaterializeAssetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/assets/:asset_id/queuedEvents',
    sValidator(
      'param',
      z.object({
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        before: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/assets/:asset_id/queuedEvents',
    sValidator(
      'param',
      z.object({
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        before: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        partition_key: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/assets/:asset_id',
    sValidator(
      'param',
      z.object({
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/assets/queuedEvents',
    sValidator('param', z.object({ dag_id: z.string() })),
    sValidator(
      'query',
      z.object({
        before: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dags/:dag_id/assets/queuedEvents',
    sValidator('param', z.object({ dag_id: z.string() })),
    sValidator(
      'query',
      z.object({
        before: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        partition_key: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/assets/:asset_id/queuedEvents',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        before: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dags/:dag_id/assets/:asset_id/queuedEvents',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        before: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        partition_key: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/backfills',
    sValidator(
      'query',
      z.object({
        dag_id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id`',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/backfills', sValidator('json', BackfillPostBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/backfills/:backfill_id',
    sValidator(
      'param',
      z.object({
        backfill_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/backfills/:backfill_id/dag_runs',
    sValidator(
      'param',
      z.object({
        backfill_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['sort_ordinal'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, sort_ordinal`',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/backfills/:backfill_id/pause',
    sValidator(
      'param',
      z.object({
        backfill_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/backfills/:backfill_id/unpause',
    sValidator(
      'param',
      z.object({
        backfill_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/backfills/:backfill_id/cancel',
    sValidator(
      'param',
      z.object({
        backfill_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/backfills/dry_run', sValidator('json', BackfillPostBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/connections/:connection_id',
    sValidator('param', z.object({ connection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/connections/:connection_id',
    sValidator('param', z.object({ connection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/connections/:connection_id',
    sValidator('param', z.object({ connection_id: z.string() })),
    sValidator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', ConnectionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/connections/enqueue-test',
    sValidator('header', z.object({ 'airflow-connection-test-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/connections/enqueue-test',
    sValidator('json', ConnectionTestRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/connections',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `conn_id, conn_type, description, host, port, id, team_name, connection_id`',
          })
          .exactOptional(),
        connection_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `connection_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        connection_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/connections', sValidator('json', ConnectionBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/v2/connections', sValidator('json', BulkBodyConnectionBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v2/connections/test', sValidator('json', ConnectionBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v2/connections/defaults', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id',
    sValidator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id',
    sValidator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id',
    sValidator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    sValidator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', DAGRunPatchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns',
    sValidator('param', z.object({ dag_id: z.string() })),
    sValidator(
      'query',
      z.object({
        partition_date_gte: z
          .union([z.iso.date(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Inclusive lower bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. Runs from the start of this day onwards match.",
          })
          .exactOptional(),
        partition_date_lte: z
          .union([z.iso.date(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Inclusive upper bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. The whole day is included: runs up to the end of this day match.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        run_after_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        duration_gte: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_gt: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_lte: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_lt: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        updated_at_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        conf_contains: z.string().exactOptional(),
        run_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        dag_version: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        bundle_version: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags_match_mode: z
          .union([
            z.enum(['any', 'all']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, dag_id, run_id, logical_date, partition_date, run_after, start_date, end_date, updated_at, conf, duration, dag_run_id`',
          })
          .exactOptional(),
        run_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        triggering_user_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `triggering_user_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        triggering_user_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        partition_key_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Here `|` is matched literally, not as OR. Slower than `partition_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        partition_key_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. Here `|` is matched literally, not as OR. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        consuming_asset_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match against the consuming asset name or URI. Unlike the wildcard `*_pattern` parameters, `%` and `_` are matched literally, `|` is not an OR separator, and `~` does not match everything.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns',
    sValidator('param', z.object({ dag_id: z.any() })),
    sValidator('json', TriggerDAGRunPostBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns',
    sValidator('param', z.object({ dag_id: z.string() })),
    sValidator('json', BulkBodyBulkDAGRunBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/upstreamAssetEvents',
    sValidator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/clear',
    sValidator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    sValidator('json', DAGRunClearBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/wait',
    sValidator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    sValidator(
      'query',
      z.object({
        interval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().gt(0),
          )
          .meta({ description: 'Seconds to wait between dag run state checks' }),
        result: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Collect result XCom from task. Can be set multiple times. If unset, return value of the return task as specified in the dag (in present) is returned by default.',
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns/list',
    sValidator('param', z.object({ dag_id: z.literal('~') })),
    sValidator('json', DAGRunsBatchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/clearDagRuns',
    sValidator('param', z.object({ dag_id: z.string() })),
    sValidator('json', BulkDAGRunClearBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/clearPartitions',
    sValidator('param', z.object({ dag_id: z.string() })),
    sValidator('json', ClearPartitionsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dagSources/:dag_id',
    sValidator('param', z.object({ dag_id: z.string() })),
    sValidator(
      'query',
      z.object({
        version_number: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.enum(['application/json', 'text/plain', '*/*']).default('*/*').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dagBundles',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['name'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name, version, last_refreshed, active`',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dagBundles/:bundle_name',
    sValidator('param', z.object({ bundle_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dagBundles/:bundle_name/files',
    sValidator('param', z.object({ bundle_name: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dagStats',
    sValidator(
      'query',
      z.object({
        dag_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/config',
    sValidator(
      'query',
      z.object({
        section: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.enum(['application/json', 'text/plain', '*/*']).default('*/*').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/config/section/:section/option/:option',
    sValidator('param', z.object({ section: z.string(), option: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.enum(['application/json', 'text/plain', '*/*']).default('*/*').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dagWarnings',
    sValidator(
      'query',
      z.object({
        dag_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        warning_type: z
          .union([
            DagWarningTypeSchema,
            z
              .string()
              .regex(/^[a-z][a-z0-9_]*:[a-z0-9_.\-]+$/)
              .max(50),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['dag_id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, warning_type, message, timestamp`',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags',
    sValidator(
      'query',
      z.object({
        is_scheduled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Filter Dags by whether their timetable can create scheduled runs.',
              })
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags_match_mode: z
          .union([
            z.enum(['any', 'all']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        owners: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_display_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_display_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        exclude_stale: z.stringbool().default(true).exactOptional(),
        paused: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        has_import_errors: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter Dags by having import errors. Only Dags that have been successfully loaded before will be returned.',
              })
              .nullable(),
          )
          .exactOptional(),
        last_dag_run_state: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                DagRunStateSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        bundle_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        bundle_version: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        has_asset_schedule: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter Dags with asset-based scheduling' })
              .nullable(),
          )
          .exactOptional(),
        asset_dependency: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter Dags by asset dependency (name or URI)' })
          .exactOptional(),
        dag_run_start_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_start_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_start_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_start_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_end_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_end_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_end_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_end_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['dag_id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, dag_display_name, next_dagrun, last_run_state, last_run_start_date`',
          })
          .exactOptional(),
        is_favorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        timetable_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags',
    sValidator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags_match_mode: z
          .union([
            z.enum(['any', 'all']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        owners: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        exclude_stale: z.stringbool().default(true).exactOptional(),
        paused: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', DAGPatchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/dags/:dag_id', sValidator('param', z.object({ dag_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v2/dags/:dag_id', sValidator('param', z.object({ dag_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/v2/dags/:dag_id',
    sValidator('param', z.object({ dag_id: z.string() })),
    sValidator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', DAGPatchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/details',
    sValidator('param', z.object({ dag_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/api/v2/dags/bulk', sValidator('json', BulkBodyBulkDAGBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/dags/:dag_id/favorite',
    sValidator('param', z.object({ dag_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/unfavorite',
    sValidator('param', z.object({ dag_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/eventLogs/:event_log_id',
    sValidator(
      'param',
      z.object({
        event_log_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/eventLogs',
    sValidator(
      'query',
      z.object({
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dttm, dag_id, task_id, run_id, event, logical_date, owner, owner_display_name, extra, when, event_log_id`',
          })
          .exactOptional(),
        dag_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        task_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        task_instance_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        run_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        map_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        try_number: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        owner: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        event: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        excluded_events: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        included_events: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        before: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        owner_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        owner_display_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        event_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `event_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        owner_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        owner_display_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        event_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/links',
    sValidator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        try_number: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/importErrors/:import_error_id',
    sValidator(
      'param',
      z.object({
        import_error_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/importErrors',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, timestamp, filename, source_reference, bundle_name, stacktrace, import_error_id`',
          })
          .exactOptional(),
        filename_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `filename_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        filename_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        filename: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Exact filename match. Returns only the import error for this specific file path.',
          })
          .exactOptional(),
        bundle_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Exact bundle name match. Returns only import errors from this specific bundle.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/jobs',
    sValidator(
      'query',
      z.object({
        start_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dag_id, state, job_type, start_date, end_date, latest_heartbeat, executor_class, hostname, unixname`',
          })
          .exactOptional(),
        job_state: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        dag_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        job_type: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        hostname: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        executor_class: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        is_alive: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/plugins',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/plugins/importErrors', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/pools/:pool_name',
    sValidator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/pools/:pool_name',
    sValidator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/pools/:pool_name',
    sValidator('param', z.object({ pool_name: z.string() })),
    sValidator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', PoolPatchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/pools',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, pool, name`',
          })
          .exactOptional(),
        pool_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        pool_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/pools', sValidator('json', PoolBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/v2/pools', sValidator('json', BulkBodyPoolBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/providers',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/providers/:provider_name',
    sValidator('param', z.object({ provider_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/assets/:asset_id/state-store',
    sValidator(
      'param',
      z.object({
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/assets/:asset_id/state-store',
    sValidator(
      'param',
      z.object({
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/assets/:asset_id/state-store/:key',
    sValidator(
      'param',
      z.object({
        key: z.string(),
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/assets/:asset_id/state-store/:key',
    sValidator(
      'param',
      z.object({
        key: z.string(),
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', AssetStateStoreBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/assets/:asset_id/state-store/:key',
    sValidator(
      'param',
      z.object({
        key: z.string(),
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store',
    sValidator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        include_reserved: z
          .stringbool()
          .default(false)
          .meta({ description: 'Include keys starting with ``__airflow_``, which Airflow writes.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store',
    sValidator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        all_map_indices: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store/:key',
    sValidator(
      'param',
      z.object({
        key: z.string(),
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store/:key',
    sValidator(
      'param',
      z.object({
        key: z.string(),
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', TaskStateStoreBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store/:key',
    sValidator(
      'param',
      z.object({
        key: z.string(),
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store/:key',
    sValidator(
      'param',
      z.object({
        key: z.string(),
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', TaskStateStorePatchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        task_id: z.string(),
        dag_run_id: z.string(),
        xcom_key: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        deserialize: z.stringbool().default(false).exactOptional(),
        stringify: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        task_id: z.string(),
        dag_run_id: z.string(),
        xcom_key: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        task_id: z.string(),
        dag_run_id: z.string(),
        xcom_key: z.string(),
      }),
    ),
    sValidator('json', XComUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries',
    sValidator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        xcom_key: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        map_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        exclude_internal_keys: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Leave out XComs whose keys Airflow reserves for itself, such as loop decision reasons and cross-Dag clear targets.',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        xcom_key_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `xcom_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        xcom_key_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_display_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_display_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        map_index_filter: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        logical_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['dag_id', 'task_id', 'run_id', 'region_id', 'region_index', 'key'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, dag_id, run_id, task_id, map_index, region_id, region_index, timestamp, run_after`',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries',
    sValidator(
      'param',
      z.object({ dag_id: z.string(), task_id: z.string(), dag_run_id: z.string() }),
    ),
    sValidator('json', XComCreateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    sValidator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    sValidator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    sValidator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', PatchTaskInstanceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/listMapped',
    sValidator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        run_after_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        duration_gte: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_gt: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_lte: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_lt: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pool: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pool_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        pool_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        queue: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queue_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        queue_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        executor: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        version_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        try_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        operator: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        operator_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        operator_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        map_index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        rendered_map_index_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        rendered_map_index_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['map_index'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/dependencies',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/dependencies',
    sValidator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/tries',
    sValidator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/tries',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', PatchTaskInstanceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances',
    sValidator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    sValidator(
      'query',
      z.object({
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        loop_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Task group id of a loop; matches every instance it produced.' })
          .exactOptional(),
        iteration: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Narrow ``loop_id`` to a single pass of that loop. Iterations count from one.',
              })
              .nullable(),
          )
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
          })
          .exactOptional(),
        task_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        run_after_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        duration_gte: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_gt: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_lte: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_lt: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        task_display_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_display_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive prefix match on task display name (`_task_display_property_value` else `task_id`). Index-friendly alternative to `task_display_name_pattern`; on large databases combine with `dag_id_prefix_pattern` (or a specific Dag in the path) so composite indexes apply. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_group_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter by exact task group ID. Returns all tasks within the specified task group.',
          })
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pool: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pool_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        pool_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        queue: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queue_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        queue_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        executor: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        version_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        try_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        operator: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        operator_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        operator_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        map_index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        rendered_map_index_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        rendered_map_index_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['map_index'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances',
    sValidator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    sValidator('json', BulkBodyBulkTaskInstanceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/list',
    sValidator('param', z.object({ dag_id: z.literal('~'), dag_run_id: z.literal('~') })),
    sValidator('json', TaskInstancesBatchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/tries/:task_try_number',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        task_try_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/tries/:task_try_number',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        task_try_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/clearTaskInstances',
    sValidator('param', z.object({ dag_id: z.string() })),
    sValidator('json', ClearTaskInstancesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskGroupInstances/:group_id',
    sValidator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), group_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', PatchTaskInstanceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskGroupInstances/:group_id/dry_run',
    sValidator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), group_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', PatchTaskInstanceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/dry_run',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', PatchTaskInstanceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/dry_run',
    sValidator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', PatchTaskInstanceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/tasks',
    sValidator('param', z.object({ dag_id: z.string() })),
    sValidator('query', z.object({ order_by: z.string().default('task_id').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/tasks/:task_id',
    sValidator('param', z.object({ dag_id: z.string(), task_id: z.any() })),
    sValidator(
      'query',
      z.object({
        version_number: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, created_date, consecutive_failures, last_failed_at, last_event_at`',
          })
          .exactOptional(),
        kind: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TriggerKindSchema),
          )
          .meta({ description: 'Return only triggers of these kinds.' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TriggerStatusSchema),
          )
          .meta({ description: 'Return only triggers with one of these statuses.' })
          .exactOptional(),
        triggerer_hostname: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Return only the triggers assigned to the triggerer on this host.' })
          .exactOptional(),
        dag_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: "Return only the triggers of this Dag's task instances and callbacks.",
          })
          .exactOptional(),
        asset_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: "Return only the triggers of this asset's watchers." })
              .nullable(),
          )
          .exactOptional(),
        scheduled_dag_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Return only the triggers of watchers on assets this Dag is scheduled on, directly or by an asset name or URI reference.',
          })
          .exactOptional(),
        teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Return only the triggers of these teams.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/:trigger_id',
    sValidator(
      'param',
      z.object({
        trigger_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/variables/:variable_key',
    sValidator('param', z.object({ variable_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/variables/:variable_key',
    sValidator('param', z.object({ variable_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/variables/:variable_key',
    sValidator('param', z.object({ variable_key: z.string() })),
    sValidator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', VariableBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/variables',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, id, _val, description, is_encrypted, team_name`',
          })
          .exactOptional(),
        variable_key_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `variable_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        variable_key_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/variables', sValidator('json', VariableBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/v2/variables', sValidator('json', BulkBodyVariableBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/logs/:try_number',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        try_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        full_content: z.stringbool().default(false).exactOptional(),
        token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z
          .enum(['application/json', 'application/x-ndjson', '*/*'])
          .default('*/*')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/externalLogUrl/:try_number',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        try_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/parseDagFile/:file_token',
    sValidator('param', z.object({ file_token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dagTags',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['name'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name`',
          })
          .exactOptional(),
        tag_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `tag_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        tag_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagVersions/diff',
    sValidator('param', z.object({ dag_id: z.string() })),
    sValidator(
      'query',
      z.object({
        base_version_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .meta({ description: 'Version to compare from.' }),
        target_version_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .meta({ description: 'Version to compare to.' }),
        max_changes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(5000),
          )
          .default(500)
          .meta({
            description:
              'Largest number of records `changes` may hold. A repeat of a path already recorded does not count towards it, and `truncated` says whether the bound dropped anything.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagVersions/:version_number',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        version_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagVersions',
    sValidator('param', z.object({ dag_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        version_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        bundle_name: z.string().exactOptional(),
        bundle_version: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, version_number, bundle_name, bundle_version`',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/hitlDetails',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/hitlDetails',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateHITLDetailPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/hitlDetails/tries/:try_number',
    sValidator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        try_number: z.preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/hitlDetails',
    sValidator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    sValidator(
      'query',
      z.object({
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['ti_id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `ti_id, subject, responded_at, created_at, responded_by_user_id, responded_by_user_name, dag_id, run_id, task_display_name, run_after, rendered_map_index, task_instance_operator, task_instance_state`',
          })
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        task_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        map_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        response_received: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        responded_by_user_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        responded_by_user_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        subject_search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `subject_search` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        body_search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `body_search` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        created_at_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        created_at_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        created_at_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        created_at_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/monitor/health', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/auth/login',
    sValidator(
      'query',
      z.object({
        next: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/auth/cli/metadata', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/auth/logout', (c) => { throw new Error('Not implemented') })
