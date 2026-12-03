import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActivityChangedBySchema = v.partial(
  v.object({ first_name: v.string(), id: v.pipe(v.number(), v.integer()), last_name: v.string() }),
)

export type ActivityChangedBy = v.InferOutput<typeof ActivityChangedBySchema>

export const ActivityImpactChartSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Chart id.')),
    name: v.pipe(
      v.string(),
      v.description(
        "Chart name at the change's transaction — it may differ from the live name if the chart was renamed since.",
      ),
    ),
  }),
)

export type ActivityImpactChart = v.InferOutput<typeof ActivityImpactChartSchema>

export const ActivityImpactSchema = v.partial(
  v.object({
    affected_charts: v.pipe(
      v.array(ActivityImpactChartSchema),
      v.description(
        "The affected sibling charts (id + name), sorted by name — the detail behind the ``charts`` count, rendered as the rollup entry's hover tooltip. Capped at 50 entries per record; ``charts`` always carries the full count.",
      ),
    ),
    charts: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of sibling charts on the path entity affected by the same related-record change at this transaction.',
      ),
    ),
  }),
)

export type ActivityImpact = v.InferOutput<typeof ActivityImpactSchema>

export const ActivityRecordSchema = v.partial(
  v.object({
    action_kind: v.pipe(
      v.nullable(v.picklist(['clone', 'import', 'restore'])),
      v.description(
        "Transaction-level avenue that produced this record's batch: ``restore`` / ``import`` / ``clone``. ``null`` for ordinary saves. All records sharing a ``transaction_id`` share the same action_kind. The schema's third ``*_kind`` column (entity_kind / kind / action_kind), at transaction scope.",
      ),
    ),
    changed_by: v.pipe(
      v.nullable(ActivityChangedBySchema),
      v.description(
        'User who produced the change, or ``null`` when the saving user no longer exists in ``ab_user``.',
      ),
    ),
    creation_kind: v.pipe(
      v.nullable(v.picklist(['pre_tracking', 'created', 'imported', 'unknown'])),
      v.description(
        'Set only on the synthetic starting-version record (``kind == "__creation__"``): how the entity came to exist. ``"pre_tracking"`` — a retroactive baseline for an entity that predates versioning; ``"created"`` — a creation with tracking on; ``"imported"`` — an import, attributed to the importing user; ``"unknown"`` — an unstamped starting version whose creation provenance cannot be established. Machine values: display copy is owned by the client.',
      ),
    ),
    entity_deleted: v.pipe(
      v.boolean(),
      v.description(
        'True iff the source entity is hard-deleted (no live row by ``entity_id``). False for live and soft-deleted entities.',
      ),
    ),
    entity_deletion_state: v.pipe(
      v.nullable(v.literal('soft_deleted')),
      v.description(
        'Present when the source entity has non-null ``deleted_at`` Absent or ``null`` otherwise.',
      ),
    ),
    entity_kind: v.pipe(
      v.picklist(['dashboard', 'chart', 'dataset']),
      v.description(
        'User-facing kind of the source entity: one of ``"dashboard"`` / ``"chart"`` / ``"dataset"``.',
      ),
    ),
    entity_name: v.pipe(
      v.string(),
      v.description(
        'Name of the source entity *at the time of the change* — denormalized from the validity-strategy shadow row, or from the capture-time payload for ``__archive__`` records. Preserved across renames; redacted for deleted related entities.',
      ),
    ),
    entity_uuid: v.pipe(
      v.nullable(v.string()),
      v.description(
        'UUID of the source entity; ``null`` only when ``entity_deleted: true`` (the entity has been hard-deleted since the change was recorded).',
      ),
    ),
    first_tracked_save: v.pipe(
      v.boolean(),
      v.description(
        "True when this record's transaction is the entity's FIRST tracked save (first UPDATE after the retroactive baseline). Such transactions can carry dozens of params-normalization records for entities that predate versioning; clients use the marker to collapse them rather than render each delta as a user edit. Matched against the LIVE row's (id, uuid), so it is always false for hard-deleted entities (no live row) and for shadow rows predating the entity's current uuid.",
      ),
    ),
    from_value: v.pipe(v.nullable(v.any()), v.description("Prior value; ``null`` = didn't exist.")),
    impact: v.pipe(
      v.nullable(ActivityImpactSchema),
      v.description(
        'Optional dependent-count for ``source: "related"`` records — e.g., ``{"charts": 4}`` for a dataset edit that affected 4 charts on the path dashboard at the change\'s transaction. Absent for ``source: "self"`` records and for related records without dependents.',
      ),
    ),
    issued_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC timestamp; primary ordering key (DESC).'),
    ),
    kind: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'Content category — what kind of thing changed. ``field`` is the fallback for scalar changes without a more specific category. Per-record. ``__archive__`` announces a chart archive in related dashboard activity only.',
      ),
    ),
    operation: v.pipe(
      v.picklist(['add', 'remove', 'move', 'edit', 'update', 'announce']),
      v.description(
        'Per-record verb: ``add`` / ``remove`` / ``move`` / ``edit``. Explicit instead of inferred from ``from_value`` / ``to_value`` null-tests. ``move`` only fires for layout records.',
      ),
    ),
    path: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        "Pure navigation address — no verb or kind embedded. Examples: ``['slice_name']``, ``['params', 'adhoc_filters', 'country']``, ``['CHART-x']`` for a layout add/remove/move, ``['HEADER-y', 'text']`` for a layout edit leaf. The verb lives in ``operation``, the element type in ``kind``.",
      ),
    ),
    source: v.pipe(
      v.picklist(['self', 'related']),
      v.description(
        '``"self"`` if ``(entity_kind, entity_id)`` matches the path entity; else ``"related"``. Drives the frontend\'s no-group-under-save rendering rule.',
      ),
    ),
    summary: v.pipe(
      v.string(),
      v.description(
        'Synthesized headline for ``source: "related"`` records — e.g., ``"Dataset updated: Sales Transactions"`` or ``"Chart archived: Sales"``. Empty string for ``source: "self"`` records, except ``__meta__`` self records (e.g. restore announcements), which carry their own headline.',
      ),
    ),
    to_value: v.pipe(
      v.nullable(v.any()),
      v.description(
        "New value; ``null`` = removed. For ``__archive__``, an object with the archived chart's ``entity_uuid`` and capture-time ``entity_name``; null when related detail is redacted.",
      ),
    ),
    transaction_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Stable secondary ordering key; never reused.'),
    ),
    version_uuid: v.pipe(
      v.string(),
      v.description(
        'Stable UUIDv5 identifier for the source version (``derive_version_uuid(entity_uuid, transaction_id)``). Identical to what ``/versions/<version_uuid>/`` would return for the same change.',
      ),
    ),
  }),
)

export type ActivityRecord = v.InferOutput<typeof ActivityRecordSchema>

export const ActivityResponseSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Total record count across all pages (the filtered + denormalized stream), not just the current page. When ``truncated`` is true this is a floor (the count within the fetched window), not the absolute total.',
      ),
    ),
    result: v.array(ActivityRecordSchema),
    truncated: v.pipe(
      v.boolean(),
      v.description(
        'True when the request hit the per-request fetch ceiling and older records exist beyond the returned window. Narrow the time range (``since``/``until``) to see them.',
      ),
    ),
  }),
)

export type ActivityResponse = v.InferOutput<typeof ActivityResponseSchema>

export const AdvancedDataTypeSchemaSchema = v.partial(
  v.object({
    display_value: v.pipe(
      v.string(),
      v.description('The string representation of the parsed values'),
    ),
    error_message: v.string(),
    valid_filter_operators: v.array(v.string()),
    values: v.array(v.pipe(v.string(), v.description('parsed value (can be any value)'))),
  }),
)

export type AdvancedDataTypeSchema = v.InferOutput<typeof AdvancedDataTypeSchemaSchema>

export const AnnotationLayerSchema = v.object({
  annotationType: v.optional(
    v.pipe(
      v.picklist(['FORMULA', 'INTERVAL', 'EVENT', 'TIME_SERIES']),
      v.description('Type of annotation layer'),
    ),
  ),
  color: v.optional(v.pipe(v.nullable(v.string()), v.description('Layer color'))),
  descriptionColumns: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Columns to use as the description. If none are provided, all will be shown.'),
    ),
  ),
  hideLine: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Should line be hidden. Only applies to line annotations'),
    ),
  ),
  intervalEndColumn: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Column containing end of interval. Only applies to interval layers'),
    ),
  ),
  name: v.pipe(v.string(), v.description('Name of layer')),
  opacity: v.optional(
    v.pipe(
      v.nullable(v.picklist(['', 'opacityLow', 'opacityMedium', 'opacityHigh'])),
      v.description('Opacity of layer'),
    ),
  ),
  overrides: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), v.nullable(v.any()))),
      v.description('which properties should be overridable'),
    ),
  ),
  show: v.pipe(v.boolean(), v.description('Should the layer be shown')),
  showLabel: v.optional(
    v.pipe(v.nullable(v.boolean()), v.description('Should the label always be shown')),
  ),
  showMarkers: v.pipe(
    v.boolean(),
    v.description('Should markers be shown. Only applies to line annotations.'),
  ),
  sourceType: v.optional(
    v.pipe(
      v.picklist(['', 'line', 'NATIVE', 'table']),
      v.description('Type of source for annotation data'),
    ),
  ),
  style: v.optional(
    v.pipe(
      v.picklist(['dashed', 'dotted', 'solid', 'longDashed']),
      v.description('Line style. Only applies to time-series annotations'),
    ),
  ),
  timeColumn: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Column with event date or interval start date')),
  ),
  titleColumn: v.optional(v.pipe(v.nullable(v.string()), v.description('Column with title'))),
  value: v.pipe(
    v.any(),
    v.description(
      'For formula annotations, this contains the formula. For other types, this is the primary key of the source object.',
    ),
  ),
  width: v.optional(
    v.pipe(v.pipe(v.number(), v.minValue(0)), v.description('Width of annotation line')),
  ),
})

export type AnnotationLayer = v.InferOutput<typeof AnnotationLayerSchema>

export const AnnotationLayerRestApiGetSchema = v.partial(
  v.object({
    descr: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer()),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type AnnotationLayerRestApiGet = v.InferOutput<typeof AnnotationLayerRestApiGetSchema>

export const AnnotationLayerRestApiGetListUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type AnnotationLayerRestApiGetListUser1 = v.InferOutput<
  typeof AnnotationLayerRestApiGetListUser1Schema
>

export const AnnotationLayerRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type AnnotationLayerRestApiGetListUser = v.InferOutput<
  typeof AnnotationLayerRestApiGetListUserSchema
>

export const AnnotationLayerRestApiGetListSchema = v.partial(
  v.object({
    changed_by: AnnotationLayerRestApiGetListUser1Schema,
    changed_on: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: AnnotationLayerRestApiGetListUserSchema,
    created_on: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    descr: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer()),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type AnnotationLayerRestApiGetList = v.InferOutput<
  typeof AnnotationLayerRestApiGetListSchema
>

export const AnnotationLayerRestApiPostSchema = v.object({
  descr: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Give a description for this annotation layer')),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
    v.description('The annotation layer name'),
  ),
})

export type AnnotationLayerRestApiPost = v.InferOutput<typeof AnnotationLayerRestApiPostSchema>

export const AnnotationLayerRestApiPutSchema = v.partial(
  v.object({
    descr: v.pipe(v.string(), v.description('Give a description for this annotation layer')),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
      v.description('The annotation layer name'),
    ),
  }),
)

export type AnnotationLayerRestApiPut = v.InferOutput<typeof AnnotationLayerRestApiPutSchema>

export const AnnotationRestApiGetAnnotationLayerSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type AnnotationRestApiGetAnnotationLayer = v.InferOutput<
  typeof AnnotationRestApiGetAnnotationLayerSchema
>

export const AnnotationRestApiGetSchema = v.object({
  end_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  id: v.optional(v.pipe(v.number(), v.integer())),
  json_metadata: v.optional(v.nullable(v.string())),
  layer: AnnotationRestApiGetAnnotationLayerSchema,
  long_descr: v.optional(v.nullable(v.string())),
  short_descr: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(500)))),
  start_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type AnnotationRestApiGet = v.InferOutput<typeof AnnotationRestApiGetSchema>

export const AnnotationRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
})

export type AnnotationRestApiGetListUser = v.InferOutput<typeof AnnotationRestApiGetListUserSchema>

export const AnnotationRestApiGetListUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
})

export type AnnotationRestApiGetListUser1 = v.InferOutput<
  typeof AnnotationRestApiGetListUser1Schema
>

export const AnnotationRestApiGetListSchema = v.partial(
  v.object({
    changed_by: AnnotationRestApiGetListUserSchema,
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: AnnotationRestApiGetListUser1Schema,
    end_dttm: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(v.number(), v.integer()),
    long_descr: v.nullable(v.string()),
    short_descr: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
    start_dttm: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type AnnotationRestApiGetList = v.InferOutput<typeof AnnotationRestApiGetListSchema>

export const AnnotationRestApiPostSchema = v.object({
  end_dttm: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The annotation end date time'),
  ),
  json_metadata: v.optional(v.pipe(v.nullable(v.string()), v.description('JSON metadata'))),
  long_descr: v.optional(v.pipe(v.nullable(v.string()), v.description('A long description'))),
  short_descr: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
    v.description('A short description'),
  ),
  start_dttm: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The annotation start date time'),
  ),
})

export type AnnotationRestApiPost = v.InferOutput<typeof AnnotationRestApiPostSchema>

export const AnnotationRestApiPutSchema = v.partial(
  v.object({
    end_dttm: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The annotation end date time'),
    ),
    json_metadata: v.pipe(v.nullable(v.string()), v.description('JSON metadata')),
    long_descr: v.pipe(v.nullable(v.string()), v.description('A long description')),
    short_descr: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description('A short description'),
    ),
    start_dttm: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The annotation start date time'),
    ),
  }),
)

export type AnnotationRestApiPut = v.InferOutput<typeof AnnotationRestApiPutSchema>

export const AvailableDomainsSchemaSchema = v.partial(v.object({ domains: v.array(v.string()) }))

export type AvailableDomainsSchema = v.InferOutput<typeof AvailableDomainsSchemaSchema>

export const DatasourceSchema = v.object({
  catalog: v.optional(v.pipe(v.nullable(v.string()), v.description('Datasource catalog'))),
  database_name: v.optional(v.pipe(v.string(), v.description('Datasource name'))),
  datasource_name: v.optional(v.pipe(v.string(), v.description('The datasource name.'))),
  datasource_type: v.pipe(
    v.picklist(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view']),
    v.description('The type of dataset/datasource identified on `datasource_id`.'),
  ),
  schema: v.optional(v.pipe(v.string(), v.description('Datasource schema'))),
})

export type Datasource = v.InferOutput<typeof DatasourceSchema>

export const CacheInvalidationRequestSchemaSchema = v.partial(
  v.object({
    datasource_uids: v.pipe(
      v.array(v.string()),
      v.description(
        'The uid of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_uid` ',
      ),
    ),
    datasources: v.pipe(
      v.array(DatasourceSchema),
      v.description('A list of the data source and database names'),
    ),
  }),
)

export type CacheInvalidationRequestSchema = v.InferOutput<
  typeof CacheInvalidationRequestSchemaSchema
>

export const CacheRestApiGetSchema = v.partial(v.object({ id: v.pipe(v.number(), v.integer()) }))

export type CacheRestApiGet = v.InferOutput<typeof CacheRestApiGetSchema>

export const CacheRestApiGetListSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type CacheRestApiGetList = v.InferOutput<typeof CacheRestApiGetListSchema>

export const CacheRestApiPostSchema = v.partial(v.object({ id: v.pipe(v.number(), v.integer()) }))

export type CacheRestApiPost = v.InferOutput<typeof CacheRestApiPostSchema>

export const CacheRestApiPutSchema = v.partial(v.object({ id: v.pipe(v.number(), v.integer()) }))

export type CacheRestApiPut = v.InferOutput<typeof CacheRestApiPutSchema>

export const CanvasRestApiGetUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type CanvasRestApiGetUser = v.InferOutput<typeof CanvasRestApiGetUserSchema>

export const CanvasRestApiGetUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type CanvasRestApiGetUser1 = v.InferOutput<typeof CanvasRestApiGetUser1Schema>

export const CanvasRestApiGetSubjectSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type CanvasRestApiGetSubject = v.InferOutput<typeof CanvasRestApiGetSubjectSchema>

export const CanvasRestApiGetThemeSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    json_data: v.nullable(v.string()),
    theme_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type CanvasRestApiGetTheme = v.InferOutput<typeof CanvasRestApiGetThemeSchema>

export const CanvasRestApiGetSubject1Schema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type CanvasRestApiGetSubject1 = v.InferOutput<typeof CanvasRestApiGetSubject1Schema>

export const CanvasRestApiGetSchema = v.object({
  certification_details: v.optional(v.nullable(v.string())),
  certified_by: v.optional(v.nullable(v.string())),
  changed_by: v.optional(CanvasRestApiGetUserSchema),
  changed_on_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  created_by: v.optional(CanvasRestApiGetUser1Schema),
  css: v.optional(v.nullable(v.string())),
  description: v.optional(v.nullable(v.string())),
  editors: v.optional(v.array(CanvasRestApiGetSubjectSchema)),
  external_url: v.optional(v.nullable(v.string())),
  id: v.optional(v.pipe(v.number(), v.integer())),
  is_managed_externally: v.optional(v.boolean()),
  revision: v.optional(v.pipe(v.number(), v.integer())),
  slug: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  theme: v.optional(CanvasRestApiGetThemeSchema),
  theme_id: v.optional(v.nullable(v.any()), null),
  title: v.pipe(v.string(), v.maxCodePoints(500)),
  url: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  viewers: v.optional(v.array(CanvasRestApiGetSubject1Schema)),
})

export type CanvasRestApiGet = v.InferOutput<typeof CanvasRestApiGetSchema>

export const CanvasRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type CanvasRestApiGetListUser = v.InferOutput<typeof CanvasRestApiGetListUserSchema>

export const CanvasRestApiGetListUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type CanvasRestApiGetListUser1 = v.InferOutput<typeof CanvasRestApiGetListUser1Schema>

export const CanvasRestApiGetListSubjectSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type CanvasRestApiGetListSubject = v.InferOutput<typeof CanvasRestApiGetListSubjectSchema>

export const CanvasRestApiGetListSchema = v.object({
  certification_details: v.optional(v.nullable(v.string())),
  certified_by: v.optional(v.nullable(v.string())),
  changed_by: v.optional(CanvasRestApiGetListUserSchema),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  created_by: v.optional(CanvasRestApiGetListUser1Schema),
  description: v.optional(v.nullable(v.string())),
  editors: v.optional(v.array(CanvasRestApiGetListSubjectSchema)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  slug: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  title: v.pipe(v.string(), v.maxCodePoints(500)),
  url: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type CanvasRestApiGetList = v.InferOutput<typeof CanvasRestApiGetListSchema>

export const CanvasRestApiPostSchema = v.object({
  certification_details: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Details of the certification.')),
  ),
  certified_by: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Person or group that has certified this canvas.'),
    ),
  ),
  css: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Custom CSS applied to the canvas page.')),
  ),
  definition: v.optional(
    v.pipe(
      v.nullable(v.object({})),
      v.description(
        'Initial canvas definition. Changed afterwards only through the definition operations endpoint.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('What the canvas shows, for readers and agents.')),
  ),
  editors: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
        ),
      ),
    ),
  ),
  external_url: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Where the canvas is managed when managed externally.'),
    ),
  ),
  is_managed_externally: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether the canvas is managed by an external system, e.g. as code.'),
    ),
  ),
  slug: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(/^(?!\d+$)(?!list$)[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      ),
      v.description(
        "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
      ),
    ),
  ),
  theme_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Theme applied to the canvas; the default theme when unset.'),
    ),
  ),
  title: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
    v.description("The canvas' title."),
  ),
  viewers: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Subject ids (users, roles or groups) that can view the canvas.'),
      ),
    ),
  ),
})

export type CanvasRestApiPost = v.InferOutput<typeof CanvasRestApiPostSchema>

export const CanvasRestApiPutSchema = v.partial(
  v.object({
    certification_details: v.pipe(
      v.nullable(v.string()),
      v.description('Details of the certification.'),
    ),
    certified_by: v.pipe(
      v.nullable(v.string()),
      v.description('Person or group that has certified this canvas.'),
    ),
    css: v.pipe(v.nullable(v.string()), v.description('Custom CSS applied to the canvas page.')),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('What the canvas shows, for readers and agents.'),
    ),
    editors: v.array(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
        ),
      ),
    ),
    external_url: v.pipe(
      v.nullable(v.string()),
      v.description('Where the canvas is managed when managed externally.'),
    ),
    is_managed_externally: v.nullable(v.boolean()),
    slug: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(/^(?!\d+$)(?!list$)[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      ),
      v.description(
        "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
      ),
    ),
    theme_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Theme applied to the canvas; the default theme when unset.'),
    ),
    title: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description("The canvas' title."),
    ),
    viewers: v.array(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Subject ids (users, roles or groups) that can view the canvas.'),
      ),
    ),
  }),
)

export type CanvasRestApiPut = v.InferOutput<typeof CanvasRestApiPutSchema>

export const CatalogsResponseSchemaSchema = v.partial(
  v.object({ result: v.array(v.pipe(v.string(), v.description('A database catalog name'))) }),
)

export type CatalogsResponseSchema = v.InferOutput<typeof CatalogsResponseSchemaSchema>

export const ChartCacheScreenshotResponseSchemaSchema = v.partial(
  v.object({
    cache_key: v.pipe(v.string(), v.description('The cache key')),
    chart_url: v.pipe(v.string(), v.description('The url to render the chart')),
    image_url: v.pipe(v.string(), v.description('The url to fetch the screenshot')),
    task_status: v.pipe(v.string(), v.description('The status of the async screenshot')),
    task_updated_at: v.pipe(
      v.string(),
      v.description('The timestamp of the last change in status'),
    ),
  }),
)

export type ChartCacheScreenshotResponseSchema = v.InferOutput<
  typeof ChartCacheScreenshotResponseSchemaSchema
>

export const ChartCacheWarmUpRequestSchemaSchema = v.object({
  chart_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The ID of the chart to warm up cache for'),
  ),
  dashboard_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the dashboard to get filters for when warming cache'),
    ),
  ),
  extra_filters: v.optional(
    v.pipe(v.string(), v.description('Extra filters to apply when warming up cache')),
  ),
})

export type ChartCacheWarmUpRequestSchema = v.InferOutput<
  typeof ChartCacheWarmUpRequestSchemaSchema
>

export const ChartCacheWarmUpResponseSingleSchema = v.partial(
  v.object({
    chart_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the chart the status belongs to'),
    ),
    viz_error: v.pipe(
      v.string(),
      v.description('Error that occurred when warming cache for chart'),
    ),
    viz_status: v.pipe(v.string(), v.description('Status of the underlying query for the viz')),
  }),
)

export type ChartCacheWarmUpResponseSingle = v.InferOutput<
  typeof ChartCacheWarmUpResponseSingleSchema
>

export const ChartCacheWarmUpResponseSchemaSchema = v.partial(
  v.object({
    result: v.pipe(
      v.array(ChartCacheWarmUpResponseSingleSchema),
      v.description("A list of each chart's warmup status and errors if any"),
    ),
  }),
)

export type ChartCacheWarmUpResponseSchema = v.InferOutput<
  typeof ChartCacheWarmUpResponseSchemaSchema
>

export const ChartDataColumnSchema = v.partial(
  v.object({
    column_name: v.pipe(
      v.string(),
      v.description('The name of the target column'),
      v.metadata({ examples: ['mycol'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Type of target column'),
      v.metadata({ examples: ['BIGINT'] }),
    ),
  }),
)

export type ChartDataColumn = v.InferOutput<typeof ChartDataColumnSchema>

export const ChartDataAdhocMetricSchemaSchema = v.object({
  aggregate: v.optional(
    v.pipe(
      v.picklist([
        'AVG',
        'COUNT',
        'COUNT_DISTINCT',
        'MAX',
        'MIN',
        'SUM',
        'MEDIAN',
        'STDDEV_SAMP',
        'VAR_SAMP',
      ]),
      v.description('Aggregation operator.Only required for simple expression types.'),
    ),
  ),
  column: v.optional(ChartDataColumnSchema),
  expressionType: v.pipe(
    v.picklist(['SIMPLE', 'SQL']),
    v.description('Simple or SQL metric'),
    v.metadata({ examples: ['SQL'] }),
  ),
  hasCustomLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When false, the label will be automatically generated based on the aggregate expression. When true, a custom label has to be specified.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  isExtra: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the filter has been added by a filter component as opposed to being a part of the original query.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Label for the metric. Is automatically generated unlesshasCustomLabel is true, in which case label must be defined.',
      ),
      v.metadata({ examples: ['Weighted observations'] }),
    ),
  ),
  optionName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier. Can be any string value, as long as all metrics have a unique identifier. If undefined, a random namewill be generated.',
      ),
      v.metadata({ examples: ['metric_aec60732-fac0-4b17-b736-93f1a5c93e30'] }),
    ),
  ),
  sqlExpression: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The metric as defined by a SQL aggregate expression. Only required for SQL expression type.',
      ),
      v.metadata({ examples: ['SUM(weight * observations) / SUM(weight)'] }),
    ),
  ),
  timeGrain: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional time grain for temporal filters'),
      v.metadata({ examples: ['PT1M'] }),
    ),
  ),
})

export type ChartDataAdhocMetricSchema = v.InferOutput<typeof ChartDataAdhocMetricSchemaSchema>

export const ChartDataAggregateOptionsSchemaSchema = v.object({
  aggregates: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      ),
      v.metadata({
        examples: [
          { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
        ],
      }),
    ),
  ),
  groupby: v.array(v.pipe(v.string(), v.description('Columns by which to group by'))),
})

export type ChartDataAggregateOptionsSchema = v.InferOutput<
  typeof ChartDataAggregateOptionsSchemaSchema
>

export const ChartDataAsyncResponseSchemaSchema = v.partial(
  v.object({
    cursor: v.pipe(
      v.string(),
      v.description(
        "Status-changes recovery cursor captured before any task was created. The client polls `/api/v1/task/status_changes` from it and is guaranteed to observe each task's completion.",
      ),
    ),
    tab_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The per-client (e.g. browser-tab) id echoed back when the caller advertised one, so a later cancel detaches exactly that client. Absent when the caller supplied none.',
      ),
    ),
    task_ids: v.pipe(
      v.array(v.string()),
      v.description(
        "UUIDs of the scheduled GTF tasks (one per QueryObject that missed the cache), in query order. The client polls `/api/v1/task/status_changes`, aggregates these tasks' statuses, and re-issues this request once they all succeed.",
      ),
    ),
  }),
)

export type ChartDataAsyncResponseSchema = v.InferOutput<typeof ChartDataAsyncResponseSchemaSchema>

export const ChartDataBoxplotOptionsSchemaSchema = v.object({
  groupby: v.optional(
    v.nullable(v.array(v.pipe(v.string(), v.description('Columns by which to group the query.')))),
  ),
  metrics: v.optional(
    v.pipe(
      v.nullable(v.array(v.any())),
      v.description(
        'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics. When metrics is undefined or null, the query is executed without a groupby. However, when metrics is an array (length >= 0), a groupby clause is added to the query.',
      ),
    ),
  ),
  percentiles: v.optional(
    v.pipe(
      v.any(),
      v.description('Upper and lower percentiles for percentile whisker type.'),
      v.metadata({ examples: [[1, 99]] }),
    ),
  ),
  whisker_type: v.pipe(
    v.picklist(['tukey', 'min/max', 'percentile']),
    v.description('Whisker type. Any numpy function will work.'),
    v.metadata({ examples: ['tukey'] }),
  ),
})

export type ChartDataBoxplotOptionsSchema = v.InferOutput<
  typeof ChartDataBoxplotOptionsSchemaSchema
>

export const ChartDataContributionOptionsSchemaSchema = v.object({
  orientation: v.pipe(
    v.picklist(['row', 'column']),
    v.description('Should cell values be calculated across the row or column.'),
    v.metadata({ examples: ['row'] }),
  ),
})

export type ChartDataContributionOptionsSchema = v.InferOutput<
  typeof ChartDataContributionOptionsSchemaSchema
>

export const ChartDataDatasourceSchema = v.object({
  id: v.pipe(v.any(), v.description('Datasource id or uuid')),
  type: v.optional(
    v.pipe(
      v.picklist(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view']),
      v.description('Datasource type'),
    ),
  ),
})

export type ChartDataDatasource = v.InferOutput<typeof ChartDataDatasourceSchema>

export const ChartDataExtrasSchema = v.partial(
  v.object({
    column_order: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        "Ordered list of column names for result ordering. Used to preserve user's column reordering (including mixed dimension columns and metrics)",
      ),
    ),
    having: v.pipe(
      v.string(),
      v.description('HAVING clause to be added to aggregate queries using AND operator.'),
    ),
    instant_time_comparison_range: v.pipe(
      v.nullable(v.string()),
      v.description(
        'This is only set using the new time comparison controls that is made available in some plugins behind the experimental feature flag.',
      ),
    ),
    relative_end: v.pipe(
      v.picklist(['today', 'now']),
      v.description(
        'End time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
      ),
    ),
    relative_start: v.pipe(
      v.picklist(['today', 'now']),
      v.description(
        'Start time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
      ),
    ),
    semantic_selection_version: v.pipe(
      v.nullable(v.string()),
      v.description('Identity encoding used for semantic member selections.'),
    ),
    time_grain_sqla: v.pipe(
      v.nullable(v.string()),
      v.description(
        'To what level of granularity should the temporal column be aggregated. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
      ),
      v.metadata({ examples: ['P1D'] }),
    ),
    transpile_to_dialect: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'If true, WHERE/HAVING clauses will be transpiled to the target database dialect using SQLGlot.',
      ),
    ),
    where: v.pipe(
      v.string(),
      v.description('WHERE clause to be added to queries using AND operator.'),
    ),
  }),
)

export type ChartDataExtras = v.InferOutput<typeof ChartDataExtrasSchema>

export const ChartDataFilterSchema = v.object({
  col: v.pipe(
    v.any(),
    v.description(
      'The column to filter by. Can be either a string (physical or saved expression) or an object (adhoc column)',
    ),
    v.metadata({ examples: ['country'] }),
  ),
  grain: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional time grain for temporal filters'),
      v.metadata({ examples: ['PT1M'] }),
    ),
  ),
  isExtra: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the filter has been added by a filter component as opposed to being a part of the original query.',
      ),
    ),
  ),
  op: v.pipe(
    v.picklist([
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
    ]),
    v.description('The comparison operator.'),
    v.metadata({ examples: ['IN'] }),
  ),
  val: v.optional(
    v.pipe(
      v.nullable(v.any()),
      v.description(
        'The value or values to compare against. Can be a string, integer, decimal, None or list, depending on the operator.',
      ),
      v.metadata({ examples: [['China', 'France', 'Japan']] }),
    ),
  ),
})

export type ChartDataFilter = v.InferOutput<typeof ChartDataFilterSchema>

export const ChartDataGeodeticParseOptionsSchemaSchema = v.object({
  altitude: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Name of target column for decoded altitude. If omitted, altitude information in geodetic string is ignored.',
      ),
    ),
  ),
  geodetic: v.pipe(
    v.string(),
    v.description('Name of source column containing geodetic point strings'),
  ),
  latitude: v.pipe(v.string(), v.description('Name of target column for decoded latitude')),
  longitude: v.pipe(v.string(), v.description('Name of target column for decoded longitude')),
})

export type ChartDataGeodeticParseOptionsSchema = v.InferOutput<
  typeof ChartDataGeodeticParseOptionsSchemaSchema
>

export const ChartDataGeohashDecodeOptionsSchemaSchema = v.object({
  geohash: v.pipe(v.string(), v.description('Name of source column containing geohash string')),
  latitude: v.pipe(v.string(), v.description('Name of target column for decoded latitude')),
  longitude: v.pipe(v.string(), v.description('Name of target column for decoded longitude')),
})

export type ChartDataGeohashDecodeOptionsSchema = v.InferOutput<
  typeof ChartDataGeohashDecodeOptionsSchemaSchema
>

export const ChartDataGeohashEncodeOptionsSchemaSchema = v.object({
  geohash: v.pipe(v.string(), v.description('Name of target column for encoded geohash string')),
  latitude: v.pipe(v.string(), v.description('Name of source latitude column')),
  longitude: v.pipe(v.string(), v.description('Name of source longitude column')),
})

export type ChartDataGeohashEncodeOptionsSchema = v.InferOutput<
  typeof ChartDataGeohashEncodeOptionsSchemaSchema
>

export const ChartDataPivotOptionsSchemaSchema = v.object({
  aggregates: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      ),
      v.metadata({
        examples: [
          { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
        ],
      }),
    ),
  ),
  column_fill_value: v.optional(
    v.pipe(v.string(), v.description('Value to replace missing pivot columns names with.')),
  ),
  columns: v.optional(
    v.pipe(v.array(v.string()), v.description('Columns to group by on the table columns')),
  ),
  drop_missing_columns: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Do not include columns whose entries are all missing (default: `true`).'),
    ),
  ),
  index: v.pipe(
    v.pipe(v.array(v.string()), v.minLength(1)),
    v.description('Columns to group by on the table index (=rows)'),
  ),
  marginal_distribution_name: v.optional(
    v.pipe(v.string(), v.description('Name of marginal distribution row/column. (default: `All`)')),
  ),
  marginal_distributions: v.optional(
    v.pipe(v.boolean(), v.description('Add totals for row/column. (default: `false`)')),
  ),
  metric_fill_value: v.optional(
    v.pipe(
      v.number(),
      v.description('Value to replace missing values with in aggregate calculations.'),
    ),
  ),
})

export type ChartDataPivotOptionsSchema = v.InferOutput<typeof ChartDataPivotOptionsSchemaSchema>

export const ChartDataPostProcessingOperationSchema = v.object({
  operation: v.pipe(
    v.string(),
    v.description('Post processing operation type'),
    v.metadata({ examples: ['aggregate'] }),
  ),
  options: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Options specifying how to perform the operation. Please refer to the respective post processing operation option schemas. For example, `ChartDataPostProcessingOperationOptions` specifies the required options for the pivot operation.',
      ),
      v.metadata({
        examples: [
          {
            aggregates: {
              age_mean: { column: 'age', operator: 'mean' },
              age_q1: { column: 'age', operator: 'percentile', options: { q: 0.25 } },
            },
            groupby: ['country', 'gender'],
          },
        ],
      }),
    ),
  ),
})

export type ChartDataPostProcessingOperation = v.InferOutput<
  typeof ChartDataPostProcessingOperationSchema
>

export const ChartDataProphetOptionsSchemaSchema = v.object({
  confidence_interval: v.pipe(
    v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
    v.description('Width of predicted confidence interval'),
    v.metadata({ examples: [0.8] }),
  ),
  daily_seasonality: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'Should daily seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  index: v.optional(
    v.pipe(
      v.string(),
      v.description('Name of the column holding the x-axis data. Defaults to `__timestamp`.'),
      v.metadata({ examples: ['__timestamp'] }),
    ),
  ),
  periods: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Time periods (in units of `time_grain`) to predict into the future'),
    v.metadata({ examples: [7] }),
  ),
  time_grain: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'Time grain used to specify time period increments in prediction. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
    ),
    v.metadata({ examples: ['P1D'] }),
  ),
  weekly_seasonality: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'Should weekly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  yearly_seasonality: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'Should yearly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
})

export type ChartDataProphetOptionsSchema = v.InferOutput<
  typeof ChartDataProphetOptionsSchemaSchema
>

export const ChartDataQueryObjectSchema = v.object({
  annotation_layers: v.optional(
    v.pipe(
      v.nullable(v.array(AnnotationLayerSchema)),
      v.description('Annotation layers to apply to chart'),
    ),
  ),
  applied_time_extras: v.optional(
    v.pipe(
      v.nullable(v.object({})),
      v.description('A mapping of temporal extras that have been applied to the query'),
      v.metadata({ examples: [{ __time_range: '1 year ago : now' }] }),
    ),
  ),
  apply_fetch_values_predicate: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Add fetch values predicate (where clause) to query if defined in datasource'),
    ),
  ),
  columns: v.optional(
    v.pipe(v.nullable(v.array(v.any())), v.description('Columns which to select in the query.')),
  ),
  datasource: v.optional(v.nullable(ChartDataDatasourceSchema)),
  extras: v.optional(
    v.pipe(
      v.nullable(ChartDataExtrasSchema),
      v.description('Extra parameters to add to the query.'),
    ),
  ),
  filters: v.optional(v.nullable(v.array(ChartDataFilterSchema))),
  force_nonce: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "Per-query forced-refresh idempotency token: the async task's UUID (as returned in the 202 `task_ids`, in query order). Sent on the synchronous read-back of a forced refresh so it reads the result the task warmed instead of recomputing. Because the token is the task's identity, concurrent refreshes joining the same shared task read back under the same token. Ignored when `force` is false.",
      ),
    ),
  ),
  granularity: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Name of temporal column used for time filtering. '),
    ),
  ),
  granularity_sqla: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  group_others_when_limit_reached: v.pipe(
    v.optional(v.nullable(v.boolean()), false),
    v.description(
      "When true, groups remaining series into an 'Others' category when series limit is reached. Prevents incomplete data.",
    ),
  ),
  groupby: v.optional(
    v.pipe(
      v.nullable(v.array(v.any())),
      v.description(
        'Columns by which to group the query. This field is deprecated, use `columns` instead.',
      ),
    ),
  ),
  grouping_sets: v.pipe(
    v.optional(v.nullable(v.array(v.array(v.string()))), null),
    v.description(
      'Rollup levels for non-additive totals: each entry is the list of groupby columns to group at that level (e.g. the empty list is the grand total). When set and the engine supports it, the levels are computed in a single GROUPING SETS query.',
    ),
  ),
  having: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'HAVING clause to be added to aggregate queries using AND operator. This field is deprecated and should be passed to `extras`.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  is_rowcount: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Should the rowcount of the actual query be returned'),
    ),
  ),
  is_timeseries: v.optional(
    v.pipe(v.nullable(v.boolean()), v.description('Is the `query_object` a timeseries.')),
  ),
  metrics: v.optional(
    v.pipe(
      v.nullable(v.array(v.any())),
      v.description(
        'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
      ),
    ),
  ),
  order_desc: v.optional(
    v.pipe(v.nullable(v.boolean()), v.description('Reverse order. Default: `false`')),
  ),
  orderby: v.optional(
    v.pipe(
      v.nullable(v.array(v.any())),
      v.description(
        'Expects a list of lists where the first element is the column name which to sort by, and the second element is a boolean.',
      ),
      v.metadata({
        examples: [
          [
            ['my_col_1', false],
            ['my_col_2', true],
          ],
        ],
      }),
    ),
  ),
  post_processing: v.optional(
    v.pipe(
      v.nullable(v.array(v.nullable(ChartDataPostProcessingOperationSchema))),
      v.description(
        'Post processing operations to be applied to the result set. Operations are applied to the result set in sequential order.',
      ),
    ),
  ),
  result_type: v.optional(
    v.nullable(
      v.picklist([
        'columns',
        'full',
        'query',
        'results',
        'samples',
        'timegrains',
        'post_processed',
        'drill_detail',
      ]),
    ),
  ),
  row_limit: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description('Maximum row count (0=disabled). Default: `config["ROW_LIMIT"]`'),
    ),
  ),
  row_offset: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description('Number of rows to skip. Default: `0`'),
    ),
  ),
  series_columns: v.optional(
    v.pipe(
      v.nullable(v.array(v.any())),
      v.description(
        'Columns to use when limiting series count. All columns must be present in the `columns` property. Requires `series_limit` and `series_limit_metric` to be set.',
      ),
    ),
  ),
  series_limit: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Maximum number of series. Requires `series` and `series_limit_metric` to be set.',
      ),
    ),
  ),
  series_limit_metric: v.optional(
    v.pipe(
      v.nullable(v.any()),
      v.description(
        'Metric used to limit timeseries queries by. Requires `series` and `series_limit` to be set.',
      ),
    ),
  ),
  time_compare_full_range: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "When using a time comparison (time_offsets), plot each shifted series across its full time range instead of truncating it to the main series' range. Useful for comparing a partial current period against complete prior periods.",
      ),
    ),
  ),
  time_offsets: v.optional(v.nullable(v.array(v.string()))),
  time_range: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'A time rage, either expressed as a colon separated string `since : until` or human readable freeform. Valid formats for `since` and `until` are: \n- ISO 8601\n- X days/years/hours/day/year/weeks\n- X days/years/hours/day/year/weeks ago\n- X days/years/hours/day/year/weeks from now\n\nAdditionally, the following freeform can be used:\n\n- Last day\n- Last week\n- Last month\n- Last quarter\n- Last year\n- No filter\n- Last X seconds/minutes/hours/days/weeks/months/years\n- Next X seconds/minutes/hours/days/weeks/months/years\n',
      ),
      v.metadata({ examples: ['Last week'] }),
    ),
  ),
  time_shift: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'A human-readable date/time string. Please refer to [parsdatetime](https://github.com/bear/parsedatetime) documentation for details on valid values.',
      ),
    ),
  ),
  timeseries_limit: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Maximum row count for timeseries queries. This field is deprecated, use `series_limit` instead.Default: `0`',
      ),
    ),
  ),
  timeseries_limit_metric: v.optional(
    v.pipe(
      v.nullable(v.any()),
      v.description(
        'Metric used to limit timeseries queries by. This field is deprecated, use `series_limit_metric` instead.',
      ),
    ),
  ),
  url_params: v.optional(
    v.pipe(
      v.nullable(
        v.record(v.string(), v.pipe(v.string(), v.description('The value of the query parameter'))),
      ),
      v.description('Optional query parameters passed to a dashboard or Explore  view'),
    ),
  ),
  where: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'WHERE clause to be added to queries using AND operator.This field is deprecated and should be passed to `extras`.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type ChartDataQueryObject = v.InferOutput<typeof ChartDataQueryObjectSchema>

export const ChartDataQueryContextSchemaSchema = v.partial(
  v.object({
    async_mode: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Opt this request into asynchronous execution on the Global Task Framework (requires the GLOBAL_ASYNC_QUERIES feature flag). When true the response is HTTP 202 with the query task ids to poll; when absent or false the query runs synchronously (HTTP 200). Default: `false`.',
      ),
    ),
    client_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
      v.description(
        "Client-generated id identifying this chart query run. When the database supports query cancellation, it lets the client stop the running query via POST /api/v1/chart/data/stop. Scoped to the requesting user, so it can never address another user's query.",
      ),
    ),
    custom_cache_timeout: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Override the default cache timeout'),
    ),
    datasource: ChartDataDatasourceSchema,
    force: v.pipe(
      v.nullable(v.boolean()),
      v.description('Should the queries be forced to load from the source. Default: `false`'),
    ),
    force_nonce: v.pipe(
      v.nullable(v.string()),
      v.description(
        "Forced-refresh idempotency token for a single-query request: the async task's UUID (as returned in the 202 `task_ids`). Sent on the synchronous read-back of a forced refresh so it reads the result the task warmed instead of recomputing; concurrent refreshes joining the same shared task read back under the same token. Multi-query requests set the per-query `force_nonce` on each query instead. Ignored when `force` is false.",
      ),
    ),
    form_data: v.nullable(v.any()),
    queries: v.array(ChartDataQueryObjectSchema),
    result_format: v.picklist(['csv', 'json', 'xlsx', 'arrow']),
    result_type: v.picklist([
      'columns',
      'full',
      'query',
      'results',
      'samples',
      'timegrains',
      'post_processed',
      'drill_detail',
    ]),
    tab_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "Opaque per-browser-tab id (see the frontend `getTabId`). On an async request it ref-counts this tab as a consumer of the shared chart-data task so a cancel/navigate-away from one tab doesn't abort a task another tab still awaits. Read by the API as a request-level routing hint; not part of the query context.",
      ),
    ),
  }),
)

export type ChartDataQueryContextSchema = v.InferOutput<typeof ChartDataQueryContextSchemaSchema>

export const ChartDataQueryTimingSchema = v.object({
  cache_resolution_ms: v.nullable(v.number()),
  data_acquisition_ms: v.nullable(v.number()),
  payload_assembly_ms: v.nullable(v.number()),
  query_planning_ms: v.nullable(v.number()),
  total_ms: v.number(),
})

export type ChartDataQueryTiming = v.InferOutput<typeof ChartDataQueryTimingSchema>

export const ChartDataTimingSchema = v.object({
  query: ChartDataQueryTimingSchema,
  version: v.literal(1),
})

export type ChartDataTiming = v.InferOutput<typeof ChartDataTimingSchema>

export const ChartDataResponseResultSchema = v.object({
  annotation_data: v.optional(
    v.pipe(
      v.nullable(v.array(v.record(v.string(), v.string()))),
      v.description('All requested annotation data'),
    ),
  ),
  applied_filters: v.optional(
    v.pipe(v.array(v.object({})), v.description('A list with applied filters')),
  ),
  cache_key: v.pipe(v.nullable(v.string()), v.description('Unique cache key for query object')),
  cache_timeout: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      'Cache timeout in following order: custom timeout, datasource timeout, cache default timeout, config default cache timeout.',
    ),
  ),
  cached_dttm: v.pipe(v.nullable(v.string()), v.description('Cache timestamp')),
  colnames: v.optional(v.pipe(v.array(v.string()), v.description('A list of column names'))),
  coltypes: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('A list of generic data types of each column'),
    ),
  ),
  data: v.optional(v.pipe(v.array(v.object({})), v.description('A list with results'))),
  detected_currency: v.pipe(
    v.optional(v.nullable(v.string()), null),
    v.description(
      'Detected ISO 4217 currency code when AUTO mode is used. Returns the currency code if all filtered data contains a single currency or null if multiple currencies are present.',
    ),
  ),
  error: v.optional(v.pipe(v.nullable(v.string()), v.description('Error'))),
  from_dttm: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Start timestamp of time range'),
    ),
  ),
  is_cached: v.pipe(v.boolean(), v.description('Is the result cached')),
  queried_dttm: v.pipe(
    v.nullable(v.string()),
    v.description('UTC timestamp when the query was executed (ISO 8601 format)'),
  ),
  query: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The executed query statement. May be absent when validation errors occur.'),
    ),
  ),
  rejected_filters: v.optional(
    v.pipe(v.array(v.object({})), v.description('A list with rejected filters')),
  ),
  rowcount: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Amount of rows in result set')),
  ),
  semantic_cache_status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['HIT', 'MISS', 'MIXED'])),
      v.description(
        'Semantic containment cache provenance of this query: HIT when every semantic query behind it was served from containment, MISS when none was, MIXED when only some were (for example a time-comparison offset).',
      ),
    ),
  ),
  stacktrace: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Stacktrace if there was an error')),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['stopped', 'failed', 'pending', 'running', 'scheduled', 'success', 'timed_out']),
      v.description('Status of the query'),
    ),
  ),
  timing: v.optional(
    v.pipe(
      ChartDataTimingSchema,
      v.description(
        'Optional versioned query lifecycle timing breakdown in milliseconds. Present only when CHART_DATA_INCLUDE_TIMING is enabled; disabled by default.',
      ),
    ),
  ),
  to_dttm: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('End timestamp of time range'),
    ),
  ),
  warning: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Warning message when results were truncated')),
  ),
})

export type ChartDataResponseResult = v.InferOutput<typeof ChartDataResponseResultSchema>

export const DashboardFilterInfoSchema = v.object({
  column: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Target column name for the filter')),
  ),
  id: v.pipe(v.string(), v.description('The native filter ID')),
  name: v.pipe(v.string(), v.description('The native filter name')),
  status: v.pipe(
    v.string(),
    v.description(
      "Filter status: 'applied' (default value was included in the query), 'not_applied' (filter had no default value and was omitted, matching dashboard initial-load behavior), or 'not_applied_uses_default_to_first_item_prequery' (filter uses defaultToFirstItem which requires a pre-query to resolve and cannot be applied server-side)",
    ),
  ),
})

export type DashboardFilterInfo = v.InferOutput<typeof DashboardFilterInfoSchema>

export const DashboardFiltersResponseSchemaSchema = v.partial(
  v.object({
    filters: v.pipe(
      v.array(DashboardFilterInfoSchema),
      v.description(
        'Metadata about each in-scope dashboard native filter and whether its default value was applied to the query',
      ),
    ),
  }),
)

export type DashboardFiltersResponseSchema = v.InferOutput<
  typeof DashboardFiltersResponseSchemaSchema
>

export const ChartDataResponseSchemaSchema = v.partial(
  v.object({
    dashboard_filters: v.pipe(
      DashboardFiltersResponseSchemaSchema,
      v.description(
        'Metadata about dashboard native filters applied to the query. Only present when filters_dashboard_id is provided.',
      ),
    ),
    result: v.pipe(
      v.array(ChartDataResponseResultSchema),
      v.description('A list of results for each corresponding query in the request.'),
    ),
  }),
)

export type ChartDataResponseSchema = v.InferOutput<typeof ChartDataResponseSchemaSchema>

export const ChartDataRestApiGetSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type ChartDataRestApiGet = v.InferOutput<typeof ChartDataRestApiGetSchema>

export const ChartDataRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ChartDataRestApiGetListUser = v.InferOutput<typeof ChartDataRestApiGetListUserSchema>

export const ChartDataRestApiGetListUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ChartDataRestApiGetListUser1 = v.InferOutput<typeof ChartDataRestApiGetListUser1Schema>

export const ChartDataRestApiGetListDashboardSchema = v.partial(
  v.object({
    dashboard_title: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
    id: v.pipe(v.number(), v.integer()),
  }),
)

export type ChartDataRestApiGetListDashboard = v.InferOutput<
  typeof ChartDataRestApiGetListDashboardSchema
>

export const ChartDataRestApiGetListSubjectSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type ChartDataRestApiGetListSubject = v.InferOutput<
  typeof ChartDataRestApiGetListSubjectSchema
>

export const ChartDataRestApiGetListUser2Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ChartDataRestApiGetListUser2 = v.InferOutput<typeof ChartDataRestApiGetListUser2Schema>

export const ChartDataRestApiGetListSqlaTableSchema = v.object({
  default_endpoint: v.optional(v.nullable(v.string())),
  table_name: v.pipe(v.string(), v.maxCodePoints(250)),
})

export type ChartDataRestApiGetListSqlaTable = v.InferOutput<
  typeof ChartDataRestApiGetListSqlaTableSchema
>

export const ChartDataRestApiGetListTagSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    type: v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  }),
)

export type ChartDataRestApiGetListTag = v.InferOutput<typeof ChartDataRestApiGetListTagSchema>

export const ChartDataRestApiGetListSubject1Schema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type ChartDataRestApiGetListSubject1 = v.InferOutput<
  typeof ChartDataRestApiGetListSubject1Schema
>

export const ChartDataRestApiGetListSchema = v.partial(
  v.object({
    cache_timeout: v.nullable(v.pipe(v.number(), v.integer())),
    certification_details: v.nullable(v.string()),
    certified_by: v.nullable(v.string()),
    changed_by: ChartDataRestApiGetListUserSchema,
    changed_by_name: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_on_dttm: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_on_utc: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: ChartDataRestApiGetListUser1Schema,
    created_by_name: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    dashboards: v.array(ChartDataRestApiGetListDashboardSchema),
    datasource_id: v.nullable(v.pipe(v.number(), v.integer())),
    datasource_name_text: v.pipe(v.any(), v.metadata({ readOnly: true })),
    datasource_type: v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
    datasource_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    description: v.nullable(v.string()),
    description_markeddown: v.pipe(v.any(), v.metadata({ readOnly: true })),
    edit_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    editors: v.array(ChartDataRestApiGetListSubjectSchema),
    form_data: v.pipe(v.any(), v.metadata({ readOnly: true })),
    id: v.pipe(v.number(), v.integer()),
    is_managed_externally: v.boolean(),
    last_saved_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    last_saved_by: ChartDataRestApiGetListUser2Schema,
    localized_name: v.pipe(v.any(), v.metadata({ readOnly: true })),
    params: v.nullable(v.string()),
    slice_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    slice_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    table: ChartDataRestApiGetListSqlaTableSchema,
    tags: v.array(ChartDataRestApiGetListTagSchema),
    thumbnail_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    uuid: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    viewers: v.array(ChartDataRestApiGetListSubject1Schema),
    viz_type: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type ChartDataRestApiGetList = v.InferOutput<typeof ChartDataRestApiGetListSchema>

export const ChartDataRestApiPostSchema = v.object({
  cache_timeout: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      ),
    ),
  ),
  certification_details: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Details of the certification')),
  ),
  certified_by: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Person or group that has certified this chart')),
  ),
  dashboards: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A list of dashboards to include this new chart to.'),
      ),
    ),
  ),
  datasource_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
    ),
  ),
  datasource_name: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The datasource name.')),
  ),
  datasource_type: v.pipe(
    v.picklist(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view']),
    v.description('The type of dataset/datasource identified on `datasource_id`.'),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('A description of the chart propose.')),
  ),
  editors: v.optional(
    v.array(
      v.pipe(
        v.union([
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
          v.strictObject({
            id: v.pipe(v.number(), v.integer(), v.minValue(1)),
            type: v.picklist(['user', 'role', 'group', 'subject']),
          }),
        ]),
        v.description('Subject IDs or explicit principal references that can alter the chart.'),
      ),
    ),
  ),
  external_url: v.optional(v.nullable(v.string())),
  is_managed_externally: v.optional(v.nullable(v.boolean())),
  params: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
      ),
    ),
  ),
  query_context: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
      ),
    ),
  ),
  query_context_generation: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
      ),
    ),
  ),
  slice_name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
    v.description('The name of the chart.'),
  ),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  viewers: v.optional(
    v.array(
      v.pipe(
        v.union([
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
          v.strictObject({
            id: v.pipe(v.number(), v.integer(), v.minValue(1)),
            type: v.picklist(['user', 'role', 'group', 'subject']),
          }),
        ]),
        v.description('Subject IDs or explicit principal references that can view the chart.'),
      ),
    ),
  ),
  viz_type: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
      v.description('The type of chart visualization used.'),
      v.metadata({ examples: [['bar', 'area', 'table']] }),
    ),
  ),
})

export type ChartDataRestApiPost = v.InferOutput<typeof ChartDataRestApiPostSchema>

export const ChartDataRestApiPutSchema = v.partial(
  v.object({
    cache_timeout: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      ),
    ),
    certification_details: v.pipe(
      v.nullable(v.string()),
      v.description('Details of the certification'),
    ),
    certified_by: v.pipe(
      v.nullable(v.string()),
      v.description('Person or group that has certified this chart'),
    ),
    dashboards: v.array(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A list of dashboards to include this new chart to.'),
      ),
    ),
    datasource_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
      ),
    ),
    datasource_type: v.pipe(
      v.nullable(v.picklist(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])),
      v.description('The type of dataset/datasource identified on `datasource_id`.'),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('A description of the chart propose.'),
    ),
    editors: v.array(
      v.pipe(
        v.union([
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
          v.strictObject({
            id: v.pipe(v.number(), v.integer(), v.minValue(1)),
            type: v.picklist(['user', 'role', 'group', 'subject']),
          }),
        ]),
        v.description('Subject IDs or explicit principal references that can alter the chart.'),
      ),
    ),
    external_url: v.nullable(v.string()),
    is_managed_externally: v.nullable(v.boolean()),
    normalization_changes: v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.object({
              control: v.pipe(v.string(), v.maxCodePoints(256)),
              from_present: v.boolean(),
              from_value: v.optional(v.any()),
              to_present: v.boolean(),
              to_value: v.optional(v.any()),
            }),
          ),
          v.maxLength(256),
        ),
      ),
      v.description(
        'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
      ),
      v.metadata({ writeOnly: true }),
    ),
    params: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
      ),
    ),
    query_context: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
      ),
    ),
    query_context_generation: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
      ),
    ),
    slice_name: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
      v.description('The name of the chart.'),
    ),
    tags: v.array(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Tags to be associated with the chart'),
      ),
    ),
    uuid: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    viewers: v.array(
      v.pipe(
        v.union([
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
          v.strictObject({
            id: v.pipe(v.number(), v.integer(), v.minValue(1)),
            type: v.picklist(['user', 'role', 'group', 'subject']),
          }),
        ]),
        v.description('Subject IDs or explicit principal references that can view the chart.'),
      ),
    ),
    viz_type: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
      v.description('The type of chart visualization used.'),
      v.metadata({ examples: [['bar', 'area', 'table']] }),
    ),
  }),
)

export type ChartDataRestApiPut = v.InferOutput<typeof ChartDataRestApiPutSchema>

export const ChartDataRollingOptionsSchemaSchema = v.object({
  center: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Should the label be at the center of the window.Default: `false`'),
      v.metadata({ examples: [false] }),
    ),
  ),
  columns: v.pipe(
    v.object({}),
    v.description(
      "columns on which to perform rolling, mapping source column to target column. For instance, `{'y': 'y'}` will replace the column `y` with the rolling value in `y`, while `{'y': 'y2'}` will add a column `y2` based on rolling values calculated from `y`, leaving the original column `y` unchanged.",
    ),
    v.metadata({ examples: [{ sales: 'weekly_rolling_sales' }] }),
  ),
  min_periods: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The minimum amount of periods required for a row to be included in the result set.',
      ),
      v.metadata({ examples: [7] }),
    ),
  ),
  rolling_type: v.pipe(
    v.picklist([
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
    ]),
    v.description('Type of rolling window. Any numpy function will work.'),
    v.metadata({ examples: ['percentile'] }),
  ),
  rolling_type_options: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Optional options to pass to rolling method. Needed for e.g. quantile operation.',
      ),
      v.metadata({ examples: [{}] }),
    ),
  ),
  win_type: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'Type of window function. See [SciPy window functions](https://docs.scipy.org/doc/scipy/reference /signal.windows.html#module-scipy.signal.windows) for more details. Some window functions require passing additional parameters to `rolling_type_options`. For instance, to use `gaussian`, the parameter `std` needs to be provided.',
      ),
    ),
  ),
  window: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
    v.description('Size of the rolling window in days.'),
    v.metadata({ examples: [7] }),
  ),
})

export type ChartDataRollingOptionsSchema = v.InferOutput<
  typeof ChartDataRollingOptionsSchemaSchema
>

export const ChartDataSelectOptionsSchemaSchema = v.partial(
  v.object({
    columns: v.pipe(
      v.array(v.string()),
      v.description(
        'Columns which to select from the input data, in the desired order. If columns are renamed, the original column name should be referenced here.',
      ),
      v.metadata({ examples: [['country', 'gender', 'age']] }),
    ),
    exclude: v.pipe(
      v.array(v.string()),
      v.description('Columns to exclude from selection.'),
      v.metadata({ examples: [['my_temp_column']] }),
    ),
    rename: v.pipe(
      v.array(v.object({})),
      v.description(
        "columns which to rename, mapping source column to target column. For instance, `{'y': 'y2'}` will rename the column `y` to `y2`.",
      ),
      v.metadata({ examples: [[{ age: 'average_age' }]] }),
    ),
  }),
)

export type ChartDataSelectOptionsSchema = v.InferOutput<typeof ChartDataSelectOptionsSchemaSchema>

export const ChartDataSortOptionsSchemaSchema = v.partial(
  v.object({
    ascending: v.pipe(
      v.any(),
      v.description(
        'Sort ascending (the default) or descending. A list of booleans may be given to set the direction per entry in `by`.',
      ),
      v.metadata({ examples: [true] }),
    ),
    by: v.pipe(
      v.any(),
      v.description(
        'Name, or list of names, of the columns to sort by. Ignored when `is_sort_index` is set.',
      ),
      v.metadata({ examples: ['country'] }),
    ),
    is_sort_index: v.pipe(
      v.boolean(),
      v.description('Whether to sort by the index rather than by column values.'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type ChartDataSortOptionsSchema = v.InferOutput<typeof ChartDataSortOptionsSchemaSchema>

export const ChartDataStopSchemaSchema = v.object({
  client_id: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      "The `client_id` sent with the chart-data request whose query should be cancelled. Resolved within the requesting user's own in-flight queries only.",
    ),
  ),
})

export type ChartDataStopSchema = v.InferOutput<typeof ChartDataStopSchemaSchema>

export const ChartEntityResponseSchemaSchema = v.partial(
  v.object({
    cache_timeout: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      ),
    ),
    certification_details: v.pipe(v.string(), v.description('Details of the certification')),
    certified_by: v.pipe(
      v.string(),
      v.description('Person or group that has certified this chart'),
    ),
    changed_on: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The ISO date that the chart was last changed.'),
    ),
    description: v.pipe(v.string(), v.description('A description of the chart propose.')),
    description_markeddown: v.pipe(
      v.string(),
      v.description('Sanitized HTML version of the chart description.'),
    ),
    form_data: v.pipe(
      v.object({}),
      v.description("Form data from the Explore controls used to form the chart's data query."),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The id of the chart.')),
    localized_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The chart name resolved for the viewer's locale (read-only). Falls back to slice_name when no translation applies.",
      ),
      v.metadata({ readOnly: true }),
    ),
    slice_name: v.pipe(v.string(), v.description('The name of the chart.')),
    slice_url: v.pipe(v.string(), v.description('The URL of the chart.')),
  }),
)

export type ChartEntityResponseSchema = v.InferOutput<typeof ChartEntityResponseSchemaSchema>

export const ChartFavStarResponseResultSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The Chart id')),
    value: v.pipe(v.boolean(), v.description('The FaveStar value')),
  }),
)

export type ChartFavStarResponseResult = v.InferOutput<typeof ChartFavStarResponseResultSchema>

export const ChartGetDatasourceObjectDataResponseSchema = v.partial(
  v.object({
    datasource_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The datasource identifier'),
    ),
    datasource_type: v.pipe(v.pipe(v.number(), v.integer()), v.description('The datasource type')),
  }),
)

export type ChartGetDatasourceObjectDataResponse = v.InferOutput<
  typeof ChartGetDatasourceObjectDataResponseSchema
>

export const ChartGetDatasourceObjectResponseSchema = v.partial(
  v.object({
    label: v.pipe(v.string(), v.description('The name of the datasource')),
    value: ChartGetDatasourceObjectDataResponseSchema,
  }),
)

export type ChartGetDatasourceObjectResponse = v.InferOutput<
  typeof ChartGetDatasourceObjectResponseSchema
>

export const ChartGetDatasourceResponseSchemaSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of datasources'),
    ),
    result: ChartGetDatasourceObjectResponseSchema,
  }),
)

export type ChartGetDatasourceResponseSchema = v.InferOutput<
  typeof ChartGetDatasourceResponseSchemaSchema
>

export const DashboardSchema = v.partial(
  v.object({
    dashboard_title: v.string(),
    id: v.pipe(v.number(), v.integer()),
    json_metadata: v.string(),
  }),
)

export type Dashboard = v.InferOutput<typeof DashboardSchema>

export const SubjectResponseSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    img: v.string(),
    label: v.string(),
    secondary_label: v.string(),
    type: v.pipe(v.number(), v.integer()),
  }),
)

export type SubjectResponse = v.InferOutput<typeof SubjectResponseSchema>

export const TagSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    type: v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const ChartGetResponseSchemaSchema = v.partial(
  v.object({
    cache_timeout: v.string(),
    certification_details: v.string(),
    certified_by: v.string(),
    changed_on_delta_humanized: v.string(),
    dashboards: v.array(DashboardSchema),
    datasource_id: v.pipe(v.number(), v.integer()),
    datasource_name_text: v.pipe(v.any(), v.metadata({ readOnly: true })),
    datasource_type: v.string(),
    datasource_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    datasource_uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    description: v.string(),
    editors: v.array(SubjectResponseSchema),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The id of the chart.')),
    is_managed_externally: v.boolean(),
    localized_name: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    params: v.string(),
    query_context: v.string(),
    slice_name: v.string(),
    tags: v.array(TagSchema),
    thumbnail_url: v.string(),
    url: v.string(),
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    viewers: v.array(SubjectResponseSchema),
    viz_type: v.string(),
  }),
)

export type ChartGetResponseSchema = v.InferOutput<typeof ChartGetResponseSchemaSchema>

export const ChartRestApiGetSchema = v.partial(v.object({ id: v.pipe(v.number(), v.integer()) }))

export type ChartRestApiGet = v.InferOutput<typeof ChartRestApiGetSchema>

export const ChartRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ChartRestApiGetListUser = v.InferOutput<typeof ChartRestApiGetListUserSchema>

export const ChartRestApiGetListUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ChartRestApiGetListUser1 = v.InferOutput<typeof ChartRestApiGetListUser1Schema>

export const ChartRestApiGetListDashboardSchema = v.partial(
  v.object({
    dashboard_title: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
    id: v.pipe(v.number(), v.integer()),
  }),
)

export type ChartRestApiGetListDashboard = v.InferOutput<typeof ChartRestApiGetListDashboardSchema>

export const ChartRestApiGetListSubjectSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type ChartRestApiGetListSubject = v.InferOutput<typeof ChartRestApiGetListSubjectSchema>

export const ChartRestApiGetListUser2Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ChartRestApiGetListUser2 = v.InferOutput<typeof ChartRestApiGetListUser2Schema>

export const ChartRestApiGetListSqlaTableSchema = v.object({
  default_endpoint: v.optional(v.nullable(v.string())),
  table_name: v.pipe(v.string(), v.maxCodePoints(250)),
})

export type ChartRestApiGetListSqlaTable = v.InferOutput<typeof ChartRestApiGetListSqlaTableSchema>

export const ChartRestApiGetListTagSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    type: v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  }),
)

export type ChartRestApiGetListTag = v.InferOutput<typeof ChartRestApiGetListTagSchema>

export const ChartRestApiGetListSubject1Schema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type ChartRestApiGetListSubject1 = v.InferOutput<typeof ChartRestApiGetListSubject1Schema>

export const ChartRestApiGetListSchema = v.partial(
  v.object({
    cache_timeout: v.nullable(v.pipe(v.number(), v.integer())),
    certification_details: v.nullable(v.string()),
    certified_by: v.nullable(v.string()),
    changed_by: ChartRestApiGetListUserSchema,
    changed_by_name: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_on_dttm: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_on_utc: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: ChartRestApiGetListUser1Schema,
    created_by_name: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    dashboards: v.array(ChartRestApiGetListDashboardSchema),
    datasource_id: v.nullable(v.pipe(v.number(), v.integer())),
    datasource_name_text: v.pipe(v.any(), v.metadata({ readOnly: true })),
    datasource_type: v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
    datasource_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    description: v.nullable(v.string()),
    description_markeddown: v.pipe(v.any(), v.metadata({ readOnly: true })),
    edit_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    editors: v.array(ChartRestApiGetListSubjectSchema),
    form_data: v.pipe(v.any(), v.metadata({ readOnly: true })),
    id: v.pipe(v.number(), v.integer()),
    is_managed_externally: v.boolean(),
    last_saved_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    last_saved_by: ChartRestApiGetListUser2Schema,
    localized_name: v.pipe(v.any(), v.metadata({ readOnly: true })),
    params: v.nullable(v.string()),
    slice_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    slice_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    table: ChartRestApiGetListSqlaTableSchema,
    tags: v.array(ChartRestApiGetListTagSchema),
    thumbnail_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    uuid: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    viewers: v.array(ChartRestApiGetListSubject1Schema),
    viz_type: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type ChartRestApiGetList = v.InferOutput<typeof ChartRestApiGetListSchema>

export const ChartRestApiPostSchema = v.object({
  cache_timeout: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      ),
    ),
  ),
  certification_details: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Details of the certification')),
  ),
  certified_by: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Person or group that has certified this chart')),
  ),
  dashboards: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A list of dashboards to include this new chart to.'),
      ),
    ),
  ),
  datasource_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
    ),
  ),
  datasource_name: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The datasource name.')),
  ),
  datasource_type: v.pipe(
    v.picklist(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view']),
    v.description('The type of dataset/datasource identified on `datasource_id`.'),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('A description of the chart propose.')),
  ),
  editors: v.optional(
    v.array(
      v.pipe(
        v.union([
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
          v.strictObject({
            id: v.pipe(v.number(), v.integer(), v.minValue(1)),
            type: v.picklist(['user', 'role', 'group', 'subject']),
          }),
        ]),
        v.description('Subject IDs or explicit principal references that can alter the chart.'),
      ),
    ),
  ),
  external_url: v.optional(v.nullable(v.string())),
  is_managed_externally: v.optional(v.nullable(v.boolean())),
  params: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
      ),
    ),
  ),
  query_context: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
      ),
    ),
  ),
  query_context_generation: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
      ),
    ),
  ),
  slice_name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
    v.description('The name of the chart.'),
  ),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  viewers: v.optional(
    v.array(
      v.pipe(
        v.union([
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
          v.strictObject({
            id: v.pipe(v.number(), v.integer(), v.minValue(1)),
            type: v.picklist(['user', 'role', 'group', 'subject']),
          }),
        ]),
        v.description('Subject IDs or explicit principal references that can view the chart.'),
      ),
    ),
  ),
  viz_type: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
      v.description('The type of chart visualization used.'),
      v.metadata({ examples: [['bar', 'area', 'table']] }),
    ),
  ),
})

export type ChartRestApiPost = v.InferOutput<typeof ChartRestApiPostSchema>

export const ChartRestApiPutSchema = v.partial(
  v.object({
    cache_timeout: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      ),
    ),
    certification_details: v.pipe(
      v.nullable(v.string()),
      v.description('Details of the certification'),
    ),
    certified_by: v.pipe(
      v.nullable(v.string()),
      v.description('Person or group that has certified this chart'),
    ),
    dashboards: v.array(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A list of dashboards to include this new chart to.'),
      ),
    ),
    datasource_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
      ),
    ),
    datasource_type: v.pipe(
      v.nullable(v.picklist(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])),
      v.description('The type of dataset/datasource identified on `datasource_id`.'),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('A description of the chart propose.'),
    ),
    editors: v.array(
      v.pipe(
        v.union([
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
          v.strictObject({
            id: v.pipe(v.number(), v.integer(), v.minValue(1)),
            type: v.picklist(['user', 'role', 'group', 'subject']),
          }),
        ]),
        v.description('Subject IDs or explicit principal references that can alter the chart.'),
      ),
    ),
    external_url: v.nullable(v.string()),
    is_managed_externally: v.nullable(v.boolean()),
    normalization_changes: v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.object({
              control: v.pipe(v.string(), v.maxCodePoints(256)),
              from_present: v.boolean(),
              from_value: v.optional(v.any()),
              to_present: v.boolean(),
              to_value: v.optional(v.any()),
            }),
          ),
          v.maxLength(256),
        ),
      ),
      v.description(
        'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
      ),
      v.metadata({ writeOnly: true }),
    ),
    params: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
      ),
    ),
    query_context: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
      ),
    ),
    query_context_generation: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
      ),
    ),
    slice_name: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
      v.description('The name of the chart.'),
    ),
    tags: v.array(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Tags to be associated with the chart'),
      ),
    ),
    uuid: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    viewers: v.array(
      v.pipe(
        v.union([
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
          v.strictObject({
            id: v.pipe(v.number(), v.integer(), v.minValue(1)),
            type: v.picklist(['user', 'role', 'group', 'subject']),
          }),
        ]),
        v.description('Subject IDs or explicit principal references that can view the chart.'),
      ),
    ),
    viz_type: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
      v.description('The type of chart visualization used.'),
      v.metadata({ examples: [['bar', 'area', 'table']] }),
    ),
  }),
)

export type ChartRestApiPut = v.InferOutput<typeof ChartRestApiPutSchema>

export const CssTemplateRestApiGetUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type CssTemplateRestApiGetUser = v.InferOutput<typeof CssTemplateRestApiGetUserSchema>

export const CssTemplateRestApiGetUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type CssTemplateRestApiGetUser1 = v.InferOutput<typeof CssTemplateRestApiGetUser1Schema>

export const CssTemplateRestApiGetSchema = v.partial(
  v.object({
    changed_by: CssTemplateRestApiGetUserSchema,
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: CssTemplateRestApiGetUser1Schema,
    css: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer()),
    template_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type CssTemplateRestApiGet = v.InferOutput<typeof CssTemplateRestApiGetSchema>

export const CssTemplateRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type CssTemplateRestApiGetListUser = v.InferOutput<
  typeof CssTemplateRestApiGetListUserSchema
>

export const CssTemplateRestApiGetListUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type CssTemplateRestApiGetListUser1 = v.InferOutput<
  typeof CssTemplateRestApiGetListUser1Schema
>

export const CssTemplateRestApiGetListSchema = v.partial(
  v.object({
    changed_by: CssTemplateRestApiGetListUserSchema,
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: CssTemplateRestApiGetListUser1Schema,
    created_on: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    css: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer()),
    template_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type CssTemplateRestApiGetList = v.InferOutput<typeof CssTemplateRestApiGetListSchema>

export const CssTemplateRestApiPostSchema = v.partial(
  v.object({
    css: v.nullable(v.string()),
    template_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type CssTemplateRestApiPost = v.InferOutput<typeof CssTemplateRestApiPostSchema>

export const CssTemplateRestApiPutSchema = v.partial(
  v.object({
    css: v.nullable(v.string()),
    template_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type CssTemplateRestApiPut = v.InferOutput<typeof CssTemplateRestApiPutSchema>

export const CurrentUserPutSchemaSchema = v.partial(
  v.object({
    current_password: v.pipe(
      v.string(),
      v.description("The current user's existing password; required when the account has one"),
      v.metadata({ writeOnly: true }),
    ),
    first_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description("The current user's first name"),
    ),
    last_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description("The current user's last name"),
    ),
    password: v.pipe(
      v.string(),
      v.description(
        "The current user's new password; requires current_password when the account already has one",
      ),
    ),
  }),
)

export type CurrentUserPutSchema = v.InferOutput<typeof CurrentUserPutSchemaSchema>

export const DashboardCacheScreenshotResponseSchemaSchema = v.partial(
  v.object({
    cache_key: v.pipe(v.string(), v.description('The cache key')),
    dashboard_url: v.pipe(v.string(), v.description('The url to render the dashboard')),
    image_url: v.pipe(v.string(), v.description('The url to fetch the screenshot')),
    task_status: v.pipe(v.string(), v.description('The status of the async screenshot')),
    task_timeout_seconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The client wait budget for the Pending and Computing task states'),
    ),
    task_updated_at: v.pipe(
      v.string(),
      v.description('The timestamp of the last change in status'),
    ),
  }),
)

export type DashboardCacheScreenshotResponseSchema = v.InferOutput<
  typeof DashboardCacheScreenshotResponseSchemaSchema
>

export const DashboardChartCustomizationsConfigUpdateSchemaSchema = v.partial(
  v.object({
    deleted: v.array(v.string()),
    modified: v.array(v.any()),
    reordered: v.array(v.string()),
  }),
)

export type DashboardChartCustomizationsConfigUpdateSchema = v.InferOutput<
  typeof DashboardChartCustomizationsConfigUpdateSchemaSchema
>

export const DashboardColorsConfigUpdateSchemaSchema = v.partial(
  v.object({
    color_namespace: v.nullable(v.string()),
    color_scheme: v.nullable(v.string()),
    color_scheme_domain: v.array(v.string()),
    label_colors: v.object({}),
    map_label_colors: v.object({}),
    shared_label_colors: v.array(v.string()),
  }),
)

export type DashboardColorsConfigUpdateSchema = v.InferOutput<
  typeof DashboardColorsConfigUpdateSchemaSchema
>

export const DashboardCopySchemaSchema = v.object({
  css: v.optional(v.pipe(v.string(), v.description('Override CSS for the dashboard.'))),
  dashboard_title: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
      v.description('A title for the dashboard.'),
    ),
  ),
  duplicate_slices: v.optional(
    v.pipe(v.boolean(), v.description('Whether or not to also copy all charts on the dashboard')),
  ),
  json_metadata: v.pipe(
    v.string(),
    v.description(
      'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    ),
  ),
  replace_metadata: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Use json_metadata as the complete copy settings instead of merging with the source dashboard's settings. Defaults to false. Chart-specific settings are pruned and remapped in both modes.",
    ),
  ),
})

export type DashboardCopySchema = v.InferOutput<typeof DashboardCopySchemaSchema>

export const DatabaseSchema = v.partial(
  v.object({
    allow_multi_catalog: v.boolean(),
    allows_cost_estimate: v.boolean(),
    allows_subquery: v.boolean(),
    allows_virtual_table_explore: v.boolean(),
    backend: v.string(),
    disable_data_preview: v.boolean(),
    disable_drill_to_detail: v.boolean(),
    explore_database_id: v.pipe(v.number(), v.integer()),
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
  }),
)

export type Database = v.InferOutput<typeof DatabaseSchema>

export const DashboardDatasetSchemaSchema = v.partial(
  v.object({
    always_filter_main_dttm: v.boolean(),
    cache_timeout: v.pipe(v.number(), v.integer()),
    chart_display_labels: v.pipe(
      v.record(v.string(), v.record(v.string(), v.string())),
      v.description(
        'Display labels keyed by member chart ID, then by the raw column or metric ID that chart uses. Only charts the caller can access and labels configured for their saved dimensions and metrics are included; omitted for semantic views, when there are none, or when the caller has datasource access and already receives verbose_map.',
      ),
    ),
    column_formats: v.object({}),
    column_names: v.array(v.string()),
    column_types: v.array(v.pipe(v.number(), v.integer())),
    columns: v.array(v.object({})),
    currency_code_column: v.string(),
    database: DatabaseSchema,
    datasource_name: v.string(),
    default_endpoint: v.string(),
    edit_url: v.string(),
    editors: v.array(SubjectResponseSchema),
    fetch_values_predicate: v.string(),
    filter_select: v.boolean(),
    filter_select_enabled: v.boolean(),
    granularity_sqla: v.array(v.array(v.string())),
    health_check_message: v.string(),
    id: v.pipe(v.number(), v.integer()),
    is_sqllab_view: v.boolean(),
    main_dttm_col: v.string(),
    metadata_error: v.pipe(v.string(), v.description('Validation error for this dataset only.')),
    metrics: v.array(v.object({})),
    name: v.string(),
    normalize_columns: v.boolean(),
    offset: v.pipe(v.number(), v.integer()),
    order_by_choices: v.array(v.array(v.string())),
    params: v.string(),
    parent: v.object({}),
    partition_column: v.nullable(v.string()),
    partition_filter_mapping: v.nullable(v.object({})),
    partition_mapped_column: v.nullable(v.string()),
    perm: v.string(),
    schema: v.string(),
    select_star: v.string(),
    semantic_view_features: v.array(v.string()),
    sql: v.string(),
    supports_drill_to_detail: v.boolean(),
    supports_samples: v.boolean(),
    table_name: v.string(),
    template_params: v.string(),
    time_grain_sqla: v.array(v.array(v.string())),
    type: v.string(),
    uid: v.string(),
    verbose_map: v.record(v.string(), v.string()),
  }),
)

export type DashboardDatasetSchema = v.InferOutput<typeof DashboardDatasetSchemaSchema>

export const DashboardExportXlsxPostSchemaSchema = v.object({
  active_data_mask: v.optional(
    v.pipe(
      v.record(v.string(), v.object({})),
      v.description(
        'Live dashboard filter state keyed by native filter id, each carrying an extraFormData object.',
      ),
    ),
  ),
  mode: v.pipe(
    v.optional(v.picklist(['data', 'images']), 'data'),
    v.description(
      "Export mode: 'data' streams each chart's tabular result (default); 'images' embeds non-table charts as rendered images and keeps table charts tabular.",
    ),
  ),
})

export type DashboardExportXlsxPostSchema = v.InferOutput<
  typeof DashboardExportXlsxPostSchemaSchema
>

export const DashboardExportXlsxResponseSchemaSchema = v.partial(
  v.object({
    job_id: v.pipe(v.string(), v.description('Correlation id for the async export task')),
  }),
)

export type DashboardExportXlsxResponseSchema = v.InferOutput<
  typeof DashboardExportXlsxResponseSchemaSchema
>

export const UserSchema = v.partial(
  v.object({ first_name: v.string(), id: v.pipe(v.number(), v.integer()), last_name: v.string() }),
)

export type User = v.InferOutput<typeof UserSchema>

export const Tag1Schema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    type: v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  }),
)

export type Tag1 = v.InferOutput<typeof Tag1Schema>

export const ThemeSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()), json_data: v.string(), theme_name: v.string() }),
)

export type Theme = v.InferOutput<typeof ThemeSchema>

export const DashboardGetResponseSchemaSchema = v.partial(
  v.object({
    certification_details: v.pipe(v.string(), v.description('Details of the certification')),
    certified_by: v.pipe(
      v.string(),
      v.description('Person or group that has certified this dashboard'),
    ),
    changed_by: UserSchema,
    changed_by_name: v.string(),
    changed_on: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    changed_on_delta_humanized: v.string(),
    charts: v.array(
      v.pipe(
        v.string(),
        v.description("The names of the dashboard's charts. Names are used for legacy reasons."),
      ),
    ),
    created_by: UserSchema,
    created_on_delta_humanized: v.string(),
    css: v.pipe(v.string(), v.description('Override CSS for the dashboard.')),
    custom_tags: v.array(Tag1Schema),
    dashboard_title: v.pipe(v.string(), v.description('A title for the dashboard.')),
    description: v.nullable(v.string()),
    editors: v.array(SubjectResponseSchema),
    id: v.pipe(v.number(), v.integer()),
    is_managed_externally: v.nullable(v.boolean()),
    json_metadata: v.pipe(
      v.string(),
      v.description(
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
      ),
    ),
    localized_title: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The dashboard title resolved for the viewer's locale (read-only). Falls back to dashboard_title when no translation applies.",
      ),
      v.metadata({ readOnly: true }),
    ),
    position_json: v.pipe(
      v.string(),
      v.description(
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
      ),
    ),
    published: v.boolean(),
    slug: v.string(),
    tags: v.array(Tag1Schema),
    theme: v.nullable(ThemeSchema),
    thumbnail_url: v.nullable(v.string()),
    url: v.string(),
    uuid: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    viewers: v.array(SubjectResponseSchema),
  }),
)

export type DashboardGetResponseSchema = v.InferOutput<typeof DashboardGetResponseSchemaSchema>

export const DashboardNativeFiltersConfigUpdateSchemaSchema = v.partial(
  v.object({
    deleted: v.array(v.string()),
    modified: v.array(v.any()),
    reordered: v.array(v.string()),
  }),
)

export type DashboardNativeFiltersConfigUpdateSchema = v.InferOutput<
  typeof DashboardNativeFiltersConfigUpdateSchemaSchema
>

export const DashboardPermalinkStateSchemaSchema = v.partial(
  v.object({
    activeTabs: v.pipe(
      v.nullable(v.array(v.nullable(v.string()))),
      v.description('Current active dashboard tabs'),
    ),
    anchor: v.pipe(v.nullable(v.string()), v.description('Optional anchor link added to url hash')),
    chartStates: v.pipe(
      v.nullable(v.object({})),
      v.description('Chart-level state for stateful tables (column order, sorting, filtering)'),
    ),
    dataMask: v.pipe(
      v.nullable(v.object({})),
      v.description('Data mask used for native filter state'),
    ),
    urlParams: v.pipe(
      v.nullable(
        v.array(v.pipe(v.nullable(v.any()), v.description('URL Parameter key-value pair'))),
      ),
      v.description('URL Parameters'),
    ),
  }),
)

export type DashboardPermalinkStateSchema = v.InferOutput<
  typeof DashboardPermalinkStateSchemaSchema
>

export const DashboardRestApiGetSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type DashboardRestApiGet = v.InferOutput<typeof DashboardRestApiGetSchema>

export const DashboardRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type DashboardRestApiGetListUser = v.InferOutput<typeof DashboardRestApiGetListUserSchema>

export const DashboardRestApiGetListUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type DashboardRestApiGetListUser1 = v.InferOutput<typeof DashboardRestApiGetListUser1Schema>

export const DashboardRestApiGetListSubjectSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type DashboardRestApiGetListSubject = v.InferOutput<
  typeof DashboardRestApiGetListSubjectSchema
>

export const DashboardRestApiGetListTagSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    type: v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  }),
)

export type DashboardRestApiGetListTag = v.InferOutput<typeof DashboardRestApiGetListTagSchema>

export const DashboardRestApiGetListSubject1Schema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type DashboardRestApiGetListSubject1 = v.InferOutput<
  typeof DashboardRestApiGetListSubject1Schema
>

export const DashboardRestApiGetListSchema = v.partial(
  v.object({
    certification_details: v.nullable(v.string()),
    certified_by: v.nullable(v.string()),
    changed_by: DashboardRestApiGetListUserSchema,
    changed_by_name: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_on_utc: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: DashboardRestApiGetListUser1Schema,
    created_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    dashboard_title: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
    description: v.nullable(v.string()),
    editors: v.array(DashboardRestApiGetListSubjectSchema),
    id: v.pipe(v.number(), v.integer()),
    is_managed_externally: v.boolean(),
    localized_title: v.pipe(v.any(), v.metadata({ readOnly: true })),
    published: v.nullable(v.boolean()),
    slug: v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
    status: v.pipe(v.any(), v.metadata({ readOnly: true })),
    tags: v.array(DashboardRestApiGetListTagSchema),
    url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    uuid: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    viewers: v.array(DashboardRestApiGetListSubject1Schema),
  }),
)

export type DashboardRestApiGetList = v.InferOutput<typeof DashboardRestApiGetListSchema>

export const DashboardRestApiPostSchema = v.partial(
  v.object({
    certification_details: v.pipe(
      v.nullable(v.string()),
      v.description('Details of the certification'),
    ),
    certified_by: v.pipe(
      v.nullable(v.string()),
      v.description('Person or group that has certified this dashboard'),
    ),
    css: v.pipe(v.string(), v.description('Override CSS for the dashboard.')),
    dashboard_title: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
      v.description('A title for the dashboard.'),
    ),
    description: v.pipe(v.nullable(v.string()), v.description('A description for the dashboard.')),
    editors: v.array(
      v.pipe(
        v.union([
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
          v.strictObject({
            id: v.pipe(v.number(), v.integer(), v.minValue(1)),
            type: v.picklist(['user', 'role', 'group', 'subject']),
          }),
        ]),
        v.description('Subject IDs or explicit principal references that can alter the dashboard.'),
      ),
    ),
    external_url: v.nullable(v.string()),
    is_managed_externally: v.nullable(v.boolean()),
    json_metadata: v.pipe(
      v.string(),
      v.description(
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
      ),
    ),
    position_json: v.pipe(
      v.string(),
      v.description(
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
      ),
    ),
    published: v.pipe(
      v.boolean(),
      v.description(
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
      ),
    ),
    slug: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.description('Unique identifying part for the web address of the dashboard.'),
    ),
    theme_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Theme ID for the dashboard'),
    ),
    uuid: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    viewers: v.array(
      v.pipe(
        v.union([
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
          v.strictObject({
            id: v.pipe(v.number(), v.integer(), v.minValue(1)),
            type: v.picklist(['user', 'role', 'group', 'subject']),
          }),
        ]),
        v.description('Subject IDs or explicit principal references that can view the dashboard.'),
      ),
    ),
  }),
)

export type DashboardRestApiPost = v.InferOutput<typeof DashboardRestApiPostSchema>

export const DashboardRestApiPutSchema = v.partial(
  v.object({
    certification_details: v.pipe(
      v.nullable(v.string()),
      v.description('Details of the certification'),
    ),
    certified_by: v.pipe(
      v.nullable(v.string()),
      v.description('Person or group that has certified this dashboard'),
    ),
    css: v.pipe(v.nullable(v.string()), v.description('Override CSS for the dashboard.')),
    dashboard_title: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
      v.description('A title for the dashboard.'),
    ),
    description: v.pipe(v.nullable(v.string()), v.description('A description for the dashboard.')),
    editors: v.array(
      v.pipe(
        v.nullable(
          v.union([
            v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
            v.strictObject({
              id: v.pipe(v.number(), v.integer(), v.minValue(1)),
              type: v.picklist(['user', 'role', 'group', 'subject']),
            }),
          ]),
        ),
        v.description('Subject IDs or explicit principal references that can alter the dashboard.'),
      ),
    ),
    external_url: v.nullable(v.string()),
    is_managed_externally: v.nullable(v.boolean()),
    json_metadata: v.pipe(
      v.nullable(v.string()),
      v.description(
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
      ),
    ),
    position_json: v.pipe(
      v.nullable(v.string()),
      v.description(
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
      ),
    ),
    published: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
      ),
    ),
    slug: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
      v.description('Unique identifying part for the web address of the dashboard.'),
    ),
    tags: v.array(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Tags to be associated with the dashboard'),
      ),
    ),
    theme_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Theme ID for the dashboard'),
    ),
    uuid: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    viewers: v.array(
      v.pipe(
        v.nullable(
          v.union([
            v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
            v.strictObject({
              id: v.pipe(v.number(), v.integer(), v.minValue(1)),
              type: v.picklist(['user', 'role', 'group', 'subject']),
            }),
          ]),
        ),
        v.description('Subject IDs or explicit principal references that can view the dashboard.'),
      ),
    ),
  }),
)

export type DashboardRestApiPut = v.InferOutput<typeof DashboardRestApiPutSchema>

export const DashboardScreenshotPostSchemaSchema = v.partial(
  v.object({
    activeTabs: v.pipe(v.array(v.string()), v.description('A list representing active tabs.')),
    anchor: v.pipe(v.string(), v.description('A string representing the anchor.')),
    dataMask: v.pipe(
      v.record(v.string(), v.any()),
      v.description('An object representing the data mask.'),
    ),
    urlParams: v.pipe(
      v.array(v.any()),
      v.description('A list of tuples, each containing two strings.'),
    ),
  }),
)

export type DashboardScreenshotPostSchema = v.InferOutput<
  typeof DashboardScreenshotPostSchemaSchema
>

export const Database1Schema = v.partial(v.object({ database_name: v.string() }))

export type Database1 = v.InferOutput<typeof Database1Schema>

export const EncryptedExtraExpirationSchema = v.partial(
  v.object({
    expired: v.pipe(v.boolean(), v.description('Whether the stored JWT has expired')),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the stored JWT expires, from its exp claim, in UTC'),
    ),
  }),
)

export type EncryptedExtraExpiration = v.InferOutput<typeof EncryptedExtraExpirationSchema>

export const IdentifierQuoteSchema = v.partial(
  v.object({
    end: v.pipe(v.string(), v.description('Character that closes a quoted identifier')),
    escape_by_doubling: v.pipe(
      v.boolean(),
      v.description(
        "Whether an embedded closing-quote character is escaped by doubling it (True) or with a backslash escape (False, e.g. BigQuery's GoogleSQL backtick identifiers)",
      ),
    ),
    start: v.pipe(v.string(), v.description('Character that opens a quoted identifier')),
  }),
)

export type IdentifierQuote = v.InferOutput<typeof IdentifierQuoteSchema>

export const EngineInformationSchema = v.partial(
  v.object({
    disable_ssh_tunneling: v.pipe(
      v.boolean(),
      v.description('SSH tunnel is not available to the database'),
    ),
    encrypted_extra_expirations: v.pipe(
      v.record(v.string(), EncryptedExtraExpirationSchema),
      v.description(
        'On `/connection` only: JSONPath of each stored sensitive encrypted_extra field holding a JWT with an exp claim, and when it expires. The signature is not verified.',
      ),
    ),
    encrypted_extra_sensitive_fields: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        "JSONPath of each sensitive encrypted_extra field and its label. On the database GET and on `available`: the engine's declared patterns. On `/connection`: the fields present in the stored encrypted_extra.",
      ),
    ),
    identifier_quote: v.pipe(
      IdentifierQuoteSchema,
      v.description('Characters used to quote identifiers for this dialect'),
    ),
    oauth2_enabled: v.pipe(
      v.boolean(),
      v.description('OAuth2 authentication is enabled on this connection'),
    ),
    partition_value_transform_default: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Default partition value transform the dataset editor offers, or null for none',
      ),
    ),
    supports_dynamic_catalog: v.pipe(
      v.boolean(),
      v.description('The database supports multiple catalogs in a single connection'),
    ),
    supports_file_upload: v.pipe(
      v.boolean(),
      v.description('Users can upload files to the database'),
    ),
    supports_oauth2: v.pipe(v.boolean(), v.description('The database supports OAuth2')),
    supports_offset: v.pipe(
      v.boolean(),
      v.description(
        'The database supports OFFSET in SQL queries. Engines like Elasticsearch SQL return False.',
      ),
    ),
    supports_partition_filter_mapping: v.pipe(
      v.boolean(),
      v.description(
        "The dataset editor offers partition filter mapping on this database's datasets",
      ),
    ),
    supports_schemas: v.pipe(
      v.boolean(),
      v.description('The database uses schemas to organize tables'),
    ),
  }),
)

export type EngineInformation = v.InferOutput<typeof EngineInformationSchema>

export const DatabaseSSHTunnelSchema = v.partial(
  v.object({
    id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('SSH Tunnel ID (for updates)'),
    ),
    password: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    private_key: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    private_key_password: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    server_address: v.pipe(
      v.string(),
      v.regex(/^[A-Za-z0-9._:\-\[\]]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
    server_host_key: v.pipe(
      v.nullable(v.string()),
      v.description(
        "Expected SSH server host key in authorized-key form (e.g. 'ssh-ed25519 AAAA...'). When set, the server's host key is verified against it before the tunnel is opened.",
      ),
    ),
    server_port: v.pipe(v.number(), v.integer()),
    username: v.string(),
  }),
)

export type DatabaseSSHTunnel = v.InferOutput<typeof DatabaseSSHTunnelSchema>

export const DatabaseConnectionSchemaSchema = v.partial(
  v.object({
    allow_ctas: v.pipe(v.boolean(), v.description('Allow CREATE TABLE AS option in SQL Lab')),
    allow_cvas: v.pipe(v.boolean(), v.description('Allow CREATE VIEW AS option in SQL Lab')),
    allow_dml: v.pipe(
      v.boolean(),
      v.description(
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
      ),
    ),
    allow_file_upload: v.pipe(
      v.boolean(),
      v.description(
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
      ),
    ),
    allow_run_async: v.pipe(
      v.boolean(),
      v.description(
        'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
      ),
    ),
    backend: v.pipe(v.nullable(v.string()), v.description('SQLAlchemy engine to use')),
    cache_timeout: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1))),
      v.description(
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
      ),
    ),
    configuration_method: v.pipe(
      v.string(),
      v.description(
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
      ),
    ),
    database_name: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
      v.description('A database name to identify this connection.'),
    ),
    driver: v.pipe(v.nullable(v.string()), v.description('SQLAlchemy driver to use')),
    engine_information: EngineInformationSchema,
    expose_in_sqllab: v.pipe(v.boolean(), v.description('Expose this database to SQLLab')),
    extra: v.pipe(
      v.string(),
      v.description(
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
      ),
    ),
    force_ctas_schema: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
      v.description(
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
      ),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database ID (for updates)')),
    impersonate_user: v.pipe(
      v.boolean(),
      v.description(
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      ),
    ),
    is_managed_externally: v.nullable(v.boolean()),
    masked_encrypted_extra: v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      ),
    ),
    parameters: v.pipe(
      v.record(v.string(), v.any()),
      v.description('DB-specific parameters for configuration'),
    ),
    parameters_schema: v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        'JSONSchema for configuring the database by parameters instead of SQLAlchemy URI',
      ),
    ),
    server_cert: v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      ),
    ),
    sqlalchemy_uri: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description(
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
      ),
    ),
    ssh_tunnel: v.nullable(DatabaseSSHTunnelSchema),
    uuid: v.string(),
  }),
)

export type DatabaseConnectionSchema = v.InferOutput<typeof DatabaseConnectionSchemaSchema>

export const DatabaseFunctionNamesResponseSchema = v.partial(
  v.object({ function_names: v.array(v.string()) }),
)

export type DatabaseFunctionNamesResponse = v.InferOutput<
  typeof DatabaseFunctionNamesResponseSchema
>

export const DatabaseOAuth2TokensDeleteSchemaSchema = v.object({
  token_ids: v.pipe(
    v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
    v.minLength(1),
    v.maxLength(100),
  ),
})

export type DatabaseOAuth2TokensDeleteSchema = v.InferOutput<
  typeof DatabaseOAuth2TokensDeleteSchemaSchema
>

export const DatabaseOAuth2TokensRestApiGetSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type DatabaseOAuth2TokensRestApiGet = v.InferOutput<
  typeof DatabaseOAuth2TokensRestApiGetSchema
>

export const DatabaseOAuth2TokensRestApiGetListUserSchema = v.object({
  email: v.pipe(v.string(), v.maxCodePoints(320)),
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  username: v.pipe(v.string(), v.maxCodePoints(128)),
})

export type DatabaseOAuth2TokensRestApiGetListUser = v.InferOutput<
  typeof DatabaseOAuth2TokensRestApiGetListUserSchema
>

export const DatabaseOAuth2TokensRestApiGetListSchema = v.object({
  access_token_expiration: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  id: v.optional(v.pipe(v.number(), v.integer())),
  user: DatabaseOAuth2TokensRestApiGetListUserSchema,
})

export type DatabaseOAuth2TokensRestApiGetList = v.InferOutput<
  typeof DatabaseOAuth2TokensRestApiGetListSchema
>

export const DatabaseOAuth2TokensRestApiPostSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type DatabaseOAuth2TokensRestApiPost = v.InferOutput<
  typeof DatabaseOAuth2TokensRestApiPostSchema
>

export const DatabaseOAuth2TokensRestApiPutSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type DatabaseOAuth2TokensRestApiPut = v.InferOutput<
  typeof DatabaseOAuth2TokensRestApiPutSchema
>

export const DatabaseRelatedChartSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()), slice_name: v.string(), viz_type: v.string() }),
)

export type DatabaseRelatedChart = v.InferOutput<typeof DatabaseRelatedChartSchema>

export const DatabaseRelatedChartsSchema = v.partial(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Chart count')),
    result: v.pipe(v.array(DatabaseRelatedChartSchema), v.description('A list of dashboards')),
  }),
)

export type DatabaseRelatedCharts = v.InferOutput<typeof DatabaseRelatedChartsSchema>

export const DatabaseRelatedDashboardSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    json_metadata: v.object({}),
    slug: v.string(),
    title: v.string(),
  }),
)

export type DatabaseRelatedDashboard = v.InferOutput<typeof DatabaseRelatedDashboardSchema>

export const DatabaseRelatedDashboardsSchema = v.partial(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Dashboard count')),
    result: v.pipe(v.array(DatabaseRelatedDashboardSchema), v.description('A list of dashboards')),
  }),
)

export type DatabaseRelatedDashboards = v.InferOutput<typeof DatabaseRelatedDashboardsSchema>

export const DatabaseRelatedDatasetSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()), schema: v.string(), table_name: v.string() }),
)

export type DatabaseRelatedDataset = v.InferOutput<typeof DatabaseRelatedDatasetSchema>

export const DatabaseRelatedDatasetsSchema = v.partial(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Dataset count')),
    result: v.pipe(v.array(DatabaseRelatedDatasetSchema), v.description('A list of datasets')),
  }),
)

export type DatabaseRelatedDatasets = v.InferOutput<typeof DatabaseRelatedDatasetsSchema>

export const DatabaseRelatedObjectsResponseSchema = v.partial(
  v.object({
    charts: DatabaseRelatedChartsSchema,
    dashboards: DatabaseRelatedDashboardsSchema,
    datasets: DatabaseRelatedDatasetsSchema,
  }),
)

export type DatabaseRelatedObjectsResponse = v.InferOutput<
  typeof DatabaseRelatedObjectsResponseSchema
>

export const DatabaseRestApiGetSchema = v.object({
  allow_ctas: v.optional(v.nullable(v.boolean())),
  allow_cvas: v.optional(v.nullable(v.boolean())),
  allow_dml: v.optional(v.nullable(v.boolean())),
  allow_file_upload: v.optional(v.nullable(v.boolean())),
  allow_run_async: v.optional(v.nullable(v.boolean())),
  backend: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  cache_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  configuration_method: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  database_name: v.pipe(v.string(), v.maxCodePoints(250)),
  driver: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  engine_information: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  expose_in_sqllab: v.optional(v.nullable(v.boolean())),
  force_ctas_schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
  id: v.optional(v.pipe(v.number(), v.integer())),
  impersonate_user: v.optional(v.nullable(v.boolean())),
  is_managed_externally: v.optional(v.boolean()),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type DatabaseRestApiGet = v.InferOutput<typeof DatabaseRestApiGetSchema>

export const DatabaseRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type DatabaseRestApiGetListUser = v.InferOutput<typeof DatabaseRestApiGetListUserSchema>

export const DatabaseRestApiGetListUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type DatabaseRestApiGetListUser1 = v.InferOutput<typeof DatabaseRestApiGetListUser1Schema>

export const DatabaseRestApiGetListSchema = v.object({
  allow_ctas: v.optional(v.nullable(v.boolean())),
  allow_cvas: v.optional(v.nullable(v.boolean())),
  allow_dml: v.optional(v.nullable(v.boolean())),
  allow_file_upload: v.optional(v.nullable(v.boolean())),
  allow_multi_catalog: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  allow_run_async: v.optional(v.nullable(v.boolean())),
  allows_cost_estimate: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  allows_subquery: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  allows_virtual_table_explore: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  backend: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  changed_by: v.optional(DatabaseRestApiGetListUserSchema),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  configuration_method: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  created_by: v.optional(DatabaseRestApiGetListUser1Schema),
  database_name: v.pipe(v.string(), v.maxCodePoints(250)),
  disable_data_preview: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  disable_drill_to_detail: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  engine_information: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  explore_database_id: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  expose_in_sqllab: v.optional(v.nullable(v.boolean())),
  extra: v.optional(v.nullable(v.string())),
  force_ctas_schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
  id: v.optional(v.pipe(v.number(), v.integer())),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type DatabaseRestApiGetList = v.InferOutput<typeof DatabaseRestApiGetListSchema>

export const DatabaseRestApiPostSchema = v.object({
  allow_ctas: v.optional(
    v.pipe(v.boolean(), v.description('Allow CREATE TABLE AS option in SQL Lab')),
  ),
  allow_cvas: v.optional(
    v.pipe(v.boolean(), v.description('Allow CREATE VIEW AS option in SQL Lab')),
  ),
  allow_dml: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
      ),
    ),
  ),
  allow_file_upload: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
      ),
    ),
  ),
  allow_run_async: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
      ),
    ),
  ),
  cache_timeout: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1))),
      v.description(
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
      ),
    ),
  ),
  configuration_method: v.pipe(
    v.optional(v.picklist(['sqlalchemy_form', 'dynamic_form']), 'sqlalchemy_form'),
    v.description(
      'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    ),
  ),
  database_name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
    v.description('A database name to identify this connection.'),
  ),
  driver: v.optional(v.pipe(v.nullable(v.string()), v.description('SQLAlchemy driver to use'))),
  engine: v.optional(v.pipe(v.nullable(v.string()), v.description('SQLAlchemy engine to use'))),
  expose_in_sqllab: v.optional(
    v.pipe(v.boolean(), v.description('Expose this database to SQLLab')),
  ),
  external_url: v.optional(v.nullable(v.string())),
  extra: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
      ),
    ),
  ),
  force_ctas_schema: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
      v.description(
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
      ),
    ),
  ),
  impersonate_user: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      ),
    ),
  ),
  is_managed_externally: v.optional(v.nullable(v.boolean())),
  masked_encrypted_extra: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      ),
    ),
  ),
  parameters: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description('DB-specific parameters for configuration'),
    ),
  ),
  server_cert: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      ),
    ),
  ),
  sqlalchemy_uri: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description(
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
      ),
    ),
  ),
  ssh_tunnel: v.optional(v.nullable(DatabaseSSHTunnelSchema)),
  uuid: v.optional(v.string()),
})

export type DatabaseRestApiPost = v.InferOutput<typeof DatabaseRestApiPostSchema>

export const DatabaseRestApiPutSchema = v.object({
  allow_ctas: v.optional(
    v.pipe(v.boolean(), v.description('Allow CREATE TABLE AS option in SQL Lab')),
  ),
  allow_cvas: v.optional(
    v.pipe(v.boolean(), v.description('Allow CREATE VIEW AS option in SQL Lab')),
  ),
  allow_dml: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
      ),
    ),
  ),
  allow_file_upload: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
      ),
    ),
  ),
  allow_run_async: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
      ),
    ),
  ),
  cache_timeout: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1))),
      v.description(
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
      ),
    ),
  ),
  configuration_method: v.pipe(
    v.optional(v.picklist(['sqlalchemy_form', 'dynamic_form']), 'sqlalchemy_form'),
    v.description(
      'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    ),
  ),
  database_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
      v.description('A database name to identify this connection.'),
    ),
  ),
  driver: v.optional(v.pipe(v.nullable(v.string()), v.description('SQLAlchemy driver to use'))),
  engine: v.optional(v.pipe(v.nullable(v.string()), v.description('SQLAlchemy engine to use'))),
  expose_in_sqllab: v.optional(
    v.pipe(v.boolean(), v.description('Expose this database to SQLLab')),
  ),
  external_url: v.optional(v.nullable(v.string())),
  extra: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
      ),
    ),
  ),
  force_ctas_schema: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
      v.description(
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
      ),
    ),
  ),
  impersonate_user: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      ),
    ),
  ),
  is_managed_externally: v.optional(v.nullable(v.boolean())),
  masked_encrypted_extra: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      ),
    ),
  ),
  parameters: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description('DB-specific parameters for configuration'),
    ),
  ),
  server_cert: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      ),
    ),
  ),
  sqlalchemy_uri: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
      v.description(
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
      ),
    ),
  ),
  ssh_tunnel: v.optional(v.nullable(DatabaseSSHTunnelSchema)),
  uuid: v.optional(v.string()),
})

export type DatabaseRestApiPut = v.InferOutput<typeof DatabaseRestApiPutSchema>

export const DatabaseSSHTunnelValidationSchema = v.partial(
  v.object({
    id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('SSH Tunnel ID (for updates)'),
    ),
    password: v.nullable(v.string()),
    private_key: v.nullable(v.string()),
    private_key_password: v.nullable(v.string()),
    server_address: v.nullable(v.string()),
    server_host_key: v.nullable(v.string()),
    server_port: v.nullable(v.pipe(v.number(), v.integer())),
    username: v.nullable(v.string()),
  }),
)

export type DatabaseSSHTunnelValidation = v.InferOutput<typeof DatabaseSSHTunnelValidationSchema>

export const DatabaseSchemaAccessForFileUploadResponseSchema = v.partial(
  v.object({
    schemas: v.pipe(
      v.array(v.string()),
      v.description('The list of schemas allowed for the database to upload information'),
    ),
  }),
)

export type DatabaseSchemaAccessForFileUploadResponse = v.InferOutput<
  typeof DatabaseSchemaAccessForFileUploadResponseSchema
>

export const DatabaseTablesResponseSchema = v.partial(
  v.object({
    extra: v.pipe(v.object({}), v.description('Extra data used to specify column metadata')),
    type: v.pipe(v.string(), v.description('table or view')),
    value: v.pipe(v.string(), v.description('The table or view name')),
  }),
)

export type DatabaseTablesResponse = v.InferOutput<typeof DatabaseTablesResponseSchema>

export const DatabaseTestConnectionSchemaSchema = v.object({
  configuration_method: v.pipe(
    v.optional(v.picklist(['sqlalchemy_form', 'dynamic_form']), 'sqlalchemy_form'),
    v.description(
      'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    ),
  ),
  database_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
      v.description('A database name to identify this connection.'),
    ),
  ),
  driver: v.optional(v.pipe(v.nullable(v.string()), v.description('SQLAlchemy driver to use'))),
  engine: v.optional(v.pipe(v.nullable(v.string()), v.description('SQLAlchemy engine to use'))),
  extra: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
      ),
    ),
  ),
  impersonate_user: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      ),
    ),
  ),
  masked_encrypted_extra: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      ),
    ),
  ),
  parameters: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description('DB-specific parameters for configuration'),
    ),
  ),
  server_cert: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      ),
    ),
  ),
  sqlalchemy_uri: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description(
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
      ),
    ),
  ),
  ssh_tunnel: v.optional(v.nullable(DatabaseSSHTunnelSchema)),
})

export type DatabaseTestConnectionSchema = v.InferOutput<typeof DatabaseTestConnectionSchemaSchema>

export const DatabaseValidateParametersSchemaSchema = v.object({
  catalog: v.optional(
    v.pipe(
      v.record(v.string(), v.nullable(v.any())),
      v.description('Gsheets specific column for managing label to sheet urls'),
    ),
  ),
  configuration_method: v.pipe(
    v.picklist(['sqlalchemy_form', 'dynamic_form']),
    v.description(
      'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    ),
  ),
  database_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
      v.description('A database name to identify this connection.'),
    ),
  ),
  driver: v.optional(v.pipe(v.nullable(v.string()), v.description('SQLAlchemy driver to use'))),
  engine: v.pipe(v.string(), v.description('SQLAlchemy engine to use')),
  extra: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
      ),
    ),
  ),
  id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Database ID (for updates)')),
  ),
  impersonate_user: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      ),
    ),
  ),
  masked_encrypted_extra: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      ),
    ),
  ),
  parameters: v.optional(
    v.pipe(
      v.record(v.string(), v.nullable(v.any())),
      v.description('DB-specific parameters for configuration'),
    ),
  ),
  server_cert: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      ),
    ),
  ),
  ssh_tunnel: v.optional(v.nullable(DatabaseSSHTunnelValidationSchema)),
})

export type DatabaseValidateParametersSchema = v.InferOutput<
  typeof DatabaseValidateParametersSchemaSchema
>

export const RlsRoleSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Role ID.')),
    name: v.pipe(v.string(), v.description('Role name.')),
  }),
)

export type RlsRole = v.InferOutput<typeof RlsRoleSchema>

export const RlsFilterSchema = v.object({
  clause: v.optional(v.pipe(v.nullable(v.string()), v.description('RLS filter clause.'))),
  filter_type: v.optional(v.pipe(v.nullable(v.string()), v.description('RLS filter type.'))),
  group_key: v.optional(v.pipe(v.nullable(v.string()), v.description('RLS filter group key.'))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('RLS filter ID.'))),
  inherited: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If the filter is inherited from underlying physical tables.'),
  ),
  name: v.optional(v.pipe(v.string(), v.description('RLS filter name.'))),
  roles: v.pipe(
    v.optional(v.array(RlsRoleSchema), []),
    v.description('Roles associated with the RLS filter.'),
  ),
})

export type RlsFilter = v.InferOutput<typeof RlsFilterSchema>

export const DatasetSchema = v.object({
  cache_timeout: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Duration (in seconds) of the caching timeout for this dataset.'),
    ),
  ),
  column_formats: v.optional(v.pipe(v.object({}), v.description('Column formats.'))),
  columns: v.optional(v.pipe(v.array(v.object({})), v.description('Columns metadata.'))),
  database: v.optional(
    v.pipe(v.object({}), v.description('Database associated with the dataset.')),
  ),
  datasource_name: v.optional(v.pipe(v.string(), v.description('Dataset name.'))),
  default_endpoint: v.optional(
    v.pipe(v.string(), v.description('Default endpoint for the dataset.')),
  ),
  description: v.optional(v.pipe(v.string(), v.description('Dataset description.'))),
  edit_url: v.optional(v.pipe(v.string(), v.description('The URL for editing the dataset.'))),
  editors: v.optional(v.pipe(v.array(SubjectResponseSchema), v.description('List of editors'))),
  extra: v.optional(
    v.pipe(v.object({}), v.description('JSON string containing extra configuration elements.')),
  ),
  fetch_values_predicate: v.optional(
    v.pipe(v.string(), v.description('Predicate used when fetching values from the dataset.')),
  ),
  filter_select: v.optional(
    v.pipe(v.boolean(), v.description('SELECT filter applied to the dataset.')),
  ),
  filter_select_enabled: v.optional(
    v.pipe(v.boolean(), v.description('If the SELECT filter is enabled.')),
  ),
  granularity_sqla: v.optional(
    v.pipe(
      v.array(v.array(v.object({}))),
      v.description(
        'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
      ),
    ),
  ),
  health_check_message: v.optional(v.pipe(v.string(), v.description('Health check message.'))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Dataset ID.'))),
  is_sqllab_view: v.optional(
    v.pipe(v.boolean(), v.description('If the dataset is a SQL Lab view.')),
  ),
  main_dttm_col: v.optional(v.pipe(v.string(), v.description('The main temporal column.'))),
  metrics: v.optional(v.pipe(v.array(v.object({})), v.description('Dataset metrics.'))),
  name: v.optional(v.pipe(v.string(), v.description('Dataset name.'))),
  offset: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Dataset offset.'))),
  order_by_choices: v.optional(
    v.pipe(v.array(v.array(v.string())), v.description('List of order by columns.')),
  ),
  params: v.optional(v.pipe(v.object({}), v.description('Extra params for the dataset.'))),
  perm: v.optional(v.pipe(v.string(), v.description('Permission expression.'))),
  rls_filters: v.pipe(
    v.optional(v.array(RlsFilterSchema), []),
    v.description('Row-level security filters applied to this dataset.'),
  ),
  schema: v.optional(v.pipe(v.string(), v.description('Dataset schema.'))),
  select_star: v.optional(v.pipe(v.string(), v.description('Select all clause.'))),
  sql: v.optional(v.pipe(v.string(), v.description('A SQL statement that defines the dataset.'))),
  table_name: v.optional(
    v.pipe(v.string(), v.description('The name of the table associated with the dataset.')),
  ),
  template_params: v.optional(v.pipe(v.object({}), v.description('Table template params.'))),
  time_grain_sqla: v.optional(
    v.pipe(
      v.array(v.array(v.string())),
      v.description('List of temporal granularities supported by the dataset.'),
    ),
  ),
  type: v.optional(v.pipe(v.string(), v.description('Dataset type.'))),
  uid: v.optional(v.pipe(v.string(), v.description('Dataset unique identifier.'))),
  verbose_map: v.optional(
    v.pipe(v.object({}), v.description('Mapping from raw name to verbose name.')),
  ),
})

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const DatasetCacheWarmUpRequestSchemaSchema = v.object({
  dashboard_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the dashboard to get filters for when warming cache'),
    ),
  ),
  db_name: v.pipe(v.string(), v.description('The name of the database where the table is located')),
  extra_filters: v.optional(
    v.pipe(v.string(), v.description('Extra filters to apply when warming up cache')),
  ),
  table_name: v.pipe(v.string(), v.description('The name of the table to warm up cache for')),
})

export type DatasetCacheWarmUpRequestSchema = v.InferOutput<
  typeof DatasetCacheWarmUpRequestSchemaSchema
>

export const DatasetCacheWarmUpResponseSingleSchema = v.partial(
  v.object({
    chart_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the chart the status belongs to'),
    ),
    viz_error: v.pipe(
      v.string(),
      v.description('Error that occurred when warming cache for chart'),
    ),
    viz_status: v.pipe(v.string(), v.description('Status of the underlying query for the viz')),
  }),
)

export type DatasetCacheWarmUpResponseSingle = v.InferOutput<
  typeof DatasetCacheWarmUpResponseSingleSchema
>

export const DatasetCacheWarmUpResponseSchemaSchema = v.partial(
  v.object({
    result: v.pipe(
      v.array(DatasetCacheWarmUpResponseSingleSchema),
      v.description("A list of each chart's warmup status and errors if any"),
    ),
  }),
)

export type DatasetCacheWarmUpResponseSchema = v.InferOutput<
  typeof DatasetCacheWarmUpResponseSchemaSchema
>

export const DatasetColumnsPutSchema = v.object({
  advanced_data_type: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
  ),
  certification_details: v.optional(v.nullable(v.string())),
  certified_by: v.optional(v.nullable(v.string())),
  column_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  datetime_format: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
  ),
  description: v.optional(v.nullable(v.string())),
  expression: v.optional(v.nullable(v.string())),
  extra: v.optional(v.nullable(v.string())),
  filterable: v.optional(v.boolean()),
  groupby: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.number(), v.integer())),
  is_active: v.optional(v.nullable(v.boolean())),
  is_certified: v.optional(v.nullable(v.boolean())),
  is_dttm: v.optional(v.nullable(v.boolean())),
  partition_transform_is_monotonic: v.optional(v.nullable(v.boolean())),
  partition_value_transform: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      v.description(
        "SQL expression containing a :value placeholder. Filters on this column are mirrored onto the dataset's partition column with the value passed through this transform.",
      ),
    ),
  ),
  python_date_format: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
  ),
  type: v.optional(v.nullable(v.string())),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  verbose_name: v.optional(v.nullable(v.string())),
  warning_markdown: v.optional(v.nullable(v.string())),
})

export type DatasetColumnsPut = v.InferOutput<typeof DatasetColumnsPutSchema>

export const DatasetColumnsRestApiGetSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type DatasetColumnsRestApiGet = v.InferOutput<typeof DatasetColumnsRestApiGetSchema>

export const DatasetColumnsRestApiGetListSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type DatasetColumnsRestApiGetList = v.InferOutput<typeof DatasetColumnsRestApiGetListSchema>

export const DatasetColumnsRestApiPostSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type DatasetColumnsRestApiPost = v.InferOutput<typeof DatasetColumnsRestApiPostSchema>

export const DatasetColumnsRestApiPutSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type DatasetColumnsRestApiPut = v.InferOutput<typeof DatasetColumnsRestApiPutSchema>

export const DatasetDuplicateSchemaSchema = v.object({
  base_model_id: v.pipe(v.number(), v.integer()),
  table_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
})

export type DatasetDuplicateSchema = v.InferOutput<typeof DatasetDuplicateSchemaSchema>

export const DatasetMetricCurrencyPutSchema = v.partial(
  v.object({
    symbol: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    symbolPosition: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  }),
)

export type DatasetMetricCurrencyPut = v.InferOutput<typeof DatasetMetricCurrencyPutSchema>

export const DatasetMetricRestApiGetSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type DatasetMetricRestApiGet = v.InferOutput<typeof DatasetMetricRestApiGetSchema>

export const DatasetMetricRestApiGetListSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type DatasetMetricRestApiGetList = v.InferOutput<typeof DatasetMetricRestApiGetListSchema>

export const DatasetMetricRestApiPostSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type DatasetMetricRestApiPost = v.InferOutput<typeof DatasetMetricRestApiPostSchema>

export const DatasetMetricRestApiPutSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type DatasetMetricRestApiPut = v.InferOutput<typeof DatasetMetricRestApiPutSchema>

export const DatasetMetricsPutSchema = v.object({
  certification_details: v.optional(v.nullable(v.string())),
  certified_by: v.optional(v.nullable(v.string())),
  currency: v.optional(v.nullable(DatasetMetricCurrencyPutSchema)),
  d3format: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)))),
  description: v.optional(v.nullable(v.string())),
  expression: v.string(),
  extra: v.optional(v.nullable(v.string())),
  id: v.optional(v.pipe(v.number(), v.integer())),
  is_certified: v.optional(v.nullable(v.boolean())),
  metric_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  metric_type: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)))),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  verbose_name: v.optional(v.nullable(v.string())),
  warning_markdown: v.optional(v.nullable(v.string())),
  warning_text: v.optional(v.nullable(v.string())),
})

export type DatasetMetricsPut = v.InferOutput<typeof DatasetMetricsPutSchema>

export const DatasetPurgeImpactObjectSchema = v.object({
  archived: v.boolean(),
  name: v.string(),
  url: v.nullable(v.string()),
  uuid: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DatasetPurgeImpactObject = v.InferOutput<typeof DatasetPurgeImpactObjectSchema>

export const DatasetPurgeImpactCollectionSchema = v.object({
  count: v.pipe(v.number(), v.integer(), v.minValue(0)),
  restricted_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
  result: v.array(DatasetPurgeImpactObjectSchema),
})

export type DatasetPurgeImpactCollection = v.InferOutput<typeof DatasetPurgeImpactCollectionSchema>

export const DatasetPurgeImpactSchemaSchema = v.object({
  charts: DatasetPurgeImpactCollectionSchema,
  dashboards: DatasetPurgeImpactCollectionSchema,
  impact_token: v.string(),
})

export type DatasetPurgeImpactSchema = v.InferOutput<typeof DatasetPurgeImpactSchemaSchema>

export const DatasetPurgeRequestSchemaSchema = v.object({
  confirmed_impact_token: v.pipe(v.string(), v.minCodePoints(1)),
})

export type DatasetPurgeRequestSchema = v.InferOutput<typeof DatasetPurgeRequestSchemaSchema>

export const DatasetRelatedChartSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()), slice_name: v.string(), viz_type: v.string() }),
)

export type DatasetRelatedChart = v.InferOutput<typeof DatasetRelatedChartSchema>

export const DatasetRelatedChartsSchema = v.partial(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Chart count')),
    restricted_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Charts the current user cannot access'),
    ),
    result: v.pipe(v.array(DatasetRelatedChartSchema), v.description('A list of dashboards')),
  }),
)

export type DatasetRelatedCharts = v.InferOutput<typeof DatasetRelatedChartsSchema>

export const DatasetRelatedDashboardSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    json_metadata: v.object({}),
    slug: v.string(),
    title: v.string(),
  }),
)

export type DatasetRelatedDashboard = v.InferOutput<typeof DatasetRelatedDashboardSchema>

export const DatasetRelatedDashboardsSchema = v.partial(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Dashboard count')),
    restricted_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Dashboards the current user cannot access'),
    ),
    result: v.pipe(v.array(DatasetRelatedDashboardSchema), v.description('A list of dashboards')),
  }),
)

export type DatasetRelatedDashboards = v.InferOutput<typeof DatasetRelatedDashboardsSchema>

export const DatasetRelatedObjectsResponseSchema = v.partial(
  v.object({ charts: DatasetRelatedChartsSchema, dashboards: DatasetRelatedDashboardsSchema }),
)

export type DatasetRelatedObjectsResponse = v.InferOutput<
  typeof DatasetRelatedObjectsResponseSchema
>

export const DatasetRestApiGetUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type DatasetRestApiGetUser1 = v.InferOutput<typeof DatasetRestApiGetUser1Schema>

export const DatasetRestApiGetTableColumnSchema = v.object({
  advanced_data_type: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  certification_details: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  certified_by: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  column_name: v.pipe(v.string(), v.maxCodePoints(255)),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  description: v.optional(v.nullable(v.string())),
  expression: v.optional(v.nullable(v.string())),
  extra: v.optional(v.nullable(v.string())),
  filterable: v.optional(v.nullable(v.boolean())),
  groupby: v.optional(v.nullable(v.boolean())),
  id: v.optional(v.pipe(v.number(), v.integer())),
  is_active: v.optional(v.nullable(v.boolean())),
  is_certified: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  is_dttm: v.optional(v.nullable(v.boolean())),
  partition_transform_is_monotonic: v.optional(v.nullable(v.boolean())),
  partition_value_transform: v.optional(v.nullable(v.string())),
  python_date_format: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  type: v.optional(v.nullable(v.string())),
  type_generic: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  verbose_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1024)))),
  warning_markdown: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
})

export type DatasetRestApiGetTableColumn = v.InferOutput<typeof DatasetRestApiGetTableColumnSchema>

export const DatasetRestApiGetUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type DatasetRestApiGetUser = v.InferOutput<typeof DatasetRestApiGetUserSchema>

export const DatasetRestApiGetDatabaseSchema = v.object({
  allow_multi_catalog: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  backend: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  database_name: v.pipe(v.string(), v.maxCodePoints(250)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type DatasetRestApiGetDatabase = v.InferOutput<typeof DatasetRestApiGetDatabaseSchema>

export const DatasetRestApiGetSubjectSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type DatasetRestApiGetSubject = v.InferOutput<typeof DatasetRestApiGetSubjectSchema>

export const DatasetRestApiGetSqlMetricSchema = v.object({
  certification_details: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  certified_by: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  currency: v.optional(v.nullable(v.any())),
  d3format: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(128)))),
  description: v.optional(v.nullable(v.string())),
  expression: v.string(),
  extra: v.optional(v.nullable(v.string())),
  id: v.optional(v.pipe(v.number(), v.integer())),
  is_certified: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  metric_name: v.pipe(v.string(), v.maxCodePoints(255)),
  metric_type: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(32)))),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  verbose_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1024)))),
  warning_markdown: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  warning_text: v.optional(v.nullable(v.string())),
})

export type DatasetRestApiGetSqlMetric = v.InferOutput<typeof DatasetRestApiGetSqlMetricSchema>

export const DatasetRestApiGetSchema = v.object({
  always_filter_main_dttm: v.optional(v.nullable(v.boolean())),
  cache_timeout: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  catalog: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  changed_by: v.optional(DatasetRestApiGetUser1Schema),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  column_formats: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  columns: v.array(DatasetRestApiGetTableColumnSchema),
  created_by: v.optional(DatasetRestApiGetUserSchema),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  currency_code_column: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
  database: DatasetRestApiGetDatabaseSchema,
  datasource_name: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  datasource_type: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  default_endpoint: v.optional(v.nullable(v.string())),
  description: v.optional(v.nullable(v.string())),
  editors: v.optional(v.array(DatasetRestApiGetSubjectSchema)),
  extra: v.optional(v.nullable(v.string())),
  fetch_values_predicate: v.optional(v.nullable(v.string())),
  filter_select_enabled: v.optional(v.nullable(v.boolean())),
  folders: v.optional(v.nullable(v.any())),
  granularity_sqla: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.number(), v.integer())),
  is_managed_externally: v.optional(v.boolean()),
  is_sqllab_view: v.optional(v.nullable(v.boolean())),
  kind: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  main_dttm_col: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
  metrics: v.array(DatasetRestApiGetSqlMetricSchema),
  name: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  normalize_columns: v.optional(v.nullable(v.boolean())),
  offset: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  order_by_choices: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  partition_column: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
  partition_filter_mapping: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  partition_mapped_column: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
  partition_value_transform_default: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  select_star: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  sql: v.optional(v.nullable(v.string())),
  supports_partition_filter_mapping: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  table_name: v.pipe(v.string(), v.maxCodePoints(250)),
  template_params: v.optional(v.nullable(v.string())),
  time_grain_sqla: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  uid: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  verbose_map: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
})

export type DatasetRestApiGet = v.InferOutput<typeof DatasetRestApiGetSchema>

export const DatasetRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type DatasetRestApiGetListUser = v.InferOutput<typeof DatasetRestApiGetListUserSchema>

export const DatasetRestApiGetListDatabaseSchema = v.object({
  database_name: v.pipe(v.string(), v.maxCodePoints(250)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type DatasetRestApiGetListDatabase = v.InferOutput<
  typeof DatasetRestApiGetListDatabaseSchema
>

export const DatasetRestApiGetListSubjectSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type DatasetRestApiGetListSubject = v.InferOutput<typeof DatasetRestApiGetListSubjectSchema>

export const DatasetRestApiGetListSchema = v.object({
  catalog: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  changed_by: v.optional(DatasetRestApiGetListUserSchema),
  changed_by_name: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  changed_on_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  changed_on_utc: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  database: DatasetRestApiGetListDatabaseSchema,
  datasource_type: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  default_endpoint: v.optional(v.nullable(v.string())),
  description: v.optional(v.nullable(v.string())),
  editors: v.optional(v.array(DatasetRestApiGetListSubjectSchema)),
  explore_url: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  extra: v.optional(v.nullable(v.string())),
  id: v.optional(v.pipe(v.number(), v.integer())),
  kind: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  sql: v.optional(v.nullable(v.string())),
  table_name: v.pipe(v.string(), v.maxCodePoints(250)),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type DatasetRestApiGetList = v.InferOutput<typeof DatasetRestApiGetListSchema>

export const DatasetRestApiPostSchema = v.object({
  always_filter_main_dttm: v.optional(v.boolean(), false),
  catalog: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)))),
  currency_code_column: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
  ),
  database: v.pipe(v.number(), v.integer()),
  editors: v.optional(
    v.array(
      v.union([
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
        v.strictObject({
          id: v.pipe(v.number(), v.integer(), v.minValue(1)),
          type: v.picklist(['user', 'role', 'group', 'subject']),
        }),
      ]),
    ),
  ),
  external_url: v.optional(v.nullable(v.string())),
  is_managed_externally: v.optional(v.nullable(v.boolean())),
  normalize_columns: v.optional(v.boolean(), false),
  partition_column: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
  ),
  partition_mapped_column: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
  ),
  schema: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)))),
  sql: v.optional(v.nullable(v.string())),
  table_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
  template_params: v.optional(v.nullable(v.string())),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type DatasetRestApiPost = v.InferOutput<typeof DatasetRestApiPostSchema>

type FolderType = {
  children?: (FolderType[] | null) | undefined
  description?: (string | null) | undefined
  name?: string | undefined
  type?: 'metric' | 'column' | 'folder' | undefined
  uuid: string
}

export const FolderSchema: v.GenericSchema<FolderType> = v.object({
  children: v.optional(v.nullable(v.array(v.lazy(() => FolderSchema)))),
  description: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
  ),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
  type: v.optional(v.picklist(['metric', 'column', 'folder'])),
  uuid: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type Folder = v.InferOutput<typeof FolderSchema>

export const DatasetRestApiPutSchema = v.object({
  always_filter_main_dttm: v.optional(v.boolean(), false),
  cache_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  catalog: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)))),
  columns: v.optional(v.array(DatasetColumnsPutSchema)),
  currency_code_column: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
  ),
  database_id: v.optional(v.pipe(v.number(), v.integer())),
  default_endpoint: v.optional(v.nullable(v.string())),
  description: v.optional(v.nullable(v.string())),
  editors: v.optional(
    v.array(
      v.union([
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
        v.strictObject({
          id: v.pipe(v.number(), v.integer(), v.minValue(1)),
          type: v.picklist(['user', 'role', 'group', 'subject']),
        }),
      ]),
    ),
  ),
  external_url: v.optional(v.nullable(v.string())),
  extra: v.optional(v.nullable(v.string())),
  fetch_values_predicate: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
  ),
  filter_select_enabled: v.optional(v.nullable(v.boolean())),
  folders: v.optional(v.array(FolderSchema)),
  is_managed_externally: v.optional(v.nullable(v.boolean())),
  is_sqllab_view: v.optional(v.nullable(v.boolean())),
  main_dttm_col: v.optional(v.nullable(v.string())),
  metrics: v.optional(v.array(DatasetMetricsPutSchema)),
  normalize_columns: v.optional(v.nullable(v.boolean())),
  offset: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  partition_column: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
  ),
  partition_mapped_column: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
  ),
  schema: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
  sql: v.optional(v.nullable(v.string())),
  table_name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)))),
  template_params: v.optional(v.nullable(v.string())),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type DatasetRestApiPut = v.InferOutput<typeof DatasetRestApiPutSchema>

export const DatasourceQueryOrderSchema = v.object({
  column: v.pipe(v.string(), v.description('Metric or dimension name to sort by.')),
  descending: v.pipe(v.optional(v.boolean(), true), v.description('Sort this column descending.')),
})

export type DatasourceQueryOrder = v.InferOutput<typeof DatasourceQueryOrderSchema>

export const DatasourceQuerySchemaSchema = v.object({
  cache_timeout: v.pipe(
    v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1))), null),
    v.description('Seconds to cache for; -1 disables caching.'),
  ),
  dimensions: v.optional(
    v.pipe(v.array(v.any()), v.description('Dimension/column names to group by.')),
  ),
  filters: v.optional(
    v.pipe(v.array(ChartDataFilterSchema), v.description('Filters to apply, AND-ed together.')),
  ),
  force: v.optional(v.boolean(), false),
  limit: v.pipe(
    v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000))), null),
    v.description('Rows to return. Also clamped server-side by ROW_LIMIT.'),
  ),
  metrics: v.optional(
    v.pipe(
      v.array(v.any()),
      v.description(
        'Saved metric names, or ad-hoc metric objects (datasets only). See ChartDataAdhocMetricSchema.',
      ),
    ),
  ),
  offset: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
    v.description('Rows to skip, for pagination.'),
  ),
  order: v.optional(
    v.pipe(
      v.array(DatasourceQueryOrderSchema),
      v.description('Ordering terms, applied in sequence. Each carries its own direction.'),
    ),
  ),
  result_format: v.pipe(
    v.optional(v.picklist(['csv', 'json', 'xlsx', 'arrow']), 'json'),
    v.description("'json' (default) or 'arrow' for an Arrow IPC stream."),
  ),
  semantic_selection_version: v.pipe(
    v.optional(v.nullable(v.string()), null),
    v.description(
      'Identity version from datasource metadata, after selecting its current metric and dimension IDs. Never infer legacy IDs.',
    ),
  ),
  time_column: v.pipe(
    v.optional(v.nullable(v.string()), null),
    v.description(
      'Temporal column the time range applies to. Inferred from the datasource when omitted.',
    ),
  ),
  time_grain: v.pipe(
    v.optional(v.nullable(v.string()), null),
    v.description("ISO 8601 duration, e.g. 'P1D' or 'PT1H'."),
  ),
  time_range: v.pipe(
    v.optional(v.nullable(v.string()), null),
    v.description("e.g. 'Last 30 days' or '2024-01-01 : 2024-12-31'."),
  ),
  use_cache: v.optional(v.boolean(), true),
})

export type DatasourceQuerySchema = v.InferOutput<typeof DatasourceQuerySchemaSchema>

export const DistinctResultResponseSchema = v.partial(
  v.object({ text: v.pipe(v.string(), v.description('The distinct item')) }),
)

export type DistinctResultResponse = v.InferOutput<typeof DistinctResultResponseSchema>

export const DistincResponseSchemaSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of distinct values'),
    ),
    result: v.array(DistinctResultResponseSchema),
  }),
)

export type DistincResponseSchema = v.InferOutput<typeof DistincResponseSchemaSchema>

export const EmbeddedDashboardConfigSchema = v.object({ allowed_domains: v.array(v.string()) })

export type EmbeddedDashboardConfig = v.InferOutput<typeof EmbeddedDashboardConfigSchema>

export const User1Schema = v.partial(
  v.object({
    first_name: v.string(),
    id: v.pipe(v.number(), v.integer()),
    last_name: v.string(),
    username: v.string(),
  }),
)

export type User1 = v.InferOutput<typeof User1Schema>

export const EmbeddedDashboardResponseSchemaSchema = v.partial(
  v.object({
    allowed_domains: v.array(v.string()),
    changed_by: User1Schema,
    changed_on: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dashboard_id: v.string(),
    uuid: v.string(),
  }),
)

export type EmbeddedDashboardResponseSchema = v.InferOutput<
  typeof EmbeddedDashboardResponseSchemaSchema
>

export const EmbeddedDashboardRestApiGetSchema = v.partial(
  v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type EmbeddedDashboardRestApiGet = v.InferOutput<typeof EmbeddedDashboardRestApiGetSchema>

export const EmbeddedDashboardRestApiGetListSchema = v.partial(
  v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type EmbeddedDashboardRestApiGetList = v.InferOutput<
  typeof EmbeddedDashboardRestApiGetListSchema
>

export const EmbeddedDashboardRestApiPostSchema = v.partial(
  v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type EmbeddedDashboardRestApiPost = v.InferOutput<typeof EmbeddedDashboardRestApiPostSchema>

export const EmbeddedDashboardRestApiPutSchema = v.partial(
  v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type EmbeddedDashboardRestApiPut = v.InferOutput<typeof EmbeddedDashboardRestApiPutSchema>

export const EncryptedExtraHintSchemaSchema = v.object({
  expired: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether the stored JWT has expired; null when expires_at is null'),
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'When the stored JWT expires, from its exp claim, in UTC; null when the value is not a JWT with an exp claim',
      ),
    ),
  ),
  label: v.pipe(v.string(), v.description('Human readable name of the masked field')),
  path: v.pipe(v.string(), v.description('JSONPath of the masked field')),
  suffix: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Last characters of the stored value (of the base64 body for a PEM key), null when the value is too short to reveal any',
      ),
    ),
  ),
})

export type EncryptedExtraHintSchema = v.InferOutput<typeof EncryptedExtraHintSchemaSchema>

export const EncryptedExtraHintsResponseSchemaSchema = v.partial(
  v.object({ result: v.array(EncryptedExtraHintSchemaSchema) }),
)

export type EncryptedExtraHintsResponseSchema = v.InferOutput<
  typeof EncryptedExtraHintsResponseSchemaSchema
>

export const EstimateQueryCostSchemaSchema = v.object({
  catalog: v.optional(v.pipe(v.nullable(v.string()), v.description('The database catalog'))),
  database_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The database id')),
  schema: v.optional(v.pipe(v.nullable(v.string()), v.description('The database schema'))),
  sql: v.pipe(v.string(), v.description('The SQL query to estimate')),
  template_params: v.optional(v.pipe(v.object({}), v.description('The SQL query template params'))),
})

export type EstimateQueryCostSchema = v.InferOutput<typeof EstimateQueryCostSchemaSchema>

export const ExecutePayloadSchemaSchema = v.object({
  catalog: v.optional(v.nullable(v.string())),
  client_id: v.optional(v.nullable(v.string())),
  ctas_method: v.optional(v.nullable(v.string())),
  database_id: v.pipe(v.number(), v.integer()),
  expand_data: v.optional(v.nullable(v.boolean())),
  queryLimit: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  runAsync: v.optional(v.nullable(v.boolean())),
  schema: v.optional(v.nullable(v.string())),
  select_as_cta: v.optional(v.nullable(v.boolean())),
  sql: v.string(),
  sql_editor_id: v.optional(v.nullable(v.string())),
  tab: v.optional(v.nullable(v.string())),
  templateParams: v.optional(v.nullable(v.string())),
  tmp_table_name: v.optional(
    v.nullable(v.pipe(v.string(), v.regex(/^([A-Za-z_][A-Za-z0-9_]*)?\Z/))),
  ),
})

export type ExecutePayloadSchema = v.InferOutput<typeof ExecutePayloadSchemaSchema>

export const SliceSchema = v.partial(
  v.object({
    cache_timeout: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Duration (in seconds) of the caching timeout for this chart.'),
    ),
    certification_details: v.pipe(v.string(), v.description('Details of the certification.')),
    certified_by: v.pipe(
      v.string(),
      v.description('Person or group that has certified this dashboard.'),
    ),
    changed_on: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the last modification.'),
    ),
    changed_on_humanized: v.pipe(
      v.string(),
      v.description('Timestamp of the last modification in human readable form.'),
    ),
    datasource: v.pipe(v.string(), v.description('Datasource identifier.')),
    description: v.pipe(v.string(), v.description('Slice description.')),
    description_markeddown: v.pipe(
      v.string(),
      v.description('Sanitized HTML version of the chart description.'),
    ),
    edit_url: v.pipe(v.string(), v.description('The URL for editing the slice.')),
    editors: v.pipe(v.array(SubjectResponseSchema), v.description('List of editors')),
    form_data: v.pipe(v.object({}), v.description('Form data associated with the slice.')),
    is_managed_externally: v.pipe(
      v.boolean(),
      v.description('If the chart is managed outside externally.'),
    ),
    localized_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The slice name resolved for the viewer's locale (read-only). Falls back to slice_name when no translation applies.",
      ),
      v.metadata({ readOnly: true }),
    ),
    modified: v.pipe(v.string(), v.description('Last modification in human readable form.')),
    query_context: v.pipe(v.object({}), v.description('The context associated with the query.')),
    slice_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The slice ID.')),
    slice_name: v.pipe(v.string(), v.description('The slice name.')),
    slice_url: v.pipe(v.string(), v.description('The slice URL.')),
  }),
)

export type Slice = v.InferOutput<typeof SliceSchema>

export const ExploreContextSchemaSchema = v.partial(
  v.object({
    dataset: DatasetSchema,
    form_data: v.pipe(
      v.object({}),
      v.description("Form data from the Explore controls used to form the chart's data query."),
    ),
    message: v.pipe(v.string(), v.description('Any message related to the processed request.')),
    slice: SliceSchema,
  }),
)

export type ExploreContextSchema = v.InferOutput<typeof ExploreContextSchemaSchema>

export const ExplorePermalinkStateSchemaSchema = v.object({
  chartState: v.optional(
    v.pipe(
      v.nullable(v.object({})),
      v.description(
        'Chart-level state for stateful tables (column filters, sorting, column order)',
      ),
    ),
  ),
  formData: v.pipe(v.object({}), v.description('Chart form data')),
  urlParams: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.nullable(v.any()), v.description('URL Parameter key-value pair'))),
      ),
      v.description('URL Parameters'),
    ),
  ),
})

export type ExplorePermalinkStateSchema = v.InferOutput<typeof ExplorePermalinkStateSchemaSchema>

export const FormDataPostSchemaSchema = v.object({
  chart_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('The chart ID'))),
  datasource_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The datasource ID')),
  datasource_type: v.pipe(
    v.picklist(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view']),
    v.description('The datasource type'),
  ),
  form_data: v.pipe(v.string(), v.description('Any type of JSON supported text.')),
})

export type FormDataPostSchema = v.InferOutput<typeof FormDataPostSchemaSchema>

export const FormDataPutSchemaSchema = v.object({
  chart_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('The chart ID'))),
  datasource_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The datasource ID')),
  datasource_type: v.pipe(
    v.picklist(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view']),
    v.description('The datasource type'),
  ),
  form_data: v.pipe(v.string(), v.description('Any type of JSON supported text.')),
})

export type FormDataPutSchema = v.InferOutput<typeof FormDataPutSchemaSchema>

export const FormatQueryPayloadSchemaSchema = v.object({
  database_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('The database id')),
  ),
  engine: v.optional(v.nullable(v.string())),
  sql: v.string(),
  template_params: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The SQL query template params as JSON string')),
  ),
})

export type FormatQueryPayloadSchema = v.InferOutput<typeof FormatQueryPayloadSchemaSchema>

export const GetFavStarIdsSchemaSchema = v.partial(
  v.object({
    result: v.pipe(
      v.array(ChartFavStarResponseResultSchema),
      v.description('A list of results for each corresponding chart in the request'),
    ),
  }),
)

export type GetFavStarIdsSchema = v.InferOutput<typeof GetFavStarIdsSchemaSchema>

export const GetOrCreateDatasetSchemaSchema = v.object({
  always_filter_main_dttm: v.optional(v.boolean(), false),
  catalog: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
      v.description('The catalog the table belongs to'),
    ),
  ),
  database_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('ID of database table belongs to'),
  ),
  normalize_columns: v.optional(v.boolean(), false),
  schema: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
      v.description('The schema the table belongs to'),
    ),
  ),
  table_name: v.pipe(v.string(), v.description('Name of table')),
  template_params: v.optional(v.pipe(v.string(), v.description('Template params for the table'))),
})

export type GetOrCreateDatasetSchema = v.InferOutput<typeof GetOrCreateDatasetSchemaSchema>

export const GroupPostSchemaSchema = v.object({
  description: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))),
      v.description('Group description'),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
      v.description('Group label'),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('Group name'),
  ),
  roles: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('Group roles'))),
  users: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('Group users'))),
})

export type GroupPostSchema = v.InferOutput<typeof GroupPostSchemaSchema>

export const GroupPutSchemaSchema = v.partial(
  v.object({
    description: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))),
      v.description('Group description'),
    ),
    label: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
      v.description('Group label'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('Group name'),
    ),
    roles: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('Group roles')),
    users: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('Group users')),
  }),
)

export type GroupPutSchema = v.InferOutput<typeof GroupPutSchemaSchema>

export const ResourceSchema = v.object({ id: v.string(), type: v.literal('dashboard') })

export type Resource = v.InferOutput<typeof ResourceSchema>

export const RlsRuleSchema = v.strictObject({
  clause: v.string(),
  dataset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
})

export type RlsRule = v.InferOutput<typeof RlsRuleSchema>

export const User2Schema = v.partial(
  v.object({
    attributes: v.nullable(v.record(v.string(), v.nullable(v.any()))),
    first_name: v.string(),
    last_name: v.string(),
    username: v.string(),
  }),
)

export type User2 = v.InferOutput<typeof User2Schema>

export const GuestTokenCreateSchema = v.object({
  datasets: v.pipe(
    v.optional(v.nullable(v.array(v.pipe(v.number(), v.integer()))), null),
    v.description(
      'Optional allowlist of dataset IDs the guest may access. When omitted all datasets linked to the embedded dashboard are accessible, preserving the default behaviour.',
    ),
  ),
  resources: v.array(ResourceSchema),
  rls: v.array(RlsRuleSchema),
  user: v.optional(User2Schema),
})

export type GuestTokenCreate = v.InferOutput<typeof GuestTokenCreateSchema>

export const LogRestApiGetUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  username: v.pipe(v.string(), v.maxCodePoints(128)),
})

export type LogRestApiGetUser = v.InferOutput<typeof LogRestApiGetUserSchema>

export const LogRestApiGetSchema = v.object({
  action: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(512)))),
  canvas_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  dashboard_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  duration_ms: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  json: v.optional(v.nullable(v.string())),
  referrer: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1024)))),
  slice_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  user: v.optional(LogRestApiGetUserSchema),
  user_id: v.optional(v.nullable(v.any()), null),
})

export type LogRestApiGet = v.InferOutput<typeof LogRestApiGetSchema>

export const LogRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  username: v.pipe(v.string(), v.maxCodePoints(128)),
})

export type LogRestApiGetListUser = v.InferOutput<typeof LogRestApiGetListUserSchema>

export const LogRestApiGetListSchema = v.object({
  action: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(512)))),
  canvas_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  dashboard_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  duration_ms: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  json: v.optional(v.nullable(v.string())),
  referrer: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1024)))),
  slice_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  user: v.optional(LogRestApiGetListUserSchema),
  user_id: v.optional(v.nullable(v.any()), null),
})

export type LogRestApiGetList = v.InferOutput<typeof LogRestApiGetListSchema>

export const LogRestApiPostSchema = v.partial(v.object({ id: v.pipe(v.number(), v.integer()) }))

export type LogRestApiPost = v.InferOutput<typeof LogRestApiPostSchema>

export const LogRestApiPutSchema = v.partial(
  v.object({
    action: v.nullable(v.pipe(v.string(), v.maxCodePoints(512))),
    dttm: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    json: v.nullable(v.string()),
    user: v.nullable(v.any()),
  }),
)

export type LogRestApiPut = v.InferOutput<typeof LogRestApiPutSchema>

export const PartitionMappingPreviewSchemaSchema = v.object({
  is_monotonic: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether the owner has declared the transform order-preserving. Range operators only mirror when they have.',
    ),
  ),
  mapped_column: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
    v.description('Column whose filters would be mirrored'),
  ),
  operator: v.pipe(
    v.optional(v.picklist(['<', '<=', '==', '>', '>=', 'IN']), '=='),
    v.description(
      'Filter operator being mirrored. Only operators the preview can construct are accepted: TEMPORAL_RANGE is mirrored by the query path as two bounds decomposed from a since/until pair, which this request has no way to express.',
    ),
  ),
  partition_column: v.pipe(
    v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))), null),
    v.description(
      'Candidate partition column. The editor previews a mapping before it is saved, so this overrides the stored value; omitted, the stored one is used.',
    ),
  ),
  sample_values: v.pipe(
    v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
      v.minLength(1),
      v.maxLength(50),
    ),
    v.description(
      'Values to evaluate the transform at. A comparison operator takes one; IN takes the whole list.',
    ),
  ),
  validation_partition_values: v.pipe(
    v.optional(
      v.nullable(
        v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^-?[0-9]{1,19}$/))),
          v.minLength(1),
          v.maxLength(3),
        ),
      ),
      null,
    ),
    v.description('One to three existing integer partition keys for explicit data validation'),
  ),
  value_transform: v.pipe(
    v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    v.description('SQL expression containing a :value placeholder'),
  ),
})

export type PartitionMappingPreviewSchema = v.InferOutput<
  typeof PartitionMappingPreviewSchemaSchema
>

export const PasswordRecoveryRequestSchemaSchema = v.object({
  email: v.pipe(v.string(), v.email(), v.minCodePoints(1), v.maxCodePoints(320)),
})

export type PasswordRecoveryRequestSchema = v.InferOutput<
  typeof PasswordRecoveryRequestSchemaSchema
>

export const PasswordRecoveryResetSchemaSchema = v.object({
  password: v.pipe(v.string(), v.minCodePoints(1)),
  token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
})

export type PasswordRecoveryResetSchema = v.InferOutput<typeof PasswordRecoveryResetSchemaSchema>

export const PermissionApiGetSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(100)),
})

export type PermissionApiGet = v.InferOutput<typeof PermissionApiGetSchema>

export const PermissionApiGetListSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(100)),
})

export type PermissionApiGetList = v.InferOutput<typeof PermissionApiGetListSchema>

export const PermissionApiPostSchema = v.object({ name: v.pipe(v.string(), v.maxCodePoints(100)) })

export type PermissionApiPost = v.InferOutput<typeof PermissionApiPostSchema>

export const PermissionApiPutSchema = v.object({ name: v.pipe(v.string(), v.maxCodePoints(100)) })

export type PermissionApiPut = v.InferOutput<typeof PermissionApiPutSchema>

export const QueryResultSchema = v.partial(
  v.object({
    changed_on: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    ctas: v.boolean(),
    db: v.string(),
    dbId: v.pipe(v.number(), v.integer()),
    endDttm: v.number(),
    errorMessage: v.nullable(v.string()),
    executedSql: v.string(),
    extra: v.object({}),
    id: v.string(),
    limit: v.pipe(v.number(), v.integer()),
    limitingFactor: v.string(),
    progress: v.pipe(v.number(), v.integer()),
    queryId: v.pipe(v.number(), v.integer()),
    resultsKey: v.string(),
    rows: v.pipe(v.number(), v.integer()),
    schema: v.string(),
    serverId: v.pipe(v.number(), v.integer()),
    sql: v.string(),
    sqlEditorId: v.string(),
    startDttm: v.number(),
    state: v.string(),
    tab: v.string(),
    tempSchema: v.nullable(v.string()),
    tempTable: v.nullable(v.string()),
    trackingUrl: v.nullable(v.string()),
    user: v.string(),
    userId: v.pipe(v.number(), v.integer()),
  }),
)

export type QueryResult = v.InferOutput<typeof QueryResultSchema>

export const QueryExecutionResponseSchemaSchema = v.partial(
  v.object({
    columns: v.array(v.object({})),
    data: v.array(v.object({})),
    expanded_columns: v.array(v.object({})),
    query: QueryResultSchema,
    query_id: v.pipe(v.number(), v.integer()),
    selected_columns: v.array(v.object({})),
    status: v.string(),
  }),
)

export type QueryExecutionResponseSchema = v.InferOutput<typeof QueryExecutionResponseSchemaSchema>

export const QueryRestApiGetDatabaseSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type QueryRestApiGetDatabase = v.InferOutput<typeof QueryRestApiGetDatabaseSchema>

export const QueryRestApiGetSchema = v.object({
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  client_id: v.pipe(v.string(), v.maxCodePoints(11)),
  database: QueryRestApiGetDatabaseSchema,
  end_result_backend_time: v.optional(v.nullable(v.number())),
  end_time: v.optional(v.nullable(v.number())),
  error_message: v.optional(v.nullable(v.string())),
  executed_sql: v.optional(v.nullable(v.string())),
  id: v.optional(v.pipe(v.number(), v.integer())),
  limit: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  progress: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  results_key: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
  rows: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  select_as_cta: v.optional(v.nullable(v.boolean())),
  select_as_cta_used: v.optional(v.nullable(v.boolean())),
  select_sql: v.optional(v.nullable(v.string())),
  sql: v.optional(v.nullable(v.string())),
  sql_editor_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  start_running_time: v.optional(v.nullable(v.number())),
  start_time: v.optional(v.nullable(v.number())),
  status: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(16)))),
  tab_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  tmp_schema_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  tmp_table_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  tracking_url: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
})

export type QueryRestApiGet = v.InferOutput<typeof QueryRestApiGetSchema>

export const QueryRestApiGetListSchema = v.partial(
  v.object({
    changed_on: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    database: Database1Schema,
    end_time: v.number(),
    executed_sql: v.string(),
    id: v.pipe(v.number(), v.integer()),
    rows: v.pipe(v.number(), v.integer()),
    schema: v.string(),
    sql: v.string(),
    sql_tables: v.pipe(v.any(), v.metadata({ readOnly: true })),
    start_running_time: v.number(),
    start_time: v.number(),
    status: v.string(),
    tab_name: v.string(),
    tmp_table_name: v.string(),
    tracking_url: v.string(),
    user: UserSchema,
  }),
)

export type QueryRestApiGetList = v.InferOutput<typeof QueryRestApiGetListSchema>

export const QueryRestApiPostSchema = v.partial(v.object({ id: v.pipe(v.number(), v.integer()) }))

export type QueryRestApiPost = v.InferOutput<typeof QueryRestApiPostSchema>

export const QueryRestApiPutSchema = v.partial(v.object({ id: v.pipe(v.number(), v.integer()) }))

export type QueryRestApiPut = v.InferOutput<typeof QueryRestApiPutSchema>

export const TablesSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()), schema: v.string(), table_name: v.string() }),
)

export type Tables = v.InferOutput<typeof TablesSchema>

export const RLSRestApiGetSchema = v.partial(
  v.object({
    clause: v.pipe(v.string(), v.description('clause_description')),
    description: v.pipe(v.string(), v.description('description_description')),
    filter_type: v.pipe(v.picklist(['Regular', 'Base']), v.description('filter_type_description')),
    group_key: v.pipe(v.string(), v.description('group_key_description')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('id_description')),
    name: v.pipe(v.string(), v.description('name_description')),
    subjects: v.array(SubjectResponseSchema),
    tables: v.array(TablesSchema),
  }),
)

export type RLSRestApiGet = v.InferOutput<typeof RLSRestApiGetSchema>

export const RLSRestApiGetListSchema = v.partial(
  v.object({
    changed_by: UserSchema,
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    clause: v.pipe(v.string(), v.description('clause_description')),
    description: v.pipe(v.string(), v.description('description_description')),
    filter_type: v.pipe(v.picklist(['Regular', 'Base']), v.description('filter_type_description')),
    group_key: v.pipe(v.string(), v.description('group_key_description')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('id_description')),
    name: v.pipe(v.string(), v.description('name_description')),
    subjects: v.array(SubjectResponseSchema),
    tables: v.array(TablesSchema),
  }),
)

export type RLSRestApiGetList = v.InferOutput<typeof RLSRestApiGetListSchema>

export const RLSRestApiPostSchema = v.object({
  clause: v.pipe(v.string(), v.description('clause_description')),
  description: v.optional(v.pipe(v.nullable(v.string()), v.description('description_description'))),
  filter_type: v.pipe(v.picklist(['Regular', 'Base']), v.description('filter_type_description')),
  group_key: v.optional(v.pipe(v.nullable(v.string()), v.description('group_key_description'))),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('name_description'),
  ),
  subjects: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description(
        'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
      ),
    ),
  ),
  tables: v.pipe(
    v.pipe(v.array(v.pipe(v.number(), v.integer())), v.minLength(1)),
    v.description('tables_description'),
  ),
})

export type RLSRestApiPost = v.InferOutput<typeof RLSRestApiPostSchema>

export const RLSRestApiPutSchema = v.partial(
  v.object({
    clause: v.pipe(v.string(), v.description('clause_description')),
    description: v.pipe(v.nullable(v.string()), v.description('description_description')),
    filter_type: v.pipe(v.picklist(['Regular', 'Base']), v.description('filter_type_description')),
    group_key: v.pipe(v.nullable(v.string()), v.description('group_key_description')),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('name_description'),
    ),
    subjects: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description(
        'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
      ),
    ),
    tables: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.integer())), v.minLength(1)),
      v.description('tables_description'),
    ),
  }),
)

export type RLSRestApiPut = v.InferOutput<typeof RLSRestApiPutSchema>

export const RecentActivitySchema = v.partial(
  v.object({
    action: v.pipe(v.string(), v.description('Action taken describing type of activity')),
    item_title: v.pipe(v.string(), v.description('Title of item')),
    item_type: v.pipe(v.string(), v.description('Type of item, e.g. slice or dashboard')),
    item_url: v.pipe(v.string(), v.description('URL to item')),
    time: v.pipe(v.number(), v.description('Time of activity, in epoch milliseconds')),
    time_delta_humanized: v.pipe(
      v.string(),
      v.description('Human-readable description of how long ago activity took place.'),
    ),
  }),
)

export type RecentActivity = v.InferOutput<typeof RecentActivitySchema>

export const RecentActivityResponseSchemaSchema = v.partial(
  v.object({
    result: v.pipe(
      v.array(RecentActivitySchema),
      v.description('A list of recent activity objects'),
    ),
  }),
)

export type RecentActivityResponseSchema = v.InferOutput<typeof RecentActivityResponseSchemaSchema>

export const RecentActivitySchemaSchema = v.partial(
  v.object({
    action: v.pipe(v.string(), v.description('Action taken describing type of activity')),
    item_title: v.pipe(v.string(), v.description('Title of item')),
    item_type: v.pipe(v.string(), v.description('Type of item, e.g. slice or dashboard')),
    item_url: v.pipe(v.string(), v.description('URL to item')),
    time: v.pipe(v.number(), v.description('Time of activity, in epoch milliseconds')),
    time_delta_humanized: v.pipe(
      v.string(),
      v.description('Human-readable description of how long ago activity took place.'),
    ),
  }),
)

export type RecentActivitySchema = v.InferOutput<typeof RecentActivitySchemaSchema>

export const RelatedResultResponseSchema = v.partial(
  v.object({
    extra: v.pipe(v.object({}), v.description('The extra metadata for related item')),
    text: v.pipe(v.string(), v.description('The related item string representation')),
    value: v.pipe(v.pipe(v.number(), v.integer()), v.description('The related item identifier')),
  }),
)

export type RelatedResultResponse = v.InferOutput<typeof RelatedResultResponseSchema>

export const RelatedResponseSchemaSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of related values'),
    ),
    result: v.array(RelatedResultResponseSchema),
  }),
)

export type RelatedResponseSchema = v.InferOutput<typeof RelatedResponseSchemaSchema>

export const ReportConfigImpactedSchemaSchema = v.partial(
  v.object({
    detail: v.pipe(v.string(), v.description('The offending e-mail address or crontab')),
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    reason: v.pipe(v.string(), v.description("Either 'recipient' or 'frequency'")),
    type: v.string(),
  }),
)

export type ReportConfigImpactedSchema = v.InferOutput<typeof ReportConfigImpactedSchemaSchema>

export const ReportConfigurationSchemaSchema = v.partial(
  v.object({
    alert_minimum_interval: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'Minimum interval between alert executions, in seconds. Values below 120 do not restrict schedules. Falls back to ALERT_MINIMUM_INTERVAL only before this setting has been saved.',
      ),
      v.metadata({ examples: [3600] }),
    ),
    alerts_attach_reports: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether alerts deliver their attachment (screenshot, PDF, CSV or XLSX). When disabled, alerts only send the message and link. Falls back to the FF until a row has first been saved.',
      ),
    ),
    allowed_email_domains: v.pipe(
      v.nullable(v.array(v.string())),
      v.description('E-mail domains accepted as recipients. An empty list allows any domain.'),
      v.metadata({ examples: [['example.com', 'superset.com']] }),
    ),
    date_format_in_email_subject: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Render strftime date placeholders in email subjects. Falls back to the DATE_FORMAT_IN_EMAIL_SUBJECT FF until first saved.',
      ),
    ),
    limit_recipients_to_users: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'When enabled, only e-mail addresses of existing active users are accepted as recipients.',
      ),
    ),
    report_minimum_interval: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'Minimum interval between report executions, in seconds. Values below 120 do not restrict schedules. Falls back to REPORT_MINIMUM_INTERVAL only before this setting has been saved.',
      ),
      v.metadata({ examples: [3600] }),
    ),
  }),
)

export type ReportConfigurationSchema = v.InferOutput<typeof ReportConfigurationSchemaSchema>

export const ReportExecutionLogRestApiGetSchema = v.object({
  end_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  error_message: v.optional(v.nullable(v.string())),
  id: v.optional(v.pipe(v.number(), v.integer())),
  scheduled_dttm: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  state: v.pipe(v.string(), v.maxCodePoints(50)),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  value: v.optional(v.nullable(v.number())),
  value_row_json: v.optional(v.nullable(v.string())),
})

export type ReportExecutionLogRestApiGet = v.InferOutput<typeof ReportExecutionLogRestApiGetSchema>

export const ReportExecutionLogRestApiGetListSchema = v.object({
  end_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  error_message: v.optional(v.nullable(v.string())),
  id: v.optional(v.pipe(v.number(), v.integer())),
  scheduled_dttm: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  state: v.pipe(v.string(), v.maxCodePoints(50)),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  value: v.optional(v.nullable(v.number())),
  value_row_json: v.optional(v.nullable(v.string())),
})

export type ReportExecutionLogRestApiGetList = v.InferOutput<
  typeof ReportExecutionLogRestApiGetListSchema
>

export const ReportExecutionLogRestApiPostSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type ReportExecutionLogRestApiPost = v.InferOutput<
  typeof ReportExecutionLogRestApiPostSchema
>

export const ReportExecutionLogRestApiPutSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type ReportExecutionLogRestApiPut = v.InferOutput<typeof ReportExecutionLogRestApiPutSchema>

export const ReportRecipientConfigJSONSchema = v.partial(
  v.object({ bccTarget: v.string(), ccTarget: v.string(), target: v.string() }),
)

export type ReportRecipientConfigJSON = v.InferOutput<typeof ReportRecipientConfigJSONSchema>

export const ReportRecipientSchema = v.object({
  recipient_config_json: v.optional(ReportRecipientConfigJSONSchema),
  type: v.pipe(
    v.picklist(['Email', 'Slack', 'SlackV2', 'Webhook', 'Teams']),
    v.description('The recipient type, check spec for valid options'),
  ),
})

export type ReportRecipient = v.InferOutput<typeof ReportRecipientSchema>

export const ReportScheduleRestApiGetSliceSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    slice_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    viz_type: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type ReportScheduleRestApiGetSlice = v.InferOutput<
  typeof ReportScheduleRestApiGetSliceSchema
>

export const ReportScheduleRestApiGetDashboardSchema = v.partial(
  v.object({
    dashboard_title: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
    id: v.pipe(v.number(), v.integer()),
  }),
)

export type ReportScheduleRestApiGetDashboard = v.InferOutput<
  typeof ReportScheduleRestApiGetDashboardSchema
>

export const ReportScheduleRestApiGetDatabaseSchema = v.object({
  database_name: v.pipe(v.string(), v.maxCodePoints(250)),
  id: v.optional(v.pipe(v.number(), v.integer())),
})

export type ReportScheduleRestApiGetDatabase = v.InferOutput<
  typeof ReportScheduleRestApiGetDatabaseSchema
>

export const ReportScheduleRestApiGetSubjectSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type ReportScheduleRestApiGetSubject = v.InferOutput<
  typeof ReportScheduleRestApiGetSubjectSchema
>

export const ReportScheduleRestApiGetReportRecipientsSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  recipient_config_json: v.optional(v.nullable(v.string())),
  type: v.pipe(v.string(), v.maxCodePoints(50)),
})

export type ReportScheduleRestApiGetReportRecipients = v.InferOutput<
  typeof ReportScheduleRestApiGetReportRecipientsSchema
>

export const ReportScheduleRestApiGetUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ReportScheduleRestApiGetUser = v.InferOutput<typeof ReportScheduleRestApiGetUserSchema>

export const ReportScheduleRestApiGetUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ReportScheduleRestApiGetUser1 = v.InferOutput<
  typeof ReportScheduleRestApiGetUser1Schema
>

export const ReportScheduleRestApiGetSchema = v.object({
  active: v.optional(v.nullable(v.boolean())),
  chart: v.optional(ReportScheduleRestApiGetSliceSchema),
  context_markdown: v.optional(v.nullable(v.string())),
  creation_method: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  crontab: v.pipe(v.string(), v.maxCodePoints(1000)),
  custom_width: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  dashboard: v.optional(ReportScheduleRestApiGetDashboardSchema),
  database: v.optional(ReportScheduleRestApiGetDatabaseSchema),
  description: v.optional(v.nullable(v.string())),
  editors: v.optional(v.array(ReportScheduleRestApiGetSubjectSchema)),
  email_subject: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  extra: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  force_screenshot: v.optional(v.nullable(v.boolean())),
  grace_period: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.number(), v.integer())),
  include_cta: v.optional(v.nullable(v.boolean())),
  last_eval_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_state: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
  last_value: v.optional(v.nullable(v.number())),
  last_value_row_json: v.optional(v.nullable(v.string())),
  log_retention: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(v.string(), v.maxCodePoints(150)),
  recipients: v.array(ReportScheduleRestApiGetReportRecipientsSchema),
  report_format: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
  retry_max_attempts: v.optional(v.pipe(v.number(), v.integer())),
  retry_notify_owners: v.optional(v.boolean()),
  retry_notify_recipients: v.optional(v.boolean()),
  retry_on_failure: v.optional(v.boolean()),
  run_alert_query_as: v.optional(ReportScheduleRestApiGetUserSchema),
  run_alert_query_as_type: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
  run_as: v.optional(ReportScheduleRestApiGetUser1Schema),
  run_as_type: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
  send_failed_reports: v.optional(v.boolean()),
  sql: v.optional(v.nullable(v.string())),
  timezone: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  type: v.pipe(v.string(), v.maxCodePoints(50)),
  validator_config_json: v.optional(v.nullable(v.string())),
  validator_type: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
  working_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type ReportScheduleRestApiGet = v.InferOutput<typeof ReportScheduleRestApiGetSchema>

export const ReportScheduleRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ReportScheduleRestApiGetListUser = v.InferOutput<
  typeof ReportScheduleRestApiGetListUserSchema
>

export const ReportScheduleRestApiGetListUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ReportScheduleRestApiGetListUser1 = v.InferOutput<
  typeof ReportScheduleRestApiGetListUser1Schema
>

export const ReportScheduleRestApiGetListSubjectSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type ReportScheduleRestApiGetListSubject = v.InferOutput<
  typeof ReportScheduleRestApiGetListSubjectSchema
>

export const ReportScheduleRestApiGetListReportRecipientsSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  type: v.pipe(v.string(), v.maxCodePoints(50)),
})

export type ReportScheduleRestApiGetListReportRecipients = v.InferOutput<
  typeof ReportScheduleRestApiGetListReportRecipientsSchema
>

export const ReportScheduleRestApiGetListUser2Schema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type ReportScheduleRestApiGetListUser2 = v.InferOutput<
  typeof ReportScheduleRestApiGetListUser2Schema
>

export const ReportScheduleRestApiGetListSchema = v.object({
  active: v.optional(v.nullable(v.boolean())),
  changed_by: v.optional(ReportScheduleRestApiGetListUserSchema),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  chart_id: v.optional(v.nullable(v.any()), null),
  created_by: v.optional(ReportScheduleRestApiGetListUser1Schema),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  creation_method: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  crontab: v.pipe(v.string(), v.maxCodePoints(1000)),
  crontab_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  dashboard_id: v.optional(v.nullable(v.any()), null),
  description: v.optional(v.nullable(v.string())),
  editors: v.optional(v.array(ReportScheduleRestApiGetListSubjectSchema)),
  extra: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_eval_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_state: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
  name: v.pipe(v.string(), v.maxCodePoints(150)),
  recipients: v.array(ReportScheduleRestApiGetListReportRecipientsSchema),
  report_format: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
  retry_max_attempts: v.optional(v.pipe(v.number(), v.integer())),
  retry_notify_owners: v.optional(v.boolean()),
  retry_notify_recipients: v.optional(v.boolean()),
  retry_on_failure: v.optional(v.boolean()),
  run_as: v.optional(ReportScheduleRestApiGetListUser2Schema),
  run_as_type: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
  send_failed_reports: v.optional(v.boolean()),
  timezone: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  type: v.pipe(v.string(), v.maxCodePoints(50)),
})

export type ReportScheduleRestApiGetList = v.InferOutput<typeof ReportScheduleRestApiGetListSchema>

export const ValidatorConfigJSONSchema = v.partial(
  v.object({
    op: v.pipe(
      v.picklist(['<', '<=', '>', '>=', '==', '!=']),
      v.description('The operation to compare with a threshold to apply to the SQL output\n'),
    ),
    threshold: v.number(),
  }),
)

export type ValidatorConfigJSON = v.InferOutput<typeof ValidatorConfigJSONSchema>

export const ReportScheduleRestApiPostSchema = v.object({
  active: v.optional(v.boolean()),
  chart: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  context_markdown: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Markdown description')),
  ),
  creation_method: v.optional(
    v.pipe(
      v.picklist(['charts', 'dashboards', 'alerts_reports']),
      v.description(
        'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
      ),
    ),
  ),
  crontab: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
    v.description(
      'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
    ),
    v.metadata({ examples: ['*/5 * * * *'] }),
  ),
  custom_width: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Custom width of the screenshot in pixels'),
      v.metadata({ examples: [1000] }),
    ),
  ),
  dashboard: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  database: v.optional(v.pipe(v.number(), v.integer())),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Use a nice description to give context to this Alert/Report'),
      v.metadata({ examples: ['Daily sales dashboard to marketing'] }),
    ),
  ),
  editors: v.optional(
    v.array(
      v.pipe(
        v.union([
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
          v.strictObject({
            id: v.pipe(v.number(), v.integer(), v.minValue(1)),
            type: v.picklist(['user', 'role', 'group', 'subject']),
          }),
        ]),
        v.description('Subject IDs or explicit principal references that can alter the report.'),
      ),
    ),
  ),
  email_subject: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The report schedule subject line'),
      v.metadata({ examples: ['[Report]  Report name: Dashboard or chart name'] }),
    ),
  ),
  extra: v.optional(v.object({})),
  force_screenshot: v.optional(v.boolean()),
  grace_period: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
      ),
      v.metadata({ examples: [14400] }),
    ),
  ),
  include_cta: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
      ),
    ),
  ),
  log_retention: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('How long to keep the logs around for this report (in days)'),
      v.metadata({ examples: [90] }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
    v.description('The report schedule name.'),
    v.metadata({ examples: ['Daily dashboard email'] }),
  ),
  recipients: v.optional(v.array(ReportRecipientSchema)),
  report_format: v.optional(
    v.pipe(
      v.picklist(['PDF', 'PNG', 'CSV', 'XLSX', 'TEXT', 'NONE']),
      v.description(
        'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
      ),
    ),
  ),
  retry_max_attempts: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)), 3),
    v.description('Maximum number of retry attempts (1–10)'),
    v.metadata({ examples: [3] }),
  ),
  retry_notify_owners: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Notify report owners on each retry attempt'),
  ),
  retry_notify_recipients: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Notify report recipients on each retry attempt'),
  ),
  retry_on_failure: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Enable automatic retries on report failure'),
  ),
  run_alert_query_as: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
      ),
    ),
  ),
  run_alert_query_as_type: v.optional(
    v.pipe(
      v.nullable(v.literal('fixed_user')),
      v.description('Alert query executor type; null inherits run_as.'),
    ),
  ),
  run_as: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
      ),
    ),
  ),
  run_as_type: v.optional(
    v.pipe(
      v.nullable(v.literal('fixed_user')),
      v.description('Explicit executor type; fixed_user requires run_as.'),
    ),
  ),
  send_failed_reports: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Send the failed report to all recipients after retries are exhausted'),
  ),
  sql: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
      ),
      v.metadata({ examples: ['SELECT value FROM time_series_table'] }),
    ),
  ),
  timezone: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('A timezone string that represents the location of the timezone.'),
    ),
  ),
  type: v.pipe(v.picklist(['Alert', 'Report']), v.description('The report schedule type')),
  validator_config_json: v.optional(ValidatorConfigJSONSchema),
  validator_type: v.optional(
    v.pipe(
      v.picklist(['not null', 'operator']),
      v.description(
        'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
      ),
    ),
  ),
  working_timeout: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        "If an alert is staled at a working state, how long until it's state is reset to error",
      ),
      v.metadata({ examples: [3600] }),
    ),
  ),
})

export type ReportScheduleRestApiPost = v.InferOutput<typeof ReportScheduleRestApiPostSchema>

export const ReportScheduleRestApiPutSchema = v.partial(
  v.object({
    active: v.boolean(),
    chart: v.nullable(v.pipe(v.number(), v.integer())),
    context_markdown: v.pipe(v.nullable(v.string()), v.description('Markdown description')),
    creation_method: v.pipe(
      v.nullable(v.picklist(['charts', 'dashboards', 'alerts_reports'])),
      v.description(
        'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
      ),
    ),
    crontab: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
      v.description(
        'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
      ),
    ),
    custom_width: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Custom width of the screenshot in pixels'),
      v.metadata({ examples: [1000] }),
    ),
    dashboard: v.nullable(v.pipe(v.number(), v.integer())),
    database: v.nullable(v.pipe(v.number(), v.integer())),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('Use a nice description to give context to this Alert/Report'),
      v.metadata({ examples: ['Daily sales dashboard to marketing'] }),
    ),
    editors: v.array(
      v.pipe(
        v.union([
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
          v.strictObject({
            id: v.pipe(v.number(), v.integer(), v.minValue(1)),
            type: v.picklist(['user', 'role', 'group', 'subject']),
          }),
        ]),
        v.description('Subject IDs or explicit principal references that can alter the report.'),
      ),
    ),
    email_subject: v.pipe(
      v.nullable(v.string()),
      v.description('The report schedule subject line'),
      v.metadata({ examples: ['[Report]  Report name: Dashboard or chart name'] }),
    ),
    extra: v.object({}),
    force_screenshot: v.boolean(),
    grace_period: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
      ),
      v.metadata({ examples: [14400] }),
    ),
    include_cta: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
      ),
    ),
    log_retention: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('How long to keep the logs around for this report (in days)'),
      v.metadata({ examples: [90] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
      v.description('The report schedule name.'),
    ),
    recipients: v.array(ReportRecipientSchema),
    report_format: v.pipe(
      v.picklist(['PDF', 'PNG', 'CSV', 'XLSX', 'TEXT', 'NONE']),
      v.description(
        'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
      ),
    ),
    retry_max_attempts: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
      v.description('Maximum number of retry attempts (1–10)'),
      v.metadata({ examples: [3] }),
    ),
    retry_notify_owners: v.pipe(
      v.boolean(),
      v.description('Notify report owners on each retry attempt'),
    ),
    retry_notify_recipients: v.pipe(
      v.boolean(),
      v.description('Notify report recipients on each retry attempt'),
    ),
    retry_on_failure: v.pipe(
      v.boolean(),
      v.description('Enable automatic retries on report failure'),
    ),
    run_alert_query_as: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
      ),
    ),
    run_alert_query_as_type: v.pipe(
      v.nullable(v.literal('fixed_user')),
      v.description('Alert query executor type; null inherits run_as.'),
    ),
    run_as: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
      ),
    ),
    run_as_type: v.pipe(
      v.nullable(v.literal('fixed_user')),
      v.description('Explicit executor type; fixed_user requires run_as.'),
    ),
    send_failed_reports: v.pipe(
      v.boolean(),
      v.description('Send the failed report to all recipients after retries are exhausted'),
    ),
    sql: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
      ),
      v.metadata({ examples: ['SELECT value FROM time_series_table'] }),
    ),
    timezone: v.pipe(
      v.picklist([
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
      ]),
      v.description('A timezone string that represents the location of the timezone.'),
    ),
    type: v.pipe(v.picklist(['Alert', 'Report']), v.description('The report schedule type')),
    validator_config_json: ValidatorConfigJSONSchema,
    validator_type: v.pipe(
      v.nullable(v.picklist(['not null', 'operator'])),
      v.description(
        'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
      ),
    ),
    working_timeout: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description(
        "If an alert is staled at a working state, how long until it's state is reset to error",
      ),
      v.metadata({ examples: [3600] }),
    ),
  }),
)

export type ReportScheduleRestApiPut = v.InferOutput<typeof ReportScheduleRestApiPutSchema>

export const RoleGroupPutSchemaSchema = v.object({
  group_ids: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('List of group ids')),
})

export type RoleGroupPutSchema = v.InferOutput<typeof RoleGroupPutSchemaSchema>

export const RolePermissionListSchemaSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    permission_name: v.string(),
    view_menu_name: v.string(),
  }),
)

export type RolePermissionListSchema = v.InferOutput<typeof RolePermissionListSchemaSchema>

export const RolePermissionPostSchemaSchema = v.object({
  permission_view_menu_ids: v.pipe(
    v.array(v.pipe(v.number(), v.integer())),
    v.description('List of permission view menu id'),
  ),
})

export type RolePermissionPostSchema = v.InferOutput<typeof RolePermissionPostSchemaSchema>

export const RoleResponseSchemaSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    permission_ids: v.array(v.pipe(v.number(), v.integer())),
    user_ids: v.array(v.pipe(v.number(), v.integer())),
  }),
)

export type RoleResponseSchema = v.InferOutput<typeof RoleResponseSchemaSchema>

export const RoleUserPutSchemaSchema = v.object({
  user_ids: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('List of user ids')),
})

export type RoleUserPutSchema = v.InferOutput<typeof RoleUserPutSchemaSchema>

export const RolesResponseSchemaSchema = v.partial(
  v.object({
    count: v.pipe(v.number(), v.integer()),
    ids: v.array(v.pipe(v.number(), v.integer())),
    result: v.array(RoleResponseSchemaSchema),
  }),
)

export type RolesResponseSchema = v.InferOutput<typeof RolesResponseSchemaSchema>

export const SQLLabBootstrapDatabaseSchema = v.partial(
  v.object({
    allow_ctas: v.boolean(),
    allow_cvas: v.boolean(),
    allow_dml: v.boolean(),
    allow_file_upload: v.boolean(),
    allow_multi_catalog: v.boolean(),
    allow_run_async: v.boolean(),
    allows_cost_estimate: v.nullable(v.boolean()),
    allows_subquery: v.boolean(),
    allows_virtual_table_explore: v.boolean(),
    backend: v.pipe(v.string(), v.description('The database backend')),
    database_name: v.pipe(v.string(), v.description('The database name')),
    disable_data_preview: v.boolean(),
    disable_drill_to_detail: v.boolean(),
    engine_information: v.pipe(
      EngineInformationSchema,
      v.description('Dialect capabilities, including identifier_quote'),
    ),
    expose_in_sqllab: v.boolean(),
    force_ctas_schema: v.nullable(v.string()),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The database id')),
  }),
)

export type SQLLabBootstrapDatabase = v.InferOutput<typeof SQLLabBootstrapDatabaseSchema>

export const TableSchema = v.partial(
  v.object({
    database_id: v.pipe(v.number(), v.integer()),
    description: v.string(),
    expanded: v.boolean(),
    id: v.pipe(v.number(), v.integer()),
    schema: v.string(),
    tab_state_id: v.pipe(v.number(), v.integer()),
    table: v.string(),
  }),
)

export type Table = v.InferOutput<typeof TableSchema>

export const TabStateSchema = v.partial(
  v.object({
    active: v.boolean(),
    autorun: v.boolean(),
    database_id: v.pipe(v.number(), v.integer()),
    extra_json: v.object({}),
    hide_left_bar: v.boolean(),
    id: v.string(),
    label: v.string(),
    latest_query: QueryResultSchema,
    query_limit: v.pipe(v.number(), v.integer()),
    saved_query: v.nullable(v.object({})),
    schema: v.string(),
    sql: v.string(),
    table_schemas: v.array(TableSchema),
    user_id: v.pipe(v.number(), v.integer()),
  }),
)

export type TabState = v.InferOutput<typeof TabStateSchema>

export const SQLLabBootstrapSchemaSchema = v.partial(
  v.object({
    active_tab: TabStateSchema,
    databases: v.record(v.string(), SQLLabBootstrapDatabaseSchema),
    queries: v.record(v.string(), QueryResultSchema),
    tab_state_ids: v.array(v.string()),
  }),
)

export type SQLLabBootstrapSchema = v.InferOutput<typeof SQLLabBootstrapSchemaSchema>

export const SavedQueryRestApiGetUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type SavedQueryRestApiGetUser = v.InferOutput<typeof SavedQueryRestApiGetUserSchema>

export const SavedQueryRestApiGetUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type SavedQueryRestApiGetUser1 = v.InferOutput<typeof SavedQueryRestApiGetUser1Schema>

export const SavedQueryRestApiGetDatabaseSchema = v.object({
  database_name: v.pipe(v.string(), v.maxCodePoints(250)),
  id: v.optional(v.pipe(v.number(), v.integer())),
})

export type SavedQueryRestApiGetDatabase = v.InferOutput<typeof SavedQueryRestApiGetDatabaseSchema>

export const SavedQueryRestApiGetSchema = v.partial(
  v.object({
    catalog: v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
    changed_by: SavedQueryRestApiGetUserSchema,
    changed_on: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: SavedQueryRestApiGetUser1Schema,
    database: SavedQueryRestApiGetDatabaseSchema,
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer()),
    label: v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
    schema: v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
    sql: v.nullable(v.string()),
    sql_tables: v.pipe(v.any(), v.metadata({ readOnly: true })),
    template_parameters: v.nullable(v.string()),
  }),
)

export type SavedQueryRestApiGet = v.InferOutput<typeof SavedQueryRestApiGetSchema>

export const SavedQueryRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type SavedQueryRestApiGetListUser = v.InferOutput<typeof SavedQueryRestApiGetListUserSchema>

export const SavedQueryRestApiGetListUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type SavedQueryRestApiGetListUser1 = v.InferOutput<
  typeof SavedQueryRestApiGetListUser1Schema
>

export const SavedQueryRestApiGetListDatabaseSchema = v.object({
  database_name: v.pipe(v.string(), v.maxCodePoints(250)),
  id: v.optional(v.pipe(v.number(), v.integer())),
})

export type SavedQueryRestApiGetListDatabase = v.InferOutput<
  typeof SavedQueryRestApiGetListDatabaseSchema
>

export const SavedQueryRestApiGetListTagSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    type: v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  }),
)

export type SavedQueryRestApiGetListTag = v.InferOutput<typeof SavedQueryRestApiGetListTagSchema>

export const SavedQueryRestApiGetListSchema = v.object({
  catalog: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  changed_by: v.optional(SavedQueryRestApiGetListUserSchema),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  created_by: v.optional(SavedQueryRestApiGetListUser1Schema),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  database: v.optional(SavedQueryRestApiGetListDatabaseSchema),
  db_id: v.optional(v.nullable(v.any()), null),
  description: v.optional(v.nullable(v.string())),
  extra: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  last_run_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  rows: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(128)))),
  sql: v.optional(v.nullable(v.string())),
  sql_tables: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  tags: v.optional(v.array(SavedQueryRestApiGetListTagSchema)),
})

export type SavedQueryRestApiGetList = v.InferOutput<typeof SavedQueryRestApiGetListSchema>

export const SavedQueryRestApiPostSchema = v.object({
  catalog: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  db_id: v.optional(v.nullable(v.any()), null),
  description: v.optional(v.nullable(v.string())),
  extra_json: v.optional(v.nullable(v.string())),
  label: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(128)))),
  sql: v.optional(v.nullable(v.string())),
  template_parameters: v.optional(v.nullable(v.string())),
})

export type SavedQueryRestApiPost = v.InferOutput<typeof SavedQueryRestApiPostSchema>

export const SavedQueryRestApiPutSchema = v.object({
  catalog: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  db_id: v.optional(v.nullable(v.any()), null),
  description: v.optional(v.nullable(v.string())),
  extra_json: v.optional(v.nullable(v.string())),
  label: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(128)))),
  sql: v.optional(v.nullable(v.string())),
  template_parameters: v.optional(v.nullable(v.string())),
})

export type SavedQueryRestApiPut = v.InferOutput<typeof SavedQueryRestApiPutSchema>

export const SchemasResponseSchemaSchema = v.partial(
  v.object({ result: v.array(v.pipe(v.string(), v.description('A database schema name'))) }),
)

export type SchemasResponseSchema = v.InferOutput<typeof SchemasResponseSchemaSchema>

export const SelectStarResponseSchemaSchema = v.partial(
  v.object({ result: v.pipe(v.string(), v.description('SQL select star')) }),
)

export type SelectStarResponseSchema = v.InferOutput<typeof SelectStarResponseSchemaSchema>

export const SemanticViewRestApiGetSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type SemanticViewRestApiGet = v.InferOutput<typeof SemanticViewRestApiGetSchema>

export const SemanticViewRestApiGetListSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type SemanticViewRestApiGetList = v.InferOutput<typeof SemanticViewRestApiGetListSchema>

export const SemanticViewRestApiPostSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type SemanticViewRestApiPost = v.InferOutput<typeof SemanticViewRestApiPostSchema>

export const SemanticViewRestApiPutSchema = v.partial(
  v.object({
    cache_timeout: v.nullable(v.pipe(v.number(), v.integer())),
    description: v.nullable(v.string()),
  }),
)

export type SemanticViewRestApiPut = v.InferOutput<typeof SemanticViewRestApiPutSchema>

export const SqlLabPermalinkSchemaSchema = v.object({
  autorun: v.optional(v.boolean()),
  catalog: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The catalog name of the query')),
  ),
  dbId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The id of the database')),
  name: v.pipe(v.string(), v.description('The label of the editor tab')),
  schema: v.optional(v.pipe(v.nullable(v.string()), v.description('The schema name of the query'))),
  sql: v.pipe(v.string(), v.description('SQL query text')),
  templateParams: v.optional(
    v.pipe(v.nullable(v.string()), v.description('stringfied JSON string for template parameters')),
  ),
})

export type SqlLabPermalinkSchema = v.InferOutput<typeof SqlLabPermalinkSchemaSchema>

export const StopQuerySchemaSchema = v.object({ client_id: v.string() })

export type StopQuerySchema = v.InferOutput<typeof StopQuerySchemaSchema>

export const SubjectRestApiGetUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type SubjectRestApiGetUser1 = v.InferOutput<typeof SubjectRestApiGetUser1Schema>

export const SubjectRestApiGetGroupSchema = v.object({
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(512)))),
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(150)))),
  name: v.pipe(v.string(), v.maxCodePoints(100)),
})

export type SubjectRestApiGetGroup = v.InferOutput<typeof SubjectRestApiGetGroupSchema>

export const SubjectRestApiGetRoleSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type SubjectRestApiGetRole = v.InferOutput<typeof SubjectRestApiGetRoleSchema>

export const SubjectRestApiGetUserSchema = v.object({
  active: v.optional(v.nullable(v.boolean())),
  email: v.pipe(v.string(), v.maxCodePoints(320)),
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  username: v.pipe(v.string(), v.maxCodePoints(128)),
})

export type SubjectRestApiGetUser = v.InferOutput<typeof SubjectRestApiGetUserSchema>

export const SubjectRestApiGetSchema = v.object({
  active: v.optional(v.nullable(v.boolean())),
  changed_by: v.optional(SubjectRestApiGetUser1Schema),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  extra_search: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  group: v.optional(SubjectRestApiGetGroupSchema),
  group_id: v.optional(v.nullable(v.any()), null),
  id: v.optional(v.pipe(v.number(), v.integer())),
  img: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  role: v.optional(SubjectRestApiGetRoleSchema),
  role_id: v.optional(v.nullable(v.any()), null),
  secondary_label: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  type: v.pipe(v.number(), v.integer()),
  user: v.optional(SubjectRestApiGetUserSchema),
  user_id: v.optional(v.nullable(v.any()), null),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type SubjectRestApiGet = v.InferOutput<typeof SubjectRestApiGetSchema>

export const SubjectRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type SubjectRestApiGetListUser = v.InferOutput<typeof SubjectRestApiGetListUserSchema>

export const SubjectRestApiGetListSchema = v.object({
  active: v.optional(v.nullable(v.boolean())),
  changed_by: v.optional(SubjectRestApiGetListUserSchema),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  extra_search: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  group_id: v.optional(v.nullable(v.any()), null),
  id: v.optional(v.pipe(v.number(), v.integer())),
  img: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  role_id: v.optional(v.nullable(v.any()), null),
  secondary_label: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  type: v.pipe(v.number(), v.integer()),
  user_id: v.optional(v.nullable(v.any()), null),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type SubjectRestApiGetList = v.InferOutput<typeof SubjectRestApiGetListSchema>

export const SubjectRestApiPostSchema = v.partial(v.object({ id: v.pipe(v.number(), v.integer()) }))

export type SubjectRestApiPost = v.InferOutput<typeof SubjectRestApiPostSchema>

export const SubjectRestApiPutSchema = v.partial(v.object({ id: v.pipe(v.number(), v.integer()) }))

export type SubjectRestApiPut = v.InferOutput<typeof SubjectRestApiPutSchema>

export const SupersetGroupApiGetRoleSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type SupersetGroupApiGetRole = v.InferOutput<typeof SupersetGroupApiGetRoleSchema>

export const SupersetGroupApiGetUserSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  username: v.pipe(v.string(), v.maxCodePoints(128)),
})

export type SupersetGroupApiGetUser = v.InferOutput<typeof SupersetGroupApiGetUserSchema>

export const SupersetGroupApiGetSchema = v.object({
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(512)))),
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(150)))),
  name: v.pipe(v.string(), v.maxCodePoints(100)),
  roles: v.optional(v.array(SupersetGroupApiGetRoleSchema)),
  users: v.optional(v.array(SupersetGroupApiGetUserSchema)),
})

export type SupersetGroupApiGet = v.InferOutput<typeof SupersetGroupApiGetSchema>

export const SupersetGroupApiGetListRoleSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type SupersetGroupApiGetListRole = v.InferOutput<typeof SupersetGroupApiGetListRoleSchema>

export const SupersetGroupApiGetListUserSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  username: v.pipe(v.string(), v.maxCodePoints(128)),
})

export type SupersetGroupApiGetListUser = v.InferOutput<typeof SupersetGroupApiGetListUserSchema>

export const SupersetGroupApiGetListSchema = v.object({
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(512)))),
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(150)))),
  name: v.pipe(v.string(), v.maxCodePoints(100)),
  roles: v.optional(v.array(SupersetGroupApiGetListRoleSchema)),
  users: v.optional(v.array(SupersetGroupApiGetListUserSchema)),
})

export type SupersetGroupApiGetList = v.InferOutput<typeof SupersetGroupApiGetListSchema>

export const SupersetGroupApiPostSchema = v.object({
  description: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))),
      v.description('Group description'),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
      v.description('Group label'),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('Group name'),
  ),
  roles: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('Group roles'))),
  users: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('Group users'))),
})

export type SupersetGroupApiPost = v.InferOutput<typeof SupersetGroupApiPostSchema>

export const SupersetGroupApiPutSchema = v.partial(
  v.object({
    description: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))),
      v.description('Group description'),
    ),
    label: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
      v.description('Group label'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('Group name'),
    ),
    roles: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('Group roles')),
    users: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('Group users')),
  }),
)

export type SupersetGroupApiPut = v.InferOutput<typeof SupersetGroupApiPutSchema>

export const SupersetPermissionViewMenuApiGetPermissionSchema = v.object({
  name: v.pipe(v.string(), v.maxCodePoints(100)),
})

export type SupersetPermissionViewMenuApiGetPermission = v.InferOutput<
  typeof SupersetPermissionViewMenuApiGetPermissionSchema
>

export const SupersetPermissionViewMenuApiGetViewMenuSchema = v.object({
  name: v.pipe(v.string(), v.maxCodePoints(250)),
})

export type SupersetPermissionViewMenuApiGetViewMenu = v.InferOutput<
  typeof SupersetPermissionViewMenuApiGetViewMenuSchema
>

export const SupersetPermissionViewMenuApiGetSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  permission: SupersetPermissionViewMenuApiGetPermissionSchema,
  view_menu: SupersetPermissionViewMenuApiGetViewMenuSchema,
})

export type SupersetPermissionViewMenuApiGet = v.InferOutput<
  typeof SupersetPermissionViewMenuApiGetSchema
>

export const SupersetPermissionViewMenuApiGetListPermissionSchema = v.object({
  name: v.pipe(v.string(), v.maxCodePoints(100)),
})

export type SupersetPermissionViewMenuApiGetListPermission = v.InferOutput<
  typeof SupersetPermissionViewMenuApiGetListPermissionSchema
>

export const SupersetPermissionViewMenuApiGetListViewMenuSchema = v.object({
  name: v.pipe(v.string(), v.maxCodePoints(250)),
})

export type SupersetPermissionViewMenuApiGetListViewMenu = v.InferOutput<
  typeof SupersetPermissionViewMenuApiGetListViewMenuSchema
>

export const SupersetPermissionViewMenuApiGetListSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  permission: SupersetPermissionViewMenuApiGetListPermissionSchema,
  view_menu: SupersetPermissionViewMenuApiGetListViewMenuSchema,
})

export type SupersetPermissionViewMenuApiGetList = v.InferOutput<
  typeof SupersetPermissionViewMenuApiGetListSchema
>

export const SupersetPermissionViewMenuApiPostSchema = v.object({
  permission_id: v.optional(v.nullable(v.any()), null),
  view_menu_id: v.optional(v.nullable(v.any()), null),
})

export type SupersetPermissionViewMenuApiPost = v.InferOutput<
  typeof SupersetPermissionViewMenuApiPostSchema
>

export const SupersetPermissionViewMenuApiPutSchema = v.object({
  permission_id: v.optional(v.nullable(v.any()), null),
  view_menu_id: v.optional(v.nullable(v.any()), null),
})

export type SupersetPermissionViewMenuApiPut = v.InferOutput<
  typeof SupersetPermissionViewMenuApiPutSchema
>

export const SupersetRoleApiGetSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type SupersetRoleApiGet = v.InferOutput<typeof SupersetRoleApiGetSchema>

export const SupersetRoleApiGetListSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type SupersetRoleApiGetList = v.InferOutput<typeof SupersetRoleApiGetListSchema>

export const SupersetRoleApiPostSchema = v.object({ name: v.pipe(v.string(), v.maxCodePoints(64)) })

export type SupersetRoleApiPost = v.InferOutput<typeof SupersetRoleApiPostSchema>

export const SupersetRoleApiPutSchema = v.object({ name: v.pipe(v.string(), v.maxCodePoints(64)) })

export type SupersetRoleApiPut = v.InferOutput<typeof SupersetRoleApiPutSchema>

export const SupersetUserApiGetUser1Schema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type SupersetUserApiGetUser1 = v.InferOutput<typeof SupersetUserApiGetUser1Schema>

export const SupersetUserApiGetUserSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type SupersetUserApiGetUser = v.InferOutput<typeof SupersetUserApiGetUserSchema>

export const SupersetUserApiGetGroupSchema = v.object({
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(512)))),
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(150)))),
  name: v.pipe(v.string(), v.maxCodePoints(100)),
})

export type SupersetUserApiGetGroup = v.InferOutput<typeof SupersetUserApiGetGroupSchema>

export const SupersetUserApiGetRoleSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type SupersetUserApiGetRole = v.InferOutput<typeof SupersetUserApiGetRoleSchema>

export const SupersetUserApiGetSchema = v.object({
  active: v.optional(v.nullable(v.boolean())),
  changed_by: v.optional(SupersetUserApiGetUser1Schema),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_by: v.optional(SupersetUserApiGetUserSchema),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  email: v.pipe(v.string(), v.maxCodePoints(320)),
  fail_login_count: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  groups: v.optional(v.array(SupersetUserApiGetGroupSchema)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_login: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  login_count: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  roles: v.optional(v.array(SupersetUserApiGetRoleSchema)),
  username: v.pipe(v.string(), v.maxCodePoints(128)),
})

export type SupersetUserApiGet = v.InferOutput<typeof SupersetUserApiGetSchema>

export const SupersetUserApiGetListUser1Schema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type SupersetUserApiGetListUser1 = v.InferOutput<typeof SupersetUserApiGetListUser1Schema>

export const SupersetUserApiGetListUserSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type SupersetUserApiGetListUser = v.InferOutput<typeof SupersetUserApiGetListUserSchema>

export const SupersetUserApiGetListGroupSchema = v.object({
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(512)))),
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(150)))),
  name: v.pipe(v.string(), v.maxCodePoints(100)),
})

export type SupersetUserApiGetListGroup = v.InferOutput<typeof SupersetUserApiGetListGroupSchema>

export const SupersetUserApiGetListRoleSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type SupersetUserApiGetListRole = v.InferOutput<typeof SupersetUserApiGetListRoleSchema>

export const SupersetUserApiGetListSchema = v.object({
  active: v.optional(v.nullable(v.boolean())),
  changed_by: v.optional(SupersetUserApiGetListUser1Schema),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_by: v.optional(SupersetUserApiGetListUserSchema),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  email: v.pipe(v.string(), v.maxCodePoints(320)),
  fail_login_count: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  groups: v.optional(v.array(SupersetUserApiGetListGroupSchema)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_login: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  login_count: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  roles: v.optional(v.array(SupersetUserApiGetListRoleSchema)),
  username: v.pipe(v.string(), v.maxCodePoints(128)),
})

export type SupersetUserApiGetList = v.InferOutput<typeof SupersetUserApiGetListSchema>

export const SupersetUserApiPostSchema = v.object({
  active: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Is user active?It's not a good policy to remove a user, just make it inactive",
      ),
    ),
  ),
  email: v.pipe(v.string(), v.description("The user's email")),
  first_name: v.pipe(v.string(), v.description("The user's first name")),
  groups: v.optional(
    v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description("The user's roles")),
  ),
  last_name: v.pipe(v.string(), v.description("The user's last name")),
  password: v.pipe(v.string(), v.description("The user's password for authentication")),
  roles: v.optional(
    v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description("The user's roles")),
  ),
  username: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
    v.description("The user's username"),
  ),
})

export type SupersetUserApiPost = v.InferOutput<typeof SupersetUserApiPostSchema>

export const SupersetUserApiPutSchema = v.partial(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description(
        "Is user active?It's not a good policy to remove a user, just make it inactive",
      ),
    ),
    email: v.pipe(v.string(), v.description("The user's email")),
    first_name: v.pipe(v.string(), v.description("The user's first name")),
    groups: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description("The user's roles")),
    last_name: v.pipe(v.string(), v.description("The user's last name")),
    password: v.pipe(v.string(), v.description("The user's password for authentication")),
    roles: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description("The user's roles")),
    username: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
      v.description("The user's username"),
    ),
  }),
)

export type SupersetUserApiPut = v.InferOutput<typeof SupersetUserApiPutSchema>

type TabType = {
  children?: TabType[] | undefined
  parents?: string[] | undefined
  title?: string | undefined
  value?: string | undefined
}

export const TabSchema: v.GenericSchema<TabType> = v.partial(
  v.object({
    children: v.array(v.lazy(() => TabSchema)),
    parents: v.array(v.string()),
    title: v.string(),
    value: v.string(),
  }),
)

export type Tab = v.InferOutput<typeof TabSchema>

export const TableExtraMetadataResponseSchemaSchema = v.partial(
  v.object({ clustering: v.object({}), metadata: v.object({}), partitions: v.object({}) }),
)

export type TableExtraMetadataResponseSchema = v.InferOutput<
  typeof TableExtraMetadataResponseSchemaSchema
>

export const TableMetadataColumnsResponseSchema = v.partial(
  v.object({
    duplicates_constraint: v.string(),
    keys: v.pipe(v.array(v.string()), v.description('')),
    longType: v.pipe(v.string(), v.description('The actual backend long type for the column')),
    name: v.pipe(v.string(), v.description('The column name')),
    type: v.pipe(v.string(), v.description('The column type')),
  }),
)

export type TableMetadataColumnsResponse = v.InferOutput<typeof TableMetadataColumnsResponseSchema>

export const TableMetadataOptionsResponseSchema = v.partial(
  v.object({
    deferrable: v.boolean(),
    initially: v.boolean(),
    match: v.boolean(),
    ondelete: v.boolean(),
    onupdate: v.boolean(),
  }),
)

export type TableMetadataOptionsResponse = v.InferOutput<typeof TableMetadataOptionsResponseSchema>

export const TableMetadataForeignKeysIndexesResponseSchema = v.partial(
  v.object({
    column_names: v.array(
      v.pipe(
        v.string(),
        v.description('A list of column names that compose the foreign key or  index'),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the foreign key or index')),
    options: TableMetadataOptionsResponseSchema,
    referred_columns: v.array(v.string()),
    referred_schema: v.string(),
    referred_table: v.string(),
    type: v.string(),
  }),
)

export type TableMetadataForeignKeysIndexesResponse = v.InferOutput<
  typeof TableMetadataForeignKeysIndexesResponseSchema
>

export const TableMetadataPrimaryKeyResponseSchema = v.partial(
  v.object({
    column_names: v.array(
      v.pipe(v.string(), v.description('A list of column names that compose the primary key')),
    ),
    name: v.pipe(v.string(), v.description('The primary key index name')),
    type: v.string(),
  }),
)

export type TableMetadataPrimaryKeyResponse = v.InferOutput<
  typeof TableMetadataPrimaryKeyResponseSchema
>

export const TableMetadataResponseSchemaSchema = v.partial(
  v.object({
    columns: v.pipe(
      v.array(TableMetadataColumnsResponseSchema),
      v.description('A list of columns and their metadata'),
    ),
    foreignKeys: v.pipe(
      v.array(TableMetadataForeignKeysIndexesResponseSchema),
      v.description('A list of foreign keys and their metadata'),
    ),
    indexes: v.pipe(
      v.array(TableMetadataForeignKeysIndexesResponseSchema),
      v.description('A list of indexes and their metadata'),
    ),
    name: v.pipe(v.string(), v.description('The name of the table')),
    primaryKey: v.pipe(
      TableMetadataPrimaryKeyResponseSchema,
      v.description('Primary keys metadata'),
    ),
    selectStar: v.pipe(v.string(), v.description('SQL select star')),
  }),
)

export type TableMetadataResponseSchema = v.InferOutput<typeof TableMetadataResponseSchemaSchema>

export const TabsPayloadSchemaSchema = v.partial(
  v.object({ all_tabs: v.record(v.string(), v.string()), tab_tree: v.array(TabSchema) }),
)

export type TabsPayloadSchema = v.InferOutput<typeof TabsPayloadSchemaSchema>

export const TagGetResponseSchemaSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), type: v.string() }),
)

export type TagGetResponseSchema = v.InferOutput<typeof TagGetResponseSchemaSchema>

export const TagObjectSchema = v.partial(
  v.object({
    description: v.nullable(v.string()),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    objects_to_tag: v.pipe(v.array(v.any()), v.description('Objects to tag')),
  }),
)

export type TagObject = v.InferOutput<typeof TagObjectSchema>

export const TagPostBulkResponseObjectSchema = v.partial(
  v.object({
    objects_skipped: v.pipe(v.array(v.any()), v.description('Objects to tag')),
    objects_tagged: v.pipe(v.array(v.any()), v.description('Objects to tag')),
  }),
)

export type TagPostBulkResponseObject = v.InferOutput<typeof TagPostBulkResponseObjectSchema>

export const TagPostBulkResponseSchemaSchema = v.partial(
  v.object({ result: TagPostBulkResponseObjectSchema }),
)

export type TagPostBulkResponseSchema = v.InferOutput<typeof TagPostBulkResponseSchemaSchema>

export const TagPostBulkSchemaSchema = v.partial(v.object({ tags: v.array(TagObjectSchema) }))

export type TagPostBulkSchema = v.InferOutput<typeof TagPostBulkSchemaSchema>

export const TagRestApiGetUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type TagRestApiGetUser = v.InferOutput<typeof TagRestApiGetUserSchema>

export const TagRestApiGetUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type TagRestApiGetUser1 = v.InferOutput<typeof TagRestApiGetUser1Schema>

export const TagRestApiGetSchema = v.partial(
  v.object({
    changed_by: TagRestApiGetUserSchema,
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: TagRestApiGetUser1Schema,
    created_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer()),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    type: v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  }),
)

export type TagRestApiGet = v.InferOutput<typeof TagRestApiGetSchema>

export const TagRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type TagRestApiGetListUser = v.InferOutput<typeof TagRestApiGetListUserSchema>

export const TagRestApiGetListUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type TagRestApiGetListUser1 = v.InferOutput<typeof TagRestApiGetListUser1Schema>

export const TagRestApiGetListSchema = v.partial(
  v.object({
    changed_by: TagRestApiGetListUserSchema,
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: TagRestApiGetListUser1Schema,
    created_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer()),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    type: v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  }),
)

export type TagRestApiGetList = v.InferOutput<typeof TagRestApiGetListSchema>

export const TagRestApiPostSchema = v.partial(
  v.object({
    description: v.nullable(v.string()),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    objects_to_tag: v.pipe(v.array(v.any()), v.description('Objects to tag')),
  }),
)

export type TagRestApiPost = v.InferOutput<typeof TagRestApiPostSchema>

export const TagRestApiPutSchema = v.partial(
  v.object({
    description: v.nullable(v.string()),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    objects_to_tag: v.pipe(v.array(v.any()), v.description('Objects to tag')),
  }),
)

export type TagRestApiPut = v.InferOutput<typeof TagRestApiPutSchema>

export const TaggedObjectEntityResponseSchemaSchema = v.partial(
  v.object({
    changed_on: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_by: UserSchema,
    creator: v.string(),
    editors: v.array(SubjectResponseSchema),
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    tags: v.array(TagGetResponseSchemaSchema),
    type: v.string(),
    url: v.string(),
  }),
)

export type TaggedObjectEntityResponseSchema = v.InferOutput<
  typeof TaggedObjectEntityResponseSchemaSchema
>

export const TemporaryCachePostSchemaSchema = v.object({
  value: v.pipe(v.string(), v.description('Any type of JSON supported text.')),
})

export type TemporaryCachePostSchema = v.InferOutput<typeof TemporaryCachePostSchemaSchema>

export const TemporaryCachePutSchemaSchema = v.object({
  value: v.pipe(v.string(), v.description('Any type of JSON supported text.')),
})

export type TemporaryCachePutSchema = v.InferOutput<typeof TemporaryCachePutSchemaSchema>

export const ThemeRestApiGetUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ThemeRestApiGetUser = v.InferOutput<typeof ThemeRestApiGetUserSchema>

export const ThemeRestApiGetUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ThemeRestApiGetUser1 = v.InferOutput<typeof ThemeRestApiGetUser1Schema>

export const ThemeRestApiGetSubjectSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type ThemeRestApiGetSubject = v.InferOutput<typeof ThemeRestApiGetSubjectSchema>

export const ThemeRestApiGetSchema = v.partial(
  v.object({
    changed_by: ThemeRestApiGetUserSchema,
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: ThemeRestApiGetUser1Schema,
    editors: v.array(ThemeRestApiGetSubjectSchema),
    id: v.pipe(v.number(), v.integer()),
    is_system: v.boolean(),
    is_system_dark: v.boolean(),
    is_system_default: v.boolean(),
    json_data: v.nullable(v.string()),
    theme_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    uuid: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  }),
)

export type ThemeRestApiGet = v.InferOutput<typeof ThemeRestApiGetSchema>

export const ThemeRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ThemeRestApiGetListUser = v.InferOutput<typeof ThemeRestApiGetListUserSchema>

export const ThemeRestApiGetListUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ThemeRestApiGetListUser1 = v.InferOutput<typeof ThemeRestApiGetListUser1Schema>

export const ThemeRestApiGetListSubjectSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type ThemeRestApiGetListSubject = v.InferOutput<typeof ThemeRestApiGetListSubjectSchema>

export const ThemeRestApiGetListSchema = v.partial(
  v.object({
    changed_by: ThemeRestApiGetListUserSchema,
    changed_by_name: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: ThemeRestApiGetListUser1Schema,
    created_on: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    editors: v.array(ThemeRestApiGetListSubjectSchema),
    id: v.pipe(v.number(), v.integer()),
    is_system: v.boolean(),
    is_system_dark: v.boolean(),
    is_system_default: v.boolean(),
    json_data: v.nullable(v.string()),
    theme_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    uuid: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  }),
)

export type ThemeRestApiGetList = v.InferOutput<typeof ThemeRestApiGetListSchema>

export const ThemeRestApiPostSchema = v.object({
  editors: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
        ),
      ),
    ),
  ),
  json_data: v.string(),
  theme_name: v.string(),
})

export type ThemeRestApiPost = v.InferOutput<typeof ThemeRestApiPostSchema>

export const ThemeRestApiPutSchema = v.object({
  editors: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
        ),
      ),
    ),
  ),
  json_data: v.string(),
  theme_name: v.string(),
})

export type ThemeRestApiPut = v.InferOutput<typeof ThemeRestApiPutSchema>

export const UploadFileMetadataItemSchema = v.partial(
  v.object({
    column_names: v.pipe(
      v.array(v.string()),
      v.description('A list of columns names in the sheet'),
    ),
    sheet_name: v.pipe(v.string(), v.description('The name of the sheet')),
  }),
)

export type UploadFileMetadataItem = v.InferOutput<typeof UploadFileMetadataItemSchema>

export const UploadFileMetadataSchema = v.partial(
  v.object({ items: v.array(UploadFileMetadataItemSchema) }),
)

export type UploadFileMetadata = v.InferOutput<typeof UploadFileMetadataSchema>

export const UploadFileMetadataPostSchemaSchema = v.object({
  delimiter: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
      ),
    ),
  ),
  file: v.pipe(v.file(), v.description('The file to upload')),
  header_row: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Row containing the headers to use as column names(0 is first line of data). Leave empty if there is no header row.',
      ),
    ),
  ),
  type: v.pipe(v.picklist(['csv', 'excel', 'columnar']), v.description('File type to upload')),
})

export type UploadFileMetadataPostSchema = v.InferOutput<typeof UploadFileMetadataPostSchemaSchema>

export const UploadPostSchemaSchema = v.object({
  already_exists: v.pipe(
    v.optional(v.picklist(['fail', 'replace', 'append']), 'fail'),
    v.description('What to do if the table already exists accepts: fail, replace, append'),
  ),
  column_data_types: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "[CSV only] A dictionary with column names and their data types if you need to change the defaults. Example: {'user_id':'int'}. Check Python Pandas library for supported data types",
      ),
    ),
  ),
  column_dates: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        '[CSV and Excel only] A list of column names that should be parsed as dates. Example: date,timestamp',
      ),
    ),
  ),
  columns_read: v.optional(
    v.pipe(v.array(v.string()), v.description('A List of the column names that should be read')),
  ),
  dataframe_index: v.optional(
    v.pipe(v.boolean(), v.description('Write dataframe index as a column.')),
  ),
  day_first: v.optional(
    v.pipe(
      v.boolean(),
      v.description('[CSV only] DD/MM format dates, international and European format'),
    ),
  ),
  decimal_character: v.optional(
    v.pipe(
      v.string(),
      v.description("[CSV and Excel only] Character to recognize as decimal point. Default is '.'"),
    ),
  ),
  delimiter: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '[CSV only] The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
      ),
    ),
  ),
  file: v.pipe(v.string(), v.description('The file to upload')),
  header_row: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        '[CSV and Excel only] Row containing the headers to use as column names (0 is first line of data). Leave empty if there is no header row.',
      ),
    ),
  ),
  index_column: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '[CSV and Excel only] Column to use as the row labels of the dataframe. Leave empty if no index column',
      ),
    ),
  ),
  index_label: v.optional(v.pipe(v.string(), v.description('Index label for index column.'))),
  null_values: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "[CSV and Excel only] A list of strings that should be treated as null. Examples: '' for empty strings, 'None', 'N/A', Warning: Hive database supports only a single value",
      ),
    ),
  ),
  rows_to_read: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description(
        '[CSV and Excel only] Number of rows to read from the file. If None, reads all rows.',
      ),
    ),
  ),
  schema: v.optional(v.pipe(v.string(), v.description('The schema to upload the data file to.'))),
  sheet_name: v.optional(
    v.pipe(
      v.string(),
      v.description('[Excel only]] Strings used for sheet names (default is the first sheet).'),
    ),
  ),
  skip_blank_lines: v.optional(
    v.pipe(v.boolean(), v.description('[CSV only] Skip blank lines in the CSV file.')),
  ),
  skip_initial_space: v.optional(
    v.pipe(v.boolean(), v.description('[CSV only] Skip spaces after delimiter.')),
  ),
  skip_rows: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('[CSV and Excel only] Number of rows to skip at start of file.'),
    ),
  ),
  table_name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
    v.description('The name of the table to be created/appended'),
  ),
  type: v.pipe(v.picklist(['csv', 'excel', 'columnar']), v.description('File type to upload')),
})

export type UploadPostSchema = v.InferOutput<typeof UploadPostSchemaSchema>

export const UserGroupSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() }),
)

export type UserGroup = v.InferOutput<typeof UserGroupSchema>

export const UserRegistrationsRestAPIGetSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type UserRegistrationsRestAPIGet = v.InferOutput<typeof UserRegistrationsRestAPIGetSchema>

export const UserRegistrationsRestAPIGetListSchema = v.object({
  email: v.pipe(v.string(), v.maxCodePoints(320)),
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  registration_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  username: v.pipe(v.string(), v.maxCodePoints(128)),
})

export type UserRegistrationsRestAPIGetList = v.InferOutput<
  typeof UserRegistrationsRestAPIGetListSchema
>

export const UserRegistrationsRestAPIPostSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type UserRegistrationsRestAPIPost = v.InferOutput<typeof UserRegistrationsRestAPIPostSchema>

export const UserRegistrationsRestAPIPutSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()) }),
)

export type UserRegistrationsRestAPIPut = v.InferOutput<typeof UserRegistrationsRestAPIPutSchema>

export const UserResponseSchemaSchema = v.partial(
  v.object({
    email: v.string(),
    first_name: v.string(),
    groups: v.array(UserGroupSchema),
    id: v.pipe(v.number(), v.integer()),
    is_active: v.boolean(),
    is_anonymous: v.boolean(),
    last_name: v.string(),
    login_count: v.pipe(v.number(), v.integer()),
    username: v.string(),
  }),
)

export type UserResponseSchema = v.InferOutput<typeof UserResponseSchemaSchema>

export const ValidateSQLRequestSchema = v.object({
  catalog: v.optional(v.nullable(v.string())),
  schema: v.optional(v.nullable(v.string())),
  sql: v.pipe(v.string(), v.description('SQL statement to validate')),
  template_params: v.optional(v.nullable(v.object({}))),
})

export type ValidateSQLRequest = v.InferOutput<typeof ValidateSQLRequestSchema>

export const ValidateSQLResponseSchema = v.partial(
  v.object({
    end_column: v.pipe(v.number(), v.integer()),
    line_number: v.pipe(v.number(), v.integer()),
    message: v.string(),
    start_column: v.pipe(v.number(), v.integer()),
  }),
)

export type ValidateSQLResponse = v.InferOutput<typeof ValidateSQLResponseSchema>

export const VersionChangeRecordSchema = v.partial(
  v.object({
    from_value: v.pipe(
      v.nullable(v.any()),
      v.description('Value at path before the save; null when the field did not exist.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        "Semantic category of the change. First-class values in V1: 'filter', 'metric', 'dimension', 'column', 'chart', 'time_range', 'color_palette'. Falls back to 'field' for generic scalar changes that don't map to a named kind.",
      ),
    ),
    operation: v.pipe(
      v.string(),
      v.description(
        "The verb for this change: 'add', 'remove', 'move', 'edit', 'update' (a collapsed-summary record for a field whose per-leaf changes exceeded the cap), or 'announce' (a synthetic headline record). Surfaced explicitly so consumers need not infer the verb from from_value/to_value null-tests — 'move' in particular cannot be derived that way.",
      ),
    ),
    path: v.pipe(
      v.any(),
      v.description(
        "Array of segments locating the change in the entity's state. Example: ['params', 'adhoc_filters', 'country'].",
      ),
    ),
    to_value: v.pipe(
      v.nullable(v.any()),
      v.description('Value at path after the save; null when the field was removed.'),
    ),
  }),
)

export type VersionChangeRecord = v.InferOutput<typeof VersionChangeRecordSchema>

export const VersionChangedBySchema = v.partial(
  v.object({ first_name: v.string(), id: v.pipe(v.number(), v.integer()), last_name: v.string() }),
)

export type VersionChangedBy = v.InferOutput<typeof VersionChangedBySchema>

export const VersionListItemSchemaSchema = v.partial(
  v.object({
    changed_by: v.pipe(
      v.nullable(VersionChangedBySchema),
      v.description(
        'User who produced the version, or null when the commit had no authenticated Flask user (CLI, Celery, import).',
      ),
    ),
    changes: v.pipe(
      v.array(VersionChangeRecordSchema),
      v.description(
        'Structured diff records describing the atomic field-level changes at this version, ordered by emission sequence. Empty for baseline (op=0) transactions per spec M4.',
      ),
    ),
    issued_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC timestamp of the commit that produced the row'),
    ),
    operation_type: v.pipe(
      v.string(),
      v.description(
        "One of 'baseline', 'update', or 'delete', derived from the Continuum integer constant. Restore is not a distinct operation_type: a restore surfaces as 'update' carrying ``action_kind='restore'`` (see ACTIVITY_ACTION_KINDS).",
      ),
    ),
    transaction_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Underlying Continuum transaction id'),
    ),
    version_number: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('0-based position in the history, oldest first'),
    ),
    version_uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Deterministic UUIDv5 derived from the entity UUID and the Continuum transaction id — stable across replicas and retention pruning. The handle accepted by the get/restore version endpoints.',
      ),
    ),
  }),
)

export type VersionListItemSchema = v.InferOutput<typeof VersionListItemSchemaSchema>

export const ViewMenuApiGetSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(250)),
})

export type ViewMenuApiGet = v.InferOutput<typeof ViewMenuApiGetSchema>

export const ViewMenuApiGetListSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(250)),
})

export type ViewMenuApiGetList = v.InferOutput<typeof ViewMenuApiGetListSchema>

export const ViewMenuApiPostSchema = v.object({ name: v.pipe(v.string(), v.maxCodePoints(250)) })

export type ViewMenuApiPost = v.InferOutput<typeof ViewMenuApiPostSchema>

export const ViewMenuApiPutSchema = v.object({ name: v.pipe(v.string(), v.maxCodePoints(250)) })

export type ViewMenuApiPut = v.InferOutput<typeof ViewMenuApiPutSchema>

export const WidgetRestApiGetUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type WidgetRestApiGetUser1 = v.InferOutput<typeof WidgetRestApiGetUser1Schema>

export const WidgetRestApiGetUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type WidgetRestApiGetUser = v.InferOutput<typeof WidgetRestApiGetUserSchema>

export const WidgetRestApiGetSubjectSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type WidgetRestApiGetSubject = v.InferOutput<typeof WidgetRestApiGetSubjectSchema>

export const WidgetRestApiGetSubject1Schema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type WidgetRestApiGetSubject1 = v.InferOutput<typeof WidgetRestApiGetSubject1Schema>

export const WidgetRestApiGetSchema = v.object({
  changed_by: v.optional(WidgetRestApiGetUser1Schema),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  created_by: v.optional(WidgetRestApiGetUserSchema),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  description: v.optional(v.nullable(v.string())),
  editors: v.optional(v.array(WidgetRestApiGetSubjectSchema)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(250)),
  props: v.optional(v.any()),
  revision: v.optional(v.pipe(v.number(), v.integer())),
  schema_version: v.optional(v.pipe(v.number(), v.integer())),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  viewers: v.optional(v.array(WidgetRestApiGetSubject1Schema)),
  widget_type: v.pipe(v.string(), v.maxCodePoints(250)),
})

export type WidgetRestApiGet = v.InferOutput<typeof WidgetRestApiGetSchema>

export const WidgetRestApiGetListUser1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type WidgetRestApiGetListUser1 = v.InferOutput<typeof WidgetRestApiGetListUser1Schema>

export const WidgetRestApiGetListUserSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type WidgetRestApiGetListUser = v.InferOutput<typeof WidgetRestApiGetListUserSchema>

export const WidgetRestApiGetListSubjectSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type WidgetRestApiGetListSubject = v.InferOutput<typeof WidgetRestApiGetListSubjectSchema>

export const WidgetRestApiGetListSubject1Schema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  label: v.pipe(v.string(), v.maxCodePoints(255)),
  type: v.pipe(v.number(), v.integer()),
})

export type WidgetRestApiGetListSubject1 = v.InferOutput<typeof WidgetRestApiGetListSubject1Schema>

export const WidgetRestApiGetListSchema = v.object({
  changed_by: v.optional(WidgetRestApiGetListUser1Schema),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  created_by: v.optional(WidgetRestApiGetListUserSchema),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  description: v.optional(v.nullable(v.string())),
  editors: v.optional(v.array(WidgetRestApiGetListSubjectSchema)),
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(250)),
  props: v.optional(v.any()),
  revision: v.optional(v.pipe(v.number(), v.integer())),
  schema_version: v.optional(v.pipe(v.number(), v.integer())),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  viewers: v.optional(v.array(WidgetRestApiGetListSubject1Schema)),
  widget_type: v.pipe(v.string(), v.maxCodePoints(250)),
})

export type WidgetRestApiGetList = v.InferOutput<typeof WidgetRestApiGetListSchema>

export const WidgetRestApiPostSchema = v.object({
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
      ),
    ),
  ),
  editors: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('A list of subject IDs (users, roles, or groups) that can alter the widget.'),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
    v.description('The display name of the widget.'),
  ),
  props: v.optional(
    v.pipe(v.object({}), v.description("The widget's type-specific values, as a JSON object.")),
  ),
  schema_version: v.pipe(
    v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))), null),
    v.description("The version of the widget's schema that the props conform to."),
  ),
  viewers: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('A list of subject IDs (users, roles, or groups) that can view the widget.'),
    ),
  ),
  widget_type: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
    v.description('The namespaced id of the registered widget this is an instance of.'),
  ),
})

export type WidgetRestApiPost = v.InferOutput<typeof WidgetRestApiPostSchema>

export const WidgetRestApiPutSchema = v.partial(
  v.object({
    description: v.pipe(
      v.nullable(v.string()),
      v.description(
        'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
      ),
    ),
    editors: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('A list of subject IDs (users, roles, or groups) that can alter the widget.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
      v.description('The display name of the widget.'),
    ),
    props: v.pipe(
      v.object({}),
      v.description("The widget's type-specific values, as a JSON object."),
    ),
    schema_version: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description("The version of the widget's schema that the props conform to."),
    ),
    viewers: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('A list of subject IDs (users, roles, or groups) that can view the widget.'),
    ),
  }),
)

export type WidgetRestApiPut = v.InferOutput<typeof WidgetRestApiPutSchema>

export const AdvancedDataTypeConvertSchemaSchema = v.object({
  type: v.optional(v.string(), 'port'),
  values: v.pipe(v.array(v.optional(v.any(), 'http')), v.minLength(1)),
})

export type AdvancedDataTypeConvertSchema = v.InferOutput<
  typeof AdvancedDataTypeConvertSchemaSchema
>

export const ChartGetListSchemaSchema = v.object({
  columns: v.optional(v.array(v.string())),
  filters: v.optional(
    v.array(
      v.object({
        col: v.string(),
        opr: v.string(),
        value: v.union([
          v.number(),
          v.string(),
          v.boolean(),
          v.array(v.union([v.number(), v.string(), v.boolean()])),
        ]),
      }),
    ),
  ),
  include_archived_dashboards: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Append archived dashboards the caller may enumerate to each returned chart's dashboards, marked archived. Ignored unless soft delete is enabled.",
    ),
  ),
  keys: v.optional(
    v.array(
      v.picklist([
        'list_columns',
        'order_columns',
        'label_columns',
        'description_columns',
        'list_title',
        'none',
      ]),
    ),
  ),
  order_column: v.optional(v.string()),
  order_direction: v.optional(v.picklist(['asc', 'desc'])),
  page: v.optional(v.pipe(v.number(), v.integer())),
  page_size: v.optional(v.pipe(v.number(), v.integer())),
  select_columns: v.optional(v.array(v.string())),
  viz_type_order: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.maxCodePoints(250))),
        v.maxLength(256),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Visualization type slugs in display-name order. Used only when order_column is viz_type.',
      ),
    ),
  ),
})

export type ChartGetListSchema = v.InferOutput<typeof ChartGetListSchemaSchema>

export const DatabaseCatalogsQuerySchemaSchema = v.partial(v.object({ force: v.boolean() }))

export type DatabaseCatalogsQuerySchema = v.InferOutput<typeof DatabaseCatalogsQuerySchemaSchema>

export const DatabaseSchemasQuerySchemaSchema = v.partial(
  v.object({ catalog: v.string(), force: v.boolean(), upload_allowed: v.boolean() }),
)

export type DatabaseSchemasQuerySchema = v.InferOutput<typeof DatabaseSchemasQuerySchemaSchema>

export const DatabaseTablesQuerySchemaSchema = v.object({
  catalog_name: v.optional(v.string()),
  force: v.optional(v.boolean()),
  schema_name: v.string(),
})

export type DatabaseTablesQuerySchema = v.InferOutput<typeof DatabaseTablesQuerySchemaSchema>

export const DeleteTagsSchemaSchema = v.array(v.string())

export type DeleteTagsSchema = v.InferOutput<typeof DeleteTagsSchemaSchema>

export const GetDeleteIdsSchemaSchema = v.array(v.pipe(v.number(), v.integer()))

export type GetDeleteIdsSchema = v.InferOutput<typeof GetDeleteIdsSchemaSchema>

export const GetExportIdsSchemaSchema = v.pipe(
  v.array(v.pipe(v.number(), v.integer())),
  v.metadata({ examples: [[1, 2, 3]] }),
)

export type GetExportIdsSchema = v.InferOutput<typeof GetExportIdsSchemaSchema>

export const GetFavStarIdsSchema2Schema = v.pipe(
  v.array(v.pipe(v.number(), v.integer())),
  v.metadata({ examples: [[1, 2, 3]] }),
)

export type GetFavStarIdsSchema2 = v.InferOutput<typeof GetFavStarIdsSchema2Schema>

export const GetInfoSchemaSchema = v.partial(
  v.object({
    add_columns: v.record(
      v.string(),
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    edit_columns: v.record(
      v.string(),
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    keys: v.array(
      v.picklist([
        'add_columns',
        'edit_columns',
        'filters',
        'permissions',
        'add_title',
        'edit_title',
        'none',
      ]),
    ),
  }),
)

export type GetInfoSchema = v.InferOutput<typeof GetInfoSchemaSchema>

export const GetItemSchemaSchema = v.partial(
  v.object({
    columns: v.array(v.string()),
    keys: v.array(
      v.picklist(['show_columns', 'description_columns', 'label_columns', 'show_title', 'none']),
    ),
  }),
)

export type GetItemSchema = v.InferOutput<typeof GetItemSchemaSchema>

export const GetListSchemaSchema = v.partial(
  v.object({
    columns: v.array(v.string()),
    filters: v.array(
      v.object({
        col: v.string(),
        opr: v.string(),
        value: v.union([
          v.number(),
          v.string(),
          v.boolean(),
          v.array(v.union([v.number(), v.string(), v.boolean()])),
        ]),
      }),
    ),
    keys: v.array(
      v.picklist([
        'list_columns',
        'order_columns',
        'label_columns',
        'description_columns',
        'list_title',
        'none',
      ]),
    ),
    order_column: v.string(),
    order_direction: v.picklist(['asc', 'desc']),
    page: v.pipe(v.number(), v.integer()),
    page_size: v.pipe(v.number(), v.integer()),
    select_columns: v.array(v.string()),
  }),
)

export type GetListSchema = v.InferOutput<typeof GetListSchemaSchema>

export const GetRecentActivitySchemaSchema = v.partial(
  v.object({
    actions: v.array(v.string()),
    distinct: v.boolean(),
    page: v.number(),
    page_size: v.number(),
  }),
)

export type GetRecentActivitySchema = v.InferOutput<typeof GetRecentActivitySchemaSchema>

export const GetRelatedObjectsIdsSchemaSchema = v.pipe(
  v.array(v.pipe(v.number(), v.integer())),
  v.metadata({ examples: [[1, 2, 3]] }),
)

export type GetRelatedObjectsIdsSchema = v.InferOutput<typeof GetRelatedObjectsIdsSchemaSchema>

export const GetRelatedSchemaSchema = v.partial(
  v.object({
    filter: v.string(),
    include_ids: v.array(v.pipe(v.number(), v.integer())),
    page: v.pipe(v.number(), v.integer()),
    page_size: v.pipe(v.number(), v.integer()),
  }),
)

export type GetRelatedSchema = v.InferOutput<typeof GetRelatedSchemaSchema>

export const GetSlackChannelsSchemaSchema = v.partial(
  v.object({
    exact_match: v.boolean(),
    force: v.boolean(),
    page: v.pipe(v.number(), v.integer(), v.minValue(0)),
    page_size: v.pipe(v.number(), v.integer(), v.minValue(1)),
    search_string: v.string(),
    types: v.array(v.picklist(['public_channel', 'private_channel'])),
  }),
)

export type GetSlackChannelsSchema = v.InferOutput<typeof GetSlackChannelsSchemaSchema>

export const QueriesGetUpdatedSinceSchemaSchema = v.object({ last_updated_ms: v.number() })

export type QueriesGetUpdatedSinceSchema = v.InferOutput<typeof QueriesGetUpdatedSinceSchemaSchema>

export const ScreenshotQuerySchemaSchema = v.partial(
  v.object({
    force: v.boolean(),
    thumb_size: v.array(v.pipe(v.number(), v.integer())),
    window_size: v.array(v.pipe(v.number(), v.integer())),
  }),
)

export type ScreenshotQuerySchema = v.InferOutput<typeof ScreenshotQuerySchemaSchema>

export const SqlLabGetResultsSchemaSchema = v.object({ key: v.string() })

export type SqlLabGetResultsSchema = v.InferOutput<typeof SqlLabGetResultsSchemaSchema>

export const ThumbnailQuerySchemaSchema = v.partial(v.object({ force: v.boolean() }))

export type ThumbnailQuerySchema = v.InferOutput<typeof ThumbnailQuerySchemaSchema>

export const ApiKeySecurityScheme = {
  bearerFormat: 'API Key',
  description: 'API key authentication using Bearer token',
  scheme: 'bearer',
  type: 'http',
}
export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
export const JwtRefreshSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const _400Response = {
  content: { 'application/json': { schema: v.partial(v.object({ message: v.string() })) } },
  description: 'Bad request',
}
export const _401Response = {
  content: { 'application/json': { schema: v.partial(v.object({ message: v.string() })) } },
  description: 'Unauthorized',
}
export const _403Response = {
  content: { 'application/json': { schema: v.partial(v.object({ message: v.string() })) } },
  description: 'Forbidden',
}
export const _404Response = {
  content: { 'application/json': { schema: v.partial(v.object({ message: v.string() })) } },
  description: 'Not found',
}
export const _410Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          errors: v.array(
            v.partial(
              v.object({
                error_type: v.picklist([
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
                ]),
                extra: v.object({}),
                level: v.picklist(['info', 'warning', 'error']),
                message: v.string(),
              }),
            ),
          ),
          message: v.string(),
        }),
      ),
    },
  },
  description: 'Gone',
}
export const _422Response = {
  content: { 'application/json': { schema: v.partial(v.object({ message: v.string() })) } },
  description: 'Could not process entity',
}
export const _500Response = {
  content: { 'application/json': { schema: v.partial(v.object({ message: v.string() })) } },
  description: 'Fatal error',
}

export const getApiV1AdvancedDataTypeConvertHandler = defineHandler({
  response: AdvancedDataTypeSchemaSchema,
})

export const getApiV1AdvancedDataTypeTypesHandler = defineHandler({
  response: v.partial(v.object({ result: v.array(v.string()) })),
})

export const getApiV1AnnotationLayerIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(AnnotationLayerRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1AnnotationLayerIndexHandler = defineHandler({
  json: AnnotationLayerRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: AnnotationLayerRestApiPostSchema })),
})

export const deleteApiV1AnnotationLayerIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1AnnotationLayerInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1AnnotationLayerRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1AnnotationLayerPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: AnnotationLayerRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putApiV1AnnotationLayerPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AnnotationLayerRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: AnnotationLayerRestApiPutSchema })),
})

export const deleteApiV1AnnotationLayerPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1AnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      ids: v.pipe(v.array(v.string()), v.description('A list of annotation ids')),
      result: v.pipe(
        v.array(AnnotationRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1AnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AnnotationRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: AnnotationRestApiPostSchema })),
})

export const deleteApiV1AnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1AnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    annotation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The item id')),
      result: AnnotationRestApiGetSchema,
    }),
  ),
})

export const putApiV1AnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    annotation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AnnotationRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: AnnotationRestApiPutSchema })),
})

export const deleteApiV1AnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    annotation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1AssetsExportIndexHandler = defineHandler({})

export const postApiV1AssetsImportIndexHandler = defineHandler({
  form: v.partial(
    v.object({
      bundle: v.pipe(v.file(), v.description('upload file (ZIP or JSON)')),
      encrypted_extra_secrets: v.pipe(
        v.string(),
        v.description(
          'JSON map of secret values for masked encrypted_extra fields. Each key is a database file path and the value is a map of JSONPath expressions to secret values. For example: `{"databases/db.yaml": {"$.credentials_info.secret": "foo"}}`.',
        ),
      ),
      overwrite: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'overwrite existing assets? Defaults to ``true`` for backwards compatibility. When ``false``, the import fails if any of the assets already exist.',
        ),
      ),
      passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
        ),
      ),
      sparse: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('allow sparse update of resources'),
      ),
      ssh_tunnel_passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
        ),
      ),
      ssh_tunnel_private_key_passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
        ),
      ),
      ssh_tunnel_private_keys: v.pipe(
        v.string(),
        v.description(
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1AvailableDomainsIndexHandler = defineHandler({
  response: v.partial(v.object({ result: AvailableDomainsSchemaSchema })),
})

export const postApiV1CachekeyInvalidateHandler = defineHandler({
  json: CacheInvalidationRequestSchemaSchema,
})

export const getApiV1CanvasIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(CanvasRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1CanvasIndexHandler = defineHandler({
  json: CanvasRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), uuid: v.string() })),
})

export const deleteApiV1CanvasIndexHandler = defineHandler({})

export const getApiV1CanvasInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1CanvasDraftHandler = defineHandler({})

export const deleteApiV1CanvasDraftHandler = defineHandler({})

export const patchApiV1CanvasDraftHandler = defineHandler({})

export const postApiV1CanvasDraftCommitHandler = defineHandler({})

export const postApiV1CanvasDraftRedoHandler = defineHandler({
  json: v.object({ revision: v.pipe(v.number(), v.integer()) }),
})

export const postApiV1CanvasDraftUndoHandler = defineHandler({
  json: v.object({ revision: v.pipe(v.number(), v.integer()) }),
})

export const getApiV1CanvasRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1CanvasSchemaHandler = defineHandler({})

export const getApiV1CanvasIdOrUuidDefinitionHandler = defineHandler({
  param: v.object({ id_or_uuid: v.pipe(v.string(), v.description('The canvas id or UUID')) }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          canEdit: v.pipe(
            v.boolean(),
            v.description('Whether the current user may apply operations to this canvas'),
          ),
          childOrder: v.pipe(
            v.object({}),
            v.description(
              'The children of each grid in reading order, keyed by the container node id, with the root grid under the key root. Reading order decides which widget yields to which, and placing a widget rewrites it',
            ),
          ),
          chromeRows: v.pipe(
            v.object({}),
            v.description(
              'The rows each container keeps above its grid for its own chrome, for a client that previews a drop and has to grow the container the way the write will',
            ),
          ),
          crossFilterScopes: v.pipe(
            v.object({}),
            v.description(
              'The node ids each cross-filter source drives; empty while cross-filters are turned off',
            ),
          ),
          customizationScopes: v.pipe(
            v.object({}),
            v.description('The node ids each customization drives'),
          ),
          definition: v.object({}),
          eventScopes: v.pipe(
            v.object({}),
            v.description(
              "The node ids each node's events of any other kind reach: its auto scope",
            ),
          ),
          filterScopes: v.pipe(
            v.object({}),
            v.description(
              "The node ids each filter drives, resolved from the tree and the definition's scope overrides",
            ),
          ),
          gridColumns: v.pipe(
            v.object({}),
            v.description('The column count of each grid container'),
          ),
          layoutConstraints: v.pipe(
            v.object({}),
            v.description(
              "The span limits each node's widget declares, for a client that lets the user resize",
            ),
          ),
          layouts: v.pipe(
            v.object({}),
            v.description(
              'The stored layout of every node on a grid, which placement is resolved from, for a client that previews a drag before writing it',
            ),
          ),
          placements: v.pipe(
            v.object({}),
            v.description(
              'Resolved grid position of every node on a grid, auto-placed nodes included',
            ),
          ),
          revision: v.pipe(v.number(), v.integer()),
          titles: v.pipe(
            v.object({}),
            v.description(
              'The title shown above each placement of a widget entity: its name, unless the widget labels itself',
            ),
          ),
          version: v.pipe(v.number(), v.integer()),
          widgetTypes: v.pipe(
            v.object({}),
            v.description('The widget type of each resolvable node'),
          ),
          widgets: v.pipe(
            v.object({}),
            v.description(
              'The widgets placements hold by UUID, with their widgetType, schemaVersion, name and props',
            ),
          ),
        }),
      ),
    }),
  ),
})

export const getApiV1CanvasIdOrUuidDefinitionChangesHandler = defineHandler({
  param: v.object({ id_or_uuid: v.pipe(v.string(), v.description('The canvas id or UUID')) }),
  query: v.object({
    since: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
  }),
})

export const postApiV1CanvasIdOrUuidDraftHandler = defineHandler({
  param: v.object({ id_or_uuid: v.string() }),
})

export const postApiV1CanvasIdOrUuidPlacementPlacementIdDataHandler = defineHandler({
  param: v.object({
    id_or_uuid: v.pipe(v.string(), v.description('The canvas id or UUID')),
    placement_id: v.string(),
  }),
  json: v.partial(v.object({ runtime_filters: v.array(v.union([v.any(), v.any()])) })),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          datasets: v.array(
            v.partial(
              v.object({
                inline_data: v.array(v.object({})),
                language: v.string(),
                name: v.string(),
                query: v.string(),
                row_count: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const getApiV1CanvasPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: CanvasRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putApiV1CanvasPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: CanvasRestApiPutSchema,
})

export const deleteApiV1CanvasPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getApiV1CanvasUuidStrVersionsIndexHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      result: v.array(VersionListItemSchemaSchema),
    }),
  ),
})

export const getApiV1CanvasUuidStrVersionsVersionUuidStrIndexHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version_uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({ _version: VersionListItemSchemaSchema, rendered: v.object({}) }),
      ),
    }),
  ),
})

export const postApiV1CanvasUuidStrVersionsVersionUuidStrRestoreHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version_uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          revision: v.pipe(v.number(), v.integer()),
          skippedPlacements: v.array(v.string()),
        }),
      ),
    }),
  ),
})

export const getApiV1ChartIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      ids: v.array(v.pipe(v.number(), v.integer())),
      result: v.array(
        v.intersect([
          ChartRestApiGetListSchema,
          v.partial(
            v.object({
              dashboards: v.array(
                v.partial(
                  v.object({
                    archived: v.pipe(
                      v.boolean(),
                      v.description(
                        'Present when archived dashboard expansion is enabled for the request. True for archived dashboards; false for live ones.',
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
})

export const postApiV1ChartIndexHandler = defineHandler({
  json: ChartRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: ChartRestApiPostSchema })),
})

export const deleteApiV1ChartIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1ChartInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const postApiV1ChartDataHandler = defineHandler({
  json: ChartDataQueryContextSchemaSchema,
  response: v.union([ChartDataResponseSchemaSchema, ChartDataAsyncResponseSchemaSchema]),
})

export const postApiV1ChartDataStopHandler = defineHandler({
  json: ChartDataStopSchemaSchema,
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          stopped: v.pipe(
            v.boolean(),
            v.description(
              'Whether the engine reported the query cancelled. False when there was no such in-flight query for this user, or the engine could not cancel it.',
            ),
          ),
        }),
      ),
    }),
  ),
})

export const getApiV1ChartExportIndexHandler = defineHandler({})

export const getApiV1ChartFavoriteStatusIndexHandler = defineHandler({
  response: GetFavStarIdsSchemaSchema,
})

export const postApiV1ChartImportIndexHandler = defineHandler({
  form: v.partial(
    v.object({
      encrypted_extra_secrets: v.pipe(
        v.string(),
        v.description(
          'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
        ),
      ),
      formData: v.pipe(v.file(), v.description('upload file (ZIP)')),
      overwrite: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('overwrite existing charts?'),
      ),
      passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
        ),
      ),
      ssh_tunnel_passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
        ),
      ),
      ssh_tunnel_private_key_passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
        ),
      ),
      ssh_tunnel_private_keys: v.pipe(
        v.string(),
        v.description(
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1ChartRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const putApiV1ChartWarmUpCacheHandler = defineHandler({
  json: ChartCacheWarmUpRequestSchemaSchema,
  response: ChartCacheWarmUpResponseSchemaSchema,
})

export const getApiV1ChartIdOrUuidHandler = defineHandler({
  param: v.object({ id_or_uuid: v.string() }),
  response: v.partial(v.object({ result: ChartGetResponseSchemaSchema })),
})

export const putApiV1ChartPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ChartRestApiPutSchema,
  response: v.partial(
    v.object({
      id: v.number(),
      new_transaction_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
        ),
      ),
      new_version: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
        ),
      ),
      new_version_uuid: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
        ),
      ),
      old_transaction_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Continuum transaction_id of the live row before this update. Stable across pruning.',
        ),
      ),
      old_version: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
        ),
      ),
      old_version_uuid: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
        ),
      ),
      result: ChartRestApiPutSchema,
    }),
  ),
})

export const deleteApiV1ChartPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1ChartPkCacheScreenshotIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ChartCacheScreenshotResponseSchemaSchema,
})

export const getApiV1ChartPkDataIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      format: v.string(),
      type: v.string(),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      filters_dashboard_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.union([ChartDataResponseSchemaSchema, ChartDataAsyncResponseSchemaSchema]),
})

export const getApiV1ChartPkDeckLayersIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      result: v.array(
        v.partial(
          v.object({
            datasource_id: v.pipe(v.number(), v.integer()),
            datasource_type: v.string(),
            params: v.string(),
            slice_id: v.pipe(v.number(), v.integer()),
            viz_type: v.string(),
          }),
        ),
      ),
    }),
  ),
})

export const postApiV1ChartPkFavoritesIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ result: v.object({}) })),
})

export const deleteApiV1ChartPkFavoritesIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ result: v.object({}) })),
})

export const getApiV1ChartPkScreenshotDigestIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    digest: v.string(),
  }),
})

export const getApiV1ChartPkThumbnailDigestIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    digest: v.string(),
  }),
})

export const getApiV1ChartUuidStrActivityIndexHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    until: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    include: v.optional(v.picklist(['self', 'related', 'all']), 'all'),
    q: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: ActivityResponseSchema,
})

export const getApiV1ChartUuidStrVersionsIndexHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      result: v.array(VersionListItemSchemaSchema),
    }),
  ),
})

export const getApiV1ChartUuidStrVersionsVersionUuidStrIndexHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version_uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      result: v.pipe(
        v.partial(v.object({ _version: VersionListItemSchemaSchema })),
        v.description(
          "The chart's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
        ),
      ),
    }),
  ),
})

export const postApiV1ChartUuidStrVersionsVersionUuidStrRestoreHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version_uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ChartUuidPurgeHandler = defineHandler({
  param: v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ChartUuidRestoreHandler = defineHandler({
  param: v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1CssTemplateIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(CssTemplateRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1CssTemplateIndexHandler = defineHandler({
  json: CssTemplateRestApiPostSchema,
  response: v.partial(v.object({ id: v.string(), result: CssTemplateRestApiPostSchema })),
})

export const deleteApiV1CssTemplateIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1CssTemplateInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1CssTemplateRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1CssTemplatePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: CssTemplateRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putApiV1CssTemplatePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: CssTemplateRestApiPutSchema,
  response: v.partial(v.object({ result: CssTemplateRestApiPutSchema })),
})

export const deleteApiV1CssTemplatePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DashboardIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      ids: v.array(v.pipe(v.number(), v.integer())),
      result: v.array(DashboardRestApiGetListSchema),
    }),
  ),
})

export const postApiV1DashboardIndexHandler = defineHandler({
  json: DashboardRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: DashboardRestApiPostSchema })),
})

export const deleteApiV1DashboardIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DashboardInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1DashboardExportIndexHandler = defineHandler({})

export const getApiV1DashboardExportXlsxDownloadJobIdIndexHandler = defineHandler({
  param: v.object({
    job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiV1DashboardExportXlsxStatusJobIdIndexHandler = defineHandler({
  param: v.object({
    job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiV1DashboardFavoriteStatusIndexHandler = defineHandler({
  response: GetFavStarIdsSchemaSchema,
})

export const postApiV1DashboardImportIndexHandler = defineHandler({
  form: v.partial(
    v.object({
      encrypted_extra_secrets: v.pipe(
        v.string(),
        v.description(
          'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
        ),
      ),
      formData: v.pipe(v.file(), v.description('upload file (ZIP or JSON)')),
      overwrite: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('overwrite existing dashboards?'),
      ),
      overwrite_all: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('overwrite all existing assets within the dashboard?'),
      ),
      passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
        ),
      ),
      ssh_tunnel_passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
        ),
      ),
      ssh_tunnel_private_key_passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
        ),
      ),
      ssh_tunnel_private_keys: v.pipe(
        v.string(),
        v.description(
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DashboardPermalinkKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: v.partial(v.object({ state: v.pipe(v.object({}), v.description('The stored state')) })),
})

export const getApiV1DashboardRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1DashboardIdOrSlugHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  response: v.partial(v.object({ result: DashboardGetResponseSchemaSchema })),
})

export const getApiV1DashboardIdOrSlugChartsHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  response: v.partial(v.object({ result: v.array(ChartEntityResponseSchemaSchema) })),
})

export const postApiV1DashboardIdOrSlugCopyIndexHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  json: DashboardCopySchemaSchema,
  response: v.partial(v.object({ id: v.number(), last_modified_time: v.number() })),
})

export const getApiV1DashboardIdOrSlugDatasetsHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  response: v.partial(v.object({ result: v.array(DashboardDatasetSchemaSchema) })),
})

export const getApiV1DashboardIdOrSlugEmbeddedHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  response: v.partial(v.object({ result: EmbeddedDashboardResponseSchemaSchema })),
})

export const putApiV1DashboardIdOrSlugEmbeddedHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  json: EmbeddedDashboardConfigSchema,
  response: v.partial(v.object({ result: EmbeddedDashboardResponseSchemaSchema })),
})

export const postApiV1DashboardIdOrSlugEmbeddedHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  json: EmbeddedDashboardConfigSchema,
  response: v.partial(v.object({ result: EmbeddedDashboardResponseSchemaSchema })),
})

export const deleteApiV1DashboardIdOrSlugEmbeddedHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DashboardIdOrSlugTabsHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  response: v.partial(v.object({ result: v.object({}) })),
})

export const putApiV1DashboardPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: DashboardRestApiPutSchema,
  response: v.partial(
    v.object({
      id: v.number(),
      last_modified_time: v.number(),
      new_transaction_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
        ),
      ),
      new_version: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
        ),
      ),
      new_version_uuid: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
        ),
      ),
      old_transaction_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Continuum transaction_id of the live row before this update. Stable across pruning.',
        ),
      ),
      old_version: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
        ),
      ),
      old_version_uuid: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
        ),
      ),
      result: DashboardRestApiPutSchema,
    }),
  ),
})

export const deleteApiV1DashboardPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1DashboardPkCacheDashboardScreenshotIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: DashboardScreenshotPostSchemaSchema,
  response: DashboardCacheScreenshotResponseSchemaSchema,
})

export const putApiV1DashboardPkChartCustomizationsHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: DashboardChartCustomizationsConfigUpdateSchemaSchema,
  response: v.partial(v.object({ result: v.array(v.any()) })),
})

export const putApiV1DashboardPkColorsHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      mark_updated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Whether to update the dashboard changed_on field'),
      ),
    }),
  ),
  json: DashboardColorsConfigUpdateSchemaSchema,
  response: v.partial(v.object({ result: v.array(v.any()) })),
})

export const getApiV1DashboardPkExportAsExampleIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    export_data: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    sample_rows: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const postApiV1DashboardPkExportXlsxIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: DashboardExportXlsxPostSchemaSchema,
  response: DashboardExportXlsxResponseSchemaSchema,
})

export const postApiV1DashboardPkFavoritesIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ result: v.object({}) })),
})

export const deleteApiV1DashboardPkFavoritesIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ result: v.object({}) })),
})

export const postApiV1DashboardPkFilterStateHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      tab_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: TemporaryCachePostSchemaSchema,
  response: v.partial(
    v.object({ key: v.pipe(v.string(), v.description('The key to retrieve the value.')) }),
  ),
})

export const getApiV1DashboardPkFilterStateKeyHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    key: v.string(),
  }),
  response: v.partial(
    v.object({
      names: v.pipe(
        v.object({}),
        v.description(
          "A map of native filter id to that filter's human-readable label, for the filter ids present in `value`. Cross-referenced from the dashboard's native filter configuration, since the cached `value` itself has no notion of a filter's label.",
        ),
      ),
      value: v.pipe(v.string(), v.description('The stored value')),
    }),
  ),
})

export const putApiV1DashboardPkFilterStateKeyHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    key: v.string(),
  }),
  query: v.partial(
    v.object({
      tab_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: TemporaryCachePutSchemaSchema,
  response: v.partial(
    v.object({ key: v.pipe(v.string(), v.description('The key to retrieve the value.')) }),
  ),
})

export const deleteApiV1DashboardPkFilterStateKeyHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    key: v.string(),
  }),
  query: v.partial(
    v.object({
      tab_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.partial(
    v.object({ message: v.pipe(v.string(), v.description('The result of the operation')) }),
  ),
})

export const putApiV1DashboardPkFiltersHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: DashboardNativeFiltersConfigUpdateSchemaSchema,
  response: v.partial(v.object({ result: v.array(v.any()) })),
})

export const postApiV1DashboardPkPermalinkHandler = defineHandler({
  param: v.object({ pk: v.string() }),
  json: DashboardPermalinkStateSchemaSchema,
  response: v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('The key to retrieve the permanent link data.')),
      url: v.pipe(v.string(), v.description('permanent link.')),
    }),
  ),
})

export const getApiV1DashboardPkScreenshotDigestIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    digest: v.string(),
  }),
  query: v.partial(v.object({ download_format: v.picklist(['png', 'pdf']) })),
})

export const getApiV1DashboardPkThumbnailDigestIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    digest: v.string(),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DashboardUuidStrActivityIndexHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    until: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    include: v.optional(v.picklist(['self', 'related', 'all']), 'all'),
    q: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: ActivityResponseSchema,
})

export const getApiV1DashboardUuidStrVersionsIndexHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      result: v.array(VersionListItemSchemaSchema),
    }),
  ),
})

export const getApiV1DashboardUuidStrVersionsVersionUuidStrIndexHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version_uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include_restore_impact: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.pipe(
        v.partial(
          v.object({
            _restore_impact: v.pipe(
              v.partial(
                v.object({ removed_chart_count: v.pipe(v.number(), v.integer(), v.minValue(0)) }),
              ),
              v.description('Current membership impact when requested'),
            ),
            _version: VersionListItemSchemaSchema,
          }),
        ),
        v.description(
          "The dashboard's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
        ),
      ),
    }),
  ),
})

export const postApiV1DashboardUuidStrVersionsVersionUuidStrRestoreHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version_uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1DashboardUuidPurgeHandler = defineHandler({
  param: v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1DashboardUuidRestoreHandler = defineHandler({
  param: v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DatabaseIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(DatabaseRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1DatabaseIndexHandler = defineHandler({
  json: DatabaseRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: DatabaseRestApiPostSchema })),
})

export const getApiV1DatabaseInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1DatabaseAvailableIndexHandler = defineHandler({
  response: v.array(
    v.partial(
      v.object({
        available_drivers: v.pipe(
          v.array(v.string()),
          v.description('Installed drivers for the engine'),
        ),
        default_driver: v.pipe(v.string(), v.description('Default driver for the engine')),
        engine: v.pipe(v.string(), v.description('Name of the SQLAlchemy engine')),
        engine_information: v.pipe(
          v.partial(
            v.object({
              disable_ssh_tunneling: v.pipe(
                v.boolean(),
                v.description('Whether the engine supports SSH Tunnels'),
              ),
              encrypted_extra_sensitive_fields: v.pipe(
                v.record(v.string(), v.string()),
                v.description('JSONPath of each sensitive encrypted_extra field and its label'),
              ),
              supports_file_upload: v.pipe(
                v.boolean(),
                v.description('Whether the engine supports file uploads'),
              ),
            }),
          ),
          v.description('Dict with public properties form the DB Engine'),
        ),
        name: v.pipe(v.string(), v.description('Name of the database')),
        parameters: v.pipe(
          v.object({}),
          v.description('JSON schema defining the needed parameters'),
        ),
        preferred: v.pipe(v.boolean(), v.description('Is the database preferred?')),
        sqlalchemy_uri_placeholder: v.pipe(
          v.string(),
          v.description('Example placeholder for the SQLAlchemy URI'),
        ),
      }),
    ),
  ),
})

export const getApiV1DatabaseExportIndexHandler = defineHandler({})

export const postApiV1DatabaseImportIndexHandler = defineHandler({
  form: v.partial(
    v.object({
      encrypted_extra_secrets: v.pipe(
        v.string(),
        v.description(
          'JSON map of sensitive values for masked_encrypted_extra fields. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets. (e.g., `{"databases/MyDatabase.yaml": {"$.credentials_info.private_key": "actual_key"}}`).',
        ),
      ),
      formData: v.pipe(v.file(), v.description('upload file (ZIP)')),
      overwrite: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('overwrite existing databases?'),
      ),
      passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
        ),
      ),
      ssh_tunnel_passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
        ),
      ),
      ssh_tunnel_private_key_passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
        ),
      ),
      ssh_tunnel_private_keys: v.pipe(
        v.string(),
        v.description(
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DatabaseOauth2IndexHandler = defineHandler({
  query: v.partial(
    v.object({ state: v.string(), code: v.string(), scope: v.string(), error: v.string() }),
  ),
})

export const getApiV1DatabaseRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const postApiV1DatabaseTestConnectionIndexHandler = defineHandler({
  json: DatabaseTestConnectionSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1DatabaseUploadMetadataIndexHandler = defineHandler({
  form: v.object({
    delimiter: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
        ),
      ),
    ),
    file: v.pipe(v.file(), v.description('The file to upload')),
    header_row: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'Row containing the headers to use as column names(0 is first line of data). Leave empty if there is no header row.',
        ),
      ),
    ),
    type: v.pipe(v.picklist(['csv', 'excel', 'columnar']), v.description('File type to upload')),
  }),
  response: v.partial(v.object({ result: UploadFileMetadataSchema })),
})

export const postApiV1DatabaseValidateParametersIndexHandler = defineHandler({
  json: DatabaseValidateParametersSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DatabasePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.object({}),
})

export const putApiV1DatabasePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: DatabaseRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: DatabaseRestApiPutSchema })),
})

export const deleteApiV1DatabasePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DatabasePkCatalogsIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CatalogsResponseSchemaSchema,
})

export const getApiV1DatabasePkConnectionHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DatabaseConnectionSchemaSchema,
})

export const getApiV1DatabasePkEncryptedExtraHintsIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: EncryptedExtraHintsResponseSchemaSchema,
})

export const getApiV1DatabasePkFunctionNamesIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DatabaseFunctionNamesResponseSchema,
})

export const getApiV1DatabasePkOauth2TokensIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      ids: v.array(v.pipe(v.number(), v.integer())),
      result: v.array(DatabaseOAuth2TokensRestApiGetListSchema),
    }),
  ),
})

export const postApiV1DatabasePkOauth2TokensAllIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postApiV1DatabasePkOauth2TokensDeleteIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: DatabaseOAuth2TokensDeleteSchemaSchema,
})

export const getApiV1DatabasePkRelatedObjectsIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DatabaseRelatedObjectsResponseSchema,
})

export const getApiV1DatabasePkSchemasIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SchemasResponseSchemaSchema,
})

export const getApiV1DatabasePkSchemasAccessForFileUploadIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DatabaseSchemaAccessForFileUploadResponseSchema,
})

export const getApiV1DatabasePkSelectStarTableNameIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    table_name: v.string(),
    schema_name: v.string(),
  }),
  response: SelectStarResponseSchemaSchema,
})

export const getApiV1DatabasePkSelectStarTableNameSchemaNameIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    table_name: v.string(),
    schema_name: v.string(),
  }),
  response: SelectStarResponseSchemaSchema,
})

export const postApiV1DatabasePkSyncPermissionsIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DatabasePkTableTableNameSchemaNameIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    table_name: v.string(),
    schema_name: v.string(),
  }),
  response: TableMetadataResponseSchemaSchema,
})

export const getApiV1DatabasePkTableExtraTableNameSchemaNameIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    table_name: v.string(),
    schema_name: v.string(),
  }),
  response: TableExtraMetadataResponseSchemaSchema,
})

export const getApiV1DatabasePkTableMetadataIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    name: v.string(),
    schema: v.optional(v.string()),
    catalog: v.optional(v.string()),
  }),
  response: TableExtraMetadataResponseSchemaSchema,
})

export const getApiV1DatabasePkTableMetadataExtraIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    name: v.string(),
    schema: v.optional(v.string()),
    catalog: v.optional(v.string()),
  }),
  response: TableExtraMetadataResponseSchemaSchema,
})

export const getApiV1DatabasePkTablesIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      result: v.pipe(
        v.array(DatabaseTablesResponseSchema),
        v.description('A List of tables for given database'),
      ),
    }),
  ),
})

export const postApiV1DatabasePkUploadIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  form: v.object({
    already_exists: v.pipe(
      v.optional(v.picklist(['fail', 'replace', 'append']), 'fail'),
      v.description('What to do if the table already exists accepts: fail, replace, append'),
    ),
    column_data_types: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "[CSV only] A dictionary with column names and their data types if you need to change the defaults. Example: {'user_id':'int'}. Check Python Pandas library for supported data types",
        ),
      ),
    ),
    column_dates: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          '[CSV and Excel only] A list of column names that should be parsed as dates. Example: date,timestamp',
        ),
      ),
    ),
    columns_read: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('A List of the column names that should be read'),
      ),
    ),
    dataframe_index: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Write dataframe index as a column.'),
      ),
    ),
    day_first: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('[CSV only] DD/MM format dates, international and European format'),
      ),
    ),
    decimal_character: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "[CSV and Excel only] Character to recognize as decimal point. Default is '.'",
        ),
      ),
    ),
    delimiter: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[CSV only] The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
        ),
      ),
    ),
    file: v.pipe(v.string(), v.description('The file to upload')),
    header_row: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          '[CSV and Excel only] Row containing the headers to use as column names (0 is first line of data). Leave empty if there is no header row.',
        ),
      ),
    ),
    index_column: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[CSV and Excel only] Column to use as the row labels of the dataframe. Leave empty if no index column',
        ),
      ),
    ),
    index_label: v.optional(v.pipe(v.string(), v.description('Index label for index column.'))),
    null_values: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          "[CSV and Excel only] A list of strings that should be treated as null. Examples: '' for empty strings, 'None', 'N/A', Warning: Hive database supports only a single value",
        ),
      ),
    ),
    rows_to_read: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
          ),
        ),
        v.description(
          '[CSV and Excel only] Number of rows to read from the file. If None, reads all rows.',
        ),
      ),
    ),
    schema: v.optional(v.pipe(v.string(), v.description('The schema to upload the data file to.'))),
    sheet_name: v.optional(
      v.pipe(
        v.string(),
        v.description('[Excel only]] Strings used for sheet names (default is the first sheet).'),
      ),
    ),
    skip_blank_lines: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('[CSV only] Skip blank lines in the CSV file.'),
      ),
    ),
    skip_initial_space: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('[CSV only] Skip spaces after delimiter.'),
      ),
    ),
    skip_rows: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('[CSV and Excel only] Number of rows to skip at start of file.'),
      ),
    ),
    table_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
      v.description('The name of the table to be created/appended'),
    ),
    type: v.pipe(v.picklist(['csv', 'excel', 'columnar']), v.description('File type to upload')),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1DatabasePkValidateSqlIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ValidateSQLRequestSchema,
  response: v.partial(
    v.object({
      result: v.pipe(
        v.array(ValidateSQLResponseSchema),
        v.description('A List of SQL errors found on the statement'),
      ),
    }),
  ),
})

export const getApiV1DatasetIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(DatasetRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1DatasetIndexHandler = defineHandler({
  json: DatasetRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: DatasetRestApiPostSchema })),
})

export const deleteApiV1DatasetIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DatasetInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1DatasetDistinctColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: DistincResponseSchemaSchema,
})

export const postApiV1DatasetDuplicateHandler = defineHandler({
  json: DatasetDuplicateSchemaSchema,
  response: v.partial(v.object({ id: v.number(), result: DatasetDuplicateSchemaSchema })),
})

export const getApiV1DatasetExportIndexHandler = defineHandler({})

export const postApiV1DatasetGetOrCreateIndexHandler = defineHandler({
  json: GetOrCreateDatasetSchemaSchema,
  response: v.partial(
    v.object({ result: v.partial(v.object({ table_id: v.pipe(v.number(), v.integer()) })) }),
  ),
})

export const postApiV1DatasetImportIndexHandler = defineHandler({
  form: v.partial(
    v.object({
      encrypted_extra_secrets: v.pipe(
        v.string(),
        v.description(
          'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
        ),
      ),
      formData: v.pipe(v.file(), v.description('upload file (ZIP or YAML)')),
      overwrite: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('overwrite existing datasets?'),
      ),
      passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
        ),
      ),
      ssh_tunnel_passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
        ),
      ),
      ssh_tunnel_private_key_passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
        ),
      ),
      ssh_tunnel_private_keys: v.pipe(
        v.string(),
        v.description(
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
        ),
      ),
      sync_columns: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('sync columns?'),
      ),
      sync_metrics: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('sync metrics?'),
      ),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DatasetRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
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
  param: v.object({ id_or_uuid: v.string() }),
  query: v.partial(
    v.object({
      include_rendered_sql: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The item id')),
      result: DatasetRestApiGetSchema,
    }),
  ),
})

export const getApiV1DatasetIdOrUuidRelatedObjectsHandler = defineHandler({
  param: v.object({ id_or_uuid: v.string() }),
  response: DatasetRelatedObjectsResponseSchema,
})

export const putApiV1DatasetPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      override_columns: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'if-match': v.string() })),
  json: DatasetRestApiPutSchema,
  response: v.partial(
    v.object({
      id: v.number(),
      new_transaction_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Continuum transaction_id of the live row after this update. When this differs from ``old_transaction_id`` the update produced a new version row (regardless of whether ``new_version`` changed).',
        ),
      ),
      new_version: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          '0-based version_number of the newly-live row after this update. Can equal ``old_version`` when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
        ),
      ),
      new_version_uuid: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
        ),
      ),
      old_transaction_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Continuum transaction_id of the live row before this update. Stable across retention pruning.',
        ),
      ),
      old_version: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          '0-based version_number of the live row before this update (null if the dataset had no prior history). Matches the ``version_number`` field of the list versions endpoint. Unstable under retention pruning — see ``old_transaction_id`` for a stable identifier.',
        ),
      ),
      old_version_uuid: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the dataset has no version rows yet.',
        ),
      ),
      result: DatasetRestApiPutSchema,
    }),
  ),
})

export const deleteApiV1DatasetPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const deleteApiV1DatasetPkColumnColumnIdHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DatasetPkDrillInfoIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ result: v.object({}) })),
})

export const deleteApiV1DatasetPkMetricMetricIdHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    metric_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1DatasetPkPartitionMappingPreviewIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PartitionMappingPreviewSchemaSchema,
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          data_validation: v.partial(
            v.object({
              checked_rows: v.pipe(v.number(), v.integer()),
              examples: v.array(
                v.partial(
                  v.object({
                    source_value: v.string(),
                    stored_key: v.string(),
                    transformed_value: v.nullable(v.string()),
                  }),
                ),
              ),
              inconclusive_keys: v.pipe(
                v.array(v.string()),
                v.description(
                  'Partition keys whose rows could not be read, present when the status is inconclusive.',
                ),
              ),
              message: v.string(),
              mismatch_count: v.pipe(v.number(), v.integer()),
              partitions_checked: v.pipe(v.number(), v.integer()),
              partitions_requested: v.pipe(v.number(), v.integer()),
              skipped_rows: v.pipe(v.number(), v.integer()),
              status: v.picklist(['not_checked', 'matched', 'mismatch', 'inconclusive', 'refused']),
            }),
          ),
          emitted_predicate: v.string(),
          error: v.string(),
          reason: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Why predicate evaluation was declined. Absent on evaluation success. The editor branches on this to decide how to present the failure.',
            ),
          ),
          sample_input: v.string(),
          valid: v.pipe(
            v.boolean(),
            v.description(
              'Expression/predicate evaluation succeeded; not a guarantee of partition correspondence.',
            ),
          ),
        }),
      ),
    }),
  ),
})

export const putApiV1DatasetPkRefreshHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DatasetUuidStrActivityIndexHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    until: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    include: v.optional(v.picklist(['self', 'related', 'all']), 'all'),
    q: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: ActivityResponseSchema,
})

export const getApiV1DatasetUuidStrVersionsIndexHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      result: v.array(VersionListItemSchemaSchema),
    }),
  ),
})

export const getApiV1DatasetUuidStrVersionsVersionUuidStrIndexHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version_uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      result: v.pipe(
        v.partial(v.object({ _version: VersionListItemSchemaSchema })),
        v.description(
          "The dataset's scalar fields at the target version (entity-specific keys), plus `columns` / `metrics` as they were at that version, plus a `_version` block with the version-level metadata.",
        ),
      ),
    }),
  ),
})

export const postApiV1DatasetUuidStrVersionsVersionUuidStrRestoreHandler = defineHandler({
  param: v.object({
    uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version_uuid_str: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1DatasetUuidPurgeHandler = defineHandler({
  param: v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DatasetPurgeRequestSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DatasetUuidPurgeImpactHandler = defineHandler({
  param: v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DatasetPurgeImpactSchemaSchema,
})

export const postApiV1DatasetUuidRestoreHandler = defineHandler({
  param: v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DatasourceIndexHandler = defineHandler({})

export const getApiV1DatasourceDatasourceTypeDatasourceIdHandler = defineHandler({
  param: v.object({
    datasource_type: v.string(),
    datasource_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ result: v.object({}) })),
})

export const getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndexHandler =
  defineHandler({
    param: v.object({
      datasource_type: v.string(),
      datasource_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      column_name: v.string(),
    }),
    query: v.partial(v.object({ q: v.string(), semantic_selection_version: v.string() })),
    response: v.partial(
      v.object({
        result: v.array(
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer()),
            v.number(),
            v.boolean(),
            v.object({}),
          ]),
        ),
        suggestions_status: v.pipe(
          v.literal('unavailable_versioned_view'),
          v.description(
            'Selection provenance is missing or stale for this versioned semantic view; reselect fields or enter values manually.',
          ),
        ),
      }),
    ),
  })

export const postApiV1DatasourceDatasourceTypeDatasourceIdCompatibleHandler = defineHandler({
  param: v.object({
    datasource_type: v.string(),
    datasource_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({ selected_dimensions: v.array(v.string()), selected_metrics: v.array(v.string()) }),
  ),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          compatible_dimensions: v.array(v.string()),
          compatible_metrics: v.array(v.string()),
        }),
      ),
    }),
  ),
})

export const postApiV1DatasourceDatasourceTypeDatasourceIdQueryHandler = defineHandler({
  param: v.object({
    datasource_type: v.string(),
    datasource_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: DatasourceQuerySchemaSchema,
  response: v.partial(v.object({ result: v.array(v.object({})) })),
})

export const postApiV1DatasourceDatasourceTypeDatasourceIdValidateExpressionIndexHandler =
  defineHandler({
    param: v.object({
      datasource_type: v.string(),
      datasource_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    json: v.object({
      clause: v.optional(
        v.pipe(
          v.picklist(['WHERE', 'HAVING']),
          v.description('SQL clause type for filter expressions'),
        ),
      ),
      expression: v.pipe(v.string(), v.description('The SQL expression to validate')),
      expression_type: v.pipe(
        v.optional(v.picklist(['column', 'metric', 'where', 'having']), 'where'),
        v.description('The type of SQL expression'),
      ),
    }),
    response: v.partial(
      v.object({
        result: v.pipe(
          v.array(
            v.partial(
              v.object({
                end_column: v.pipe(v.number(), v.integer()),
                line_number: v.pipe(v.number(), v.integer()),
                message: v.string(),
                start_column: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          v.description('Empty array for success, errors for failure'),
        ),
      }),
    ),
  })

export const getApiV1EmbeddedDashboardUuidHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  query: v.partial(
    v.object({
      uiConfig: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      show_filters: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      expand_filters: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      native_filters_key: v.string(),
      permalink_key: v.string(),
    }),
  ),
  response: v.partial(v.object({ result: EmbeddedDashboardResponseSchemaSchema })),
})

export const getApiV1ExploreIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      form_data_key: v.string(),
      permalink_key: v.string(),
      slice_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      datasource_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      datasource_type: v.string(),
    }),
  ),
  response: ExploreContextSchemaSchema,
})

export const postApiV1ExploreFormDataHandler = defineHandler({
  query: v.partial(
    v.object({
      tab_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: FormDataPostSchemaSchema,
  response: v.partial(
    v.object({ key: v.pipe(v.string(), v.description('The key to retrieve the form_data.')) }),
  ),
})

export const getApiV1ExploreFormDataKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: v.partial(
    v.object({ form_data: v.pipe(v.string(), v.description('The stored form_data')) }),
  ),
})

export const putApiV1ExploreFormDataKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.partial(
    v.object({
      tab_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: FormDataPutSchemaSchema,
  response: v.partial(
    v.object({ key: v.pipe(v.string(), v.description('The key to retrieve the form_data.')) }),
  ),
})

export const deleteApiV1ExploreFormDataKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.partial(
    v.object({
      tab_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.partial(
    v.object({ message: v.pipe(v.string(), v.description('The result of the operation')) }),
  ),
})

export const postApiV1ExplorePermalinkHandler = defineHandler({
  json: ExplorePermalinkStateSchemaSchema,
  response: v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('The key to retrieve the permanent link data.')),
      url: v.pipe(v.string(), v.description('permanent link.')),
    }),
  ),
})

export const getApiV1ExplorePermalinkKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: v.partial(v.object({ state: v.pipe(v.object({}), v.description('The stored state')) })),
})

export const getApiV1LogIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(LogRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1LogIndexHandler = defineHandler({
  json: LogRestApiPostSchema,
  response: v.partial(v.object({ id: v.string(), result: LogRestApiPostSchema })),
})

export const getApiV1LogRecentActivityIndexHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RecentActivityResponseSchemaSchema,
})

export const getApiV1LogPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: LogRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const getApiV1MeIndexHandler = defineHandler({
  response: v.partial(v.object({ result: UserResponseSchemaSchema })),
})

export const putApiV1MeIndexHandler = defineHandler({
  json: CurrentUserPutSchemaSchema,
  response: v.partial(v.object({ result: UserResponseSchemaSchema })),
})

export const getApiV1MeApiKeyScopesIndexHandler = defineHandler({
  response: v.partial(v.object({ result: v.array(v.string()) })),
})

export const getApiV1MeRolesIndexHandler = defineHandler({
  response: v.partial(v.object({ result: UserResponseSchemaSchema })),
})

export const getApiV1MenuIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.pipe(
        v.array(
          v.partial(
            v.object({
              childs: v.array(v.object({})),
              icon: v.pipe(v.string(), v.description('Icon name to show for this menu item')),
              label: v.pipe(v.string(), v.description('Pretty name for the menu item')),
              name: v.pipe(
                v.string(),
                v.description('The internal menu item name, maps to permission_name'),
              ),
              url: v.pipe(v.string(), v.description('The URL for the menu item')),
            }),
          ),
        ),
        v.description('Menu items in a forest like data structure'),
      ),
    }),
  ),
})

export const getApiV1QueryIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(QueryRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const getApiV1QueryDistinctColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: DistincResponseSchemaSchema,
})

export const getApiV1QueryRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const postApiV1QueryStopHandler = defineHandler({
  json: StopQuerySchemaSchema,
  response: v.partial(v.object({ result: v.string() })),
})

export const getApiV1QueryUpdatedSinceHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.pipe(
        v.array(QueryRestApiGetSchema),
        v.description('A List of queries that changed after last_updated_ms'),
      ),
    }),
  ),
})

export const getApiV1QueryPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: QueryRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const getApiV1ReportIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(ReportScheduleRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1ReportIndexHandler = defineHandler({
  json: ReportScheduleRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPostSchema })),
})

export const deleteApiV1ReportIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1ReportInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1ReportConfigurationIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      default_executor: v.pipe(
        v.nullable(v.string()),
        v.description('Fixed default execution account, visible only to admins.'),
      ),
      result: ReportConfigurationSchemaSchema,
    }),
  ),
})

export const putApiV1ReportConfigurationIndexHandler = defineHandler({
  json: ReportConfigurationSchemaSchema,
  response: v.partial(v.object({ result: ReportConfigurationSchemaSchema })),
})

export const getApiV1ReportRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1ReportSlackChannelsIndexHandler = defineHandler({
  response: v.partial(
    v.object({ result: v.array(v.partial(v.object({ id: v.string(), name: v.string() }))) }),
  ),
})

export const postApiV1ReportSubscribeHandler = defineHandler({
  json: ReportScheduleRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPostSchema })),
})

export const getApiV1ReportTeamsDestinationsIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.array(
        v.partial(v.object({ available: v.boolean(), key: v.string(), label: v.string() })),
      ),
    }),
  ),
})

export const getApiV1ReportPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: ReportScheduleRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putApiV1ReportPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ReportScheduleRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPutSchema })),
})

export const deleteApiV1ReportPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportPkExecuteHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      execution_id: v.pipe(v.string(), v.description('UUID to track the execution status')),
      message: v.pipe(v.string(), v.description('Success message')),
    }),
  ),
})

export const getApiV1ReportPkLogIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      ids: v.pipe(v.array(v.string()), v.description('A list of log ids')),
      result: v.pipe(
        v.array(ReportExecutionLogRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const getApiV1ReportPkLogLogIdHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    log_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The log id')),
      result: ReportExecutionLogRestApiGetSchema,
    }),
  ),
})

export const getApiV1RowlevelsecurityIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(RLSRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1RowlevelsecurityIndexHandler = defineHandler({
  json: RLSRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: RLSRestApiPostSchema })),
})

export const deleteApiV1RowlevelsecurityIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1RowlevelsecurityInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1RowlevelsecurityRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1RowlevelsecurityPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: RLSRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putApiV1RowlevelsecurityPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: RLSRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: RLSRestApiPutSchema })),
})

export const deleteApiV1RowlevelsecurityPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1SavedQueryIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(SavedQueryRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1SavedQueryIndexHandler = defineHandler({
  json: SavedQueryRestApiPostSchema,
  response: v.partial(v.object({ id: v.string(), result: SavedQueryRestApiPostSchema })),
})

export const deleteApiV1SavedQueryIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1SavedQueryInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1SavedQueryDistinctColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: DistincResponseSchemaSchema,
})

export const getApiV1SavedQueryExportIndexHandler = defineHandler({})

export const postApiV1SavedQueryImportIndexHandler = defineHandler({
  form: v.partial(
    v.object({
      encrypted_extra_secrets: v.pipe(
        v.string(),
        v.description(
          'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
        ),
      ),
      formData: v.pipe(v.file(), v.description('upload file (ZIP)')),
      overwrite: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('overwrite existing saved queries?'),
      ),
      passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
        ),
      ),
      ssh_tunnel_passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
        ),
      ),
      ssh_tunnel_private_key_passwords: v.pipe(
        v.string(),
        v.description(
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
        ),
      ),
      ssh_tunnel_private_keys: v.pipe(
        v.string(),
        v.description(
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1SavedQueryRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1SavedQueryPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: SavedQueryRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putApiV1SavedQueryPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: SavedQueryRestApiPutSchema,
  response: v.partial(v.object({ result: SavedQueryRestApiPutSchema })),
})

export const deleteApiV1SavedQueryPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1SecurityCsrfTokenIndexHandler = defineHandler({
  response: v.partial(v.object({ result: v.string() })),
})

export const getApiV1SecurityGroupsIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(SupersetGroupApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1SecurityGroupsIndexHandler = defineHandler({})

export const getApiV1SecurityGroupsInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1SecurityGroupsPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: SupersetGroupApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putApiV1SecurityGroupsPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const deleteApiV1SecurityGroupsPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1SecurityGuestTokenIndexHandler = defineHandler({
  json: GuestTokenCreateSchema,
  response: v.partial(v.object({ token: v.string() })),
})

export const postApiV1SecurityLoginHandler = defineHandler({
  json: v.partial(
    v.object({
      password: v.pipe(
        v.string(),
        v.description('The password for authentication'),
        v.metadata({ examples: ['complex-password'] }),
      ),
      provider: v.pipe(
        v.picklist(['db', 'ldap']),
        v.description('Choose an authentication provider'),
        v.metadata({ examples: ['db'] }),
      ),
      refresh: v.pipe(
        v.boolean(),
        v.description('If true a refresh token is provided also'),
        v.metadata({ examples: [true] }),
      ),
      username: v.pipe(
        v.string(),
        v.description('The username for authentication'),
        v.metadata({ examples: ['admin'] }),
      ),
    }),
  ),
  response: v.partial(v.object({ access_token: v.string(), refresh_token: v.string() })),
})

export const postApiV1SecurityPasswordRecoveryIndexHandler = defineHandler({
  json: PasswordRecoveryRequestSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1SecurityPasswordRecoveryResetIndexHandler = defineHandler({
  json: PasswordRecoveryResetSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1SecurityPermissionsResourcesIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(SupersetPermissionViewMenuApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1SecurityPermissionsResourcesIndexHandler = defineHandler({
  json: SupersetPermissionViewMenuApiPostSchema,
  response: v.partial(
    v.object({ id: v.string(), result: SupersetPermissionViewMenuApiPostSchema }),
  ),
})

export const getApiV1SecurityPermissionsResourcesInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1SecurityPermissionsResourcesPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: SupersetPermissionViewMenuApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putApiV1SecurityPermissionsResourcesPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: SupersetPermissionViewMenuApiPutSchema,
  response: v.partial(v.object({ result: SupersetPermissionViewMenuApiPutSchema })),
})

export const deleteApiV1SecurityPermissionsResourcesPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1SecurityPermissionsIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(PermissionApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const getApiV1SecurityPermissionsInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1SecurityPermissionsPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: PermissionApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const postApiV1SecurityRefreshHandler = defineHandler({
  response: v.partial(
    v.object({ access_token: v.pipe(v.string(), v.description('A new refreshed access token')) }),
  ),
})

export const getApiV1SecurityResourcesIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(ViewMenuApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1SecurityResourcesIndexHandler = defineHandler({
  json: ViewMenuApiPostSchema,
  response: v.partial(v.object({ id: v.string(), result: ViewMenuApiPostSchema })),
})

export const getApiV1SecurityResourcesInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1SecurityResourcesPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: ViewMenuApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putApiV1SecurityResourcesPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ViewMenuApiPutSchema,
  response: v.partial(v.object({ result: ViewMenuApiPutSchema })),
})

export const deleteApiV1SecurityResourcesPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1SecurityRolesIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(SupersetRoleApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1SecurityRolesIndexHandler = defineHandler({
  json: SupersetRoleApiPostSchema,
  response: v.partial(v.object({ id: v.string(), result: SupersetRoleApiPostSchema })),
})

export const getApiV1SecurityRolesInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1SecurityRolesSearchIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      q: v.object({
        filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  col: v.picklist(['user_ids', 'permission_ids', 'name']),
                  value: v.string(),
                }),
              ),
            ),
          ),
        ),
        order_column: v.optional(v.picklist(['id', 'name']), 'id'),
        order_direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    }),
  ),
  response: RolesResponseSchemaSchema,
})

export const getApiV1SecurityRolesPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: SupersetRoleApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putApiV1SecurityRolesPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: SupersetRoleApiPutSchema,
  response: v.partial(v.object({ result: SupersetRoleApiPutSchema })),
})

export const deleteApiV1SecurityRolesPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const putApiV1SecurityRolesRoleIdGroupsHandler = defineHandler({
  param: v.object({
    role_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: RoleGroupPutSchemaSchema,
  response: v.partial(v.object({ result: RoleGroupPutSchemaSchema })),
})

export const postApiV1SecurityRolesRoleIdPermissionsHandler = defineHandler({
  param: v.object({
    role_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: RolePermissionPostSchemaSchema,
  response: v.partial(v.object({ result: RolePermissionPostSchemaSchema })),
})

export const getApiV1SecurityRolesRoleIdPermissionsIndexHandler = defineHandler({
  param: v.object({
    role_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ result: v.array(RolePermissionListSchemaSchema) })),
})

export const putApiV1SecurityRolesRoleIdUsersHandler = defineHandler({
  param: v.object({
    role_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: RoleUserPutSchemaSchema,
  response: v.partial(v.object({ result: RoleUserPutSchemaSchema })),
})

export const getApiV1SecuritySubjectIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(SubjectRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const getApiV1SecuritySubjectInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1SecuritySubjectPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: SubjectRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const getApiV1SecurityUserRegistrationsIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(UserRegistrationsRestAPIGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const getApiV1SecurityUserRegistrationsInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1SecurityUserRegistrationsPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: UserRegistrationsRestAPIGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const deleteApiV1SecurityUserRegistrationsPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1SecurityUsersIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(SupersetUserApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1SecurityUsersIndexHandler = defineHandler({})

export const getApiV1SecurityUsersInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1SecurityUsersPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: SupersetUserApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putApiV1SecurityUsersPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const deleteApiV1SecurityUsersPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const deleteApiV1SecurityUsersPkSessionsHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getApiV1SemanticLayerIndexHandler = defineHandler({})

export const postApiV1SemanticLayerIndexHandler = defineHandler({
  json: v.partial(
    v.object({
      cache_timeout: v.pipe(v.number(), v.integer()),
      configuration: v.object({}),
      description: v.string(),
      name: v.string(),
      type: v.string(),
    }),
  ),
})

export const getApiV1SemanticLayerConnectionsIndexHandler = defineHandler({})

export const postApiV1SemanticLayerSchemaConfigurationHandler = defineHandler({
  json: v.partial(v.object({ configuration: v.object({}), type: v.string() })),
})

export const getApiV1SemanticLayerTypesHandler = defineHandler({})

export const getApiV1SemanticLayerUuidHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
})

export const putApiV1SemanticLayerUuidHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  json: v.partial(
    v.object({
      cache_timeout: v.pipe(v.number(), v.integer()),
      configuration: v.object({}),
      description: v.string(),
      name: v.string(),
    }),
  ),
})

export const deleteApiV1SemanticLayerUuidHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
})

export const postApiV1SemanticLayerUuidClearCacheHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  json: v.partial(v.strictObject({})),
})

export const postApiV1SemanticLayerUuidSchemaRuntimeHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  json: v.partial(v.object({ runtime_data: v.object({}) })),
})

export const postApiV1SemanticLayerUuidViewsHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  json: v.partial(v.object({ runtime_data: v.object({}) })),
})

export const postApiV1SemanticViewIndexHandler = defineHandler({
  json: v.partial(
    v.object({
      views: v.pipe(
        v.array(
          v.partial(
            v.object({
              cache_timeout: v.pipe(v.number(), v.integer()),
              configuration: v.object({}),
              description: v.string(),
              name: v.string(),
              semantic_layer_uuid: v.string(),
            }),
          ),
        ),
        v.description(
          'At most SEMANTIC_VIEW_BULK_CREATE_MAX_VIEWS views. Views not validated within SEMANTIC_VIEW_BULK_CREATE_TIMEOUT seconds are reported with error_type TIMEOUT.',
        ),
      ),
    }),
  ),
})

export const deleteApiV1SemanticViewIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const putApiV1SemanticViewPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: SemanticViewRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: SemanticViewRestApiPutSchema })),
})

export const deleteApiV1SemanticViewPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getApiV1SemanticViewPkStructureHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getApiV1SqllabIndexHandler = defineHandler({ response: SQLLabBootstrapSchemaSchema })

export const postApiV1SqllabEstimateIndexHandler = defineHandler({
  json: EstimateQueryCostSchemaSchema,
  response: v.partial(v.object({ result: v.object({}) })),
})

export const postApiV1SqllabExecuteIndexHandler = defineHandler({
  json: ExecutePayloadSchemaSchema,
  response: QueryExecutionResponseSchemaSchema,
})

export const getApiV1SqllabExportClientIdIndexHandler = defineHandler({
  param: v.object({
    client_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postApiV1SqllabExportStreamingIndexHandler = defineHandler({
  form: v.partial(
    v.object({
      client_id: v.pipe(v.string(), v.description('The SQL query result identifier')),
      expected_rows: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Optional expected row count for progress tracking'),
      ),
      filename: v.pipe(v.string(), v.description('Optional filename for the export')),
    }),
  ),
})

export const postApiV1SqllabFormatSqlIndexHandler = defineHandler({
  json: FormatQueryPayloadSchemaSchema,
  response: v.partial(v.object({ result: v.string() })),
})

export const postApiV1SqllabPermalinkHandler = defineHandler({
  json: ExplorePermalinkStateSchemaSchema,
  response: v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('The key to retrieve the permanent link data.')),
      url: v.pipe(v.string(), v.description('permanent link.')),
    }),
  ),
})

export const getApiV1SqllabPermalinkKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: v.partial(v.object({ state: v.pipe(v.object({}), v.description('The stored state')) })),
})

export const getApiV1SqllabResultsIndexHandler = defineHandler({
  response: QueryExecutionResponseSchemaSchema,
})

export const getApiV1TagIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(TagRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1TagIndexHandler = defineHandler({
  json: TagRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: TagRestApiPostSchema })),
})

export const deleteApiV1TagIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1TagInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const postApiV1TagBulkCreateHandler = defineHandler({
  json: TagPostBulkSchemaSchema,
  response: TagPostBulkResponseSchemaSchema,
})

export const getApiV1TagFavoriteStatusIndexHandler = defineHandler({
  response: GetFavStarIdsSchemaSchema,
})

export const getApiV1TagGetObjectsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      tagIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      types: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ result: v.array(TaggedObjectEntityResponseSchemaSchema) })),
})

export const getApiV1TagRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const postApiV1TagObjectTypeObjectIdIndexHandler = defineHandler({
  param: v.object({
    object_type: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    object_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      tags: v.pipe(v.array(v.string()), v.description('list of tag names to add to object')),
    }),
  ),
})

export const deleteApiV1TagObjectTypeObjectIdTagIndexHandler = defineHandler({
  param: v.object({
    tag: v.string(),
    object_type: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    object_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1TagPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: TagRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putApiV1TagPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: TagRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: TagRestApiPutSchema })),
})

export const deleteApiV1TagPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1TagPkFavoritesIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ result: v.object({}) })),
})

export const deleteApiV1TagPkFavoritesIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ result: v.object({}) })),
})

export const getApiV1ThemeIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(ThemeRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1ThemeIndexHandler = defineHandler({
  json: ThemeRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: ThemeRestApiPostSchema })),
})

export const deleteApiV1ThemeIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1ThemeInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1ThemeExportIndexHandler = defineHandler({})

export const postApiV1ThemeImportIndexHandler = defineHandler({
  form: v.partial(v.object({ formData: v.file(), overwrite: v.string() })),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1ThemeRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1ThemeSystemHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          dark: v.object({}),
          default: v.object({}),
          defaultMode: v.string(),
          enableUiThemeAdministration: v.boolean(),
        }),
      ),
    }),
  ),
})

export const deleteApiV1ThemeUnsetSystemDarkHandler = defineHandler({
  response: v.partial(v.object({ result: v.string() })),
})

export const deleteApiV1ThemeUnsetSystemDefaultHandler = defineHandler({
  response: v.partial(v.object({ result: v.string() })),
})

export const getApiV1ThemePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: ThemeRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putApiV1ThemePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ThemeRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: ThemeRestApiPutSchema })),
})

export const deleteApiV1ThemePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const putApiV1ThemePkSetSystemDarkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ id: v.pipe(v.number(), v.integer()), result: v.string() })),
})

export const putApiV1ThemePkSetSystemDefaultHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ id: v.pipe(v.number(), v.integer()), result: v.string() })),
})

export const getApiV1UserUserIdAvatarPngHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
})

export const getApiV1WidgetIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(WidgetRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postApiV1WidgetIndexHandler = defineHandler({
  json: WidgetRestApiPostSchema,
  response: v.partial(v.object({ result: WidgetRestApiGetSchema })),
})

export const getApiV1WidgetInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getApiV1WidgetRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getApiV1WidgetWidgetUuidHandler = defineHandler({
  param: v.object({
    widget_uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ result: WidgetRestApiGetSchema })),
})

export const putApiV1WidgetWidgetUuidHandler = defineHandler({
  param: v.object({
    widget_uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'if-match': v.string() })),
  json: WidgetRestApiPutSchema,
  response: v.partial(v.object({ result: WidgetRestApiGetSchema })),
})

export const deleteApiV1WidgetWidgetUuidHandler = defineHandler({
  param: v.object({
    widget_uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiV1WidgetsTypeWidgetTypeControlSchemaHandler = defineHandler({
  param: v.object({ widget_type: v.string() }),
  response: v.partial(v.object({ result: v.object({}) })),
})

export const postApiV1WidgetsTypeWidgetTypeControlSchemaHandler = defineHandler({
  param: v.object({ widget_type: v.string() }),
  json: v.partial(
    v.object({
      control_values: v.object({}),
      paths: v.pipe(
        v.array(v.string()),
        v.description(
          'When given, return a `{path: schema}` map of just these drill-in subtrees instead of the whole schema.',
        ),
      ),
      series: v.array(v.string()),
    }),
  ),
  response: v.partial(v.object({ result: v.object({}), warning: v.string() })),
})

export const postApiV1WidgetsTypeWidgetTypeValidateHandler = defineHandler({
  param: v.object({ widget_type: v.string() }),
  json: v.partial(v.object({ control_values: v.object({}) })),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({ errors: v.array(v.object({})), values: v.nullable(v.object({})) }),
      ),
    }),
  ),
})

export const getApiV1WidgetsTypesHandler = defineHandler({
  response: v.partial(v.object({ result: v.array(v.object({})) })),
})
