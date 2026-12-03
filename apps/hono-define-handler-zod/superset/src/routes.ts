import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActivityChangedBySchema = z.object({
  first_name: z.string().exactOptional(),
  id: z.int().exactOptional(),
  last_name: z.string().exactOptional(),
})

export type ActivityChangedBy = z.infer<typeof ActivityChangedBySchema>

export const ActivityImpactChartSchema = z.object({
  id: z.int().meta({ description: 'Chart id.' }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        "Chart name at the change's transaction — it may differ from the live name if the chart was renamed since.",
    })
    .exactOptional(),
})

export type ActivityImpactChart = z.infer<typeof ActivityImpactChartSchema>

export const ActivityImpactSchema = z.object({
  affected_charts: z
    .array(ActivityImpactChartSchema)
    .meta({
      description:
        "The affected sibling charts (id + name), sorted by name — the detail behind the ``charts`` count, rendered as the rollup entry's hover tooltip. Capped at 50 entries per record; ``charts`` always carries the full count.",
    })
    .exactOptional(),
  charts: z
    .int()
    .meta({
      description:
        'Number of sibling charts on the path entity affected by the same related-record change at this transaction.',
    })
    .exactOptional(),
})

export type ActivityImpact = z.infer<typeof ActivityImpactSchema>

export const ActivityRecordSchema = z.object({
  action_kind: z
    .enum(['clone', 'import', 'restore'])
    .nullable()
    .meta({
      description:
        "Transaction-level avenue that produced this record's batch: ``restore`` / ``import`` / ``clone``. ``null`` for ordinary saves. All records sharing a ``transaction_id`` share the same action_kind. The schema's third ``*_kind`` column (entity_kind / kind / action_kind), at transaction scope.",
    })
    .exactOptional(),
  changed_by: ActivityChangedBySchema.nullable()
    .meta({
      description:
        'User who produced the change, or ``null`` when the saving user no longer exists in ``ab_user``.',
    })
    .exactOptional(),
  creation_kind: z
    .enum(['pre_tracking', 'created', 'imported', 'unknown'])
    .nullable()
    .meta({
      description:
        'Set only on the synthetic starting-version record (``kind == "__creation__"``): how the entity came to exist. ``"pre_tracking"`` — a retroactive baseline for an entity that predates versioning; ``"created"`` — a creation with tracking on; ``"imported"`` — an import, attributed to the importing user; ``"unknown"`` — an unstamped starting version whose creation provenance cannot be established. Machine values: display copy is owned by the client.',
    })
    .exactOptional(),
  entity_deleted: z
    .boolean()
    .meta({
      description:
        'True iff the source entity is hard-deleted (no live row by ``entity_id``). False for live and soft-deleted entities.',
    })
    .exactOptional(),
  entity_deletion_state: z
    .literal('soft_deleted')
    .nullable()
    .meta({
      description:
        'Present when the source entity has non-null ``deleted_at`` Absent or ``null`` otherwise.',
    })
    .exactOptional(),
  entity_kind: z
    .enum(['dashboard', 'chart', 'dataset'])
    .meta({
      description:
        'User-facing kind of the source entity: one of ``"dashboard"`` / ``"chart"`` / ``"dataset"``.',
    })
    .exactOptional(),
  entity_name: z
    .string()
    .meta({
      description:
        'Name of the source entity *at the time of the change* — denormalized from the validity-strategy shadow row, or from the capture-time payload for ``__archive__`` records. Preserved across renames; redacted for deleted related entities.',
    })
    .exactOptional(),
  entity_uuid: z
    .string()
    .nullable()
    .meta({
      description:
        'UUID of the source entity; ``null`` only when ``entity_deleted: true`` (the entity has been hard-deleted since the change was recorded).',
    })
    .exactOptional(),
  first_tracked_save: z
    .boolean()
    .meta({
      description:
        "True when this record's transaction is the entity's FIRST tracked save (first UPDATE after the retroactive baseline). Such transactions can carry dozens of params-normalization records for entities that predate versioning; clients use the marker to collapse them rather than render each delta as a user edit. Matched against the LIVE row's (id, uuid), so it is always false for hard-deleted entities (no live row) and for shadow rows predating the entity's current uuid.",
    })
    .exactOptional(),
  from_value: z
    .any()
    .nullable()
    .meta({ description: "Prior value; ``null`` = didn't exist." })
    .exactOptional(),
  impact: ActivityImpactSchema.nullable()
    .meta({
      description:
        'Optional dependent-count for ``source: "related"`` records — e.g., ``{"charts": 4}`` for a dataset edit that affected 4 charts on the path dashboard at the change\'s transaction. Absent for ``source: "self"`` records and for related records without dependents.',
    })
    .exactOptional(),
  issued_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UTC timestamp; primary ordering key (DESC).' })
    .exactOptional(),
  kind: z
    .enum([
      'filter',
      'metric',
      'dimension',
      'column',
      'chart',
      'row',
      'tab',
      'tabs',
      'header',
      'markdown',
      'divider',
      'time_range',
      'color_palette',
      'field',
      '__meta__',
      '__creation__',
      '__archive__',
    ])
    .meta({
      description:
        'Content category — what kind of thing changed. ``field`` is the fallback for scalar changes without a more specific category. Per-record. ``__archive__`` announces a chart archive in related dashboard activity only.',
    })
    .exactOptional(),
  operation: z
    .enum(['add', 'remove', 'move', 'edit', 'update', 'announce'])
    .meta({
      description:
        'Per-record verb: ``add`` / ``remove`` / ``move`` / ``edit``. Explicit instead of inferred from ``from_value`` / ``to_value`` null-tests. ``move`` only fires for layout records.',
    })
    .exactOptional(),
  path: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        "Pure navigation address — no verb or kind embedded. Examples: ``['slice_name']``, ``['params', 'adhoc_filters', 'country']``, ``['CHART-x']`` for a layout add/remove/move, ``['HEADER-y', 'text']`` for a layout edit leaf. The verb lives in ``operation``, the element type in ``kind``.",
    })
    .exactOptional(),
  source: z
    .enum(['self', 'related'])
    .meta({
      description:
        '``"self"`` if ``(entity_kind, entity_id)`` matches the path entity; else ``"related"``. Drives the frontend\'s no-group-under-save rendering rule.',
    })
    .exactOptional(),
  summary: z
    .string()
    .meta({
      description:
        'Synthesized headline for ``source: "related"`` records — e.g., ``"Dataset updated: Sales Transactions"`` or ``"Chart archived: Sales"``. Empty string for ``source: "self"`` records, except ``__meta__`` self records (e.g. restore announcements), which carry their own headline.',
    })
    .exactOptional(),
  to_value: z
    .any()
    .nullable()
    .meta({
      description:
        "New value; ``null`` = removed. For ``__archive__``, an object with the archived chart's ``entity_uuid`` and capture-time ``entity_name``; null when related detail is redacted.",
    })
    .exactOptional(),
  transaction_id: z
    .int()
    .meta({ description: 'Stable secondary ordering key; never reused.' })
    .exactOptional(),
  version_uuid: z
    .string()
    .meta({
      description:
        'Stable UUIDv5 identifier for the source version (``derive_version_uuid(entity_uuid, transaction_id)``). Identical to what ``/versions/<version_uuid>/`` would return for the same change.',
    })
    .exactOptional(),
})

export type ActivityRecord = z.infer<typeof ActivityRecordSchema>

export const ActivityResponseSchema = z.object({
  count: z
    .int()
    .meta({
      description:
        'Total record count across all pages (the filtered + denormalized stream), not just the current page. When ``truncated`` is true this is a floor (the count within the fetched window), not the absolute total.',
    })
    .exactOptional(),
  result: z.array(ActivityRecordSchema).exactOptional(),
  truncated: z
    .boolean()
    .meta({
      description:
        'True when the request hit the per-request fetch ceiling and older records exist beyond the returned window. Narrow the time range (``since``/``until``) to see them.',
    })
    .exactOptional(),
})

export type ActivityResponse = z.infer<typeof ActivityResponseSchema>

export const AdvancedDataTypeSchemaSchema = z.object({
  display_value: z
    .string()
    .meta({ description: 'The string representation of the parsed values' })
    .exactOptional(),
  error_message: z.string().exactOptional(),
  valid_filter_operators: z.array(z.string()).exactOptional(),
  values: z
    .array(z.string().meta({ description: 'parsed value (can be any value)' }))
    .exactOptional(),
})

export type AdvancedDataTypeSchema = z.infer<typeof AdvancedDataTypeSchemaSchema>

export const AnnotationLayerSchema = z.object({
  annotationType: z
    .enum(['FORMULA', 'INTERVAL', 'EVENT', 'TIME_SERIES'])
    .meta({ description: 'Type of annotation layer' })
    .exactOptional(),
  color: z.string().nullable().meta({ description: 'Layer color' }).exactOptional(),
  descriptionColumns: z
    .array(z.string())
    .meta({
      description: 'Columns to use as the description. If none are provided, all will be shown.',
    })
    .exactOptional(),
  hideLine: z
    .boolean()
    .nullable()
    .meta({ description: 'Should line be hidden. Only applies to line annotations' })
    .exactOptional(),
  intervalEndColumn: z
    .string()
    .nullable()
    .meta({ description: 'Column containing end of interval. Only applies to interval layers' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of layer' }),
  opacity: z
    .enum(['', 'opacityLow', 'opacityMedium', 'opacityHigh'])
    .nullable()
    .meta({ description: 'Opacity of layer' })
    .exactOptional(),
  overrides: z
    .record(z.string(), z.any().nullable())
    .nullable()
    .meta({ description: 'which properties should be overridable' })
    .exactOptional(),
  show: z.boolean().meta({ description: 'Should the layer be shown' }),
  showLabel: z
    .boolean()
    .nullable()
    .meta({ description: 'Should the label always be shown' })
    .exactOptional(),
  showMarkers: z
    .boolean()
    .meta({ description: 'Should markers be shown. Only applies to line annotations.' }),
  sourceType: z
    .enum(['', 'line', 'NATIVE', 'table'])
    .meta({ description: 'Type of source for annotation data' })
    .exactOptional(),
  style: z
    .enum(['dashed', 'dotted', 'solid', 'longDashed'])
    .meta({ description: 'Line style. Only applies to time-series annotations' })
    .exactOptional(),
  timeColumn: z
    .string()
    .nullable()
    .meta({ description: 'Column with event date or interval start date' })
    .exactOptional(),
  titleColumn: z.string().nullable().meta({ description: 'Column with title' }).exactOptional(),
  value: z
    .any()
    .meta({
      description:
        'For formula annotations, this contains the formula. For other types, this is the primary key of the source object.',
    }),
  width: z.number().min(0).meta({ description: 'Width of annotation line' }).exactOptional(),
})

export type AnnotationLayer = z.infer<typeof AnnotationLayerSchema>

export const AnnotationLayerRestApiGetSchema = z.object({
  descr: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().max(250).nullable().exactOptional(),
})

export type AnnotationLayerRestApiGet = z.infer<typeof AnnotationLayerRestApiGetSchema>

export const AnnotationLayerRestApiGetListUser1Schema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type AnnotationLayerRestApiGetListUser1 = z.infer<
  typeof AnnotationLayerRestApiGetListUser1Schema
>

export const AnnotationLayerRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type AnnotationLayerRestApiGetListUser = z.infer<
  typeof AnnotationLayerRestApiGetListUserSchema
>

export const AnnotationLayerRestApiGetListSchema = z.object({
  changed_by: AnnotationLayerRestApiGetListUser1Schema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: AnnotationLayerRestApiGetListUserSchema.exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  descr: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().max(250).nullable().exactOptional(),
})

export type AnnotationLayerRestApiGetList = z.infer<typeof AnnotationLayerRestApiGetListSchema>

export const AnnotationLayerRestApiPostSchema = z.object({
  descr: z
    .string()
    .nullable()
    .meta({ description: 'Give a description for this annotation layer' })
    .exactOptional(),
  name: z.string().min(1).max(250).meta({ description: 'The annotation layer name' }),
})

export type AnnotationLayerRestApiPost = z.infer<typeof AnnotationLayerRestApiPostSchema>

export const AnnotationLayerRestApiPutSchema = z.object({
  descr: z
    .string()
    .meta({ description: 'Give a description for this annotation layer' })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(250)
    .meta({ description: 'The annotation layer name' })
    .exactOptional(),
})

export type AnnotationLayerRestApiPut = z.infer<typeof AnnotationLayerRestApiPutSchema>

export const AnnotationRestApiGetAnnotationLayerSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(250).nullable().exactOptional(),
})

export type AnnotationRestApiGetAnnotationLayer = z.infer<
  typeof AnnotationRestApiGetAnnotationLayerSchema
>

export const AnnotationRestApiGetSchema = z.object({
  end_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int().exactOptional(),
  json_metadata: z.string().nullable().exactOptional(),
  layer: AnnotationRestApiGetAnnotationLayerSchema,
  long_descr: z.string().nullable().exactOptional(),
  short_descr: z.string().max(500).nullable().exactOptional(),
  start_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type AnnotationRestApiGet = z.infer<typeof AnnotationRestApiGetSchema>

export const AnnotationRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
})

export type AnnotationRestApiGetListUser = z.infer<typeof AnnotationRestApiGetListUserSchema>

export const AnnotationRestApiGetListUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
})

export type AnnotationRestApiGetListUser1 = z.infer<typeof AnnotationRestApiGetListUser1Schema>

export const AnnotationRestApiGetListSchema = z.object({
  changed_by: AnnotationRestApiGetListUserSchema.exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: AnnotationRestApiGetListUser1Schema.exactOptional(),
  end_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int().exactOptional(),
  long_descr: z.string().nullable().exactOptional(),
  short_descr: z.string().max(500).nullable().exactOptional(),
  start_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type AnnotationRestApiGetList = z.infer<typeof AnnotationRestApiGetListSchema>

export const AnnotationRestApiPostSchema = z.object({
  end_dttm: z.iso.datetime({ offset: true }).meta({ description: 'The annotation end date time' }),
  json_metadata: z.string().nullable().meta({ description: 'JSON metadata' }).exactOptional(),
  long_descr: z.string().nullable().meta({ description: 'A long description' }).exactOptional(),
  short_descr: z.string().min(1).max(500).meta({ description: 'A short description' }),
  start_dttm: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The annotation start date time' }),
})

export type AnnotationRestApiPost = z.infer<typeof AnnotationRestApiPostSchema>

export const AnnotationRestApiPutSchema = z.object({
  end_dttm: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The annotation end date time' })
    .exactOptional(),
  json_metadata: z.string().nullable().meta({ description: 'JSON metadata' }).exactOptional(),
  long_descr: z.string().nullable().meta({ description: 'A long description' }).exactOptional(),
  short_descr: z
    .string()
    .min(1)
    .max(500)
    .meta({ description: 'A short description' })
    .exactOptional(),
  start_dttm: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The annotation start date time' })
    .exactOptional(),
})

export type AnnotationRestApiPut = z.infer<typeof AnnotationRestApiPutSchema>

export const AvailableDomainsSchemaSchema = z.object({
  domains: z.array(z.string()).exactOptional(),
})

export type AvailableDomainsSchema = z.infer<typeof AvailableDomainsSchemaSchema>

export const DatasourceSchema = z.object({
  catalog: z.string().nullable().meta({ description: 'Datasource catalog' }).exactOptional(),
  database_name: z.string().meta({ description: 'Datasource name' }).exactOptional(),
  datasource_name: z.string().meta({ description: 'The datasource name.' }).exactOptional(),
  datasource_type: z
    .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
    .meta({ description: 'The type of dataset/datasource identified on `datasource_id`.' }),
  schema: z.string().meta({ description: 'Datasource schema' }).exactOptional(),
})

export type Datasource = z.infer<typeof DatasourceSchema>

export const CacheInvalidationRequestSchemaSchema = z.object({
  datasource_uids: z
    .array(z.string())
    .meta({
      description:
        'The uid of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_uid` ',
    })
    .exactOptional(),
  datasources: z
    .array(DatasourceSchema)
    .meta({ description: 'A list of the data source and database names' })
    .exactOptional(),
})

export type CacheInvalidationRequestSchema = z.infer<typeof CacheInvalidationRequestSchemaSchema>

export const CacheRestApiGetSchema = z.object({ id: z.int().exactOptional() })

export type CacheRestApiGet = z.infer<typeof CacheRestApiGetSchema>

export const CacheRestApiGetListSchema = z.object({ id: z.int().exactOptional() })

export type CacheRestApiGetList = z.infer<typeof CacheRestApiGetListSchema>

export const CacheRestApiPostSchema = z.object({ id: z.int().exactOptional() })

export type CacheRestApiPost = z.infer<typeof CacheRestApiPostSchema>

export const CacheRestApiPutSchema = z.object({ id: z.int().exactOptional() })

export type CacheRestApiPut = z.infer<typeof CacheRestApiPutSchema>

export const CanvasRestApiGetUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type CanvasRestApiGetUser = z.infer<typeof CanvasRestApiGetUserSchema>

export const CanvasRestApiGetUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type CanvasRestApiGetUser1 = z.infer<typeof CanvasRestApiGetUser1Schema>

export const CanvasRestApiGetSubjectSchema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type CanvasRestApiGetSubject = z.infer<typeof CanvasRestApiGetSubjectSchema>

export const CanvasRestApiGetThemeSchema = z.object({
  id: z.int().exactOptional(),
  json_data: z.string().nullable().exactOptional(),
  theme_name: z.string().max(250).nullable().exactOptional(),
})

export type CanvasRestApiGetTheme = z.infer<typeof CanvasRestApiGetThemeSchema>

export const CanvasRestApiGetSubject1Schema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type CanvasRestApiGetSubject1 = z.infer<typeof CanvasRestApiGetSubject1Schema>

export const CanvasRestApiGetSchema = z.object({
  certification_details: z.string().nullable().exactOptional(),
  certified_by: z.string().nullable().exactOptional(),
  changed_by: CanvasRestApiGetUserSchema.exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: CanvasRestApiGetUser1Schema.exactOptional(),
  css: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  editors: z.array(CanvasRestApiGetSubjectSchema).exactOptional(),
  external_url: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  is_managed_externally: z.boolean().exactOptional(),
  revision: z.int().exactOptional(),
  slug: z.string().max(255).nullable().exactOptional(),
  theme: CanvasRestApiGetThemeSchema.exactOptional(),
  theme_id: z.any().nullable().default(null).exactOptional(),
  title: z.string().max(500),
  url: z.any().meta({ readOnly: true }).exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  viewers: z.array(CanvasRestApiGetSubject1Schema).exactOptional(),
})

export type CanvasRestApiGet = z.infer<typeof CanvasRestApiGetSchema>

export const CanvasRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type CanvasRestApiGetListUser = z.infer<typeof CanvasRestApiGetListUserSchema>

export const CanvasRestApiGetListUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type CanvasRestApiGetListUser1 = z.infer<typeof CanvasRestApiGetListUser1Schema>

export const CanvasRestApiGetListSubjectSchema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type CanvasRestApiGetListSubject = z.infer<typeof CanvasRestApiGetListSubjectSchema>

export const CanvasRestApiGetListSchema = z.object({
  certification_details: z.string().nullable().exactOptional(),
  certified_by: z.string().nullable().exactOptional(),
  changed_by: CanvasRestApiGetListUserSchema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: CanvasRestApiGetListUser1Schema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  editors: z.array(CanvasRestApiGetListSubjectSchema).exactOptional(),
  id: z.int().exactOptional(),
  slug: z.string().max(255).nullable().exactOptional(),
  title: z.string().max(500),
  url: z.any().meta({ readOnly: true }).exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
})

export type CanvasRestApiGetList = z.infer<typeof CanvasRestApiGetListSchema>

export const CanvasRestApiPostSchema = z.object({
  certification_details: z
    .string()
    .nullable()
    .meta({ description: 'Details of the certification.' })
    .exactOptional(),
  certified_by: z
    .string()
    .nullable()
    .meta({ description: 'Person or group that has certified this canvas.' })
    .exactOptional(),
  css: z
    .string()
    .nullable()
    .meta({ description: 'Custom CSS applied to the canvas page.' })
    .exactOptional(),
  definition: z
    .object({})
    .nullable()
    .meta({
      description:
        'Initial canvas definition. Changed afterwards only through the definition operations endpoint.',
    })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'What the canvas shows, for readers and agents.' })
    .exactOptional(),
  editors: z
    .array(
      z
        .int()
        .meta({
          description:
            'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
        }),
    )
    .exactOptional(),
  external_url: z
    .string()
    .nullable()
    .meta({ description: 'Where the canvas is managed when managed externally.' })
    .exactOptional(),
  is_managed_externally: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether the canvas is managed by an external system, e.g. as code.' })
    .exactOptional(),
  slug: z
    .string()
    .regex(/^(?!\d+$)(?!list$)[\w-]+$/)
    .min(1)
    .max(255)
    .nullable()
    .meta({
      description:
        "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
    })
    .exactOptional(),
  theme_id: z
    .int()
    .nullable()
    .meta({ description: 'Theme applied to the canvas; the default theme when unset.' })
    .exactOptional(),
  title: z.string().min(1).max(500).meta({ description: "The canvas' title." }),
  viewers: z
    .array(
      z
        .int()
        .meta({ description: 'Subject ids (users, roles or groups) that can view the canvas.' }),
    )
    .exactOptional(),
})

export type CanvasRestApiPost = z.infer<typeof CanvasRestApiPostSchema>

export const CanvasRestApiPutSchema = z.object({
  certification_details: z
    .string()
    .nullable()
    .meta({ description: 'Details of the certification.' })
    .exactOptional(),
  certified_by: z
    .string()
    .nullable()
    .meta({ description: 'Person or group that has certified this canvas.' })
    .exactOptional(),
  css: z
    .string()
    .nullable()
    .meta({ description: 'Custom CSS applied to the canvas page.' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'What the canvas shows, for readers and agents.' })
    .exactOptional(),
  editors: z
    .array(
      z
        .int()
        .meta({
          description:
            'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
        }),
    )
    .exactOptional(),
  external_url: z
    .string()
    .nullable()
    .meta({ description: 'Where the canvas is managed when managed externally.' })
    .exactOptional(),
  is_managed_externally: z.boolean().nullable().exactOptional(),
  slug: z
    .string()
    .regex(/^(?!\d+$)(?!list$)[\w-]+$/)
    .min(1)
    .max(255)
    .nullable()
    .meta({
      description:
        "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
    })
    .exactOptional(),
  theme_id: z
    .int()
    .nullable()
    .meta({ description: 'Theme applied to the canvas; the default theme when unset.' })
    .exactOptional(),
  title: z.string().min(1).max(500).meta({ description: "The canvas' title." }).exactOptional(),
  viewers: z
    .array(
      z
        .int()
        .meta({ description: 'Subject ids (users, roles or groups) that can view the canvas.' }),
    )
    .exactOptional(),
})

export type CanvasRestApiPut = z.infer<typeof CanvasRestApiPutSchema>

export const CatalogsResponseSchemaSchema = z.object({
  result: z.array(z.string().meta({ description: 'A database catalog name' })).exactOptional(),
})

export type CatalogsResponseSchema = z.infer<typeof CatalogsResponseSchemaSchema>

export const ChartCacheScreenshotResponseSchemaSchema = z.object({
  cache_key: z.string().meta({ description: 'The cache key' }).exactOptional(),
  chart_url: z.string().meta({ description: 'The url to render the chart' }).exactOptional(),
  image_url: z.string().meta({ description: 'The url to fetch the screenshot' }).exactOptional(),
  task_status: z
    .string()
    .meta({ description: 'The status of the async screenshot' })
    .exactOptional(),
  task_updated_at: z
    .string()
    .meta({ description: 'The timestamp of the last change in status' })
    .exactOptional(),
})

export type ChartCacheScreenshotResponseSchema = z.infer<
  typeof ChartCacheScreenshotResponseSchemaSchema
>

export const ChartCacheWarmUpRequestSchemaSchema = z.object({
  chart_id: z.int().meta({ description: 'The ID of the chart to warm up cache for' }),
  dashboard_id: z
    .int()
    .meta({ description: 'The ID of the dashboard to get filters for when warming cache' })
    .exactOptional(),
  extra_filters: z
    .string()
    .meta({ description: 'Extra filters to apply when warming up cache' })
    .exactOptional(),
})

export type ChartCacheWarmUpRequestSchema = z.infer<typeof ChartCacheWarmUpRequestSchemaSchema>

export const ChartCacheWarmUpResponseSingleSchema = z.object({
  chart_id: z
    .int()
    .meta({ description: 'The ID of the chart the status belongs to' })
    .exactOptional(),
  viz_error: z
    .string()
    .meta({ description: 'Error that occurred when warming cache for chart' })
    .exactOptional(),
  viz_status: z
    .string()
    .meta({ description: 'Status of the underlying query for the viz' })
    .exactOptional(),
})

export type ChartCacheWarmUpResponseSingle = z.infer<typeof ChartCacheWarmUpResponseSingleSchema>

export const ChartCacheWarmUpResponseSchemaSchema = z.object({
  result: z
    .array(ChartCacheWarmUpResponseSingleSchema)
    .meta({ description: "A list of each chart's warmup status and errors if any" })
    .exactOptional(),
})

export type ChartCacheWarmUpResponseSchema = z.infer<typeof ChartCacheWarmUpResponseSchemaSchema>

export const ChartDataColumnSchema = z.object({
  column_name: z
    .string()
    .meta({ description: 'The name of the target column', examples: ['mycol'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'Type of target column', examples: ['BIGINT'] })
    .exactOptional(),
})

export type ChartDataColumn = z.infer<typeof ChartDataColumnSchema>

export const ChartDataAdhocMetricSchemaSchema = z.object({
  aggregate: z
    .enum([
      'AVG',
      'COUNT',
      'COUNT_DISTINCT',
      'MAX',
      'MIN',
      'SUM',
      'MEDIAN',
      'STDDEV_SAMP',
      'VAR_SAMP',
    ])
    .meta({ description: 'Aggregation operator.Only required for simple expression types.' })
    .exactOptional(),
  column: ChartDataColumnSchema.exactOptional(),
  expressionType: z
    .enum(['SIMPLE', 'SQL'])
    .meta({ description: 'Simple or SQL metric', examples: ['SQL'] }),
  hasCustomLabel: z
    .boolean()
    .meta({
      description:
        'When false, the label will be automatically generated based on the aggregate expression. When true, a custom label has to be specified.',
      examples: [true],
    })
    .exactOptional(),
  isExtra: z
    .boolean()
    .meta({
      description:
        'Indicates if the filter has been added by a filter component as opposed to being a part of the original query.',
    })
    .exactOptional(),
  label: z
    .string()
    .meta({
      description:
        'Label for the metric. Is automatically generated unlesshasCustomLabel is true, in which case label must be defined.',
      examples: ['Weighted observations'],
    })
    .exactOptional(),
  optionName: z
    .string()
    .meta({
      description:
        'Unique identifier. Can be any string value, as long as all metrics have a unique identifier. If undefined, a random namewill be generated.',
      examples: ['metric_aec60732-fac0-4b17-b736-93f1a5c93e30'],
    })
    .exactOptional(),
  sqlExpression: z
    .string()
    .meta({
      description:
        'The metric as defined by a SQL aggregate expression. Only required for SQL expression type.',
      examples: ['SUM(weight * observations) / SUM(weight)'],
    })
    .exactOptional(),
  timeGrain: z
    .string()
    .meta({ description: 'Optional time grain for temporal filters', examples: ['PT1M'] })
    .exactOptional(),
})

export type ChartDataAdhocMetricSchema = z.infer<typeof ChartDataAdhocMetricSchemaSchema>

export const ChartDataAggregateOptionsSchemaSchema = z.object({
  aggregates: z
    .object({})
    .meta({
      description:
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      examples: [
        { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
      ],
    })
    .exactOptional(),
  groupby: z.array(z.string().meta({ description: 'Columns by which to group by' })),
})

export type ChartDataAggregateOptionsSchema = z.infer<typeof ChartDataAggregateOptionsSchemaSchema>

export const ChartDataAsyncResponseSchemaSchema = z.object({
  cursor: z
    .string()
    .meta({
      description:
        "Status-changes recovery cursor captured before any task was created. The client polls `/api/v1/task/status_changes` from it and is guaranteed to observe each task's completion.",
    })
    .exactOptional(),
  tab_id: z
    .string()
    .nullable()
    .meta({
      description:
        'The per-client (e.g. browser-tab) id echoed back when the caller advertised one, so a later cancel detaches exactly that client. Absent when the caller supplied none.',
    })
    .exactOptional(),
  task_ids: z
    .array(z.string())
    .meta({
      description:
        "UUIDs of the scheduled GTF tasks (one per QueryObject that missed the cache), in query order. The client polls `/api/v1/task/status_changes`, aggregates these tasks' statuses, and re-issues this request once they all succeed.",
    })
    .exactOptional(),
})

export type ChartDataAsyncResponseSchema = z.infer<typeof ChartDataAsyncResponseSchemaSchema>

export const ChartDataBoxplotOptionsSchemaSchema = z.object({
  groupby: z
    .array(z.string().meta({ description: 'Columns by which to group the query.' }))
    .nullable()
    .exactOptional(),
  metrics: z
    .array(z.any())
    .nullable()
    .meta({
      description:
        'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics. When metrics is undefined or null, the query is executed without a groupby. However, when metrics is an array (length >= 0), a groupby clause is added to the query.',
    })
    .exactOptional(),
  percentiles: z
    .any()
    .meta({
      description: 'Upper and lower percentiles for percentile whisker type.',
      examples: [[1, 99]],
    })
    .exactOptional(),
  whisker_type: z
    .enum(['tukey', 'min/max', 'percentile'])
    .meta({ description: 'Whisker type. Any numpy function will work.', examples: ['tukey'] }),
})

export type ChartDataBoxplotOptionsSchema = z.infer<typeof ChartDataBoxplotOptionsSchemaSchema>

export const ChartDataContributionOptionsSchemaSchema = z.object({
  orientation: z
    .enum(['row', 'column'])
    .meta({
      description: 'Should cell values be calculated across the row or column.',
      examples: ['row'],
    }),
})

export type ChartDataContributionOptionsSchema = z.infer<
  typeof ChartDataContributionOptionsSchemaSchema
>

export const ChartDataDatasourceSchema = z.object({
  id: z.any().meta({ description: 'Datasource id or uuid' }),
  type: z
    .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
    .meta({ description: 'Datasource type' })
    .exactOptional(),
})

export type ChartDataDatasource = z.infer<typeof ChartDataDatasourceSchema>

export const ChartDataExtrasSchema = z.object({
  column_order: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        "Ordered list of column names for result ordering. Used to preserve user's column reordering (including mixed dimension columns and metrics)",
    })
    .exactOptional(),
  having: z
    .string()
    .meta({ description: 'HAVING clause to be added to aggregate queries using AND operator.' })
    .exactOptional(),
  instant_time_comparison_range: z
    .string()
    .nullable()
    .meta({
      description:
        'This is only set using the new time comparison controls that is made available in some plugins behind the experimental feature flag.',
    })
    .exactOptional(),
  relative_end: z
    .enum(['today', 'now'])
    .meta({
      description:
        'End time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
    })
    .exactOptional(),
  relative_start: z
    .enum(['today', 'now'])
    .meta({
      description:
        'Start time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
    })
    .exactOptional(),
  semantic_selection_version: z
    .string()
    .nullable()
    .meta({ description: 'Identity encoding used for semantic member selections.' })
    .exactOptional(),
  time_grain_sqla: z
    .string()
    .nullable()
    .meta({
      description:
        'To what level of granularity should the temporal column be aggregated. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
      examples: ['P1D'],
    })
    .exactOptional(),
  transpile_to_dialect: z
    .boolean()
    .nullable()
    .meta({
      description:
        'If true, WHERE/HAVING clauses will be transpiled to the target database dialect using SQLGlot.',
    })
    .exactOptional(),
  where: z
    .string()
    .meta({ description: 'WHERE clause to be added to queries using AND operator.' })
    .exactOptional(),
})

export type ChartDataExtras = z.infer<typeof ChartDataExtrasSchema>

export const ChartDataFilterSchema = z.object({
  col: z
    .any()
    .meta({
      description:
        'The column to filter by. Can be either a string (physical or saved expression) or an object (adhoc column)',
      examples: ['country'],
    }),
  grain: z
    .string()
    .meta({ description: 'Optional time grain for temporal filters', examples: ['PT1M'] })
    .exactOptional(),
  isExtra: z
    .boolean()
    .meta({
      description:
        'Indicates if the filter has been added by a filter component as opposed to being a part of the original query.',
    })
    .exactOptional(),
  op: z
    .enum([
      '==',
      '!=',
      '>',
      '<',
      '>=',
      '<=',
      'LIKE',
      'NOT LIKE',
      'ILIKE',
      'NOT ILIKE',
      'IS NULL',
      'IS NOT NULL',
      'IN',
      'NOT IN',
      'IS TRUE',
      'IS FALSE',
      'TEMPORAL_RANGE',
      'CONTAINS_ANY',
      'CONTAINS_ALL',
      'IS_EMPTY',
      'IS_NOT_EMPTY',
      'LENGTH_EQUALS',
      'LENGTH_GREATER_THAN',
      'LENGTH_LESS_THAN',
      'LENGTH_GREATER_THAN_OR_EQUALS',
      'LENGTH_LESS_THAN_OR_EQUALS',
    ])
    .meta({ description: 'The comparison operator.', examples: ['IN'] }),
  val: z
    .any()
    .nullable()
    .meta({
      description:
        'The value or values to compare against. Can be a string, integer, decimal, None or list, depending on the operator.',
      examples: [['China', 'France', 'Japan']],
    })
    .exactOptional(),
})

export type ChartDataFilter = z.infer<typeof ChartDataFilterSchema>

export const ChartDataGeodeticParseOptionsSchemaSchema = z.object({
  altitude: z
    .string()
    .meta({
      description:
        'Name of target column for decoded altitude. If omitted, altitude information in geodetic string is ignored.',
    })
    .exactOptional(),
  geodetic: z
    .string()
    .meta({ description: 'Name of source column containing geodetic point strings' }),
  latitude: z.string().meta({ description: 'Name of target column for decoded latitude' }),
  longitude: z.string().meta({ description: 'Name of target column for decoded longitude' }),
})

export type ChartDataGeodeticParseOptionsSchema = z.infer<
  typeof ChartDataGeodeticParseOptionsSchemaSchema
>

export const ChartDataGeohashDecodeOptionsSchemaSchema = z.object({
  geohash: z.string().meta({ description: 'Name of source column containing geohash string' }),
  latitude: z.string().meta({ description: 'Name of target column for decoded latitude' }),
  longitude: z.string().meta({ description: 'Name of target column for decoded longitude' }),
})

export type ChartDataGeohashDecodeOptionsSchema = z.infer<
  typeof ChartDataGeohashDecodeOptionsSchemaSchema
>

export const ChartDataGeohashEncodeOptionsSchemaSchema = z.object({
  geohash: z.string().meta({ description: 'Name of target column for encoded geohash string' }),
  latitude: z.string().meta({ description: 'Name of source latitude column' }),
  longitude: z.string().meta({ description: 'Name of source longitude column' }),
})

export type ChartDataGeohashEncodeOptionsSchema = z.infer<
  typeof ChartDataGeohashEncodeOptionsSchemaSchema
>

export const ChartDataPivotOptionsSchemaSchema = z.object({
  aggregates: z
    .object({})
    .meta({
      description:
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      examples: [
        { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
      ],
    })
    .exactOptional(),
  column_fill_value: z
    .string()
    .meta({ description: 'Value to replace missing pivot columns names with.' })
    .exactOptional(),
  columns: z
    .array(z.string())
    .meta({ description: 'Columns to group by on the table columns' })
    .exactOptional(),
  drop_missing_columns: z
    .boolean()
    .meta({
      description: 'Do not include columns whose entries are all missing (default: `true`).',
    })
    .exactOptional(),
  index: z
    .array(z.string())
    .min(1)
    .meta({ description: 'Columns to group by on the table index (=rows)' }),
  marginal_distribution_name: z
    .string()
    .meta({ description: 'Name of marginal distribution row/column. (default: `All`)' })
    .exactOptional(),
  marginal_distributions: z
    .boolean()
    .meta({ description: 'Add totals for row/column. (default: `false`)' })
    .exactOptional(),
  metric_fill_value: z
    .number()
    .meta({ description: 'Value to replace missing values with in aggregate calculations.' })
    .exactOptional(),
})

export type ChartDataPivotOptionsSchema = z.infer<typeof ChartDataPivotOptionsSchemaSchema>

export const ChartDataPostProcessingOperationSchema = z.object({
  operation: z
    .string()
    .meta({ description: 'Post processing operation type', examples: ['aggregate'] }),
  options: z
    .object({})
    .meta({
      description:
        'Options specifying how to perform the operation. Please refer to the respective post processing operation option schemas. For example, `ChartDataPostProcessingOperationOptions` specifies the required options for the pivot operation.',
      examples: [
        {
          aggregates: {
            age_mean: { column: 'age', operator: 'mean' },
            age_q1: { column: 'age', operator: 'percentile', options: { q: 0.25 } },
          },
          groupby: ['country', 'gender'],
        },
      ],
    })
    .exactOptional(),
})

export type ChartDataPostProcessingOperation = z.infer<
  typeof ChartDataPostProcessingOperationSchema
>

export const ChartDataProphetOptionsSchemaSchema = z.object({
  confidence_interval: z
    .number()
    .min(0)
    .max(1)
    .meta({ description: 'Width of predicted confidence interval', examples: [0.8] }),
  daily_seasonality: z
    .any()
    .meta({
      description:
        'Should daily seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      examples: [false],
    })
    .exactOptional(),
  index: z
    .string()
    .meta({
      description: 'Name of the column holding the x-axis data. Defaults to `__timestamp`.',
      examples: ['__timestamp'],
    })
    .exactOptional(),
  periods: z
    .int()
    .meta({
      description: 'Time periods (in units of `time_grain`) to predict into the future',
      examples: [7],
    }),
  time_grain: z
    .enum([
      'PT1S',
      'PT5S',
      'PT30S',
      'PT1M',
      'PT5M',
      'PT10M',
      'PT15M',
      'PT30M',
      'PT0.5H',
      'PT1H',
      'PT6H',
      'P1D',
      'P1W',
      'P1M',
      'P3M',
      'P0.25Y',
      'P1Y',
      '1969-12-28T00:00:00Z/P1W',
      '1969-12-29T00:00:00Z/P1W',
      'P1W/1970-01-03T00:00:00Z',
      'P1W/1970-01-04T00:00:00Z',
    ])
    .meta({
      description:
        'Time grain used to specify time period increments in prediction. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
      examples: ['P1D'],
    }),
  weekly_seasonality: z
    .any()
    .meta({
      description:
        'Should weekly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      examples: [false],
    })
    .exactOptional(),
  yearly_seasonality: z
    .any()
    .meta({
      description:
        'Should yearly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      examples: [false],
    })
    .exactOptional(),
})

export type ChartDataProphetOptionsSchema = z.infer<typeof ChartDataProphetOptionsSchemaSchema>

export const ChartDataQueryObjectSchema = z.object({
  annotation_layers: z
    .array(AnnotationLayerSchema)
    .nullable()
    .meta({ description: 'Annotation layers to apply to chart' })
    .exactOptional(),
  applied_time_extras: z
    .object({})
    .nullable()
    .meta({
      description: 'A mapping of temporal extras that have been applied to the query',
      examples: [{ __time_range: '1 year ago : now' }],
    })
    .exactOptional(),
  apply_fetch_values_predicate: z
    .boolean()
    .nullable()
    .meta({
      description: 'Add fetch values predicate (where clause) to query if defined in datasource',
    })
    .exactOptional(),
  columns: z
    .array(z.any())
    .nullable()
    .meta({ description: 'Columns which to select in the query.' })
    .exactOptional(),
  datasource: ChartDataDatasourceSchema.nullable().exactOptional(),
  extras: ChartDataExtrasSchema.nullable()
    .meta({ description: 'Extra parameters to add to the query.' })
    .exactOptional(),
  filters: z.array(ChartDataFilterSchema).nullable().exactOptional(),
  force_nonce: z
    .string()
    .nullable()
    .meta({
      description:
        "Per-query forced-refresh idempotency token: the async task's UUID (as returned in the 202 `task_ids`, in query order). Sent on the synchronous read-back of a forced refresh so it reads the result the task warmed instead of recomputing. Because the token is the task's identity, concurrent refreshes joining the same shared task read back under the same token. Ignored when `force` is false.",
    })
    .exactOptional(),
  granularity: z
    .string()
    .nullable()
    .meta({ description: 'Name of temporal column used for time filtering. ' })
    .exactOptional(),
  granularity_sqla: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
      deprecated: true,
    })
    .exactOptional(),
  group_others_when_limit_reached: z
    .boolean()
    .nullable()
    .default(false)
    .meta({
      description:
        "When true, groups remaining series into an 'Others' category when series limit is reached. Prevents incomplete data.",
    })
    .exactOptional(),
  groupby: z
    .array(z.any())
    .nullable()
    .meta({
      description:
        'Columns by which to group the query. This field is deprecated, use `columns` instead.',
    })
    .exactOptional(),
  grouping_sets: z
    .array(z.array(z.string()))
    .nullable()
    .default(null)
    .meta({
      description:
        'Rollup levels for non-additive totals: each entry is the list of groupby columns to group at that level (e.g. the empty list is the grand total). When set and the engine supports it, the levels are computed in a single GROUPING SETS query.',
    })
    .exactOptional(),
  having: z
    .string()
    .nullable()
    .meta({
      description:
        'HAVING clause to be added to aggregate queries using AND operator. This field is deprecated and should be passed to `extras`.',
      deprecated: true,
    })
    .exactOptional(),
  is_rowcount: z
    .boolean()
    .nullable()
    .meta({ description: 'Should the rowcount of the actual query be returned' })
    .exactOptional(),
  is_timeseries: z
    .boolean()
    .nullable()
    .meta({ description: 'Is the `query_object` a timeseries.' })
    .exactOptional(),
  metrics: z
    .array(z.any())
    .nullable()
    .meta({
      description:
        'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
    })
    .exactOptional(),
  order_desc: z
    .boolean()
    .nullable()
    .meta({ description: 'Reverse order. Default: `false`' })
    .exactOptional(),
  orderby: z
    .array(z.any())
    .nullable()
    .meta({
      description:
        'Expects a list of lists where the first element is the column name which to sort by, and the second element is a boolean.',
      examples: [
        [
          ['my_col_1', false],
          ['my_col_2', true],
        ],
      ],
    })
    .exactOptional(),
  post_processing: z
    .array(ChartDataPostProcessingOperationSchema.nullable())
    .nullable()
    .meta({
      description:
        'Post processing operations to be applied to the result set. Operations are applied to the result set in sequential order.',
    })
    .exactOptional(),
  result_type: z
    .enum([
      'columns',
      'full',
      'query',
      'results',
      'samples',
      'timegrains',
      'post_processed',
      'drill_detail',
    ])
    .nullable()
    .exactOptional(),
  row_limit: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Maximum row count (0=disabled). Default: `config["ROW_LIMIT"]`' })
    .exactOptional(),
  row_offset: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Number of rows to skip. Default: `0`' })
    .exactOptional(),
  series_columns: z
    .array(z.any())
    .nullable()
    .meta({
      description:
        'Columns to use when limiting series count. All columns must be present in the `columns` property. Requires `series_limit` and `series_limit_metric` to be set.',
    })
    .exactOptional(),
  series_limit: z
    .int()
    .nullable()
    .meta({
      description:
        'Maximum number of series. Requires `series` and `series_limit_metric` to be set.',
    })
    .exactOptional(),
  series_limit_metric: z
    .any()
    .nullable()
    .meta({
      description:
        'Metric used to limit timeseries queries by. Requires `series` and `series_limit` to be set.',
    })
    .exactOptional(),
  time_compare_full_range: z
    .boolean()
    .nullable()
    .meta({
      description:
        "When using a time comparison (time_offsets), plot each shifted series across its full time range instead of truncating it to the main series' range. Useful for comparing a partial current period against complete prior periods.",
    })
    .exactOptional(),
  time_offsets: z.array(z.string()).nullable().exactOptional(),
  time_range: z
    .string()
    .nullable()
    .meta({
      description:
        'A time rage, either expressed as a colon separated string `since : until` or human readable freeform. Valid formats for `since` and `until` are: \n- ISO 8601\n- X days/years/hours/day/year/weeks\n- X days/years/hours/day/year/weeks ago\n- X days/years/hours/day/year/weeks from now\n\nAdditionally, the following freeform can be used:\n\n- Last day\n- Last week\n- Last month\n- Last quarter\n- Last year\n- No filter\n- Last X seconds/minutes/hours/days/weeks/months/years\n- Next X seconds/minutes/hours/days/weeks/months/years\n',
      examples: ['Last week'],
    })
    .exactOptional(),
  time_shift: z
    .string()
    .nullable()
    .meta({
      description:
        'A human-readable date/time string. Please refer to [parsdatetime](https://github.com/bear/parsedatetime) documentation for details on valid values.',
    })
    .exactOptional(),
  timeseries_limit: z
    .int()
    .nullable()
    .meta({
      description:
        'Maximum row count for timeseries queries. This field is deprecated, use `series_limit` instead.Default: `0`',
    })
    .exactOptional(),
  timeseries_limit_metric: z
    .any()
    .nullable()
    .meta({
      description:
        'Metric used to limit timeseries queries by. This field is deprecated, use `series_limit_metric` instead.',
    })
    .exactOptional(),
  url_params: z
    .record(z.string(), z.string().meta({ description: 'The value of the query parameter' }))
    .nullable()
    .meta({ description: 'Optional query parameters passed to a dashboard or Explore  view' })
    .exactOptional(),
  where: z
    .string()
    .nullable()
    .meta({
      description:
        'WHERE clause to be added to queries using AND operator.This field is deprecated and should be passed to `extras`.',
      deprecated: true,
    })
    .exactOptional(),
})

export type ChartDataQueryObject = z.infer<typeof ChartDataQueryObjectSchema>

export const ChartDataQueryContextSchemaSchema = z.object({
  async_mode: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Opt this request into asynchronous execution on the Global Task Framework (requires the GLOBAL_ASYNC_QUERIES feature flag). When true the response is HTTP 202 with the query task ids to poll; when absent or false the query runs synchronously (HTTP 200). Default: `false`.',
    })
    .exactOptional(),
  client_id: z
    .string()
    .max(64)
    .nullable()
    .meta({
      description:
        "Client-generated id identifying this chart query run. When the database supports query cancellation, it lets the client stop the running query via POST /api/v1/chart/data/stop. Scoped to the requesting user, so it can never address another user's query.",
    })
    .exactOptional(),
  custom_cache_timeout: z
    .int()
    .nullable()
    .meta({ description: 'Override the default cache timeout' })
    .exactOptional(),
  datasource: ChartDataDatasourceSchema.exactOptional(),
  force: z
    .boolean()
    .nullable()
    .meta({ description: 'Should the queries be forced to load from the source. Default: `false`' })
    .exactOptional(),
  force_nonce: z
    .string()
    .nullable()
    .meta({
      description:
        "Forced-refresh idempotency token for a single-query request: the async task's UUID (as returned in the 202 `task_ids`). Sent on the synchronous read-back of a forced refresh so it reads the result the task warmed instead of recomputing; concurrent refreshes joining the same shared task read back under the same token. Multi-query requests set the per-query `force_nonce` on each query instead. Ignored when `force` is false.",
    })
    .exactOptional(),
  form_data: z.any().nullable().exactOptional(),
  queries: z.array(ChartDataQueryObjectSchema).exactOptional(),
  result_format: z.enum(['csv', 'json', 'xlsx', 'arrow']).exactOptional(),
  result_type: z
    .enum([
      'columns',
      'full',
      'query',
      'results',
      'samples',
      'timegrains',
      'post_processed',
      'drill_detail',
    ])
    .exactOptional(),
  tab_id: z
    .string()
    .nullable()
    .meta({
      description:
        "Opaque per-browser-tab id (see the frontend `getTabId`). On an async request it ref-counts this tab as a consumer of the shared chart-data task so a cancel/navigate-away from one tab doesn't abort a task another tab still awaits. Read by the API as a request-level routing hint; not part of the query context.",
    })
    .exactOptional(),
})

export type ChartDataQueryContextSchema = z.infer<typeof ChartDataQueryContextSchemaSchema>

export const ChartDataQueryTimingSchema = z.object({
  cache_resolution_ms: z.number().nullable(),
  data_acquisition_ms: z.number().nullable(),
  payload_assembly_ms: z.number().nullable(),
  query_planning_ms: z.number().nullable(),
  total_ms: z.number(),
})

export type ChartDataQueryTiming = z.infer<typeof ChartDataQueryTimingSchema>

export const ChartDataTimingSchema = z.object({
  query: ChartDataQueryTimingSchema,
  version: z.literal(1),
})

export type ChartDataTiming = z.infer<typeof ChartDataTimingSchema>

export const ChartDataResponseResultSchema = z.object({
  annotation_data: z
    .array(z.record(z.string(), z.string()))
    .nullable()
    .meta({ description: 'All requested annotation data' })
    .exactOptional(),
  applied_filters: z
    .array(z.object({}))
    .meta({ description: 'A list with applied filters' })
    .exactOptional(),
  cache_key: z.string().nullable().meta({ description: 'Unique cache key for query object' }),
  cache_timeout: z
    .int()
    .nullable()
    .meta({
      description:
        'Cache timeout in following order: custom timeout, datasource timeout, cache default timeout, config default cache timeout.',
    }),
  cached_dttm: z.string().nullable().meta({ description: 'Cache timestamp' }),
  colnames: z.array(z.string()).meta({ description: 'A list of column names' }).exactOptional(),
  coltypes: z
    .array(z.int())
    .meta({ description: 'A list of generic data types of each column' })
    .exactOptional(),
  data: z.array(z.object({})).meta({ description: 'A list with results' }).exactOptional(),
  detected_currency: z
    .string()
    .nullable()
    .default(null)
    .meta({
      description:
        'Detected ISO 4217 currency code when AUTO mode is used. Returns the currency code if all filtered data contains a single currency or null if multiple currencies are present.',
    })
    .exactOptional(),
  error: z.string().nullable().meta({ description: 'Error' }).exactOptional(),
  from_dttm: z
    .int()
    .nullable()
    .meta({ description: 'Start timestamp of time range' })
    .exactOptional(),
  is_cached: z.boolean().meta({ description: 'Is the result cached' }),
  queried_dttm: z
    .string()
    .nullable()
    .meta({ description: 'UTC timestamp when the query was executed (ISO 8601 format)' }),
  query: z
    .string()
    .nullable()
    .meta({
      description: 'The executed query statement. May be absent when validation errors occur.',
    })
    .exactOptional(),
  rejected_filters: z
    .array(z.object({}))
    .meta({ description: 'A list with rejected filters' })
    .exactOptional(),
  rowcount: z.int().meta({ description: 'Amount of rows in result set' }).exactOptional(),
  semantic_cache_status: z
    .enum(['HIT', 'MISS', 'MIXED'])
    .nullable()
    .meta({
      description:
        'Semantic containment cache provenance of this query: HIT when every semantic query behind it was served from containment, MISS when none was, MIXED when only some were (for example a time-comparison offset).',
    })
    .exactOptional(),
  stacktrace: z
    .string()
    .nullable()
    .meta({ description: 'Stacktrace if there was an error' })
    .exactOptional(),
  status: z
    .enum(['stopped', 'failed', 'pending', 'running', 'scheduled', 'success', 'timed_out'])
    .meta({ description: 'Status of the query' })
    .exactOptional(),
  timing: ChartDataTimingSchema.meta({
    description:
      'Optional versioned query lifecycle timing breakdown in milliseconds. Present only when CHART_DATA_INCLUDE_TIMING is enabled; disabled by default.',
  }).exactOptional(),
  to_dttm: z.int().nullable().meta({ description: 'End timestamp of time range' }).exactOptional(),
  warning: z
    .string()
    .nullable()
    .meta({ description: 'Warning message when results were truncated' })
    .exactOptional(),
})

export type ChartDataResponseResult = z.infer<typeof ChartDataResponseResultSchema>

export const DashboardFilterInfoSchema = z.object({
  column: z
    .string()
    .nullable()
    .meta({ description: 'Target column name for the filter' })
    .exactOptional(),
  id: z.string().meta({ description: 'The native filter ID' }),
  name: z.string().meta({ description: 'The native filter name' }),
  status: z
    .string()
    .meta({
      description:
        "Filter status: 'applied' (default value was included in the query), 'not_applied' (filter had no default value and was omitted, matching dashboard initial-load behavior), or 'not_applied_uses_default_to_first_item_prequery' (filter uses defaultToFirstItem which requires a pre-query to resolve and cannot be applied server-side)",
    }),
})

export type DashboardFilterInfo = z.infer<typeof DashboardFilterInfoSchema>

export const DashboardFiltersResponseSchemaSchema = z.object({
  filters: z
    .array(DashboardFilterInfoSchema)
    .meta({
      description:
        'Metadata about each in-scope dashboard native filter and whether its default value was applied to the query',
    })
    .exactOptional(),
})

export type DashboardFiltersResponseSchema = z.infer<typeof DashboardFiltersResponseSchemaSchema>

export const ChartDataResponseSchemaSchema = z.object({
  dashboard_filters: DashboardFiltersResponseSchemaSchema.meta({
    description:
      'Metadata about dashboard native filters applied to the query. Only present when filters_dashboard_id is provided.',
  }).exactOptional(),
  result: z
    .array(ChartDataResponseResultSchema)
    .meta({ description: 'A list of results for each corresponding query in the request.' })
    .exactOptional(),
})

export type ChartDataResponseSchema = z.infer<typeof ChartDataResponseSchemaSchema>

export const ChartDataRestApiGetSchema = z.object({ id: z.int().exactOptional() })

export type ChartDataRestApiGet = z.infer<typeof ChartDataRestApiGetSchema>

export const ChartDataRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type ChartDataRestApiGetListUser = z.infer<typeof ChartDataRestApiGetListUserSchema>

export const ChartDataRestApiGetListUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type ChartDataRestApiGetListUser1 = z.infer<typeof ChartDataRestApiGetListUser1Schema>

export const ChartDataRestApiGetListDashboardSchema = z.object({
  dashboard_title: z.string().max(500).nullable().exactOptional(),
  id: z.int().exactOptional(),
})

export type ChartDataRestApiGetListDashboard = z.infer<
  typeof ChartDataRestApiGetListDashboardSchema
>

export const ChartDataRestApiGetListSubjectSchema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type ChartDataRestApiGetListSubject = z.infer<typeof ChartDataRestApiGetListSubjectSchema>

export const ChartDataRestApiGetListUser2Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type ChartDataRestApiGetListUser2 = z.infer<typeof ChartDataRestApiGetListUser2Schema>

export const ChartDataRestApiGetListSqlaTableSchema = z.object({
  default_endpoint: z.string().nullable().exactOptional(),
  table_name: z.string().max(250),
})

export type ChartDataRestApiGetListSqlaTable = z.infer<
  typeof ChartDataRestApiGetListSqlaTableSchema
>

export const ChartDataRestApiGetListTagSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(250).nullable().exactOptional(),
  type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
})

export type ChartDataRestApiGetListTag = z.infer<typeof ChartDataRestApiGetListTagSchema>

export const ChartDataRestApiGetListSubject1Schema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type ChartDataRestApiGetListSubject1 = z.infer<typeof ChartDataRestApiGetListSubject1Schema>

export const ChartDataRestApiGetListSchema = z.object({
  cache_timeout: z.int().nullable().exactOptional(),
  certification_details: z.string().nullable().exactOptional(),
  certified_by: z.string().nullable().exactOptional(),
  changed_by: ChartDataRestApiGetListUserSchema.exactOptional(),
  changed_by_name: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_dttm: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_utc: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: ChartDataRestApiGetListUser1Schema.exactOptional(),
  created_by_name: z.any().meta({ readOnly: true }).exactOptional(),
  created_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  dashboards: z.array(ChartDataRestApiGetListDashboardSchema).exactOptional(),
  datasource_id: z.int().nullable().exactOptional(),
  datasource_name_text: z.any().meta({ readOnly: true }).exactOptional(),
  datasource_type: z.string().max(200).nullable().exactOptional(),
  datasource_url: z.any().meta({ readOnly: true }).exactOptional(),
  description: z.string().nullable().exactOptional(),
  description_markeddown: z.any().meta({ readOnly: true }).exactOptional(),
  edit_url: z.any().meta({ readOnly: true }).exactOptional(),
  editors: z.array(ChartDataRestApiGetListSubjectSchema).exactOptional(),
  form_data: z.any().meta({ readOnly: true }).exactOptional(),
  id: z.int().exactOptional(),
  is_managed_externally: z.boolean().exactOptional(),
  last_saved_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_saved_by: ChartDataRestApiGetListUser2Schema.exactOptional(),
  localized_name: z.any().meta({ readOnly: true }).exactOptional(),
  params: z.string().nullable().exactOptional(),
  slice_name: z.string().max(250).nullable().exactOptional(),
  slice_url: z.any().meta({ readOnly: true }).exactOptional(),
  table: ChartDataRestApiGetListSqlaTableSchema.exactOptional(),
  tags: z.array(ChartDataRestApiGetListTagSchema).exactOptional(),
  thumbnail_url: z.any().meta({ readOnly: true }).exactOptional(),
  url: z.any().meta({ readOnly: true }).exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  viewers: z.array(ChartDataRestApiGetListSubject1Schema).exactOptional(),
  viz_type: z.string().max(250).nullable().exactOptional(),
})

export type ChartDataRestApiGetList = z.infer<typeof ChartDataRestApiGetListSchema>

export const ChartDataRestApiPostSchema = z.object({
  cache_timeout: z
    .int()
    .nullable()
    .meta({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    })
    .exactOptional(),
  certification_details: z
    .string()
    .nullable()
    .meta({ description: 'Details of the certification' })
    .exactOptional(),
  certified_by: z
    .string()
    .nullable()
    .meta({ description: 'Person or group that has certified this chart' })
    .exactOptional(),
  dashboards: z
    .array(z.int().meta({ description: 'A list of dashboards to include this new chart to.' }))
    .exactOptional(),
  datasource_id: z
    .int()
    .meta({
      description:
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
    }),
  datasource_name: z
    .string()
    .nullable()
    .meta({ description: 'The datasource name.' })
    .exactOptional(),
  datasource_type: z
    .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
    .meta({ description: 'The type of dataset/datasource identified on `datasource_id`.' }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'A description of the chart propose.' })
    .exactOptional(),
  editors: z
    .array(
      z
        .xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
        ])
        .meta({
          description: 'Subject IDs or explicit principal references that can alter the chart.',
        }),
    )
    .exactOptional(),
  external_url: z.string().nullable().exactOptional(),
  is_managed_externally: z.boolean().nullable().exactOptional(),
  params: z
    .string()
    .nullable()
    .meta({
      description:
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
    })
    .exactOptional(),
  query_context: z
    .string()
    .nullable()
    .meta({
      description:
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
    })
    .exactOptional(),
  query_context_generation: z
    .boolean()
    .nullable()
    .meta({
      description:
        'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
    })
    .exactOptional(),
  slice_name: z.string().min(1).max(250).meta({ description: 'The name of the chart.' }),
  uuid: z.uuid().nullable().exactOptional(),
  viewers: z
    .array(
      z
        .xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
        ])
        .meta({
          description: 'Subject IDs or explicit principal references that can view the chart.',
        }),
    )
    .exactOptional(),
  viz_type: z
    .string()
    .min(0)
    .max(250)
    .meta({
      description: 'The type of chart visualization used.',
      examples: [['bar', 'area', 'table']],
    })
    .exactOptional(),
})

export type ChartDataRestApiPost = z.infer<typeof ChartDataRestApiPostSchema>

export const ChartDataRestApiPutSchema = z.object({
  cache_timeout: z
    .int()
    .nullable()
    .meta({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    })
    .exactOptional(),
  certification_details: z
    .string()
    .nullable()
    .meta({ description: 'Details of the certification' })
    .exactOptional(),
  certified_by: z
    .string()
    .nullable()
    .meta({ description: 'Person or group that has certified this chart' })
    .exactOptional(),
  dashboards: z
    .array(z.int().meta({ description: 'A list of dashboards to include this new chart to.' }))
    .exactOptional(),
  datasource_id: z
    .int()
    .nullable()
    .meta({
      description:
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
    })
    .exactOptional(),
  datasource_type: z
    .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
    .nullable()
    .meta({ description: 'The type of dataset/datasource identified on `datasource_id`.' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'A description of the chart propose.' })
    .exactOptional(),
  editors: z
    .array(
      z
        .xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
        ])
        .meta({
          description: 'Subject IDs or explicit principal references that can alter the chart.',
        }),
    )
    .exactOptional(),
  external_url: z.string().nullable().exactOptional(),
  is_managed_externally: z.boolean().nullable().exactOptional(),
  normalization_changes: z
    .array(
      z.object({
        control: z.string().max(256),
        from_present: z.boolean(),
        from_value: z.any().exactOptional(),
        to_present: z.boolean(),
        to_value: z.any().exactOptional(),
      }),
    )
    .max(256)
    .nullable()
    .meta({
      description:
        'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
      writeOnly: true,
    })
    .exactOptional(),
  params: z
    .string()
    .nullable()
    .meta({
      description:
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
    })
    .exactOptional(),
  query_context: z
    .string()
    .nullable()
    .meta({
      description:
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
    })
    .exactOptional(),
  query_context_generation: z
    .boolean()
    .nullable()
    .meta({
      description:
        'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
    })
    .exactOptional(),
  slice_name: z
    .string()
    .min(0)
    .max(250)
    .nullable()
    .meta({ description: 'The name of the chart.' })
    .exactOptional(),
  tags: z
    .array(z.int().meta({ description: 'Tags to be associated with the chart' }))
    .exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  viewers: z
    .array(
      z
        .xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
        ])
        .meta({
          description: 'Subject IDs or explicit principal references that can view the chart.',
        }),
    )
    .exactOptional(),
  viz_type: z
    .string()
    .min(0)
    .max(250)
    .nullable()
    .meta({
      description: 'The type of chart visualization used.',
      examples: [['bar', 'area', 'table']],
    })
    .exactOptional(),
})

export type ChartDataRestApiPut = z.infer<typeof ChartDataRestApiPutSchema>

export const ChartDataRollingOptionsSchemaSchema = z.object({
  center: z
    .boolean()
    .meta({
      description: 'Should the label be at the center of the window.Default: `false`',
      examples: [false],
    })
    .exactOptional(),
  columns: z
    .object({})
    .meta({
      description:
        "columns on which to perform rolling, mapping source column to target column. For instance, `{'y': 'y'}` will replace the column `y` with the rolling value in `y`, while `{'y': 'y2'}` will add a column `y2` based on rolling values calculated from `y`, leaving the original column `y` unchanged.",
      examples: [{ sales: 'weekly_rolling_sales' }],
    }),
  min_periods: z
    .int()
    .meta({
      description:
        'The minimum amount of periods required for a row to be included in the result set.',
      examples: [7],
    })
    .exactOptional(),
  rolling_type: z
    .enum([
      'average',
      'argmin',
      'argmax',
      'cumsum',
      'cumprod',
      'max',
      'mean',
      'median',
      'nansum',
      'nanmin',
      'nanmax',
      'nanmean',
      'nanmedian',
      'nanpercentile',
      'min',
      'percentile',
      'prod',
      'product',
      'std',
      'sum',
      'var',
    ])
    .meta({
      description: 'Type of rolling window. Any numpy function will work.',
      examples: ['percentile'],
    }),
  rolling_type_options: z
    .object({})
    .meta({
      description:
        'Optional options to pass to rolling method. Needed for e.g. quantile operation.',
      examples: [{}],
    })
    .exactOptional(),
  win_type: z
    .enum([
      'boxcar',
      'triang',
      'blackman',
      'hamming',
      'bartlett',
      'parzen',
      'bohman',
      'blackmanharris',
      'nuttall',
      'barthann',
      'kaiser',
      'gaussian',
      'general_gaussian',
      'slepian',
      'exponential',
    ])
    .meta({
      description:
        'Type of window function. See [SciPy window functions](https://docs.scipy.org/doc/scipy/reference /signal.windows.html#module-scipy.signal.windows) for more details. Some window functions require passing additional parameters to `rolling_type_options`. For instance, to use `gaussian`, the parameter `std` needs to be provided.',
    })
    .exactOptional(),
  window: z
    .int()
    .min(1)
    .max(10000)
    .meta({ description: 'Size of the rolling window in days.', examples: [7] }),
})

export type ChartDataRollingOptionsSchema = z.infer<typeof ChartDataRollingOptionsSchemaSchema>

export const ChartDataSelectOptionsSchemaSchema = z.object({
  columns: z
    .array(z.string())
    .meta({
      description:
        'Columns which to select from the input data, in the desired order. If columns are renamed, the original column name should be referenced here.',
      examples: [['country', 'gender', 'age']],
    })
    .exactOptional(),
  exclude: z
    .array(z.string())
    .meta({ description: 'Columns to exclude from selection.', examples: [['my_temp_column']] })
    .exactOptional(),
  rename: z
    .array(z.object({}))
    .meta({
      description:
        "columns which to rename, mapping source column to target column. For instance, `{'y': 'y2'}` will rename the column `y` to `y2`.",
      examples: [[{ age: 'average_age' }]],
    })
    .exactOptional(),
})

export type ChartDataSelectOptionsSchema = z.infer<typeof ChartDataSelectOptionsSchemaSchema>

export const ChartDataSortOptionsSchemaSchema = z.object({
  ascending: z
    .any()
    .meta({
      description:
        'Sort ascending (the default) or descending. A list of booleans may be given to set the direction per entry in `by`.',
      examples: [true],
    })
    .exactOptional(),
  by: z
    .any()
    .meta({
      description:
        'Name, or list of names, of the columns to sort by. Ignored when `is_sort_index` is set.',
      examples: ['country'],
    })
    .exactOptional(),
  is_sort_index: z
    .boolean()
    .meta({
      description: 'Whether to sort by the index rather than by column values.',
      examples: [true],
    })
    .exactOptional(),
})

export type ChartDataSortOptionsSchema = z.infer<typeof ChartDataSortOptionsSchemaSchema>

export const ChartDataStopSchemaSchema = z.object({
  client_id: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        "The `client_id` sent with the chart-data request whose query should be cancelled. Resolved within the requesting user's own in-flight queries only.",
    }),
})

export type ChartDataStopSchema = z.infer<typeof ChartDataStopSchemaSchema>

export const ChartEntityResponseSchemaSchema = z.object({
  cache_timeout: z
    .int()
    .meta({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    })
    .exactOptional(),
  certification_details: z
    .string()
    .meta({ description: 'Details of the certification' })
    .exactOptional(),
  certified_by: z
    .string()
    .meta({ description: 'Person or group that has certified this chart' })
    .exactOptional(),
  changed_on: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The ISO date that the chart was last changed.' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'A description of the chart propose.' })
    .exactOptional(),
  description_markeddown: z
    .string()
    .meta({ description: 'Sanitized HTML version of the chart description.' })
    .exactOptional(),
  form_data: z
    .object({})
    .meta({
      description: "Form data from the Explore controls used to form the chart's data query.",
    })
    .exactOptional(),
  id: z.int().meta({ description: 'The id of the chart.' }).exactOptional(),
  localized_name: z
    .string()
    .nullable()
    .meta({
      description:
        "The chart name resolved for the viewer's locale (read-only). Falls back to slice_name when no translation applies.",
      readOnly: true,
    })
    .exactOptional(),
  slice_name: z.string().meta({ description: 'The name of the chart.' }).exactOptional(),
  slice_url: z.string().meta({ description: 'The URL of the chart.' }).exactOptional(),
})

export type ChartEntityResponseSchema = z.infer<typeof ChartEntityResponseSchemaSchema>

export const ChartFavStarResponseResultSchema = z.object({
  id: z.int().meta({ description: 'The Chart id' }).exactOptional(),
  value: z.boolean().meta({ description: 'The FaveStar value' }).exactOptional(),
})

export type ChartFavStarResponseResult = z.infer<typeof ChartFavStarResponseResultSchema>

export const ChartGetDatasourceObjectDataResponseSchema = z.object({
  datasource_id: z.int().meta({ description: 'The datasource identifier' }).exactOptional(),
  datasource_type: z.int().meta({ description: 'The datasource type' }).exactOptional(),
})

export type ChartGetDatasourceObjectDataResponse = z.infer<
  typeof ChartGetDatasourceObjectDataResponseSchema
>

export const ChartGetDatasourceObjectResponseSchema = z.object({
  label: z.string().meta({ description: 'The name of the datasource' }).exactOptional(),
  value: ChartGetDatasourceObjectDataResponseSchema.exactOptional(),
})

export type ChartGetDatasourceObjectResponse = z.infer<
  typeof ChartGetDatasourceObjectResponseSchema
>

export const ChartGetDatasourceResponseSchemaSchema = z.object({
  count: z.int().meta({ description: 'The total number of datasources' }).exactOptional(),
  result: ChartGetDatasourceObjectResponseSchema.exactOptional(),
})

export type ChartGetDatasourceResponseSchema = z.infer<
  typeof ChartGetDatasourceResponseSchemaSchema
>

export const DashboardSchema = z.object({
  dashboard_title: z.string().exactOptional(),
  id: z.int().exactOptional(),
  json_metadata: z.string().exactOptional(),
})

export type Dashboard = z.infer<typeof DashboardSchema>

export const SubjectResponseSchema = z.object({
  id: z.int().exactOptional(),
  img: z.string().exactOptional(),
  label: z.string().exactOptional(),
  secondary_label: z.string().exactOptional(),
  type: z.int().exactOptional(),
})

export type SubjectResponse = z.infer<typeof SubjectResponseSchema>

export const TagSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const ChartGetResponseSchemaSchema = z.object({
  cache_timeout: z.string().exactOptional(),
  certification_details: z.string().exactOptional(),
  certified_by: z.string().exactOptional(),
  changed_on_delta_humanized: z.string().exactOptional(),
  dashboards: z.array(DashboardSchema).exactOptional(),
  datasource_id: z.int().exactOptional(),
  datasource_name_text: z.any().meta({ readOnly: true }).exactOptional(),
  datasource_type: z.string().exactOptional(),
  datasource_url: z.any().meta({ readOnly: true }).exactOptional(),
  datasource_uuid: z.uuid().exactOptional(),
  description: z.string().exactOptional(),
  editors: z.array(SubjectResponseSchema).exactOptional(),
  id: z.int().meta({ description: 'The id of the chart.' }).exactOptional(),
  is_managed_externally: z.boolean().exactOptional(),
  localized_name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  params: z.string().exactOptional(),
  query_context: z.string().exactOptional(),
  slice_name: z.string().exactOptional(),
  tags: z.array(TagSchema).exactOptional(),
  thumbnail_url: z.string().exactOptional(),
  url: z.string().exactOptional(),
  uuid: z.uuid().exactOptional(),
  viewers: z.array(SubjectResponseSchema).exactOptional(),
  viz_type: z.string().exactOptional(),
})

export type ChartGetResponseSchema = z.infer<typeof ChartGetResponseSchemaSchema>

export const ChartRestApiGetSchema = z.object({ id: z.int().exactOptional() })

export type ChartRestApiGet = z.infer<typeof ChartRestApiGetSchema>

export const ChartRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type ChartRestApiGetListUser = z.infer<typeof ChartRestApiGetListUserSchema>

export const ChartRestApiGetListUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type ChartRestApiGetListUser1 = z.infer<typeof ChartRestApiGetListUser1Schema>

export const ChartRestApiGetListDashboardSchema = z.object({
  dashboard_title: z.string().max(500).nullable().exactOptional(),
  id: z.int().exactOptional(),
})

export type ChartRestApiGetListDashboard = z.infer<typeof ChartRestApiGetListDashboardSchema>

export const ChartRestApiGetListSubjectSchema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type ChartRestApiGetListSubject = z.infer<typeof ChartRestApiGetListSubjectSchema>

export const ChartRestApiGetListUser2Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type ChartRestApiGetListUser2 = z.infer<typeof ChartRestApiGetListUser2Schema>

export const ChartRestApiGetListSqlaTableSchema = z.object({
  default_endpoint: z.string().nullable().exactOptional(),
  table_name: z.string().max(250),
})

export type ChartRestApiGetListSqlaTable = z.infer<typeof ChartRestApiGetListSqlaTableSchema>

export const ChartRestApiGetListTagSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(250).nullable().exactOptional(),
  type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
})

export type ChartRestApiGetListTag = z.infer<typeof ChartRestApiGetListTagSchema>

export const ChartRestApiGetListSubject1Schema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type ChartRestApiGetListSubject1 = z.infer<typeof ChartRestApiGetListSubject1Schema>

export const ChartRestApiGetListSchema = z.object({
  cache_timeout: z.int().nullable().exactOptional(),
  certification_details: z.string().nullable().exactOptional(),
  certified_by: z.string().nullable().exactOptional(),
  changed_by: ChartRestApiGetListUserSchema.exactOptional(),
  changed_by_name: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_dttm: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_utc: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: ChartRestApiGetListUser1Schema.exactOptional(),
  created_by_name: z.any().meta({ readOnly: true }).exactOptional(),
  created_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  dashboards: z.array(ChartRestApiGetListDashboardSchema).exactOptional(),
  datasource_id: z.int().nullable().exactOptional(),
  datasource_name_text: z.any().meta({ readOnly: true }).exactOptional(),
  datasource_type: z.string().max(200).nullable().exactOptional(),
  datasource_url: z.any().meta({ readOnly: true }).exactOptional(),
  description: z.string().nullable().exactOptional(),
  description_markeddown: z.any().meta({ readOnly: true }).exactOptional(),
  edit_url: z.any().meta({ readOnly: true }).exactOptional(),
  editors: z.array(ChartRestApiGetListSubjectSchema).exactOptional(),
  form_data: z.any().meta({ readOnly: true }).exactOptional(),
  id: z.int().exactOptional(),
  is_managed_externally: z.boolean().exactOptional(),
  last_saved_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_saved_by: ChartRestApiGetListUser2Schema.exactOptional(),
  localized_name: z.any().meta({ readOnly: true }).exactOptional(),
  params: z.string().nullable().exactOptional(),
  slice_name: z.string().max(250).nullable().exactOptional(),
  slice_url: z.any().meta({ readOnly: true }).exactOptional(),
  table: ChartRestApiGetListSqlaTableSchema.exactOptional(),
  tags: z.array(ChartRestApiGetListTagSchema).exactOptional(),
  thumbnail_url: z.any().meta({ readOnly: true }).exactOptional(),
  url: z.any().meta({ readOnly: true }).exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  viewers: z.array(ChartRestApiGetListSubject1Schema).exactOptional(),
  viz_type: z.string().max(250).nullable().exactOptional(),
})

export type ChartRestApiGetList = z.infer<typeof ChartRestApiGetListSchema>

export const ChartRestApiPostSchema = z.object({
  cache_timeout: z
    .int()
    .nullable()
    .meta({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    })
    .exactOptional(),
  certification_details: z
    .string()
    .nullable()
    .meta({ description: 'Details of the certification' })
    .exactOptional(),
  certified_by: z
    .string()
    .nullable()
    .meta({ description: 'Person or group that has certified this chart' })
    .exactOptional(),
  dashboards: z
    .array(z.int().meta({ description: 'A list of dashboards to include this new chart to.' }))
    .exactOptional(),
  datasource_id: z
    .int()
    .meta({
      description:
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
    }),
  datasource_name: z
    .string()
    .nullable()
    .meta({ description: 'The datasource name.' })
    .exactOptional(),
  datasource_type: z
    .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
    .meta({ description: 'The type of dataset/datasource identified on `datasource_id`.' }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'A description of the chart propose.' })
    .exactOptional(),
  editors: z
    .array(
      z
        .xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
        ])
        .meta({
          description: 'Subject IDs or explicit principal references that can alter the chart.',
        }),
    )
    .exactOptional(),
  external_url: z.string().nullable().exactOptional(),
  is_managed_externally: z.boolean().nullable().exactOptional(),
  params: z
    .string()
    .nullable()
    .meta({
      description:
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
    })
    .exactOptional(),
  query_context: z
    .string()
    .nullable()
    .meta({
      description:
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
    })
    .exactOptional(),
  query_context_generation: z
    .boolean()
    .nullable()
    .meta({
      description:
        'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
    })
    .exactOptional(),
  slice_name: z.string().min(1).max(250).meta({ description: 'The name of the chart.' }),
  uuid: z.uuid().nullable().exactOptional(),
  viewers: z
    .array(
      z
        .xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
        ])
        .meta({
          description: 'Subject IDs or explicit principal references that can view the chart.',
        }),
    )
    .exactOptional(),
  viz_type: z
    .string()
    .min(0)
    .max(250)
    .meta({
      description: 'The type of chart visualization used.',
      examples: [['bar', 'area', 'table']],
    })
    .exactOptional(),
})

export type ChartRestApiPost = z.infer<typeof ChartRestApiPostSchema>

export const ChartRestApiPutSchema = z.object({
  cache_timeout: z
    .int()
    .nullable()
    .meta({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    })
    .exactOptional(),
  certification_details: z
    .string()
    .nullable()
    .meta({ description: 'Details of the certification' })
    .exactOptional(),
  certified_by: z
    .string()
    .nullable()
    .meta({ description: 'Person or group that has certified this chart' })
    .exactOptional(),
  dashboards: z
    .array(z.int().meta({ description: 'A list of dashboards to include this new chart to.' }))
    .exactOptional(),
  datasource_id: z
    .int()
    .nullable()
    .meta({
      description:
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
    })
    .exactOptional(),
  datasource_type: z
    .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
    .nullable()
    .meta({ description: 'The type of dataset/datasource identified on `datasource_id`.' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'A description of the chart propose.' })
    .exactOptional(),
  editors: z
    .array(
      z
        .xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
        ])
        .meta({
          description: 'Subject IDs or explicit principal references that can alter the chart.',
        }),
    )
    .exactOptional(),
  external_url: z.string().nullable().exactOptional(),
  is_managed_externally: z.boolean().nullable().exactOptional(),
  normalization_changes: z
    .array(
      z.object({
        control: z.string().max(256),
        from_present: z.boolean(),
        from_value: z.any().exactOptional(),
        to_present: z.boolean(),
        to_value: z.any().exactOptional(),
      }),
    )
    .max(256)
    .nullable()
    .meta({
      description:
        'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
      writeOnly: true,
    })
    .exactOptional(),
  params: z
    .string()
    .nullable()
    .meta({
      description:
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
    })
    .exactOptional(),
  query_context: z
    .string()
    .nullable()
    .meta({
      description:
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
    })
    .exactOptional(),
  query_context_generation: z
    .boolean()
    .nullable()
    .meta({
      description:
        'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
    })
    .exactOptional(),
  slice_name: z
    .string()
    .min(0)
    .max(250)
    .nullable()
    .meta({ description: 'The name of the chart.' })
    .exactOptional(),
  tags: z
    .array(z.int().meta({ description: 'Tags to be associated with the chart' }))
    .exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  viewers: z
    .array(
      z
        .xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
        ])
        .meta({
          description: 'Subject IDs or explicit principal references that can view the chart.',
        }),
    )
    .exactOptional(),
  viz_type: z
    .string()
    .min(0)
    .max(250)
    .nullable()
    .meta({
      description: 'The type of chart visualization used.',
      examples: [['bar', 'area', 'table']],
    })
    .exactOptional(),
})

export type ChartRestApiPut = z.infer<typeof ChartRestApiPutSchema>

export const CssTemplateRestApiGetUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type CssTemplateRestApiGetUser = z.infer<typeof CssTemplateRestApiGetUserSchema>

export const CssTemplateRestApiGetUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type CssTemplateRestApiGetUser1 = z.infer<typeof CssTemplateRestApiGetUser1Schema>

export const CssTemplateRestApiGetSchema = z.object({
  changed_by: CssTemplateRestApiGetUserSchema.exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: CssTemplateRestApiGetUser1Schema.exactOptional(),
  css: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  template_name: z.string().max(250).nullable().exactOptional(),
})

export type CssTemplateRestApiGet = z.infer<typeof CssTemplateRestApiGetSchema>

export const CssTemplateRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type CssTemplateRestApiGetListUser = z.infer<typeof CssTemplateRestApiGetListUserSchema>

export const CssTemplateRestApiGetListUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type CssTemplateRestApiGetListUser1 = z.infer<typeof CssTemplateRestApiGetListUser1Schema>

export const CssTemplateRestApiGetListSchema = z.object({
  changed_by: CssTemplateRestApiGetListUserSchema.exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: CssTemplateRestApiGetListUser1Schema.exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  css: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  template_name: z.string().max(250).nullable().exactOptional(),
})

export type CssTemplateRestApiGetList = z.infer<typeof CssTemplateRestApiGetListSchema>

export const CssTemplateRestApiPostSchema = z.object({
  css: z.string().nullable().exactOptional(),
  template_name: z.string().max(250).nullable().exactOptional(),
})

export type CssTemplateRestApiPost = z.infer<typeof CssTemplateRestApiPostSchema>

export const CssTemplateRestApiPutSchema = z.object({
  css: z.string().nullable().exactOptional(),
  template_name: z.string().max(250).nullable().exactOptional(),
})

export type CssTemplateRestApiPut = z.infer<typeof CssTemplateRestApiPutSchema>

export const CurrentUserPutSchemaSchema = z.object({
  current_password: z
    .string()
    .meta({
      description: "The current user's existing password; required when the account has one",
      writeOnly: true,
    })
    .exactOptional(),
  first_name: z
    .string()
    .min(1)
    .max(64)
    .meta({ description: "The current user's first name" })
    .exactOptional(),
  last_name: z
    .string()
    .min(1)
    .max(64)
    .meta({ description: "The current user's last name" })
    .exactOptional(),
  password: z
    .string()
    .meta({
      description:
        "The current user's new password; requires current_password when the account already has one",
    })
    .exactOptional(),
})

export type CurrentUserPutSchema = z.infer<typeof CurrentUserPutSchemaSchema>

export const DashboardCacheScreenshotResponseSchemaSchema = z.object({
  cache_key: z.string().meta({ description: 'The cache key' }).exactOptional(),
  dashboard_url: z
    .string()
    .meta({ description: 'The url to render the dashboard' })
    .exactOptional(),
  image_url: z.string().meta({ description: 'The url to fetch the screenshot' }).exactOptional(),
  task_status: z
    .string()
    .meta({ description: 'The status of the async screenshot' })
    .exactOptional(),
  task_timeout_seconds: z
    .int()
    .meta({ description: 'The client wait budget for the Pending and Computing task states' })
    .exactOptional(),
  task_updated_at: z
    .string()
    .meta({ description: 'The timestamp of the last change in status' })
    .exactOptional(),
})

export type DashboardCacheScreenshotResponseSchema = z.infer<
  typeof DashboardCacheScreenshotResponseSchemaSchema
>

export const DashboardChartCustomizationsConfigUpdateSchemaSchema = z.object({
  deleted: z.array(z.string()).exactOptional(),
  modified: z.array(z.any()).exactOptional(),
  reordered: z.array(z.string()).exactOptional(),
})

export type DashboardChartCustomizationsConfigUpdateSchema = z.infer<
  typeof DashboardChartCustomizationsConfigUpdateSchemaSchema
>

export const DashboardColorsConfigUpdateSchemaSchema = z.object({
  color_namespace: z.string().nullable().exactOptional(),
  color_scheme: z.string().nullable().exactOptional(),
  color_scheme_domain: z.array(z.string()).exactOptional(),
  label_colors: z.object({}).exactOptional(),
  map_label_colors: z.object({}).exactOptional(),
  shared_label_colors: z.array(z.string()).exactOptional(),
})

export type DashboardColorsConfigUpdateSchema = z.infer<
  typeof DashboardColorsConfigUpdateSchemaSchema
>

export const DashboardCopySchemaSchema = z.object({
  css: z.string().meta({ description: 'Override CSS for the dashboard.' }).exactOptional(),
  dashboard_title: z
    .string()
    .min(0)
    .max(500)
    .nullable()
    .meta({ description: 'A title for the dashboard.' })
    .exactOptional(),
  duplicate_slices: z
    .boolean()
    .meta({ description: 'Whether or not to also copy all charts on the dashboard' })
    .exactOptional(),
  json_metadata: z
    .string()
    .meta({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    }),
  replace_metadata: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Use json_metadata as the complete copy settings instead of merging with the source dashboard's settings. Defaults to false. Chart-specific settings are pruned and remapped in both modes.",
    })
    .exactOptional(),
})

export type DashboardCopySchema = z.infer<typeof DashboardCopySchemaSchema>

export const DatabaseSchema = z.object({
  allow_multi_catalog: z.boolean().exactOptional(),
  allows_cost_estimate: z.boolean().exactOptional(),
  allows_subquery: z.boolean().exactOptional(),
  allows_virtual_table_explore: z.boolean().exactOptional(),
  backend: z.string().exactOptional(),
  disable_data_preview: z.boolean().exactOptional(),
  disable_drill_to_detail: z.boolean().exactOptional(),
  explore_database_id: z.int().exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
})

export type Database = z.infer<typeof DatabaseSchema>

export const DashboardDatasetSchemaSchema = z.object({
  always_filter_main_dttm: z.boolean().exactOptional(),
  cache_timeout: z.int().exactOptional(),
  chart_display_labels: z
    .record(z.string(), z.record(z.string(), z.string()))
    .meta({
      description:
        'Display labels keyed by member chart ID, then by the raw column or metric ID that chart uses. Only charts the caller can access and labels configured for their saved dimensions and metrics are included; omitted for semantic views, when there are none, or when the caller has datasource access and already receives verbose_map.',
    })
    .exactOptional(),
  column_formats: z.object({}).exactOptional(),
  column_names: z.array(z.string()).exactOptional(),
  column_types: z.array(z.int()).exactOptional(),
  columns: z.array(z.object({})).exactOptional(),
  currency_code_column: z.string().exactOptional(),
  database: DatabaseSchema.exactOptional(),
  datasource_name: z.string().exactOptional(),
  default_endpoint: z.string().exactOptional(),
  edit_url: z.string().exactOptional(),
  editors: z.array(SubjectResponseSchema).exactOptional(),
  fetch_values_predicate: z.string().exactOptional(),
  filter_select: z.boolean().exactOptional(),
  filter_select_enabled: z.boolean().exactOptional(),
  granularity_sqla: z.array(z.array(z.string())).exactOptional(),
  health_check_message: z.string().exactOptional(),
  id: z.int().exactOptional(),
  is_sqllab_view: z.boolean().exactOptional(),
  main_dttm_col: z.string().exactOptional(),
  metadata_error: z
    .string()
    .meta({ description: 'Validation error for this dataset only.' })
    .exactOptional(),
  metrics: z.array(z.object({})).exactOptional(),
  name: z.string().exactOptional(),
  normalize_columns: z.boolean().exactOptional(),
  offset: z.int().exactOptional(),
  order_by_choices: z.array(z.array(z.string())).exactOptional(),
  params: z.string().exactOptional(),
  parent: z.object({}).exactOptional(),
  partition_column: z.string().nullable().exactOptional(),
  partition_filter_mapping: z.object({}).nullable().exactOptional(),
  partition_mapped_column: z.string().nullable().exactOptional(),
  perm: z.string().exactOptional(),
  schema: z.string().exactOptional(),
  select_star: z.string().exactOptional(),
  semantic_view_features: z.array(z.string()).exactOptional(),
  sql: z.string().exactOptional(),
  supports_drill_to_detail: z.boolean().exactOptional(),
  supports_samples: z.boolean().exactOptional(),
  table_name: z.string().exactOptional(),
  template_params: z.string().exactOptional(),
  time_grain_sqla: z.array(z.array(z.string())).exactOptional(),
  type: z.string().exactOptional(),
  uid: z.string().exactOptional(),
  verbose_map: z.record(z.string(), z.string()).exactOptional(),
})

export type DashboardDatasetSchema = z.infer<typeof DashboardDatasetSchemaSchema>

export const DashboardExportXlsxPostSchemaSchema = z.object({
  active_data_mask: z
    .record(z.string(), z.object({}))
    .meta({
      description:
        'Live dashboard filter state keyed by native filter id, each carrying an extraFormData object.',
    })
    .exactOptional(),
  mode: z
    .enum(['data', 'images'])
    .default('data')
    .meta({
      description:
        "Export mode: 'data' streams each chart's tabular result (default); 'images' embeds non-table charts as rendered images and keeps table charts tabular.",
    })
    .exactOptional(),
})

export type DashboardExportXlsxPostSchema = z.infer<typeof DashboardExportXlsxPostSchemaSchema>

export const DashboardExportXlsxResponseSchemaSchema = z.object({
  job_id: z
    .string()
    .meta({ description: 'Correlation id for the async export task' })
    .exactOptional(),
})

export type DashboardExportXlsxResponseSchema = z.infer<
  typeof DashboardExportXlsxResponseSchemaSchema
>

export const UserSchema = z.object({
  first_name: z.string().exactOptional(),
  id: z.int().exactOptional(),
  last_name: z.string().exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const Tag1Schema = z.object({
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
})

export type Tag1 = z.infer<typeof Tag1Schema>

export const ThemeSchema = z.object({
  id: z.int().exactOptional(),
  json_data: z.string().exactOptional(),
  theme_name: z.string().exactOptional(),
})

export type Theme = z.infer<typeof ThemeSchema>

export const DashboardGetResponseSchemaSchema = z.object({
  certification_details: z
    .string()
    .meta({ description: 'Details of the certification' })
    .exactOptional(),
  certified_by: z
    .string()
    .meta({ description: 'Person or group that has certified this dashboard' })
    .exactOptional(),
  changed_by: UserSchema.exactOptional(),
  changed_by_name: z.string().exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).exactOptional(),
  changed_on_delta_humanized: z.string().exactOptional(),
  charts: z
    .array(
      z
        .string()
        .meta({
          description: "The names of the dashboard's charts. Names are used for legacy reasons.",
        }),
    )
    .exactOptional(),
  created_by: UserSchema.exactOptional(),
  created_on_delta_humanized: z.string().exactOptional(),
  css: z.string().meta({ description: 'Override CSS for the dashboard.' }).exactOptional(),
  custom_tags: z.array(Tag1Schema).exactOptional(),
  dashboard_title: z.string().meta({ description: 'A title for the dashboard.' }).exactOptional(),
  description: z.string().nullable().exactOptional(),
  editors: z.array(SubjectResponseSchema).exactOptional(),
  id: z.int().exactOptional(),
  is_managed_externally: z.boolean().nullable().exactOptional(),
  json_metadata: z
    .string()
    .meta({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    })
    .exactOptional(),
  localized_title: z
    .string()
    .nullable()
    .meta({
      description:
        "The dashboard title resolved for the viewer's locale (read-only). Falls back to dashboard_title when no translation applies.",
      readOnly: true,
    })
    .exactOptional(),
  position_json: z
    .string()
    .meta({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    })
    .exactOptional(),
  published: z.boolean().exactOptional(),
  slug: z.string().exactOptional(),
  tags: z.array(Tag1Schema).exactOptional(),
  theme: ThemeSchema.nullable().exactOptional(),
  thumbnail_url: z.string().nullable().exactOptional(),
  url: z.string().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  viewers: z.array(SubjectResponseSchema).exactOptional(),
})

export type DashboardGetResponseSchema = z.infer<typeof DashboardGetResponseSchemaSchema>

export const DashboardNativeFiltersConfigUpdateSchemaSchema = z.object({
  deleted: z.array(z.string()).exactOptional(),
  modified: z.array(z.any()).exactOptional(),
  reordered: z.array(z.string()).exactOptional(),
})

export type DashboardNativeFiltersConfigUpdateSchema = z.infer<
  typeof DashboardNativeFiltersConfigUpdateSchemaSchema
>

export const DashboardPermalinkStateSchemaSchema = z.object({
  activeTabs: z
    .array(z.string().nullable())
    .nullable()
    .meta({ description: 'Current active dashboard tabs' })
    .exactOptional(),
  anchor: z
    .string()
    .nullable()
    .meta({ description: 'Optional anchor link added to url hash' })
    .exactOptional(),
  chartStates: z
    .object({})
    .nullable()
    .meta({
      description: 'Chart-level state for stateful tables (column order, sorting, filtering)',
    })
    .exactOptional(),
  dataMask: z
    .object({})
    .nullable()
    .meta({ description: 'Data mask used for native filter state' })
    .exactOptional(),
  urlParams: z
    .array(z.any().nullable().meta({ description: 'URL Parameter key-value pair' }))
    .nullable()
    .meta({ description: 'URL Parameters' })
    .exactOptional(),
})

export type DashboardPermalinkStateSchema = z.infer<typeof DashboardPermalinkStateSchemaSchema>

export const DashboardRestApiGetSchema = z.object({ id: z.int().exactOptional() })

export type DashboardRestApiGet = z.infer<typeof DashboardRestApiGetSchema>

export const DashboardRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type DashboardRestApiGetListUser = z.infer<typeof DashboardRestApiGetListUserSchema>

export const DashboardRestApiGetListUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type DashboardRestApiGetListUser1 = z.infer<typeof DashboardRestApiGetListUser1Schema>

export const DashboardRestApiGetListSubjectSchema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type DashboardRestApiGetListSubject = z.infer<typeof DashboardRestApiGetListSubjectSchema>

export const DashboardRestApiGetListTagSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(250).nullable().exactOptional(),
  type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
})

export type DashboardRestApiGetListTag = z.infer<typeof DashboardRestApiGetListTagSchema>

export const DashboardRestApiGetListSubject1Schema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type DashboardRestApiGetListSubject1 = z.infer<typeof DashboardRestApiGetListSubject1Schema>

export const DashboardRestApiGetListSchema = z.object({
  certification_details: z.string().nullable().exactOptional(),
  certified_by: z.string().nullable().exactOptional(),
  changed_by: DashboardRestApiGetListUserSchema.exactOptional(),
  changed_by_name: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_utc: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: DashboardRestApiGetListUser1Schema.exactOptional(),
  created_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  dashboard_title: z.string().max(500).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  editors: z.array(DashboardRestApiGetListSubjectSchema).exactOptional(),
  id: z.int().exactOptional(),
  is_managed_externally: z.boolean().exactOptional(),
  localized_title: z.any().meta({ readOnly: true }).exactOptional(),
  published: z.boolean().nullable().exactOptional(),
  slug: z.string().max(255).nullable().exactOptional(),
  status: z.any().meta({ readOnly: true }).exactOptional(),
  tags: z.array(DashboardRestApiGetListTagSchema).exactOptional(),
  url: z.any().meta({ readOnly: true }).exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  viewers: z.array(DashboardRestApiGetListSubject1Schema).exactOptional(),
})

export type DashboardRestApiGetList = z.infer<typeof DashboardRestApiGetListSchema>

export const DashboardRestApiPostSchema = z.object({
  certification_details: z
    .string()
    .nullable()
    .meta({ description: 'Details of the certification' })
    .exactOptional(),
  certified_by: z
    .string()
    .nullable()
    .meta({ description: 'Person or group that has certified this dashboard' })
    .exactOptional(),
  css: z.string().meta({ description: 'Override CSS for the dashboard.' }).exactOptional(),
  dashboard_title: z
    .string()
    .min(0)
    .max(500)
    .nullable()
    .meta({ description: 'A title for the dashboard.' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'A description for the dashboard.' })
    .exactOptional(),
  editors: z
    .array(
      z
        .xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
        ])
        .meta({
          description: 'Subject IDs or explicit principal references that can alter the dashboard.',
        }),
    )
    .exactOptional(),
  external_url: z.string().nullable().exactOptional(),
  is_managed_externally: z.boolean().nullable().exactOptional(),
  json_metadata: z
    .string()
    .meta({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    })
    .exactOptional(),
  position_json: z
    .string()
    .meta({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    })
    .exactOptional(),
  published: z
    .boolean()
    .meta({
      description:
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
    })
    .exactOptional(),
  slug: z
    .string()
    .min(1)
    .max(255)
    .nullable()
    .meta({ description: 'Unique identifying part for the web address of the dashboard.' })
    .exactOptional(),
  theme_id: z.int().nullable().meta({ description: 'Theme ID for the dashboard' }).exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  viewers: z
    .array(
      z
        .xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
        ])
        .meta({
          description: 'Subject IDs or explicit principal references that can view the dashboard.',
        }),
    )
    .exactOptional(),
})

export type DashboardRestApiPost = z.infer<typeof DashboardRestApiPostSchema>

export const DashboardRestApiPutSchema = z.object({
  certification_details: z
    .string()
    .nullable()
    .meta({ description: 'Details of the certification' })
    .exactOptional(),
  certified_by: z
    .string()
    .nullable()
    .meta({ description: 'Person or group that has certified this dashboard' })
    .exactOptional(),
  css: z
    .string()
    .nullable()
    .meta({ description: 'Override CSS for the dashboard.' })
    .exactOptional(),
  dashboard_title: z
    .string()
    .min(0)
    .max(500)
    .nullable()
    .meta({ description: 'A title for the dashboard.' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'A description for the dashboard.' })
    .exactOptional(),
  editors: z
    .array(
      z
        .xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
        ])
        .nullable()
        .meta({
          description: 'Subject IDs or explicit principal references that can alter the dashboard.',
        }),
    )
    .exactOptional(),
  external_url: z.string().nullable().exactOptional(),
  is_managed_externally: z.boolean().nullable().exactOptional(),
  json_metadata: z
    .string()
    .nullable()
    .meta({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    })
    .exactOptional(),
  position_json: z
    .string()
    .nullable()
    .meta({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    })
    .exactOptional(),
  published: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
    })
    .exactOptional(),
  slug: z
    .string()
    .min(0)
    .max(255)
    .nullable()
    .meta({ description: 'Unique identifying part for the web address of the dashboard.' })
    .exactOptional(),
  tags: z
    .array(z.int().nullable().meta({ description: 'Tags to be associated with the dashboard' }))
    .exactOptional(),
  theme_id: z.int().nullable().meta({ description: 'Theme ID for the dashboard' }).exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  viewers: z
    .array(
      z
        .xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
        ])
        .nullable()
        .meta({
          description: 'Subject IDs or explicit principal references that can view the dashboard.',
        }),
    )
    .exactOptional(),
})

export type DashboardRestApiPut = z.infer<typeof DashboardRestApiPutSchema>

export const DashboardScreenshotPostSchemaSchema = z.object({
  activeTabs: z
    .array(z.string())
    .meta({ description: 'A list representing active tabs.' })
    .exactOptional(),
  anchor: z.string().meta({ description: 'A string representing the anchor.' }).exactOptional(),
  dataMask: z
    .record(z.string(), z.any())
    .meta({ description: 'An object representing the data mask.' })
    .exactOptional(),
  urlParams: z
    .array(z.any())
    .meta({ description: 'A list of tuples, each containing two strings.' })
    .exactOptional(),
})

export type DashboardScreenshotPostSchema = z.infer<typeof DashboardScreenshotPostSchemaSchema>

export const Database1Schema = z.object({ database_name: z.string().exactOptional() })

export type Database1 = z.infer<typeof Database1Schema>

export const EncryptedExtraExpirationSchema = z.object({
  expired: z.boolean().meta({ description: 'Whether the stored JWT has expired' }).exactOptional(),
  expires_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the stored JWT expires, from its exp claim, in UTC' })
    .exactOptional(),
})

export type EncryptedExtraExpiration = z.infer<typeof EncryptedExtraExpirationSchema>

export const IdentifierQuoteSchema = z.object({
  end: z
    .string()
    .meta({ description: 'Character that closes a quoted identifier' })
    .exactOptional(),
  escape_by_doubling: z
    .boolean()
    .meta({
      description:
        "Whether an embedded closing-quote character is escaped by doubling it (True) or with a backslash escape (False, e.g. BigQuery's GoogleSQL backtick identifiers)",
    })
    .exactOptional(),
  start: z
    .string()
    .meta({ description: 'Character that opens a quoted identifier' })
    .exactOptional(),
})

export type IdentifierQuote = z.infer<typeof IdentifierQuoteSchema>

export const EngineInformationSchema = z.object({
  disable_ssh_tunneling: z
    .boolean()
    .meta({ description: 'SSH tunnel is not available to the database' })
    .exactOptional(),
  encrypted_extra_expirations: z
    .record(z.string(), EncryptedExtraExpirationSchema)
    .meta({
      description:
        'On `/connection` only: JSONPath of each stored sensitive encrypted_extra field holding a JWT with an exp claim, and when it expires. The signature is not verified.',
    })
    .exactOptional(),
  encrypted_extra_sensitive_fields: z
    .record(z.string(), z.string())
    .meta({
      description:
        "JSONPath of each sensitive encrypted_extra field and its label. On the database GET and on `available`: the engine's declared patterns. On `/connection`: the fields present in the stored encrypted_extra.",
    })
    .exactOptional(),
  identifier_quote: IdentifierQuoteSchema.meta({
    description: 'Characters used to quote identifiers for this dialect',
  }).exactOptional(),
  oauth2_enabled: z
    .boolean()
    .meta({ description: 'OAuth2 authentication is enabled on this connection' })
    .exactOptional(),
  partition_value_transform_default: z
    .string()
    .nullable()
    .meta({
      description: 'Default partition value transform the dataset editor offers, or null for none',
    })
    .exactOptional(),
  supports_dynamic_catalog: z
    .boolean()
    .meta({ description: 'The database supports multiple catalogs in a single connection' })
    .exactOptional(),
  supports_file_upload: z
    .boolean()
    .meta({ description: 'Users can upload files to the database' })
    .exactOptional(),
  supports_oauth2: z
    .boolean()
    .meta({ description: 'The database supports OAuth2' })
    .exactOptional(),
  supports_offset: z
    .boolean()
    .meta({
      description:
        'The database supports OFFSET in SQL queries. Engines like Elasticsearch SQL return False.',
    })
    .exactOptional(),
  supports_partition_filter_mapping: z
    .boolean()
    .meta({
      description: "The dataset editor offers partition filter mapping on this database's datasets",
    })
    .exactOptional(),
  supports_schemas: z
    .boolean()
    .meta({ description: 'The database uses schemas to organize tables' })
    .exactOptional(),
})

export type EngineInformation = z.infer<typeof EngineInformationSchema>

export const DatabaseSSHTunnelSchema = z.object({
  id: z.int().nullable().meta({ description: 'SSH Tunnel ID (for updates)' }).exactOptional(),
  password: z.string().meta({ writeOnly: true }).exactOptional(),
  private_key: z.string().meta({ writeOnly: true }).exactOptional(),
  private_key_password: z.string().meta({ writeOnly: true }).exactOptional(),
  server_address: z
    .string()
    .regex(/^[A-Za-z0-9._:\-\[\]]+$/)
    .min(1)
    .max(256)
    .exactOptional(),
  server_host_key: z
    .string()
    .nullable()
    .meta({
      description:
        "Expected SSH server host key in authorized-key form (e.g. 'ssh-ed25519 AAAA...'). When set, the server's host key is verified against it before the tunnel is opened.",
    })
    .exactOptional(),
  server_port: z.int().exactOptional(),
  username: z.string().exactOptional(),
})

export type DatabaseSSHTunnel = z.infer<typeof DatabaseSSHTunnelSchema>

export const DatabaseConnectionSchemaSchema = z.object({
  allow_ctas: z
    .boolean()
    .meta({ description: 'Allow CREATE TABLE AS option in SQL Lab' })
    .exactOptional(),
  allow_cvas: z
    .boolean()
    .meta({ description: 'Allow CREATE VIEW AS option in SQL Lab' })
    .exactOptional(),
  allow_dml: z
    .boolean()
    .meta({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    })
    .exactOptional(),
  allow_file_upload: z
    .boolean()
    .meta({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    })
    .exactOptional(),
  allow_run_async: z
    .boolean()
    .meta({
      description:
        'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    })
    .exactOptional(),
  backend: z.string().nullable().meta({ description: 'SQLAlchemy engine to use' }).exactOptional(),
  cache_timeout: z
    .int()
    .min(-1)
    .nullable()
    .meta({
      description:
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
    })
    .exactOptional(),
  configuration_method: z
    .string()
    .meta({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    })
    .exactOptional(),
  database_name: z
    .string()
    .min(1)
    .max(250)
    .nullable()
    .meta({ description: 'A database name to identify this connection.' })
    .exactOptional(),
  driver: z.string().nullable().meta({ description: 'SQLAlchemy driver to use' }).exactOptional(),
  engine_information: EngineInformationSchema.exactOptional(),
  expose_in_sqllab: z
    .boolean()
    .meta({ description: 'Expose this database to SQLLab' })
    .exactOptional(),
  extra: z
    .string()
    .meta({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    })
    .exactOptional(),
  force_ctas_schema: z
    .string()
    .min(0)
    .max(250)
    .nullable()
    .meta({
      description:
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    })
    .exactOptional(),
  id: z.int().meta({ description: 'Database ID (for updates)' }).exactOptional(),
  impersonate_user: z
    .boolean()
    .meta({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    })
    .exactOptional(),
  is_managed_externally: z.boolean().nullable().exactOptional(),
  masked_encrypted_extra: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    })
    .exactOptional(),
  parameters: z
    .record(z.string(), z.any())
    .meta({ description: 'DB-specific parameters for configuration' })
    .exactOptional(),
  parameters_schema: z
    .record(z.string(), z.any())
    .meta({
      description:
        'JSONSchema for configuring the database by parameters instead of SQLAlchemy URI',
    })
    .exactOptional(),
  server_cert: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    })
    .exactOptional(),
  sqlalchemy_uri: z
    .string()
    .min(1)
    .max(1024)
    .meta({
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    })
    .exactOptional(),
  ssh_tunnel: DatabaseSSHTunnelSchema.nullable().exactOptional(),
  uuid: z.string().exactOptional(),
})

export type DatabaseConnectionSchema = z.infer<typeof DatabaseConnectionSchemaSchema>

export const DatabaseFunctionNamesResponseSchema = z.object({
  function_names: z.array(z.string()).exactOptional(),
})

export type DatabaseFunctionNamesResponse = z.infer<typeof DatabaseFunctionNamesResponseSchema>

export const DatabaseOAuth2TokensDeleteSchemaSchema = z.object({
  token_ids: z.array(z.int().min(1)).min(1).max(100),
})

export type DatabaseOAuth2TokensDeleteSchema = z.infer<
  typeof DatabaseOAuth2TokensDeleteSchemaSchema
>

export const DatabaseOAuth2TokensRestApiGetSchema = z.object({ id: z.int().exactOptional() })

export type DatabaseOAuth2TokensRestApiGet = z.infer<typeof DatabaseOAuth2TokensRestApiGetSchema>

export const DatabaseOAuth2TokensRestApiGetListUserSchema = z.object({
  email: z.string().max(320),
  first_name: z.string().max(64),
  last_name: z.string().max(64),
  username: z.string().max(128),
})

export type DatabaseOAuth2TokensRestApiGetListUser = z.infer<
  typeof DatabaseOAuth2TokensRestApiGetListUserSchema
>

export const DatabaseOAuth2TokensRestApiGetListSchema = z.object({
  access_token_expiration: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int().exactOptional(),
  user: DatabaseOAuth2TokensRestApiGetListUserSchema,
})

export type DatabaseOAuth2TokensRestApiGetList = z.infer<
  typeof DatabaseOAuth2TokensRestApiGetListSchema
>

export const DatabaseOAuth2TokensRestApiPostSchema = z.object({ id: z.int().exactOptional() })

export type DatabaseOAuth2TokensRestApiPost = z.infer<typeof DatabaseOAuth2TokensRestApiPostSchema>

export const DatabaseOAuth2TokensRestApiPutSchema = z.object({ id: z.int().exactOptional() })

export type DatabaseOAuth2TokensRestApiPut = z.infer<typeof DatabaseOAuth2TokensRestApiPutSchema>

export const DatabaseRelatedChartSchema = z.object({
  id: z.int().exactOptional(),
  slice_name: z.string().exactOptional(),
  viz_type: z.string().exactOptional(),
})

export type DatabaseRelatedChart = z.infer<typeof DatabaseRelatedChartSchema>

export const DatabaseRelatedChartsSchema = z.object({
  count: z.int().meta({ description: 'Chart count' }).exactOptional(),
  result: z
    .array(DatabaseRelatedChartSchema)
    .meta({ description: 'A list of dashboards' })
    .exactOptional(),
})

export type DatabaseRelatedCharts = z.infer<typeof DatabaseRelatedChartsSchema>

export const DatabaseRelatedDashboardSchema = z.object({
  id: z.int().exactOptional(),
  json_metadata: z.object({}).exactOptional(),
  slug: z.string().exactOptional(),
  title: z.string().exactOptional(),
})

export type DatabaseRelatedDashboard = z.infer<typeof DatabaseRelatedDashboardSchema>

export const DatabaseRelatedDashboardsSchema = z.object({
  count: z.int().meta({ description: 'Dashboard count' }).exactOptional(),
  result: z
    .array(DatabaseRelatedDashboardSchema)
    .meta({ description: 'A list of dashboards' })
    .exactOptional(),
})

export type DatabaseRelatedDashboards = z.infer<typeof DatabaseRelatedDashboardsSchema>

export const DatabaseRelatedDatasetSchema = z.object({
  id: z.int().exactOptional(),
  schema: z.string().exactOptional(),
  table_name: z.string().exactOptional(),
})

export type DatabaseRelatedDataset = z.infer<typeof DatabaseRelatedDatasetSchema>

export const DatabaseRelatedDatasetsSchema = z.object({
  count: z.int().meta({ description: 'Dataset count' }).exactOptional(),
  result: z
    .array(DatabaseRelatedDatasetSchema)
    .meta({ description: 'A list of datasets' })
    .exactOptional(),
})

export type DatabaseRelatedDatasets = z.infer<typeof DatabaseRelatedDatasetsSchema>

export const DatabaseRelatedObjectsResponseSchema = z.object({
  charts: DatabaseRelatedChartsSchema.exactOptional(),
  dashboards: DatabaseRelatedDashboardsSchema.exactOptional(),
  datasets: DatabaseRelatedDatasetsSchema.exactOptional(),
})

export type DatabaseRelatedObjectsResponse = z.infer<typeof DatabaseRelatedObjectsResponseSchema>

export const DatabaseRestApiGetSchema = z.object({
  allow_ctas: z.boolean().nullable().exactOptional(),
  allow_cvas: z.boolean().nullable().exactOptional(),
  allow_dml: z.boolean().nullable().exactOptional(),
  allow_file_upload: z.boolean().nullable().exactOptional(),
  allow_run_async: z.boolean().nullable().exactOptional(),
  backend: z.any().meta({ readOnly: true }).exactOptional(),
  cache_timeout: z.int().nullable().exactOptional(),
  configuration_method: z.string().max(255).nullable().exactOptional(),
  database_name: z.string().max(250),
  driver: z.any().meta({ readOnly: true }).exactOptional(),
  engine_information: z.any().meta({ readOnly: true }).exactOptional(),
  expose_in_sqllab: z.boolean().nullable().exactOptional(),
  force_ctas_schema: z.string().max(250).nullable().exactOptional(),
  id: z.int().exactOptional(),
  impersonate_user: z.boolean().nullable().exactOptional(),
  is_managed_externally: z.boolean().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
})

export type DatabaseRestApiGet = z.infer<typeof DatabaseRestApiGetSchema>

export const DatabaseRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type DatabaseRestApiGetListUser = z.infer<typeof DatabaseRestApiGetListUserSchema>

export const DatabaseRestApiGetListUser1Schema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type DatabaseRestApiGetListUser1 = z.infer<typeof DatabaseRestApiGetListUser1Schema>

export const DatabaseRestApiGetListSchema = z.object({
  allow_ctas: z.boolean().nullable().exactOptional(),
  allow_cvas: z.boolean().nullable().exactOptional(),
  allow_dml: z.boolean().nullable().exactOptional(),
  allow_file_upload: z.boolean().nullable().exactOptional(),
  allow_multi_catalog: z.any().meta({ readOnly: true }).exactOptional(),
  allow_run_async: z.boolean().nullable().exactOptional(),
  allows_cost_estimate: z.any().meta({ readOnly: true }).exactOptional(),
  allows_subquery: z.any().meta({ readOnly: true }).exactOptional(),
  allows_virtual_table_explore: z.any().meta({ readOnly: true }).exactOptional(),
  backend: z.any().meta({ readOnly: true }).exactOptional(),
  changed_by: DatabaseRestApiGetListUserSchema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  configuration_method: z.string().max(255).nullable().exactOptional(),
  created_by: DatabaseRestApiGetListUser1Schema.exactOptional(),
  database_name: z.string().max(250),
  disable_data_preview: z.any().meta({ readOnly: true }).exactOptional(),
  disable_drill_to_detail: z.any().meta({ readOnly: true }).exactOptional(),
  engine_information: z.any().meta({ readOnly: true }).exactOptional(),
  explore_database_id: z.any().meta({ readOnly: true }).exactOptional(),
  expose_in_sqllab: z.boolean().nullable().exactOptional(),
  extra: z.string().nullable().exactOptional(),
  force_ctas_schema: z.string().max(250).nullable().exactOptional(),
  id: z.int().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
})

export type DatabaseRestApiGetList = z.infer<typeof DatabaseRestApiGetListSchema>

export const DatabaseRestApiPostSchema = z.object({
  allow_ctas: z
    .boolean()
    .meta({ description: 'Allow CREATE TABLE AS option in SQL Lab' })
    .exactOptional(),
  allow_cvas: z
    .boolean()
    .meta({ description: 'Allow CREATE VIEW AS option in SQL Lab' })
    .exactOptional(),
  allow_dml: z
    .boolean()
    .meta({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    })
    .exactOptional(),
  allow_file_upload: z
    .boolean()
    .meta({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    })
    .exactOptional(),
  allow_run_async: z
    .boolean()
    .meta({
      description:
        'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    })
    .exactOptional(),
  cache_timeout: z
    .int()
    .min(-1)
    .nullable()
    .meta({
      description:
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
    })
    .exactOptional(),
  configuration_method: z
    .enum(['sqlalchemy_form', 'dynamic_form'])
    .default('sqlalchemy_form')
    .meta({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    })
    .exactOptional(),
  database_name: z
    .string()
    .min(1)
    .max(250)
    .meta({ description: 'A database name to identify this connection.' }),
  driver: z.string().nullable().meta({ description: 'SQLAlchemy driver to use' }).exactOptional(),
  engine: z.string().nullable().meta({ description: 'SQLAlchemy engine to use' }).exactOptional(),
  expose_in_sqllab: z
    .boolean()
    .meta({ description: 'Expose this database to SQLLab' })
    .exactOptional(),
  external_url: z.string().nullable().exactOptional(),
  extra: z
    .string()
    .meta({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    })
    .exactOptional(),
  force_ctas_schema: z
    .string()
    .min(0)
    .max(250)
    .nullable()
    .meta({
      description:
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    })
    .exactOptional(),
  impersonate_user: z
    .boolean()
    .meta({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    })
    .exactOptional(),
  is_managed_externally: z.boolean().nullable().exactOptional(),
  masked_encrypted_extra: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    })
    .exactOptional(),
  parameters: z
    .record(z.string(), z.any())
    .meta({ description: 'DB-specific parameters for configuration' })
    .exactOptional(),
  server_cert: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    })
    .exactOptional(),
  sqlalchemy_uri: z
    .string()
    .min(1)
    .max(1024)
    .meta({
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    })
    .exactOptional(),
  ssh_tunnel: DatabaseSSHTunnelSchema.nullable().exactOptional(),
  uuid: z.string().exactOptional(),
})

export type DatabaseRestApiPost = z.infer<typeof DatabaseRestApiPostSchema>

export const DatabaseRestApiPutSchema = z.object({
  allow_ctas: z
    .boolean()
    .meta({ description: 'Allow CREATE TABLE AS option in SQL Lab' })
    .exactOptional(),
  allow_cvas: z
    .boolean()
    .meta({ description: 'Allow CREATE VIEW AS option in SQL Lab' })
    .exactOptional(),
  allow_dml: z
    .boolean()
    .meta({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    })
    .exactOptional(),
  allow_file_upload: z
    .boolean()
    .meta({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    })
    .exactOptional(),
  allow_run_async: z
    .boolean()
    .meta({
      description:
        'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    })
    .exactOptional(),
  cache_timeout: z
    .int()
    .min(-1)
    .nullable()
    .meta({
      description:
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
    })
    .exactOptional(),
  configuration_method: z
    .enum(['sqlalchemy_form', 'dynamic_form'])
    .default('sqlalchemy_form')
    .meta({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    })
    .exactOptional(),
  database_name: z
    .string()
    .min(1)
    .max(250)
    .nullable()
    .meta({ description: 'A database name to identify this connection.' })
    .exactOptional(),
  driver: z.string().nullable().meta({ description: 'SQLAlchemy driver to use' }).exactOptional(),
  engine: z.string().nullable().meta({ description: 'SQLAlchemy engine to use' }).exactOptional(),
  expose_in_sqllab: z
    .boolean()
    .meta({ description: 'Expose this database to SQLLab' })
    .exactOptional(),
  external_url: z.string().nullable().exactOptional(),
  extra: z
    .string()
    .meta({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    })
    .exactOptional(),
  force_ctas_schema: z
    .string()
    .min(0)
    .max(250)
    .nullable()
    .meta({
      description:
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    })
    .exactOptional(),
  impersonate_user: z
    .boolean()
    .meta({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    })
    .exactOptional(),
  is_managed_externally: z.boolean().nullable().exactOptional(),
  masked_encrypted_extra: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    })
    .exactOptional(),
  parameters: z
    .record(z.string(), z.any())
    .meta({ description: 'DB-specific parameters for configuration' })
    .exactOptional(),
  server_cert: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    })
    .exactOptional(),
  sqlalchemy_uri: z
    .string()
    .min(0)
    .max(1024)
    .meta({
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    })
    .exactOptional(),
  ssh_tunnel: DatabaseSSHTunnelSchema.nullable().exactOptional(),
  uuid: z.string().exactOptional(),
})

export type DatabaseRestApiPut = z.infer<typeof DatabaseRestApiPutSchema>

export const DatabaseSSHTunnelValidationSchema = z.object({
  id: z.int().nullable().meta({ description: 'SSH Tunnel ID (for updates)' }).exactOptional(),
  password: z.string().nullable().exactOptional(),
  private_key: z.string().nullable().exactOptional(),
  private_key_password: z.string().nullable().exactOptional(),
  server_address: z.string().nullable().exactOptional(),
  server_host_key: z.string().nullable().exactOptional(),
  server_port: z.int().nullable().exactOptional(),
  username: z.string().nullable().exactOptional(),
})

export type DatabaseSSHTunnelValidation = z.infer<typeof DatabaseSSHTunnelValidationSchema>

export const DatabaseSchemaAccessForFileUploadResponseSchema = z.object({
  schemas: z
    .array(z.string())
    .meta({ description: 'The list of schemas allowed for the database to upload information' })
    .exactOptional(),
})

export type DatabaseSchemaAccessForFileUploadResponse = z.infer<
  typeof DatabaseSchemaAccessForFileUploadResponseSchema
>

export const DatabaseTablesResponseSchema = z.object({
  extra: z
    .object({})
    .meta({ description: 'Extra data used to specify column metadata' })
    .exactOptional(),
  type: z.string().meta({ description: 'table or view' }).exactOptional(),
  value: z.string().meta({ description: 'The table or view name' }).exactOptional(),
})

export type DatabaseTablesResponse = z.infer<typeof DatabaseTablesResponseSchema>

export const DatabaseTestConnectionSchemaSchema = z.object({
  configuration_method: z
    .enum(['sqlalchemy_form', 'dynamic_form'])
    .default('sqlalchemy_form')
    .meta({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    })
    .exactOptional(),
  database_name: z
    .string()
    .min(1)
    .max(250)
    .nullable()
    .meta({ description: 'A database name to identify this connection.' })
    .exactOptional(),
  driver: z.string().nullable().meta({ description: 'SQLAlchemy driver to use' }).exactOptional(),
  engine: z.string().nullable().meta({ description: 'SQLAlchemy engine to use' }).exactOptional(),
  extra: z
    .string()
    .meta({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    })
    .exactOptional(),
  impersonate_user: z
    .boolean()
    .meta({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    })
    .exactOptional(),
  masked_encrypted_extra: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    })
    .exactOptional(),
  parameters: z
    .record(z.string(), z.any())
    .meta({ description: 'DB-specific parameters for configuration' })
    .exactOptional(),
  server_cert: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    })
    .exactOptional(),
  sqlalchemy_uri: z
    .string()
    .min(1)
    .max(1024)
    .meta({
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    })
    .exactOptional(),
  ssh_tunnel: DatabaseSSHTunnelSchema.nullable().exactOptional(),
})

export type DatabaseTestConnectionSchema = z.infer<typeof DatabaseTestConnectionSchemaSchema>

export const DatabaseValidateParametersSchemaSchema = z.object({
  catalog: z
    .record(z.string(), z.any().nullable())
    .meta({ description: 'Gsheets specific column for managing label to sheet urls' })
    .exactOptional(),
  configuration_method: z
    .enum(['sqlalchemy_form', 'dynamic_form'])
    .meta({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    }),
  database_name: z
    .string()
    .min(1)
    .max(250)
    .nullable()
    .meta({ description: 'A database name to identify this connection.' })
    .exactOptional(),
  driver: z.string().nullable().meta({ description: 'SQLAlchemy driver to use' }).exactOptional(),
  engine: z.string().meta({ description: 'SQLAlchemy engine to use' }),
  extra: z
    .string()
    .meta({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    })
    .exactOptional(),
  id: z.int().nullable().meta({ description: 'Database ID (for updates)' }).exactOptional(),
  impersonate_user: z
    .boolean()
    .meta({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    })
    .exactOptional(),
  masked_encrypted_extra: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    })
    .exactOptional(),
  parameters: z
    .record(z.string(), z.any().nullable())
    .meta({ description: 'DB-specific parameters for configuration' })
    .exactOptional(),
  server_cert: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    })
    .exactOptional(),
  ssh_tunnel: DatabaseSSHTunnelValidationSchema.nullable().exactOptional(),
})

export type DatabaseValidateParametersSchema = z.infer<
  typeof DatabaseValidateParametersSchemaSchema
>

export const RlsRoleSchema = z.object({
  id: z.int().meta({ description: 'Role ID.' }).exactOptional(),
  name: z.string().meta({ description: 'Role name.' }).exactOptional(),
})

export type RlsRole = z.infer<typeof RlsRoleSchema>

export const RlsFilterSchema = z.object({
  clause: z.string().nullable().meta({ description: 'RLS filter clause.' }).exactOptional(),
  filter_type: z.string().nullable().meta({ description: 'RLS filter type.' }).exactOptional(),
  group_key: z.string().nullable().meta({ description: 'RLS filter group key.' }).exactOptional(),
  id: z.int().meta({ description: 'RLS filter ID.' }).exactOptional(),
  inherited: z
    .boolean()
    .default(false)
    .meta({ description: 'If the filter is inherited from underlying physical tables.' })
    .exactOptional(),
  name: z.string().meta({ description: 'RLS filter name.' }).exactOptional(),
  roles: z
    .array(RlsRoleSchema)
    .default([])
    .meta({ description: 'Roles associated with the RLS filter.' })
    .exactOptional(),
})

export type RlsFilter = z.infer<typeof RlsFilterSchema>

export const DatasetSchema = z.object({
  cache_timeout: z
    .int()
    .meta({ description: 'Duration (in seconds) of the caching timeout for this dataset.' })
    .exactOptional(),
  column_formats: z.object({}).meta({ description: 'Column formats.' }).exactOptional(),
  columns: z.array(z.object({})).meta({ description: 'Columns metadata.' }).exactOptional(),
  database: z
    .object({})
    .meta({ description: 'Database associated with the dataset.' })
    .exactOptional(),
  datasource_name: z.string().meta({ description: 'Dataset name.' }).exactOptional(),
  default_endpoint: z
    .string()
    .meta({ description: 'Default endpoint for the dataset.' })
    .exactOptional(),
  description: z.string().meta({ description: 'Dataset description.' }).exactOptional(),
  edit_url: z.string().meta({ description: 'The URL for editing the dataset.' }).exactOptional(),
  editors: z.array(SubjectResponseSchema).meta({ description: 'List of editors' }).exactOptional(),
  extra: z
    .object({})
    .meta({ description: 'JSON string containing extra configuration elements.' })
    .exactOptional(),
  fetch_values_predicate: z
    .string()
    .meta({ description: 'Predicate used when fetching values from the dataset.' })
    .exactOptional(),
  filter_select: z
    .boolean()
    .meta({ description: 'SELECT filter applied to the dataset.' })
    .exactOptional(),
  filter_select_enabled: z
    .boolean()
    .meta({ description: 'If the SELECT filter is enabled.' })
    .exactOptional(),
  granularity_sqla: z
    .array(z.array(z.object({})))
    .meta({
      description:
        'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
    })
    .exactOptional(),
  health_check_message: z.string().meta({ description: 'Health check message.' }).exactOptional(),
  id: z.int().meta({ description: 'Dataset ID.' }).exactOptional(),
  is_sqllab_view: z
    .boolean()
    .meta({ description: 'If the dataset is a SQL Lab view.' })
    .exactOptional(),
  main_dttm_col: z.string().meta({ description: 'The main temporal column.' }).exactOptional(),
  metrics: z.array(z.object({})).meta({ description: 'Dataset metrics.' }).exactOptional(),
  name: z.string().meta({ description: 'Dataset name.' }).exactOptional(),
  offset: z.int().meta({ description: 'Dataset offset.' }).exactOptional(),
  order_by_choices: z
    .array(z.array(z.string()))
    .meta({ description: 'List of order by columns.' })
    .exactOptional(),
  params: z.object({}).meta({ description: 'Extra params for the dataset.' }).exactOptional(),
  perm: z.string().meta({ description: 'Permission expression.' }).exactOptional(),
  rls_filters: z
    .array(RlsFilterSchema)
    .default([])
    .meta({ description: 'Row-level security filters applied to this dataset.' })
    .exactOptional(),
  schema: z.string().meta({ description: 'Dataset schema.' }).exactOptional(),
  select_star: z.string().meta({ description: 'Select all clause.' }).exactOptional(),
  sql: z
    .string()
    .meta({ description: 'A SQL statement that defines the dataset.' })
    .exactOptional(),
  table_name: z
    .string()
    .meta({ description: 'The name of the table associated with the dataset.' })
    .exactOptional(),
  template_params: z.object({}).meta({ description: 'Table template params.' }).exactOptional(),
  time_grain_sqla: z
    .array(z.array(z.string()))
    .meta({ description: 'List of temporal granularities supported by the dataset.' })
    .exactOptional(),
  type: z.string().meta({ description: 'Dataset type.' }).exactOptional(),
  uid: z.string().meta({ description: 'Dataset unique identifier.' }).exactOptional(),
  verbose_map: z
    .object({})
    .meta({ description: 'Mapping from raw name to verbose name.' })
    .exactOptional(),
})

export type Dataset = z.infer<typeof DatasetSchema>

export const DatasetCacheWarmUpRequestSchemaSchema = z.object({
  dashboard_id: z
    .int()
    .meta({ description: 'The ID of the dashboard to get filters for when warming cache' })
    .exactOptional(),
  db_name: z.string().meta({ description: 'The name of the database where the table is located' }),
  extra_filters: z
    .string()
    .meta({ description: 'Extra filters to apply when warming up cache' })
    .exactOptional(),
  table_name: z.string().meta({ description: 'The name of the table to warm up cache for' }),
})

export type DatasetCacheWarmUpRequestSchema = z.infer<typeof DatasetCacheWarmUpRequestSchemaSchema>

export const DatasetCacheWarmUpResponseSingleSchema = z.object({
  chart_id: z
    .int()
    .meta({ description: 'The ID of the chart the status belongs to' })
    .exactOptional(),
  viz_error: z
    .string()
    .meta({ description: 'Error that occurred when warming cache for chart' })
    .exactOptional(),
  viz_status: z
    .string()
    .meta({ description: 'Status of the underlying query for the viz' })
    .exactOptional(),
})

export type DatasetCacheWarmUpResponseSingle = z.infer<
  typeof DatasetCacheWarmUpResponseSingleSchema
>

export const DatasetCacheWarmUpResponseSchemaSchema = z.object({
  result: z
    .array(DatasetCacheWarmUpResponseSingleSchema)
    .meta({ description: "A list of each chart's warmup status and errors if any" })
    .exactOptional(),
})

export type DatasetCacheWarmUpResponseSchema = z.infer<
  typeof DatasetCacheWarmUpResponseSchemaSchema
>

export const DatasetColumnsPutSchema = z.object({
  advanced_data_type: z.string().min(1).max(255).nullable().exactOptional(),
  certification_details: z.string().nullable().exactOptional(),
  certified_by: z.string().nullable().exactOptional(),
  column_name: z.string().min(1).max(255),
  datetime_format: z.string().min(1).max(100).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  expression: z.string().nullable().exactOptional(),
  extra: z.string().nullable().exactOptional(),
  filterable: z.boolean().exactOptional(),
  groupby: z.boolean().exactOptional(),
  id: z.int().exactOptional(),
  is_active: z.boolean().nullable().exactOptional(),
  is_certified: z.boolean().nullable().exactOptional(),
  is_dttm: z.boolean().nullable().exactOptional(),
  partition_transform_is_monotonic: z.boolean().nullable().exactOptional(),
  partition_value_transform: z
    .string()
    .min(1)
    .max(1024)
    .nullable()
    .meta({
      description:
        "SQL expression containing a :value placeholder. Filters on this column are mirrored onto the dataset's partition column with the value passed through this transform.",
    })
    .exactOptional(),
  python_date_format: z.string().min(1).max(255).nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  verbose_name: z.string().nullable().exactOptional(),
  warning_markdown: z.string().nullable().exactOptional(),
})

export type DatasetColumnsPut = z.infer<typeof DatasetColumnsPutSchema>

export const DatasetColumnsRestApiGetSchema = z.object({ id: z.int().exactOptional() })

export type DatasetColumnsRestApiGet = z.infer<typeof DatasetColumnsRestApiGetSchema>

export const DatasetColumnsRestApiGetListSchema = z.object({ id: z.int().exactOptional() })

export type DatasetColumnsRestApiGetList = z.infer<typeof DatasetColumnsRestApiGetListSchema>

export const DatasetColumnsRestApiPostSchema = z.object({ id: z.int().exactOptional() })

export type DatasetColumnsRestApiPost = z.infer<typeof DatasetColumnsRestApiPostSchema>

export const DatasetColumnsRestApiPutSchema = z.object({ id: z.int().exactOptional() })

export type DatasetColumnsRestApiPut = z.infer<typeof DatasetColumnsRestApiPutSchema>

export const DatasetDuplicateSchemaSchema = z.object({
  base_model_id: z.int(),
  table_name: z.string().min(1).max(250),
})

export type DatasetDuplicateSchema = z.infer<typeof DatasetDuplicateSchemaSchema>

export const DatasetMetricCurrencyPutSchema = z.object({
  symbol: z.string().min(1).max(128).exactOptional(),
  symbolPosition: z.string().min(1).max(128).exactOptional(),
})

export type DatasetMetricCurrencyPut = z.infer<typeof DatasetMetricCurrencyPutSchema>

export const DatasetMetricRestApiGetSchema = z.object({ id: z.int().exactOptional() })

export type DatasetMetricRestApiGet = z.infer<typeof DatasetMetricRestApiGetSchema>

export const DatasetMetricRestApiGetListSchema = z.object({ id: z.int().exactOptional() })

export type DatasetMetricRestApiGetList = z.infer<typeof DatasetMetricRestApiGetListSchema>

export const DatasetMetricRestApiPostSchema = z.object({ id: z.int().exactOptional() })

export type DatasetMetricRestApiPost = z.infer<typeof DatasetMetricRestApiPostSchema>

export const DatasetMetricRestApiPutSchema = z.object({ id: z.int().exactOptional() })

export type DatasetMetricRestApiPut = z.infer<typeof DatasetMetricRestApiPutSchema>

export const DatasetMetricsPutSchema = z.object({
  certification_details: z.string().nullable().exactOptional(),
  certified_by: z.string().nullable().exactOptional(),
  currency: DatasetMetricCurrencyPutSchema.nullable().exactOptional(),
  d3format: z.string().min(1).max(128).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  expression: z.string(),
  extra: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  is_certified: z.boolean().nullable().exactOptional(),
  metric_name: z.string().min(1).max(255),
  metric_type: z.string().min(1).max(32).nullable().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  verbose_name: z.string().nullable().exactOptional(),
  warning_markdown: z.string().nullable().exactOptional(),
  warning_text: z.string().nullable().exactOptional(),
})

export type DatasetMetricsPut = z.infer<typeof DatasetMetricsPutSchema>

export const DatasetPurgeImpactObjectSchema = z.object({
  archived: z.boolean(),
  name: z.string(),
  url: z.string().nullable(),
  uuid: z.uuid(),
})

export type DatasetPurgeImpactObject = z.infer<typeof DatasetPurgeImpactObjectSchema>

export const DatasetPurgeImpactCollectionSchema = z.object({
  count: z.int().min(0),
  restricted_count: z.int().min(0),
  result: z.array(DatasetPurgeImpactObjectSchema),
})

export type DatasetPurgeImpactCollection = z.infer<typeof DatasetPurgeImpactCollectionSchema>

export const DatasetPurgeImpactSchemaSchema = z.object({
  charts: DatasetPurgeImpactCollectionSchema,
  dashboards: DatasetPurgeImpactCollectionSchema,
  impact_token: z.string(),
})

export type DatasetPurgeImpactSchema = z.infer<typeof DatasetPurgeImpactSchemaSchema>

export const DatasetPurgeRequestSchemaSchema = z.object({
  confirmed_impact_token: z.string().min(1),
})

export type DatasetPurgeRequestSchema = z.infer<typeof DatasetPurgeRequestSchemaSchema>

export const DatasetRelatedChartSchema = z.object({
  id: z.int().exactOptional(),
  slice_name: z.string().exactOptional(),
  viz_type: z.string().exactOptional(),
})

export type DatasetRelatedChart = z.infer<typeof DatasetRelatedChartSchema>

export const DatasetRelatedChartsSchema = z.object({
  count: z.int().meta({ description: 'Chart count' }).exactOptional(),
  restricted_count: z
    .int()
    .meta({ description: 'Charts the current user cannot access' })
    .exactOptional(),
  result: z
    .array(DatasetRelatedChartSchema)
    .meta({ description: 'A list of dashboards' })
    .exactOptional(),
})

export type DatasetRelatedCharts = z.infer<typeof DatasetRelatedChartsSchema>

export const DatasetRelatedDashboardSchema = z.object({
  id: z.int().exactOptional(),
  json_metadata: z.object({}).exactOptional(),
  slug: z.string().exactOptional(),
  title: z.string().exactOptional(),
})

export type DatasetRelatedDashboard = z.infer<typeof DatasetRelatedDashboardSchema>

export const DatasetRelatedDashboardsSchema = z.object({
  count: z.int().meta({ description: 'Dashboard count' }).exactOptional(),
  restricted_count: z
    .int()
    .meta({ description: 'Dashboards the current user cannot access' })
    .exactOptional(),
  result: z
    .array(DatasetRelatedDashboardSchema)
    .meta({ description: 'A list of dashboards' })
    .exactOptional(),
})

export type DatasetRelatedDashboards = z.infer<typeof DatasetRelatedDashboardsSchema>

export const DatasetRelatedObjectsResponseSchema = z.object({
  charts: DatasetRelatedChartsSchema.exactOptional(),
  dashboards: DatasetRelatedDashboardsSchema.exactOptional(),
})

export type DatasetRelatedObjectsResponse = z.infer<typeof DatasetRelatedObjectsResponseSchema>

export const DatasetRestApiGetUser1Schema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type DatasetRestApiGetUser1 = z.infer<typeof DatasetRestApiGetUser1Schema>

export const DatasetRestApiGetTableColumnSchema = z.object({
  advanced_data_type: z.string().max(255).nullable().exactOptional(),
  certification_details: z.any().meta({ readOnly: true }).exactOptional(),
  certified_by: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  column_name: z.string().max(255),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  expression: z.string().nullable().exactOptional(),
  extra: z.string().nullable().exactOptional(),
  filterable: z.boolean().nullable().exactOptional(),
  groupby: z.boolean().nullable().exactOptional(),
  id: z.int().exactOptional(),
  is_active: z.boolean().nullable().exactOptional(),
  is_certified: z.any().meta({ readOnly: true }).exactOptional(),
  is_dttm: z.boolean().nullable().exactOptional(),
  partition_transform_is_monotonic: z.boolean().nullable().exactOptional(),
  partition_value_transform: z.string().nullable().exactOptional(),
  python_date_format: z.string().max(255).nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
  type_generic: z.any().meta({ readOnly: true }).exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  verbose_name: z.string().max(1024).nullable().exactOptional(),
  warning_markdown: z.any().meta({ readOnly: true }).exactOptional(),
})

export type DatasetRestApiGetTableColumn = z.infer<typeof DatasetRestApiGetTableColumnSchema>

export const DatasetRestApiGetUserSchema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type DatasetRestApiGetUser = z.infer<typeof DatasetRestApiGetUserSchema>

export const DatasetRestApiGetDatabaseSchema = z.object({
  allow_multi_catalog: z.any().meta({ readOnly: true }).exactOptional(),
  backend: z.any().meta({ readOnly: true }).exactOptional(),
  database_name: z.string().max(250),
  id: z.int().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
})

export type DatasetRestApiGetDatabase = z.infer<typeof DatasetRestApiGetDatabaseSchema>

export const DatasetRestApiGetSubjectSchema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type DatasetRestApiGetSubject = z.infer<typeof DatasetRestApiGetSubjectSchema>

export const DatasetRestApiGetSqlMetricSchema = z.object({
  certification_details: z.any().meta({ readOnly: true }).exactOptional(),
  certified_by: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  currency: z.any().nullable().exactOptional(),
  d3format: z.string().max(128).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  expression: z.string(),
  extra: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  is_certified: z.any().meta({ readOnly: true }).exactOptional(),
  metric_name: z.string().max(255),
  metric_type: z.string().max(32).nullable().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  verbose_name: z.string().max(1024).nullable().exactOptional(),
  warning_markdown: z.any().meta({ readOnly: true }).exactOptional(),
  warning_text: z.string().nullable().exactOptional(),
})

export type DatasetRestApiGetSqlMetric = z.infer<typeof DatasetRestApiGetSqlMetricSchema>

export const DatasetRestApiGetSchema = z.object({
  always_filter_main_dttm: z.boolean().nullable().exactOptional(),
  cache_timeout: z.any().meta({ readOnly: true }).exactOptional(),
  catalog: z.string().max(256).nullable().exactOptional(),
  changed_by: DatasetRestApiGetUser1Schema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  changed_on_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  column_formats: z.any().meta({ readOnly: true }).exactOptional(),
  columns: z.array(DatasetRestApiGetTableColumnSchema),
  created_by: DatasetRestApiGetUserSchema.exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  created_on_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  currency_code_column: z.string().max(250).nullable().exactOptional(),
  database: DatasetRestApiGetDatabaseSchema,
  datasource_name: z.any().meta({ readOnly: true }).exactOptional(),
  datasource_type: z.any().meta({ readOnly: true }).exactOptional(),
  default_endpoint: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  editors: z.array(DatasetRestApiGetSubjectSchema).exactOptional(),
  extra: z.string().nullable().exactOptional(),
  fetch_values_predicate: z.string().nullable().exactOptional(),
  filter_select_enabled: z.boolean().nullable().exactOptional(),
  folders: z.any().nullable().exactOptional(),
  granularity_sqla: z.any().meta({ readOnly: true }).exactOptional(),
  id: z.int().exactOptional(),
  is_managed_externally: z.boolean().exactOptional(),
  is_sqllab_view: z.boolean().nullable().exactOptional(),
  kind: z.any().meta({ readOnly: true }).exactOptional(),
  main_dttm_col: z.string().max(250).nullable().exactOptional(),
  metrics: z.array(DatasetRestApiGetSqlMetricSchema),
  name: z.any().meta({ readOnly: true }).exactOptional(),
  normalize_columns: z.boolean().nullable().exactOptional(),
  offset: z.int().nullable().exactOptional(),
  order_by_choices: z.any().meta({ readOnly: true }).exactOptional(),
  partition_column: z.string().max(250).nullable().exactOptional(),
  partition_filter_mapping: z.any().meta({ readOnly: true }).exactOptional(),
  partition_mapped_column: z.string().max(250).nullable().exactOptional(),
  partition_value_transform_default: z.any().meta({ readOnly: true }).exactOptional(),
  schema: z.string().max(255).nullable().exactOptional(),
  select_star: z.any().meta({ readOnly: true }).exactOptional(),
  sql: z.string().nullable().exactOptional(),
  supports_partition_filter_mapping: z.any().meta({ readOnly: true }).exactOptional(),
  table_name: z.string().max(250),
  template_params: z.string().nullable().exactOptional(),
  time_grain_sqla: z.any().meta({ readOnly: true }).exactOptional(),
  uid: z.any().meta({ readOnly: true }).exactOptional(),
  url: z.any().meta({ readOnly: true }).exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  verbose_map: z.any().meta({ readOnly: true }).exactOptional(),
})

export type DatasetRestApiGet = z.infer<typeof DatasetRestApiGetSchema>

export const DatasetRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type DatasetRestApiGetListUser = z.infer<typeof DatasetRestApiGetListUserSchema>

export const DatasetRestApiGetListDatabaseSchema = z.object({
  database_name: z.string().max(250),
  id: z.int().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
})

export type DatasetRestApiGetListDatabase = z.infer<typeof DatasetRestApiGetListDatabaseSchema>

export const DatasetRestApiGetListSubjectSchema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type DatasetRestApiGetListSubject = z.infer<typeof DatasetRestApiGetListSubjectSchema>

export const DatasetRestApiGetListSchema = z.object({
  catalog: z.string().max(256).nullable().exactOptional(),
  changed_by: DatasetRestApiGetListUserSchema.exactOptional(),
  changed_by_name: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_utc: z.any().meta({ readOnly: true }).exactOptional(),
  database: DatasetRestApiGetListDatabaseSchema,
  datasource_type: z.any().meta({ readOnly: true }).exactOptional(),
  default_endpoint: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  editors: z.array(DatasetRestApiGetListSubjectSchema).exactOptional(),
  explore_url: z.any().meta({ readOnly: true }).exactOptional(),
  extra: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  kind: z.any().meta({ readOnly: true }).exactOptional(),
  schema: z.string().max(255).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  table_name: z.string().max(250),
  uuid: z.uuid().nullable().exactOptional(),
})

export type DatasetRestApiGetList = z.infer<typeof DatasetRestApiGetListSchema>

export const DatasetRestApiPostSchema = z.object({
  always_filter_main_dttm: z.boolean().default(false).exactOptional(),
  catalog: z.string().min(0).max(250).nullable().exactOptional(),
  currency_code_column: z.string().min(0).max(250).nullable().exactOptional(),
  database: z.int(),
  editors: z
    .array(
      z.xor([
        z.int().meta({ description: 'Subject ID, not a user ID.' }),
        z.strictObject({ id: z.int().min(1), type: z.enum(['user', 'role', 'group', 'subject']) }),
      ]),
    )
    .exactOptional(),
  external_url: z.string().nullable().exactOptional(),
  is_managed_externally: z.boolean().nullable().exactOptional(),
  normalize_columns: z.boolean().default(false).exactOptional(),
  partition_column: z.string().min(0).max(250).nullable().exactOptional(),
  partition_mapped_column: z.string().min(0).max(250).nullable().exactOptional(),
  schema: z.string().min(0).max(250).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  table_name: z.string().min(1).max(250),
  template_params: z.string().nullable().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
})

export type DatasetRestApiPost = z.infer<typeof DatasetRestApiPostSchema>

type FolderType = {
  children?: FolderType[] | null
  description?: string | null
  name?: string
  type?: 'metric' | 'column' | 'folder'
  uuid: string
}

export const FolderSchema: z.ZodType<FolderType> = z.object({
  children: z
    .array(z.lazy(() => FolderSchema))
    .nullable()
    .exactOptional(),
  description: z.string().min(0).max(1000).nullable().exactOptional(),
  name: z.string().min(1).max(250).exactOptional(),
  type: z.enum(['metric', 'column', 'folder']).exactOptional(),
  uuid: z.uuid(),
})

export type Folder = z.infer<typeof FolderSchema>

export const DatasetRestApiPutSchema = z.object({
  always_filter_main_dttm: z.boolean().default(false).exactOptional(),
  cache_timeout: z.int().nullable().exactOptional(),
  catalog: z.string().min(0).max(250).nullable().exactOptional(),
  columns: z.array(DatasetColumnsPutSchema).exactOptional(),
  currency_code_column: z.string().min(0).max(250).nullable().exactOptional(),
  database_id: z.int().exactOptional(),
  default_endpoint: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  editors: z
    .array(
      z.xor([
        z.int().meta({ description: 'Subject ID, not a user ID.' }),
        z.strictObject({ id: z.int().min(1), type: z.enum(['user', 'role', 'group', 'subject']) }),
      ]),
    )
    .exactOptional(),
  external_url: z.string().nullable().exactOptional(),
  extra: z.string().nullable().exactOptional(),
  fetch_values_predicate: z.string().min(0).max(1000).nullable().exactOptional(),
  filter_select_enabled: z.boolean().nullable().exactOptional(),
  folders: z.array(FolderSchema).exactOptional(),
  is_managed_externally: z.boolean().nullable().exactOptional(),
  is_sqllab_view: z.boolean().nullable().exactOptional(),
  main_dttm_col: z.string().nullable().exactOptional(),
  metrics: z.array(DatasetMetricsPutSchema).exactOptional(),
  normalize_columns: z.boolean().nullable().exactOptional(),
  offset: z.int().nullable().exactOptional(),
  partition_column: z.string().min(0).max(250).nullable().exactOptional(),
  partition_mapped_column: z.string().min(0).max(250).nullable().exactOptional(),
  schema: z.string().min(0).max(255).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  table_name: z.string().min(1).max(250).nullable().exactOptional(),
  template_params: z.string().nullable().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
})

export type DatasetRestApiPut = z.infer<typeof DatasetRestApiPutSchema>

export const DatasourceQueryOrderSchema = z.object({
  column: z.string().meta({ description: 'Metric or dimension name to sort by.' }),
  descending: z
    .boolean()
    .default(true)
    .meta({ description: 'Sort this column descending.' })
    .exactOptional(),
})

export type DatasourceQueryOrder = z.infer<typeof DatasourceQueryOrderSchema>

export const DatasourceQuerySchemaSchema = z.object({
  cache_timeout: z
    .int()
    .min(-1)
    .nullable()
    .default(null)
    .meta({ description: 'Seconds to cache for; -1 disables caching.' })
    .exactOptional(),
  dimensions: z
    .array(z.any())
    .meta({ description: 'Dimension/column names to group by.' })
    .exactOptional(),
  filters: z
    .array(ChartDataFilterSchema)
    .meta({ description: 'Filters to apply, AND-ed together.' })
    .exactOptional(),
  force: z.boolean().default(false).exactOptional(),
  limit: z
    .int()
    .min(1)
    .max(50000)
    .nullable()
    .default(null)
    .meta({ description: 'Rows to return. Also clamped server-side by ROW_LIMIT.' })
    .exactOptional(),
  metrics: z
    .array(z.any())
    .meta({
      description:
        'Saved metric names, or ad-hoc metric objects (datasets only). See ChartDataAdhocMetricSchema.',
    })
    .exactOptional(),
  offset: z
    .int()
    .min(0)
    .default(0)
    .meta({ description: 'Rows to skip, for pagination.' })
    .exactOptional(),
  order: z
    .array(DatasourceQueryOrderSchema)
    .meta({ description: 'Ordering terms, applied in sequence. Each carries its own direction.' })
    .exactOptional(),
  result_format: z
    .enum(['csv', 'json', 'xlsx', 'arrow'])
    .default('json')
    .meta({ description: "'json' (default) or 'arrow' for an Arrow IPC stream." })
    .exactOptional(),
  semantic_selection_version: z
    .string()
    .nullable()
    .default(null)
    .meta({
      description:
        'Identity version from datasource metadata, after selecting its current metric and dimension IDs. Never infer legacy IDs.',
    })
    .exactOptional(),
  time_column: z
    .string()
    .nullable()
    .default(null)
    .meta({
      description:
        'Temporal column the time range applies to. Inferred from the datasource when omitted.',
    })
    .exactOptional(),
  time_grain: z
    .string()
    .nullable()
    .default(null)
    .meta({ description: "ISO 8601 duration, e.g. 'P1D' or 'PT1H'." })
    .exactOptional(),
  time_range: z
    .string()
    .nullable()
    .default(null)
    .meta({ description: "e.g. 'Last 30 days' or '2024-01-01 : 2024-12-31'." })
    .exactOptional(),
  use_cache: z.boolean().default(true).exactOptional(),
})

export type DatasourceQuerySchema = z.infer<typeof DatasourceQuerySchemaSchema>

export const DistinctResultResponseSchema = z.object({
  text: z.string().meta({ description: 'The distinct item' }).exactOptional(),
})

export type DistinctResultResponse = z.infer<typeof DistinctResultResponseSchema>

export const DistincResponseSchemaSchema = z.object({
  count: z.int().meta({ description: 'The total number of distinct values' }).exactOptional(),
  result: z.array(DistinctResultResponseSchema).exactOptional(),
})

export type DistincResponseSchema = z.infer<typeof DistincResponseSchemaSchema>

export const EmbeddedDashboardConfigSchema = z.object({ allowed_domains: z.array(z.string()) })

export type EmbeddedDashboardConfig = z.infer<typeof EmbeddedDashboardConfigSchema>

export const User1Schema = z.object({
  first_name: z.string().exactOptional(),
  id: z.int().exactOptional(),
  last_name: z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type User1 = z.infer<typeof User1Schema>

export const EmbeddedDashboardResponseSchemaSchema = z.object({
  allowed_domains: z.array(z.string()).exactOptional(),
  changed_by: User1Schema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).exactOptional(),
  dashboard_id: z.string().exactOptional(),
  uuid: z.string().exactOptional(),
})

export type EmbeddedDashboardResponseSchema = z.infer<typeof EmbeddedDashboardResponseSchemaSchema>

export const EmbeddedDashboardRestApiGetSchema = z.object({ uuid: z.uuid().exactOptional() })

export type EmbeddedDashboardRestApiGet = z.infer<typeof EmbeddedDashboardRestApiGetSchema>

export const EmbeddedDashboardRestApiGetListSchema = z.object({ uuid: z.uuid().exactOptional() })

export type EmbeddedDashboardRestApiGetList = z.infer<typeof EmbeddedDashboardRestApiGetListSchema>

export const EmbeddedDashboardRestApiPostSchema = z.object({ uuid: z.uuid().exactOptional() })

export type EmbeddedDashboardRestApiPost = z.infer<typeof EmbeddedDashboardRestApiPostSchema>

export const EmbeddedDashboardRestApiPutSchema = z.object({ uuid: z.uuid().exactOptional() })

export type EmbeddedDashboardRestApiPut = z.infer<typeof EmbeddedDashboardRestApiPutSchema>

export const EncryptedExtraHintSchemaSchema = z.object({
  expired: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether the stored JWT has expired; null when expires_at is null' })
    .exactOptional(),
  expires_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'When the stored JWT expires, from its exp claim, in UTC; null when the value is not a JWT with an exp claim',
    })
    .exactOptional(),
  label: z.string().meta({ description: 'Human readable name of the masked field' }),
  path: z.string().meta({ description: 'JSONPath of the masked field' }),
  suffix: z
    .string()
    .nullable()
    .meta({
      description:
        'Last characters of the stored value (of the base64 body for a PEM key), null when the value is too short to reveal any',
    })
    .exactOptional(),
})

export type EncryptedExtraHintSchema = z.infer<typeof EncryptedExtraHintSchemaSchema>

export const EncryptedExtraHintsResponseSchemaSchema = z.object({
  result: z.array(EncryptedExtraHintSchemaSchema).exactOptional(),
})

export type EncryptedExtraHintsResponseSchema = z.infer<
  typeof EncryptedExtraHintsResponseSchemaSchema
>

export const EstimateQueryCostSchemaSchema = z.object({
  catalog: z.string().nullable().meta({ description: 'The database catalog' }).exactOptional(),
  database_id: z.int().meta({ description: 'The database id' }),
  schema: z.string().nullable().meta({ description: 'The database schema' }).exactOptional(),
  sql: z.string().meta({ description: 'The SQL query to estimate' }),
  template_params: z
    .object({})
    .meta({ description: 'The SQL query template params' })
    .exactOptional(),
})

export type EstimateQueryCostSchema = z.infer<typeof EstimateQueryCostSchemaSchema>

export const ExecutePayloadSchemaSchema = z.object({
  catalog: z.string().nullable().exactOptional(),
  client_id: z.string().nullable().exactOptional(),
  ctas_method: z.string().nullable().exactOptional(),
  database_id: z.int(),
  expand_data: z.boolean().nullable().exactOptional(),
  queryLimit: z.int().nullable().exactOptional(),
  runAsync: z.boolean().nullable().exactOptional(),
  schema: z.string().nullable().exactOptional(),
  select_as_cta: z.boolean().nullable().exactOptional(),
  sql: z.string(),
  sql_editor_id: z.string().nullable().exactOptional(),
  tab: z.string().nullable().exactOptional(),
  templateParams: z.string().nullable().exactOptional(),
  tmp_table_name: z
    .string()
    .regex(/^([A-Za-z_][A-Za-z0-9_]*)?\Z/)
    .nullable()
    .exactOptional(),
})

export type ExecutePayloadSchema = z.infer<typeof ExecutePayloadSchemaSchema>

export const SliceSchema = z.object({
  cache_timeout: z
    .int()
    .meta({ description: 'Duration (in seconds) of the caching timeout for this chart.' })
    .exactOptional(),
  certification_details: z
    .string()
    .meta({ description: 'Details of the certification.' })
    .exactOptional(),
  certified_by: z
    .string()
    .meta({ description: 'Person or group that has certified this dashboard.' })
    .exactOptional(),
  changed_on: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp of the last modification.' })
    .exactOptional(),
  changed_on_humanized: z
    .string()
    .meta({ description: 'Timestamp of the last modification in human readable form.' })
    .exactOptional(),
  datasource: z.string().meta({ description: 'Datasource identifier.' }).exactOptional(),
  description: z.string().meta({ description: 'Slice description.' }).exactOptional(),
  description_markeddown: z
    .string()
    .meta({ description: 'Sanitized HTML version of the chart description.' })
    .exactOptional(),
  edit_url: z.string().meta({ description: 'The URL for editing the slice.' }).exactOptional(),
  editors: z.array(SubjectResponseSchema).meta({ description: 'List of editors' }).exactOptional(),
  form_data: z
    .object({})
    .meta({ description: 'Form data associated with the slice.' })
    .exactOptional(),
  is_managed_externally: z
    .boolean()
    .meta({ description: 'If the chart is managed outside externally.' })
    .exactOptional(),
  localized_name: z
    .string()
    .nullable()
    .meta({
      description:
        "The slice name resolved for the viewer's locale (read-only). Falls back to slice_name when no translation applies.",
      readOnly: true,
    })
    .exactOptional(),
  modified: z
    .string()
    .meta({ description: 'Last modification in human readable form.' })
    .exactOptional(),
  query_context: z
    .object({})
    .meta({ description: 'The context associated with the query.' })
    .exactOptional(),
  slice_id: z.int().meta({ description: 'The slice ID.' }).exactOptional(),
  slice_name: z.string().meta({ description: 'The slice name.' }).exactOptional(),
  slice_url: z.string().meta({ description: 'The slice URL.' }).exactOptional(),
})

export type Slice = z.infer<typeof SliceSchema>

export const ExploreContextSchemaSchema = z.object({
  dataset: DatasetSchema.exactOptional(),
  form_data: z
    .object({})
    .meta({
      description: "Form data from the Explore controls used to form the chart's data query.",
    })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Any message related to the processed request.' })
    .exactOptional(),
  slice: SliceSchema.exactOptional(),
})

export type ExploreContextSchema = z.infer<typeof ExploreContextSchemaSchema>

export const ExplorePermalinkStateSchemaSchema = z.object({
  chartState: z
    .object({})
    .nullable()
    .meta({
      description: 'Chart-level state for stateful tables (column filters, sorting, column order)',
    })
    .exactOptional(),
  formData: z.object({}).meta({ description: 'Chart form data' }),
  urlParams: z
    .array(z.any().nullable().meta({ description: 'URL Parameter key-value pair' }))
    .nullable()
    .meta({ description: 'URL Parameters' })
    .exactOptional(),
})

export type ExplorePermalinkStateSchema = z.infer<typeof ExplorePermalinkStateSchemaSchema>

export const FormDataPostSchemaSchema = z.object({
  chart_id: z.int().meta({ description: 'The chart ID' }).exactOptional(),
  datasource_id: z.int().meta({ description: 'The datasource ID' }),
  datasource_type: z
    .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
    .meta({ description: 'The datasource type' }),
  form_data: z.string().meta({ description: 'Any type of JSON supported text.' }),
})

export type FormDataPostSchema = z.infer<typeof FormDataPostSchemaSchema>

export const FormDataPutSchemaSchema = z.object({
  chart_id: z.int().meta({ description: 'The chart ID' }).exactOptional(),
  datasource_id: z.int().meta({ description: 'The datasource ID' }),
  datasource_type: z
    .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
    .meta({ description: 'The datasource type' }),
  form_data: z.string().meta({ description: 'Any type of JSON supported text.' }),
})

export type FormDataPutSchema = z.infer<typeof FormDataPutSchemaSchema>

export const FormatQueryPayloadSchemaSchema = z.object({
  database_id: z.int().nullable().meta({ description: 'The database id' }).exactOptional(),
  engine: z.string().nullable().exactOptional(),
  sql: z.string(),
  template_params: z
    .string()
    .nullable()
    .meta({ description: 'The SQL query template params as JSON string' })
    .exactOptional(),
})

export type FormatQueryPayloadSchema = z.infer<typeof FormatQueryPayloadSchemaSchema>

export const GetFavStarIdsSchemaSchema = z.object({
  result: z
    .array(ChartFavStarResponseResultSchema)
    .meta({ description: 'A list of results for each corresponding chart in the request' })
    .exactOptional(),
})

export type GetFavStarIdsSchema = z.infer<typeof GetFavStarIdsSchemaSchema>

export const GetOrCreateDatasetSchemaSchema = z.object({
  always_filter_main_dttm: z.boolean().default(false).exactOptional(),
  catalog: z
    .string()
    .min(0)
    .max(250)
    .nullable()
    .meta({ description: 'The catalog the table belongs to' })
    .exactOptional(),
  database_id: z.int().meta({ description: 'ID of database table belongs to' }),
  normalize_columns: z.boolean().default(false).exactOptional(),
  schema: z
    .string()
    .min(0)
    .max(250)
    .nullable()
    .meta({ description: 'The schema the table belongs to' })
    .exactOptional(),
  table_name: z.string().meta({ description: 'Name of table' }),
  template_params: z
    .string()
    .meta({ description: 'Template params for the table' })
    .exactOptional(),
})

export type GetOrCreateDatasetSchema = z.infer<typeof GetOrCreateDatasetSchemaSchema>

export const GroupPostSchemaSchema = z.object({
  description: z
    .string()
    .min(0)
    .max(512)
    .nullable()
    .meta({ description: 'Group description' })
    .exactOptional(),
  label: z.string().min(0).max(150).nullable().meta({ description: 'Group label' }).exactOptional(),
  name: z.string().min(1).max(100).meta({ description: 'Group name' }),
  roles: z.array(z.int()).meta({ description: 'Group roles' }).exactOptional(),
  users: z.array(z.int()).meta({ description: 'Group users' }).exactOptional(),
})

export type GroupPostSchema = z.infer<typeof GroupPostSchemaSchema>

export const GroupPutSchemaSchema = z.object({
  description: z
    .string()
    .min(0)
    .max(512)
    .nullable()
    .meta({ description: 'Group description' })
    .exactOptional(),
  label: z.string().min(0).max(150).nullable().meta({ description: 'Group label' }).exactOptional(),
  name: z.string().min(1).max(100).meta({ description: 'Group name' }).exactOptional(),
  roles: z.array(z.int()).meta({ description: 'Group roles' }).exactOptional(),
  users: z.array(z.int()).meta({ description: 'Group users' }).exactOptional(),
})

export type GroupPutSchema = z.infer<typeof GroupPutSchemaSchema>

export const ResourceSchema = z.object({ id: z.string(), type: z.literal('dashboard') })

export type Resource = z.infer<typeof ResourceSchema>

export const RlsRuleSchema = z.strictObject({
  clause: z.string(),
  dataset: z.int().min(1).exactOptional(),
})

export type RlsRule = z.infer<typeof RlsRuleSchema>

export const User2Schema = z.object({
  attributes: z.record(z.string(), z.any().nullable()).nullable().exactOptional(),
  first_name: z.string().exactOptional(),
  last_name: z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type User2 = z.infer<typeof User2Schema>

export const GuestTokenCreateSchema = z.object({
  datasets: z
    .array(z.int())
    .nullable()
    .default(null)
    .meta({
      description:
        'Optional allowlist of dataset IDs the guest may access. When omitted all datasets linked to the embedded dashboard are accessible, preserving the default behaviour.',
    })
    .exactOptional(),
  resources: z.array(ResourceSchema),
  rls: z.array(RlsRuleSchema),
  user: User2Schema.exactOptional(),
})

export type GuestTokenCreate = z.infer<typeof GuestTokenCreateSchema>

export const LogRestApiGetUserSchema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
  username: z.string().max(128),
})

export type LogRestApiGetUser = z.infer<typeof LogRestApiGetUserSchema>

export const LogRestApiGetSchema = z.object({
  action: z.string().max(512).nullable().exactOptional(),
  canvas_id: z.int().nullable().exactOptional(),
  dashboard_id: z.int().nullable().exactOptional(),
  dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  duration_ms: z.int().nullable().exactOptional(),
  json: z.string().nullable().exactOptional(),
  referrer: z.string().max(1024).nullable().exactOptional(),
  slice_id: z.int().nullable().exactOptional(),
  user: LogRestApiGetUserSchema.exactOptional(),
  user_id: z.any().nullable().default(null).exactOptional(),
})

export type LogRestApiGet = z.infer<typeof LogRestApiGetSchema>

export const LogRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
  username: z.string().max(128),
})

export type LogRestApiGetListUser = z.infer<typeof LogRestApiGetListUserSchema>

export const LogRestApiGetListSchema = z.object({
  action: z.string().max(512).nullable().exactOptional(),
  canvas_id: z.int().nullable().exactOptional(),
  dashboard_id: z.int().nullable().exactOptional(),
  dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  duration_ms: z.int().nullable().exactOptional(),
  json: z.string().nullable().exactOptional(),
  referrer: z.string().max(1024).nullable().exactOptional(),
  slice_id: z.int().nullable().exactOptional(),
  user: LogRestApiGetListUserSchema.exactOptional(),
  user_id: z.any().nullable().default(null).exactOptional(),
})

export type LogRestApiGetList = z.infer<typeof LogRestApiGetListSchema>

export const LogRestApiPostSchema = z.object({ id: z.int().exactOptional() })

export type LogRestApiPost = z.infer<typeof LogRestApiPostSchema>

export const LogRestApiPutSchema = z.object({
  action: z.string().max(512).nullable().exactOptional(),
  dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  json: z.string().nullable().exactOptional(),
  user: z.any().nullable().exactOptional(),
})

export type LogRestApiPut = z.infer<typeof LogRestApiPutSchema>

export const PartitionMappingPreviewSchemaSchema = z.object({
  is_monotonic: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether the owner has declared the transform order-preserving. Range operators only mirror when they have.',
    })
    .exactOptional(),
  mapped_column: z
    .string()
    .min(1)
    .max(250)
    .meta({ description: 'Column whose filters would be mirrored' }),
  operator: z
    .enum(['<', '<=', '==', '>', '>=', 'IN'])
    .default('==')
    .meta({
      description:
        'Filter operator being mirrored. Only operators the preview can construct are accepted: TEMPORAL_RANGE is mirrored by the query path as two bounds decomposed from a since/until pair, which this request has no way to express.',
    })
    .exactOptional(),
  partition_column: z
    .string()
    .min(1)
    .max(250)
    .nullable()
    .default(null)
    .meta({
      description:
        'Candidate partition column. The editor previews a mapping before it is saved, so this overrides the stored value; omitted, the stored one is used.',
    })
    .exactOptional(),
  sample_values: z
    .array(z.string().min(1).max(250))
    .min(1)
    .max(50)
    .meta({
      description:
        'Values to evaluate the transform at. A comparison operator takes one; IN takes the whole list.',
    }),
  validation_partition_values: z
    .array(z.string().regex(/^-?[0-9]{1,19}$/))
    .min(1)
    .max(3)
    .nullable()
    .default(null)
    .meta({
      description: 'One to three existing integer partition keys for explicit data validation',
    })
    .exactOptional(),
  value_transform: z
    .string()
    .min(1)
    .max(1024)
    .nullable()
    .meta({ description: 'SQL expression containing a :value placeholder' }),
})

export type PartitionMappingPreviewSchema = z.infer<typeof PartitionMappingPreviewSchemaSchema>

export const PasswordRecoveryRequestSchemaSchema = z.object({ email: z.email().min(1).max(320) })

export type PasswordRecoveryRequestSchema = z.infer<typeof PasswordRecoveryRequestSchemaSchema>

export const PasswordRecoveryResetSchemaSchema = z.object({
  password: z.string().min(1),
  token: z.string().min(1).max(256),
})

export type PasswordRecoveryResetSchema = z.infer<typeof PasswordRecoveryResetSchemaSchema>

export const PermissionApiGetSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(100),
})

export type PermissionApiGet = z.infer<typeof PermissionApiGetSchema>

export const PermissionApiGetListSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(100),
})

export type PermissionApiGetList = z.infer<typeof PermissionApiGetListSchema>

export const PermissionApiPostSchema = z.object({ name: z.string().max(100) })

export type PermissionApiPost = z.infer<typeof PermissionApiPostSchema>

export const PermissionApiPutSchema = z.object({ name: z.string().max(100) })

export type PermissionApiPut = z.infer<typeof PermissionApiPutSchema>

export const QueryResultSchema = z.object({
  changed_on: z.iso.datetime({ offset: true }).exactOptional(),
  ctas: z.boolean().exactOptional(),
  db: z.string().exactOptional(),
  dbId: z.int().exactOptional(),
  endDttm: z.number().exactOptional(),
  errorMessage: z.string().nullable().exactOptional(),
  executedSql: z.string().exactOptional(),
  extra: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  limit: z.int().exactOptional(),
  limitingFactor: z.string().exactOptional(),
  progress: z.int().exactOptional(),
  queryId: z.int().exactOptional(),
  resultsKey: z.string().exactOptional(),
  rows: z.int().exactOptional(),
  schema: z.string().exactOptional(),
  serverId: z.int().exactOptional(),
  sql: z.string().exactOptional(),
  sqlEditorId: z.string().exactOptional(),
  startDttm: z.number().exactOptional(),
  state: z.string().exactOptional(),
  tab: z.string().exactOptional(),
  tempSchema: z.string().nullable().exactOptional(),
  tempTable: z.string().nullable().exactOptional(),
  trackingUrl: z.string().nullable().exactOptional(),
  user: z.string().exactOptional(),
  userId: z.int().exactOptional(),
})

export type QueryResult = z.infer<typeof QueryResultSchema>

export const QueryExecutionResponseSchemaSchema = z.object({
  columns: z.array(z.object({})).exactOptional(),
  data: z.array(z.object({})).exactOptional(),
  expanded_columns: z.array(z.object({})).exactOptional(),
  query: QueryResultSchema.exactOptional(),
  query_id: z.int().exactOptional(),
  selected_columns: z.array(z.object({})).exactOptional(),
  status: z.string().exactOptional(),
})

export type QueryExecutionResponseSchema = z.infer<typeof QueryExecutionResponseSchemaSchema>

export const QueryRestApiGetDatabaseSchema = z.object({ id: z.int().exactOptional() })

export type QueryRestApiGetDatabase = z.infer<typeof QueryRestApiGetDatabaseSchema>

export const QueryRestApiGetSchema = z.object({
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  client_id: z.string().max(11),
  database: QueryRestApiGetDatabaseSchema,
  end_result_backend_time: z.number().nullable().exactOptional(),
  end_time: z.number().nullable().exactOptional(),
  error_message: z.string().nullable().exactOptional(),
  executed_sql: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  limit: z.int().nullable().exactOptional(),
  progress: z.int().nullable().exactOptional(),
  results_key: z.string().max(64).nullable().exactOptional(),
  rows: z.int().nullable().exactOptional(),
  schema: z.string().max(256).nullable().exactOptional(),
  select_as_cta: z.boolean().nullable().exactOptional(),
  select_as_cta_used: z.boolean().nullable().exactOptional(),
  select_sql: z.string().nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  sql_editor_id: z.string().max(256).nullable().exactOptional(),
  start_running_time: z.number().nullable().exactOptional(),
  start_time: z.number().nullable().exactOptional(),
  status: z.string().max(16).nullable().exactOptional(),
  tab_name: z.string().max(256).nullable().exactOptional(),
  tmp_schema_name: z.string().max(256).nullable().exactOptional(),
  tmp_table_name: z.string().max(256).nullable().exactOptional(),
  tracking_url: z.any().meta({ readOnly: true }).exactOptional(),
})

export type QueryRestApiGet = z.infer<typeof QueryRestApiGetSchema>

export const QueryRestApiGetListSchema = z.object({
  changed_on: z.iso.datetime({ offset: true }).exactOptional(),
  database: Database1Schema.exactOptional(),
  end_time: z.number().exactOptional(),
  executed_sql: z.string().exactOptional(),
  id: z.int().exactOptional(),
  rows: z.int().exactOptional(),
  schema: z.string().exactOptional(),
  sql: z.string().exactOptional(),
  sql_tables: z.any().meta({ readOnly: true }).exactOptional(),
  start_running_time: z.number().exactOptional(),
  start_time: z.number().exactOptional(),
  status: z.string().exactOptional(),
  tab_name: z.string().exactOptional(),
  tmp_table_name: z.string().exactOptional(),
  tracking_url: z.string().exactOptional(),
  user: UserSchema.exactOptional(),
})

export type QueryRestApiGetList = z.infer<typeof QueryRestApiGetListSchema>

export const QueryRestApiPostSchema = z.object({ id: z.int().exactOptional() })

export type QueryRestApiPost = z.infer<typeof QueryRestApiPostSchema>

export const QueryRestApiPutSchema = z.object({ id: z.int().exactOptional() })

export type QueryRestApiPut = z.infer<typeof QueryRestApiPutSchema>

export const TablesSchema = z.object({
  id: z.int().exactOptional(),
  schema: z.string().exactOptional(),
  table_name: z.string().exactOptional(),
})

export type Tables = z.infer<typeof TablesSchema>

export const RLSRestApiGetSchema = z.object({
  clause: z.string().meta({ description: 'clause_description' }).exactOptional(),
  description: z.string().meta({ description: 'description_description' }).exactOptional(),
  filter_type: z
    .enum(['Regular', 'Base'])
    .meta({ description: 'filter_type_description' })
    .exactOptional(),
  group_key: z.string().meta({ description: 'group_key_description' }).exactOptional(),
  id: z.int().meta({ description: 'id_description' }).exactOptional(),
  name: z.string().meta({ description: 'name_description' }).exactOptional(),
  subjects: z.array(SubjectResponseSchema).exactOptional(),
  tables: z.array(TablesSchema).exactOptional(),
})

export type RLSRestApiGet = z.infer<typeof RLSRestApiGetSchema>

export const RLSRestApiGetListSchema = z.object({
  changed_by: UserSchema.exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  clause: z.string().meta({ description: 'clause_description' }).exactOptional(),
  description: z.string().meta({ description: 'description_description' }).exactOptional(),
  filter_type: z
    .enum(['Regular', 'Base'])
    .meta({ description: 'filter_type_description' })
    .exactOptional(),
  group_key: z.string().meta({ description: 'group_key_description' }).exactOptional(),
  id: z.int().meta({ description: 'id_description' }).exactOptional(),
  name: z.string().meta({ description: 'name_description' }).exactOptional(),
  subjects: z.array(SubjectResponseSchema).exactOptional(),
  tables: z.array(TablesSchema).exactOptional(),
})

export type RLSRestApiGetList = z.infer<typeof RLSRestApiGetListSchema>

export const RLSRestApiPostSchema = z.object({
  clause: z.string().meta({ description: 'clause_description' }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'description_description' })
    .exactOptional(),
  filter_type: z.enum(['Regular', 'Base']).meta({ description: 'filter_type_description' }),
  group_key: z.string().nullable().meta({ description: 'group_key_description' }).exactOptional(),
  name: z.string().min(1).max(255).meta({ description: 'name_description' }),
  subjects: z
    .array(z.int())
    .meta({
      description:
        'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
    })
    .exactOptional(),
  tables: z.array(z.int()).min(1).meta({ description: 'tables_description' }),
})

export type RLSRestApiPost = z.infer<typeof RLSRestApiPostSchema>

export const RLSRestApiPutSchema = z.object({
  clause: z.string().meta({ description: 'clause_description' }).exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'description_description' })
    .exactOptional(),
  filter_type: z
    .enum(['Regular', 'Base'])
    .meta({ description: 'filter_type_description' })
    .exactOptional(),
  group_key: z.string().nullable().meta({ description: 'group_key_description' }).exactOptional(),
  name: z.string().min(1).max(255).meta({ description: 'name_description' }).exactOptional(),
  subjects: z
    .array(z.int())
    .meta({
      description:
        'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
    })
    .exactOptional(),
  tables: z.array(z.int()).min(1).meta({ description: 'tables_description' }).exactOptional(),
})

export type RLSRestApiPut = z.infer<typeof RLSRestApiPutSchema>

export const RecentActivitySchema = z.object({
  action: z
    .string()
    .meta({ description: 'Action taken describing type of activity' })
    .exactOptional(),
  item_title: z.string().meta({ description: 'Title of item' }).exactOptional(),
  item_type: z
    .string()
    .meta({ description: 'Type of item, e.g. slice or dashboard' })
    .exactOptional(),
  item_url: z.string().meta({ description: 'URL to item' }).exactOptional(),
  time: z.number().meta({ description: 'Time of activity, in epoch milliseconds' }).exactOptional(),
  time_delta_humanized: z
    .string()
    .meta({ description: 'Human-readable description of how long ago activity took place.' })
    .exactOptional(),
})

export type RecentActivity = z.infer<typeof RecentActivitySchema>

export const RecentActivityResponseSchemaSchema = z.object({
  result: z
    .array(RecentActivitySchema)
    .meta({ description: 'A list of recent activity objects' })
    .exactOptional(),
})

export type RecentActivityResponseSchema = z.infer<typeof RecentActivityResponseSchemaSchema>

export const RecentActivitySchemaSchema = z.object({
  action: z
    .string()
    .meta({ description: 'Action taken describing type of activity' })
    .exactOptional(),
  item_title: z.string().meta({ description: 'Title of item' }).exactOptional(),
  item_type: z
    .string()
    .meta({ description: 'Type of item, e.g. slice or dashboard' })
    .exactOptional(),
  item_url: z.string().meta({ description: 'URL to item' }).exactOptional(),
  time: z.number().meta({ description: 'Time of activity, in epoch milliseconds' }).exactOptional(),
  time_delta_humanized: z
    .string()
    .meta({ description: 'Human-readable description of how long ago activity took place.' })
    .exactOptional(),
})

export type RecentActivitySchema = z.infer<typeof RecentActivitySchemaSchema>

export const RelatedResultResponseSchema = z.object({
  extra: z.object({}).meta({ description: 'The extra metadata for related item' }).exactOptional(),
  text: z.string().meta({ description: 'The related item string representation' }).exactOptional(),
  value: z.int().meta({ description: 'The related item identifier' }).exactOptional(),
})

export type RelatedResultResponse = z.infer<typeof RelatedResultResponseSchema>

export const RelatedResponseSchemaSchema = z.object({
  count: z.int().meta({ description: 'The total number of related values' }).exactOptional(),
  result: z.array(RelatedResultResponseSchema).exactOptional(),
})

export type RelatedResponseSchema = z.infer<typeof RelatedResponseSchemaSchema>

export const ReportConfigImpactedSchemaSchema = z.object({
  detail: z
    .string()
    .meta({ description: 'The offending e-mail address or crontab' })
    .exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  reason: z.string().meta({ description: "Either 'recipient' or 'frequency'" }).exactOptional(),
  type: z.string().exactOptional(),
})

export type ReportConfigImpactedSchema = z.infer<typeof ReportConfigImpactedSchemaSchema>

export const ReportConfigurationSchemaSchema = z.object({
  alert_minimum_interval: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Minimum interval between alert executions, in seconds. Values below 120 do not restrict schedules. Falls back to ALERT_MINIMUM_INTERVAL only before this setting has been saved.',
      examples: [3600],
    })
    .exactOptional(),
  alerts_attach_reports: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether alerts deliver their attachment (screenshot, PDF, CSV or XLSX). When disabled, alerts only send the message and link. Falls back to the FF until a row has first been saved.',
    })
    .exactOptional(),
  allowed_email_domains: z
    .array(z.string())
    .nullable()
    .meta({
      description: 'E-mail domains accepted as recipients. An empty list allows any domain.',
      examples: [['example.com', 'superset.com']],
    })
    .exactOptional(),
  date_format_in_email_subject: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Render strftime date placeholders in email subjects. Falls back to the DATE_FORMAT_IN_EMAIL_SUBJECT FF until first saved.',
    })
    .exactOptional(),
  limit_recipients_to_users: z
    .boolean()
    .nullable()
    .meta({
      description:
        'When enabled, only e-mail addresses of existing active users are accepted as recipients.',
    })
    .exactOptional(),
  report_minimum_interval: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Minimum interval between report executions, in seconds. Values below 120 do not restrict schedules. Falls back to REPORT_MINIMUM_INTERVAL only before this setting has been saved.',
      examples: [3600],
    })
    .exactOptional(),
})

export type ReportConfigurationSchema = z.infer<typeof ReportConfigurationSchemaSchema>

export const ReportExecutionLogRestApiGetSchema = z.object({
  end_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  error_message: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  scheduled_dttm: z.iso.datetime({ offset: true }),
  start_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  state: z.string().max(50),
  uuid: z.uuid().nullable().exactOptional(),
  value: z.number().nullable().exactOptional(),
  value_row_json: z.string().nullable().exactOptional(),
})

export type ReportExecutionLogRestApiGet = z.infer<typeof ReportExecutionLogRestApiGetSchema>

export const ReportExecutionLogRestApiGetListSchema = z.object({
  end_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  error_message: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  scheduled_dttm: z.iso.datetime({ offset: true }),
  start_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  state: z.string().max(50),
  uuid: z.uuid().nullable().exactOptional(),
  value: z.number().nullable().exactOptional(),
  value_row_json: z.string().nullable().exactOptional(),
})

export type ReportExecutionLogRestApiGetList = z.infer<
  typeof ReportExecutionLogRestApiGetListSchema
>

export const ReportExecutionLogRestApiPostSchema = z.object({ id: z.int().exactOptional() })

export type ReportExecutionLogRestApiPost = z.infer<typeof ReportExecutionLogRestApiPostSchema>

export const ReportExecutionLogRestApiPutSchema = z.object({ id: z.int().exactOptional() })

export type ReportExecutionLogRestApiPut = z.infer<typeof ReportExecutionLogRestApiPutSchema>

export const ReportRecipientConfigJSONSchema = z.object({
  bccTarget: z.string().exactOptional(),
  ccTarget: z.string().exactOptional(),
  target: z.string().exactOptional(),
})

export type ReportRecipientConfigJSON = z.infer<typeof ReportRecipientConfigJSONSchema>

export const ReportRecipientSchema = z.object({
  recipient_config_json: ReportRecipientConfigJSONSchema.exactOptional(),
  type: z
    .enum(['Email', 'Slack', 'SlackV2', 'Webhook', 'Teams'])
    .meta({ description: 'The recipient type, check spec for valid options' }),
})

export type ReportRecipient = z.infer<typeof ReportRecipientSchema>

export const ReportScheduleRestApiGetSliceSchema = z.object({
  id: z.int().exactOptional(),
  slice_name: z.string().max(250).nullable().exactOptional(),
  viz_type: z.string().max(250).nullable().exactOptional(),
})

export type ReportScheduleRestApiGetSlice = z.infer<typeof ReportScheduleRestApiGetSliceSchema>

export const ReportScheduleRestApiGetDashboardSchema = z.object({
  dashboard_title: z.string().max(500).nullable().exactOptional(),
  id: z.int().exactOptional(),
})

export type ReportScheduleRestApiGetDashboard = z.infer<
  typeof ReportScheduleRestApiGetDashboardSchema
>

export const ReportScheduleRestApiGetDatabaseSchema = z.object({
  database_name: z.string().max(250),
  id: z.int().exactOptional(),
})

export type ReportScheduleRestApiGetDatabase = z.infer<
  typeof ReportScheduleRestApiGetDatabaseSchema
>

export const ReportScheduleRestApiGetSubjectSchema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type ReportScheduleRestApiGetSubject = z.infer<typeof ReportScheduleRestApiGetSubjectSchema>

export const ReportScheduleRestApiGetReportRecipientsSchema = z.object({
  id: z.int().exactOptional(),
  recipient_config_json: z.string().nullable().exactOptional(),
  type: z.string().max(50),
})

export type ReportScheduleRestApiGetReportRecipients = z.infer<
  typeof ReportScheduleRestApiGetReportRecipientsSchema
>

export const ReportScheduleRestApiGetUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type ReportScheduleRestApiGetUser = z.infer<typeof ReportScheduleRestApiGetUserSchema>

export const ReportScheduleRestApiGetUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type ReportScheduleRestApiGetUser1 = z.infer<typeof ReportScheduleRestApiGetUser1Schema>

export const ReportScheduleRestApiGetSchema = z.object({
  active: z.boolean().nullable().exactOptional(),
  chart: ReportScheduleRestApiGetSliceSchema.exactOptional(),
  context_markdown: z.string().nullable().exactOptional(),
  creation_method: z.string().max(255).nullable().exactOptional(),
  crontab: z.string().max(1000),
  custom_width: z.int().nullable().exactOptional(),
  dashboard: ReportScheduleRestApiGetDashboardSchema.exactOptional(),
  database: ReportScheduleRestApiGetDatabaseSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  editors: z.array(ReportScheduleRestApiGetSubjectSchema).exactOptional(),
  email_subject: z.string().max(255).nullable().exactOptional(),
  extra: z.any().meta({ readOnly: true }).exactOptional(),
  force_screenshot: z.boolean().nullable().exactOptional(),
  grace_period: z.int().nullable().exactOptional(),
  id: z.int().exactOptional(),
  include_cta: z.boolean().nullable().exactOptional(),
  last_eval_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_state: z.string().max(50).nullable().exactOptional(),
  last_value: z.number().nullable().exactOptional(),
  last_value_row_json: z.string().nullable().exactOptional(),
  log_retention: z.int().nullable().exactOptional(),
  name: z.string().max(150),
  recipients: z.array(ReportScheduleRestApiGetReportRecipientsSchema),
  report_format: z.string().max(50).nullable().exactOptional(),
  retry_max_attempts: z.int().exactOptional(),
  retry_notify_owners: z.boolean().exactOptional(),
  retry_notify_recipients: z.boolean().exactOptional(),
  retry_on_failure: z.boolean().exactOptional(),
  run_alert_query_as: ReportScheduleRestApiGetUserSchema.exactOptional(),
  run_alert_query_as_type: z.string().max(50).nullable().exactOptional(),
  run_as: ReportScheduleRestApiGetUser1Schema.exactOptional(),
  run_as_type: z.string().max(50).nullable().exactOptional(),
  send_failed_reports: z.boolean().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  timezone: z.string().max(100).exactOptional(),
  type: z.string().max(50),
  validator_config_json: z.string().nullable().exactOptional(),
  validator_type: z.string().max(100).nullable().exactOptional(),
  working_timeout: z.int().nullable().exactOptional(),
})

export type ReportScheduleRestApiGet = z.infer<typeof ReportScheduleRestApiGetSchema>

export const ReportScheduleRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type ReportScheduleRestApiGetListUser = z.infer<
  typeof ReportScheduleRestApiGetListUserSchema
>

export const ReportScheduleRestApiGetListUser1Schema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type ReportScheduleRestApiGetListUser1 = z.infer<
  typeof ReportScheduleRestApiGetListUser1Schema
>

export const ReportScheduleRestApiGetListSubjectSchema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type ReportScheduleRestApiGetListSubject = z.infer<
  typeof ReportScheduleRestApiGetListSubjectSchema
>

export const ReportScheduleRestApiGetListReportRecipientsSchema = z.object({
  id: z.int().exactOptional(),
  type: z.string().max(50),
})

export type ReportScheduleRestApiGetListReportRecipients = z.infer<
  typeof ReportScheduleRestApiGetListReportRecipientsSchema
>

export const ReportScheduleRestApiGetListUser2Schema = z.object({ id: z.int().exactOptional() })

export type ReportScheduleRestApiGetListUser2 = z.infer<
  typeof ReportScheduleRestApiGetListUser2Schema
>

export const ReportScheduleRestApiGetListSchema = z.object({
  active: z.boolean().nullable().exactOptional(),
  changed_by: ReportScheduleRestApiGetListUserSchema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  chart_id: z.any().nullable().default(null).exactOptional(),
  created_by: ReportScheduleRestApiGetListUser1Schema.exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  creation_method: z.string().max(255).nullable().exactOptional(),
  crontab: z.string().max(1000),
  crontab_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  dashboard_id: z.any().nullable().default(null).exactOptional(),
  description: z.string().nullable().exactOptional(),
  editors: z.array(ReportScheduleRestApiGetListSubjectSchema).exactOptional(),
  extra: z.any().meta({ readOnly: true }).exactOptional(),
  id: z.int().exactOptional(),
  last_eval_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_state: z.string().max(50).nullable().exactOptional(),
  name: z.string().max(150),
  recipients: z.array(ReportScheduleRestApiGetListReportRecipientsSchema),
  report_format: z.string().max(50).nullable().exactOptional(),
  retry_max_attempts: z.int().exactOptional(),
  retry_notify_owners: z.boolean().exactOptional(),
  retry_notify_recipients: z.boolean().exactOptional(),
  retry_on_failure: z.boolean().exactOptional(),
  run_as: ReportScheduleRestApiGetListUser2Schema.exactOptional(),
  run_as_type: z.string().max(50).nullable().exactOptional(),
  send_failed_reports: z.boolean().exactOptional(),
  timezone: z.string().max(100).exactOptional(),
  type: z.string().max(50),
})

export type ReportScheduleRestApiGetList = z.infer<typeof ReportScheduleRestApiGetListSchema>

export const ValidatorConfigJSONSchema = z.object({
  op: z
    .enum(['<', '<=', '>', '>=', '==', '!='])
    .meta({ description: 'The operation to compare with a threshold to apply to the SQL output\n' })
    .exactOptional(),
  threshold: z.number().exactOptional(),
})

export type ValidatorConfigJSON = z.infer<typeof ValidatorConfigJSONSchema>

export const ReportScheduleRestApiPostSchema = z.object({
  active: z.boolean().exactOptional(),
  chart: z.int().nullable().exactOptional(),
  context_markdown: z
    .string()
    .nullable()
    .meta({ description: 'Markdown description' })
    .exactOptional(),
  creation_method: z
    .enum(['charts', 'dashboards', 'alerts_reports'])
    .meta({
      description:
        'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
    })
    .exactOptional(),
  crontab: z
    .string()
    .min(1)
    .max(1000)
    .meta({
      description:
        'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
      examples: ['*/5 * * * *'],
    }),
  custom_width: z
    .int()
    .nullable()
    .meta({ description: 'Custom width of the screenshot in pixels', examples: [1000] })
    .exactOptional(),
  dashboard: z.int().nullable().exactOptional(),
  database: z.int().exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'Use a nice description to give context to this Alert/Report',
      examples: ['Daily sales dashboard to marketing'],
    })
    .exactOptional(),
  editors: z
    .array(
      z
        .xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
        ])
        .meta({
          description: 'Subject IDs or explicit principal references that can alter the report.',
        }),
    )
    .exactOptional(),
  email_subject: z
    .string()
    .nullable()
    .meta({
      description: 'The report schedule subject line',
      examples: ['[Report]  Report name: Dashboard or chart name'],
    })
    .exactOptional(),
  extra: z.object({}).exactOptional(),
  force_screenshot: z.boolean().exactOptional(),
  grace_period: z
    .int()
    .min(1)
    .meta({
      description:
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
      examples: [14400],
    })
    .exactOptional(),
  include_cta: z
    .boolean()
    .nullable()
    .meta({
      description:
        "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
    })
    .exactOptional(),
  log_retention: z
    .int()
    .min(1)
    .meta({
      description: 'How long to keep the logs around for this report (in days)',
      examples: [90],
    })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(150)
    .meta({ description: 'The report schedule name.', examples: ['Daily dashboard email'] }),
  recipients: z.array(ReportRecipientSchema).exactOptional(),
  report_format: z
    .enum(['PDF', 'PNG', 'CSV', 'XLSX', 'TEXT', 'NONE'])
    .meta({
      description:
        'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
    })
    .exactOptional(),
  retry_max_attempts: z
    .int()
    .min(1)
    .max(10)
    .default(3)
    .meta({ description: 'Maximum number of retry attempts (1–10)', examples: [3] })
    .exactOptional(),
  retry_notify_owners: z
    .boolean()
    .default(true)
    .meta({ description: 'Notify report owners on each retry attempt' })
    .exactOptional(),
  retry_notify_recipients: z
    .boolean()
    .default(false)
    .meta({ description: 'Notify report recipients on each retry attempt' })
    .exactOptional(),
  retry_on_failure: z
    .boolean()
    .default(false)
    .meta({ description: 'Enable automatic retries on report failure' })
    .exactOptional(),
  run_alert_query_as: z
    .int()
    .nullable()
    .meta({
      description:
        'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
    })
    .exactOptional(),
  run_alert_query_as_type: z
    .literal('fixed_user')
    .nullable()
    .meta({ description: 'Alert query executor type; null inherits run_as.' })
    .exactOptional(),
  run_as: z
    .int()
    .nullable()
    .meta({
      description:
        'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
    })
    .exactOptional(),
  run_as_type: z
    .literal('fixed_user')
    .nullable()
    .meta({ description: 'Explicit executor type; fixed_user requires run_as.' })
    .exactOptional(),
  send_failed_reports: z
    .boolean()
    .default(false)
    .meta({ description: 'Send the failed report to all recipients after retries are exhausted' })
    .exactOptional(),
  sql: z
    .string()
    .meta({
      description:
        'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
      examples: ['SELECT value FROM time_series_table'],
    })
    .exactOptional(),
  timezone: z
    .enum([
      'Africa/Abidjan',
      'Africa/Accra',
      'Africa/Addis_Ababa',
      'Africa/Algiers',
      'Africa/Asmara',
      'Africa/Asmera',
      'Africa/Bamako',
      'Africa/Bangui',
      'Africa/Banjul',
      'Africa/Bissau',
      'Africa/Blantyre',
      'Africa/Brazzaville',
      'Africa/Bujumbura',
      'Africa/Cairo',
      'Africa/Casablanca',
      'Africa/Ceuta',
      'Africa/Conakry',
      'Africa/Dakar',
      'Africa/Dar_es_Salaam',
      'Africa/Djibouti',
      'Africa/Douala',
      'Africa/El_Aaiun',
      'Africa/Freetown',
      'Africa/Gaborone',
      'Africa/Harare',
      'Africa/Johannesburg',
      'Africa/Juba',
      'Africa/Kampala',
      'Africa/Khartoum',
      'Africa/Kigali',
      'Africa/Kinshasa',
      'Africa/Lagos',
      'Africa/Libreville',
      'Africa/Lome',
      'Africa/Luanda',
      'Africa/Lubumbashi',
      'Africa/Lusaka',
      'Africa/Malabo',
      'Africa/Maputo',
      'Africa/Maseru',
      'Africa/Mbabane',
      'Africa/Mogadishu',
      'Africa/Monrovia',
      'Africa/Nairobi',
      'Africa/Ndjamena',
      'Africa/Niamey',
      'Africa/Nouakchott',
      'Africa/Ouagadougou',
      'Africa/Porto-Novo',
      'Africa/Sao_Tome',
      'Africa/Timbuktu',
      'Africa/Tripoli',
      'Africa/Tunis',
      'Africa/Windhoek',
      'America/Adak',
      'America/Anchorage',
      'America/Anguilla',
      'America/Antigua',
      'America/Araguaina',
      'America/Argentina/Buenos_Aires',
      'America/Argentina/Catamarca',
      'America/Argentina/ComodRivadavia',
      'America/Argentina/Cordoba',
      'America/Argentina/Jujuy',
      'America/Argentina/La_Rioja',
      'America/Argentina/Mendoza',
      'America/Argentina/Rio_Gallegos',
      'America/Argentina/Salta',
      'America/Argentina/San_Juan',
      'America/Argentina/San_Luis',
      'America/Argentina/Tucuman',
      'America/Argentina/Ushuaia',
      'America/Aruba',
      'America/Asuncion',
      'America/Atikokan',
      'America/Atka',
      'America/Bahia',
      'America/Bahia_Banderas',
      'America/Barbados',
      'America/Belem',
      'America/Belize',
      'America/Blanc-Sablon',
      'America/Boa_Vista',
      'America/Bogota',
      'America/Boise',
      'America/Buenos_Aires',
      'America/Cambridge_Bay',
      'America/Campo_Grande',
      'America/Cancun',
      'America/Caracas',
      'America/Catamarca',
      'America/Cayenne',
      'America/Cayman',
      'America/Chicago',
      'America/Chihuahua',
      'America/Ciudad_Juarez',
      'America/Coral_Harbour',
      'America/Cordoba',
      'America/Costa_Rica',
      'America/Coyhaique',
      'America/Creston',
      'America/Cuiaba',
      'America/Curacao',
      'America/Danmarkshavn',
      'America/Dawson',
      'America/Dawson_Creek',
      'America/Denver',
      'America/Detroit',
      'America/Dominica',
      'America/Edmonton',
      'America/Eirunepe',
      'America/El_Salvador',
      'America/Ensenada',
      'America/Fort_Nelson',
      'America/Fort_Wayne',
      'America/Fortaleza',
      'America/Glace_Bay',
      'America/Godthab',
      'America/Goose_Bay',
      'America/Grand_Turk',
      'America/Grenada',
      'America/Guadeloupe',
      'America/Guatemala',
      'America/Guayaquil',
      'America/Guyana',
      'America/Halifax',
      'America/Havana',
      'America/Hermosillo',
      'America/Indiana/Indianapolis',
      'America/Indiana/Knox',
      'America/Indiana/Marengo',
      'America/Indiana/Petersburg',
      'America/Indiana/Tell_City',
      'America/Indiana/Vevay',
      'America/Indiana/Vincennes',
      'America/Indiana/Winamac',
      'America/Indianapolis',
      'America/Inuvik',
      'America/Iqaluit',
      'America/Jamaica',
      'America/Jujuy',
      'America/Juneau',
      'America/Kentucky/Louisville',
      'America/Kentucky/Monticello',
      'America/Knox_IN',
      'America/Kralendijk',
      'America/La_Paz',
      'America/Lima',
      'America/Los_Angeles',
      'America/Louisville',
      'America/Lower_Princes',
      'America/Maceio',
      'America/Managua',
      'America/Manaus',
      'America/Marigot',
      'America/Martinique',
      'America/Matamoros',
      'America/Mazatlan',
      'America/Mendoza',
      'America/Menominee',
      'America/Merida',
      'America/Metlakatla',
      'America/Mexico_City',
      'America/Miquelon',
      'America/Moncton',
      'America/Monterrey',
      'America/Montevideo',
      'America/Montreal',
      'America/Montserrat',
      'America/Nassau',
      'America/New_York',
      'America/Nipigon',
      'America/Nome',
      'America/Noronha',
      'America/North_Dakota/Beulah',
      'America/North_Dakota/Center',
      'America/North_Dakota/New_Salem',
      'America/Nuuk',
      'America/Ojinaga',
      'America/Panama',
      'America/Pangnirtung',
      'America/Paramaribo',
      'America/Phoenix',
      'America/Port-au-Prince',
      'America/Port_of_Spain',
      'America/Porto_Acre',
      'America/Porto_Velho',
      'America/Puerto_Rico',
      'America/Punta_Arenas',
      'America/Rainy_River',
      'America/Rankin_Inlet',
      'America/Recife',
      'America/Regina',
      'America/Resolute',
      'America/Rio_Branco',
      'America/Rosario',
      'America/Santa_Isabel',
      'America/Santarem',
      'America/Santiago',
      'America/Santo_Domingo',
      'America/Sao_Paulo',
      'America/Scoresbysund',
      'America/Shiprock',
      'America/Sitka',
      'America/St_Barthelemy',
      'America/St_Johns',
      'America/St_Kitts',
      'America/St_Lucia',
      'America/St_Thomas',
      'America/St_Vincent',
      'America/Swift_Current',
      'America/Tegucigalpa',
      'America/Thule',
      'America/Thunder_Bay',
      'America/Tijuana',
      'America/Toronto',
      'America/Tortola',
      'America/Vancouver',
      'America/Virgin',
      'America/Whitehorse',
      'America/Winnipeg',
      'America/Yakutat',
      'America/Yellowknife',
      'Antarctica/Casey',
      'Antarctica/Davis',
      'Antarctica/DumontDUrville',
      'Antarctica/Macquarie',
      'Antarctica/Mawson',
      'Antarctica/McMurdo',
      'Antarctica/Palmer',
      'Antarctica/Rothera',
      'Antarctica/South_Pole',
      'Antarctica/Syowa',
      'Antarctica/Troll',
      'Antarctica/Vostok',
      'Arctic/Longyearbyen',
      'Asia/Aden',
      'Asia/Almaty',
      'Asia/Amman',
      'Asia/Anadyr',
      'Asia/Aqtau',
      'Asia/Aqtobe',
      'Asia/Ashgabat',
      'Asia/Ashkhabad',
      'Asia/Atyrau',
      'Asia/Baghdad',
      'Asia/Bahrain',
      'Asia/Baku',
      'Asia/Bangkok',
      'Asia/Barnaul',
      'Asia/Beirut',
      'Asia/Bishkek',
      'Asia/Brunei',
      'Asia/Calcutta',
      'Asia/Chita',
      'Asia/Choibalsan',
      'Asia/Chongqing',
      'Asia/Chungking',
      'Asia/Colombo',
      'Asia/Dacca',
      'Asia/Damascus',
      'Asia/Dhaka',
      'Asia/Dili',
      'Asia/Dubai',
      'Asia/Dushanbe',
      'Asia/Famagusta',
      'Asia/Gaza',
      'Asia/Harbin',
      'Asia/Hebron',
      'Asia/Ho_Chi_Minh',
      'Asia/Hong_Kong',
      'Asia/Hovd',
      'Asia/Irkutsk',
      'Asia/Istanbul',
      'Asia/Jakarta',
      'Asia/Jayapura',
      'Asia/Jerusalem',
      'Asia/Kabul',
      'Asia/Kamchatka',
      'Asia/Karachi',
      'Asia/Kashgar',
      'Asia/Kathmandu',
      'Asia/Katmandu',
      'Asia/Khandyga',
      'Asia/Kolkata',
      'Asia/Krasnoyarsk',
      'Asia/Kuala_Lumpur',
      'Asia/Kuching',
      'Asia/Kuwait',
      'Asia/Macao',
      'Asia/Macau',
      'Asia/Magadan',
      'Asia/Makassar',
      'Asia/Manila',
      'Asia/Muscat',
      'Asia/Nicosia',
      'Asia/Novokuznetsk',
      'Asia/Novosibirsk',
      'Asia/Omsk',
      'Asia/Oral',
      'Asia/Phnom_Penh',
      'Asia/Pontianak',
      'Asia/Pyongyang',
      'Asia/Qatar',
      'Asia/Qostanay',
      'Asia/Qyzylorda',
      'Asia/Rangoon',
      'Asia/Riyadh',
      'Asia/Saigon',
      'Asia/Sakhalin',
      'Asia/Samarkand',
      'Asia/Seoul',
      'Asia/Shanghai',
      'Asia/Singapore',
      'Asia/Srednekolymsk',
      'Asia/Taipei',
      'Asia/Tashkent',
      'Asia/Tbilisi',
      'Asia/Tehran',
      'Asia/Tel_Aviv',
      'Asia/Thimbu',
      'Asia/Thimphu',
      'Asia/Tokyo',
      'Asia/Tomsk',
      'Asia/Ujung_Pandang',
      'Asia/Ulaanbaatar',
      'Asia/Ulan_Bator',
      'Asia/Urumqi',
      'Asia/Ust-Nera',
      'Asia/Vientiane',
      'Asia/Vladivostok',
      'Asia/Yakutsk',
      'Asia/Yangon',
      'Asia/Yekaterinburg',
      'Asia/Yerevan',
      'Atlantic/Azores',
      'Atlantic/Bermuda',
      'Atlantic/Canary',
      'Atlantic/Cape_Verde',
      'Atlantic/Faeroe',
      'Atlantic/Faroe',
      'Atlantic/Jan_Mayen',
      'Atlantic/Madeira',
      'Atlantic/Reykjavik',
      'Atlantic/South_Georgia',
      'Atlantic/St_Helena',
      'Atlantic/Stanley',
      'Australia/ACT',
      'Australia/Adelaide',
      'Australia/Brisbane',
      'Australia/Broken_Hill',
      'Australia/Canberra',
      'Australia/Currie',
      'Australia/Darwin',
      'Australia/Eucla',
      'Australia/Hobart',
      'Australia/LHI',
      'Australia/Lindeman',
      'Australia/Lord_Howe',
      'Australia/Melbourne',
      'Australia/NSW',
      'Australia/North',
      'Australia/Perth',
      'Australia/Queensland',
      'Australia/South',
      'Australia/Sydney',
      'Australia/Tasmania',
      'Australia/Victoria',
      'Australia/West',
      'Australia/Yancowinna',
      'Brazil/Acre',
      'Brazil/DeNoronha',
      'Brazil/East',
      'Brazil/West',
      'CET',
      'CST6CDT',
      'Canada/Atlantic',
      'Canada/Central',
      'Canada/Eastern',
      'Canada/Mountain',
      'Canada/Newfoundland',
      'Canada/Pacific',
      'Canada/Saskatchewan',
      'Canada/Yukon',
      'Chile/Continental',
      'Chile/EasterIsland',
      'Cuba',
      'EET',
      'EST',
      'EST5EDT',
      'Egypt',
      'Eire',
      'Etc/GMT',
      'Etc/GMT+0',
      'Etc/GMT+1',
      'Etc/GMT+10',
      'Etc/GMT+11',
      'Etc/GMT+12',
      'Etc/GMT+2',
      'Etc/GMT+3',
      'Etc/GMT+4',
      'Etc/GMT+5',
      'Etc/GMT+6',
      'Etc/GMT+7',
      'Etc/GMT+8',
      'Etc/GMT+9',
      'Etc/GMT-0',
      'Etc/GMT-1',
      'Etc/GMT-10',
      'Etc/GMT-11',
      'Etc/GMT-12',
      'Etc/GMT-13',
      'Etc/GMT-14',
      'Etc/GMT-2',
      'Etc/GMT-3',
      'Etc/GMT-4',
      'Etc/GMT-5',
      'Etc/GMT-6',
      'Etc/GMT-7',
      'Etc/GMT-8',
      'Etc/GMT-9',
      'Etc/GMT0',
      'Etc/Greenwich',
      'Etc/UCT',
      'Etc/UTC',
      'Etc/Universal',
      'Etc/Zulu',
      'Europe/Amsterdam',
      'Europe/Andorra',
      'Europe/Astrakhan',
      'Europe/Athens',
      'Europe/Belfast',
      'Europe/Belgrade',
      'Europe/Berlin',
      'Europe/Bratislava',
      'Europe/Brussels',
      'Europe/Bucharest',
      'Europe/Budapest',
      'Europe/Busingen',
      'Europe/Chisinau',
      'Europe/Copenhagen',
      'Europe/Dublin',
      'Europe/Gibraltar',
      'Europe/Guernsey',
      'Europe/Helsinki',
      'Europe/Isle_of_Man',
      'Europe/Istanbul',
      'Europe/Jersey',
      'Europe/Kaliningrad',
      'Europe/Kiev',
      'Europe/Kirov',
      'Europe/Kyiv',
      'Europe/Lisbon',
      'Europe/Ljubljana',
      'Europe/London',
      'Europe/Luxembourg',
      'Europe/Madrid',
      'Europe/Malta',
      'Europe/Mariehamn',
      'Europe/Minsk',
      'Europe/Monaco',
      'Europe/Moscow',
      'Europe/Nicosia',
      'Europe/Oslo',
      'Europe/Paris',
      'Europe/Podgorica',
      'Europe/Prague',
      'Europe/Riga',
      'Europe/Rome',
      'Europe/Samara',
      'Europe/San_Marino',
      'Europe/Sarajevo',
      'Europe/Saratov',
      'Europe/Simferopol',
      'Europe/Skopje',
      'Europe/Sofia',
      'Europe/Stockholm',
      'Europe/Tallinn',
      'Europe/Tirane',
      'Europe/Tiraspol',
      'Europe/Ulyanovsk',
      'Europe/Uzhgorod',
      'Europe/Vaduz',
      'Europe/Vatican',
      'Europe/Vienna',
      'Europe/Vilnius',
      'Europe/Volgograd',
      'Europe/Warsaw',
      'Europe/Zagreb',
      'Europe/Zaporozhye',
      'Europe/Zurich',
      'GB',
      'GB-Eire',
      'GMT',
      'GMT+0',
      'GMT-0',
      'GMT0',
      'Greenwich',
      'HST',
      'Hongkong',
      'Iceland',
      'Indian/Antananarivo',
      'Indian/Chagos',
      'Indian/Christmas',
      'Indian/Cocos',
      'Indian/Comoro',
      'Indian/Kerguelen',
      'Indian/Mahe',
      'Indian/Maldives',
      'Indian/Mauritius',
      'Indian/Mayotte',
      'Indian/Reunion',
      'Iran',
      'Israel',
      'Jamaica',
      'Japan',
      'Kwajalein',
      'Libya',
      'MET',
      'MST',
      'MST7MDT',
      'Mexico/BajaNorte',
      'Mexico/BajaSur',
      'Mexico/General',
      'NZ',
      'NZ-CHAT',
      'Navajo',
      'PRC',
      'PST8PDT',
      'Pacific/Apia',
      'Pacific/Auckland',
      'Pacific/Bougainville',
      'Pacific/Chatham',
      'Pacific/Chuuk',
      'Pacific/Easter',
      'Pacific/Efate',
      'Pacific/Enderbury',
      'Pacific/Fakaofo',
      'Pacific/Fiji',
      'Pacific/Funafuti',
      'Pacific/Galapagos',
      'Pacific/Gambier',
      'Pacific/Guadalcanal',
      'Pacific/Guam',
      'Pacific/Honolulu',
      'Pacific/Johnston',
      'Pacific/Kanton',
      'Pacific/Kiritimati',
      'Pacific/Kosrae',
      'Pacific/Kwajalein',
      'Pacific/Majuro',
      'Pacific/Marquesas',
      'Pacific/Midway',
      'Pacific/Nauru',
      'Pacific/Niue',
      'Pacific/Norfolk',
      'Pacific/Noumea',
      'Pacific/Pago_Pago',
      'Pacific/Palau',
      'Pacific/Pitcairn',
      'Pacific/Pohnpei',
      'Pacific/Ponape',
      'Pacific/Port_Moresby',
      'Pacific/Rarotonga',
      'Pacific/Saipan',
      'Pacific/Samoa',
      'Pacific/Tahiti',
      'Pacific/Tarawa',
      'Pacific/Tongatapu',
      'Pacific/Truk',
      'Pacific/Wake',
      'Pacific/Wallis',
      'Pacific/Yap',
      'Poland',
      'Portugal',
      'ROC',
      'ROK',
      'Singapore',
      'Turkey',
      'UCT',
      'US/Alaska',
      'US/Aleutian',
      'US/Arizona',
      'US/Central',
      'US/East-Indiana',
      'US/Eastern',
      'US/Hawaii',
      'US/Indiana-Starke',
      'US/Michigan',
      'US/Mountain',
      'US/Pacific',
      'US/Samoa',
      'UTC',
      'Universal',
      'W-SU',
      'WET',
      'Zulu',
    ])
    .meta({ description: 'A timezone string that represents the location of the timezone.' })
    .exactOptional(),
  type: z.enum(['Alert', 'Report']).meta({ description: 'The report schedule type' }),
  validator_config_json: ValidatorConfigJSONSchema.exactOptional(),
  validator_type: z
    .enum(['not null', 'operator'])
    .meta({
      description:
        'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
    })
    .exactOptional(),
  working_timeout: z
    .int()
    .min(1)
    .meta({
      description:
        "If an alert is staled at a working state, how long until it's state is reset to error",
      examples: [3600],
    })
    .exactOptional(),
})

export type ReportScheduleRestApiPost = z.infer<typeof ReportScheduleRestApiPostSchema>

export const ReportScheduleRestApiPutSchema = z.object({
  active: z.boolean().exactOptional(),
  chart: z.int().nullable().exactOptional(),
  context_markdown: z
    .string()
    .nullable()
    .meta({ description: 'Markdown description' })
    .exactOptional(),
  creation_method: z
    .enum(['charts', 'dashboards', 'alerts_reports'])
    .nullable()
    .meta({
      description:
        'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
    })
    .exactOptional(),
  crontab: z
    .string()
    .min(1)
    .max(1000)
    .meta({
      description:
        'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
    })
    .exactOptional(),
  custom_width: z
    .int()
    .nullable()
    .meta({ description: 'Custom width of the screenshot in pixels', examples: [1000] })
    .exactOptional(),
  dashboard: z.int().nullable().exactOptional(),
  database: z.int().nullable().exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'Use a nice description to give context to this Alert/Report',
      examples: ['Daily sales dashboard to marketing'],
    })
    .exactOptional(),
  editors: z
    .array(
      z
        .xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
        ])
        .meta({
          description: 'Subject IDs or explicit principal references that can alter the report.',
        }),
    )
    .exactOptional(),
  email_subject: z
    .string()
    .nullable()
    .meta({
      description: 'The report schedule subject line',
      examples: ['[Report]  Report name: Dashboard or chart name'],
    })
    .exactOptional(),
  extra: z.object({}).exactOptional(),
  force_screenshot: z.boolean().exactOptional(),
  grace_period: z
    .int()
    .min(1)
    .meta({
      description:
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
      examples: [14400],
    })
    .exactOptional(),
  include_cta: z
    .boolean()
    .nullable()
    .meta({
      description:
        "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
    })
    .exactOptional(),
  log_retention: z
    .int()
    .min(0)
    .meta({
      description: 'How long to keep the logs around for this report (in days)',
      examples: [90],
    })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(150)
    .meta({ description: 'The report schedule name.' })
    .exactOptional(),
  recipients: z.array(ReportRecipientSchema).exactOptional(),
  report_format: z
    .enum(['PDF', 'PNG', 'CSV', 'XLSX', 'TEXT', 'NONE'])
    .meta({
      description:
        'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
    })
    .exactOptional(),
  retry_max_attempts: z
    .int()
    .min(1)
    .max(10)
    .meta({ description: 'Maximum number of retry attempts (1–10)', examples: [3] })
    .exactOptional(),
  retry_notify_owners: z
    .boolean()
    .meta({ description: 'Notify report owners on each retry attempt' })
    .exactOptional(),
  retry_notify_recipients: z
    .boolean()
    .meta({ description: 'Notify report recipients on each retry attempt' })
    .exactOptional(),
  retry_on_failure: z
    .boolean()
    .meta({ description: 'Enable automatic retries on report failure' })
    .exactOptional(),
  run_alert_query_as: z
    .int()
    .nullable()
    .meta({
      description:
        'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
    })
    .exactOptional(),
  run_alert_query_as_type: z
    .literal('fixed_user')
    .nullable()
    .meta({ description: 'Alert query executor type; null inherits run_as.' })
    .exactOptional(),
  run_as: z
    .int()
    .nullable()
    .meta({
      description:
        'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
    })
    .exactOptional(),
  run_as_type: z
    .literal('fixed_user')
    .nullable()
    .meta({ description: 'Explicit executor type; fixed_user requires run_as.' })
    .exactOptional(),
  send_failed_reports: z
    .boolean()
    .meta({ description: 'Send the failed report to all recipients after retries are exhausted' })
    .exactOptional(),
  sql: z
    .string()
    .nullable()
    .meta({
      description:
        'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
      examples: ['SELECT value FROM time_series_table'],
    })
    .exactOptional(),
  timezone: z
    .enum([
      'Africa/Abidjan',
      'Africa/Accra',
      'Africa/Addis_Ababa',
      'Africa/Algiers',
      'Africa/Asmara',
      'Africa/Asmera',
      'Africa/Bamako',
      'Africa/Bangui',
      'Africa/Banjul',
      'Africa/Bissau',
      'Africa/Blantyre',
      'Africa/Brazzaville',
      'Africa/Bujumbura',
      'Africa/Cairo',
      'Africa/Casablanca',
      'Africa/Ceuta',
      'Africa/Conakry',
      'Africa/Dakar',
      'Africa/Dar_es_Salaam',
      'Africa/Djibouti',
      'Africa/Douala',
      'Africa/El_Aaiun',
      'Africa/Freetown',
      'Africa/Gaborone',
      'Africa/Harare',
      'Africa/Johannesburg',
      'Africa/Juba',
      'Africa/Kampala',
      'Africa/Khartoum',
      'Africa/Kigali',
      'Africa/Kinshasa',
      'Africa/Lagos',
      'Africa/Libreville',
      'Africa/Lome',
      'Africa/Luanda',
      'Africa/Lubumbashi',
      'Africa/Lusaka',
      'Africa/Malabo',
      'Africa/Maputo',
      'Africa/Maseru',
      'Africa/Mbabane',
      'Africa/Mogadishu',
      'Africa/Monrovia',
      'Africa/Nairobi',
      'Africa/Ndjamena',
      'Africa/Niamey',
      'Africa/Nouakchott',
      'Africa/Ouagadougou',
      'Africa/Porto-Novo',
      'Africa/Sao_Tome',
      'Africa/Timbuktu',
      'Africa/Tripoli',
      'Africa/Tunis',
      'Africa/Windhoek',
      'America/Adak',
      'America/Anchorage',
      'America/Anguilla',
      'America/Antigua',
      'America/Araguaina',
      'America/Argentina/Buenos_Aires',
      'America/Argentina/Catamarca',
      'America/Argentina/ComodRivadavia',
      'America/Argentina/Cordoba',
      'America/Argentina/Jujuy',
      'America/Argentina/La_Rioja',
      'America/Argentina/Mendoza',
      'America/Argentina/Rio_Gallegos',
      'America/Argentina/Salta',
      'America/Argentina/San_Juan',
      'America/Argentina/San_Luis',
      'America/Argentina/Tucuman',
      'America/Argentina/Ushuaia',
      'America/Aruba',
      'America/Asuncion',
      'America/Atikokan',
      'America/Atka',
      'America/Bahia',
      'America/Bahia_Banderas',
      'America/Barbados',
      'America/Belem',
      'America/Belize',
      'America/Blanc-Sablon',
      'America/Boa_Vista',
      'America/Bogota',
      'America/Boise',
      'America/Buenos_Aires',
      'America/Cambridge_Bay',
      'America/Campo_Grande',
      'America/Cancun',
      'America/Caracas',
      'America/Catamarca',
      'America/Cayenne',
      'America/Cayman',
      'America/Chicago',
      'America/Chihuahua',
      'America/Ciudad_Juarez',
      'America/Coral_Harbour',
      'America/Cordoba',
      'America/Costa_Rica',
      'America/Coyhaique',
      'America/Creston',
      'America/Cuiaba',
      'America/Curacao',
      'America/Danmarkshavn',
      'America/Dawson',
      'America/Dawson_Creek',
      'America/Denver',
      'America/Detroit',
      'America/Dominica',
      'America/Edmonton',
      'America/Eirunepe',
      'America/El_Salvador',
      'America/Ensenada',
      'America/Fort_Nelson',
      'America/Fort_Wayne',
      'America/Fortaleza',
      'America/Glace_Bay',
      'America/Godthab',
      'America/Goose_Bay',
      'America/Grand_Turk',
      'America/Grenada',
      'America/Guadeloupe',
      'America/Guatemala',
      'America/Guayaquil',
      'America/Guyana',
      'America/Halifax',
      'America/Havana',
      'America/Hermosillo',
      'America/Indiana/Indianapolis',
      'America/Indiana/Knox',
      'America/Indiana/Marengo',
      'America/Indiana/Petersburg',
      'America/Indiana/Tell_City',
      'America/Indiana/Vevay',
      'America/Indiana/Vincennes',
      'America/Indiana/Winamac',
      'America/Indianapolis',
      'America/Inuvik',
      'America/Iqaluit',
      'America/Jamaica',
      'America/Jujuy',
      'America/Juneau',
      'America/Kentucky/Louisville',
      'America/Kentucky/Monticello',
      'America/Knox_IN',
      'America/Kralendijk',
      'America/La_Paz',
      'America/Lima',
      'America/Los_Angeles',
      'America/Louisville',
      'America/Lower_Princes',
      'America/Maceio',
      'America/Managua',
      'America/Manaus',
      'America/Marigot',
      'America/Martinique',
      'America/Matamoros',
      'America/Mazatlan',
      'America/Mendoza',
      'America/Menominee',
      'America/Merida',
      'America/Metlakatla',
      'America/Mexico_City',
      'America/Miquelon',
      'America/Moncton',
      'America/Monterrey',
      'America/Montevideo',
      'America/Montreal',
      'America/Montserrat',
      'America/Nassau',
      'America/New_York',
      'America/Nipigon',
      'America/Nome',
      'America/Noronha',
      'America/North_Dakota/Beulah',
      'America/North_Dakota/Center',
      'America/North_Dakota/New_Salem',
      'America/Nuuk',
      'America/Ojinaga',
      'America/Panama',
      'America/Pangnirtung',
      'America/Paramaribo',
      'America/Phoenix',
      'America/Port-au-Prince',
      'America/Port_of_Spain',
      'America/Porto_Acre',
      'America/Porto_Velho',
      'America/Puerto_Rico',
      'America/Punta_Arenas',
      'America/Rainy_River',
      'America/Rankin_Inlet',
      'America/Recife',
      'America/Regina',
      'America/Resolute',
      'America/Rio_Branco',
      'America/Rosario',
      'America/Santa_Isabel',
      'America/Santarem',
      'America/Santiago',
      'America/Santo_Domingo',
      'America/Sao_Paulo',
      'America/Scoresbysund',
      'America/Shiprock',
      'America/Sitka',
      'America/St_Barthelemy',
      'America/St_Johns',
      'America/St_Kitts',
      'America/St_Lucia',
      'America/St_Thomas',
      'America/St_Vincent',
      'America/Swift_Current',
      'America/Tegucigalpa',
      'America/Thule',
      'America/Thunder_Bay',
      'America/Tijuana',
      'America/Toronto',
      'America/Tortola',
      'America/Vancouver',
      'America/Virgin',
      'America/Whitehorse',
      'America/Winnipeg',
      'America/Yakutat',
      'America/Yellowknife',
      'Antarctica/Casey',
      'Antarctica/Davis',
      'Antarctica/DumontDUrville',
      'Antarctica/Macquarie',
      'Antarctica/Mawson',
      'Antarctica/McMurdo',
      'Antarctica/Palmer',
      'Antarctica/Rothera',
      'Antarctica/South_Pole',
      'Antarctica/Syowa',
      'Antarctica/Troll',
      'Antarctica/Vostok',
      'Arctic/Longyearbyen',
      'Asia/Aden',
      'Asia/Almaty',
      'Asia/Amman',
      'Asia/Anadyr',
      'Asia/Aqtau',
      'Asia/Aqtobe',
      'Asia/Ashgabat',
      'Asia/Ashkhabad',
      'Asia/Atyrau',
      'Asia/Baghdad',
      'Asia/Bahrain',
      'Asia/Baku',
      'Asia/Bangkok',
      'Asia/Barnaul',
      'Asia/Beirut',
      'Asia/Bishkek',
      'Asia/Brunei',
      'Asia/Calcutta',
      'Asia/Chita',
      'Asia/Choibalsan',
      'Asia/Chongqing',
      'Asia/Chungking',
      'Asia/Colombo',
      'Asia/Dacca',
      'Asia/Damascus',
      'Asia/Dhaka',
      'Asia/Dili',
      'Asia/Dubai',
      'Asia/Dushanbe',
      'Asia/Famagusta',
      'Asia/Gaza',
      'Asia/Harbin',
      'Asia/Hebron',
      'Asia/Ho_Chi_Minh',
      'Asia/Hong_Kong',
      'Asia/Hovd',
      'Asia/Irkutsk',
      'Asia/Istanbul',
      'Asia/Jakarta',
      'Asia/Jayapura',
      'Asia/Jerusalem',
      'Asia/Kabul',
      'Asia/Kamchatka',
      'Asia/Karachi',
      'Asia/Kashgar',
      'Asia/Kathmandu',
      'Asia/Katmandu',
      'Asia/Khandyga',
      'Asia/Kolkata',
      'Asia/Krasnoyarsk',
      'Asia/Kuala_Lumpur',
      'Asia/Kuching',
      'Asia/Kuwait',
      'Asia/Macao',
      'Asia/Macau',
      'Asia/Magadan',
      'Asia/Makassar',
      'Asia/Manila',
      'Asia/Muscat',
      'Asia/Nicosia',
      'Asia/Novokuznetsk',
      'Asia/Novosibirsk',
      'Asia/Omsk',
      'Asia/Oral',
      'Asia/Phnom_Penh',
      'Asia/Pontianak',
      'Asia/Pyongyang',
      'Asia/Qatar',
      'Asia/Qostanay',
      'Asia/Qyzylorda',
      'Asia/Rangoon',
      'Asia/Riyadh',
      'Asia/Saigon',
      'Asia/Sakhalin',
      'Asia/Samarkand',
      'Asia/Seoul',
      'Asia/Shanghai',
      'Asia/Singapore',
      'Asia/Srednekolymsk',
      'Asia/Taipei',
      'Asia/Tashkent',
      'Asia/Tbilisi',
      'Asia/Tehran',
      'Asia/Tel_Aviv',
      'Asia/Thimbu',
      'Asia/Thimphu',
      'Asia/Tokyo',
      'Asia/Tomsk',
      'Asia/Ujung_Pandang',
      'Asia/Ulaanbaatar',
      'Asia/Ulan_Bator',
      'Asia/Urumqi',
      'Asia/Ust-Nera',
      'Asia/Vientiane',
      'Asia/Vladivostok',
      'Asia/Yakutsk',
      'Asia/Yangon',
      'Asia/Yekaterinburg',
      'Asia/Yerevan',
      'Atlantic/Azores',
      'Atlantic/Bermuda',
      'Atlantic/Canary',
      'Atlantic/Cape_Verde',
      'Atlantic/Faeroe',
      'Atlantic/Faroe',
      'Atlantic/Jan_Mayen',
      'Atlantic/Madeira',
      'Atlantic/Reykjavik',
      'Atlantic/South_Georgia',
      'Atlantic/St_Helena',
      'Atlantic/Stanley',
      'Australia/ACT',
      'Australia/Adelaide',
      'Australia/Brisbane',
      'Australia/Broken_Hill',
      'Australia/Canberra',
      'Australia/Currie',
      'Australia/Darwin',
      'Australia/Eucla',
      'Australia/Hobart',
      'Australia/LHI',
      'Australia/Lindeman',
      'Australia/Lord_Howe',
      'Australia/Melbourne',
      'Australia/NSW',
      'Australia/North',
      'Australia/Perth',
      'Australia/Queensland',
      'Australia/South',
      'Australia/Sydney',
      'Australia/Tasmania',
      'Australia/Victoria',
      'Australia/West',
      'Australia/Yancowinna',
      'Brazil/Acre',
      'Brazil/DeNoronha',
      'Brazil/East',
      'Brazil/West',
      'CET',
      'CST6CDT',
      'Canada/Atlantic',
      'Canada/Central',
      'Canada/Eastern',
      'Canada/Mountain',
      'Canada/Newfoundland',
      'Canada/Pacific',
      'Canada/Saskatchewan',
      'Canada/Yukon',
      'Chile/Continental',
      'Chile/EasterIsland',
      'Cuba',
      'EET',
      'EST',
      'EST5EDT',
      'Egypt',
      'Eire',
      'Etc/GMT',
      'Etc/GMT+0',
      'Etc/GMT+1',
      'Etc/GMT+10',
      'Etc/GMT+11',
      'Etc/GMT+12',
      'Etc/GMT+2',
      'Etc/GMT+3',
      'Etc/GMT+4',
      'Etc/GMT+5',
      'Etc/GMT+6',
      'Etc/GMT+7',
      'Etc/GMT+8',
      'Etc/GMT+9',
      'Etc/GMT-0',
      'Etc/GMT-1',
      'Etc/GMT-10',
      'Etc/GMT-11',
      'Etc/GMT-12',
      'Etc/GMT-13',
      'Etc/GMT-14',
      'Etc/GMT-2',
      'Etc/GMT-3',
      'Etc/GMT-4',
      'Etc/GMT-5',
      'Etc/GMT-6',
      'Etc/GMT-7',
      'Etc/GMT-8',
      'Etc/GMT-9',
      'Etc/GMT0',
      'Etc/Greenwich',
      'Etc/UCT',
      'Etc/UTC',
      'Etc/Universal',
      'Etc/Zulu',
      'Europe/Amsterdam',
      'Europe/Andorra',
      'Europe/Astrakhan',
      'Europe/Athens',
      'Europe/Belfast',
      'Europe/Belgrade',
      'Europe/Berlin',
      'Europe/Bratislava',
      'Europe/Brussels',
      'Europe/Bucharest',
      'Europe/Budapest',
      'Europe/Busingen',
      'Europe/Chisinau',
      'Europe/Copenhagen',
      'Europe/Dublin',
      'Europe/Gibraltar',
      'Europe/Guernsey',
      'Europe/Helsinki',
      'Europe/Isle_of_Man',
      'Europe/Istanbul',
      'Europe/Jersey',
      'Europe/Kaliningrad',
      'Europe/Kiev',
      'Europe/Kirov',
      'Europe/Kyiv',
      'Europe/Lisbon',
      'Europe/Ljubljana',
      'Europe/London',
      'Europe/Luxembourg',
      'Europe/Madrid',
      'Europe/Malta',
      'Europe/Mariehamn',
      'Europe/Minsk',
      'Europe/Monaco',
      'Europe/Moscow',
      'Europe/Nicosia',
      'Europe/Oslo',
      'Europe/Paris',
      'Europe/Podgorica',
      'Europe/Prague',
      'Europe/Riga',
      'Europe/Rome',
      'Europe/Samara',
      'Europe/San_Marino',
      'Europe/Sarajevo',
      'Europe/Saratov',
      'Europe/Simferopol',
      'Europe/Skopje',
      'Europe/Sofia',
      'Europe/Stockholm',
      'Europe/Tallinn',
      'Europe/Tirane',
      'Europe/Tiraspol',
      'Europe/Ulyanovsk',
      'Europe/Uzhgorod',
      'Europe/Vaduz',
      'Europe/Vatican',
      'Europe/Vienna',
      'Europe/Vilnius',
      'Europe/Volgograd',
      'Europe/Warsaw',
      'Europe/Zagreb',
      'Europe/Zaporozhye',
      'Europe/Zurich',
      'GB',
      'GB-Eire',
      'GMT',
      'GMT+0',
      'GMT-0',
      'GMT0',
      'Greenwich',
      'HST',
      'Hongkong',
      'Iceland',
      'Indian/Antananarivo',
      'Indian/Chagos',
      'Indian/Christmas',
      'Indian/Cocos',
      'Indian/Comoro',
      'Indian/Kerguelen',
      'Indian/Mahe',
      'Indian/Maldives',
      'Indian/Mauritius',
      'Indian/Mayotte',
      'Indian/Reunion',
      'Iran',
      'Israel',
      'Jamaica',
      'Japan',
      'Kwajalein',
      'Libya',
      'MET',
      'MST',
      'MST7MDT',
      'Mexico/BajaNorte',
      'Mexico/BajaSur',
      'Mexico/General',
      'NZ',
      'NZ-CHAT',
      'Navajo',
      'PRC',
      'PST8PDT',
      'Pacific/Apia',
      'Pacific/Auckland',
      'Pacific/Bougainville',
      'Pacific/Chatham',
      'Pacific/Chuuk',
      'Pacific/Easter',
      'Pacific/Efate',
      'Pacific/Enderbury',
      'Pacific/Fakaofo',
      'Pacific/Fiji',
      'Pacific/Funafuti',
      'Pacific/Galapagos',
      'Pacific/Gambier',
      'Pacific/Guadalcanal',
      'Pacific/Guam',
      'Pacific/Honolulu',
      'Pacific/Johnston',
      'Pacific/Kanton',
      'Pacific/Kiritimati',
      'Pacific/Kosrae',
      'Pacific/Kwajalein',
      'Pacific/Majuro',
      'Pacific/Marquesas',
      'Pacific/Midway',
      'Pacific/Nauru',
      'Pacific/Niue',
      'Pacific/Norfolk',
      'Pacific/Noumea',
      'Pacific/Pago_Pago',
      'Pacific/Palau',
      'Pacific/Pitcairn',
      'Pacific/Pohnpei',
      'Pacific/Ponape',
      'Pacific/Port_Moresby',
      'Pacific/Rarotonga',
      'Pacific/Saipan',
      'Pacific/Samoa',
      'Pacific/Tahiti',
      'Pacific/Tarawa',
      'Pacific/Tongatapu',
      'Pacific/Truk',
      'Pacific/Wake',
      'Pacific/Wallis',
      'Pacific/Yap',
      'Poland',
      'Portugal',
      'ROC',
      'ROK',
      'Singapore',
      'Turkey',
      'UCT',
      'US/Alaska',
      'US/Aleutian',
      'US/Arizona',
      'US/Central',
      'US/East-Indiana',
      'US/Eastern',
      'US/Hawaii',
      'US/Indiana-Starke',
      'US/Michigan',
      'US/Mountain',
      'US/Pacific',
      'US/Samoa',
      'UTC',
      'Universal',
      'W-SU',
      'WET',
      'Zulu',
    ])
    .meta({ description: 'A timezone string that represents the location of the timezone.' })
    .exactOptional(),
  type: z
    .enum(['Alert', 'Report'])
    .meta({ description: 'The report schedule type' })
    .exactOptional(),
  validator_config_json: ValidatorConfigJSONSchema.exactOptional(),
  validator_type: z
    .enum(['not null', 'operator'])
    .nullable()
    .meta({
      description:
        'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
    })
    .exactOptional(),
  working_timeout: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description:
        "If an alert is staled at a working state, how long until it's state is reset to error",
      examples: [3600],
    })
    .exactOptional(),
})

export type ReportScheduleRestApiPut = z.infer<typeof ReportScheduleRestApiPutSchema>

export const RoleGroupPutSchemaSchema = z.object({
  group_ids: z.array(z.int()).meta({ description: 'List of group ids' }),
})

export type RoleGroupPutSchema = z.infer<typeof RoleGroupPutSchemaSchema>

export const RolePermissionListSchemaSchema = z.object({
  id: z.int().exactOptional(),
  permission_name: z.string().exactOptional(),
  view_menu_name: z.string().exactOptional(),
})

export type RolePermissionListSchema = z.infer<typeof RolePermissionListSchemaSchema>

export const RolePermissionPostSchemaSchema = z.object({
  permission_view_menu_ids: z
    .array(z.int())
    .meta({ description: 'List of permission view menu id' }),
})

export type RolePermissionPostSchema = z.infer<typeof RolePermissionPostSchemaSchema>

export const RoleResponseSchemaSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  permission_ids: z.array(z.int()).exactOptional(),
  user_ids: z.array(z.int()).exactOptional(),
})

export type RoleResponseSchema = z.infer<typeof RoleResponseSchemaSchema>

export const RoleUserPutSchemaSchema = z.object({
  user_ids: z.array(z.int()).meta({ description: 'List of user ids' }),
})

export type RoleUserPutSchema = z.infer<typeof RoleUserPutSchemaSchema>

export const RolesResponseSchemaSchema = z.object({
  count: z.int().exactOptional(),
  ids: z.array(z.int()).exactOptional(),
  result: z.array(RoleResponseSchemaSchema).exactOptional(),
})

export type RolesResponseSchema = z.infer<typeof RolesResponseSchemaSchema>

export const SQLLabBootstrapDatabaseSchema = z.object({
  allow_ctas: z.boolean().exactOptional(),
  allow_cvas: z.boolean().exactOptional(),
  allow_dml: z.boolean().exactOptional(),
  allow_file_upload: z.boolean().exactOptional(),
  allow_multi_catalog: z.boolean().exactOptional(),
  allow_run_async: z.boolean().exactOptional(),
  allows_cost_estimate: z.boolean().nullable().exactOptional(),
  allows_subquery: z.boolean().exactOptional(),
  allows_virtual_table_explore: z.boolean().exactOptional(),
  backend: z.string().meta({ description: 'The database backend' }).exactOptional(),
  database_name: z.string().meta({ description: 'The database name' }).exactOptional(),
  disable_data_preview: z.boolean().exactOptional(),
  disable_drill_to_detail: z.boolean().exactOptional(),
  engine_information: EngineInformationSchema.meta({
    description: 'Dialect capabilities, including identifier_quote',
  }).exactOptional(),
  expose_in_sqllab: z.boolean().exactOptional(),
  force_ctas_schema: z.string().nullable().exactOptional(),
  id: z.int().meta({ description: 'The database id' }).exactOptional(),
})

export type SQLLabBootstrapDatabase = z.infer<typeof SQLLabBootstrapDatabaseSchema>

export const TableSchema = z.object({
  database_id: z.int().exactOptional(),
  description: z.string().exactOptional(),
  expanded: z.boolean().exactOptional(),
  id: z.int().exactOptional(),
  schema: z.string().exactOptional(),
  tab_state_id: z.int().exactOptional(),
  table: z.string().exactOptional(),
})

export type Table = z.infer<typeof TableSchema>

export const TabStateSchema = z.object({
  active: z.boolean().exactOptional(),
  autorun: z.boolean().exactOptional(),
  database_id: z.int().exactOptional(),
  extra_json: z.object({}).exactOptional(),
  hide_left_bar: z.boolean().exactOptional(),
  id: z.string().exactOptional(),
  label: z.string().exactOptional(),
  latest_query: QueryResultSchema.exactOptional(),
  query_limit: z.int().exactOptional(),
  saved_query: z.object({}).nullable().exactOptional(),
  schema: z.string().exactOptional(),
  sql: z.string().exactOptional(),
  table_schemas: z.array(TableSchema).exactOptional(),
  user_id: z.int().exactOptional(),
})

export type TabState = z.infer<typeof TabStateSchema>

export const SQLLabBootstrapSchemaSchema = z.object({
  active_tab: TabStateSchema.exactOptional(),
  databases: z.record(z.string(), SQLLabBootstrapDatabaseSchema).exactOptional(),
  queries: z.record(z.string(), QueryResultSchema).exactOptional(),
  tab_state_ids: z.array(z.string()).exactOptional(),
})

export type SQLLabBootstrapSchema = z.infer<typeof SQLLabBootstrapSchemaSchema>

export const SavedQueryRestApiGetUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type SavedQueryRestApiGetUser = z.infer<typeof SavedQueryRestApiGetUserSchema>

export const SavedQueryRestApiGetUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type SavedQueryRestApiGetUser1 = z.infer<typeof SavedQueryRestApiGetUser1Schema>

export const SavedQueryRestApiGetDatabaseSchema = z.object({
  database_name: z.string().max(250),
  id: z.int().exactOptional(),
})

export type SavedQueryRestApiGetDatabase = z.infer<typeof SavedQueryRestApiGetDatabaseSchema>

export const SavedQueryRestApiGetSchema = z.object({
  catalog: z.string().max(256).nullable().exactOptional(),
  changed_by: SavedQueryRestApiGetUserSchema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: SavedQueryRestApiGetUser1Schema.exactOptional(),
  database: SavedQueryRestApiGetDatabaseSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  label: z.string().max(256).nullable().exactOptional(),
  schema: z.string().max(128).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  sql_tables: z.any().meta({ readOnly: true }).exactOptional(),
  template_parameters: z.string().nullable().exactOptional(),
})

export type SavedQueryRestApiGet = z.infer<typeof SavedQueryRestApiGetSchema>

export const SavedQueryRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type SavedQueryRestApiGetListUser = z.infer<typeof SavedQueryRestApiGetListUserSchema>

export const SavedQueryRestApiGetListUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type SavedQueryRestApiGetListUser1 = z.infer<typeof SavedQueryRestApiGetListUser1Schema>

export const SavedQueryRestApiGetListDatabaseSchema = z.object({
  database_name: z.string().max(250),
  id: z.int().exactOptional(),
})

export type SavedQueryRestApiGetListDatabase = z.infer<
  typeof SavedQueryRestApiGetListDatabaseSchema
>

export const SavedQueryRestApiGetListTagSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(250).nullable().exactOptional(),
  type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
})

export type SavedQueryRestApiGetListTag = z.infer<typeof SavedQueryRestApiGetListTagSchema>

export const SavedQueryRestApiGetListSchema = z.object({
  catalog: z.string().max(256).nullable().exactOptional(),
  changed_by: SavedQueryRestApiGetListUserSchema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: SavedQueryRestApiGetListUser1Schema.exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  database: SavedQueryRestApiGetListDatabaseSchema.exactOptional(),
  db_id: z.any().nullable().default(null).exactOptional(),
  description: z.string().nullable().exactOptional(),
  extra: z.any().meta({ readOnly: true }).exactOptional(),
  id: z.int().exactOptional(),
  label: z.string().max(256).nullable().exactOptional(),
  last_run_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  rows: z.int().nullable().exactOptional(),
  schema: z.string().max(128).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  sql_tables: z.any().meta({ readOnly: true }).exactOptional(),
  tags: z.array(SavedQueryRestApiGetListTagSchema).exactOptional(),
})

export type SavedQueryRestApiGetList = z.infer<typeof SavedQueryRestApiGetListSchema>

export const SavedQueryRestApiPostSchema = z.object({
  catalog: z.string().max(256).nullable().exactOptional(),
  db_id: z.any().nullable().default(null).exactOptional(),
  description: z.string().nullable().exactOptional(),
  extra_json: z.string().nullable().exactOptional(),
  label: z.string().max(256).nullable().exactOptional(),
  schema: z.string().max(128).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  template_parameters: z.string().nullable().exactOptional(),
})

export type SavedQueryRestApiPost = z.infer<typeof SavedQueryRestApiPostSchema>

export const SavedQueryRestApiPutSchema = z.object({
  catalog: z.string().max(256).nullable().exactOptional(),
  db_id: z.any().nullable().default(null).exactOptional(),
  description: z.string().nullable().exactOptional(),
  extra_json: z.string().nullable().exactOptional(),
  label: z.string().max(256).nullable().exactOptional(),
  schema: z.string().max(128).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  template_parameters: z.string().nullable().exactOptional(),
})

export type SavedQueryRestApiPut = z.infer<typeof SavedQueryRestApiPutSchema>

export const SchemasResponseSchemaSchema = z.object({
  result: z.array(z.string().meta({ description: 'A database schema name' })).exactOptional(),
})

export type SchemasResponseSchema = z.infer<typeof SchemasResponseSchemaSchema>

export const SelectStarResponseSchemaSchema = z.object({
  result: z.string().meta({ description: 'SQL select star' }).exactOptional(),
})

export type SelectStarResponseSchema = z.infer<typeof SelectStarResponseSchemaSchema>

export const SemanticViewRestApiGetSchema = z.object({ id: z.int().exactOptional() })

export type SemanticViewRestApiGet = z.infer<typeof SemanticViewRestApiGetSchema>

export const SemanticViewRestApiGetListSchema = z.object({ id: z.int().exactOptional() })

export type SemanticViewRestApiGetList = z.infer<typeof SemanticViewRestApiGetListSchema>

export const SemanticViewRestApiPostSchema = z.object({ id: z.int().exactOptional() })

export type SemanticViewRestApiPost = z.infer<typeof SemanticViewRestApiPostSchema>

export const SemanticViewRestApiPutSchema = z.object({
  cache_timeout: z.int().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
})

export type SemanticViewRestApiPut = z.infer<typeof SemanticViewRestApiPutSchema>

export const SqlLabPermalinkSchemaSchema = z.object({
  autorun: z.boolean().exactOptional(),
  catalog: z
    .string()
    .nullable()
    .meta({ description: 'The catalog name of the query' })
    .exactOptional(),
  dbId: z.int().meta({ description: 'The id of the database' }),
  name: z.string().meta({ description: 'The label of the editor tab' }),
  schema: z
    .string()
    .nullable()
    .meta({ description: 'The schema name of the query' })
    .exactOptional(),
  sql: z.string().meta({ description: 'SQL query text' }),
  templateParams: z
    .string()
    .nullable()
    .meta({ description: 'stringfied JSON string for template parameters' })
    .exactOptional(),
})

export type SqlLabPermalinkSchema = z.infer<typeof SqlLabPermalinkSchemaSchema>

export const StopQuerySchemaSchema = z.object({ client_id: z.string() })

export type StopQuerySchema = z.infer<typeof StopQuerySchemaSchema>

export const SubjectRestApiGetUser1Schema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type SubjectRestApiGetUser1 = z.infer<typeof SubjectRestApiGetUser1Schema>

export const SubjectRestApiGetGroupSchema = z.object({
  description: z.string().max(512).nullable().exactOptional(),
  id: z.int().exactOptional(),
  label: z.string().max(150).nullable().exactOptional(),
  name: z.string().max(100),
})

export type SubjectRestApiGetGroup = z.infer<typeof SubjectRestApiGetGroupSchema>

export const SubjectRestApiGetRoleSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(64),
})

export type SubjectRestApiGetRole = z.infer<typeof SubjectRestApiGetRoleSchema>

export const SubjectRestApiGetUserSchema = z.object({
  active: z.boolean().nullable().exactOptional(),
  email: z.string().max(320),
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
  username: z.string().max(128),
})

export type SubjectRestApiGetUser = z.infer<typeof SubjectRestApiGetUserSchema>

export const SubjectRestApiGetSchema = z.object({
  active: z.boolean().nullable().exactOptional(),
  changed_by: SubjectRestApiGetUser1Schema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  extra_search: z.string().max(255).nullable().exactOptional(),
  group: SubjectRestApiGetGroupSchema.exactOptional(),
  group_id: z.any().nullable().default(null).exactOptional(),
  id: z.int().exactOptional(),
  img: z.any().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(255),
  role: SubjectRestApiGetRoleSchema.exactOptional(),
  role_id: z.any().nullable().default(null).exactOptional(),
  secondary_label: z.string().max(255).nullable().exactOptional(),
  type: z.int(),
  user: SubjectRestApiGetUserSchema.exactOptional(),
  user_id: z.any().nullable().default(null).exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
})

export type SubjectRestApiGet = z.infer<typeof SubjectRestApiGetSchema>

export const SubjectRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type SubjectRestApiGetListUser = z.infer<typeof SubjectRestApiGetListUserSchema>

export const SubjectRestApiGetListSchema = z.object({
  active: z.boolean().nullable().exactOptional(),
  changed_by: SubjectRestApiGetListUserSchema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  extra_search: z.string().max(255).nullable().exactOptional(),
  group_id: z.any().nullable().default(null).exactOptional(),
  id: z.int().exactOptional(),
  img: z.any().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(255),
  role_id: z.any().nullable().default(null).exactOptional(),
  secondary_label: z.string().max(255).nullable().exactOptional(),
  type: z.int(),
  user_id: z.any().nullable().default(null).exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
})

export type SubjectRestApiGetList = z.infer<typeof SubjectRestApiGetListSchema>

export const SubjectRestApiPostSchema = z.object({ id: z.int().exactOptional() })

export type SubjectRestApiPost = z.infer<typeof SubjectRestApiPostSchema>

export const SubjectRestApiPutSchema = z.object({ id: z.int().exactOptional() })

export type SubjectRestApiPut = z.infer<typeof SubjectRestApiPutSchema>

export const SupersetGroupApiGetRoleSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(64),
})

export type SupersetGroupApiGetRole = z.infer<typeof SupersetGroupApiGetRoleSchema>

export const SupersetGroupApiGetUserSchema = z.object({
  id: z.int().exactOptional(),
  username: z.string().max(128),
})

export type SupersetGroupApiGetUser = z.infer<typeof SupersetGroupApiGetUserSchema>

export const SupersetGroupApiGetSchema = z.object({
  description: z.string().max(512).nullable().exactOptional(),
  id: z.int().exactOptional(),
  label: z.string().max(150).nullable().exactOptional(),
  name: z.string().max(100),
  roles: z.array(SupersetGroupApiGetRoleSchema).exactOptional(),
  users: z.array(SupersetGroupApiGetUserSchema).exactOptional(),
})

export type SupersetGroupApiGet = z.infer<typeof SupersetGroupApiGetSchema>

export const SupersetGroupApiGetListRoleSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(64),
})

export type SupersetGroupApiGetListRole = z.infer<typeof SupersetGroupApiGetListRoleSchema>

export const SupersetGroupApiGetListUserSchema = z.object({
  id: z.int().exactOptional(),
  username: z.string().max(128),
})

export type SupersetGroupApiGetListUser = z.infer<typeof SupersetGroupApiGetListUserSchema>

export const SupersetGroupApiGetListSchema = z.object({
  description: z.string().max(512).nullable().exactOptional(),
  id: z.int().exactOptional(),
  label: z.string().max(150).nullable().exactOptional(),
  name: z.string().max(100),
  roles: z.array(SupersetGroupApiGetListRoleSchema).exactOptional(),
  users: z.array(SupersetGroupApiGetListUserSchema).exactOptional(),
})

export type SupersetGroupApiGetList = z.infer<typeof SupersetGroupApiGetListSchema>

export const SupersetGroupApiPostSchema = z.object({
  description: z
    .string()
    .min(0)
    .max(512)
    .nullable()
    .meta({ description: 'Group description' })
    .exactOptional(),
  label: z.string().min(0).max(150).nullable().meta({ description: 'Group label' }).exactOptional(),
  name: z.string().min(1).max(100).meta({ description: 'Group name' }),
  roles: z.array(z.int()).meta({ description: 'Group roles' }).exactOptional(),
  users: z.array(z.int()).meta({ description: 'Group users' }).exactOptional(),
})

export type SupersetGroupApiPost = z.infer<typeof SupersetGroupApiPostSchema>

export const SupersetGroupApiPutSchema = z.object({
  description: z
    .string()
    .min(0)
    .max(512)
    .nullable()
    .meta({ description: 'Group description' })
    .exactOptional(),
  label: z.string().min(0).max(150).nullable().meta({ description: 'Group label' }).exactOptional(),
  name: z.string().min(1).max(100).meta({ description: 'Group name' }).exactOptional(),
  roles: z.array(z.int()).meta({ description: 'Group roles' }).exactOptional(),
  users: z.array(z.int()).meta({ description: 'Group users' }).exactOptional(),
})

export type SupersetGroupApiPut = z.infer<typeof SupersetGroupApiPutSchema>

export const SupersetPermissionViewMenuApiGetPermissionSchema = z.object({
  name: z.string().max(100),
})

export type SupersetPermissionViewMenuApiGetPermission = z.infer<
  typeof SupersetPermissionViewMenuApiGetPermissionSchema
>

export const SupersetPermissionViewMenuApiGetViewMenuSchema = z.object({
  name: z.string().max(250),
})

export type SupersetPermissionViewMenuApiGetViewMenu = z.infer<
  typeof SupersetPermissionViewMenuApiGetViewMenuSchema
>

export const SupersetPermissionViewMenuApiGetSchema = z.object({
  id: z.int().exactOptional(),
  permission: SupersetPermissionViewMenuApiGetPermissionSchema,
  view_menu: SupersetPermissionViewMenuApiGetViewMenuSchema,
})

export type SupersetPermissionViewMenuApiGet = z.infer<
  typeof SupersetPermissionViewMenuApiGetSchema
>

export const SupersetPermissionViewMenuApiGetListPermissionSchema = z.object({
  name: z.string().max(100),
})

export type SupersetPermissionViewMenuApiGetListPermission = z.infer<
  typeof SupersetPermissionViewMenuApiGetListPermissionSchema
>

export const SupersetPermissionViewMenuApiGetListViewMenuSchema = z.object({
  name: z.string().max(250),
})

export type SupersetPermissionViewMenuApiGetListViewMenu = z.infer<
  typeof SupersetPermissionViewMenuApiGetListViewMenuSchema
>

export const SupersetPermissionViewMenuApiGetListSchema = z.object({
  id: z.int().exactOptional(),
  permission: SupersetPermissionViewMenuApiGetListPermissionSchema,
  view_menu: SupersetPermissionViewMenuApiGetListViewMenuSchema,
})

export type SupersetPermissionViewMenuApiGetList = z.infer<
  typeof SupersetPermissionViewMenuApiGetListSchema
>

export const SupersetPermissionViewMenuApiPostSchema = z.object({
  permission_id: z.any().nullable().default(null).exactOptional(),
  view_menu_id: z.any().nullable().default(null).exactOptional(),
})

export type SupersetPermissionViewMenuApiPost = z.infer<
  typeof SupersetPermissionViewMenuApiPostSchema
>

export const SupersetPermissionViewMenuApiPutSchema = z.object({
  permission_id: z.any().nullable().default(null).exactOptional(),
  view_menu_id: z.any().nullable().default(null).exactOptional(),
})

export type SupersetPermissionViewMenuApiPut = z.infer<
  typeof SupersetPermissionViewMenuApiPutSchema
>

export const SupersetRoleApiGetSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(64),
})

export type SupersetRoleApiGet = z.infer<typeof SupersetRoleApiGetSchema>

export const SupersetRoleApiGetListSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(64),
})

export type SupersetRoleApiGetList = z.infer<typeof SupersetRoleApiGetListSchema>

export const SupersetRoleApiPostSchema = z.object({ name: z.string().max(64) })

export type SupersetRoleApiPost = z.infer<typeof SupersetRoleApiPostSchema>

export const SupersetRoleApiPutSchema = z.object({ name: z.string().max(64) })

export type SupersetRoleApiPut = z.infer<typeof SupersetRoleApiPutSchema>

export const SupersetUserApiGetUser1Schema = z.object({ id: z.int().exactOptional() })

export type SupersetUserApiGetUser1 = z.infer<typeof SupersetUserApiGetUser1Schema>

export const SupersetUserApiGetUserSchema = z.object({ id: z.int().exactOptional() })

export type SupersetUserApiGetUser = z.infer<typeof SupersetUserApiGetUserSchema>

export const SupersetUserApiGetGroupSchema = z.object({
  description: z.string().max(512).nullable().exactOptional(),
  id: z.int().exactOptional(),
  label: z.string().max(150).nullable().exactOptional(),
  name: z.string().max(100),
})

export type SupersetUserApiGetGroup = z.infer<typeof SupersetUserApiGetGroupSchema>

export const SupersetUserApiGetRoleSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(64),
})

export type SupersetUserApiGetRole = z.infer<typeof SupersetUserApiGetRoleSchema>

export const SupersetUserApiGetSchema = z.object({
  active: z.boolean().nullable().exactOptional(),
  changed_by: SupersetUserApiGetUser1Schema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  created_by: SupersetUserApiGetUserSchema.exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  email: z.string().max(320),
  fail_login_count: z.int().nullable().exactOptional(),
  first_name: z.string().max(64),
  groups: z.array(SupersetUserApiGetGroupSchema).exactOptional(),
  id: z.int().exactOptional(),
  last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_name: z.string().max(64),
  login_count: z.int().nullable().exactOptional(),
  roles: z.array(SupersetUserApiGetRoleSchema).exactOptional(),
  username: z.string().max(128),
})

export type SupersetUserApiGet = z.infer<typeof SupersetUserApiGetSchema>

export const SupersetUserApiGetListUser1Schema = z.object({ id: z.int().exactOptional() })

export type SupersetUserApiGetListUser1 = z.infer<typeof SupersetUserApiGetListUser1Schema>

export const SupersetUserApiGetListUserSchema = z.object({ id: z.int().exactOptional() })

export type SupersetUserApiGetListUser = z.infer<typeof SupersetUserApiGetListUserSchema>

export const SupersetUserApiGetListGroupSchema = z.object({
  description: z.string().max(512).nullable().exactOptional(),
  id: z.int().exactOptional(),
  label: z.string().max(150).nullable().exactOptional(),
  name: z.string().max(100),
})

export type SupersetUserApiGetListGroup = z.infer<typeof SupersetUserApiGetListGroupSchema>

export const SupersetUserApiGetListRoleSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(64),
})

export type SupersetUserApiGetListRole = z.infer<typeof SupersetUserApiGetListRoleSchema>

export const SupersetUserApiGetListSchema = z.object({
  active: z.boolean().nullable().exactOptional(),
  changed_by: SupersetUserApiGetListUser1Schema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  created_by: SupersetUserApiGetListUserSchema.exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  email: z.string().max(320),
  fail_login_count: z.int().nullable().exactOptional(),
  first_name: z.string().max(64),
  groups: z.array(SupersetUserApiGetListGroupSchema).exactOptional(),
  id: z.int().exactOptional(),
  last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_name: z.string().max(64),
  login_count: z.int().nullable().exactOptional(),
  roles: z.array(SupersetUserApiGetListRoleSchema).exactOptional(),
  username: z.string().max(128),
})

export type SupersetUserApiGetList = z.infer<typeof SupersetUserApiGetListSchema>

export const SupersetUserApiPostSchema = z.object({
  active: z
    .boolean()
    .meta({
      description: "Is user active?It's not a good policy to remove a user, just make it inactive",
    })
    .exactOptional(),
  email: z.string().meta({ description: "The user's email" }),
  first_name: z.string().meta({ description: "The user's first name" }),
  groups: z.array(z.int()).meta({ description: "The user's roles" }).exactOptional(),
  last_name: z.string().meta({ description: "The user's last name" }),
  password: z.string().meta({ description: "The user's password for authentication" }),
  roles: z.array(z.int()).meta({ description: "The user's roles" }).exactOptional(),
  username: z.string().min(1).max(250).meta({ description: "The user's username" }),
})

export type SupersetUserApiPost = z.infer<typeof SupersetUserApiPostSchema>

export const SupersetUserApiPutSchema = z.object({
  active: z
    .boolean()
    .meta({
      description: "Is user active?It's not a good policy to remove a user, just make it inactive",
    })
    .exactOptional(),
  email: z.string().meta({ description: "The user's email" }).exactOptional(),
  first_name: z.string().meta({ description: "The user's first name" }).exactOptional(),
  groups: z.array(z.int()).meta({ description: "The user's roles" }).exactOptional(),
  last_name: z.string().meta({ description: "The user's last name" }).exactOptional(),
  password: z
    .string()
    .meta({ description: "The user's password for authentication" })
    .exactOptional(),
  roles: z.array(z.int()).meta({ description: "The user's roles" }).exactOptional(),
  username: z.string().min(1).max(250).meta({ description: "The user's username" }).exactOptional(),
})

export type SupersetUserApiPut = z.infer<typeof SupersetUserApiPutSchema>

type TabType = { children?: TabType[]; parents?: string[]; title?: string; value?: string }

export const TabSchema: z.ZodType<TabType> = z.object({
  children: z.array(z.lazy(() => TabSchema)).exactOptional(),
  parents: z.array(z.string()).exactOptional(),
  title: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type Tab = z.infer<typeof TabSchema>

export const TableExtraMetadataResponseSchemaSchema = z.object({
  clustering: z.object({}).exactOptional(),
  metadata: z.object({}).exactOptional(),
  partitions: z.object({}).exactOptional(),
})

export type TableExtraMetadataResponseSchema = z.infer<
  typeof TableExtraMetadataResponseSchemaSchema
>

export const TableMetadataColumnsResponseSchema = z.object({
  duplicates_constraint: z.string().exactOptional(),
  keys: z.array(z.string()).meta({ description: '' }).exactOptional(),
  longType: z
    .string()
    .meta({ description: 'The actual backend long type for the column' })
    .exactOptional(),
  name: z.string().meta({ description: 'The column name' }).exactOptional(),
  type: z.string().meta({ description: 'The column type' }).exactOptional(),
})

export type TableMetadataColumnsResponse = z.infer<typeof TableMetadataColumnsResponseSchema>

export const TableMetadataOptionsResponseSchema = z.object({
  deferrable: z.boolean().exactOptional(),
  initially: z.boolean().exactOptional(),
  match: z.boolean().exactOptional(),
  ondelete: z.boolean().exactOptional(),
  onupdate: z.boolean().exactOptional(),
})

export type TableMetadataOptionsResponse = z.infer<typeof TableMetadataOptionsResponseSchema>

export const TableMetadataForeignKeysIndexesResponseSchema = z.object({
  column_names: z
    .array(
      z
        .string()
        .meta({ description: 'A list of column names that compose the foreign key or  index' }),
    )
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the foreign key or index' }).exactOptional(),
  options: TableMetadataOptionsResponseSchema.exactOptional(),
  referred_columns: z.array(z.string()).exactOptional(),
  referred_schema: z.string().exactOptional(),
  referred_table: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type TableMetadataForeignKeysIndexesResponse = z.infer<
  typeof TableMetadataForeignKeysIndexesResponseSchema
>

export const TableMetadataPrimaryKeyResponseSchema = z.object({
  column_names: z
    .array(z.string().meta({ description: 'A list of column names that compose the primary key' }))
    .exactOptional(),
  name: z.string().meta({ description: 'The primary key index name' }).exactOptional(),
  type: z.string().exactOptional(),
})

export type TableMetadataPrimaryKeyResponse = z.infer<typeof TableMetadataPrimaryKeyResponseSchema>

export const TableMetadataResponseSchemaSchema = z.object({
  columns: z
    .array(TableMetadataColumnsResponseSchema)
    .meta({ description: 'A list of columns and their metadata' })
    .exactOptional(),
  foreignKeys: z
    .array(TableMetadataForeignKeysIndexesResponseSchema)
    .meta({ description: 'A list of foreign keys and their metadata' })
    .exactOptional(),
  indexes: z
    .array(TableMetadataForeignKeysIndexesResponseSchema)
    .meta({ description: 'A list of indexes and their metadata' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the table' }).exactOptional(),
  primaryKey: TableMetadataPrimaryKeyResponseSchema.meta({
    description: 'Primary keys metadata',
  }).exactOptional(),
  selectStar: z.string().meta({ description: 'SQL select star' }).exactOptional(),
})

export type TableMetadataResponseSchema = z.infer<typeof TableMetadataResponseSchemaSchema>

export const TabsPayloadSchemaSchema = z.object({
  all_tabs: z.record(z.string(), z.string()).exactOptional(),
  tab_tree: z.array(TabSchema).exactOptional(),
})

export type TabsPayloadSchema = z.infer<typeof TabsPayloadSchemaSchema>

export const TagGetResponseSchemaSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type TagGetResponseSchema = z.infer<typeof TagGetResponseSchemaSchema>

export const TagObjectSchema = z.object({
  description: z.string().nullable().exactOptional(),
  name: z.string().min(1).exactOptional(),
  objects_to_tag: z.array(z.any()).meta({ description: 'Objects to tag' }).exactOptional(),
})

export type TagObject = z.infer<typeof TagObjectSchema>

export const TagPostBulkResponseObjectSchema = z.object({
  objects_skipped: z.array(z.any()).meta({ description: 'Objects to tag' }).exactOptional(),
  objects_tagged: z.array(z.any()).meta({ description: 'Objects to tag' }).exactOptional(),
})

export type TagPostBulkResponseObject = z.infer<typeof TagPostBulkResponseObjectSchema>

export const TagPostBulkResponseSchemaSchema = z.object({
  result: TagPostBulkResponseObjectSchema.exactOptional(),
})

export type TagPostBulkResponseSchema = z.infer<typeof TagPostBulkResponseSchemaSchema>

export const TagPostBulkSchemaSchema = z.object({ tags: z.array(TagObjectSchema).exactOptional() })

export type TagPostBulkSchema = z.infer<typeof TagPostBulkSchemaSchema>

export const TagRestApiGetUserSchema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type TagRestApiGetUser = z.infer<typeof TagRestApiGetUserSchema>

export const TagRestApiGetUser1Schema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type TagRestApiGetUser1 = z.infer<typeof TagRestApiGetUser1Schema>

export const TagRestApiGetSchema = z.object({
  changed_by: TagRestApiGetUserSchema.exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: TagRestApiGetUser1Schema.exactOptional(),
  created_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().max(250).nullable().exactOptional(),
  type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
})

export type TagRestApiGet = z.infer<typeof TagRestApiGetSchema>

export const TagRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type TagRestApiGetListUser = z.infer<typeof TagRestApiGetListUserSchema>

export const TagRestApiGetListUser1Schema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type TagRestApiGetListUser1 = z.infer<typeof TagRestApiGetListUser1Schema>

export const TagRestApiGetListSchema = z.object({
  changed_by: TagRestApiGetListUserSchema.exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: TagRestApiGetListUser1Schema.exactOptional(),
  created_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().max(250).nullable().exactOptional(),
  type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
})

export type TagRestApiGetList = z.infer<typeof TagRestApiGetListSchema>

export const TagRestApiPostSchema = z.object({
  description: z.string().nullable().exactOptional(),
  name: z.string().min(1).exactOptional(),
  objects_to_tag: z.array(z.any()).meta({ description: 'Objects to tag' }).exactOptional(),
})

export type TagRestApiPost = z.infer<typeof TagRestApiPostSchema>

export const TagRestApiPutSchema = z.object({
  description: z.string().nullable().exactOptional(),
  name: z.string().min(1).exactOptional(),
  objects_to_tag: z.array(z.any()).meta({ description: 'Objects to tag' }).exactOptional(),
})

export type TagRestApiPut = z.infer<typeof TagRestApiPutSchema>

export const TaggedObjectEntityResponseSchemaSchema = z.object({
  changed_on: z.iso.datetime({ offset: true }).exactOptional(),
  created_by: UserSchema.exactOptional(),
  creator: z.string().exactOptional(),
  editors: z.array(SubjectResponseSchema).exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  tags: z.array(TagGetResponseSchemaSchema).exactOptional(),
  type: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type TaggedObjectEntityResponseSchema = z.infer<
  typeof TaggedObjectEntityResponseSchemaSchema
>

export const TemporaryCachePostSchemaSchema = z.object({
  value: z.string().meta({ description: 'Any type of JSON supported text.' }),
})

export type TemporaryCachePostSchema = z.infer<typeof TemporaryCachePostSchemaSchema>

export const TemporaryCachePutSchemaSchema = z.object({
  value: z.string().meta({ description: 'Any type of JSON supported text.' }),
})

export type TemporaryCachePutSchema = z.infer<typeof TemporaryCachePutSchemaSchema>

export const ThemeRestApiGetUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type ThemeRestApiGetUser = z.infer<typeof ThemeRestApiGetUserSchema>

export const ThemeRestApiGetUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type ThemeRestApiGetUser1 = z.infer<typeof ThemeRestApiGetUser1Schema>

export const ThemeRestApiGetSubjectSchema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type ThemeRestApiGetSubject = z.infer<typeof ThemeRestApiGetSubjectSchema>

export const ThemeRestApiGetSchema = z.object({
  changed_by: ThemeRestApiGetUserSchema.exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: ThemeRestApiGetUser1Schema.exactOptional(),
  editors: z.array(ThemeRestApiGetSubjectSchema).exactOptional(),
  id: z.int().exactOptional(),
  is_system: z.boolean().exactOptional(),
  is_system_dark: z.boolean().exactOptional(),
  is_system_default: z.boolean().exactOptional(),
  json_data: z.string().nullable().exactOptional(),
  theme_name: z.string().max(250).nullable().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
})

export type ThemeRestApiGet = z.infer<typeof ThemeRestApiGetSchema>

export const ThemeRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type ThemeRestApiGetListUser = z.infer<typeof ThemeRestApiGetListUserSchema>

export const ThemeRestApiGetListUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type ThemeRestApiGetListUser1 = z.infer<typeof ThemeRestApiGetListUser1Schema>

export const ThemeRestApiGetListSubjectSchema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type ThemeRestApiGetListSubject = z.infer<typeof ThemeRestApiGetListSubjectSchema>

export const ThemeRestApiGetListSchema = z.object({
  changed_by: ThemeRestApiGetListUserSchema.exactOptional(),
  changed_by_name: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: ThemeRestApiGetListUser1Schema.exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  editors: z.array(ThemeRestApiGetListSubjectSchema).exactOptional(),
  id: z.int().exactOptional(),
  is_system: z.boolean().exactOptional(),
  is_system_dark: z.boolean().exactOptional(),
  is_system_default: z.boolean().exactOptional(),
  json_data: z.string().nullable().exactOptional(),
  theme_name: z.string().max(250).nullable().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
})

export type ThemeRestApiGetList = z.infer<typeof ThemeRestApiGetListSchema>

export const ThemeRestApiPostSchema = z.object({
  editors: z
    .array(
      z
        .int()
        .meta({
          description:
            'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
        }),
    )
    .exactOptional(),
  json_data: z.string(),
  theme_name: z.string(),
})

export type ThemeRestApiPost = z.infer<typeof ThemeRestApiPostSchema>

export const ThemeRestApiPutSchema = z.object({
  editors: z
    .array(
      z
        .int()
        .meta({
          description:
            'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
        }),
    )
    .exactOptional(),
  json_data: z.string(),
  theme_name: z.string(),
})

export type ThemeRestApiPut = z.infer<typeof ThemeRestApiPutSchema>

export const UploadFileMetadataItemSchema = z.object({
  column_names: z
    .array(z.string())
    .meta({ description: 'A list of columns names in the sheet' })
    .exactOptional(),
  sheet_name: z.string().meta({ description: 'The name of the sheet' }).exactOptional(),
})

export type UploadFileMetadataItem = z.infer<typeof UploadFileMetadataItemSchema>

export const UploadFileMetadataSchema = z.object({
  items: z.array(UploadFileMetadataItemSchema).exactOptional(),
})

export type UploadFileMetadata = z.infer<typeof UploadFileMetadataSchema>

export const UploadFileMetadataPostSchemaSchema = z.object({
  delimiter: z
    .string()
    .meta({
      description:
        'The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
    })
    .exactOptional(),
  file: z.file().meta({ description: 'The file to upload' }),
  header_row: z
    .int()
    .meta({
      description:
        'Row containing the headers to use as column names(0 is first line of data). Leave empty if there is no header row.',
    })
    .exactOptional(),
  type: z.enum(['csv', 'excel', 'columnar']).meta({ description: 'File type to upload' }),
})

export type UploadFileMetadataPostSchema = z.infer<typeof UploadFileMetadataPostSchemaSchema>

export const UploadPostSchemaSchema = z.object({
  already_exists: z
    .enum(['fail', 'replace', 'append'])
    .default('fail')
    .meta({ description: 'What to do if the table already exists accepts: fail, replace, append' })
    .exactOptional(),
  column_data_types: z
    .string()
    .meta({
      description:
        "[CSV only] A dictionary with column names and their data types if you need to change the defaults. Example: {'user_id':'int'}. Check Python Pandas library for supported data types",
    })
    .exactOptional(),
  column_dates: z
    .array(z.string())
    .meta({
      description:
        '[CSV and Excel only] A list of column names that should be parsed as dates. Example: date,timestamp',
    })
    .exactOptional(),
  columns_read: z
    .array(z.string())
    .meta({ description: 'A List of the column names that should be read' })
    .exactOptional(),
  dataframe_index: z
    .boolean()
    .meta({ description: 'Write dataframe index as a column.' })
    .exactOptional(),
  day_first: z
    .boolean()
    .meta({ description: '[CSV only] DD/MM format dates, international and European format' })
    .exactOptional(),
  decimal_character: z
    .string()
    .meta({
      description: "[CSV and Excel only] Character to recognize as decimal point. Default is '.'",
    })
    .exactOptional(),
  delimiter: z
    .string()
    .meta({
      description:
        '[CSV only] The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
    })
    .exactOptional(),
  file: z.string().meta({ description: 'The file to upload' }),
  header_row: z
    .int()
    .meta({
      description:
        '[CSV and Excel only] Row containing the headers to use as column names (0 is first line of data). Leave empty if there is no header row.',
    })
    .exactOptional(),
  index_column: z
    .string()
    .meta({
      description:
        '[CSV and Excel only] Column to use as the row labels of the dataframe. Leave empty if no index column',
    })
    .exactOptional(),
  index_label: z.string().meta({ description: 'Index label for index column.' }).exactOptional(),
  null_values: z
    .array(z.string())
    .meta({
      description:
        "[CSV and Excel only] A list of strings that should be treated as null. Examples: '' for empty strings, 'None', 'N/A', Warning: Hive database supports only a single value",
    })
    .exactOptional(),
  rows_to_read: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description:
        '[CSV and Excel only] Number of rows to read from the file. If None, reads all rows.',
    })
    .exactOptional(),
  schema: z
    .string()
    .meta({ description: 'The schema to upload the data file to.' })
    .exactOptional(),
  sheet_name: z
    .string()
    .meta({
      description: '[Excel only]] Strings used for sheet names (default is the first sheet).',
    })
    .exactOptional(),
  skip_blank_lines: z
    .boolean()
    .meta({ description: '[CSV only] Skip blank lines in the CSV file.' })
    .exactOptional(),
  skip_initial_space: z
    .boolean()
    .meta({ description: '[CSV only] Skip spaces after delimiter.' })
    .exactOptional(),
  skip_rows: z
    .int()
    .meta({ description: '[CSV and Excel only] Number of rows to skip at start of file.' })
    .exactOptional(),
  table_name: z
    .string()
    .min(1)
    .max(10000)
    .meta({ description: 'The name of the table to be created/appended' }),
  type: z.enum(['csv', 'excel', 'columnar']).meta({ description: 'File type to upload' }),
})

export type UploadPostSchema = z.infer<typeof UploadPostSchemaSchema>

export const UserGroupSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
})

export type UserGroup = z.infer<typeof UserGroupSchema>

export const UserRegistrationsRestAPIGetSchema = z.object({ id: z.int().exactOptional() })

export type UserRegistrationsRestAPIGet = z.infer<typeof UserRegistrationsRestAPIGetSchema>

export const UserRegistrationsRestAPIGetListSchema = z.object({
  email: z.string().max(320),
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
  registration_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  username: z.string().max(128),
})

export type UserRegistrationsRestAPIGetList = z.infer<typeof UserRegistrationsRestAPIGetListSchema>

export const UserRegistrationsRestAPIPostSchema = z.object({ id: z.int().exactOptional() })

export type UserRegistrationsRestAPIPost = z.infer<typeof UserRegistrationsRestAPIPostSchema>

export const UserRegistrationsRestAPIPutSchema = z.object({ id: z.int().exactOptional() })

export type UserRegistrationsRestAPIPut = z.infer<typeof UserRegistrationsRestAPIPutSchema>

export const UserResponseSchemaSchema = z.object({
  email: z.string().exactOptional(),
  first_name: z.string().exactOptional(),
  groups: z.array(UserGroupSchema).exactOptional(),
  id: z.int().exactOptional(),
  is_active: z.boolean().exactOptional(),
  is_anonymous: z.boolean().exactOptional(),
  last_name: z.string().exactOptional(),
  login_count: z.int().exactOptional(),
  username: z.string().exactOptional(),
})

export type UserResponseSchema = z.infer<typeof UserResponseSchemaSchema>

export const ValidateSQLRequestSchema = z.object({
  catalog: z.string().nullable().exactOptional(),
  schema: z.string().nullable().exactOptional(),
  sql: z.string().meta({ description: 'SQL statement to validate' }),
  template_params: z.object({}).nullable().exactOptional(),
})

export type ValidateSQLRequest = z.infer<typeof ValidateSQLRequestSchema>

export const ValidateSQLResponseSchema = z.object({
  end_column: z.int().exactOptional(),
  line_number: z.int().exactOptional(),
  message: z.string().exactOptional(),
  start_column: z.int().exactOptional(),
})

export type ValidateSQLResponse = z.infer<typeof ValidateSQLResponseSchema>

export const VersionChangeRecordSchema = z.object({
  from_value: z
    .any()
    .nullable()
    .meta({ description: 'Value at path before the save; null when the field did not exist.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        "Semantic category of the change. First-class values in V1: 'filter', 'metric', 'dimension', 'column', 'chart', 'time_range', 'color_palette'. Falls back to 'field' for generic scalar changes that don't map to a named kind.",
    })
    .exactOptional(),
  operation: z
    .string()
    .meta({
      description:
        "The verb for this change: 'add', 'remove', 'move', 'edit', 'update' (a collapsed-summary record for a field whose per-leaf changes exceeded the cap), or 'announce' (a synthetic headline record). Surfaced explicitly so consumers need not infer the verb from from_value/to_value null-tests — 'move' in particular cannot be derived that way.",
    })
    .exactOptional(),
  path: z
    .any()
    .meta({
      description:
        "Array of segments locating the change in the entity's state. Example: ['params', 'adhoc_filters', 'country'].",
    })
    .exactOptional(),
  to_value: z
    .any()
    .nullable()
    .meta({ description: 'Value at path after the save; null when the field was removed.' })
    .exactOptional(),
})

export type VersionChangeRecord = z.infer<typeof VersionChangeRecordSchema>

export const VersionChangedBySchema = z.object({
  first_name: z.string().exactOptional(),
  id: z.int().exactOptional(),
  last_name: z.string().exactOptional(),
})

export type VersionChangedBy = z.infer<typeof VersionChangedBySchema>

export const VersionListItemSchemaSchema = z.object({
  changed_by: VersionChangedBySchema.nullable()
    .meta({
      description:
        'User who produced the version, or null when the commit had no authenticated Flask user (CLI, Celery, import).',
    })
    .exactOptional(),
  changes: z
    .array(VersionChangeRecordSchema)
    .meta({
      description:
        'Structured diff records describing the atomic field-level changes at this version, ordered by emission sequence. Empty for baseline (op=0) transactions per spec M4.',
    })
    .exactOptional(),
  issued_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UTC timestamp of the commit that produced the row' })
    .exactOptional(),
  operation_type: z
    .string()
    .meta({
      description:
        "One of 'baseline', 'update', or 'delete', derived from the Continuum integer constant. Restore is not a distinct operation_type: a restore surfaces as 'update' carrying ``action_kind='restore'`` (see ACTIVITY_ACTION_KINDS).",
    })
    .exactOptional(),
  transaction_id: z
    .int()
    .meta({ description: 'Underlying Continuum transaction id' })
    .exactOptional(),
  version_number: z
    .int()
    .meta({ description: '0-based position in the history, oldest first' })
    .exactOptional(),
  version_uuid: z
    .uuid()
    .meta({
      description:
        'Deterministic UUIDv5 derived from the entity UUID and the Continuum transaction id — stable across replicas and retention pruning. The handle accepted by the get/restore version endpoints.',
    })
    .exactOptional(),
})

export type VersionListItemSchema = z.infer<typeof VersionListItemSchemaSchema>

export const ViewMenuApiGetSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(250),
})

export type ViewMenuApiGet = z.infer<typeof ViewMenuApiGetSchema>

export const ViewMenuApiGetListSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(250),
})

export type ViewMenuApiGetList = z.infer<typeof ViewMenuApiGetListSchema>

export const ViewMenuApiPostSchema = z.object({ name: z.string().max(250) })

export type ViewMenuApiPost = z.infer<typeof ViewMenuApiPostSchema>

export const ViewMenuApiPutSchema = z.object({ name: z.string().max(250) })

export type ViewMenuApiPut = z.infer<typeof ViewMenuApiPutSchema>

export const WidgetRestApiGetUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type WidgetRestApiGetUser1 = z.infer<typeof WidgetRestApiGetUser1Schema>

export const WidgetRestApiGetUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type WidgetRestApiGetUser = z.infer<typeof WidgetRestApiGetUserSchema>

export const WidgetRestApiGetSubjectSchema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type WidgetRestApiGetSubject = z.infer<typeof WidgetRestApiGetSubjectSchema>

export const WidgetRestApiGetSubject1Schema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type WidgetRestApiGetSubject1 = z.infer<typeof WidgetRestApiGetSubject1Schema>

export const WidgetRestApiGetSchema = z.object({
  changed_by: WidgetRestApiGetUser1Schema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: WidgetRestApiGetUserSchema.exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  created_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  description: z.string().nullable().exactOptional(),
  editors: z.array(WidgetRestApiGetSubjectSchema).exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().max(250),
  props: z.any().exactOptional(),
  revision: z.int().exactOptional(),
  schema_version: z.int().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  viewers: z.array(WidgetRestApiGetSubject1Schema).exactOptional(),
  widget_type: z.string().max(250),
})

export type WidgetRestApiGet = z.infer<typeof WidgetRestApiGetSchema>

export const WidgetRestApiGetListUser1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type WidgetRestApiGetListUser1 = z.infer<typeof WidgetRestApiGetListUser1Schema>

export const WidgetRestApiGetListUserSchema = z.object({
  first_name: z.string().max(64),
  id: z.int().exactOptional(),
  last_name: z.string().max(64),
})

export type WidgetRestApiGetListUser = z.infer<typeof WidgetRestApiGetListUserSchema>

export const WidgetRestApiGetListSubjectSchema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type WidgetRestApiGetListSubject = z.infer<typeof WidgetRestApiGetListSubjectSchema>

export const WidgetRestApiGetListSubject1Schema = z.object({
  id: z.int().exactOptional(),
  label: z.string().max(255),
  type: z.int(),
})

export type WidgetRestApiGetListSubject1 = z.infer<typeof WidgetRestApiGetListSubject1Schema>

export const WidgetRestApiGetListSchema = z.object({
  changed_by: WidgetRestApiGetListUser1Schema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: WidgetRestApiGetListUserSchema.exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  created_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  description: z.string().nullable().exactOptional(),
  editors: z.array(WidgetRestApiGetListSubjectSchema).exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().max(250),
  props: z.any().exactOptional(),
  revision: z.int().exactOptional(),
  schema_version: z.int().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  viewers: z.array(WidgetRestApiGetListSubject1Schema).exactOptional(),
  widget_type: z.string().max(250),
})

export type WidgetRestApiGetList = z.infer<typeof WidgetRestApiGetListSchema>

export const WidgetRestApiPostSchema = z.object({
  description: z
    .string()
    .nullable()
    .meta({
      description:
        'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
    })
    .exactOptional(),
  editors: z
    .array(z.int())
    .meta({
      description: 'A list of subject IDs (users, roles, or groups) that can alter the widget.',
    })
    .exactOptional(),
  name: z.string().min(1).max(250).meta({ description: 'The display name of the widget.' }),
  props: z
    .object({})
    .meta({ description: "The widget's type-specific values, as a JSON object." })
    .exactOptional(),
  schema_version: z
    .int()
    .min(1)
    .nullable()
    .default(null)
    .meta({ description: "The version of the widget's schema that the props conform to." })
    .exactOptional(),
  viewers: z
    .array(z.int())
    .meta({
      description: 'A list of subject IDs (users, roles, or groups) that can view the widget.',
    })
    .exactOptional(),
  widget_type: z
    .string()
    .min(1)
    .max(250)
    .meta({ description: 'The namespaced id of the registered widget this is an instance of.' }),
})

export type WidgetRestApiPost = z.infer<typeof WidgetRestApiPostSchema>

export const WidgetRestApiPutSchema = z.object({
  description: z
    .string()
    .nullable()
    .meta({
      description:
        'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
    })
    .exactOptional(),
  editors: z
    .array(z.int())
    .meta({
      description: 'A list of subject IDs (users, roles, or groups) that can alter the widget.',
    })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(250)
    .meta({ description: 'The display name of the widget.' })
    .exactOptional(),
  props: z
    .object({})
    .meta({ description: "The widget's type-specific values, as a JSON object." })
    .exactOptional(),
  schema_version: z
    .int()
    .min(1)
    .meta({ description: "The version of the widget's schema that the props conform to." })
    .exactOptional(),
  viewers: z
    .array(z.int())
    .meta({
      description: 'A list of subject IDs (users, roles, or groups) that can view the widget.',
    })
    .exactOptional(),
})

export type WidgetRestApiPut = z.infer<typeof WidgetRestApiPutSchema>

export const AdvancedDataTypeConvertSchemaSchema = z.object({
  type: z.string().default('port'),
  values: z.array(z.any().default('http')).min(1),
})

export type AdvancedDataTypeConvertSchema = z.infer<typeof AdvancedDataTypeConvertSchemaSchema>

export const ChartGetListSchemaSchema = z.object({
  columns: z.array(z.string()).exactOptional(),
  filters: z
    .array(
      z.object({
        col: z.string(),
        opr: z.string(),
        value: z.union([
          z.number(),
          z.string(),
          z.boolean(),
          z.array(z.union([z.number(), z.string(), z.boolean()])),
        ]),
      }),
    )
    .exactOptional(),
  include_archived_dashboards: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Append archived dashboards the caller may enumerate to each returned chart's dashboards, marked archived. Ignored unless soft delete is enabled.",
    })
    .exactOptional(),
  keys: z
    .array(
      z.enum([
        'list_columns',
        'order_columns',
        'label_columns',
        'description_columns',
        'list_title',
        'none',
      ]),
    )
    .exactOptional(),
  order_column: z.string().exactOptional(),
  order_direction: z.enum(['asc', 'desc']).exactOptional(),
  page: z.int().exactOptional(),
  page_size: z.int().exactOptional(),
  select_columns: z.array(z.string()).exactOptional(),
  viz_type_order: z
    .array(z.string().max(250))
    .max(256)
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'Visualization type slugs in display-name order. Used only when order_column is viz_type.',
    })
    .exactOptional(),
})

export type ChartGetListSchema = z.infer<typeof ChartGetListSchemaSchema>

export const DatabaseCatalogsQuerySchemaSchema = z.object({ force: z.boolean().exactOptional() })

export type DatabaseCatalogsQuerySchema = z.infer<typeof DatabaseCatalogsQuerySchemaSchema>

export const DatabaseSchemasQuerySchemaSchema = z.object({
  catalog: z.string().exactOptional(),
  force: z.boolean().exactOptional(),
  upload_allowed: z.boolean().exactOptional(),
})

export type DatabaseSchemasQuerySchema = z.infer<typeof DatabaseSchemasQuerySchemaSchema>

export const DatabaseTablesQuerySchemaSchema = z.object({
  catalog_name: z.string().exactOptional(),
  force: z.boolean().exactOptional(),
  schema_name: z.string(),
})

export type DatabaseTablesQuerySchema = z.infer<typeof DatabaseTablesQuerySchemaSchema>

export const DeleteTagsSchemaSchema = z.array(z.string())

export type DeleteTagsSchema = z.infer<typeof DeleteTagsSchemaSchema>

export const GetDeleteIdsSchemaSchema = z.array(z.int())

export type GetDeleteIdsSchema = z.infer<typeof GetDeleteIdsSchemaSchema>

export const GetExportIdsSchemaSchema = z.array(z.int()).meta({ examples: [[1, 2, 3]] })

export type GetExportIdsSchema = z.infer<typeof GetExportIdsSchemaSchema>

export const GetFavStarIdsSchema2Schema = z.array(z.int()).meta({ examples: [[1, 2, 3]] })

export type GetFavStarIdsSchema2 = z.infer<typeof GetFavStarIdsSchema2Schema>

export const GetInfoSchemaSchema = z.object({
  add_columns: z
    .record(
      z.string(),
      z.object({ page: z.int().exactOptional(), page_size: z.int().exactOptional() }),
    )
    .exactOptional(),
  edit_columns: z
    .record(
      z.string(),
      z.object({ page: z.int().exactOptional(), page_size: z.int().exactOptional() }),
    )
    .exactOptional(),
  keys: z
    .array(
      z.enum([
        'add_columns',
        'edit_columns',
        'filters',
        'permissions',
        'add_title',
        'edit_title',
        'none',
      ]),
    )
    .exactOptional(),
})

export type GetInfoSchema = z.infer<typeof GetInfoSchemaSchema>

export const GetItemSchemaSchema = z.object({
  columns: z.array(z.string()).exactOptional(),
  keys: z
    .array(z.enum(['show_columns', 'description_columns', 'label_columns', 'show_title', 'none']))
    .exactOptional(),
})

export type GetItemSchema = z.infer<typeof GetItemSchemaSchema>

export const GetListSchemaSchema = z.object({
  columns: z.array(z.string()).exactOptional(),
  filters: z
    .array(
      z.object({
        col: z.string(),
        opr: z.string(),
        value: z.union([
          z.number(),
          z.string(),
          z.boolean(),
          z.array(z.union([z.number(), z.string(), z.boolean()])),
        ]),
      }),
    )
    .exactOptional(),
  keys: z
    .array(
      z.enum([
        'list_columns',
        'order_columns',
        'label_columns',
        'description_columns',
        'list_title',
        'none',
      ]),
    )
    .exactOptional(),
  order_column: z.string().exactOptional(),
  order_direction: z.enum(['asc', 'desc']).exactOptional(),
  page: z.int().exactOptional(),
  page_size: z.int().exactOptional(),
  select_columns: z.array(z.string()).exactOptional(),
})

export type GetListSchema = z.infer<typeof GetListSchemaSchema>

export const GetRecentActivitySchemaSchema = z.object({
  actions: z.array(z.string()).exactOptional(),
  distinct: z.boolean().exactOptional(),
  page: z.number().exactOptional(),
  page_size: z.number().exactOptional(),
})

export type GetRecentActivitySchema = z.infer<typeof GetRecentActivitySchemaSchema>

export const GetRelatedObjectsIdsSchemaSchema = z.array(z.int()).meta({ examples: [[1, 2, 3]] })

export type GetRelatedObjectsIdsSchema = z.infer<typeof GetRelatedObjectsIdsSchemaSchema>

export const GetRelatedSchemaSchema = z.object({
  filter: z.string().exactOptional(),
  include_ids: z.array(z.int()).exactOptional(),
  page: z.int().exactOptional(),
  page_size: z.int().exactOptional(),
})

export type GetRelatedSchema = z.infer<typeof GetRelatedSchemaSchema>

export const GetSlackChannelsSchemaSchema = z.object({
  exact_match: z.boolean().exactOptional(),
  force: z.boolean().exactOptional(),
  page: z.int().min(0).exactOptional(),
  page_size: z.int().min(1).exactOptional(),
  search_string: z.string().exactOptional(),
  types: z.array(z.enum(['public_channel', 'private_channel'])).exactOptional(),
})

export type GetSlackChannelsSchema = z.infer<typeof GetSlackChannelsSchemaSchema>

export const QueriesGetUpdatedSinceSchemaSchema = z.object({ last_updated_ms: z.number() })

export type QueriesGetUpdatedSinceSchema = z.infer<typeof QueriesGetUpdatedSinceSchemaSchema>

export const ScreenshotQuerySchemaSchema = z.object({
  force: z.boolean().exactOptional(),
  thumb_size: z.array(z.int()).exactOptional(),
  window_size: z.array(z.int()).exactOptional(),
})

export type ScreenshotQuerySchema = z.infer<typeof ScreenshotQuerySchemaSchema>

export const SqlLabGetResultsSchemaSchema = z.object({ key: z.string() })

export type SqlLabGetResultsSchema = z.infer<typeof SqlLabGetResultsSchemaSchema>

export const ThumbnailQuerySchemaSchema = z.object({ force: z.boolean().exactOptional() })

export type ThumbnailQuerySchema = z.infer<typeof ThumbnailQuerySchemaSchema>

export const ApiKeySecurityScheme = {
  bearerFormat: 'API Key',
  description: 'API key authentication using Bearer token',
  scheme: 'bearer',
  type: 'http',
}
export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
export const JwtRefreshSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const _400Response = {
  content: { 'application/json': { schema: z.object({ message: z.string().exactOptional() }) } },
  description: 'Bad request',
}
export const _401Response = {
  content: { 'application/json': { schema: z.object({ message: z.string().exactOptional() }) } },
  description: 'Unauthorized',
}
export const _403Response = {
  content: { 'application/json': { schema: z.object({ message: z.string().exactOptional() }) } },
  description: 'Forbidden',
}
export const _404Response = {
  content: { 'application/json': { schema: z.object({ message: z.string().exactOptional() }) } },
  description: 'Not found',
}
export const _410Response = {
  content: {
    'application/json': {
      schema: z.object({
        errors: z
          .array(
            z.object({
              error_type: z
                .enum([
                  'FRONTEND_CSRF_ERROR',
                  'FRONTEND_NETWORK_ERROR',
                  'FRONTEND_TIMEOUT_ERROR',
                  'GENERIC_DB_ENGINE_ERROR',
                  'COLUMN_DOES_NOT_EXIST_ERROR',
                  'TABLE_DOES_NOT_EXIST_ERROR',
                  'SCHEMA_DOES_NOT_EXIST_ERROR',
                  'CONNECTION_INVALID_USERNAME_ERROR',
                  'CONNECTION_INVALID_PASSWORD_ERROR',
                  'CONNECTION_INVALID_HOSTNAME_ERROR',
                  'CONNECTION_PORT_CLOSED_ERROR',
                  'CONNECTION_INVALID_PORT_ERROR',
                  'CONNECTION_HOST_DOWN_ERROR',
                  'CONNECTION_ACCESS_DENIED_ERROR',
                  'CONNECTION_UNKNOWN_DATABASE_ERROR',
                  'CONNECTION_DATABASE_PERMISSIONS_ERROR',
                  'CONNECTION_MISSING_PARAMETERS_ERROR',
                  'OBJECT_DOES_NOT_EXIST_ERROR',
                  'SYNTAX_ERROR',
                  'CONNECTION_DATABASE_TIMEOUT',
                  'VIZ_GET_DF_ERROR',
                  'UNKNOWN_DATASOURCE_TYPE_ERROR',
                  'FAILED_FETCHING_DATASOURCE_INFO_ERROR',
                  'TABLE_SECURITY_ACCESS_ERROR',
                  'SEMANTIC_EXECUTION_REFUSED_ERROR',
                  'DATASOURCE_SECURITY_ACCESS_ERROR',
                  'DATABASE_SECURITY_ACCESS_ERROR',
                  'QUERY_SECURITY_ACCESS_ERROR',
                  'MISSING_OWNERSHIP_ERROR',
                  'USER_ACTIVITY_SECURITY_ACCESS_ERROR',
                  'DASHBOARD_SECURITY_ACCESS_ERROR',
                  'CHART_SECURITY_ACCESS_ERROR',
                  'OAUTH2_REDIRECT',
                  'OAUTH2_REDIRECT_ERROR',
                  'BACKEND_TIMEOUT_ERROR',
                  'DATABASE_NOT_FOUND_ERROR',
                  'TABLE_NOT_FOUND_ERROR',
                  'MISSING_TEMPLATE_PARAMS_ERROR',
                  'INVALID_TEMPLATE_PARAMS_ERROR',
                  'RESULTS_BACKEND_NOT_CONFIGURED_ERROR',
                  'DML_NOT_ALLOWED_ERROR',
                  'INVALID_CTAS_QUERY_ERROR',
                  'INVALID_CVAS_QUERY_ERROR',
                  'SQLLAB_TIMEOUT_ERROR',
                  'RESULTS_BACKEND_ERROR',
                  'ASYNC_WORKERS_ERROR',
                  'ADHOC_SUBQUERY_NOT_ALLOWED_ERROR',
                  'INVALID_SQL_ERROR',
                  'RESULT_TOO_LARGE_ERROR',
                  'GENERIC_COMMAND_ERROR',
                  'GENERIC_BACKEND_ERROR',
                  'INVALID_PAYLOAD_FORMAT_ERROR',
                  'INVALID_PAYLOAD_SCHEMA_ERROR',
                  'MARSHMALLOW_ERROR',
                  'CSRF_ERROR',
                  'REPORT_NOTIFICATION_ERROR',
                ])
                .exactOptional(),
              extra: z.object({}).exactOptional(),
              level: z.enum(['info', 'warning', 'error']).exactOptional(),
              message: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        message: z.string().exactOptional(),
      }),
    },
  },
  description: 'Gone',
}
export const _422Response = {
  content: { 'application/json': { schema: z.object({ message: z.string().exactOptional() }) } },
  description: 'Could not process entity',
}
export const _500Response = {
  content: { 'application/json': { schema: z.object({ message: z.string().exactOptional() }) } },
  description: 'Fatal error',
}

export const getApiV1AdvancedDataTypeConvertHandler = defineHandler({
  response: AdvancedDataTypeSchemaSchema,
})

export const getApiV1AdvancedDataTypeTypesHandler = defineHandler({
  response: z.object({ result: z.array(z.string()).exactOptional() }),
})

export const getApiV1AnnotationLayerIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(AnnotationLayerRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1AnnotationLayerIndexHandler = defineHandler({
  json: AnnotationLayerRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: AnnotationLayerRestApiPostSchema.exactOptional(),
  }),
})

export const deleteApiV1AnnotationLayerIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1AnnotationLayerInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1AnnotationLayerRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1AnnotationLayerPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: AnnotationLayerRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putApiV1AnnotationLayerPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AnnotationLayerRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: AnnotationLayerRestApiPutSchema.exactOptional(),
  }),
})

export const deleteApiV1AnnotationLayerPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1AnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    ids: z.array(z.string()).meta({ description: 'A list of annotation ids' }).exactOptional(),
    result: z
      .array(AnnotationRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1AnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AnnotationRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: AnnotationRestApiPostSchema.exactOptional(),
  }),
})

export const deleteApiV1AnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1AnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    annotation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    result: AnnotationRestApiGetSchema.exactOptional(),
  }),
})

export const putApiV1AnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    annotation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AnnotationRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: AnnotationRestApiPutSchema.exactOptional(),
  }),
})

export const deleteApiV1AnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    annotation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1AssetsExportIndexHandler = defineHandler({})

export const postApiV1AssetsImportIndexHandler = defineHandler({
  form: z.object({
    bundle: z.file().meta({ description: 'upload file (ZIP or JSON)' }).exactOptional(),
    encrypted_extra_secrets: z
      .string()
      .meta({
        description:
          'JSON map of secret values for masked encrypted_extra fields. Each key is a database file path and the value is a map of JSONPath expressions to secret values. For example: `{"databases/db.yaml": {"$.credentials_info.secret": "foo"}}`.',
      })
      .exactOptional(),
    overwrite: z
      .stringbool()
      .meta({
        description:
          'overwrite existing assets? Defaults to ``true`` for backwards compatibility. When ``false``, the import fails if any of the assets already exist.',
      })
      .exactOptional(),
    passwords: z
      .string()
      .meta({
        description:
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      })
      .exactOptional(),
    sparse: z
      .stringbool()
      .meta({ description: 'allow sparse update of resources' })
      .exactOptional(),
    ssh_tunnel_passwords: z
      .string()
      .meta({
        description:
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_private_key_passwords: z
      .string()
      .meta({
        description:
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_private_keys: z
      .string()
      .meta({
        description:
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
      })
      .exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1AvailableDomainsIndexHandler = defineHandler({
  response: z.object({ result: AvailableDomainsSchemaSchema.exactOptional() }),
})

export const postApiV1CachekeyInvalidateHandler = defineHandler({
  json: CacheInvalidationRequestSchemaSchema,
})

export const getApiV1CanvasIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(CanvasRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1CanvasIndexHandler = defineHandler({
  json: CanvasRestApiPostSchema,
  response: z.object({ id: z.number().exactOptional(), uuid: z.string().exactOptional() }),
})

export const deleteApiV1CanvasIndexHandler = defineHandler({})

export const getApiV1CanvasInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1CanvasDraftHandler = defineHandler({})

export const deleteApiV1CanvasDraftHandler = defineHandler({})

export const patchApiV1CanvasDraftHandler = defineHandler({})

export const postApiV1CanvasDraftCommitHandler = defineHandler({})

export const postApiV1CanvasDraftRedoHandler = defineHandler({
  json: z.object({ revision: z.int() }),
})

export const postApiV1CanvasDraftUndoHandler = defineHandler({
  json: z.object({ revision: z.int() }),
})

export const getApiV1CanvasRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1CanvasSchemaHandler = defineHandler({})

export const getApiV1CanvasIdOrUuidDefinitionHandler = defineHandler({
  param: z.object({ id_or_uuid: z.string().meta({ description: 'The canvas id or UUID' }) }),
  response: z.object({
    result: z
      .object({
        canEdit: z
          .boolean()
          .meta({ description: 'Whether the current user may apply operations to this canvas' })
          .exactOptional(),
        childOrder: z
          .object({})
          .meta({
            description:
              'The children of each grid in reading order, keyed by the container node id, with the root grid under the key root. Reading order decides which widget yields to which, and placing a widget rewrites it',
          })
          .exactOptional(),
        chromeRows: z
          .object({})
          .meta({
            description:
              'The rows each container keeps above its grid for its own chrome, for a client that previews a drop and has to grow the container the way the write will',
          })
          .exactOptional(),
        crossFilterScopes: z
          .object({})
          .meta({
            description:
              'The node ids each cross-filter source drives; empty while cross-filters are turned off',
          })
          .exactOptional(),
        customizationScopes: z
          .object({})
          .meta({ description: 'The node ids each customization drives' })
          .exactOptional(),
        definition: z.object({}).exactOptional(),
        eventScopes: z
          .object({})
          .meta({
            description: "The node ids each node's events of any other kind reach: its auto scope",
          })
          .exactOptional(),
        filterScopes: z
          .object({})
          .meta({
            description:
              "The node ids each filter drives, resolved from the tree and the definition's scope overrides",
          })
          .exactOptional(),
        gridColumns: z
          .object({})
          .meta({ description: 'The column count of each grid container' })
          .exactOptional(),
        layoutConstraints: z
          .object({})
          .meta({
            description:
              "The span limits each node's widget declares, for a client that lets the user resize",
          })
          .exactOptional(),
        layouts: z
          .object({})
          .meta({
            description:
              'The stored layout of every node on a grid, which placement is resolved from, for a client that previews a drag before writing it',
          })
          .exactOptional(),
        placements: z
          .object({})
          .meta({
            description:
              'Resolved grid position of every node on a grid, auto-placed nodes included',
          })
          .exactOptional(),
        revision: z.int().exactOptional(),
        titles: z
          .object({})
          .meta({
            description:
              'The title shown above each placement of a widget entity: its name, unless the widget labels itself',
          })
          .exactOptional(),
        version: z.int().exactOptional(),
        widgetTypes: z
          .object({})
          .meta({ description: 'The widget type of each resolvable node' })
          .exactOptional(),
        widgets: z
          .object({})
          .meta({
            description:
              'The widgets placements hold by UUID, with their widgetType, schemaVersion, name and props',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApiV1CanvasIdOrUuidDefinitionChangesHandler = defineHandler({
  param: z.object({ id_or_uuid: z.string().meta({ description: 'The canvas id or UUID' }) }),
  query: z.object({
    since: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
})

export const postApiV1CanvasIdOrUuidDraftHandler = defineHandler({
  param: z.object({ id_or_uuid: z.string() }),
})

export const postApiV1CanvasIdOrUuidPlacementPlacementIdDataHandler = defineHandler({
  param: z.object({
    id_or_uuid: z.string().meta({ description: 'The canvas id or UUID' }),
    placement_id: z.string(),
  }),
  json: z.object({ runtime_filters: z.array(z.xor([z.any(), z.any()])).exactOptional() }),
  response: z.object({
    result: z
      .object({
        datasets: z
          .array(
            z.object({
              inline_data: z.array(z.object({})).exactOptional(),
              language: z.string().exactOptional(),
              name: z.string().exactOptional(),
              query: z.string().exactOptional(),
              row_count: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApiV1CanvasPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: CanvasRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putApiV1CanvasPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CanvasRestApiPutSchema,
})

export const deleteApiV1CanvasPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getApiV1CanvasUuidStrVersionsIndexHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid() }),
  response: z.object({
    count: z.int().exactOptional(),
    result: z.array(VersionListItemSchemaSchema).exactOptional(),
  }),
})

export const getApiV1CanvasUuidStrVersionsVersionUuidStrIndexHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }),
  response: z.object({
    result: z
      .object({
        _version: VersionListItemSchemaSchema.exactOptional(),
        rendered: z.object({}).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postApiV1CanvasUuidStrVersionsVersionUuidStrRestoreHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }),
  response: z.object({
    result: z
      .object({
        revision: z.int().exactOptional(),
        skippedPlacements: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApiV1ChartIndexHandler = defineHandler({
  response: z.object({
    count: z.int().exactOptional(),
    ids: z.array(z.int()).exactOptional(),
    result: z
      .array(
        z.intersection(
          ChartRestApiGetListSchema,
          z.object({
            dashboards: z
              .array(
                z.object({
                  archived: z
                    .boolean()
                    .meta({
                      description:
                        'Present when archived dashboard expansion is enabled for the request. True for archived dashboards; false for live ones.',
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          }),
        ),
      )
      .exactOptional(),
  }),
})

export const postApiV1ChartIndexHandler = defineHandler({
  json: ChartRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: ChartRestApiPostSchema.exactOptional(),
  }),
})

export const deleteApiV1ChartIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1ChartInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const postApiV1ChartDataHandler = defineHandler({
  json: ChartDataQueryContextSchemaSchema,
  response: z.union([ChartDataResponseSchemaSchema, ChartDataAsyncResponseSchemaSchema]),
})

export const postApiV1ChartDataStopHandler = defineHandler({
  json: ChartDataStopSchemaSchema,
  response: z.object({
    result: z
      .object({
        stopped: z
          .boolean()
          .meta({
            description:
              'Whether the engine reported the query cancelled. False when there was no such in-flight query for this user, or the engine could not cancel it.',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApiV1ChartExportIndexHandler = defineHandler({})

export const getApiV1ChartFavoriteStatusIndexHandler = defineHandler({
  response: GetFavStarIdsSchemaSchema,
})

export const postApiV1ChartImportIndexHandler = defineHandler({
  form: z.object({
    encrypted_extra_secrets: z
      .string()
      .meta({
        description:
          'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
      })
      .exactOptional(),
    formData: z.file().meta({ description: 'upload file (ZIP)' }).exactOptional(),
    overwrite: z.stringbool().meta({ description: 'overwrite existing charts?' }).exactOptional(),
    passwords: z
      .string()
      .meta({
        description:
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_passwords: z
      .string()
      .meta({
        description:
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_private_key_passwords: z
      .string()
      .meta({
        description:
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_private_keys: z
      .string()
      .meta({
        description:
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
      })
      .exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1ChartRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const putApiV1ChartWarmUpCacheHandler = defineHandler({
  json: ChartCacheWarmUpRequestSchemaSchema,
  response: ChartCacheWarmUpResponseSchemaSchema,
})

export const getApiV1ChartIdOrUuidHandler = defineHandler({
  param: z.object({ id_or_uuid: z.string() }),
  response: z.object({ result: ChartGetResponseSchemaSchema.exactOptional() }),
})

export const putApiV1ChartPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ChartRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    new_transaction_id: z
      .int()
      .nullable()
      .meta({
        description:
          'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
      })
      .exactOptional(),
    new_version: z
      .int()
      .nullable()
      .meta({
        description:
          '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
      })
      .exactOptional(),
    new_version_uuid: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
      })
      .exactOptional(),
    old_transaction_id: z
      .int()
      .nullable()
      .meta({
        description:
          'Continuum transaction_id of the live row before this update. Stable across pruning.',
      })
      .exactOptional(),
    old_version: z
      .int()
      .nullable()
      .meta({
        description:
          '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
      })
      .exactOptional(),
    old_version_uuid: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
      })
      .exactOptional(),
    result: ChartRestApiPutSchema.exactOptional(),
  }),
})

export const deleteApiV1ChartPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1ChartPkCacheScreenshotIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ChartCacheScreenshotResponseSchemaSchema,
})

export const getApiV1ChartPkDataIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    format: z.string().exactOptional(),
    type: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
    filters_dashboard_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.union([ChartDataResponseSchemaSchema, ChartDataAsyncResponseSchemaSchema]),
})

export const getApiV1ChartPkDeckLayersIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    result: z
      .array(
        z.object({
          datasource_id: z.int().exactOptional(),
          datasource_type: z.string().exactOptional(),
          params: z.string().exactOptional(),
          slice_id: z.int().exactOptional(),
          viz_type: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postApiV1ChartPkFavoritesIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ result: z.object({}).exactOptional() }),
})

export const deleteApiV1ChartPkFavoritesIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ result: z.object({}).exactOptional() }),
})

export const getApiV1ChartPkScreenshotDigestIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    digest: z.string(),
  }),
})

export const getApiV1ChartPkThumbnailDigestIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    digest: z.string(),
  }),
})

export const getApiV1ChartUuidStrActivityIndexHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid() }),
  query: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    include: z.enum(['self', 'related', 'all']).default('all').exactOptional(),
    q: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(25)
      .exactOptional(),
  }),
  response: ActivityResponseSchema,
})

export const getApiV1ChartUuidStrVersionsIndexHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid() }),
  response: z.object({
    count: z.int().exactOptional(),
    result: z.array(VersionListItemSchemaSchema).exactOptional(),
  }),
})

export const getApiV1ChartUuidStrVersionsVersionUuidStrIndexHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }),
  response: z.object({
    result: z
      .object({ _version: VersionListItemSchemaSchema.exactOptional() })
      .meta({
        description:
          "The chart's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
      })
      .exactOptional(),
  }),
})

export const postApiV1ChartUuidStrVersionsVersionUuidStrRestoreHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ChartUuidPurgeHandler = defineHandler({
  param: z.object({ uuid: z.uuid() }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ChartUuidRestoreHandler = defineHandler({
  param: z.object({ uuid: z.uuid() }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1CssTemplateIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(CssTemplateRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1CssTemplateIndexHandler = defineHandler({
  json: CssTemplateRestApiPostSchema,
  response: z.object({
    id: z.string().exactOptional(),
    result: CssTemplateRestApiPostSchema.exactOptional(),
  }),
})

export const deleteApiV1CssTemplateIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1CssTemplateInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1CssTemplateRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1CssTemplatePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: CssTemplateRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putApiV1CssTemplatePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CssTemplateRestApiPutSchema,
  response: z.object({ result: CssTemplateRestApiPutSchema.exactOptional() }),
})

export const deleteApiV1CssTemplatePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DashboardIndexHandler = defineHandler({
  response: z.object({
    count: z.int().exactOptional(),
    ids: z.array(z.int()).exactOptional(),
    result: z.array(DashboardRestApiGetListSchema).exactOptional(),
  }),
})

export const postApiV1DashboardIndexHandler = defineHandler({
  json: DashboardRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: DashboardRestApiPostSchema.exactOptional(),
  }),
})

export const deleteApiV1DashboardIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DashboardInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1DashboardExportIndexHandler = defineHandler({})

export const getApiV1DashboardExportXlsxDownloadJobIdIndexHandler = defineHandler({
  param: z.object({ job_id: z.uuid() }),
})

export const getApiV1DashboardExportXlsxStatusJobIdIndexHandler = defineHandler({
  param: z.object({ job_id: z.uuid() }),
})

export const getApiV1DashboardFavoriteStatusIndexHandler = defineHandler({
  response: GetFavStarIdsSchemaSchema,
})

export const postApiV1DashboardImportIndexHandler = defineHandler({
  form: z.object({
    encrypted_extra_secrets: z
      .string()
      .meta({
        description:
          'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
      })
      .exactOptional(),
    formData: z.file().meta({ description: 'upload file (ZIP or JSON)' }).exactOptional(),
    overwrite: z
      .stringbool()
      .meta({ description: 'overwrite existing dashboards?' })
      .exactOptional(),
    overwrite_all: z
      .stringbool()
      .meta({ description: 'overwrite all existing assets within the dashboard?' })
      .exactOptional(),
    passwords: z
      .string()
      .meta({
        description:
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_passwords: z
      .string()
      .meta({
        description:
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_private_key_passwords: z
      .string()
      .meta({
        description:
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_private_keys: z
      .string()
      .meta({
        description:
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
      })
      .exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DashboardPermalinkKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: z.object({
    state: z.object({}).meta({ description: 'The stored state' }).exactOptional(),
  }),
})

export const getApiV1DashboardRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1DashboardIdOrSlugHandler = defineHandler({
  param: z.object({ id_or_slug: z.string() }),
  response: z.object({ result: DashboardGetResponseSchemaSchema.exactOptional() }),
})

export const getApiV1DashboardIdOrSlugChartsHandler = defineHandler({
  param: z.object({ id_or_slug: z.string() }),
  response: z.object({ result: z.array(ChartEntityResponseSchemaSchema).exactOptional() }),
})

export const postApiV1DashboardIdOrSlugCopyIndexHandler = defineHandler({
  param: z.object({ id_or_slug: z.string() }),
  json: DashboardCopySchemaSchema,
  response: z.object({
    id: z.number().exactOptional(),
    last_modified_time: z.number().exactOptional(),
  }),
})

export const getApiV1DashboardIdOrSlugDatasetsHandler = defineHandler({
  param: z.object({ id_or_slug: z.string() }),
  response: z.object({ result: z.array(DashboardDatasetSchemaSchema).exactOptional() }),
})

export const getApiV1DashboardIdOrSlugEmbeddedHandler = defineHandler({
  param: z.object({ id_or_slug: z.string() }),
  response: z.object({ result: EmbeddedDashboardResponseSchemaSchema.exactOptional() }),
})

export const putApiV1DashboardIdOrSlugEmbeddedHandler = defineHandler({
  param: z.object({ id_or_slug: z.string() }),
  json: EmbeddedDashboardConfigSchema,
  response: z.object({ result: EmbeddedDashboardResponseSchemaSchema.exactOptional() }),
})

export const postApiV1DashboardIdOrSlugEmbeddedHandler = defineHandler({
  param: z.object({ id_or_slug: z.string() }),
  json: EmbeddedDashboardConfigSchema,
  response: z.object({ result: EmbeddedDashboardResponseSchemaSchema.exactOptional() }),
})

export const deleteApiV1DashboardIdOrSlugEmbeddedHandler = defineHandler({
  param: z.object({ id_or_slug: z.string() }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DashboardIdOrSlugTabsHandler = defineHandler({
  param: z.object({ id_or_slug: z.string() }),
  response: z.object({ result: z.object({}).exactOptional() }),
})

export const putApiV1DashboardPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DashboardRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    last_modified_time: z.number().exactOptional(),
    new_transaction_id: z
      .int()
      .nullable()
      .meta({
        description:
          'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
      })
      .exactOptional(),
    new_version: z
      .int()
      .nullable()
      .meta({
        description:
          '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
      })
      .exactOptional(),
    new_version_uuid: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
      })
      .exactOptional(),
    old_transaction_id: z
      .int()
      .nullable()
      .meta({
        description:
          'Continuum transaction_id of the live row before this update. Stable across pruning.',
      })
      .exactOptional(),
    old_version: z
      .int()
      .nullable()
      .meta({
        description:
          '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
      })
      .exactOptional(),
    old_version_uuid: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
      })
      .exactOptional(),
    result: DashboardRestApiPutSchema.exactOptional(),
  }),
})

export const deleteApiV1DashboardPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1DashboardPkCacheDashboardScreenshotIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DashboardScreenshotPostSchemaSchema,
  response: DashboardCacheScreenshotResponseSchemaSchema,
})

export const putApiV1DashboardPkChartCustomizationsHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DashboardChartCustomizationsConfigUpdateSchemaSchema,
  response: z.object({ result: z.array(z.any()).exactOptional() }),
})

export const putApiV1DashboardPkColorsHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    mark_updated: z
      .stringbool()
      .meta({ description: 'Whether to update the dashboard changed_on field' })
      .exactOptional(),
  }),
  json: DashboardColorsConfigUpdateSchemaSchema,
  response: z.object({ result: z.array(z.any()).exactOptional() }),
})

export const getApiV1DashboardPkExportAsExampleIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    export_data: z.stringbool().default(true).exactOptional(),
    sample_rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postApiV1DashboardPkExportXlsxIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DashboardExportXlsxPostSchemaSchema,
  response: DashboardExportXlsxResponseSchemaSchema,
})

export const postApiV1DashboardPkFavoritesIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ result: z.object({}).exactOptional() }),
})

export const deleteApiV1DashboardPkFavoritesIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ result: z.object({}).exactOptional() }),
})

export const postApiV1DashboardPkFilterStateHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    tab_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: TemporaryCachePostSchemaSchema,
  response: z.object({
    key: z.string().meta({ description: 'The key to retrieve the value.' }).exactOptional(),
  }),
})

export const getApiV1DashboardPkFilterStateKeyHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    key: z.string(),
  }),
  response: z.object({
    names: z
      .object({})
      .meta({
        description:
          "A map of native filter id to that filter's human-readable label, for the filter ids present in `value`. Cross-referenced from the dashboard's native filter configuration, since the cached `value` itself has no notion of a filter's label.",
      })
      .exactOptional(),
    value: z.string().meta({ description: 'The stored value' }).exactOptional(),
  }),
})

export const putApiV1DashboardPkFilterStateKeyHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    key: z.string(),
  }),
  query: z.object({
    tab_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: TemporaryCachePutSchemaSchema,
  response: z.object({
    key: z.string().meta({ description: 'The key to retrieve the value.' }).exactOptional(),
  }),
})

export const deleteApiV1DashboardPkFilterStateKeyHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    key: z.string(),
  }),
  query: z.object({
    tab_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    message: z.string().meta({ description: 'The result of the operation' }).exactOptional(),
  }),
})

export const putApiV1DashboardPkFiltersHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DashboardNativeFiltersConfigUpdateSchemaSchema,
  response: z.object({ result: z.array(z.any()).exactOptional() }),
})

export const postApiV1DashboardPkPermalinkHandler = defineHandler({
  param: z.object({ pk: z.string() }),
  json: DashboardPermalinkStateSchemaSchema,
  response: z.object({
    key: z
      .string()
      .meta({ description: 'The key to retrieve the permanent link data.' })
      .exactOptional(),
    url: z.string().meta({ description: 'permanent link.' }).exactOptional(),
  }),
})

export const getApiV1DashboardPkScreenshotDigestIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    digest: z.string(),
  }),
  query: z.object({ download_format: z.enum(['png', 'pdf']).exactOptional() }),
})

export const getApiV1DashboardPkThumbnailDigestIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    digest: z.string(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DashboardUuidStrActivityIndexHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid() }),
  query: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    include: z.enum(['self', 'related', 'all']).default('all').exactOptional(),
    q: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(25)
      .exactOptional(),
  }),
  response: ActivityResponseSchema,
})

export const getApiV1DashboardUuidStrVersionsIndexHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid() }),
  response: z.object({
    count: z.int().exactOptional(),
    result: z.array(VersionListItemSchemaSchema).exactOptional(),
  }),
})

export const getApiV1DashboardUuidStrVersionsVersionUuidStrIndexHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }),
  query: z.object({ include_restore_impact: z.stringbool().default(false).exactOptional() }),
  response: z.object({
    result: z
      .object({
        _restore_impact: z
          .object({ removed_chart_count: z.int().min(0).exactOptional() })
          .meta({ description: 'Current membership impact when requested' })
          .exactOptional(),
        _version: VersionListItemSchemaSchema.exactOptional(),
      })
      .meta({
        description:
          "The dashboard's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
      })
      .exactOptional(),
  }),
})

export const postApiV1DashboardUuidStrVersionsVersionUuidStrRestoreHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1DashboardUuidPurgeHandler = defineHandler({
  param: z.object({ uuid: z.uuid() }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1DashboardUuidRestoreHandler = defineHandler({
  param: z.object({ uuid: z.uuid() }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DatabaseIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(DatabaseRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1DatabaseIndexHandler = defineHandler({
  json: DatabaseRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: DatabaseRestApiPostSchema.exactOptional(),
  }),
})

export const getApiV1DatabaseInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1DatabaseAvailableIndexHandler = defineHandler({
  response: z.array(
    z.object({
      available_drivers: z
        .array(z.string())
        .meta({ description: 'Installed drivers for the engine' })
        .exactOptional(),
      default_driver: z
        .string()
        .meta({ description: 'Default driver for the engine' })
        .exactOptional(),
      engine: z.string().meta({ description: 'Name of the SQLAlchemy engine' }).exactOptional(),
      engine_information: z
        .object({
          disable_ssh_tunneling: z
            .boolean()
            .meta({ description: 'Whether the engine supports SSH Tunnels' })
            .exactOptional(),
          encrypted_extra_sensitive_fields: z
            .record(z.string(), z.string())
            .meta({ description: 'JSONPath of each sensitive encrypted_extra field and its label' })
            .exactOptional(),
          supports_file_upload: z
            .boolean()
            .meta({ description: 'Whether the engine supports file uploads' })
            .exactOptional(),
        })
        .meta({ description: 'Dict with public properties form the DB Engine' })
        .exactOptional(),
      name: z.string().meta({ description: 'Name of the database' }).exactOptional(),
      parameters: z
        .object({})
        .meta({ description: 'JSON schema defining the needed parameters' })
        .exactOptional(),
      preferred: z.boolean().meta({ description: 'Is the database preferred?' }).exactOptional(),
      sqlalchemy_uri_placeholder: z
        .string()
        .meta({ description: 'Example placeholder for the SQLAlchemy URI' })
        .exactOptional(),
    }),
  ),
})

export const getApiV1DatabaseExportIndexHandler = defineHandler({})

export const postApiV1DatabaseImportIndexHandler = defineHandler({
  form: z.object({
    encrypted_extra_secrets: z
      .string()
      .meta({
        description:
          'JSON map of sensitive values for masked_encrypted_extra fields. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets. (e.g., `{"databases/MyDatabase.yaml": {"$.credentials_info.private_key": "actual_key"}}`).',
      })
      .exactOptional(),
    formData: z.file().meta({ description: 'upload file (ZIP)' }).exactOptional(),
    overwrite: z
      .stringbool()
      .meta({ description: 'overwrite existing databases?' })
      .exactOptional(),
    passwords: z
      .string()
      .meta({
        description:
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_passwords: z
      .string()
      .meta({
        description:
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_private_key_passwords: z
      .string()
      .meta({
        description:
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_private_keys: z
      .string()
      .meta({
        description:
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
      })
      .exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DatabaseOauth2IndexHandler = defineHandler({
  query: z.object({
    state: z.string().exactOptional(),
    code: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    error: z.string().exactOptional(),
  }),
})

export const getApiV1DatabaseRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const postApiV1DatabaseTestConnectionIndexHandler = defineHandler({
  json: DatabaseTestConnectionSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1DatabaseUploadMetadataIndexHandler = defineHandler({
  form: z.object({
    delimiter: z
      .string()
      .meta({
        description:
          'The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
      })
      .exactOptional(),
    file: z.file().meta({ description: 'The file to upload' }),
    header_row: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'Row containing the headers to use as column names(0 is first line of data). Leave empty if there is no header row.',
      })
      .exactOptional(),
    type: z.enum(['csv', 'excel', 'columnar']).meta({ description: 'File type to upload' }),
  }),
  response: z.object({ result: UploadFileMetadataSchema.exactOptional() }),
})

export const postApiV1DatabaseValidateParametersIndexHandler = defineHandler({
  json: DatabaseValidateParametersSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DatabasePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({}),
})

export const putApiV1DatabasePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DatabaseRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: DatabaseRestApiPutSchema.exactOptional(),
  }),
})

export const deleteApiV1DatabasePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DatabasePkCatalogsIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CatalogsResponseSchemaSchema,
})

export const getApiV1DatabasePkConnectionHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DatabaseConnectionSchemaSchema,
})

export const getApiV1DatabasePkEncryptedExtraHintsIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: EncryptedExtraHintsResponseSchemaSchema,
})

export const getApiV1DatabasePkFunctionNamesIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DatabaseFunctionNamesResponseSchema,
})

export const getApiV1DatabasePkOauth2TokensIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    count: z.int().exactOptional(),
    ids: z.array(z.int()).exactOptional(),
    result: z.array(DatabaseOAuth2TokensRestApiGetListSchema).exactOptional(),
  }),
})

export const postApiV1DatabasePkOauth2TokensAllIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postApiV1DatabasePkOauth2TokensDeleteIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DatabaseOAuth2TokensDeleteSchemaSchema,
})

export const getApiV1DatabasePkRelatedObjectsIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DatabaseRelatedObjectsResponseSchema,
})

export const getApiV1DatabasePkSchemasIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SchemasResponseSchemaSchema,
})

export const getApiV1DatabasePkSchemasAccessForFileUploadIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DatabaseSchemaAccessForFileUploadResponseSchema,
})

export const getApiV1DatabasePkSelectStarTableNameIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    table_name: z.string(),
    schema_name: z.string(),
  }),
  response: SelectStarResponseSchemaSchema,
})

export const getApiV1DatabasePkSelectStarTableNameSchemaNameIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    table_name: z.string(),
    schema_name: z.string(),
  }),
  response: SelectStarResponseSchemaSchema,
})

export const postApiV1DatabasePkSyncPermissionsIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DatabasePkTableTableNameSchemaNameIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    table_name: z.string(),
    schema_name: z.string(),
  }),
  response: TableMetadataResponseSchemaSchema,
})

export const getApiV1DatabasePkTableExtraTableNameSchemaNameIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    table_name: z.string(),
    schema_name: z.string(),
  }),
  response: TableExtraMetadataResponseSchemaSchema,
})

export const getApiV1DatabasePkTableMetadataIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    name: z.string(),
    schema: z.string().exactOptional(),
    catalog: z.string().exactOptional(),
  }),
  response: TableExtraMetadataResponseSchemaSchema,
})

export const getApiV1DatabasePkTableMetadataExtraIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    name: z.string(),
    schema: z.string().exactOptional(),
    catalog: z.string().exactOptional(),
  }),
  response: TableExtraMetadataResponseSchemaSchema,
})

export const getApiV1DatabasePkTablesIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    count: z.int().exactOptional(),
    result: z
      .array(DatabaseTablesResponseSchema)
      .meta({ description: 'A List of tables for given database' })
      .exactOptional(),
  }),
})

export const postApiV1DatabasePkUploadIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  form: z.object({
    already_exists: z
      .enum(['fail', 'replace', 'append'])
      .default('fail')
      .meta({
        description: 'What to do if the table already exists accepts: fail, replace, append',
      })
      .exactOptional(),
    column_data_types: z
      .string()
      .meta({
        description:
          "[CSV only] A dictionary with column names and their data types if you need to change the defaults. Example: {'user_id':'int'}. Check Python Pandas library for supported data types",
      })
      .exactOptional(),
    column_dates: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          '[CSV and Excel only] A list of column names that should be parsed as dates. Example: date,timestamp',
      })
      .exactOptional(),
    columns_read: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'A List of the column names that should be read' })
      .exactOptional(),
    dataframe_index: z
      .stringbool()
      .meta({ description: 'Write dataframe index as a column.' })
      .exactOptional(),
    day_first: z
      .stringbool()
      .meta({ description: '[CSV only] DD/MM format dates, international and European format' })
      .exactOptional(),
    decimal_character: z
      .string()
      .meta({
        description: "[CSV and Excel only] Character to recognize as decimal point. Default is '.'",
      })
      .exactOptional(),
    delimiter: z
      .string()
      .meta({
        description:
          '[CSV only] The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
      })
      .exactOptional(),
    file: z.string().meta({ description: 'The file to upload' }),
    header_row: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          '[CSV and Excel only] Row containing the headers to use as column names (0 is first line of data). Leave empty if there is no header row.',
      })
      .exactOptional(),
    index_column: z
      .string()
      .meta({
        description:
          '[CSV and Excel only] Column to use as the row labels of the dataframe. Leave empty if no index column',
      })
      .exactOptional(),
    index_label: z.string().meta({ description: 'Index label for index column.' }).exactOptional(),
    null_values: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          "[CSV and Excel only] A list of strings that should be treated as null. Examples: '' for empty strings, 'None', 'N/A', Warning: Hive database supports only a single value",
      })
      .exactOptional(),
    rows_to_read: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .nullable()
          .meta({
            description:
              '[CSV and Excel only] Number of rows to read from the file. If None, reads all rows.',
          }),
      )
      .exactOptional(),
    schema: z
      .string()
      .meta({ description: 'The schema to upload the data file to.' })
      .exactOptional(),
    sheet_name: z
      .string()
      .meta({
        description: '[Excel only]] Strings used for sheet names (default is the first sheet).',
      })
      .exactOptional(),
    skip_blank_lines: z
      .stringbool()
      .meta({ description: '[CSV only] Skip blank lines in the CSV file.' })
      .exactOptional(),
    skip_initial_space: z
      .stringbool()
      .meta({ description: '[CSV only] Skip spaces after delimiter.' })
      .exactOptional(),
    skip_rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '[CSV and Excel only] Number of rows to skip at start of file.' })
      .exactOptional(),
    table_name: z
      .string()
      .min(1)
      .max(10000)
      .meta({ description: 'The name of the table to be created/appended' }),
    type: z.enum(['csv', 'excel', 'columnar']).meta({ description: 'File type to upload' }),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1DatabasePkValidateSqlIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ValidateSQLRequestSchema,
  response: z.object({
    result: z
      .array(ValidateSQLResponseSchema)
      .meta({ description: 'A List of SQL errors found on the statement' })
      .exactOptional(),
  }),
})

export const getApiV1DatasetIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(DatasetRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1DatasetIndexHandler = defineHandler({
  json: DatasetRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: DatasetRestApiPostSchema.exactOptional(),
  }),
})

export const deleteApiV1DatasetIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DatasetInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1DatasetDistinctColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: DistincResponseSchemaSchema,
})

export const postApiV1DatasetDuplicateHandler = defineHandler({
  json: DatasetDuplicateSchemaSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: DatasetDuplicateSchemaSchema.exactOptional(),
  }),
})

export const getApiV1DatasetExportIndexHandler = defineHandler({})

export const postApiV1DatasetGetOrCreateIndexHandler = defineHandler({
  json: GetOrCreateDatasetSchemaSchema,
  response: z.object({ result: z.object({ table_id: z.int().exactOptional() }).exactOptional() }),
})

export const postApiV1DatasetImportIndexHandler = defineHandler({
  form: z.object({
    encrypted_extra_secrets: z
      .string()
      .meta({
        description:
          'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
      })
      .exactOptional(),
    formData: z.file().meta({ description: 'upload file (ZIP or YAML)' }).exactOptional(),
    overwrite: z.stringbool().meta({ description: 'overwrite existing datasets?' }).exactOptional(),
    passwords: z
      .string()
      .meta({
        description:
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_passwords: z
      .string()
      .meta({
        description:
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_private_key_passwords: z
      .string()
      .meta({
        description:
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_private_keys: z
      .string()
      .meta({
        description:
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
      })
      .exactOptional(),
    sync_columns: z.stringbool().meta({ description: 'sync columns?' }).exactOptional(),
    sync_metrics: z.stringbool().meta({ description: 'sync metrics?' }).exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DatasetRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1DatasetRelatedObjectsIndexHandler = defineHandler({
  response: DatasetRelatedObjectsResponseSchema,
})

export const putApiV1DatasetWarmUpCacheHandler = defineHandler({
  json: DatasetCacheWarmUpRequestSchemaSchema,
  response: DatasetCacheWarmUpResponseSchemaSchema,
})

export const getApiV1DatasetIdOrUuidHandler = defineHandler({
  param: z.object({ id_or_uuid: z.string() }),
  query: z.object({ include_rendered_sql: z.stringbool().exactOptional() }),
  response: z.object({
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    result: DatasetRestApiGetSchema.exactOptional(),
  }),
})

export const getApiV1DatasetIdOrUuidRelatedObjectsHandler = defineHandler({
  param: z.object({ id_or_uuid: z.string() }),
  response: DatasetRelatedObjectsResponseSchema,
})

export const putApiV1DatasetPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ override_columns: z.stringbool().exactOptional() }),
  header: z.object({ 'if-match': z.string().exactOptional() }),
  json: DatasetRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    new_transaction_id: z
      .int()
      .nullable()
      .meta({
        description:
          'Continuum transaction_id of the live row after this update. When this differs from ``old_transaction_id`` the update produced a new version row (regardless of whether ``new_version`` changed).',
      })
      .exactOptional(),
    new_version: z
      .int()
      .nullable()
      .meta({
        description:
          '0-based version_number of the newly-live row after this update. Can equal ``old_version`` when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
      })
      .exactOptional(),
    new_version_uuid: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
      })
      .exactOptional(),
    old_transaction_id: z
      .int()
      .nullable()
      .meta({
        description:
          'Continuum transaction_id of the live row before this update. Stable across retention pruning.',
      })
      .exactOptional(),
    old_version: z
      .int()
      .nullable()
      .meta({
        description:
          '0-based version_number of the live row before this update (null if the dataset had no prior history). Matches the ``version_number`` field of the list versions endpoint. Unstable under retention pruning — see ``old_transaction_id`` for a stable identifier.',
      })
      .exactOptional(),
    old_version_uuid: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the dataset has no version rows yet.',
      })
      .exactOptional(),
    result: DatasetRestApiPutSchema.exactOptional(),
  }),
})

export const deleteApiV1DatasetPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const deleteApiV1DatasetPkColumnColumnIdHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    column_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DatasetPkDrillInfoIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ result: z.object({}).exactOptional() }),
})

export const deleteApiV1DatasetPkMetricMetricIdHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    metric_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1DatasetPkPartitionMappingPreviewIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PartitionMappingPreviewSchemaSchema,
  response: z.object({
    result: z
      .object({
        data_validation: z
          .object({
            checked_rows: z.int().exactOptional(),
            examples: z
              .array(
                z.object({
                  source_value: z.string().exactOptional(),
                  stored_key: z.string().exactOptional(),
                  transformed_value: z.string().nullable().exactOptional(),
                }),
              )
              .exactOptional(),
            inconclusive_keys: z
              .array(z.string())
              .meta({
                description:
                  'Partition keys whose rows could not be read, present when the status is inconclusive.',
              })
              .exactOptional(),
            message: z.string().exactOptional(),
            mismatch_count: z.int().exactOptional(),
            partitions_checked: z.int().exactOptional(),
            partitions_requested: z.int().exactOptional(),
            skipped_rows: z.int().exactOptional(),
            status: z
              .enum(['not_checked', 'matched', 'mismatch', 'inconclusive', 'refused'])
              .exactOptional(),
          })
          .exactOptional(),
        emitted_predicate: z.string().exactOptional(),
        error: z.string().exactOptional(),
        reason: z
          .enum([
            'unbucketed_epoch',
            'unconfigured',
            'validation',
            'parse',
            'operator',
            'resolution',
            'offset',
            'escaping',
            'transform_escaping',
            'engine',
            'type',
          ])
          .meta({
            description:
              'Why predicate evaluation was declined. Absent on evaluation success. The editor branches on this to decide how to present the failure.',
          })
          .exactOptional(),
        sample_input: z.string().exactOptional(),
        valid: z
          .boolean()
          .meta({
            description:
              'Expression/predicate evaluation succeeded; not a guarantee of partition correspondence.',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putApiV1DatasetPkRefreshHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DatasetUuidStrActivityIndexHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid() }),
  query: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    include: z.enum(['self', 'related', 'all']).default('all').exactOptional(),
    q: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(25)
      .exactOptional(),
  }),
  response: ActivityResponseSchema,
})

export const getApiV1DatasetUuidStrVersionsIndexHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid() }),
  response: z.object({
    count: z.int().exactOptional(),
    result: z.array(VersionListItemSchemaSchema).exactOptional(),
  }),
})

export const getApiV1DatasetUuidStrVersionsVersionUuidStrIndexHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }),
  response: z.object({
    result: z
      .object({ _version: VersionListItemSchemaSchema.exactOptional() })
      .meta({
        description:
          "The dataset's scalar fields at the target version (entity-specific keys), plus `columns` / `metrics` as they were at that version, plus a `_version` block with the version-level metadata.",
      })
      .exactOptional(),
  }),
})

export const postApiV1DatasetUuidStrVersionsVersionUuidStrRestoreHandler = defineHandler({
  param: z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1DatasetUuidPurgeHandler = defineHandler({
  param: z.object({ uuid: z.uuid() }),
  json: DatasetPurgeRequestSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DatasetUuidPurgeImpactHandler = defineHandler({
  param: z.object({ uuid: z.uuid() }),
  response: DatasetPurgeImpactSchemaSchema,
})

export const postApiV1DatasetUuidRestoreHandler = defineHandler({
  param: z.object({ uuid: z.uuid() }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DatasourceIndexHandler = defineHandler({})

export const getApiV1DatasourceDatasourceTypeDatasourceIdHandler = defineHandler({
  param: z.object({
    datasource_type: z.string(),
    datasource_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ result: z.object({}).exactOptional() }),
})

export const getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndexHandler =
  defineHandler({
    param: z.object({
      datasource_type: z.string(),
      datasource_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      column_name: z.string(),
    }),
    query: z.object({
      q: z.string().exactOptional(),
      semantic_selection_version: z.string().exactOptional(),
    }),
    response: z.object({
      result: z
        .array(z.xor([z.string(), z.int(), z.number(), z.boolean(), z.object({})]))
        .exactOptional(),
      suggestions_status: z
        .literal('unavailable_versioned_view')
        .meta({
          description:
            'Selection provenance is missing or stale for this versioned semantic view; reselect fields or enter values manually.',
        })
        .exactOptional(),
    }),
  })

export const postApiV1DatasourceDatasourceTypeDatasourceIdCompatibleHandler = defineHandler({
  param: z.object({
    datasource_type: z.string(),
    datasource_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    selected_dimensions: z.array(z.string()).exactOptional(),
    selected_metrics: z.array(z.string()).exactOptional(),
  }),
  response: z.object({
    result: z
      .object({
        compatible_dimensions: z.array(z.string()).exactOptional(),
        compatible_metrics: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postApiV1DatasourceDatasourceTypeDatasourceIdQueryHandler = defineHandler({
  param: z.object({
    datasource_type: z.string(),
    datasource_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DatasourceQuerySchemaSchema,
  response: z.object({ result: z.array(z.object({})).exactOptional() }),
})

export const postApiV1DatasourceDatasourceTypeDatasourceIdValidateExpressionIndexHandler =
  defineHandler({
    param: z.object({
      datasource_type: z.string(),
      datasource_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    json: z.object({
      clause: z
        .enum(['WHERE', 'HAVING'])
        .meta({ description: 'SQL clause type for filter expressions' })
        .exactOptional(),
      expression: z.string().meta({ description: 'The SQL expression to validate' }),
      expression_type: z
        .enum(['column', 'metric', 'where', 'having'])
        .default('where')
        .meta({ description: 'The type of SQL expression' })
        .exactOptional(),
    }),
    response: z.object({
      result: z
        .array(
          z.object({
            end_column: z.int().exactOptional(),
            line_number: z.int().exactOptional(),
            message: z.string().exactOptional(),
            start_column: z.int().exactOptional(),
          }),
        )
        .meta({ description: 'Empty array for success, errors for failure' })
        .exactOptional(),
    }),
  })

export const getApiV1EmbeddedDashboardUuidHandler = defineHandler({
  param: z.object({ uuid: z.string() }),
  query: z.object({
    uiConfig: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    show_filters: z.stringbool().exactOptional(),
    expand_filters: z.stringbool().exactOptional(),
    native_filters_key: z.string().exactOptional(),
    permalink_key: z.string().exactOptional(),
  }),
  response: z.object({ result: EmbeddedDashboardResponseSchemaSchema.exactOptional() }),
})

export const getApiV1ExploreIndexHandler = defineHandler({
  query: z.object({
    form_data_key: z.string().exactOptional(),
    permalink_key: z.string().exactOptional(),
    slice_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    datasource_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    datasource_type: z.string().exactOptional(),
  }),
  response: ExploreContextSchemaSchema,
})

export const postApiV1ExploreFormDataHandler = defineHandler({
  query: z.object({
    tab_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: FormDataPostSchemaSchema,
  response: z.object({
    key: z.string().meta({ description: 'The key to retrieve the form_data.' }).exactOptional(),
  }),
})

export const getApiV1ExploreFormDataKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: z.object({
    form_data: z.string().meta({ description: 'The stored form_data' }).exactOptional(),
  }),
})

export const putApiV1ExploreFormDataKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({
    tab_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: FormDataPutSchemaSchema,
  response: z.object({
    key: z.string().meta({ description: 'The key to retrieve the form_data.' }).exactOptional(),
  }),
})

export const deleteApiV1ExploreFormDataKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({
    tab_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    message: z.string().meta({ description: 'The result of the operation' }).exactOptional(),
  }),
})

export const postApiV1ExplorePermalinkHandler = defineHandler({
  json: ExplorePermalinkStateSchemaSchema,
  response: z.object({
    key: z
      .string()
      .meta({ description: 'The key to retrieve the permanent link data.' })
      .exactOptional(),
    url: z.string().meta({ description: 'permanent link.' }).exactOptional(),
  }),
})

export const getApiV1ExplorePermalinkKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: z.object({
    state: z.object({}).meta({ description: 'The stored state' }).exactOptional(),
  }),
})

export const getApiV1LogIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(LogRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1LogIndexHandler = defineHandler({
  json: LogRestApiPostSchema,
  response: z.object({
    id: z.string().exactOptional(),
    result: LogRestApiPostSchema.exactOptional(),
  }),
})

export const getApiV1LogRecentActivityIndexHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RecentActivityResponseSchemaSchema,
})

export const getApiV1LogPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: LogRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const getApiV1MeIndexHandler = defineHandler({
  response: z.object({ result: UserResponseSchemaSchema.exactOptional() }),
})

export const putApiV1MeIndexHandler = defineHandler({
  json: CurrentUserPutSchemaSchema,
  response: z.object({ result: UserResponseSchemaSchema.exactOptional() }),
})

export const getApiV1MeApiKeyScopesIndexHandler = defineHandler({
  response: z.object({ result: z.array(z.string()).exactOptional() }),
})

export const getApiV1MeRolesIndexHandler = defineHandler({
  response: z.object({ result: UserResponseSchemaSchema.exactOptional() }),
})

export const getApiV1MenuIndexHandler = defineHandler({
  response: z.object({
    result: z
      .array(
        z.object({
          childs: z.array(z.object({})).exactOptional(),
          icon: z
            .string()
            .meta({ description: 'Icon name to show for this menu item' })
            .exactOptional(),
          label: z.string().meta({ description: 'Pretty name for the menu item' }).exactOptional(),
          name: z
            .string()
            .meta({ description: 'The internal menu item name, maps to permission_name' })
            .exactOptional(),
          url: z.string().meta({ description: 'The URL for the menu item' }).exactOptional(),
        }),
      )
      .meta({ description: 'Menu items in a forest like data structure' })
      .exactOptional(),
  }),
})

export const getApiV1QueryIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(QueryRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const getApiV1QueryDistinctColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: DistincResponseSchemaSchema,
})

export const getApiV1QueryRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const postApiV1QueryStopHandler = defineHandler({
  json: StopQuerySchemaSchema,
  response: z.object({ result: z.string().exactOptional() }),
})

export const getApiV1QueryUpdatedSinceHandler = defineHandler({
  response: z.object({
    result: z
      .array(QueryRestApiGetSchema)
      .meta({ description: 'A List of queries that changed after last_updated_ms' })
      .exactOptional(),
  }),
})

export const getApiV1QueryPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: QueryRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const getApiV1ReportIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(ReportScheduleRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1ReportIndexHandler = defineHandler({
  json: ReportScheduleRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: ReportScheduleRestApiPostSchema.exactOptional(),
  }),
})

export const deleteApiV1ReportIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1ReportInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1ReportConfigurationIndexHandler = defineHandler({
  response: z.object({
    default_executor: z
      .string()
      .nullable()
      .meta({ description: 'Fixed default execution account, visible only to admins.' })
      .exactOptional(),
    result: ReportConfigurationSchemaSchema.exactOptional(),
  }),
})

export const putApiV1ReportConfigurationIndexHandler = defineHandler({
  json: ReportConfigurationSchemaSchema,
  response: z.object({ result: ReportConfigurationSchemaSchema.exactOptional() }),
})

export const getApiV1ReportRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1ReportSlackChannelsIndexHandler = defineHandler({
  response: z.object({
    result: z
      .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
      .exactOptional(),
  }),
})

export const postApiV1ReportSubscribeHandler = defineHandler({
  json: ReportScheduleRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: ReportScheduleRestApiPostSchema.exactOptional(),
  }),
})

export const getApiV1ReportTeamsDestinationsIndexHandler = defineHandler({
  response: z.object({
    result: z
      .array(
        z.object({
          available: z.boolean().exactOptional(),
          key: z.string().exactOptional(),
          label: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getApiV1ReportPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: ReportScheduleRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putApiV1ReportPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ReportScheduleRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: ReportScheduleRestApiPutSchema.exactOptional(),
  }),
})

export const deleteApiV1ReportPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportPkExecuteHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    execution_id: z
      .string()
      .meta({ description: 'UUID to track the execution status' })
      .exactOptional(),
    message: z.string().meta({ description: 'Success message' }).exactOptional(),
  }),
})

export const getApiV1ReportPkLogIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    ids: z.array(z.string()).meta({ description: 'A list of log ids' }).exactOptional(),
    result: z
      .array(ReportExecutionLogRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const getApiV1ReportPkLogLogIdHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    log_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    id: z.string().meta({ description: 'The log id' }).exactOptional(),
    result: ReportExecutionLogRestApiGetSchema.exactOptional(),
  }),
})

export const getApiV1RowlevelsecurityIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(RLSRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1RowlevelsecurityIndexHandler = defineHandler({
  json: RLSRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: RLSRestApiPostSchema.exactOptional(),
  }),
})

export const deleteApiV1RowlevelsecurityIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1RowlevelsecurityInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1RowlevelsecurityRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1RowlevelsecurityPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: RLSRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putApiV1RowlevelsecurityPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: RLSRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: RLSRestApiPutSchema.exactOptional(),
  }),
})

export const deleteApiV1RowlevelsecurityPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1SavedQueryIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(SavedQueryRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1SavedQueryIndexHandler = defineHandler({
  json: SavedQueryRestApiPostSchema,
  response: z.object({
    id: z.string().exactOptional(),
    result: SavedQueryRestApiPostSchema.exactOptional(),
  }),
})

export const deleteApiV1SavedQueryIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1SavedQueryInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1SavedQueryDistinctColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: DistincResponseSchemaSchema,
})

export const getApiV1SavedQueryExportIndexHandler = defineHandler({})

export const postApiV1SavedQueryImportIndexHandler = defineHandler({
  form: z.object({
    encrypted_extra_secrets: z
      .string()
      .meta({
        description:
          'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
      })
      .exactOptional(),
    formData: z.file().meta({ description: 'upload file (ZIP)' }).exactOptional(),
    overwrite: z
      .stringbool()
      .meta({ description: 'overwrite existing saved queries?' })
      .exactOptional(),
    passwords: z
      .string()
      .meta({
        description:
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_passwords: z
      .string()
      .meta({
        description:
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_private_key_passwords: z
      .string()
      .meta({
        description:
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
      })
      .exactOptional(),
    ssh_tunnel_private_keys: z
      .string()
      .meta({
        description:
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
      })
      .exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1SavedQueryRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1SavedQueryPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: SavedQueryRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putApiV1SavedQueryPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: SavedQueryRestApiPutSchema,
  response: z.object({ result: SavedQueryRestApiPutSchema.exactOptional() }),
})

export const deleteApiV1SavedQueryPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1SecurityCsrfTokenIndexHandler = defineHandler({
  response: z.object({ result: z.string().exactOptional() }),
})

export const getApiV1SecurityGroupsIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(SupersetGroupApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1SecurityGroupsIndexHandler = defineHandler({})

export const getApiV1SecurityGroupsInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1SecurityGroupsPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: SupersetGroupApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putApiV1SecurityGroupsPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const deleteApiV1SecurityGroupsPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1SecurityGuestTokenIndexHandler = defineHandler({
  json: GuestTokenCreateSchema,
  response: z.object({ token: z.string().exactOptional() }),
})

export const postApiV1SecurityLoginHandler = defineHandler({
  json: z.object({
    password: z
      .string()
      .meta({ description: 'The password for authentication', examples: ['complex-password'] })
      .exactOptional(),
    provider: z
      .enum(['db', 'ldap'])
      .meta({ description: 'Choose an authentication provider', examples: ['db'] })
      .exactOptional(),
    refresh: z
      .boolean()
      .meta({ description: 'If true a refresh token is provided also', examples: [true] })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'The username for authentication', examples: ['admin'] })
      .exactOptional(),
  }),
  response: z.object({
    access_token: z.string().exactOptional(),
    refresh_token: z.string().exactOptional(),
  }),
})

export const postApiV1SecurityPasswordRecoveryIndexHandler = defineHandler({
  json: PasswordRecoveryRequestSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1SecurityPasswordRecoveryResetIndexHandler = defineHandler({
  json: PasswordRecoveryResetSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1SecurityPermissionsResourcesIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(SupersetPermissionViewMenuApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1SecurityPermissionsResourcesIndexHandler = defineHandler({
  json: SupersetPermissionViewMenuApiPostSchema,
  response: z.object({
    id: z.string().exactOptional(),
    result: SupersetPermissionViewMenuApiPostSchema.exactOptional(),
  }),
})

export const getApiV1SecurityPermissionsResourcesInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1SecurityPermissionsResourcesPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: SupersetPermissionViewMenuApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putApiV1SecurityPermissionsResourcesPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: SupersetPermissionViewMenuApiPutSchema,
  response: z.object({ result: SupersetPermissionViewMenuApiPutSchema.exactOptional() }),
})

export const deleteApiV1SecurityPermissionsResourcesPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1SecurityPermissionsIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(PermissionApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const getApiV1SecurityPermissionsInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1SecurityPermissionsPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: PermissionApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const postApiV1SecurityRefreshHandler = defineHandler({
  response: z.object({
    access_token: z.string().meta({ description: 'A new refreshed access token' }).exactOptional(),
  }),
})

export const getApiV1SecurityResourcesIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(ViewMenuApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1SecurityResourcesIndexHandler = defineHandler({
  json: ViewMenuApiPostSchema,
  response: z.object({
    id: z.string().exactOptional(),
    result: ViewMenuApiPostSchema.exactOptional(),
  }),
})

export const getApiV1SecurityResourcesInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1SecurityResourcesPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: ViewMenuApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putApiV1SecurityResourcesPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ViewMenuApiPutSchema,
  response: z.object({ result: ViewMenuApiPutSchema.exactOptional() }),
})

export const deleteApiV1SecurityResourcesPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1SecurityRolesIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(SupersetRoleApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1SecurityRolesIndexHandler = defineHandler({
  json: SupersetRoleApiPostSchema,
  response: z.object({
    id: z.string().exactOptional(),
    result: SupersetRoleApiPostSchema.exactOptional(),
  }),
})

export const getApiV1SecurityRolesInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1SecurityRolesSearchIndexHandler = defineHandler({
  query: z.object({
    q: z
      .object({
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                col: z.enum(['user_ids', 'permission_ids', 'name']).exactOptional(),
                value: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        order_column: z.enum(['id', 'name']).default('id').exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: RolesResponseSchemaSchema,
})

export const getApiV1SecurityRolesPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: SupersetRoleApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putApiV1SecurityRolesPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: SupersetRoleApiPutSchema,
  response: z.object({ result: SupersetRoleApiPutSchema.exactOptional() }),
})

export const deleteApiV1SecurityRolesPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const putApiV1SecurityRolesRoleIdGroupsHandler = defineHandler({
  param: z.object({
    role_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: RoleGroupPutSchemaSchema,
  response: z.object({ result: RoleGroupPutSchemaSchema.exactOptional() }),
})

export const postApiV1SecurityRolesRoleIdPermissionsHandler = defineHandler({
  param: z.object({
    role_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: RolePermissionPostSchemaSchema,
  response: z.object({ result: RolePermissionPostSchemaSchema.exactOptional() }),
})

export const getApiV1SecurityRolesRoleIdPermissionsIndexHandler = defineHandler({
  param: z.object({
    role_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ result: z.array(RolePermissionListSchemaSchema).exactOptional() }),
})

export const putApiV1SecurityRolesRoleIdUsersHandler = defineHandler({
  param: z.object({
    role_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: RoleUserPutSchemaSchema,
  response: z.object({ result: RoleUserPutSchemaSchema.exactOptional() }),
})

export const getApiV1SecuritySubjectIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(SubjectRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const getApiV1SecuritySubjectInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1SecuritySubjectPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: SubjectRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const getApiV1SecurityUserRegistrationsIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(UserRegistrationsRestAPIGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const getApiV1SecurityUserRegistrationsInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1SecurityUserRegistrationsPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: UserRegistrationsRestAPIGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const deleteApiV1SecurityUserRegistrationsPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1SecurityUsersIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(SupersetUserApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1SecurityUsersIndexHandler = defineHandler({})

export const getApiV1SecurityUsersInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1SecurityUsersPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: SupersetUserApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putApiV1SecurityUsersPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const deleteApiV1SecurityUsersPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const deleteApiV1SecurityUsersPkSessionsHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getApiV1SemanticLayerIndexHandler = defineHandler({})

export const postApiV1SemanticLayerIndexHandler = defineHandler({
  json: z.object({
    cache_timeout: z.int().exactOptional(),
    configuration: z.object({}).exactOptional(),
    description: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
})

export const getApiV1SemanticLayerConnectionsIndexHandler = defineHandler({})

export const postApiV1SemanticLayerSchemaConfigurationHandler = defineHandler({
  json: z.object({ configuration: z.object({}).exactOptional(), type: z.string().exactOptional() }),
})

export const getApiV1SemanticLayerTypesHandler = defineHandler({})

export const getApiV1SemanticLayerUuidHandler = defineHandler({
  param: z.object({ uuid: z.string() }),
})

export const putApiV1SemanticLayerUuidHandler = defineHandler({
  param: z.object({ uuid: z.string() }),
  json: z.object({
    cache_timeout: z.int().exactOptional(),
    configuration: z.object({}).exactOptional(),
    description: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
})

export const deleteApiV1SemanticLayerUuidHandler = defineHandler({
  param: z.object({ uuid: z.string() }),
})

export const postApiV1SemanticLayerUuidClearCacheHandler = defineHandler({
  param: z.object({ uuid: z.string() }),
  json: z.strictObject({}),
})

export const postApiV1SemanticLayerUuidSchemaRuntimeHandler = defineHandler({
  param: z.object({ uuid: z.string() }),
  json: z.object({ runtime_data: z.object({}).exactOptional() }),
})

export const postApiV1SemanticLayerUuidViewsHandler = defineHandler({
  param: z.object({ uuid: z.string() }),
  json: z.object({ runtime_data: z.object({}).exactOptional() }),
})

export const postApiV1SemanticViewIndexHandler = defineHandler({
  json: z.object({
    views: z
      .array(
        z.object({
          cache_timeout: z.int().exactOptional(),
          configuration: z.object({}).exactOptional(),
          description: z.string().exactOptional(),
          name: z.string().exactOptional(),
          semantic_layer_uuid: z.string().exactOptional(),
        }),
      )
      .meta({
        description:
          'At most SEMANTIC_VIEW_BULK_CREATE_MAX_VIEWS views. Views not validated within SEMANTIC_VIEW_BULK_CREATE_TIMEOUT seconds are reported with error_type TIMEOUT.',
      })
      .exactOptional(),
  }),
})

export const deleteApiV1SemanticViewIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const putApiV1SemanticViewPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: SemanticViewRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: SemanticViewRestApiPutSchema.exactOptional(),
  }),
})

export const deleteApiV1SemanticViewPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getApiV1SemanticViewPkStructureHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getApiV1SqllabIndexHandler = defineHandler({ response: SQLLabBootstrapSchemaSchema })

export const postApiV1SqllabEstimateIndexHandler = defineHandler({
  json: EstimateQueryCostSchemaSchema,
  response: z.object({ result: z.object({}).exactOptional() }),
})

export const postApiV1SqllabExecuteIndexHandler = defineHandler({
  json: ExecutePayloadSchemaSchema,
  response: QueryExecutionResponseSchemaSchema,
})

export const getApiV1SqllabExportClientIdIndexHandler = defineHandler({
  param: z.object({
    client_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postApiV1SqllabExportStreamingIndexHandler = defineHandler({
  form: z.object({
    client_id: z.string().meta({ description: 'The SQL query result identifier' }).exactOptional(),
    expected_rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Optional expected row count for progress tracking' })
      .exactOptional(),
    filename: z.string().meta({ description: 'Optional filename for the export' }).exactOptional(),
  }),
})

export const postApiV1SqllabFormatSqlIndexHandler = defineHandler({
  json: FormatQueryPayloadSchemaSchema,
  response: z.object({ result: z.string().exactOptional() }),
})

export const postApiV1SqllabPermalinkHandler = defineHandler({
  json: ExplorePermalinkStateSchemaSchema,
  response: z.object({
    key: z
      .string()
      .meta({ description: 'The key to retrieve the permanent link data.' })
      .exactOptional(),
    url: z.string().meta({ description: 'permanent link.' }).exactOptional(),
  }),
})

export const getApiV1SqllabPermalinkKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: z.object({
    state: z.object({}).meta({ description: 'The stored state' }).exactOptional(),
  }),
})

export const getApiV1SqllabResultsIndexHandler = defineHandler({
  response: QueryExecutionResponseSchemaSchema,
})

export const getApiV1TagIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(TagRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1TagIndexHandler = defineHandler({
  json: TagRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: TagRestApiPostSchema.exactOptional(),
  }),
})

export const deleteApiV1TagIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1TagInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const postApiV1TagBulkCreateHandler = defineHandler({
  json: TagPostBulkSchemaSchema,
  response: TagPostBulkResponseSchemaSchema,
})

export const getApiV1TagFavoriteStatusIndexHandler = defineHandler({
  response: GetFavStarIdsSchemaSchema,
})

export const getApiV1TagGetObjectsIndexHandler = defineHandler({
  query: z.object({
    tagIds: z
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
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ result: z.array(TaggedObjectEntityResponseSchemaSchema).exactOptional() }),
})

export const getApiV1TagRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const postApiV1TagObjectTypeObjectIdIndexHandler = defineHandler({
  param: z.object({
    object_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    object_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    tags: z
      .array(z.string())
      .meta({ description: 'list of tag names to add to object' })
      .exactOptional(),
  }),
})

export const deleteApiV1TagObjectTypeObjectIdTagIndexHandler = defineHandler({
  param: z.object({
    tag: z.string(),
    object_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    object_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1TagPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: TagRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putApiV1TagPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: TagRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: TagRestApiPutSchema.exactOptional(),
  }),
})

export const deleteApiV1TagPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1TagPkFavoritesIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ result: z.object({}).exactOptional() }),
})

export const deleteApiV1TagPkFavoritesIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ result: z.object({}).exactOptional() }),
})

export const getApiV1ThemeIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(ThemeRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1ThemeIndexHandler = defineHandler({
  json: ThemeRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: ThemeRestApiPostSchema.exactOptional(),
  }),
})

export const deleteApiV1ThemeIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1ThemeInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1ThemeExportIndexHandler = defineHandler({})

export const postApiV1ThemeImportIndexHandler = defineHandler({
  form: z.object({ formData: z.file().exactOptional(), overwrite: z.string().exactOptional() }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1ThemeRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1ThemeSystemHandler = defineHandler({
  response: z.object({
    result: z
      .object({
        dark: z.object({}).exactOptional(),
        default: z.object({}).exactOptional(),
        defaultMode: z.string().exactOptional(),
        enableUiThemeAdministration: z.boolean().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteApiV1ThemeUnsetSystemDarkHandler = defineHandler({
  response: z.object({ result: z.string().exactOptional() }),
})

export const deleteApiV1ThemeUnsetSystemDefaultHandler = defineHandler({
  response: z.object({ result: z.string().exactOptional() }),
})

export const getApiV1ThemePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: ThemeRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putApiV1ThemePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ThemeRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: ThemeRestApiPutSchema.exactOptional(),
  }),
})

export const deleteApiV1ThemePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const putApiV1ThemePkSetSystemDarkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ id: z.int().exactOptional(), result: z.string().exactOptional() }),
})

export const putApiV1ThemePkSetSystemDefaultHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ id: z.int().exactOptional(), result: z.string().exactOptional() }),
})

export const getApiV1UserUserIdAvatarPngHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
})

export const getApiV1WidgetIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(WidgetRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postApiV1WidgetIndexHandler = defineHandler({
  json: WidgetRestApiPostSchema,
  response: z.object({ result: WidgetRestApiGetSchema.exactOptional() }),
})

export const getApiV1WidgetInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getApiV1WidgetRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1WidgetWidgetUuidHandler = defineHandler({
  param: z.object({ widget_uuid: z.uuid() }),
  response: z.object({ result: WidgetRestApiGetSchema.exactOptional() }),
})

export const putApiV1WidgetWidgetUuidHandler = defineHandler({
  param: z.object({ widget_uuid: z.uuid() }),
  header: z.object({ 'if-match': z.string().exactOptional() }),
  json: WidgetRestApiPutSchema,
  response: z.object({ result: WidgetRestApiGetSchema.exactOptional() }),
})

export const deleteApiV1WidgetWidgetUuidHandler = defineHandler({
  param: z.object({ widget_uuid: z.uuid() }),
})

export const getApiV1WidgetsTypeWidgetTypeControlSchemaHandler = defineHandler({
  param: z.object({ widget_type: z.string() }),
  response: z.object({ result: z.object({}).exactOptional() }),
})

export const postApiV1WidgetsTypeWidgetTypeControlSchemaHandler = defineHandler({
  param: z.object({ widget_type: z.string() }),
  json: z.object({
    control_values: z.object({}).exactOptional(),
    paths: z
      .array(z.string())
      .meta({
        description:
          'When given, return a `{path: schema}` map of just these drill-in subtrees instead of the whole schema.',
      })
      .exactOptional(),
    series: z.array(z.string()).exactOptional(),
  }),
  response: z.object({ result: z.object({}).exactOptional(), warning: z.string().exactOptional() }),
})

export const postApiV1WidgetsTypeWidgetTypeValidateHandler = defineHandler({
  param: z.object({ widget_type: z.string() }),
  json: z.object({ control_values: z.object({}).exactOptional() }),
  response: z.object({
    result: z
      .object({
        errors: z.array(z.object({})).exactOptional(),
        values: z.object({}).nullable().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApiV1WidgetsTypesHandler = defineHandler({
  response: z.object({ result: z.array(z.object({})).exactOptional() }),
})
