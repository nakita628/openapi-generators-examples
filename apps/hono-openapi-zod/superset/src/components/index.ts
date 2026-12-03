import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ActivityChangedBySchema = z
  .object({
    first_name: z.string().exactOptional(),
    id: z.int().exactOptional(),
    last_name: z.string().exactOptional(),
  })
  .meta({ ref: 'ActivityChangedBy' })

export type ActivityChangedBy = z.infer<typeof ActivityChangedBySchema>

export const ActivityImpactChartSchema = z
  .object({
    id: z.int().meta({ description: 'Chart id.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Chart name at the change's transaction — it may differ from the live name if the chart was renamed since.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'ActivityImpactChart' })

export type ActivityImpactChart = z.infer<typeof ActivityImpactChartSchema>

export const ActivityImpactSchema = z
  .object({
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
  .meta({ ref: 'ActivityImpact' })

export type ActivityImpact = z.infer<typeof ActivityImpactSchema>

export const ActivityRecordSchema = z
  .object({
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
  .meta({ ref: 'ActivityRecord' })

export type ActivityRecord = z.infer<typeof ActivityRecordSchema>

export const ActivityResponseSchema = z
  .object({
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
  .meta({ ref: 'ActivityResponse' })

export type ActivityResponse = z.infer<typeof ActivityResponseSchema>

export const AdvancedDataTypeSchemaSchema = z
  .object({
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
  .meta({ ref: 'AdvancedDataTypeSchema' })

export type AdvancedDataTypeSchema = z.infer<typeof AdvancedDataTypeSchemaSchema>

export const AnnotationLayerSchema = z
  .object({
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
  .meta({ ref: 'AnnotationLayer' })

export type AnnotationLayer = z.infer<typeof AnnotationLayerSchema>

export const AnnotationLayerRestApiGetSchema = z
  .object({
    descr: z.string().nullable().exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().max(250).nullable().exactOptional(),
  })
  .meta({ ref: 'AnnotationLayerRestApi.get' })

export type AnnotationLayerRestApiGet = z.infer<typeof AnnotationLayerRestApiGetSchema>

export const AnnotationLayerRestApiGetListUser1Schema = z
  .object({ first_name: z.string().max(64), last_name: z.string().max(64) })
  .meta({ ref: 'AnnotationLayerRestApi.get_list.User1' })

export type AnnotationLayerRestApiGetListUser1 = z.infer<
  typeof AnnotationLayerRestApiGetListUser1Schema
>

export const AnnotationLayerRestApiGetListUserSchema = z
  .object({ first_name: z.string().max(64), last_name: z.string().max(64) })
  .meta({ ref: 'AnnotationLayerRestApi.get_list.User' })

export type AnnotationLayerRestApiGetListUser = z.infer<
  typeof AnnotationLayerRestApiGetListUserSchema
>

export const AnnotationLayerRestApiGetListSchema = z
  .object({
    changed_by: AnnotationLayerRestApiGetListUser1Schema.exactOptional(),
    changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
    created_by: AnnotationLayerRestApiGetListUserSchema.exactOptional(),
    created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    descr: z.string().nullable().exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().max(250).nullable().exactOptional(),
  })
  .meta({ ref: 'AnnotationLayerRestApi.get_list' })

export type AnnotationLayerRestApiGetList = z.infer<typeof AnnotationLayerRestApiGetListSchema>

export const AnnotationLayerRestApiPostSchema = z
  .object({
    descr: z
      .string()
      .nullable()
      .meta({ description: 'Give a description for this annotation layer' })
      .exactOptional(),
    name: z.string().min(1).max(250).meta({ description: 'The annotation layer name' }),
  })
  .meta({ ref: 'AnnotationLayerRestApi.post' })

export type AnnotationLayerRestApiPost = z.infer<typeof AnnotationLayerRestApiPostSchema>

export const AnnotationLayerRestApiPutSchema = z
  .object({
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
  .meta({ ref: 'AnnotationLayerRestApi.put' })

export type AnnotationLayerRestApiPut = z.infer<typeof AnnotationLayerRestApiPutSchema>

export const AnnotationRestApiGetAnnotationLayerSchema = z
  .object({ id: z.int().exactOptional(), name: z.string().max(250).nullable().exactOptional() })
  .meta({ ref: 'AnnotationRestApi.get.AnnotationLayer' })

export type AnnotationRestApiGetAnnotationLayer = z.infer<
  typeof AnnotationRestApiGetAnnotationLayerSchema
>

export const AnnotationRestApiGetSchema = z
  .object({
    end_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    id: z.int().exactOptional(),
    json_metadata: z.string().nullable().exactOptional(),
    layer: AnnotationRestApiGetAnnotationLayerSchema,
    long_descr: z.string().nullable().exactOptional(),
    short_descr: z.string().max(500).nullable().exactOptional(),
    start_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'AnnotationRestApi.get' })

export type AnnotationRestApiGet = z.infer<typeof AnnotationRestApiGetSchema>

export const AnnotationRestApiGetListUserSchema = z
  .object({ first_name: z.string().max(64), id: z.int().exactOptional() })
  .meta({ ref: 'AnnotationRestApi.get_list.User' })

export type AnnotationRestApiGetListUser = z.infer<typeof AnnotationRestApiGetListUserSchema>

export const AnnotationRestApiGetListUser1Schema = z
  .object({ first_name: z.string().max(64), id: z.int().exactOptional() })
  .meta({ ref: 'AnnotationRestApi.get_list.User1' })

export type AnnotationRestApiGetListUser1 = z.infer<typeof AnnotationRestApiGetListUser1Schema>

export const AnnotationRestApiGetListSchema = z
  .object({
    changed_by: AnnotationRestApiGetListUserSchema.exactOptional(),
    changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
    created_by: AnnotationRestApiGetListUser1Schema.exactOptional(),
    end_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    id: z.int().exactOptional(),
    long_descr: z.string().nullable().exactOptional(),
    short_descr: z.string().max(500).nullable().exactOptional(),
    start_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'AnnotationRestApi.get_list' })

export type AnnotationRestApiGetList = z.infer<typeof AnnotationRestApiGetListSchema>

export const AnnotationRestApiPostSchema = z
  .object({
    end_dttm: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The annotation end date time' }),
    json_metadata: z.string().nullable().meta({ description: 'JSON metadata' }).exactOptional(),
    long_descr: z.string().nullable().meta({ description: 'A long description' }).exactOptional(),
    short_descr: z.string().min(1).max(500).meta({ description: 'A short description' }),
    start_dttm: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The annotation start date time' }),
  })
  .meta({ ref: 'AnnotationRestApi.post' })

export type AnnotationRestApiPost = z.infer<typeof AnnotationRestApiPostSchema>

export const AnnotationRestApiPutSchema = z
  .object({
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
  .meta({ ref: 'AnnotationRestApi.put' })

export type AnnotationRestApiPut = z.infer<typeof AnnotationRestApiPutSchema>

export const AvailableDomainsSchemaSchema = z
  .object({ domains: z.array(z.string()).exactOptional() })
  .meta({ ref: 'AvailableDomainsSchema' })

export type AvailableDomainsSchema = z.infer<typeof AvailableDomainsSchemaSchema>

export const DatasourceSchema = z
  .object({
    catalog: z.string().nullable().meta({ description: 'Datasource catalog' }).exactOptional(),
    database_name: z.string().meta({ description: 'Datasource name' }).exactOptional(),
    datasource_name: z.string().meta({ description: 'The datasource name.' }).exactOptional(),
    datasource_type: z
      .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
      .meta({ description: 'The type of dataset/datasource identified on `datasource_id`.' }),
    schema: z.string().meta({ description: 'Datasource schema' }).exactOptional(),
  })
  .meta({ ref: 'Datasource' })

export type Datasource = z.infer<typeof DatasourceSchema>

export const CacheInvalidationRequestSchemaSchema = z
  .object({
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
  .meta({ ref: 'CacheInvalidationRequestSchema' })

export type CacheInvalidationRequestSchema = z.infer<typeof CacheInvalidationRequestSchemaSchema>

export const CacheRestApiGetSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'CacheRestApi.get' })

export type CacheRestApiGet = z.infer<typeof CacheRestApiGetSchema>

export const CacheRestApiGetListSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'CacheRestApi.get_list' })

export type CacheRestApiGetList = z.infer<typeof CacheRestApiGetListSchema>

export const CacheRestApiPostSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'CacheRestApi.post' })

export type CacheRestApiPost = z.infer<typeof CacheRestApiPostSchema>

export const CacheRestApiPutSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'CacheRestApi.put' })

export type CacheRestApiPut = z.infer<typeof CacheRestApiPutSchema>

export const CanvasRestApiGetUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'CanvasRestApi.get.User' })

export type CanvasRestApiGetUser = z.infer<typeof CanvasRestApiGetUserSchema>

export const CanvasRestApiGetUser1Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'CanvasRestApi.get.User1' })

export type CanvasRestApiGetUser1 = z.infer<typeof CanvasRestApiGetUser1Schema>

export const CanvasRestApiGetSubjectSchema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'CanvasRestApi.get.Subject' })

export type CanvasRestApiGetSubject = z.infer<typeof CanvasRestApiGetSubjectSchema>

export const CanvasRestApiGetThemeSchema = z
  .object({
    id: z.int().exactOptional(),
    json_data: z.string().nullable().exactOptional(),
    theme_name: z.string().max(250).nullable().exactOptional(),
  })
  .meta({ ref: 'CanvasRestApi.get.Theme' })

export type CanvasRestApiGetTheme = z.infer<typeof CanvasRestApiGetThemeSchema>

export const CanvasRestApiGetSubject1Schema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'CanvasRestApi.get.Subject1' })

export type CanvasRestApiGetSubject1 = z.infer<typeof CanvasRestApiGetSubject1Schema>

export const CanvasRestApiGetSchema = z
  .object({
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
  .meta({ ref: 'CanvasRestApi.get' })

export type CanvasRestApiGet = z.infer<typeof CanvasRestApiGetSchema>

export const CanvasRestApiGetListUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'CanvasRestApi.get_list.User' })

export type CanvasRestApiGetListUser = z.infer<typeof CanvasRestApiGetListUserSchema>

export const CanvasRestApiGetListUser1Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'CanvasRestApi.get_list.User1' })

export type CanvasRestApiGetListUser1 = z.infer<typeof CanvasRestApiGetListUser1Schema>

export const CanvasRestApiGetListSubjectSchema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'CanvasRestApi.get_list.Subject' })

export type CanvasRestApiGetListSubject = z.infer<typeof CanvasRestApiGetListSubjectSchema>

export const CanvasRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'CanvasRestApi.get_list' })

export type CanvasRestApiGetList = z.infer<typeof CanvasRestApiGetListSchema>

export const CanvasRestApiPostSchema = z
  .object({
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
  .meta({ ref: 'CanvasRestApi.post' })

export type CanvasRestApiPost = z.infer<typeof CanvasRestApiPostSchema>

export const CanvasRestApiPutSchema = z
  .object({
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
  .meta({ ref: 'CanvasRestApi.put' })

export type CanvasRestApiPut = z.infer<typeof CanvasRestApiPutSchema>

export const CatalogsResponseSchemaSchema = z
  .object({
    result: z.array(z.string().meta({ description: 'A database catalog name' })).exactOptional(),
  })
  .meta({ ref: 'CatalogsResponseSchema' })

export type CatalogsResponseSchema = z.infer<typeof CatalogsResponseSchemaSchema>

export const ChartCacheScreenshotResponseSchemaSchema = z
  .object({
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
  .meta({ ref: 'ChartCacheScreenshotResponseSchema' })

export type ChartCacheScreenshotResponseSchema = z.infer<
  typeof ChartCacheScreenshotResponseSchemaSchema
>

export const ChartCacheWarmUpRequestSchemaSchema = z
  .object({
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
  .meta({ ref: 'ChartCacheWarmUpRequestSchema' })

export type ChartCacheWarmUpRequestSchema = z.infer<typeof ChartCacheWarmUpRequestSchemaSchema>

export const ChartCacheWarmUpResponseSingleSchema = z
  .object({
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
  .meta({ ref: 'ChartCacheWarmUpResponseSingle' })

export type ChartCacheWarmUpResponseSingle = z.infer<typeof ChartCacheWarmUpResponseSingleSchema>

export const ChartCacheWarmUpResponseSchemaSchema = z
  .object({
    result: z
      .array(ChartCacheWarmUpResponseSingleSchema)
      .meta({ description: "A list of each chart's warmup status and errors if any" })
      .exactOptional(),
  })
  .meta({ ref: 'ChartCacheWarmUpResponseSchema' })

export type ChartCacheWarmUpResponseSchema = z.infer<typeof ChartCacheWarmUpResponseSchemaSchema>

export const ChartDataColumnSchema = z
  .object({
    column_name: z
      .string()
      .meta({ description: 'The name of the target column', examples: ['mycol'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Type of target column', examples: ['BIGINT'] })
      .exactOptional(),
  })
  .meta({ ref: 'ChartDataColumn' })

export type ChartDataColumn = z.infer<typeof ChartDataColumnSchema>

export const ChartDataAdhocMetricSchemaSchema = z
  .object({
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
  .meta({ ref: 'ChartDataAdhocMetricSchema' })

export type ChartDataAdhocMetricSchema = z.infer<typeof ChartDataAdhocMetricSchemaSchema>

export const ChartDataAggregateOptionsSchemaSchema = z
  .object({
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
  .meta({ ref: 'ChartDataAggregateOptionsSchema' })

export type ChartDataAggregateOptionsSchema = z.infer<typeof ChartDataAggregateOptionsSchemaSchema>

export const ChartDataAsyncResponseSchemaSchema = z
  .object({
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
  .meta({ ref: 'ChartDataAsyncResponseSchema' })

export type ChartDataAsyncResponseSchema = z.infer<typeof ChartDataAsyncResponseSchemaSchema>

export const ChartDataBoxplotOptionsSchemaSchema = z
  .object({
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
  .meta({ ref: 'ChartDataBoxplotOptionsSchema' })

export type ChartDataBoxplotOptionsSchema = z.infer<typeof ChartDataBoxplotOptionsSchemaSchema>

export const ChartDataContributionOptionsSchemaSchema = z
  .object({
    orientation: z
      .enum(['row', 'column'])
      .meta({
        description: 'Should cell values be calculated across the row or column.',
        examples: ['row'],
      }),
  })
  .meta({ ref: 'ChartDataContributionOptionsSchema' })

export type ChartDataContributionOptionsSchema = z.infer<
  typeof ChartDataContributionOptionsSchemaSchema
>

export const ChartDataDatasourceSchema = z
  .object({
    id: z.any().meta({ description: 'Datasource id or uuid' }),
    type: z
      .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
      .meta({ description: 'Datasource type' })
      .exactOptional(),
  })
  .meta({ ref: 'ChartDataDatasource' })

export type ChartDataDatasource = z.infer<typeof ChartDataDatasourceSchema>

export const ChartDataExtrasSchema = z
  .object({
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
  .meta({ ref: 'ChartDataExtras' })

export type ChartDataExtras = z.infer<typeof ChartDataExtrasSchema>

export const ChartDataFilterSchema = z
  .object({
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
  .meta({ ref: 'ChartDataFilter' })

export type ChartDataFilter = z.infer<typeof ChartDataFilterSchema>

export const ChartDataGeodeticParseOptionsSchemaSchema = z
  .object({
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
  .meta({ ref: 'ChartDataGeodeticParseOptionsSchema' })

export type ChartDataGeodeticParseOptionsSchema = z.infer<
  typeof ChartDataGeodeticParseOptionsSchemaSchema
>

export const ChartDataGeohashDecodeOptionsSchemaSchema = z
  .object({
    geohash: z.string().meta({ description: 'Name of source column containing geohash string' }),
    latitude: z.string().meta({ description: 'Name of target column for decoded latitude' }),
    longitude: z.string().meta({ description: 'Name of target column for decoded longitude' }),
  })
  .meta({ ref: 'ChartDataGeohashDecodeOptionsSchema' })

export type ChartDataGeohashDecodeOptionsSchema = z.infer<
  typeof ChartDataGeohashDecodeOptionsSchemaSchema
>

export const ChartDataGeohashEncodeOptionsSchemaSchema = z
  .object({
    geohash: z.string().meta({ description: 'Name of target column for encoded geohash string' }),
    latitude: z.string().meta({ description: 'Name of source latitude column' }),
    longitude: z.string().meta({ description: 'Name of source longitude column' }),
  })
  .meta({ ref: 'ChartDataGeohashEncodeOptionsSchema' })

export type ChartDataGeohashEncodeOptionsSchema = z.infer<
  typeof ChartDataGeohashEncodeOptionsSchemaSchema
>

export const ChartDataPivotOptionsSchemaSchema = z
  .object({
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
  .meta({ ref: 'ChartDataPivotOptionsSchema' })

export type ChartDataPivotOptionsSchema = z.infer<typeof ChartDataPivotOptionsSchemaSchema>

export const ChartDataPostProcessingOperationSchema = z
  .object({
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
  .meta({ ref: 'ChartDataPostProcessingOperation' })

export type ChartDataPostProcessingOperation = z.infer<
  typeof ChartDataPostProcessingOperationSchema
>

export const ChartDataProphetOptionsSchemaSchema = z
  .object({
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
  .meta({ ref: 'ChartDataProphetOptionsSchema' })

export type ChartDataProphetOptionsSchema = z.infer<typeof ChartDataProphetOptionsSchemaSchema>

export const ChartDataQueryObjectSchema = z
  .object({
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
  .meta({ ref: 'ChartDataQueryObject' })

export type ChartDataQueryObject = z.infer<typeof ChartDataQueryObjectSchema>

export const ChartDataQueryContextSchemaSchema = z
  .object({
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
      .meta({
        description: 'Should the queries be forced to load from the source. Default: `false`',
      })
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
  .meta({ ref: 'ChartDataQueryContextSchema' })

export type ChartDataQueryContextSchema = z.infer<typeof ChartDataQueryContextSchemaSchema>

export const ChartDataQueryTimingSchema = z
  .object({
    cache_resolution_ms: z.number().nullable(),
    data_acquisition_ms: z.number().nullable(),
    payload_assembly_ms: z.number().nullable(),
    query_planning_ms: z.number().nullable(),
    total_ms: z.number(),
  })
  .meta({ ref: 'ChartDataQueryTiming' })

export type ChartDataQueryTiming = z.infer<typeof ChartDataQueryTimingSchema>

export const ChartDataTimingSchema = z
  .object({ query: ChartDataQueryTimingSchema, version: z.literal(1) })
  .meta({ ref: 'ChartDataTiming' })

export type ChartDataTiming = z.infer<typeof ChartDataTimingSchema>

export const ChartDataResponseResultSchema = z
  .object({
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
    to_dttm: z
      .int()
      .nullable()
      .meta({ description: 'End timestamp of time range' })
      .exactOptional(),
    warning: z
      .string()
      .nullable()
      .meta({ description: 'Warning message when results were truncated' })
      .exactOptional(),
  })
  .meta({ ref: 'ChartDataResponseResult' })

export type ChartDataResponseResult = z.infer<typeof ChartDataResponseResultSchema>

export const DashboardFilterInfoSchema = z
  .object({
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
  .meta({ ref: 'DashboardFilterInfo' })

export type DashboardFilterInfo = z.infer<typeof DashboardFilterInfoSchema>

export const DashboardFiltersResponseSchemaSchema = z
  .object({
    filters: z
      .array(DashboardFilterInfoSchema)
      .meta({
        description:
          'Metadata about each in-scope dashboard native filter and whether its default value was applied to the query',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DashboardFiltersResponseSchema' })

export type DashboardFiltersResponseSchema = z.infer<typeof DashboardFiltersResponseSchemaSchema>

export const ChartDataResponseSchemaSchema = z
  .object({
    dashboard_filters: DashboardFiltersResponseSchemaSchema.meta({
      description:
        'Metadata about dashboard native filters applied to the query. Only present when filters_dashboard_id is provided.',
    }).exactOptional(),
    result: z
      .array(ChartDataResponseResultSchema)
      .meta({ description: 'A list of results for each corresponding query in the request.' })
      .exactOptional(),
  })
  .meta({ ref: 'ChartDataResponseSchema' })

export type ChartDataResponseSchema = z.infer<typeof ChartDataResponseSchemaSchema>

export const ChartDataRestApiGetSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'ChartDataRestApi.get' })

export type ChartDataRestApiGet = z.infer<typeof ChartDataRestApiGetSchema>

export const ChartDataRestApiGetListUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'ChartDataRestApi.get_list.User' })

export type ChartDataRestApiGetListUser = z.infer<typeof ChartDataRestApiGetListUserSchema>

export const ChartDataRestApiGetListUser1Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'ChartDataRestApi.get_list.User1' })

export type ChartDataRestApiGetListUser1 = z.infer<typeof ChartDataRestApiGetListUser1Schema>

export const ChartDataRestApiGetListDashboardSchema = z
  .object({
    dashboard_title: z.string().max(500).nullable().exactOptional(),
    id: z.int().exactOptional(),
  })
  .meta({ ref: 'ChartDataRestApi.get_list.Dashboard' })

export type ChartDataRestApiGetListDashboard = z.infer<
  typeof ChartDataRestApiGetListDashboardSchema
>

export const ChartDataRestApiGetListSubjectSchema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'ChartDataRestApi.get_list.Subject' })

export type ChartDataRestApiGetListSubject = z.infer<typeof ChartDataRestApiGetListSubjectSchema>

export const ChartDataRestApiGetListUser2Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'ChartDataRestApi.get_list.User2' })

export type ChartDataRestApiGetListUser2 = z.infer<typeof ChartDataRestApiGetListUser2Schema>

export const ChartDataRestApiGetListSqlaTableSchema = z
  .object({
    default_endpoint: z.string().nullable().exactOptional(),
    table_name: z.string().max(250),
  })
  .meta({ ref: 'ChartDataRestApi.get_list.SqlaTable' })

export type ChartDataRestApiGetListSqlaTable = z.infer<
  typeof ChartDataRestApiGetListSqlaTableSchema
>

export const ChartDataRestApiGetListTagSchema = z
  .object({
    id: z.int().exactOptional(),
    name: z.string().max(250).nullable().exactOptional(),
    type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
  })
  .meta({ ref: 'ChartDataRestApi.get_list.Tag' })

export type ChartDataRestApiGetListTag = z.infer<typeof ChartDataRestApiGetListTagSchema>

export const ChartDataRestApiGetListSubject1Schema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'ChartDataRestApi.get_list.Subject1' })

export type ChartDataRestApiGetListSubject1 = z.infer<typeof ChartDataRestApiGetListSubject1Schema>

export const ChartDataRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'ChartDataRestApi.get_list' })

export type ChartDataRestApiGetList = z.infer<typeof ChartDataRestApiGetListSchema>

export const ChartDataRestApiPostSchema = z
  .object({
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
  .meta({ ref: 'ChartDataRestApi.post' })

export type ChartDataRestApiPost = z.infer<typeof ChartDataRestApiPostSchema>

export const ChartDataRestApiPutSchema = z
  .object({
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
  .meta({ ref: 'ChartDataRestApi.put' })

export type ChartDataRestApiPut = z.infer<typeof ChartDataRestApiPutSchema>

export const ChartDataRollingOptionsSchemaSchema = z
  .object({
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
  .meta({ ref: 'ChartDataRollingOptionsSchema' })

export type ChartDataRollingOptionsSchema = z.infer<typeof ChartDataRollingOptionsSchemaSchema>

export const ChartDataSelectOptionsSchemaSchema = z
  .object({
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
  .meta({ ref: 'ChartDataSelectOptionsSchema' })

export type ChartDataSelectOptionsSchema = z.infer<typeof ChartDataSelectOptionsSchemaSchema>

export const ChartDataSortOptionsSchemaSchema = z
  .object({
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
  .meta({ ref: 'ChartDataSortOptionsSchema' })

export type ChartDataSortOptionsSchema = z.infer<typeof ChartDataSortOptionsSchemaSchema>

export const ChartDataStopSchemaSchema = z
  .object({
    client_id: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          "The `client_id` sent with the chart-data request whose query should be cancelled. Resolved within the requesting user's own in-flight queries only.",
      }),
  })
  .meta({ ref: 'ChartDataStopSchema' })

export type ChartDataStopSchema = z.infer<typeof ChartDataStopSchemaSchema>

export const ChartEntityResponseSchemaSchema = z
  .object({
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
  .meta({ ref: 'ChartEntityResponseSchema' })

export type ChartEntityResponseSchema = z.infer<typeof ChartEntityResponseSchemaSchema>

export const ChartFavStarResponseResultSchema = z
  .object({
    id: z.int().meta({ description: 'The Chart id' }).exactOptional(),
    value: z.boolean().meta({ description: 'The FaveStar value' }).exactOptional(),
  })
  .meta({ ref: 'ChartFavStarResponseResult' })

export type ChartFavStarResponseResult = z.infer<typeof ChartFavStarResponseResultSchema>

export const ChartGetDatasourceObjectDataResponseSchema = z
  .object({
    datasource_id: z.int().meta({ description: 'The datasource identifier' }).exactOptional(),
    datasource_type: z.int().meta({ description: 'The datasource type' }).exactOptional(),
  })
  .meta({ ref: 'ChartGetDatasourceObjectDataResponse' })

export type ChartGetDatasourceObjectDataResponse = z.infer<
  typeof ChartGetDatasourceObjectDataResponseSchema
>

export const ChartGetDatasourceObjectResponseSchema = z
  .object({
    label: z.string().meta({ description: 'The name of the datasource' }).exactOptional(),
    value: ChartGetDatasourceObjectDataResponseSchema.exactOptional(),
  })
  .meta({ ref: 'ChartGetDatasourceObjectResponse' })

export type ChartGetDatasourceObjectResponse = z.infer<
  typeof ChartGetDatasourceObjectResponseSchema
>

export const ChartGetDatasourceResponseSchemaSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of datasources' }).exactOptional(),
    result: ChartGetDatasourceObjectResponseSchema.exactOptional(),
  })
  .meta({ ref: 'ChartGetDatasourceResponseSchema' })

export type ChartGetDatasourceResponseSchema = z.infer<
  typeof ChartGetDatasourceResponseSchemaSchema
>

export const DashboardSchema = z
  .object({
    dashboard_title: z.string().exactOptional(),
    id: z.int().exactOptional(),
    json_metadata: z.string().exactOptional(),
  })
  .meta({ ref: 'Dashboard' })

export type Dashboard = z.infer<typeof DashboardSchema>

export const SubjectResponseSchema = z
  .object({
    id: z.int().exactOptional(),
    img: z.string().exactOptional(),
    label: z.string().exactOptional(),
    secondary_label: z.string().exactOptional(),
    type: z.int().exactOptional(),
  })
  .meta({ ref: 'SubjectResponse' })

export type SubjectResponse = z.infer<typeof SubjectResponseSchema>

export const TagSchema = z
  .object({
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
    type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const ChartGetResponseSchemaSchema = z
  .object({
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
  .meta({ ref: 'ChartGetResponseSchema' })

export type ChartGetResponseSchema = z.infer<typeof ChartGetResponseSchemaSchema>

export const ChartRestApiGetSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'ChartRestApi.get' })

export type ChartRestApiGet = z.infer<typeof ChartRestApiGetSchema>

export const ChartRestApiGetListUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'ChartRestApi.get_list.User' })

export type ChartRestApiGetListUser = z.infer<typeof ChartRestApiGetListUserSchema>

export const ChartRestApiGetListUser1Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'ChartRestApi.get_list.User1' })

export type ChartRestApiGetListUser1 = z.infer<typeof ChartRestApiGetListUser1Schema>

export const ChartRestApiGetListDashboardSchema = z
  .object({
    dashboard_title: z.string().max(500).nullable().exactOptional(),
    id: z.int().exactOptional(),
  })
  .meta({ ref: 'ChartRestApi.get_list.Dashboard' })

export type ChartRestApiGetListDashboard = z.infer<typeof ChartRestApiGetListDashboardSchema>

export const ChartRestApiGetListSubjectSchema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'ChartRestApi.get_list.Subject' })

export type ChartRestApiGetListSubject = z.infer<typeof ChartRestApiGetListSubjectSchema>

export const ChartRestApiGetListUser2Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'ChartRestApi.get_list.User2' })

export type ChartRestApiGetListUser2 = z.infer<typeof ChartRestApiGetListUser2Schema>

export const ChartRestApiGetListSqlaTableSchema = z
  .object({
    default_endpoint: z.string().nullable().exactOptional(),
    table_name: z.string().max(250),
  })
  .meta({ ref: 'ChartRestApi.get_list.SqlaTable' })

export type ChartRestApiGetListSqlaTable = z.infer<typeof ChartRestApiGetListSqlaTableSchema>

export const ChartRestApiGetListTagSchema = z
  .object({
    id: z.int().exactOptional(),
    name: z.string().max(250).nullable().exactOptional(),
    type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
  })
  .meta({ ref: 'ChartRestApi.get_list.Tag' })

export type ChartRestApiGetListTag = z.infer<typeof ChartRestApiGetListTagSchema>

export const ChartRestApiGetListSubject1Schema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'ChartRestApi.get_list.Subject1' })

export type ChartRestApiGetListSubject1 = z.infer<typeof ChartRestApiGetListSubject1Schema>

export const ChartRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'ChartRestApi.get_list' })

export type ChartRestApiGetList = z.infer<typeof ChartRestApiGetListSchema>

export const ChartRestApiPostSchema = z
  .object({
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
  .meta({ ref: 'ChartRestApi.post' })

export type ChartRestApiPost = z.infer<typeof ChartRestApiPostSchema>

export const ChartRestApiPutSchema = z
  .object({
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
  .meta({ ref: 'ChartRestApi.put' })

export type ChartRestApiPut = z.infer<typeof ChartRestApiPutSchema>

export const CssTemplateRestApiGetUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'CssTemplateRestApi.get.User' })

export type CssTemplateRestApiGetUser = z.infer<typeof CssTemplateRestApiGetUserSchema>

export const CssTemplateRestApiGetUser1Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'CssTemplateRestApi.get.User1' })

export type CssTemplateRestApiGetUser1 = z.infer<typeof CssTemplateRestApiGetUser1Schema>

export const CssTemplateRestApiGetSchema = z
  .object({
    changed_by: CssTemplateRestApiGetUserSchema.exactOptional(),
    changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
    created_by: CssTemplateRestApiGetUser1Schema.exactOptional(),
    css: z.string().nullable().exactOptional(),
    id: z.int().exactOptional(),
    template_name: z.string().max(250).nullable().exactOptional(),
  })
  .meta({ ref: 'CssTemplateRestApi.get' })

export type CssTemplateRestApiGet = z.infer<typeof CssTemplateRestApiGetSchema>

export const CssTemplateRestApiGetListUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'CssTemplateRestApi.get_list.User' })

export type CssTemplateRestApiGetListUser = z.infer<typeof CssTemplateRestApiGetListUserSchema>

export const CssTemplateRestApiGetListUser1Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'CssTemplateRestApi.get_list.User1' })

export type CssTemplateRestApiGetListUser1 = z.infer<typeof CssTemplateRestApiGetListUser1Schema>

export const CssTemplateRestApiGetListSchema = z
  .object({
    changed_by: CssTemplateRestApiGetListUserSchema.exactOptional(),
    changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
    created_by: CssTemplateRestApiGetListUser1Schema.exactOptional(),
    created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    css: z.string().nullable().exactOptional(),
    id: z.int().exactOptional(),
    template_name: z.string().max(250).nullable().exactOptional(),
  })
  .meta({ ref: 'CssTemplateRestApi.get_list' })

export type CssTemplateRestApiGetList = z.infer<typeof CssTemplateRestApiGetListSchema>

export const CssTemplateRestApiPostSchema = z
  .object({
    css: z.string().nullable().exactOptional(),
    template_name: z.string().max(250).nullable().exactOptional(),
  })
  .meta({ ref: 'CssTemplateRestApi.post' })

export type CssTemplateRestApiPost = z.infer<typeof CssTemplateRestApiPostSchema>

export const CssTemplateRestApiPutSchema = z
  .object({
    css: z.string().nullable().exactOptional(),
    template_name: z.string().max(250).nullable().exactOptional(),
  })
  .meta({ ref: 'CssTemplateRestApi.put' })

export type CssTemplateRestApiPut = z.infer<typeof CssTemplateRestApiPutSchema>

export const CurrentUserPutSchemaSchema = z
  .object({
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
  .meta({ ref: 'CurrentUserPutSchema' })

export type CurrentUserPutSchema = z.infer<typeof CurrentUserPutSchemaSchema>

export const DashboardCacheScreenshotResponseSchemaSchema = z
  .object({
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
  .meta({ ref: 'DashboardCacheScreenshotResponseSchema' })

export type DashboardCacheScreenshotResponseSchema = z.infer<
  typeof DashboardCacheScreenshotResponseSchemaSchema
>

export const DashboardChartCustomizationsConfigUpdateSchemaSchema = z
  .object({
    deleted: z.array(z.string()).exactOptional(),
    modified: z.array(z.any()).exactOptional(),
    reordered: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'DashboardChartCustomizationsConfigUpdateSchema' })

export type DashboardChartCustomizationsConfigUpdateSchema = z.infer<
  typeof DashboardChartCustomizationsConfigUpdateSchemaSchema
>

export const DashboardColorsConfigUpdateSchemaSchema = z
  .object({
    color_namespace: z.string().nullable().exactOptional(),
    color_scheme: z.string().nullable().exactOptional(),
    color_scheme_domain: z.array(z.string()).exactOptional(),
    label_colors: z.object({}).exactOptional(),
    map_label_colors: z.object({}).exactOptional(),
    shared_label_colors: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'DashboardColorsConfigUpdateSchema' })

export type DashboardColorsConfigUpdateSchema = z.infer<
  typeof DashboardColorsConfigUpdateSchemaSchema
>

export const DashboardCopySchemaSchema = z
  .object({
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
  .meta({ ref: 'DashboardCopySchema' })

export type DashboardCopySchema = z.infer<typeof DashboardCopySchemaSchema>

export const DatabaseSchema = z
  .object({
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
  .meta({ ref: 'Database' })

export type Database = z.infer<typeof DatabaseSchema>

export const DashboardDatasetSchemaSchema = z
  .object({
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
  .meta({ ref: 'DashboardDatasetSchema' })

export type DashboardDatasetSchema = z.infer<typeof DashboardDatasetSchemaSchema>

export const DashboardExportXlsxPostSchemaSchema = z
  .object({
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
  .meta({ ref: 'DashboardExportXlsxPostSchema' })

export type DashboardExportXlsxPostSchema = z.infer<typeof DashboardExportXlsxPostSchemaSchema>

export const DashboardExportXlsxResponseSchemaSchema = z
  .object({
    job_id: z
      .string()
      .meta({ description: 'Correlation id for the async export task' })
      .exactOptional(),
  })
  .meta({ ref: 'DashboardExportXlsxResponseSchema' })

export type DashboardExportXlsxResponseSchema = z.infer<
  typeof DashboardExportXlsxResponseSchemaSchema
>

export const UserSchema = z
  .object({
    first_name: z.string().exactOptional(),
    id: z.int().exactOptional(),
    last_name: z.string().exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const Tag1Schema = z
  .object({
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
    type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
  })
  .meta({ ref: 'Tag1' })

export type Tag1 = z.infer<typeof Tag1Schema>

export const ThemeSchema = z
  .object({
    id: z.int().exactOptional(),
    json_data: z.string().exactOptional(),
    theme_name: z.string().exactOptional(),
  })
  .meta({ ref: 'Theme' })

export type Theme = z.infer<typeof ThemeSchema>

export const DashboardGetResponseSchemaSchema = z
  .object({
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
  .meta({ ref: 'DashboardGetResponseSchema' })

export type DashboardGetResponseSchema = z.infer<typeof DashboardGetResponseSchemaSchema>

export const DashboardNativeFiltersConfigUpdateSchemaSchema = z
  .object({
    deleted: z.array(z.string()).exactOptional(),
    modified: z.array(z.any()).exactOptional(),
    reordered: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'DashboardNativeFiltersConfigUpdateSchema' })

export type DashboardNativeFiltersConfigUpdateSchema = z.infer<
  typeof DashboardNativeFiltersConfigUpdateSchemaSchema
>

export const DashboardPermalinkStateSchemaSchema = z
  .object({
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
  .meta({ ref: 'DashboardPermalinkStateSchema' })

export type DashboardPermalinkStateSchema = z.infer<typeof DashboardPermalinkStateSchemaSchema>

export const DashboardRestApiGetSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'DashboardRestApi.get' })

export type DashboardRestApiGet = z.infer<typeof DashboardRestApiGetSchema>

export const DashboardRestApiGetListUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'DashboardRestApi.get_list.User' })

export type DashboardRestApiGetListUser = z.infer<typeof DashboardRestApiGetListUserSchema>

export const DashboardRestApiGetListUser1Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'DashboardRestApi.get_list.User1' })

export type DashboardRestApiGetListUser1 = z.infer<typeof DashboardRestApiGetListUser1Schema>

export const DashboardRestApiGetListSubjectSchema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'DashboardRestApi.get_list.Subject' })

export type DashboardRestApiGetListSubject = z.infer<typeof DashboardRestApiGetListSubjectSchema>

export const DashboardRestApiGetListTagSchema = z
  .object({
    id: z.int().exactOptional(),
    name: z.string().max(250).nullable().exactOptional(),
    type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
  })
  .meta({ ref: 'DashboardRestApi.get_list.Tag' })

export type DashboardRestApiGetListTag = z.infer<typeof DashboardRestApiGetListTagSchema>

export const DashboardRestApiGetListSubject1Schema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'DashboardRestApi.get_list.Subject1' })

export type DashboardRestApiGetListSubject1 = z.infer<typeof DashboardRestApiGetListSubject1Schema>

export const DashboardRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'DashboardRestApi.get_list' })

export type DashboardRestApiGetList = z.infer<typeof DashboardRestApiGetListSchema>

export const DashboardRestApiPostSchema = z
  .object({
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
            description:
              'Subject IDs or explicit principal references that can alter the dashboard.',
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
    theme_id: z
      .int()
      .nullable()
      .meta({ description: 'Theme ID for the dashboard' })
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
            description:
              'Subject IDs or explicit principal references that can view the dashboard.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DashboardRestApi.post' })

export type DashboardRestApiPost = z.infer<typeof DashboardRestApiPostSchema>

export const DashboardRestApiPutSchema = z
  .object({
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
            description:
              'Subject IDs or explicit principal references that can alter the dashboard.',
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
    theme_id: z
      .int()
      .nullable()
      .meta({ description: 'Theme ID for the dashboard' })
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
          .nullable()
          .meta({
            description:
              'Subject IDs or explicit principal references that can view the dashboard.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DashboardRestApi.put' })

export type DashboardRestApiPut = z.infer<typeof DashboardRestApiPutSchema>

export const DashboardScreenshotPostSchemaSchema = z
  .object({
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
  .meta({ ref: 'DashboardScreenshotPostSchema' })

export type DashboardScreenshotPostSchema = z.infer<typeof DashboardScreenshotPostSchemaSchema>

export const Database1Schema = z
  .object({ database_name: z.string().exactOptional() })
  .meta({ ref: 'Database1' })

export type Database1 = z.infer<typeof Database1Schema>

export const EncryptedExtraExpirationSchema = z
  .object({
    expired: z
      .boolean()
      .meta({ description: 'Whether the stored JWT has expired' })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the stored JWT expires, from its exp claim, in UTC' })
      .exactOptional(),
  })
  .meta({ ref: 'EncryptedExtraExpiration' })

export type EncryptedExtraExpiration = z.infer<typeof EncryptedExtraExpirationSchema>

export const IdentifierQuoteSchema = z
  .object({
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
  .meta({ ref: 'IdentifierQuote' })

export type IdentifierQuote = z.infer<typeof IdentifierQuoteSchema>

export const EngineInformationSchema = z
  .object({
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
        description:
          'Default partition value transform the dataset editor offers, or null for none',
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
        description:
          "The dataset editor offers partition filter mapping on this database's datasets",
      })
      .exactOptional(),
    supports_schemas: z
      .boolean()
      .meta({ description: 'The database uses schemas to organize tables' })
      .exactOptional(),
  })
  .meta({ ref: 'EngineInformation' })

export type EngineInformation = z.infer<typeof EngineInformationSchema>

export const DatabaseSSHTunnelSchema = z
  .object({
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
  .meta({ ref: 'DatabaseSSHTunnel' })

export type DatabaseSSHTunnel = z.infer<typeof DatabaseSSHTunnelSchema>

export const DatabaseConnectionSchemaSchema = z
  .object({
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
    backend: z
      .string()
      .nullable()
      .meta({ description: 'SQLAlchemy engine to use' })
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
  .meta({ ref: 'DatabaseConnectionSchema' })

export type DatabaseConnectionSchema = z.infer<typeof DatabaseConnectionSchemaSchema>

export const DatabaseFunctionNamesResponseSchema = z
  .object({ function_names: z.array(z.string()).exactOptional() })
  .meta({ ref: 'DatabaseFunctionNamesResponse' })

export type DatabaseFunctionNamesResponse = z.infer<typeof DatabaseFunctionNamesResponseSchema>

export const DatabaseOAuth2TokensDeleteSchemaSchema = z
  .object({ token_ids: z.array(z.int().min(1)).min(1).max(100) })
  .meta({ ref: 'DatabaseOAuth2TokensDeleteSchema' })

export type DatabaseOAuth2TokensDeleteSchema = z.infer<
  typeof DatabaseOAuth2TokensDeleteSchemaSchema
>

export const DatabaseOAuth2TokensRestApiGetSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'DatabaseOAuth2TokensRestApi.get' })

export type DatabaseOAuth2TokensRestApiGet = z.infer<typeof DatabaseOAuth2TokensRestApiGetSchema>

export const DatabaseOAuth2TokensRestApiGetListUserSchema = z
  .object({
    email: z.string().max(320),
    first_name: z.string().max(64),
    last_name: z.string().max(64),
    username: z.string().max(128),
  })
  .meta({ ref: 'DatabaseOAuth2TokensRestApi.get_list.User' })

export type DatabaseOAuth2TokensRestApiGetListUser = z.infer<
  typeof DatabaseOAuth2TokensRestApiGetListUserSchema
>

export const DatabaseOAuth2TokensRestApiGetListSchema = z
  .object({
    access_token_expiration: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    id: z.int().exactOptional(),
    user: DatabaseOAuth2TokensRestApiGetListUserSchema,
  })
  .meta({ ref: 'DatabaseOAuth2TokensRestApi.get_list' })

export type DatabaseOAuth2TokensRestApiGetList = z.infer<
  typeof DatabaseOAuth2TokensRestApiGetListSchema
>

export const DatabaseOAuth2TokensRestApiPostSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'DatabaseOAuth2TokensRestApi.post' })

export type DatabaseOAuth2TokensRestApiPost = z.infer<typeof DatabaseOAuth2TokensRestApiPostSchema>

export const DatabaseOAuth2TokensRestApiPutSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'DatabaseOAuth2TokensRestApi.put' })

export type DatabaseOAuth2TokensRestApiPut = z.infer<typeof DatabaseOAuth2TokensRestApiPutSchema>

export const DatabaseRelatedChartSchema = z
  .object({
    id: z.int().exactOptional(),
    slice_name: z.string().exactOptional(),
    viz_type: z.string().exactOptional(),
  })
  .meta({ ref: 'DatabaseRelatedChart' })

export type DatabaseRelatedChart = z.infer<typeof DatabaseRelatedChartSchema>

export const DatabaseRelatedChartsSchema = z
  .object({
    count: z.int().meta({ description: 'Chart count' }).exactOptional(),
    result: z
      .array(DatabaseRelatedChartSchema)
      .meta({ description: 'A list of dashboards' })
      .exactOptional(),
  })
  .meta({ ref: 'DatabaseRelatedCharts' })

export type DatabaseRelatedCharts = z.infer<typeof DatabaseRelatedChartsSchema>

export const DatabaseRelatedDashboardSchema = z
  .object({
    id: z.int().exactOptional(),
    json_metadata: z.object({}).exactOptional(),
    slug: z.string().exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ ref: 'DatabaseRelatedDashboard' })

export type DatabaseRelatedDashboard = z.infer<typeof DatabaseRelatedDashboardSchema>

export const DatabaseRelatedDashboardsSchema = z
  .object({
    count: z.int().meta({ description: 'Dashboard count' }).exactOptional(),
    result: z
      .array(DatabaseRelatedDashboardSchema)
      .meta({ description: 'A list of dashboards' })
      .exactOptional(),
  })
  .meta({ ref: 'DatabaseRelatedDashboards' })

export type DatabaseRelatedDashboards = z.infer<typeof DatabaseRelatedDashboardsSchema>

export const DatabaseRelatedDatasetSchema = z
  .object({
    id: z.int().exactOptional(),
    schema: z.string().exactOptional(),
    table_name: z.string().exactOptional(),
  })
  .meta({ ref: 'DatabaseRelatedDataset' })

export type DatabaseRelatedDataset = z.infer<typeof DatabaseRelatedDatasetSchema>

export const DatabaseRelatedDatasetsSchema = z
  .object({
    count: z.int().meta({ description: 'Dataset count' }).exactOptional(),
    result: z
      .array(DatabaseRelatedDatasetSchema)
      .meta({ description: 'A list of datasets' })
      .exactOptional(),
  })
  .meta({ ref: 'DatabaseRelatedDatasets' })

export type DatabaseRelatedDatasets = z.infer<typeof DatabaseRelatedDatasetsSchema>

export const DatabaseRelatedObjectsResponseSchema = z
  .object({
    charts: DatabaseRelatedChartsSchema.exactOptional(),
    dashboards: DatabaseRelatedDashboardsSchema.exactOptional(),
    datasets: DatabaseRelatedDatasetsSchema.exactOptional(),
  })
  .meta({ ref: 'DatabaseRelatedObjectsResponse' })

export type DatabaseRelatedObjectsResponse = z.infer<typeof DatabaseRelatedObjectsResponseSchema>

export const DatabaseRestApiGetSchema = z
  .object({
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
  .meta({ ref: 'DatabaseRestApi.get' })

export type DatabaseRestApiGet = z.infer<typeof DatabaseRestApiGetSchema>

export const DatabaseRestApiGetListUserSchema = z
  .object({ first_name: z.string().max(64), last_name: z.string().max(64) })
  .meta({ ref: 'DatabaseRestApi.get_list.User' })

export type DatabaseRestApiGetListUser = z.infer<typeof DatabaseRestApiGetListUserSchema>

export const DatabaseRestApiGetListUser1Schema = z
  .object({ first_name: z.string().max(64), last_name: z.string().max(64) })
  .meta({ ref: 'DatabaseRestApi.get_list.User1' })

export type DatabaseRestApiGetListUser1 = z.infer<typeof DatabaseRestApiGetListUser1Schema>

export const DatabaseRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'DatabaseRestApi.get_list' })

export type DatabaseRestApiGetList = z.infer<typeof DatabaseRestApiGetListSchema>

export const DatabaseRestApiPostSchema = z
  .object({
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
  .meta({ ref: 'DatabaseRestApi.post' })

export type DatabaseRestApiPost = z.infer<typeof DatabaseRestApiPostSchema>

export const DatabaseRestApiPutSchema = z
  .object({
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
  .meta({ ref: 'DatabaseRestApi.put' })

export type DatabaseRestApiPut = z.infer<typeof DatabaseRestApiPutSchema>

export const DatabaseSSHTunnelValidationSchema = z
  .object({
    id: z.int().nullable().meta({ description: 'SSH Tunnel ID (for updates)' }).exactOptional(),
    password: z.string().nullable().exactOptional(),
    private_key: z.string().nullable().exactOptional(),
    private_key_password: z.string().nullable().exactOptional(),
    server_address: z.string().nullable().exactOptional(),
    server_host_key: z.string().nullable().exactOptional(),
    server_port: z.int().nullable().exactOptional(),
    username: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'DatabaseSSHTunnelValidation' })

export type DatabaseSSHTunnelValidation = z.infer<typeof DatabaseSSHTunnelValidationSchema>

export const DatabaseSchemaAccessForFileUploadResponseSchema = z
  .object({
    schemas: z
      .array(z.string())
      .meta({ description: 'The list of schemas allowed for the database to upload information' })
      .exactOptional(),
  })
  .meta({ ref: 'DatabaseSchemaAccessForFileUploadResponse' })

export type DatabaseSchemaAccessForFileUploadResponse = z.infer<
  typeof DatabaseSchemaAccessForFileUploadResponseSchema
>

export const DatabaseTablesResponseSchema = z
  .object({
    extra: z
      .object({})
      .meta({ description: 'Extra data used to specify column metadata' })
      .exactOptional(),
    type: z.string().meta({ description: 'table or view' }).exactOptional(),
    value: z.string().meta({ description: 'The table or view name' }).exactOptional(),
  })
  .meta({ ref: 'DatabaseTablesResponse' })

export type DatabaseTablesResponse = z.infer<typeof DatabaseTablesResponseSchema>

export const DatabaseTestConnectionSchemaSchema = z
  .object({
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
  .meta({ ref: 'DatabaseTestConnectionSchema' })

export type DatabaseTestConnectionSchema = z.infer<typeof DatabaseTestConnectionSchemaSchema>

export const DatabaseValidateParametersSchemaSchema = z
  .object({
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
  .meta({ ref: 'DatabaseValidateParametersSchema' })

export type DatabaseValidateParametersSchema = z.infer<
  typeof DatabaseValidateParametersSchemaSchema
>

export const RlsRoleSchema = z
  .object({
    id: z.int().meta({ description: 'Role ID.' }).exactOptional(),
    name: z.string().meta({ description: 'Role name.' }).exactOptional(),
  })
  .meta({ ref: 'RlsRole' })

export type RlsRole = z.infer<typeof RlsRoleSchema>

export const RlsFilterSchema = z
  .object({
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
  .meta({ ref: 'RlsFilter' })

export type RlsFilter = z.infer<typeof RlsFilterSchema>

export const DatasetSchema = z
  .object({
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
    editors: z
      .array(SubjectResponseSchema)
      .meta({ description: 'List of editors' })
      .exactOptional(),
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
  .meta({ ref: 'Dataset' })

export type Dataset = z.infer<typeof DatasetSchema>

export const DatasetCacheWarmUpRequestSchemaSchema = z
  .object({
    dashboard_id: z
      .int()
      .meta({ description: 'The ID of the dashboard to get filters for when warming cache' })
      .exactOptional(),
    db_name: z
      .string()
      .meta({ description: 'The name of the database where the table is located' }),
    extra_filters: z
      .string()
      .meta({ description: 'Extra filters to apply when warming up cache' })
      .exactOptional(),
    table_name: z.string().meta({ description: 'The name of the table to warm up cache for' }),
  })
  .meta({ ref: 'DatasetCacheWarmUpRequestSchema' })

export type DatasetCacheWarmUpRequestSchema = z.infer<typeof DatasetCacheWarmUpRequestSchemaSchema>

export const DatasetCacheWarmUpResponseSingleSchema = z
  .object({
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
  .meta({ ref: 'DatasetCacheWarmUpResponseSingle' })

export type DatasetCacheWarmUpResponseSingle = z.infer<
  typeof DatasetCacheWarmUpResponseSingleSchema
>

export const DatasetCacheWarmUpResponseSchemaSchema = z
  .object({
    result: z
      .array(DatasetCacheWarmUpResponseSingleSchema)
      .meta({ description: "A list of each chart's warmup status and errors if any" })
      .exactOptional(),
  })
  .meta({ ref: 'DatasetCacheWarmUpResponseSchema' })

export type DatasetCacheWarmUpResponseSchema = z.infer<
  typeof DatasetCacheWarmUpResponseSchemaSchema
>

export const DatasetColumnsPutSchema = z
  .object({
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
  .meta({ ref: 'DatasetColumnsPut' })

export type DatasetColumnsPut = z.infer<typeof DatasetColumnsPutSchema>

export const DatasetColumnsRestApiGetSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'DatasetColumnsRestApi.get' })

export type DatasetColumnsRestApiGet = z.infer<typeof DatasetColumnsRestApiGetSchema>

export const DatasetColumnsRestApiGetListSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'DatasetColumnsRestApi.get_list' })

export type DatasetColumnsRestApiGetList = z.infer<typeof DatasetColumnsRestApiGetListSchema>

export const DatasetColumnsRestApiPostSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'DatasetColumnsRestApi.post' })

export type DatasetColumnsRestApiPost = z.infer<typeof DatasetColumnsRestApiPostSchema>

export const DatasetColumnsRestApiPutSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'DatasetColumnsRestApi.put' })

export type DatasetColumnsRestApiPut = z.infer<typeof DatasetColumnsRestApiPutSchema>

export const DatasetDuplicateSchemaSchema = z
  .object({ base_model_id: z.int(), table_name: z.string().min(1).max(250) })
  .meta({ ref: 'DatasetDuplicateSchema' })

export type DatasetDuplicateSchema = z.infer<typeof DatasetDuplicateSchemaSchema>

export const DatasetMetricCurrencyPutSchema = z
  .object({
    symbol: z.string().min(1).max(128).exactOptional(),
    symbolPosition: z.string().min(1).max(128).exactOptional(),
  })
  .meta({ ref: 'DatasetMetricCurrencyPut' })

export type DatasetMetricCurrencyPut = z.infer<typeof DatasetMetricCurrencyPutSchema>

export const DatasetMetricRestApiGetSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'DatasetMetricRestApi.get' })

export type DatasetMetricRestApiGet = z.infer<typeof DatasetMetricRestApiGetSchema>

export const DatasetMetricRestApiGetListSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'DatasetMetricRestApi.get_list' })

export type DatasetMetricRestApiGetList = z.infer<typeof DatasetMetricRestApiGetListSchema>

export const DatasetMetricRestApiPostSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'DatasetMetricRestApi.post' })

export type DatasetMetricRestApiPost = z.infer<typeof DatasetMetricRestApiPostSchema>

export const DatasetMetricRestApiPutSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'DatasetMetricRestApi.put' })

export type DatasetMetricRestApiPut = z.infer<typeof DatasetMetricRestApiPutSchema>

export const DatasetMetricsPutSchema = z
  .object({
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
  .meta({ ref: 'DatasetMetricsPut' })

export type DatasetMetricsPut = z.infer<typeof DatasetMetricsPutSchema>

export const DatasetPurgeImpactObjectSchema = z
  .object({ archived: z.boolean(), name: z.string(), url: z.string().nullable(), uuid: z.uuid() })
  .meta({ ref: 'DatasetPurgeImpactObject' })

export type DatasetPurgeImpactObject = z.infer<typeof DatasetPurgeImpactObjectSchema>

export const DatasetPurgeImpactCollectionSchema = z
  .object({
    count: z.int().min(0),
    restricted_count: z.int().min(0),
    result: z.array(DatasetPurgeImpactObjectSchema),
  })
  .meta({ ref: 'DatasetPurgeImpactCollection' })

export type DatasetPurgeImpactCollection = z.infer<typeof DatasetPurgeImpactCollectionSchema>

export const DatasetPurgeImpactSchemaSchema = z
  .object({
    charts: DatasetPurgeImpactCollectionSchema,
    dashboards: DatasetPurgeImpactCollectionSchema,
    impact_token: z.string(),
  })
  .meta({ ref: 'DatasetPurgeImpactSchema' })

export type DatasetPurgeImpactSchema = z.infer<typeof DatasetPurgeImpactSchemaSchema>

export const DatasetPurgeRequestSchemaSchema = z
  .object({ confirmed_impact_token: z.string().min(1) })
  .meta({ ref: 'DatasetPurgeRequestSchema' })

export type DatasetPurgeRequestSchema = z.infer<typeof DatasetPurgeRequestSchemaSchema>

export const DatasetRelatedChartSchema = z
  .object({
    id: z.int().exactOptional(),
    slice_name: z.string().exactOptional(),
    viz_type: z.string().exactOptional(),
  })
  .meta({ ref: 'DatasetRelatedChart' })

export type DatasetRelatedChart = z.infer<typeof DatasetRelatedChartSchema>

export const DatasetRelatedChartsSchema = z
  .object({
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
  .meta({ ref: 'DatasetRelatedCharts' })

export type DatasetRelatedCharts = z.infer<typeof DatasetRelatedChartsSchema>

export const DatasetRelatedDashboardSchema = z
  .object({
    id: z.int().exactOptional(),
    json_metadata: z.object({}).exactOptional(),
    slug: z.string().exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ ref: 'DatasetRelatedDashboard' })

export type DatasetRelatedDashboard = z.infer<typeof DatasetRelatedDashboardSchema>

export const DatasetRelatedDashboardsSchema = z
  .object({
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
  .meta({ ref: 'DatasetRelatedDashboards' })

export type DatasetRelatedDashboards = z.infer<typeof DatasetRelatedDashboardsSchema>

export const DatasetRelatedObjectsResponseSchema = z
  .object({
    charts: DatasetRelatedChartsSchema.exactOptional(),
    dashboards: DatasetRelatedDashboardsSchema.exactOptional(),
  })
  .meta({ ref: 'DatasetRelatedObjectsResponse' })

export type DatasetRelatedObjectsResponse = z.infer<typeof DatasetRelatedObjectsResponseSchema>

export const DatasetRestApiGetUser1Schema = z
  .object({ first_name: z.string().max(64), last_name: z.string().max(64) })
  .meta({ ref: 'DatasetRestApi.get.User1' })

export type DatasetRestApiGetUser1 = z.infer<typeof DatasetRestApiGetUser1Schema>

export const DatasetRestApiGetTableColumnSchema = z
  .object({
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
  .meta({ ref: 'DatasetRestApi.get.TableColumn' })

export type DatasetRestApiGetTableColumn = z.infer<typeof DatasetRestApiGetTableColumnSchema>

export const DatasetRestApiGetUserSchema = z
  .object({ first_name: z.string().max(64), last_name: z.string().max(64) })
  .meta({ ref: 'DatasetRestApi.get.User' })

export type DatasetRestApiGetUser = z.infer<typeof DatasetRestApiGetUserSchema>

export const DatasetRestApiGetDatabaseSchema = z
  .object({
    allow_multi_catalog: z.any().meta({ readOnly: true }).exactOptional(),
    backend: z.any().meta({ readOnly: true }).exactOptional(),
    database_name: z.string().max(250),
    id: z.int().exactOptional(),
    uuid: z.uuid().nullable().exactOptional(),
  })
  .meta({ ref: 'DatasetRestApi.get.Database' })

export type DatasetRestApiGetDatabase = z.infer<typeof DatasetRestApiGetDatabaseSchema>

export const DatasetRestApiGetSubjectSchema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'DatasetRestApi.get.Subject' })

export type DatasetRestApiGetSubject = z.infer<typeof DatasetRestApiGetSubjectSchema>

export const DatasetRestApiGetSqlMetricSchema = z
  .object({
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
  .meta({ ref: 'DatasetRestApi.get.SqlMetric' })

export type DatasetRestApiGetSqlMetric = z.infer<typeof DatasetRestApiGetSqlMetricSchema>

export const DatasetRestApiGetSchema = z
  .object({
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
  .meta({ ref: 'DatasetRestApi.get' })

export type DatasetRestApiGet = z.infer<typeof DatasetRestApiGetSchema>

export const DatasetRestApiGetListUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'DatasetRestApi.get_list.User' })

export type DatasetRestApiGetListUser = z.infer<typeof DatasetRestApiGetListUserSchema>

export const DatasetRestApiGetListDatabaseSchema = z
  .object({
    database_name: z.string().max(250),
    id: z.int().exactOptional(),
    uuid: z.uuid().nullable().exactOptional(),
  })
  .meta({ ref: 'DatasetRestApi.get_list.Database' })

export type DatasetRestApiGetListDatabase = z.infer<typeof DatasetRestApiGetListDatabaseSchema>

export const DatasetRestApiGetListSubjectSchema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'DatasetRestApi.get_list.Subject' })

export type DatasetRestApiGetListSubject = z.infer<typeof DatasetRestApiGetListSubjectSchema>

export const DatasetRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'DatasetRestApi.get_list' })

export type DatasetRestApiGetList = z.infer<typeof DatasetRestApiGetListSchema>

export const DatasetRestApiPostSchema = z
  .object({
    always_filter_main_dttm: z.boolean().default(false).exactOptional(),
    catalog: z.string().min(0).max(250).nullable().exactOptional(),
    currency_code_column: z.string().min(0).max(250).nullable().exactOptional(),
    database: z.int(),
    editors: z
      .array(
        z.xor([
          z.int().meta({ description: 'Subject ID, not a user ID.' }),
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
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
  .meta({ ref: 'DatasetRestApi.post' })

export type DatasetRestApiPost = z.infer<typeof DatasetRestApiPostSchema>

type FolderType = {
  children?: FolderType[] | null
  description?: string | null
  name?: string
  type?: 'metric' | 'column' | 'folder'
  uuid: string
}

export const FolderSchema: z.ZodType<FolderType> = z
  .object({
    children: z
      .array(z.lazy(() => FolderSchema))
      .nullable()
      .exactOptional(),
    description: z.string().min(0).max(1000).nullable().exactOptional(),
    name: z.string().min(1).max(250).exactOptional(),
    type: z.enum(['metric', 'column', 'folder']).exactOptional(),
    uuid: z.uuid(),
  })
  .meta({ ref: 'Folder' })

export type Folder = z.infer<typeof FolderSchema>

export const DatasetRestApiPutSchema = z
  .object({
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
          z.strictObject({
            id: z.int().min(1),
            type: z.enum(['user', 'role', 'group', 'subject']),
          }),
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
  .meta({ ref: 'DatasetRestApi.put' })

export type DatasetRestApiPut = z.infer<typeof DatasetRestApiPutSchema>

export const DatasourceQueryOrderSchema = z
  .object({
    column: z.string().meta({ description: 'Metric or dimension name to sort by.' }),
    descending: z
      .boolean()
      .default(true)
      .meta({ description: 'Sort this column descending.' })
      .exactOptional(),
  })
  .meta({ ref: 'DatasourceQueryOrder' })

export type DatasourceQueryOrder = z.infer<typeof DatasourceQueryOrderSchema>

export const DatasourceQuerySchemaSchema = z
  .object({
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
  .meta({ ref: 'DatasourceQuerySchema' })

export type DatasourceQuerySchema = z.infer<typeof DatasourceQuerySchemaSchema>

export const DistinctResultResponseSchema = z
  .object({ text: z.string().meta({ description: 'The distinct item' }).exactOptional() })
  .meta({ ref: 'DistinctResultResponse' })

export type DistinctResultResponse = z.infer<typeof DistinctResultResponseSchema>

export const DistincResponseSchemaSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of distinct values' }).exactOptional(),
    result: z.array(DistinctResultResponseSchema).exactOptional(),
  })
  .meta({ ref: 'DistincResponseSchema' })

export type DistincResponseSchema = z.infer<typeof DistincResponseSchemaSchema>

export const EmbeddedDashboardConfigSchema = z
  .object({ allowed_domains: z.array(z.string()) })
  .meta({ ref: 'EmbeddedDashboardConfig' })

export type EmbeddedDashboardConfig = z.infer<typeof EmbeddedDashboardConfigSchema>

export const User1Schema = z
  .object({
    first_name: z.string().exactOptional(),
    id: z.int().exactOptional(),
    last_name: z.string().exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ ref: 'User1' })

export type User1 = z.infer<typeof User1Schema>

export const EmbeddedDashboardResponseSchemaSchema = z
  .object({
    allowed_domains: z.array(z.string()).exactOptional(),
    changed_by: User1Schema.exactOptional(),
    changed_on: z.iso.datetime({ offset: true }).exactOptional(),
    dashboard_id: z.string().exactOptional(),
    uuid: z.string().exactOptional(),
  })
  .meta({ ref: 'EmbeddedDashboardResponseSchema' })

export type EmbeddedDashboardResponseSchema = z.infer<typeof EmbeddedDashboardResponseSchemaSchema>

export const EmbeddedDashboardRestApiGetSchema = z
  .object({ uuid: z.uuid().exactOptional() })
  .meta({ ref: 'EmbeddedDashboardRestApi.get' })

export type EmbeddedDashboardRestApiGet = z.infer<typeof EmbeddedDashboardRestApiGetSchema>

export const EmbeddedDashboardRestApiGetListSchema = z
  .object({ uuid: z.uuid().exactOptional() })
  .meta({ ref: 'EmbeddedDashboardRestApi.get_list' })

export type EmbeddedDashboardRestApiGetList = z.infer<typeof EmbeddedDashboardRestApiGetListSchema>

export const EmbeddedDashboardRestApiPostSchema = z
  .object({ uuid: z.uuid().exactOptional() })
  .meta({ ref: 'EmbeddedDashboardRestApi.post' })

export type EmbeddedDashboardRestApiPost = z.infer<typeof EmbeddedDashboardRestApiPostSchema>

export const EmbeddedDashboardRestApiPutSchema = z
  .object({ uuid: z.uuid().exactOptional() })
  .meta({ ref: 'EmbeddedDashboardRestApi.put' })

export type EmbeddedDashboardRestApiPut = z.infer<typeof EmbeddedDashboardRestApiPutSchema>

export const EncryptedExtraHintSchemaSchema = z
  .object({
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
  .meta({ ref: 'EncryptedExtraHintSchema' })

export type EncryptedExtraHintSchema = z.infer<typeof EncryptedExtraHintSchemaSchema>

export const EncryptedExtraHintsResponseSchemaSchema = z
  .object({ result: z.array(EncryptedExtraHintSchemaSchema).exactOptional() })
  .meta({ ref: 'EncryptedExtraHintsResponseSchema' })

export type EncryptedExtraHintsResponseSchema = z.infer<
  typeof EncryptedExtraHintsResponseSchemaSchema
>

export const EstimateQueryCostSchemaSchema = z
  .object({
    catalog: z.string().nullable().meta({ description: 'The database catalog' }).exactOptional(),
    database_id: z.int().meta({ description: 'The database id' }),
    schema: z.string().nullable().meta({ description: 'The database schema' }).exactOptional(),
    sql: z.string().meta({ description: 'The SQL query to estimate' }),
    template_params: z
      .object({})
      .meta({ description: 'The SQL query template params' })
      .exactOptional(),
  })
  .meta({ ref: 'EstimateQueryCostSchema' })

export type EstimateQueryCostSchema = z.infer<typeof EstimateQueryCostSchemaSchema>

export const ExecutePayloadSchemaSchema = z
  .object({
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
  .meta({ ref: 'ExecutePayloadSchema' })

export type ExecutePayloadSchema = z.infer<typeof ExecutePayloadSchemaSchema>

export const SliceSchema = z
  .object({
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
    editors: z
      .array(SubjectResponseSchema)
      .meta({ description: 'List of editors' })
      .exactOptional(),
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
  .meta({ ref: 'Slice' })

export type Slice = z.infer<typeof SliceSchema>

export const ExploreContextSchemaSchema = z
  .object({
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
  .meta({ ref: 'ExploreContextSchema' })

export type ExploreContextSchema = z.infer<typeof ExploreContextSchemaSchema>

export const ExplorePermalinkStateSchemaSchema = z
  .object({
    chartState: z
      .object({})
      .nullable()
      .meta({
        description:
          'Chart-level state for stateful tables (column filters, sorting, column order)',
      })
      .exactOptional(),
    formData: z.object({}).meta({ description: 'Chart form data' }),
    urlParams: z
      .array(z.any().nullable().meta({ description: 'URL Parameter key-value pair' }))
      .nullable()
      .meta({ description: 'URL Parameters' })
      .exactOptional(),
  })
  .meta({ ref: 'ExplorePermalinkStateSchema' })

export type ExplorePermalinkStateSchema = z.infer<typeof ExplorePermalinkStateSchemaSchema>

export const FormDataPostSchemaSchema = z
  .object({
    chart_id: z.int().meta({ description: 'The chart ID' }).exactOptional(),
    datasource_id: z.int().meta({ description: 'The datasource ID' }),
    datasource_type: z
      .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
      .meta({ description: 'The datasource type' }),
    form_data: z.string().meta({ description: 'Any type of JSON supported text.' }),
  })
  .meta({ ref: 'FormDataPostSchema' })

export type FormDataPostSchema = z.infer<typeof FormDataPostSchemaSchema>

export const FormDataPutSchemaSchema = z
  .object({
    chart_id: z.int().meta({ description: 'The chart ID' }).exactOptional(),
    datasource_id: z.int().meta({ description: 'The datasource ID' }),
    datasource_type: z
      .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
      .meta({ description: 'The datasource type' }),
    form_data: z.string().meta({ description: 'Any type of JSON supported text.' }),
  })
  .meta({ ref: 'FormDataPutSchema' })

export type FormDataPutSchema = z.infer<typeof FormDataPutSchemaSchema>

export const FormatQueryPayloadSchemaSchema = z
  .object({
    database_id: z.int().nullable().meta({ description: 'The database id' }).exactOptional(),
    engine: z.string().nullable().exactOptional(),
    sql: z.string(),
    template_params: z
      .string()
      .nullable()
      .meta({ description: 'The SQL query template params as JSON string' })
      .exactOptional(),
  })
  .meta({ ref: 'FormatQueryPayloadSchema' })

export type FormatQueryPayloadSchema = z.infer<typeof FormatQueryPayloadSchemaSchema>

export const GetFavStarIdsSchemaSchema = z
  .object({
    result: z
      .array(ChartFavStarResponseResultSchema)
      .meta({ description: 'A list of results for each corresponding chart in the request' })
      .exactOptional(),
  })
  .meta({ ref: 'GetFavStarIdsSchema' })

export type GetFavStarIdsSchema = z.infer<typeof GetFavStarIdsSchemaSchema>

export const GetOrCreateDatasetSchemaSchema = z
  .object({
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
  .meta({ ref: 'GetOrCreateDatasetSchema' })

export type GetOrCreateDatasetSchema = z.infer<typeof GetOrCreateDatasetSchemaSchema>

export const GroupPostSchemaSchema = z
  .object({
    description: z
      .string()
      .min(0)
      .max(512)
      .nullable()
      .meta({ description: 'Group description' })
      .exactOptional(),
    label: z
      .string()
      .min(0)
      .max(150)
      .nullable()
      .meta({ description: 'Group label' })
      .exactOptional(),
    name: z.string().min(1).max(100).meta({ description: 'Group name' }),
    roles: z.array(z.int()).meta({ description: 'Group roles' }).exactOptional(),
    users: z.array(z.int()).meta({ description: 'Group users' }).exactOptional(),
  })
  .meta({ ref: 'GroupPostSchema' })

export type GroupPostSchema = z.infer<typeof GroupPostSchemaSchema>

export const GroupPutSchemaSchema = z
  .object({
    description: z
      .string()
      .min(0)
      .max(512)
      .nullable()
      .meta({ description: 'Group description' })
      .exactOptional(),
    label: z
      .string()
      .min(0)
      .max(150)
      .nullable()
      .meta({ description: 'Group label' })
      .exactOptional(),
    name: z.string().min(1).max(100).meta({ description: 'Group name' }).exactOptional(),
    roles: z.array(z.int()).meta({ description: 'Group roles' }).exactOptional(),
    users: z.array(z.int()).meta({ description: 'Group users' }).exactOptional(),
  })
  .meta({ ref: 'GroupPutSchema' })

export type GroupPutSchema = z.infer<typeof GroupPutSchemaSchema>

export const ResourceSchema = z
  .object({ id: z.string(), type: z.literal('dashboard') })
  .meta({ ref: 'Resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const RlsRuleSchema = z
  .strictObject({ clause: z.string(), dataset: z.int().min(1).exactOptional() })
  .meta({ ref: 'RlsRule' })

export type RlsRule = z.infer<typeof RlsRuleSchema>

export const User2Schema = z
  .object({
    attributes: z.record(z.string(), z.any().nullable()).nullable().exactOptional(),
    first_name: z.string().exactOptional(),
    last_name: z.string().exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ ref: 'User2' })

export type User2 = z.infer<typeof User2Schema>

export const GuestTokenCreateSchema = z
  .object({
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
  .meta({ ref: 'GuestTokenCreate' })

export type GuestTokenCreate = z.infer<typeof GuestTokenCreateSchema>

export const LogRestApiGetUserSchema = z
  .object({
    first_name: z.string().max(64),
    last_name: z.string().max(64),
    username: z.string().max(128),
  })
  .meta({ ref: 'LogRestApi.get.User' })

export type LogRestApiGetUser = z.infer<typeof LogRestApiGetUserSchema>

export const LogRestApiGetSchema = z
  .object({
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
  .meta({ ref: 'LogRestApi.get' })

export type LogRestApiGet = z.infer<typeof LogRestApiGetSchema>

export const LogRestApiGetListUserSchema = z
  .object({
    first_name: z.string().max(64),
    last_name: z.string().max(64),
    username: z.string().max(128),
  })
  .meta({ ref: 'LogRestApi.get_list.User' })

export type LogRestApiGetListUser = z.infer<typeof LogRestApiGetListUserSchema>

export const LogRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'LogRestApi.get_list' })

export type LogRestApiGetList = z.infer<typeof LogRestApiGetListSchema>

export const LogRestApiPostSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'LogRestApi.post' })

export type LogRestApiPost = z.infer<typeof LogRestApiPostSchema>

export const LogRestApiPutSchema = z
  .object({
    action: z.string().max(512).nullable().exactOptional(),
    dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    json: z.string().nullable().exactOptional(),
    user: z.any().nullable().exactOptional(),
  })
  .meta({ ref: 'LogRestApi.put' })

export type LogRestApiPut = z.infer<typeof LogRestApiPutSchema>

export const PartitionMappingPreviewSchemaSchema = z
  .object({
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
  .meta({ ref: 'PartitionMappingPreviewSchema' })

export type PartitionMappingPreviewSchema = z.infer<typeof PartitionMappingPreviewSchemaSchema>

export const PasswordRecoveryRequestSchemaSchema = z
  .object({ email: z.email().min(1).max(320) })
  .meta({ ref: 'PasswordRecoveryRequestSchema' })

export type PasswordRecoveryRequestSchema = z.infer<typeof PasswordRecoveryRequestSchemaSchema>

export const PasswordRecoveryResetSchemaSchema = z
  .object({ password: z.string().min(1), token: z.string().min(1).max(256) })
  .meta({ ref: 'PasswordRecoveryResetSchema' })

export type PasswordRecoveryResetSchema = z.infer<typeof PasswordRecoveryResetSchemaSchema>

export const PermissionApiGetSchema = z
  .object({ id: z.int().exactOptional(), name: z.string().max(100) })
  .meta({ ref: 'PermissionApi.get' })

export type PermissionApiGet = z.infer<typeof PermissionApiGetSchema>

export const PermissionApiGetListSchema = z
  .object({ id: z.int().exactOptional(), name: z.string().max(100) })
  .meta({ ref: 'PermissionApi.get_list' })

export type PermissionApiGetList = z.infer<typeof PermissionApiGetListSchema>

export const PermissionApiPostSchema = z
  .object({ name: z.string().max(100) })
  .meta({ ref: 'PermissionApi.post' })

export type PermissionApiPost = z.infer<typeof PermissionApiPostSchema>

export const PermissionApiPutSchema = z
  .object({ name: z.string().max(100) })
  .meta({ ref: 'PermissionApi.put' })

export type PermissionApiPut = z.infer<typeof PermissionApiPutSchema>

export const QueryResultSchema = z
  .object({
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
  .meta({ ref: 'QueryResult' })

export type QueryResult = z.infer<typeof QueryResultSchema>

export const QueryExecutionResponseSchemaSchema = z
  .object({
    columns: z.array(z.object({})).exactOptional(),
    data: z.array(z.object({})).exactOptional(),
    expanded_columns: z.array(z.object({})).exactOptional(),
    query: QueryResultSchema.exactOptional(),
    query_id: z.int().exactOptional(),
    selected_columns: z.array(z.object({})).exactOptional(),
    status: z.string().exactOptional(),
  })
  .meta({ ref: 'QueryExecutionResponseSchema' })

export type QueryExecutionResponseSchema = z.infer<typeof QueryExecutionResponseSchemaSchema>

export const QueryRestApiGetDatabaseSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'QueryRestApi.get.Database' })

export type QueryRestApiGetDatabase = z.infer<typeof QueryRestApiGetDatabaseSchema>

export const QueryRestApiGetSchema = z
  .object({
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
  .meta({ ref: 'QueryRestApi.get' })

export type QueryRestApiGet = z.infer<typeof QueryRestApiGetSchema>

export const QueryRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'QueryRestApi.get_list' })

export type QueryRestApiGetList = z.infer<typeof QueryRestApiGetListSchema>

export const QueryRestApiPostSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'QueryRestApi.post' })

export type QueryRestApiPost = z.infer<typeof QueryRestApiPostSchema>

export const QueryRestApiPutSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'QueryRestApi.put' })

export type QueryRestApiPut = z.infer<typeof QueryRestApiPutSchema>

export const TablesSchema = z
  .object({
    id: z.int().exactOptional(),
    schema: z.string().exactOptional(),
    table_name: z.string().exactOptional(),
  })
  .meta({ ref: 'Tables' })

export type Tables = z.infer<typeof TablesSchema>

export const RLSRestApiGetSchema = z
  .object({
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
  .meta({ ref: 'RLSRestApi.get' })

export type RLSRestApiGet = z.infer<typeof RLSRestApiGetSchema>

export const RLSRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'RLSRestApi.get_list' })

export type RLSRestApiGetList = z.infer<typeof RLSRestApiGetListSchema>

export const RLSRestApiPostSchema = z
  .object({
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
  .meta({ ref: 'RLSRestApi.post' })

export type RLSRestApiPost = z.infer<typeof RLSRestApiPostSchema>

export const RLSRestApiPutSchema = z
  .object({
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
  .meta({ ref: 'RLSRestApi.put' })

export type RLSRestApiPut = z.infer<typeof RLSRestApiPutSchema>

export const RecentActivitySchema = z
  .object({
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
    time: z
      .number()
      .meta({ description: 'Time of activity, in epoch milliseconds' })
      .exactOptional(),
    time_delta_humanized: z
      .string()
      .meta({ description: 'Human-readable description of how long ago activity took place.' })
      .exactOptional(),
  })
  .meta({ ref: 'RecentActivity' })

export type RecentActivity = z.infer<typeof RecentActivitySchema>

export const RecentActivityResponseSchemaSchema = z
  .object({
    result: z
      .array(RecentActivitySchema)
      .meta({ description: 'A list of recent activity objects' })
      .exactOptional(),
  })
  .meta({ ref: 'RecentActivityResponseSchema' })

export type RecentActivityResponseSchema = z.infer<typeof RecentActivityResponseSchemaSchema>

export const RecentActivitySchemaSchema = z
  .object({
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
    time: z
      .number()
      .meta({ description: 'Time of activity, in epoch milliseconds' })
      .exactOptional(),
    time_delta_humanized: z
      .string()
      .meta({ description: 'Human-readable description of how long ago activity took place.' })
      .exactOptional(),
  })
  .meta({ ref: 'RecentActivitySchema' })

export type RecentActivitySchema = z.infer<typeof RecentActivitySchemaSchema>

export const RelatedResultResponseSchema = z
  .object({
    extra: z
      .object({})
      .meta({ description: 'The extra metadata for related item' })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'The related item string representation' })
      .exactOptional(),
    value: z.int().meta({ description: 'The related item identifier' }).exactOptional(),
  })
  .meta({ ref: 'RelatedResultResponse' })

export type RelatedResultResponse = z.infer<typeof RelatedResultResponseSchema>

export const RelatedResponseSchemaSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of related values' }).exactOptional(),
    result: z.array(RelatedResultResponseSchema).exactOptional(),
  })
  .meta({ ref: 'RelatedResponseSchema' })

export type RelatedResponseSchema = z.infer<typeof RelatedResponseSchemaSchema>

export const ReportConfigImpactedSchemaSchema = z
  .object({
    detail: z
      .string()
      .meta({ description: 'The offending e-mail address or crontab' })
      .exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
    reason: z.string().meta({ description: "Either 'recipient' or 'frequency'" }).exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'ReportConfigImpactedSchema' })

export type ReportConfigImpactedSchema = z.infer<typeof ReportConfigImpactedSchemaSchema>

export const ReportConfigurationSchemaSchema = z
  .object({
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
  .meta({ ref: 'ReportConfigurationSchema' })

export type ReportConfigurationSchema = z.infer<typeof ReportConfigurationSchemaSchema>

export const ReportExecutionLogRestApiGetSchema = z
  .object({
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
  .meta({ ref: 'ReportExecutionLogRestApi.get' })

export type ReportExecutionLogRestApiGet = z.infer<typeof ReportExecutionLogRestApiGetSchema>

export const ReportExecutionLogRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'ReportExecutionLogRestApi.get_list' })

export type ReportExecutionLogRestApiGetList = z.infer<
  typeof ReportExecutionLogRestApiGetListSchema
>

export const ReportExecutionLogRestApiPostSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'ReportExecutionLogRestApi.post' })

export type ReportExecutionLogRestApiPost = z.infer<typeof ReportExecutionLogRestApiPostSchema>

export const ReportExecutionLogRestApiPutSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'ReportExecutionLogRestApi.put' })

export type ReportExecutionLogRestApiPut = z.infer<typeof ReportExecutionLogRestApiPutSchema>

export const ReportRecipientConfigJSONSchema = z
  .object({
    bccTarget: z.string().exactOptional(),
    ccTarget: z.string().exactOptional(),
    target: z.string().exactOptional(),
  })
  .meta({ ref: 'ReportRecipientConfigJSON' })

export type ReportRecipientConfigJSON = z.infer<typeof ReportRecipientConfigJSONSchema>

export const ReportRecipientSchema = z
  .object({
    recipient_config_json: ReportRecipientConfigJSONSchema.exactOptional(),
    type: z
      .enum(['Email', 'Slack', 'SlackV2', 'Webhook', 'Teams'])
      .meta({ description: 'The recipient type, check spec for valid options' }),
  })
  .meta({ ref: 'ReportRecipient' })

export type ReportRecipient = z.infer<typeof ReportRecipientSchema>

export const ReportScheduleRestApiGetSliceSchema = z
  .object({
    id: z.int().exactOptional(),
    slice_name: z.string().max(250).nullable().exactOptional(),
    viz_type: z.string().max(250).nullable().exactOptional(),
  })
  .meta({ ref: 'ReportScheduleRestApi.get.Slice' })

export type ReportScheduleRestApiGetSlice = z.infer<typeof ReportScheduleRestApiGetSliceSchema>

export const ReportScheduleRestApiGetDashboardSchema = z
  .object({
    dashboard_title: z.string().max(500).nullable().exactOptional(),
    id: z.int().exactOptional(),
  })
  .meta({ ref: 'ReportScheduleRestApi.get.Dashboard' })

export type ReportScheduleRestApiGetDashboard = z.infer<
  typeof ReportScheduleRestApiGetDashboardSchema
>

export const ReportScheduleRestApiGetDatabaseSchema = z
  .object({ database_name: z.string().max(250), id: z.int().exactOptional() })
  .meta({ ref: 'ReportScheduleRestApi.get.Database' })

export type ReportScheduleRestApiGetDatabase = z.infer<
  typeof ReportScheduleRestApiGetDatabaseSchema
>

export const ReportScheduleRestApiGetSubjectSchema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'ReportScheduleRestApi.get.Subject' })

export type ReportScheduleRestApiGetSubject = z.infer<typeof ReportScheduleRestApiGetSubjectSchema>

export const ReportScheduleRestApiGetReportRecipientsSchema = z
  .object({
    id: z.int().exactOptional(),
    recipient_config_json: z.string().nullable().exactOptional(),
    type: z.string().max(50),
  })
  .meta({ ref: 'ReportScheduleRestApi.get.ReportRecipients' })

export type ReportScheduleRestApiGetReportRecipients = z.infer<
  typeof ReportScheduleRestApiGetReportRecipientsSchema
>

export const ReportScheduleRestApiGetUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'ReportScheduleRestApi.get.User' })

export type ReportScheduleRestApiGetUser = z.infer<typeof ReportScheduleRestApiGetUserSchema>

export const ReportScheduleRestApiGetUser1Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'ReportScheduleRestApi.get.User1' })

export type ReportScheduleRestApiGetUser1 = z.infer<typeof ReportScheduleRestApiGetUser1Schema>

export const ReportScheduleRestApiGetSchema = z
  .object({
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
  .meta({ ref: 'ReportScheduleRestApi.get' })

export type ReportScheduleRestApiGet = z.infer<typeof ReportScheduleRestApiGetSchema>

export const ReportScheduleRestApiGetListUserSchema = z
  .object({ first_name: z.string().max(64), last_name: z.string().max(64) })
  .meta({ ref: 'ReportScheduleRestApi.get_list.User' })

export type ReportScheduleRestApiGetListUser = z.infer<
  typeof ReportScheduleRestApiGetListUserSchema
>

export const ReportScheduleRestApiGetListUser1Schema = z
  .object({ first_name: z.string().max(64), last_name: z.string().max(64) })
  .meta({ ref: 'ReportScheduleRestApi.get_list.User1' })

export type ReportScheduleRestApiGetListUser1 = z.infer<
  typeof ReportScheduleRestApiGetListUser1Schema
>

export const ReportScheduleRestApiGetListSubjectSchema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'ReportScheduleRestApi.get_list.Subject' })

export type ReportScheduleRestApiGetListSubject = z.infer<
  typeof ReportScheduleRestApiGetListSubjectSchema
>

export const ReportScheduleRestApiGetListReportRecipientsSchema = z
  .object({ id: z.int().exactOptional(), type: z.string().max(50) })
  .meta({ ref: 'ReportScheduleRestApi.get_list.ReportRecipients' })

export type ReportScheduleRestApiGetListReportRecipients = z.infer<
  typeof ReportScheduleRestApiGetListReportRecipientsSchema
>

export const ReportScheduleRestApiGetListUser2Schema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'ReportScheduleRestApi.get_list.User2' })

export type ReportScheduleRestApiGetListUser2 = z.infer<
  typeof ReportScheduleRestApiGetListUser2Schema
>

export const ReportScheduleRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'ReportScheduleRestApi.get_list' })

export type ReportScheduleRestApiGetList = z.infer<typeof ReportScheduleRestApiGetListSchema>

export const ValidatorConfigJSONSchema = z
  .object({
    op: z
      .enum(['<', '<=', '>', '>=', '==', '!='])
      .meta({
        description: 'The operation to compare with a threshold to apply to the SQL output\n',
      })
      .exactOptional(),
    threshold: z.number().exactOptional(),
  })
  .meta({ ref: 'ValidatorConfigJSON' })

export type ValidatorConfigJSON = z.infer<typeof ValidatorConfigJSONSchema>

export const ReportScheduleRestApiPostSchema = z
  .object({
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
  .meta({ ref: 'ReportScheduleRestApi.post' })

export type ReportScheduleRestApiPost = z.infer<typeof ReportScheduleRestApiPostSchema>

export const ReportScheduleRestApiPutSchema = z
  .object({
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
  .meta({ ref: 'ReportScheduleRestApi.put' })

export type ReportScheduleRestApiPut = z.infer<typeof ReportScheduleRestApiPutSchema>

export const RoleGroupPutSchemaSchema = z
  .object({ group_ids: z.array(z.int()).meta({ description: 'List of group ids' }) })
  .meta({ ref: 'RoleGroupPutSchema' })

export type RoleGroupPutSchema = z.infer<typeof RoleGroupPutSchemaSchema>

export const RolePermissionListSchemaSchema = z
  .object({
    id: z.int().exactOptional(),
    permission_name: z.string().exactOptional(),
    view_menu_name: z.string().exactOptional(),
  })
  .meta({ ref: 'RolePermissionListSchema' })

export type RolePermissionListSchema = z.infer<typeof RolePermissionListSchemaSchema>

export const RolePermissionPostSchemaSchema = z
  .object({
    permission_view_menu_ids: z
      .array(z.int())
      .meta({ description: 'List of permission view menu id' }),
  })
  .meta({ ref: 'RolePermissionPostSchema' })

export type RolePermissionPostSchema = z.infer<typeof RolePermissionPostSchemaSchema>

export const RoleResponseSchemaSchema = z
  .object({
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
    permission_ids: z.array(z.int()).exactOptional(),
    user_ids: z.array(z.int()).exactOptional(),
  })
  .meta({ ref: 'RoleResponseSchema' })

export type RoleResponseSchema = z.infer<typeof RoleResponseSchemaSchema>

export const RoleUserPutSchemaSchema = z
  .object({ user_ids: z.array(z.int()).meta({ description: 'List of user ids' }) })
  .meta({ ref: 'RoleUserPutSchema' })

export type RoleUserPutSchema = z.infer<typeof RoleUserPutSchemaSchema>

export const RolesResponseSchemaSchema = z
  .object({
    count: z.int().exactOptional(),
    ids: z.array(z.int()).exactOptional(),
    result: z.array(RoleResponseSchemaSchema).exactOptional(),
  })
  .meta({ ref: 'RolesResponseSchema' })

export type RolesResponseSchema = z.infer<typeof RolesResponseSchemaSchema>

export const SQLLabBootstrapDatabaseSchema = z
  .object({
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
  .meta({ ref: 'SQLLabBootstrapDatabase' })

export type SQLLabBootstrapDatabase = z.infer<typeof SQLLabBootstrapDatabaseSchema>

export const TableSchema = z
  .object({
    database_id: z.int().exactOptional(),
    description: z.string().exactOptional(),
    expanded: z.boolean().exactOptional(),
    id: z.int().exactOptional(),
    schema: z.string().exactOptional(),
    tab_state_id: z.int().exactOptional(),
    table: z.string().exactOptional(),
  })
  .meta({ ref: 'Table' })

export type Table = z.infer<typeof TableSchema>

export const TabStateSchema = z
  .object({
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
  .meta({ ref: 'TabState' })

export type TabState = z.infer<typeof TabStateSchema>

export const SQLLabBootstrapSchemaSchema = z
  .object({
    active_tab: TabStateSchema.exactOptional(),
    databases: z.record(z.string(), SQLLabBootstrapDatabaseSchema).exactOptional(),
    queries: z.record(z.string(), QueryResultSchema).exactOptional(),
    tab_state_ids: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'SQLLabBootstrapSchema' })

export type SQLLabBootstrapSchema = z.infer<typeof SQLLabBootstrapSchemaSchema>

export const SavedQueryRestApiGetUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'SavedQueryRestApi.get.User' })

export type SavedQueryRestApiGetUser = z.infer<typeof SavedQueryRestApiGetUserSchema>

export const SavedQueryRestApiGetUser1Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'SavedQueryRestApi.get.User1' })

export type SavedQueryRestApiGetUser1 = z.infer<typeof SavedQueryRestApiGetUser1Schema>

export const SavedQueryRestApiGetDatabaseSchema = z
  .object({ database_name: z.string().max(250), id: z.int().exactOptional() })
  .meta({ ref: 'SavedQueryRestApi.get.Database' })

export type SavedQueryRestApiGetDatabase = z.infer<typeof SavedQueryRestApiGetDatabaseSchema>

export const SavedQueryRestApiGetSchema = z
  .object({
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
  .meta({ ref: 'SavedQueryRestApi.get' })

export type SavedQueryRestApiGet = z.infer<typeof SavedQueryRestApiGetSchema>

export const SavedQueryRestApiGetListUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'SavedQueryRestApi.get_list.User' })

export type SavedQueryRestApiGetListUser = z.infer<typeof SavedQueryRestApiGetListUserSchema>

export const SavedQueryRestApiGetListUser1Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'SavedQueryRestApi.get_list.User1' })

export type SavedQueryRestApiGetListUser1 = z.infer<typeof SavedQueryRestApiGetListUser1Schema>

export const SavedQueryRestApiGetListDatabaseSchema = z
  .object({ database_name: z.string().max(250), id: z.int().exactOptional() })
  .meta({ ref: 'SavedQueryRestApi.get_list.Database' })

export type SavedQueryRestApiGetListDatabase = z.infer<
  typeof SavedQueryRestApiGetListDatabaseSchema
>

export const SavedQueryRestApiGetListTagSchema = z
  .object({
    id: z.int().exactOptional(),
    name: z.string().max(250).nullable().exactOptional(),
    type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
  })
  .meta({ ref: 'SavedQueryRestApi.get_list.Tag' })

export type SavedQueryRestApiGetListTag = z.infer<typeof SavedQueryRestApiGetListTagSchema>

export const SavedQueryRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'SavedQueryRestApi.get_list' })

export type SavedQueryRestApiGetList = z.infer<typeof SavedQueryRestApiGetListSchema>

export const SavedQueryRestApiPostSchema = z
  .object({
    catalog: z.string().max(256).nullable().exactOptional(),
    db_id: z.any().nullable().default(null).exactOptional(),
    description: z.string().nullable().exactOptional(),
    extra_json: z.string().nullable().exactOptional(),
    label: z.string().max(256).nullable().exactOptional(),
    schema: z.string().max(128).nullable().exactOptional(),
    sql: z.string().nullable().exactOptional(),
    template_parameters: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SavedQueryRestApi.post' })

export type SavedQueryRestApiPost = z.infer<typeof SavedQueryRestApiPostSchema>

export const SavedQueryRestApiPutSchema = z
  .object({
    catalog: z.string().max(256).nullable().exactOptional(),
    db_id: z.any().nullable().default(null).exactOptional(),
    description: z.string().nullable().exactOptional(),
    extra_json: z.string().nullable().exactOptional(),
    label: z.string().max(256).nullable().exactOptional(),
    schema: z.string().max(128).nullable().exactOptional(),
    sql: z.string().nullable().exactOptional(),
    template_parameters: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SavedQueryRestApi.put' })

export type SavedQueryRestApiPut = z.infer<typeof SavedQueryRestApiPutSchema>

export const SchemasResponseSchemaSchema = z
  .object({
    result: z.array(z.string().meta({ description: 'A database schema name' })).exactOptional(),
  })
  .meta({ ref: 'SchemasResponseSchema' })

export type SchemasResponseSchema = z.infer<typeof SchemasResponseSchemaSchema>

export const SelectStarResponseSchemaSchema = z
  .object({ result: z.string().meta({ description: 'SQL select star' }).exactOptional() })
  .meta({ ref: 'SelectStarResponseSchema' })

export type SelectStarResponseSchema = z.infer<typeof SelectStarResponseSchemaSchema>

export const SemanticViewRestApiGetSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'SemanticViewRestApi.get' })

export type SemanticViewRestApiGet = z.infer<typeof SemanticViewRestApiGetSchema>

export const SemanticViewRestApiGetListSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'SemanticViewRestApi.get_list' })

export type SemanticViewRestApiGetList = z.infer<typeof SemanticViewRestApiGetListSchema>

export const SemanticViewRestApiPostSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'SemanticViewRestApi.post' })

export type SemanticViewRestApiPost = z.infer<typeof SemanticViewRestApiPostSchema>

export const SemanticViewRestApiPutSchema = z
  .object({
    cache_timeout: z.int().nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SemanticViewRestApi.put' })

export type SemanticViewRestApiPut = z.infer<typeof SemanticViewRestApiPutSchema>

export const SqlLabPermalinkSchemaSchema = z
  .object({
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
  .meta({ ref: 'SqlLabPermalinkSchema' })

export type SqlLabPermalinkSchema = z.infer<typeof SqlLabPermalinkSchemaSchema>

export const StopQuerySchemaSchema = z
  .object({ client_id: z.string() })
  .meta({ ref: 'StopQuerySchema' })

export type StopQuerySchema = z.infer<typeof StopQuerySchemaSchema>

export const SubjectRestApiGetUser1Schema = z
  .object({ first_name: z.string().max(64), last_name: z.string().max(64) })
  .meta({ ref: 'SubjectRestApi.get.User1' })

export type SubjectRestApiGetUser1 = z.infer<typeof SubjectRestApiGetUser1Schema>

export const SubjectRestApiGetGroupSchema = z
  .object({
    description: z.string().max(512).nullable().exactOptional(),
    id: z.int().exactOptional(),
    label: z.string().max(150).nullable().exactOptional(),
    name: z.string().max(100),
  })
  .meta({ ref: 'SubjectRestApi.get.Group' })

export type SubjectRestApiGetGroup = z.infer<typeof SubjectRestApiGetGroupSchema>

export const SubjectRestApiGetRoleSchema = z
  .object({ id: z.int().exactOptional(), name: z.string().max(64) })
  .meta({ ref: 'SubjectRestApi.get.Role' })

export type SubjectRestApiGetRole = z.infer<typeof SubjectRestApiGetRoleSchema>

export const SubjectRestApiGetUserSchema = z
  .object({
    active: z.boolean().nullable().exactOptional(),
    email: z.string().max(320),
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
    username: z.string().max(128),
  })
  .meta({ ref: 'SubjectRestApi.get.User' })

export type SubjectRestApiGetUser = z.infer<typeof SubjectRestApiGetUserSchema>

export const SubjectRestApiGetSchema = z
  .object({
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
  .meta({ ref: 'SubjectRestApi.get' })

export type SubjectRestApiGet = z.infer<typeof SubjectRestApiGetSchema>

export const SubjectRestApiGetListUserSchema = z
  .object({ first_name: z.string().max(64), last_name: z.string().max(64) })
  .meta({ ref: 'SubjectRestApi.get_list.User' })

export type SubjectRestApiGetListUser = z.infer<typeof SubjectRestApiGetListUserSchema>

export const SubjectRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'SubjectRestApi.get_list' })

export type SubjectRestApiGetList = z.infer<typeof SubjectRestApiGetListSchema>

export const SubjectRestApiPostSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'SubjectRestApi.post' })

export type SubjectRestApiPost = z.infer<typeof SubjectRestApiPostSchema>

export const SubjectRestApiPutSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'SubjectRestApi.put' })

export type SubjectRestApiPut = z.infer<typeof SubjectRestApiPutSchema>

export const SupersetGroupApiGetRoleSchema = z
  .object({ id: z.int().exactOptional(), name: z.string().max(64) })
  .meta({ ref: 'SupersetGroupApi.get.Role' })

export type SupersetGroupApiGetRole = z.infer<typeof SupersetGroupApiGetRoleSchema>

export const SupersetGroupApiGetUserSchema = z
  .object({ id: z.int().exactOptional(), username: z.string().max(128) })
  .meta({ ref: 'SupersetGroupApi.get.User' })

export type SupersetGroupApiGetUser = z.infer<typeof SupersetGroupApiGetUserSchema>

export const SupersetGroupApiGetSchema = z
  .object({
    description: z.string().max(512).nullable().exactOptional(),
    id: z.int().exactOptional(),
    label: z.string().max(150).nullable().exactOptional(),
    name: z.string().max(100),
    roles: z.array(SupersetGroupApiGetRoleSchema).exactOptional(),
    users: z.array(SupersetGroupApiGetUserSchema).exactOptional(),
  })
  .meta({ ref: 'SupersetGroupApi.get' })

export type SupersetGroupApiGet = z.infer<typeof SupersetGroupApiGetSchema>

export const SupersetGroupApiGetListRoleSchema = z
  .object({ id: z.int().exactOptional(), name: z.string().max(64) })
  .meta({ ref: 'SupersetGroupApi.get_list.Role' })

export type SupersetGroupApiGetListRole = z.infer<typeof SupersetGroupApiGetListRoleSchema>

export const SupersetGroupApiGetListUserSchema = z
  .object({ id: z.int().exactOptional(), username: z.string().max(128) })
  .meta({ ref: 'SupersetGroupApi.get_list.User' })

export type SupersetGroupApiGetListUser = z.infer<typeof SupersetGroupApiGetListUserSchema>

export const SupersetGroupApiGetListSchema = z
  .object({
    description: z.string().max(512).nullable().exactOptional(),
    id: z.int().exactOptional(),
    label: z.string().max(150).nullable().exactOptional(),
    name: z.string().max(100),
    roles: z.array(SupersetGroupApiGetListRoleSchema).exactOptional(),
    users: z.array(SupersetGroupApiGetListUserSchema).exactOptional(),
  })
  .meta({ ref: 'SupersetGroupApi.get_list' })

export type SupersetGroupApiGetList = z.infer<typeof SupersetGroupApiGetListSchema>

export const SupersetGroupApiPostSchema = z
  .object({
    description: z
      .string()
      .min(0)
      .max(512)
      .nullable()
      .meta({ description: 'Group description' })
      .exactOptional(),
    label: z
      .string()
      .min(0)
      .max(150)
      .nullable()
      .meta({ description: 'Group label' })
      .exactOptional(),
    name: z.string().min(1).max(100).meta({ description: 'Group name' }),
    roles: z.array(z.int()).meta({ description: 'Group roles' }).exactOptional(),
    users: z.array(z.int()).meta({ description: 'Group users' }).exactOptional(),
  })
  .meta({ ref: 'SupersetGroupApi.post' })

export type SupersetGroupApiPost = z.infer<typeof SupersetGroupApiPostSchema>

export const SupersetGroupApiPutSchema = z
  .object({
    description: z
      .string()
      .min(0)
      .max(512)
      .nullable()
      .meta({ description: 'Group description' })
      .exactOptional(),
    label: z
      .string()
      .min(0)
      .max(150)
      .nullable()
      .meta({ description: 'Group label' })
      .exactOptional(),
    name: z.string().min(1).max(100).meta({ description: 'Group name' }).exactOptional(),
    roles: z.array(z.int()).meta({ description: 'Group roles' }).exactOptional(),
    users: z.array(z.int()).meta({ description: 'Group users' }).exactOptional(),
  })
  .meta({ ref: 'SupersetGroupApi.put' })

export type SupersetGroupApiPut = z.infer<typeof SupersetGroupApiPutSchema>

export const SupersetPermissionViewMenuApiGetPermissionSchema = z
  .object({ name: z.string().max(100) })
  .meta({ ref: 'SupersetPermissionViewMenuApi.get.Permission' })

export type SupersetPermissionViewMenuApiGetPermission = z.infer<
  typeof SupersetPermissionViewMenuApiGetPermissionSchema
>

export const SupersetPermissionViewMenuApiGetViewMenuSchema = z
  .object({ name: z.string().max(250) })
  .meta({ ref: 'SupersetPermissionViewMenuApi.get.ViewMenu' })

export type SupersetPermissionViewMenuApiGetViewMenu = z.infer<
  typeof SupersetPermissionViewMenuApiGetViewMenuSchema
>

export const SupersetPermissionViewMenuApiGetSchema = z
  .object({
    id: z.int().exactOptional(),
    permission: SupersetPermissionViewMenuApiGetPermissionSchema,
    view_menu: SupersetPermissionViewMenuApiGetViewMenuSchema,
  })
  .meta({ ref: 'SupersetPermissionViewMenuApi.get' })

export type SupersetPermissionViewMenuApiGet = z.infer<
  typeof SupersetPermissionViewMenuApiGetSchema
>

export const SupersetPermissionViewMenuApiGetListPermissionSchema = z
  .object({ name: z.string().max(100) })
  .meta({ ref: 'SupersetPermissionViewMenuApi.get_list.Permission' })

export type SupersetPermissionViewMenuApiGetListPermission = z.infer<
  typeof SupersetPermissionViewMenuApiGetListPermissionSchema
>

export const SupersetPermissionViewMenuApiGetListViewMenuSchema = z
  .object({ name: z.string().max(250) })
  .meta({ ref: 'SupersetPermissionViewMenuApi.get_list.ViewMenu' })

export type SupersetPermissionViewMenuApiGetListViewMenu = z.infer<
  typeof SupersetPermissionViewMenuApiGetListViewMenuSchema
>

export const SupersetPermissionViewMenuApiGetListSchema = z
  .object({
    id: z.int().exactOptional(),
    permission: SupersetPermissionViewMenuApiGetListPermissionSchema,
    view_menu: SupersetPermissionViewMenuApiGetListViewMenuSchema,
  })
  .meta({ ref: 'SupersetPermissionViewMenuApi.get_list' })

export type SupersetPermissionViewMenuApiGetList = z.infer<
  typeof SupersetPermissionViewMenuApiGetListSchema
>

export const SupersetPermissionViewMenuApiPostSchema = z
  .object({
    permission_id: z.any().nullable().default(null).exactOptional(),
    view_menu_id: z.any().nullable().default(null).exactOptional(),
  })
  .meta({ ref: 'SupersetPermissionViewMenuApi.post' })

export type SupersetPermissionViewMenuApiPost = z.infer<
  typeof SupersetPermissionViewMenuApiPostSchema
>

export const SupersetPermissionViewMenuApiPutSchema = z
  .object({
    permission_id: z.any().nullable().default(null).exactOptional(),
    view_menu_id: z.any().nullable().default(null).exactOptional(),
  })
  .meta({ ref: 'SupersetPermissionViewMenuApi.put' })

export type SupersetPermissionViewMenuApiPut = z.infer<
  typeof SupersetPermissionViewMenuApiPutSchema
>

export const SupersetRoleApiGetSchema = z
  .object({ id: z.int().exactOptional(), name: z.string().max(64) })
  .meta({ ref: 'SupersetRoleApi.get' })

export type SupersetRoleApiGet = z.infer<typeof SupersetRoleApiGetSchema>

export const SupersetRoleApiGetListSchema = z
  .object({ id: z.int().exactOptional(), name: z.string().max(64) })
  .meta({ ref: 'SupersetRoleApi.get_list' })

export type SupersetRoleApiGetList = z.infer<typeof SupersetRoleApiGetListSchema>

export const SupersetRoleApiPostSchema = z
  .object({ name: z.string().max(64) })
  .meta({ ref: 'SupersetRoleApi.post' })

export type SupersetRoleApiPost = z.infer<typeof SupersetRoleApiPostSchema>

export const SupersetRoleApiPutSchema = z
  .object({ name: z.string().max(64) })
  .meta({ ref: 'SupersetRoleApi.put' })

export type SupersetRoleApiPut = z.infer<typeof SupersetRoleApiPutSchema>

export const SupersetUserApiGetUser1Schema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'SupersetUserApi.get.User1' })

export type SupersetUserApiGetUser1 = z.infer<typeof SupersetUserApiGetUser1Schema>

export const SupersetUserApiGetUserSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'SupersetUserApi.get.User' })

export type SupersetUserApiGetUser = z.infer<typeof SupersetUserApiGetUserSchema>

export const SupersetUserApiGetGroupSchema = z
  .object({
    description: z.string().max(512).nullable().exactOptional(),
    id: z.int().exactOptional(),
    label: z.string().max(150).nullable().exactOptional(),
    name: z.string().max(100),
  })
  .meta({ ref: 'SupersetUserApi.get.Group' })

export type SupersetUserApiGetGroup = z.infer<typeof SupersetUserApiGetGroupSchema>

export const SupersetUserApiGetRoleSchema = z
  .object({ id: z.int().exactOptional(), name: z.string().max(64) })
  .meta({ ref: 'SupersetUserApi.get.Role' })

export type SupersetUserApiGetRole = z.infer<typeof SupersetUserApiGetRoleSchema>

export const SupersetUserApiGetSchema = z
  .object({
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
  .meta({ ref: 'SupersetUserApi.get' })

export type SupersetUserApiGet = z.infer<typeof SupersetUserApiGetSchema>

export const SupersetUserApiGetListUser1Schema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'SupersetUserApi.get_list.User1' })

export type SupersetUserApiGetListUser1 = z.infer<typeof SupersetUserApiGetListUser1Schema>

export const SupersetUserApiGetListUserSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'SupersetUserApi.get_list.User' })

export type SupersetUserApiGetListUser = z.infer<typeof SupersetUserApiGetListUserSchema>

export const SupersetUserApiGetListGroupSchema = z
  .object({
    description: z.string().max(512).nullable().exactOptional(),
    id: z.int().exactOptional(),
    label: z.string().max(150).nullable().exactOptional(),
    name: z.string().max(100),
  })
  .meta({ ref: 'SupersetUserApi.get_list.Group' })

export type SupersetUserApiGetListGroup = z.infer<typeof SupersetUserApiGetListGroupSchema>

export const SupersetUserApiGetListRoleSchema = z
  .object({ id: z.int().exactOptional(), name: z.string().max(64) })
  .meta({ ref: 'SupersetUserApi.get_list.Role' })

export type SupersetUserApiGetListRole = z.infer<typeof SupersetUserApiGetListRoleSchema>

export const SupersetUserApiGetListSchema = z
  .object({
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
  .meta({ ref: 'SupersetUserApi.get_list' })

export type SupersetUserApiGetList = z.infer<typeof SupersetUserApiGetListSchema>

export const SupersetUserApiPostSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          "Is user active?It's not a good policy to remove a user, just make it inactive",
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
  .meta({ ref: 'SupersetUserApi.post' })

export type SupersetUserApiPost = z.infer<typeof SupersetUserApiPostSchema>

export const SupersetUserApiPutSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          "Is user active?It's not a good policy to remove a user, just make it inactive",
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
    username: z
      .string()
      .min(1)
      .max(250)
      .meta({ description: "The user's username" })
      .exactOptional(),
  })
  .meta({ ref: 'SupersetUserApi.put' })

export type SupersetUserApiPut = z.infer<typeof SupersetUserApiPutSchema>

type TabType = { children?: TabType[]; parents?: string[]; title?: string; value?: string }

export const TabSchema: z.ZodType<TabType> = z
  .object({
    children: z.array(z.lazy(() => TabSchema)).exactOptional(),
    parents: z.array(z.string()).exactOptional(),
    title: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'Tab' })

export type Tab = z.infer<typeof TabSchema>

export const TableExtraMetadataResponseSchemaSchema = z
  .object({
    clustering: z.object({}).exactOptional(),
    metadata: z.object({}).exactOptional(),
    partitions: z.object({}).exactOptional(),
  })
  .meta({ ref: 'TableExtraMetadataResponseSchema' })

export type TableExtraMetadataResponseSchema = z.infer<
  typeof TableExtraMetadataResponseSchemaSchema
>

export const TableMetadataColumnsResponseSchema = z
  .object({
    duplicates_constraint: z.string().exactOptional(),
    keys: z.array(z.string()).meta({ description: '' }).exactOptional(),
    longType: z
      .string()
      .meta({ description: 'The actual backend long type for the column' })
      .exactOptional(),
    name: z.string().meta({ description: 'The column name' }).exactOptional(),
    type: z.string().meta({ description: 'The column type' }).exactOptional(),
  })
  .meta({ ref: 'TableMetadataColumnsResponse' })

export type TableMetadataColumnsResponse = z.infer<typeof TableMetadataColumnsResponseSchema>

export const TableMetadataOptionsResponseSchema = z
  .object({
    deferrable: z.boolean().exactOptional(),
    initially: z.boolean().exactOptional(),
    match: z.boolean().exactOptional(),
    ondelete: z.boolean().exactOptional(),
    onupdate: z.boolean().exactOptional(),
  })
  .meta({ ref: 'TableMetadataOptionsResponse' })

export type TableMetadataOptionsResponse = z.infer<typeof TableMetadataOptionsResponseSchema>

export const TableMetadataForeignKeysIndexesResponseSchema = z
  .object({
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
  .meta({ ref: 'TableMetadataForeignKeysIndexesResponse' })

export type TableMetadataForeignKeysIndexesResponse = z.infer<
  typeof TableMetadataForeignKeysIndexesResponseSchema
>

export const TableMetadataPrimaryKeyResponseSchema = z
  .object({
    column_names: z
      .array(
        z.string().meta({ description: 'A list of column names that compose the primary key' }),
      )
      .exactOptional(),
    name: z.string().meta({ description: 'The primary key index name' }).exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'TableMetadataPrimaryKeyResponse' })

export type TableMetadataPrimaryKeyResponse = z.infer<typeof TableMetadataPrimaryKeyResponseSchema>

export const TableMetadataResponseSchemaSchema = z
  .object({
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
  .meta({ ref: 'TableMetadataResponseSchema' })

export type TableMetadataResponseSchema = z.infer<typeof TableMetadataResponseSchemaSchema>

export const TabsPayloadSchemaSchema = z
  .object({
    all_tabs: z.record(z.string(), z.string()).exactOptional(),
    tab_tree: z.array(TabSchema).exactOptional(),
  })
  .meta({ ref: 'TabsPayloadSchema' })

export type TabsPayloadSchema = z.infer<typeof TabsPayloadSchemaSchema>

export const TagGetResponseSchemaSchema = z
  .object({
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'TagGetResponseSchema' })

export type TagGetResponseSchema = z.infer<typeof TagGetResponseSchemaSchema>

export const TagObjectSchema = z
  .object({
    description: z.string().nullable().exactOptional(),
    name: z.string().min(1).exactOptional(),
    objects_to_tag: z.array(z.any()).meta({ description: 'Objects to tag' }).exactOptional(),
  })
  .meta({ ref: 'TagObject' })

export type TagObject = z.infer<typeof TagObjectSchema>

export const TagPostBulkResponseObjectSchema = z
  .object({
    objects_skipped: z.array(z.any()).meta({ description: 'Objects to tag' }).exactOptional(),
    objects_tagged: z.array(z.any()).meta({ description: 'Objects to tag' }).exactOptional(),
  })
  .meta({ ref: 'TagPostBulkResponseObject' })

export type TagPostBulkResponseObject = z.infer<typeof TagPostBulkResponseObjectSchema>

export const TagPostBulkResponseSchemaSchema = z
  .object({ result: TagPostBulkResponseObjectSchema.exactOptional() })
  .meta({ ref: 'TagPostBulkResponseSchema' })

export type TagPostBulkResponseSchema = z.infer<typeof TagPostBulkResponseSchemaSchema>

export const TagPostBulkSchemaSchema = z
  .object({ tags: z.array(TagObjectSchema).exactOptional() })
  .meta({ ref: 'TagPostBulkSchema' })

export type TagPostBulkSchema = z.infer<typeof TagPostBulkSchemaSchema>

export const TagRestApiGetUserSchema = z
  .object({ first_name: z.string().max(64), last_name: z.string().max(64) })
  .meta({ ref: 'TagRestApi.get.User' })

export type TagRestApiGetUser = z.infer<typeof TagRestApiGetUserSchema>

export const TagRestApiGetUser1Schema = z
  .object({ first_name: z.string().max(64), last_name: z.string().max(64) })
  .meta({ ref: 'TagRestApi.get.User1' })

export type TagRestApiGetUser1 = z.infer<typeof TagRestApiGetUser1Schema>

export const TagRestApiGetSchema = z
  .object({
    changed_by: TagRestApiGetUserSchema.exactOptional(),
    changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
    created_by: TagRestApiGetUser1Schema.exactOptional(),
    created_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
    description: z.string().nullable().exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().max(250).nullable().exactOptional(),
    type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
  })
  .meta({ ref: 'TagRestApi.get' })

export type TagRestApiGet = z.infer<typeof TagRestApiGetSchema>

export const TagRestApiGetListUserSchema = z
  .object({ first_name: z.string().max(64), last_name: z.string().max(64) })
  .meta({ ref: 'TagRestApi.get_list.User' })

export type TagRestApiGetListUser = z.infer<typeof TagRestApiGetListUserSchema>

export const TagRestApiGetListUser1Schema = z
  .object({ first_name: z.string().max(64), last_name: z.string().max(64) })
  .meta({ ref: 'TagRestApi.get_list.User1' })

export type TagRestApiGetListUser1 = z.infer<typeof TagRestApiGetListUser1Schema>

export const TagRestApiGetListSchema = z
  .object({
    changed_by: TagRestApiGetListUserSchema.exactOptional(),
    changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
    created_by: TagRestApiGetListUser1Schema.exactOptional(),
    created_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
    description: z.string().nullable().exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().max(250).nullable().exactOptional(),
    type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
  })
  .meta({ ref: 'TagRestApi.get_list' })

export type TagRestApiGetList = z.infer<typeof TagRestApiGetListSchema>

export const TagRestApiPostSchema = z
  .object({
    description: z.string().nullable().exactOptional(),
    name: z.string().min(1).exactOptional(),
    objects_to_tag: z.array(z.any()).meta({ description: 'Objects to tag' }).exactOptional(),
  })
  .meta({ ref: 'TagRestApi.post' })

export type TagRestApiPost = z.infer<typeof TagRestApiPostSchema>

export const TagRestApiPutSchema = z
  .object({
    description: z.string().nullable().exactOptional(),
    name: z.string().min(1).exactOptional(),
    objects_to_tag: z.array(z.any()).meta({ description: 'Objects to tag' }).exactOptional(),
  })
  .meta({ ref: 'TagRestApi.put' })

export type TagRestApiPut = z.infer<typeof TagRestApiPutSchema>

export const TaggedObjectEntityResponseSchemaSchema = z
  .object({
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
  .meta({ ref: 'TaggedObjectEntityResponseSchema' })

export type TaggedObjectEntityResponseSchema = z.infer<
  typeof TaggedObjectEntityResponseSchemaSchema
>

export const TemporaryCachePostSchemaSchema = z
  .object({ value: z.string().meta({ description: 'Any type of JSON supported text.' }) })
  .meta({ ref: 'TemporaryCachePostSchema' })

export type TemporaryCachePostSchema = z.infer<typeof TemporaryCachePostSchemaSchema>

export const TemporaryCachePutSchemaSchema = z
  .object({ value: z.string().meta({ description: 'Any type of JSON supported text.' }) })
  .meta({ ref: 'TemporaryCachePutSchema' })

export type TemporaryCachePutSchema = z.infer<typeof TemporaryCachePutSchemaSchema>

export const ThemeRestApiGetUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'ThemeRestApi.get.User' })

export type ThemeRestApiGetUser = z.infer<typeof ThemeRestApiGetUserSchema>

export const ThemeRestApiGetUser1Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'ThemeRestApi.get.User1' })

export type ThemeRestApiGetUser1 = z.infer<typeof ThemeRestApiGetUser1Schema>

export const ThemeRestApiGetSubjectSchema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'ThemeRestApi.get.Subject' })

export type ThemeRestApiGetSubject = z.infer<typeof ThemeRestApiGetSubjectSchema>

export const ThemeRestApiGetSchema = z
  .object({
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
  .meta({ ref: 'ThemeRestApi.get' })

export type ThemeRestApiGet = z.infer<typeof ThemeRestApiGetSchema>

export const ThemeRestApiGetListUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'ThemeRestApi.get_list.User' })

export type ThemeRestApiGetListUser = z.infer<typeof ThemeRestApiGetListUserSchema>

export const ThemeRestApiGetListUser1Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'ThemeRestApi.get_list.User1' })

export type ThemeRestApiGetListUser1 = z.infer<typeof ThemeRestApiGetListUser1Schema>

export const ThemeRestApiGetListSubjectSchema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'ThemeRestApi.get_list.Subject' })

export type ThemeRestApiGetListSubject = z.infer<typeof ThemeRestApiGetListSubjectSchema>

export const ThemeRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'ThemeRestApi.get_list' })

export type ThemeRestApiGetList = z.infer<typeof ThemeRestApiGetListSchema>

export const ThemeRestApiPostSchema = z
  .object({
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
  .meta({ ref: 'ThemeRestApi.post' })

export type ThemeRestApiPost = z.infer<typeof ThemeRestApiPostSchema>

export const ThemeRestApiPutSchema = z
  .object({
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
  .meta({ ref: 'ThemeRestApi.put' })

export type ThemeRestApiPut = z.infer<typeof ThemeRestApiPutSchema>

export const UploadFileMetadataItemSchema = z
  .object({
    column_names: z
      .array(z.string())
      .meta({ description: 'A list of columns names in the sheet' })
      .exactOptional(),
    sheet_name: z.string().meta({ description: 'The name of the sheet' }).exactOptional(),
  })
  .meta({ ref: 'UploadFileMetadataItem' })

export type UploadFileMetadataItem = z.infer<typeof UploadFileMetadataItemSchema>

export const UploadFileMetadataSchema = z
  .object({ items: z.array(UploadFileMetadataItemSchema).exactOptional() })
  .meta({ ref: 'UploadFileMetadata' })

export type UploadFileMetadata = z.infer<typeof UploadFileMetadataSchema>

export const UploadFileMetadataPostSchemaSchema = z
  .object({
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
  .meta({ ref: 'UploadFileMetadataPostSchema' })

export type UploadFileMetadataPostSchema = z.infer<typeof UploadFileMetadataPostSchemaSchema>

export const UploadPostSchemaSchema = z
  .object({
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
  .meta({ ref: 'UploadPostSchema' })

export type UploadPostSchema = z.infer<typeof UploadPostSchemaSchema>

export const UserGroupSchema = z
  .object({ id: z.int().exactOptional(), name: z.string().exactOptional() })
  .meta({ ref: 'UserGroup' })

export type UserGroup = z.infer<typeof UserGroupSchema>

export const UserRegistrationsRestAPIGetSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'UserRegistrationsRestAPI.get' })

export type UserRegistrationsRestAPIGet = z.infer<typeof UserRegistrationsRestAPIGetSchema>

export const UserRegistrationsRestAPIGetListSchema = z
  .object({
    email: z.string().max(320),
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
    registration_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    username: z.string().max(128),
  })
  .meta({ ref: 'UserRegistrationsRestAPI.get_list' })

export type UserRegistrationsRestAPIGetList = z.infer<typeof UserRegistrationsRestAPIGetListSchema>

export const UserRegistrationsRestAPIPostSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'UserRegistrationsRestAPI.post' })

export type UserRegistrationsRestAPIPost = z.infer<typeof UserRegistrationsRestAPIPostSchema>

export const UserRegistrationsRestAPIPutSchema = z
  .object({ id: z.int().exactOptional() })
  .meta({ ref: 'UserRegistrationsRestAPI.put' })

export type UserRegistrationsRestAPIPut = z.infer<typeof UserRegistrationsRestAPIPutSchema>

export const UserResponseSchemaSchema = z
  .object({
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
  .meta({ ref: 'UserResponseSchema' })

export type UserResponseSchema = z.infer<typeof UserResponseSchemaSchema>

export const ValidateSQLRequestSchema = z
  .object({
    catalog: z.string().nullable().exactOptional(),
    schema: z.string().nullable().exactOptional(),
    sql: z.string().meta({ description: 'SQL statement to validate' }),
    template_params: z.object({}).nullable().exactOptional(),
  })
  .meta({ ref: 'ValidateSQLRequest' })

export type ValidateSQLRequest = z.infer<typeof ValidateSQLRequestSchema>

export const ValidateSQLResponseSchema = z
  .object({
    end_column: z.int().exactOptional(),
    line_number: z.int().exactOptional(),
    message: z.string().exactOptional(),
    start_column: z.int().exactOptional(),
  })
  .meta({ ref: 'ValidateSQLResponse' })

export type ValidateSQLResponse = z.infer<typeof ValidateSQLResponseSchema>

export const VersionChangeRecordSchema = z
  .object({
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
  .meta({ ref: 'VersionChangeRecord' })

export type VersionChangeRecord = z.infer<typeof VersionChangeRecordSchema>

export const VersionChangedBySchema = z
  .object({
    first_name: z.string().exactOptional(),
    id: z.int().exactOptional(),
    last_name: z.string().exactOptional(),
  })
  .meta({ ref: 'VersionChangedBy' })

export type VersionChangedBy = z.infer<typeof VersionChangedBySchema>

export const VersionListItemSchemaSchema = z
  .object({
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
  .meta({ ref: 'VersionListItemSchema' })

export type VersionListItemSchema = z.infer<typeof VersionListItemSchemaSchema>

export const ViewMenuApiGetSchema = z
  .object({ id: z.int().exactOptional(), name: z.string().max(250) })
  .meta({ ref: 'ViewMenuApi.get' })

export type ViewMenuApiGet = z.infer<typeof ViewMenuApiGetSchema>

export const ViewMenuApiGetListSchema = z
  .object({ id: z.int().exactOptional(), name: z.string().max(250) })
  .meta({ ref: 'ViewMenuApi.get_list' })

export type ViewMenuApiGetList = z.infer<typeof ViewMenuApiGetListSchema>

export const ViewMenuApiPostSchema = z
  .object({ name: z.string().max(250) })
  .meta({ ref: 'ViewMenuApi.post' })

export type ViewMenuApiPost = z.infer<typeof ViewMenuApiPostSchema>

export const ViewMenuApiPutSchema = z
  .object({ name: z.string().max(250) })
  .meta({ ref: 'ViewMenuApi.put' })

export type ViewMenuApiPut = z.infer<typeof ViewMenuApiPutSchema>

export const WidgetRestApiGetUser1Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'WidgetRestApi.get.User1' })

export type WidgetRestApiGetUser1 = z.infer<typeof WidgetRestApiGetUser1Schema>

export const WidgetRestApiGetUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'WidgetRestApi.get.User' })

export type WidgetRestApiGetUser = z.infer<typeof WidgetRestApiGetUserSchema>

export const WidgetRestApiGetSubjectSchema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'WidgetRestApi.get.Subject' })

export type WidgetRestApiGetSubject = z.infer<typeof WidgetRestApiGetSubjectSchema>

export const WidgetRestApiGetSubject1Schema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'WidgetRestApi.get.Subject1' })

export type WidgetRestApiGetSubject1 = z.infer<typeof WidgetRestApiGetSubject1Schema>

export const WidgetRestApiGetSchema = z
  .object({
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
  .meta({ ref: 'WidgetRestApi.get' })

export type WidgetRestApiGet = z.infer<typeof WidgetRestApiGetSchema>

export const WidgetRestApiGetListUser1Schema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'WidgetRestApi.get_list.User1' })

export type WidgetRestApiGetListUser1 = z.infer<typeof WidgetRestApiGetListUser1Schema>

export const WidgetRestApiGetListUserSchema = z
  .object({
    first_name: z.string().max(64),
    id: z.int().exactOptional(),
    last_name: z.string().max(64),
  })
  .meta({ ref: 'WidgetRestApi.get_list.User' })

export type WidgetRestApiGetListUser = z.infer<typeof WidgetRestApiGetListUserSchema>

export const WidgetRestApiGetListSubjectSchema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'WidgetRestApi.get_list.Subject' })

export type WidgetRestApiGetListSubject = z.infer<typeof WidgetRestApiGetListSubjectSchema>

export const WidgetRestApiGetListSubject1Schema = z
  .object({ id: z.int().exactOptional(), label: z.string().max(255), type: z.int() })
  .meta({ ref: 'WidgetRestApi.get_list.Subject1' })

export type WidgetRestApiGetListSubject1 = z.infer<typeof WidgetRestApiGetListSubject1Schema>

export const WidgetRestApiGetListSchema = z
  .object({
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
  .meta({ ref: 'WidgetRestApi.get_list' })

export type WidgetRestApiGetList = z.infer<typeof WidgetRestApiGetListSchema>

export const WidgetRestApiPostSchema = z
  .object({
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
  .meta({ ref: 'WidgetRestApi.post' })

export type WidgetRestApiPost = z.infer<typeof WidgetRestApiPostSchema>

export const WidgetRestApiPutSchema = z
  .object({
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
  .meta({ ref: 'WidgetRestApi.put' })

export type WidgetRestApiPut = z.infer<typeof WidgetRestApiPutSchema>

export const AdvancedDataTypeConvertSchemaSchema = z
  .object({ type: z.string().default('port'), values: z.array(z.any().default('http')).min(1) })
  .meta({ ref: 'advanced_data_type_convert_schema' })

export type AdvancedDataTypeConvertSchema = z.infer<typeof AdvancedDataTypeConvertSchemaSchema>

export const ChartGetListSchemaSchema = z
  .object({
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
  .meta({ ref: 'chart_get_list_schema' })

export type ChartGetListSchema = z.infer<typeof ChartGetListSchemaSchema>

export const DatabaseCatalogsQuerySchemaSchema = z
  .object({ force: z.boolean().exactOptional() })
  .meta({ ref: 'database_catalogs_query_schema' })

export type DatabaseCatalogsQuerySchema = z.infer<typeof DatabaseCatalogsQuerySchemaSchema>

export const DatabaseSchemasQuerySchemaSchema = z
  .object({
    catalog: z.string().exactOptional(),
    force: z.boolean().exactOptional(),
    upload_allowed: z.boolean().exactOptional(),
  })
  .meta({ ref: 'database_schemas_query_schema' })

export type DatabaseSchemasQuerySchema = z.infer<typeof DatabaseSchemasQuerySchemaSchema>

export const DatabaseTablesQuerySchemaSchema = z
  .object({
    catalog_name: z.string().exactOptional(),
    force: z.boolean().exactOptional(),
    schema_name: z.string(),
  })
  .meta({ ref: 'database_tables_query_schema' })

export type DatabaseTablesQuerySchema = z.infer<typeof DatabaseTablesQuerySchemaSchema>

export const DeleteTagsSchemaSchema = z.array(z.string()).meta({ ref: 'delete_tags_schema' })

export type DeleteTagsSchema = z.infer<typeof DeleteTagsSchemaSchema>

export const GetDeleteIdsSchemaSchema = z.array(z.int()).meta({ ref: 'get_delete_ids_schema' })

export type GetDeleteIdsSchema = z.infer<typeof GetDeleteIdsSchemaSchema>

export const GetExportIdsSchemaSchema = z
  .array(z.int())
  .meta({ examples: [[1, 2, 3]] })
  .meta({ ref: 'get_export_ids_schema' })

export type GetExportIdsSchema = z.infer<typeof GetExportIdsSchemaSchema>

export const GetFavStarIdsSchema2Schema = z
  .array(z.int())
  .meta({ examples: [[1, 2, 3]] })
  .meta({ ref: 'get_fav_star_ids_schema' })

export type GetFavStarIdsSchema2 = z.infer<typeof GetFavStarIdsSchema2Schema>

export const GetInfoSchemaSchema = z
  .object({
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
  .meta({ ref: 'get_info_schema' })

export type GetInfoSchema = z.infer<typeof GetInfoSchemaSchema>

export const GetItemSchemaSchema = z
  .object({
    columns: z.array(z.string()).exactOptional(),
    keys: z
      .array(z.enum(['show_columns', 'description_columns', 'label_columns', 'show_title', 'none']))
      .exactOptional(),
  })
  .meta({ ref: 'get_item_schema' })

export type GetItemSchema = z.infer<typeof GetItemSchemaSchema>

export const GetListSchemaSchema = z
  .object({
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
  .meta({ ref: 'get_list_schema' })

export type GetListSchema = z.infer<typeof GetListSchemaSchema>

export const GetRecentActivitySchemaSchema = z
  .object({
    actions: z.array(z.string()).exactOptional(),
    distinct: z.boolean().exactOptional(),
    page: z.number().exactOptional(),
    page_size: z.number().exactOptional(),
  })
  .meta({ ref: 'get_recent_activity_schema' })

export type GetRecentActivitySchema = z.infer<typeof GetRecentActivitySchemaSchema>

export const GetRelatedObjectsIdsSchemaSchema = z
  .array(z.int())
  .meta({ examples: [[1, 2, 3]] })
  .meta({ ref: 'get_related_objects_ids_schema' })

export type GetRelatedObjectsIdsSchema = z.infer<typeof GetRelatedObjectsIdsSchemaSchema>

export const GetRelatedSchemaSchema = z
  .object({
    filter: z.string().exactOptional(),
    include_ids: z.array(z.int()).exactOptional(),
    page: z.int().exactOptional(),
    page_size: z.int().exactOptional(),
  })
  .meta({ ref: 'get_related_schema' })

export type GetRelatedSchema = z.infer<typeof GetRelatedSchemaSchema>

export const GetSlackChannelsSchemaSchema = z
  .object({
    exact_match: z.boolean().exactOptional(),
    force: z.boolean().exactOptional(),
    page: z.int().min(0).exactOptional(),
    page_size: z.int().min(1).exactOptional(),
    search_string: z.string().exactOptional(),
    types: z.array(z.enum(['public_channel', 'private_channel'])).exactOptional(),
  })
  .meta({ ref: 'get_slack_channels_schema' })

export type GetSlackChannelsSchema = z.infer<typeof GetSlackChannelsSchemaSchema>

export const QueriesGetUpdatedSinceSchemaSchema = z
  .object({ last_updated_ms: z.number() })
  .meta({ ref: 'queries_get_updated_since_schema' })

export type QueriesGetUpdatedSinceSchema = z.infer<typeof QueriesGetUpdatedSinceSchemaSchema>

export const ScreenshotQuerySchemaSchema = z
  .object({
    force: z.boolean().exactOptional(),
    thumb_size: z.array(z.int()).exactOptional(),
    window_size: z.array(z.int()).exactOptional(),
  })
  .meta({ ref: 'screenshot_query_schema' })

export type ScreenshotQuerySchema = z.infer<typeof ScreenshotQuerySchemaSchema>

export const SqlLabGetResultsSchemaSchema = z
  .object({ key: z.string() })
  .meta({ ref: 'sql_lab_get_results_schema' })

export type SqlLabGetResultsSchema = z.infer<typeof SqlLabGetResultsSchemaSchema>

export const ThumbnailQuerySchemaSchema = z
  .object({ force: z.boolean().exactOptional() })
  .meta({ ref: 'thumbnail_query_schema' })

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
  content: {
    'application/json': { schema: resolver(z.object({ message: z.string().exactOptional() })) },
  },
  description: 'Bad request',
}
export const _401Response = {
  content: {
    'application/json': { schema: resolver(z.object({ message: z.string().exactOptional() })) },
  },
  description: 'Unauthorized',
}
export const _403Response = {
  content: {
    'application/json': { schema: resolver(z.object({ message: z.string().exactOptional() })) },
  },
  description: 'Forbidden',
}
export const _404Response = {
  content: {
    'application/json': { schema: resolver(z.object({ message: z.string().exactOptional() })) },
  },
  description: 'Not found',
}
export const _410Response = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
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
      ),
    },
  },
  description: 'Gone',
}
export const _422Response = {
  content: {
    'application/json': { schema: resolver(z.object({ message: z.string().exactOptional() })) },
  },
  description: 'Could not process entity',
}
export const _500Response = {
  content: {
    'application/json': { schema: resolver(z.object({ message: z.string().exactOptional() })) },
  },
  description: 'Fatal error',
}
