import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActivityChangedBySchema = type({
  'first_name?': 'string',
  'id?': 'number.integer',
  'last_name?': 'string',
}).configure({ ref: 'ActivityChangedBy' })

export type ActivityChangedBy = typeof ActivityChangedBySchema.infer

export const ActivityImpactChartSchema = type({
  'id?': type('number.integer').describe('Chart id.'),
  'name?': type('string').describe(
    "Chart name at the change's transaction — it may differ from the live name if the chart was renamed since.",
  ),
}).configure({ ref: 'ActivityImpactChart' })

export type ActivityImpactChart = typeof ActivityImpactChartSchema.infer

export const ActivityImpactSchema = type({
  'affected_charts?': type(ActivityImpactChartSchema)
    .array()
    .describe(
      "The affected sibling charts (id + name), sorted by name — the detail behind the ``charts`` count, rendered as the rollup entry's hover tooltip. Capped at 50 entries per record; ``charts`` always carries the full count.",
    ),
  'charts?': type('number.integer').describe(
    'Number of sibling charts on the path entity affected by the same related-record change at this transaction.',
  ),
}).configure({ ref: 'ActivityImpact' })

export type ActivityImpact = typeof ActivityImpactSchema.infer

export const ActivityRecordSchema = type({
  'action_kind?': type("'clone' | 'import' | 'restore' | null").describe(
    "Transaction-level avenue that produced this record's batch: ``restore`` / ``import`` / ``clone``. ``null`` for ordinary saves. All records sharing a ``transaction_id`` share the same action_kind. The schema's third ``*_kind`` column (entity_kind / kind / action_kind), at transaction scope.",
  ),
  'changed_by?': type(ActivityChangedBySchema)
    .or('null')
    .describe(
      'User who produced the change, or ``null`` when the saving user no longer exists in ``ab_user``.',
    ),
  'creation_kind?': type("'pre_tracking' | 'created' | 'imported' | 'unknown' | null").describe(
    'Set only on the synthetic starting-version record (``kind == "__creation__"``): how the entity came to exist. ``"pre_tracking"`` — a retroactive baseline for an entity that predates versioning; ``"created"`` — a creation with tracking on; ``"imported"`` — an import, attributed to the importing user; ``"unknown"`` — an unstamped starting version whose creation provenance cannot be established. Machine values: display copy is owned by the client.',
  ),
  'entity_deleted?': type('boolean').describe(
    'True iff the source entity is hard-deleted (no live row by ``entity_id``). False for live and soft-deleted entities.',
  ),
  'entity_deletion_state?': type("'soft_deleted' | null").describe(
    'Present when the source entity has non-null ``deleted_at`` Absent or ``null`` otherwise.',
  ),
  'entity_kind?': type("'dashboard' | 'chart' | 'dataset'").describe(
    'User-facing kind of the source entity: one of ``"dashboard"`` / ``"chart"`` / ``"dataset"``.',
  ),
  'entity_name?': type('string').describe(
    'Name of the source entity *at the time of the change* — denormalized from the validity-strategy shadow row, or from the capture-time payload for ``__archive__`` records. Preserved across renames; redacted for deleted related entities.',
  ),
  'entity_uuid?': type('string | null').describe(
    'UUID of the source entity; ``null`` only when ``entity_deleted: true`` (the entity has been hard-deleted since the change was recorded).',
  ),
  'first_tracked_save?': type('boolean').describe(
    "True when this record's transaction is the entity's FIRST tracked save (first UPDATE after the retroactive baseline). Such transactions can carry dozens of params-normalization records for entities that predate versioning; clients use the marker to collapse them rather than render each delta as a user edit. Matched against the LIVE row's (id, uuid), so it is always false for hard-deleted entities (no live row) and for shadow rows predating the entity's current uuid.",
  ),
  'from_value?': type('unknown | null').describe("Prior value; ``null`` = didn't exist."),
  'impact?': type(ActivityImpactSchema)
    .or('null')
    .describe(
      'Optional dependent-count for ``source: "related"`` records — e.g., ``{"charts": 4}`` for a dataset edit that affected 4 charts on the path dashboard at the change\'s transaction. Absent for ``source: "self"`` records and for related records without dependents.',
    ),
  'issued_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC timestamp; primary ordering key (DESC).'),
  'kind?': type
    .enumerated(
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
    )
    .describe(
      'Content category — what kind of thing changed. ``field`` is the fallback for scalar changes without a more specific category. Per-record. ``__archive__`` announces a chart archive in related dashboard activity only.',
    ),
  'operation?': type("'add' | 'remove' | 'move' | 'edit' | 'update' | 'announce'").describe(
    'Per-record verb: ``add`` / ``remove`` / ``move`` / ``edit``. Explicit instead of inferred from ``from_value`` / ``to_value`` null-tests. ``move`` only fires for layout records.',
  ),
  'path?': type('string[] | null').describe(
    "Pure navigation address — no verb or kind embedded. Examples: ``['slice_name']``, ``['params', 'adhoc_filters', 'country']``, ``['CHART-x']`` for a layout add/remove/move, ``['HEADER-y', 'text']`` for a layout edit leaf. The verb lives in ``operation``, the element type in ``kind``.",
  ),
  'source?': type("'self' | 'related'").describe(
    '``"self"`` if ``(entity_kind, entity_id)`` matches the path entity; else ``"related"``. Drives the frontend\'s no-group-under-save rendering rule.',
  ),
  'summary?': type('string').describe(
    'Synthesized headline for ``source: "related"`` records — e.g., ``"Dataset updated: Sales Transactions"`` or ``"Chart archived: Sales"``. Empty string for ``source: "self"`` records, except ``__meta__`` self records (e.g. restore announcements), which carry their own headline.',
  ),
  'to_value?': type('unknown | null').describe(
    "New value; ``null`` = removed. For ``__archive__``, an object with the archived chart's ``entity_uuid`` and capture-time ``entity_name``; null when related detail is redacted.",
  ),
  'transaction_id?': type('number.integer').describe(
    'Stable secondary ordering key; never reused.',
  ),
  'version_uuid?': type('string').describe(
    'Stable UUIDv5 identifier for the source version (``derive_version_uuid(entity_uuid, transaction_id)``). Identical to what ``/versions/<version_uuid>/`` would return for the same change.',
  ),
}).configure({ ref: 'ActivityRecord' })

export type ActivityRecord = typeof ActivityRecordSchema.infer

export const ActivityResponseSchema = type({
  'count?': type('number.integer').describe(
    'Total record count across all pages (the filtered + denormalized stream), not just the current page. When ``truncated`` is true this is a floor (the count within the fetched window), not the absolute total.',
  ),
  'result?': type(ActivityRecordSchema).array(),
  'truncated?': type('boolean').describe(
    'True when the request hit the per-request fetch ceiling and older records exist beyond the returned window. Narrow the time range (``since``/``until``) to see them.',
  ),
}).configure({ ref: 'ActivityResponse' })

export type ActivityResponse = typeof ActivityResponseSchema.infer

export const AdvancedDataTypeSchemaSchema = type({
  'display_value?': type('string').describe('The string representation of the parsed values'),
  'error_message?': 'string',
  'valid_filter_operators?': 'string[]',
  'values?': type(type('string').describe('parsed value (can be any value)')).array(),
}).configure({ ref: 'AdvancedDataTypeSchema' })

export type AdvancedDataTypeSchema = typeof AdvancedDataTypeSchemaSchema.infer

export const AnnotationLayerSchema = type({
  'annotationType?': type("'FORMULA' | 'INTERVAL' | 'EVENT' | 'TIME_SERIES'").describe(
    'Type of annotation layer',
  ),
  'color?': type('string | null').describe('Layer color'),
  'descriptionColumns?': type('string[]').describe(
    'Columns to use as the description. If none are provided, all will be shown.',
  ),
  'hideLine?': type('boolean | null').describe(
    'Should line be hidden. Only applies to line annotations',
  ),
  'intervalEndColumn?': type('string | null').describe(
    'Column containing end of interval. Only applies to interval layers',
  ),
  name: type('string').describe('Name of layer'),
  'opacity?': type("'' | 'opacityLow' | 'opacityMedium' | 'opacityHigh' | null").describe(
    'Opacity of layer',
  ),
  'overrides?': type(type({ '[string]': 'unknown | null' }))
    .or('null')
    .describe('which properties should be overridable'),
  show: type('boolean').describe('Should the layer be shown'),
  'showLabel?': type('boolean | null').describe('Should the label always be shown'),
  showMarkers: type('boolean').describe(
    'Should markers be shown. Only applies to line annotations.',
  ),
  'sourceType?': type("'' | 'line' | 'NATIVE' | 'table'").describe(
    'Type of source for annotation data',
  ),
  'style?': type("'dashed' | 'dotted' | 'solid' | 'longDashed'").describe(
    'Line style. Only applies to time-series annotations',
  ),
  'timeColumn?': type('string | null').describe('Column with event date or interval start date'),
  'titleColumn?': type('string | null').describe('Column with title'),
  value: type('unknown').describe(
    'For formula annotations, this contains the formula. For other types, this is the primary key of the source object.',
  ),
  'width?': type('number >= 0').describe('Width of annotation line'),
}).configure({ ref: 'AnnotationLayer' })

export type AnnotationLayer = typeof AnnotationLayerSchema.infer

export const AnnotationLayerRestApiGetSchema = type({
  'descr?': 'string | null',
  'id?': 'number.integer',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
}).configure({ ref: 'AnnotationLayerRestApi.get' })

export type AnnotationLayerRestApiGet = typeof AnnotationLayerRestApiGetSchema.infer

export const AnnotationLayerRestApiGetListUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'AnnotationLayerRestApi.get_list.User1' })

export type AnnotationLayerRestApiGetListUser1 =
  typeof AnnotationLayerRestApiGetListUser1Schema.infer

export const AnnotationLayerRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'AnnotationLayerRestApi.get_list.User' })

export type AnnotationLayerRestApiGetListUser = typeof AnnotationLayerRestApiGetListUserSchema.infer

export const AnnotationLayerRestApiGetListSchema = type({
  'changed_by?': AnnotationLayerRestApiGetListUser1Schema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': AnnotationLayerRestApiGetListUserSchema,
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'descr?': 'string | null',
  'id?': 'number.integer',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
}).configure({ ref: 'AnnotationLayerRestApi.get_list' })

export type AnnotationLayerRestApiGetList = typeof AnnotationLayerRestApiGetListSchema.infer

export const AnnotationLayerRestApiPostSchema = type({
  'descr?': type('string | null').describe('Give a description for this annotation layer'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('The annotation layer name'),
}).configure({ ref: 'AnnotationLayerRestApi.post' })

export type AnnotationLayerRestApiPost = typeof AnnotationLayerRestApiPostSchema.infer

export const AnnotationLayerRestApiPutSchema = type({
  'descr?': type('string').describe('Give a description for this annotation layer'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('The annotation layer name'),
}).configure({ ref: 'AnnotationLayerRestApi.put' })

export type AnnotationLayerRestApiPut = typeof AnnotationLayerRestApiPutSchema.infer

export const AnnotationRestApiGetAnnotationLayerSchema = type({
  'id?': 'number.integer',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
}).configure({ ref: 'AnnotationRestApi.get.AnnotationLayer' })

export type AnnotationRestApiGetAnnotationLayer =
  typeof AnnotationRestApiGetAnnotationLayerSchema.infer

export const AnnotationRestApiGetSchema = type({
  'end_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer',
  'json_metadata?': 'string | null',
  layer: AnnotationRestApiGetAnnotationLayerSchema,
  'long_descr?': 'string | null',
  'short_descr?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  'start_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).configure({ ref: 'AnnotationRestApi.get' })

export type AnnotationRestApiGet = typeof AnnotationRestApiGetSchema.infer

export const AnnotationRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
}).configure({ ref: 'AnnotationRestApi.get_list.User' })

export type AnnotationRestApiGetListUser = typeof AnnotationRestApiGetListUserSchema.infer

export const AnnotationRestApiGetListUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
}).configure({ ref: 'AnnotationRestApi.get_list.User1' })

export type AnnotationRestApiGetListUser1 = typeof AnnotationRestApiGetListUser1Schema.infer

export const AnnotationRestApiGetListSchema = type({
  'changed_by?': AnnotationRestApiGetListUserSchema,
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': AnnotationRestApiGetListUser1Schema,
  'end_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer',
  'long_descr?': 'string | null',
  'short_descr?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  'start_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).configure({ ref: 'AnnotationRestApi.get_list' })

export type AnnotationRestApiGetList = typeof AnnotationRestApiGetListSchema.infer

export const AnnotationRestApiPostSchema = type({
  end_dttm: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The annotation end date time'),
  'json_metadata?': type('string | null').describe('JSON metadata'),
  'long_descr?': type('string | null').describe('A long description'),
  short_descr: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('A short description'),
  start_dttm: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The annotation start date time'),
}).configure({ ref: 'AnnotationRestApi.post' })

export type AnnotationRestApiPost = typeof AnnotationRestApiPostSchema.infer

export const AnnotationRestApiPutSchema = type({
  'end_dttm?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The annotation end date time'),
  'json_metadata?': type('string | null').describe('JSON metadata'),
  'long_descr?': type('string | null').describe('A long description'),
  'short_descr?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('A short description'),
  'start_dttm?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The annotation start date time'),
}).configure({ ref: 'AnnotationRestApi.put' })

export type AnnotationRestApiPut = typeof AnnotationRestApiPutSchema.infer

export const AvailableDomainsSchemaSchema = type({ 'domains?': 'string[]' }).configure({
  ref: 'AvailableDomainsSchema',
})

export type AvailableDomainsSchema = typeof AvailableDomainsSchemaSchema.infer

export const DatasourceSchema = type({
  'catalog?': type('string | null').describe('Datasource catalog'),
  'database_name?': type('string').describe('Datasource name'),
  'datasource_name?': type('string').describe('The datasource name.'),
  datasource_type: type(
    "'table' | 'dataset' | 'query' | 'saved_query' | 'view' | 'semantic_view'",
  ).describe('The type of dataset/datasource identified on `datasource_id`.'),
  'schema?': type('string').describe('Datasource schema'),
}).configure({ ref: 'Datasource' })

export type Datasource = typeof DatasourceSchema.infer

export const CacheInvalidationRequestSchemaSchema = type({
  'datasource_uids?': type('string[]').describe(
    'The uid of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_uid` ',
  ),
  'datasources?': type(DatasourceSchema)
    .array()
    .describe('A list of the data source and database names'),
}).configure({ ref: 'CacheInvalidationRequestSchema' })

export type CacheInvalidationRequestSchema = typeof CacheInvalidationRequestSchemaSchema.infer

export const CacheRestApiGetSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'CacheRestApi.get',
})

export type CacheRestApiGet = typeof CacheRestApiGetSchema.infer

export const CacheRestApiGetListSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'CacheRestApi.get_list',
})

export type CacheRestApiGetList = typeof CacheRestApiGetListSchema.infer

export const CacheRestApiPostSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'CacheRestApi.post',
})

export type CacheRestApiPost = typeof CacheRestApiPostSchema.infer

export const CacheRestApiPutSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'CacheRestApi.put',
})

export type CacheRestApiPut = typeof CacheRestApiPutSchema.infer

export const CanvasRestApiGetUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'CanvasRestApi.get.User' })

export type CanvasRestApiGetUser = typeof CanvasRestApiGetUserSchema.infer

export const CanvasRestApiGetUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'CanvasRestApi.get.User1' })

export type CanvasRestApiGetUser1 = typeof CanvasRestApiGetUser1Schema.infer

export const CanvasRestApiGetSubjectSchema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'CanvasRestApi.get.Subject' })

export type CanvasRestApiGetSubject = typeof CanvasRestApiGetSubjectSchema.infer

export const CanvasRestApiGetThemeSchema = type({
  'id?': 'number.integer',
  'json_data?': 'string | null',
  'theme_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
}).configure({ ref: 'CanvasRestApi.get.Theme' })

export type CanvasRestApiGetTheme = typeof CanvasRestApiGetThemeSchema.infer

export const CanvasRestApiGetSubject1Schema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'CanvasRestApi.get.Subject1' })

export type CanvasRestApiGetSubject1 = typeof CanvasRestApiGetSubject1Schema.infer

export const CanvasRestApiGetSchema = type({
  'certification_details?': 'string | null',
  'certified_by?': 'string | null',
  'changed_by?': CanvasRestApiGetUserSchema,
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': CanvasRestApiGetUser1Schema,
  'css?': 'string | null',
  'description?': 'string | null',
  'editors?': type(CanvasRestApiGetSubjectSchema).array(),
  'external_url?': 'string | null',
  'id?': 'number.integer',
  'is_managed_externally?': 'boolean',
  'revision?': 'number.integer',
  'slug?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'theme?': CanvasRestApiGetThemeSchema,
  'theme_id?': 'unknown | null',
  title: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  'url?': 'unknown',
  'uuid?': 'string.uuid | null',
  'viewers?': type(CanvasRestApiGetSubject1Schema).array(),
}).configure({ ref: 'CanvasRestApi.get' })

export type CanvasRestApiGet = typeof CanvasRestApiGetSchema.infer

export const CanvasRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'CanvasRestApi.get_list.User' })

export type CanvasRestApiGetListUser = typeof CanvasRestApiGetListUserSchema.infer

export const CanvasRestApiGetListUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'CanvasRestApi.get_list.User1' })

export type CanvasRestApiGetListUser1 = typeof CanvasRestApiGetListUser1Schema.infer

export const CanvasRestApiGetListSubjectSchema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'CanvasRestApi.get_list.Subject' })

export type CanvasRestApiGetListSubject = typeof CanvasRestApiGetListSubjectSchema.infer

export const CanvasRestApiGetListSchema = type({
  'certification_details?': 'string | null',
  'certified_by?': 'string | null',
  'changed_by?': CanvasRestApiGetListUserSchema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': CanvasRestApiGetListUser1Schema,
  'description?': 'string | null',
  'editors?': type(CanvasRestApiGetListSubjectSchema).array(),
  'id?': 'number.integer',
  'slug?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  title: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  'url?': 'unknown',
  'uuid?': 'string.uuid | null',
}).configure({ ref: 'CanvasRestApi.get_list' })

export type CanvasRestApiGetList = typeof CanvasRestApiGetListSchema.infer

export const CanvasRestApiPostSchema = type({
  'certification_details?': type('string | null').describe('Details of the certification.'),
  'certified_by?': type('string | null').describe(
    'Person or group that has certified this canvas.',
  ),
  'css?': type('string | null').describe('Custom CSS applied to the canvas page.'),
  'definition?': type(type({}))
    .or('null')
    .describe(
      'Initial canvas definition. Changed afterwards only through the definition operations endpoint.',
    ),
  'description?': type('string | null').describe('What the canvas shows, for readers and agents.'),
  'editors?': type(
    type('number.integer').describe(
      'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
    ),
  ).array(),
  'external_url?': type('string | null').describe(
    'Where the canvas is managed when managed externally.',
  ),
  'is_managed_externally?': type('boolean | null').describe(
    'Whether the canvas is managed by an external system, e.g. as code.',
  ),
  'slug?': type(
    type('string')
      .and(/^(?!\d+$)(?!list$)[\w-]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe(
      "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
    ),
  'theme_id?': type('number.integer | null').describe(
    'Theme applied to the canvas; the default theme when unset.',
  ),
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe("The canvas' title."),
  'viewers?': type(
    type('number.integer').describe(
      'Subject ids (users, roles or groups) that can view the canvas.',
    ),
  ).array(),
}).configure({ ref: 'CanvasRestApi.post' })

export type CanvasRestApiPost = typeof CanvasRestApiPostSchema.infer

export const CanvasRestApiPutSchema = type({
  'certification_details?': type('string | null').describe('Details of the certification.'),
  'certified_by?': type('string | null').describe(
    'Person or group that has certified this canvas.',
  ),
  'css?': type('string | null').describe('Custom CSS applied to the canvas page.'),
  'description?': type('string | null').describe('What the canvas shows, for readers and agents.'),
  'editors?': type(
    type('number.integer').describe(
      'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
    ),
  ).array(),
  'external_url?': type('string | null').describe(
    'Where the canvas is managed when managed externally.',
  ),
  'is_managed_externally?': 'boolean | null',
  'slug?': type(
    type('string')
      .and(/^(?!\d+$)(?!list$)[\w-]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe(
      "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
    ),
  'theme_id?': type('number.integer | null').describe(
    'Theme applied to the canvas; the default theme when unset.',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe("The canvas' title."),
  'viewers?': type(
    type('number.integer').describe(
      'Subject ids (users, roles or groups) that can view the canvas.',
    ),
  ).array(),
}).configure({ ref: 'CanvasRestApi.put' })

export type CanvasRestApiPut = typeof CanvasRestApiPutSchema.infer

export const CatalogsResponseSchemaSchema = type({
  'result?': type(type('string').describe('A database catalog name')).array(),
}).configure({ ref: 'CatalogsResponseSchema' })

export type CatalogsResponseSchema = typeof CatalogsResponseSchemaSchema.infer

export const ChartCacheScreenshotResponseSchemaSchema = type({
  'cache_key?': type('string').describe('The cache key'),
  'chart_url?': type('string').describe('The url to render the chart'),
  'image_url?': type('string').describe('The url to fetch the screenshot'),
  'task_status?': type('string').describe('The status of the async screenshot'),
  'task_updated_at?': type('string').describe('The timestamp of the last change in status'),
}).configure({ ref: 'ChartCacheScreenshotResponseSchema' })

export type ChartCacheScreenshotResponseSchema =
  typeof ChartCacheScreenshotResponseSchemaSchema.infer

export const ChartCacheWarmUpRequestSchemaSchema = type({
  chart_id: type('number.integer').describe('The ID of the chart to warm up cache for'),
  'dashboard_id?': type('number.integer').describe(
    'The ID of the dashboard to get filters for when warming cache',
  ),
  'extra_filters?': type('string').describe('Extra filters to apply when warming up cache'),
}).configure({ ref: 'ChartCacheWarmUpRequestSchema' })

export type ChartCacheWarmUpRequestSchema = typeof ChartCacheWarmUpRequestSchemaSchema.infer

export const ChartCacheWarmUpResponseSingleSchema = type({
  'chart_id?': type('number.integer').describe('The ID of the chart the status belongs to'),
  'viz_error?': type('string').describe('Error that occurred when warming cache for chart'),
  'viz_status?': type('string').describe('Status of the underlying query for the viz'),
}).configure({ ref: 'ChartCacheWarmUpResponseSingle' })

export type ChartCacheWarmUpResponseSingle = typeof ChartCacheWarmUpResponseSingleSchema.infer

export const ChartCacheWarmUpResponseSchemaSchema = type({
  'result?': type(ChartCacheWarmUpResponseSingleSchema)
    .array()
    .describe("A list of each chart's warmup status and errors if any"),
}).configure({ ref: 'ChartCacheWarmUpResponseSchema' })

export type ChartCacheWarmUpResponseSchema = typeof ChartCacheWarmUpResponseSchemaSchema.infer

export const ChartDataColumnSchema = type({
  'column_name?': type('string').describe('The name of the target column'),
  'type?': type('string').describe('Type of target column'),
}).configure({ ref: 'ChartDataColumn' })

export type ChartDataColumn = typeof ChartDataColumnSchema.infer

export const ChartDataAdhocMetricSchemaSchema = type({
  'aggregate?': type(
    "'AVG' | 'COUNT' | 'COUNT_DISTINCT' | 'MAX' | 'MIN' | 'SUM' | 'MEDIAN' | 'STDDEV_SAMP' | 'VAR_SAMP'",
  ).describe('Aggregation operator.Only required for simple expression types.'),
  'column?': ChartDataColumnSchema,
  expressionType: type("'SIMPLE' | 'SQL'").describe('Simple or SQL metric'),
  'hasCustomLabel?': type('boolean').describe(
    'When false, the label will be automatically generated based on the aggregate expression. When true, a custom label has to be specified.',
  ),
  'isExtra?': type('boolean').describe(
    'Indicates if the filter has been added by a filter component as opposed to being a part of the original query.',
  ),
  'label?': type('string').describe(
    'Label for the metric. Is automatically generated unlesshasCustomLabel is true, in which case label must be defined.',
  ),
  'optionName?': type('string').describe(
    'Unique identifier. Can be any string value, as long as all metrics have a unique identifier. If undefined, a random namewill be generated.',
  ),
  'sqlExpression?': type('string').describe(
    'The metric as defined by a SQL aggregate expression. Only required for SQL expression type.',
  ),
  'timeGrain?': type('string').describe('Optional time grain for temporal filters'),
}).configure({ ref: 'ChartDataAdhocMetricSchema' })

export type ChartDataAdhocMetricSchema = typeof ChartDataAdhocMetricSchemaSchema.infer

export const ChartDataAggregateOptionsSchemaSchema = type({
  'aggregates?': type({}).describe(
    'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
  ),
  groupby: type(type('string').describe('Columns by which to group by')).array(),
}).configure({ ref: 'ChartDataAggregateOptionsSchema' })

export type ChartDataAggregateOptionsSchema = typeof ChartDataAggregateOptionsSchemaSchema.infer

export const ChartDataAsyncResponseSchemaSchema = type({
  'cursor?': type('string').describe(
    "Status-changes recovery cursor captured before any task was created. The client polls `/api/v1/task/status_changes` from it and is guaranteed to observe each task's completion.",
  ),
  'tab_id?': type('string | null').describe(
    'The per-client (e.g. browser-tab) id echoed back when the caller advertised one, so a later cancel detaches exactly that client. Absent when the caller supplied none.',
  ),
  'task_ids?': type('string[]').describe(
    "UUIDs of the scheduled GTF tasks (one per QueryObject that missed the cache), in query order. The client polls `/api/v1/task/status_changes`, aggregates these tasks' statuses, and re-issues this request once they all succeed.",
  ),
}).configure({ ref: 'ChartDataAsyncResponseSchema' })

export type ChartDataAsyncResponseSchema = typeof ChartDataAsyncResponseSchemaSchema.infer

export const ChartDataBoxplotOptionsSchemaSchema = type({
  'groupby?': type(
    type(type('string').describe('Columns by which to group the query.')).array(),
  ).or('null'),
  'metrics?': type('unknown[] | null').describe(
    'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics. When metrics is undefined or null, the query is executed without a groupby. However, when metrics is an array (length >= 0), a groupby clause is added to the query.',
  ),
  'percentiles?': type('unknown').describe(
    'Upper and lower percentiles for percentile whisker type.',
  ),
  whisker_type: type("'tukey' | 'min/max' | 'percentile'").describe(
    'Whisker type. Any numpy function will work.',
  ),
}).configure({ ref: 'ChartDataBoxplotOptionsSchema' })

export type ChartDataBoxplotOptionsSchema = typeof ChartDataBoxplotOptionsSchemaSchema.infer

export const ChartDataContributionOptionsSchemaSchema = type({
  orientation: type("'row' | 'column'").describe(
    'Should cell values be calculated across the row or column.',
  ),
}).configure({ ref: 'ChartDataContributionOptionsSchema' })

export type ChartDataContributionOptionsSchema =
  typeof ChartDataContributionOptionsSchemaSchema.infer

export const ChartDataDatasourceSchema = type({
  id: type('unknown').describe('Datasource id or uuid'),
  'type?': type(
    "'table' | 'dataset' | 'query' | 'saved_query' | 'view' | 'semantic_view'",
  ).describe('Datasource type'),
}).configure({ ref: 'ChartDataDatasource' })

export type ChartDataDatasource = typeof ChartDataDatasourceSchema.infer

export const ChartDataExtrasSchema = type({
  'column_order?': type('string[] | null').describe(
    "Ordered list of column names for result ordering. Used to preserve user's column reordering (including mixed dimension columns and metrics)",
  ),
  'having?': type('string').describe(
    'HAVING clause to be added to aggregate queries using AND operator.',
  ),
  'instant_time_comparison_range?': type('string | null').describe(
    'This is only set using the new time comparison controls that is made available in some plugins behind the experimental feature flag.',
  ),
  'relative_end?': type("'today' | 'now'").describe(
    'End time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
  ),
  'relative_start?': type("'today' | 'now'").describe(
    'Start time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
  ),
  'semantic_selection_version?': type('string | null').describe(
    'Identity encoding used for semantic member selections.',
  ),
  'time_grain_sqla?': type('string | null').describe(
    'To what level of granularity should the temporal column be aggregated. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
  ),
  'transpile_to_dialect?': type('boolean | null').describe(
    'If true, WHERE/HAVING clauses will be transpiled to the target database dialect using SQLGlot.',
  ),
  'where?': type('string').describe('WHERE clause to be added to queries using AND operator.'),
}).configure({ ref: 'ChartDataExtras' })

export type ChartDataExtras = typeof ChartDataExtrasSchema.infer

export const ChartDataFilterSchema = type({
  col: type('unknown').describe(
    'The column to filter by. Can be either a string (physical or saved expression) or an object (adhoc column)',
  ),
  'grain?': type('string').describe('Optional time grain for temporal filters'),
  'isExtra?': type('boolean').describe(
    'Indicates if the filter has been added by a filter component as opposed to being a part of the original query.',
  ),
  op: type
    .enumerated(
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
    )
    .describe('The comparison operator.'),
  'val?': type('unknown | null').describe(
    'The value or values to compare against. Can be a string, integer, decimal, None or list, depending on the operator.',
  ),
}).configure({ ref: 'ChartDataFilter' })

export type ChartDataFilter = typeof ChartDataFilterSchema.infer

export const ChartDataGeodeticParseOptionsSchemaSchema = type({
  'altitude?': type('string').describe(
    'Name of target column for decoded altitude. If omitted, altitude information in geodetic string is ignored.',
  ),
  geodetic: type('string').describe('Name of source column containing geodetic point strings'),
  latitude: type('string').describe('Name of target column for decoded latitude'),
  longitude: type('string').describe('Name of target column for decoded longitude'),
}).configure({ ref: 'ChartDataGeodeticParseOptionsSchema' })

export type ChartDataGeodeticParseOptionsSchema =
  typeof ChartDataGeodeticParseOptionsSchemaSchema.infer

export const ChartDataGeohashDecodeOptionsSchemaSchema = type({
  geohash: type('string').describe('Name of source column containing geohash string'),
  latitude: type('string').describe('Name of target column for decoded latitude'),
  longitude: type('string').describe('Name of target column for decoded longitude'),
}).configure({ ref: 'ChartDataGeohashDecodeOptionsSchema' })

export type ChartDataGeohashDecodeOptionsSchema =
  typeof ChartDataGeohashDecodeOptionsSchemaSchema.infer

export const ChartDataGeohashEncodeOptionsSchemaSchema = type({
  geohash: type('string').describe('Name of target column for encoded geohash string'),
  latitude: type('string').describe('Name of source latitude column'),
  longitude: type('string').describe('Name of source longitude column'),
}).configure({ ref: 'ChartDataGeohashEncodeOptionsSchema' })

export type ChartDataGeohashEncodeOptionsSchema =
  typeof ChartDataGeohashEncodeOptionsSchemaSchema.infer

export const ChartDataPivotOptionsSchemaSchema = type({
  'aggregates?': type({}).describe(
    'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
  ),
  'column_fill_value?': type('string').describe(
    'Value to replace missing pivot columns names with.',
  ),
  'columns?': type('string[]').describe('Columns to group by on the table columns'),
  'drop_missing_columns?': type('boolean').describe(
    'Do not include columns whose entries are all missing (default: `true`).',
  ),
  index: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('Columns to group by on the table index (=rows)'),
  'marginal_distribution_name?': type('string').describe(
    'Name of marginal distribution row/column. (default: `All`)',
  ),
  'marginal_distributions?': type('boolean').describe(
    'Add totals for row/column. (default: `false`)',
  ),
  'metric_fill_value?': type('number').describe(
    'Value to replace missing values with in aggregate calculations.',
  ),
}).configure({ ref: 'ChartDataPivotOptionsSchema' })

export type ChartDataPivotOptionsSchema = typeof ChartDataPivotOptionsSchemaSchema.infer

export const ChartDataPostProcessingOperationSchema = type({
  operation: type('string').describe('Post processing operation type'),
  'options?': type({}).describe(
    'Options specifying how to perform the operation. Please refer to the respective post processing operation option schemas. For example, `ChartDataPostProcessingOperationOptions` specifies the required options for the pivot operation.',
  ),
}).configure({ ref: 'ChartDataPostProcessingOperation' })

export type ChartDataPostProcessingOperation = typeof ChartDataPostProcessingOperationSchema.infer

export const ChartDataProphetOptionsSchemaSchema = type({
  confidence_interval: type('number >= 0 & number <= 1').describe(
    'Width of predicted confidence interval',
  ),
  'daily_seasonality?': type('unknown').describe(
    'Should daily seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
  ),
  'index?': type('string').describe(
    'Name of the column holding the x-axis data. Defaults to `__timestamp`.',
  ),
  periods: type('number.integer').describe(
    'Time periods (in units of `time_grain`) to predict into the future',
  ),
  time_grain: type
    .enumerated(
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
    )
    .describe(
      'Time grain used to specify time period increments in prediction. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
    ),
  'weekly_seasonality?': type('unknown').describe(
    'Should weekly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
  ),
  'yearly_seasonality?': type('unknown').describe(
    'Should yearly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
  ),
}).configure({ ref: 'ChartDataProphetOptionsSchema' })

export type ChartDataProphetOptionsSchema = typeof ChartDataProphetOptionsSchemaSchema.infer

export const ChartDataQueryObjectSchema = type({
  'annotation_layers?': type(type(AnnotationLayerSchema).array())
    .or('null')
    .describe('Annotation layers to apply to chart'),
  'applied_time_extras?': type(type({}))
    .or('null')
    .describe('A mapping of temporal extras that have been applied to the query'),
  'apply_fetch_values_predicate?': type('boolean | null').describe(
    'Add fetch values predicate (where clause) to query if defined in datasource',
  ),
  'columns?': type('unknown[] | null').describe('Columns which to select in the query.'),
  'datasource?': type(ChartDataDatasourceSchema).or('null'),
  'extras?': type(ChartDataExtrasSchema)
    .or('null')
    .describe('Extra parameters to add to the query.'),
  'filters?': type(type(ChartDataFilterSchema).array()).or('null'),
  'force_nonce?': type('string | null').describe(
    "Per-query forced-refresh idempotency token: the async task's UUID (as returned in the 202 `task_ids`, in query order). Sent on the synchronous read-back of a forced refresh so it reads the result the task warmed instead of recomputing. Because the token is the task's identity, concurrent refreshes joining the same shared task read back under the same token. Ignored when `force` is false.",
  ),
  'granularity?': type('string | null').describe(
    'Name of temporal column used for time filtering. ',
  ),
  'granularity_sqla?': type('string | null').describe(
    'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
  ),
  'group_others_when_limit_reached?': type('boolean | null').describe(
    "When true, groups remaining series into an 'Others' category when series limit is reached. Prevents incomplete data.",
  ),
  'groupby?': type('unknown[] | null').describe(
    'Columns by which to group the query. This field is deprecated, use `columns` instead.',
  ),
  'grouping_sets?': type('string[][] | null').describe(
    'Rollup levels for non-additive totals: each entry is the list of groupby columns to group at that level (e.g. the empty list is the grand total). When set and the engine supports it, the levels are computed in a single GROUPING SETS query.',
  ),
  'having?': type('string | null').describe(
    'HAVING clause to be added to aggregate queries using AND operator. This field is deprecated and should be passed to `extras`.',
  ),
  'is_rowcount?': type('boolean | null').describe(
    'Should the rowcount of the actual query be returned',
  ),
  'is_timeseries?': type('boolean | null').describe('Is the `query_object` a timeseries.'),
  'metrics?': type('unknown[] | null').describe(
    'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
  ),
  'order_desc?': type('boolean | null').describe('Reverse order. Default: `false`'),
  'orderby?': type('unknown[] | null').describe(
    'Expects a list of lists where the first element is the column name which to sort by, and the second element is a boolean.',
  ),
  'post_processing?': type(type(type(ChartDataPostProcessingOperationSchema).or('null')).array())
    .or('null')
    .describe(
      'Post processing operations to be applied to the result set. Operations are applied to the result set in sequential order.',
    ),
  'result_type?':
    "'columns' | 'full' | 'query' | 'results' | 'samples' | 'timegrains' | 'post_processed' | 'drill_detail' | null",
  'row_limit?': type('number.integer >= 0 | null').describe(
    'Maximum row count (0=disabled). Default: `config["ROW_LIMIT"]`',
  ),
  'row_offset?': type('number.integer >= 0 | null').describe(
    'Number of rows to skip. Default: `0`',
  ),
  'series_columns?': type('unknown[] | null').describe(
    'Columns to use when limiting series count. All columns must be present in the `columns` property. Requires `series_limit` and `series_limit_metric` to be set.',
  ),
  'series_limit?': type('number.integer | null').describe(
    'Maximum number of series. Requires `series` and `series_limit_metric` to be set.',
  ),
  'series_limit_metric?': type('unknown | null').describe(
    'Metric used to limit timeseries queries by. Requires `series` and `series_limit` to be set.',
  ),
  'time_compare_full_range?': type('boolean | null').describe(
    "When using a time comparison (time_offsets), plot each shifted series across its full time range instead of truncating it to the main series' range. Useful for comparing a partial current period against complete prior periods.",
  ),
  'time_offsets?': 'string[] | null',
  'time_range?': type('string | null').describe(
    'A time rage, either expressed as a colon separated string `since : until` or human readable freeform. Valid formats for `since` and `until` are: \n- ISO 8601\n- X days/years/hours/day/year/weeks\n- X days/years/hours/day/year/weeks ago\n- X days/years/hours/day/year/weeks from now\n\nAdditionally, the following freeform can be used:\n\n- Last day\n- Last week\n- Last month\n- Last quarter\n- Last year\n- No filter\n- Last X seconds/minutes/hours/days/weeks/months/years\n- Next X seconds/minutes/hours/days/weeks/months/years\n',
  ),
  'time_shift?': type('string | null').describe(
    'A human-readable date/time string. Please refer to [parsdatetime](https://github.com/bear/parsedatetime) documentation for details on valid values.',
  ),
  'timeseries_limit?': type('number.integer | null').describe(
    'Maximum row count for timeseries queries. This field is deprecated, use `series_limit` instead.Default: `0`',
  ),
  'timeseries_limit_metric?': type('unknown | null').describe(
    'Metric used to limit timeseries queries by. This field is deprecated, use `series_limit_metric` instead.',
  ),
  'url_params?': type(
    type({ '[string]': type('string').describe('The value of the query parameter') }),
  )
    .or('null')
    .describe('Optional query parameters passed to a dashboard or Explore  view'),
  'where?': type('string | null').describe(
    'WHERE clause to be added to queries using AND operator.This field is deprecated and should be passed to `extras`.',
  ),
}).configure({ ref: 'ChartDataQueryObject' })

export type ChartDataQueryObject = typeof ChartDataQueryObjectSchema.infer

export const ChartDataQueryContextSchemaSchema = type({
  'async_mode?': type('boolean | null').describe(
    'Opt this request into asynchronous execution on the Global Task Framework (requires the GLOBAL_ASYNC_QUERIES feature flag). When true the response is HTTP 202 with the query task ids to poll; when absent or false the query runs synchronously (HTTP 200). Default: `false`.',
  ),
  'client_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
    ),
  )
    .or('null')
    .describe(
      "Client-generated id identifying this chart query run. When the database supports query cancellation, it lets the client stop the running query via POST /api/v1/chart/data/stop. Scoped to the requesting user, so it can never address another user's query.",
    ),
  'custom_cache_timeout?': type('number.integer | null').describe(
    'Override the default cache timeout',
  ),
  'datasource?': ChartDataDatasourceSchema,
  'force?': type('boolean | null').describe(
    'Should the queries be forced to load from the source. Default: `false`',
  ),
  'force_nonce?': type('string | null').describe(
    "Forced-refresh idempotency token for a single-query request: the async task's UUID (as returned in the 202 `task_ids`). Sent on the synchronous read-back of a forced refresh so it reads the result the task warmed instead of recomputing; concurrent refreshes joining the same shared task read back under the same token. Multi-query requests set the per-query `force_nonce` on each query instead. Ignored when `force` is false.",
  ),
  'form_data?': 'unknown | null',
  'queries?': type(ChartDataQueryObjectSchema).array(),
  'result_format?': "'csv' | 'json' | 'xlsx' | 'arrow'",
  'result_type?':
    "'columns' | 'full' | 'query' | 'results' | 'samples' | 'timegrains' | 'post_processed' | 'drill_detail'",
  'tab_id?': type('string | null').describe(
    "Opaque per-browser-tab id (see the frontend `getTabId`). On an async request it ref-counts this tab as a consumer of the shared chart-data task so a cancel/navigate-away from one tab doesn't abort a task another tab still awaits. Read by the API as a request-level routing hint; not part of the query context.",
  ),
}).configure({ ref: 'ChartDataQueryContextSchema' })

export type ChartDataQueryContextSchema = typeof ChartDataQueryContextSchemaSchema.infer

export const ChartDataQueryTimingSchema = type({
  cache_resolution_ms: 'number | null',
  data_acquisition_ms: 'number | null',
  payload_assembly_ms: 'number | null',
  query_planning_ms: 'number | null',
  total_ms: 'number',
}).configure({ ref: 'ChartDataQueryTiming' })

export type ChartDataQueryTiming = typeof ChartDataQueryTimingSchema.infer

export const ChartDataTimingSchema = type({
  query: ChartDataQueryTimingSchema,
  version: '1',
}).configure({ ref: 'ChartDataTiming' })

export type ChartDataTiming = typeof ChartDataTimingSchema.infer

export const ChartDataResponseResultSchema = type({
  'annotation_data?': type(type(type({ '[string]': 'string' })).array())
    .or('null')
    .describe('All requested annotation data'),
  'applied_filters?': type(type({})).array().describe('A list with applied filters'),
  cache_key: type('string | null').describe('Unique cache key for query object'),
  cache_timeout: type('number.integer | null').describe(
    'Cache timeout in following order: custom timeout, datasource timeout, cache default timeout, config default cache timeout.',
  ),
  cached_dttm: type('string | null').describe('Cache timestamp'),
  'colnames?': type('string[]').describe('A list of column names'),
  'coltypes?': type('number.integer[]').describe('A list of generic data types of each column'),
  'data?': type(type({})).array().describe('A list with results'),
  'detected_currency?': type('string | null').describe(
    'Detected ISO 4217 currency code when AUTO mode is used. Returns the currency code if all filtered data contains a single currency or null if multiple currencies are present.',
  ),
  'error?': type('string | null').describe('Error'),
  'from_dttm?': type('number.integer | null').describe('Start timestamp of time range'),
  is_cached: type('boolean').describe('Is the result cached'),
  queried_dttm: type('string | null').describe(
    'UTC timestamp when the query was executed (ISO 8601 format)',
  ),
  'query?': type('string | null').describe(
    'The executed query statement. May be absent when validation errors occur.',
  ),
  'rejected_filters?': type(type({})).array().describe('A list with rejected filters'),
  'rowcount?': type('number.integer').describe('Amount of rows in result set'),
  'semantic_cache_status?': type("'HIT' | 'MISS' | 'MIXED' | null").describe(
    'Semantic containment cache provenance of this query: HIT when every semantic query behind it was served from containment, MISS when none was, MIXED when only some were (for example a time-comparison offset).',
  ),
  'stacktrace?': type('string | null').describe('Stacktrace if there was an error'),
  'status?': type(
    "'stopped' | 'failed' | 'pending' | 'running' | 'scheduled' | 'success' | 'timed_out'",
  ).describe('Status of the query'),
  'timing?': ChartDataTimingSchema.describe(
    'Optional versioned query lifecycle timing breakdown in milliseconds. Present only when CHART_DATA_INCLUDE_TIMING is enabled; disabled by default.',
  ),
  'to_dttm?': type('number.integer | null').describe('End timestamp of time range'),
  'warning?': type('string | null').describe('Warning message when results were truncated'),
}).configure({ ref: 'ChartDataResponseResult' })

export type ChartDataResponseResult = typeof ChartDataResponseResultSchema.infer

export const DashboardFilterInfoSchema = type({
  'column?': type('string | null').describe('Target column name for the filter'),
  id: type('string').describe('The native filter ID'),
  name: type('string').describe('The native filter name'),
  status: type('string').describe(
    "Filter status: 'applied' (default value was included in the query), 'not_applied' (filter had no default value and was omitted, matching dashboard initial-load behavior), or 'not_applied_uses_default_to_first_item_prequery' (filter uses defaultToFirstItem which requires a pre-query to resolve and cannot be applied server-side)",
  ),
}).configure({ ref: 'DashboardFilterInfo' })

export type DashboardFilterInfo = typeof DashboardFilterInfoSchema.infer

export const DashboardFiltersResponseSchemaSchema = type({
  'filters?': type(DashboardFilterInfoSchema)
    .array()
    .describe(
      'Metadata about each in-scope dashboard native filter and whether its default value was applied to the query',
    ),
}).configure({ ref: 'DashboardFiltersResponseSchema' })

export type DashboardFiltersResponseSchema = typeof DashboardFiltersResponseSchemaSchema.infer

export const ChartDataResponseSchemaSchema = type({
  'dashboard_filters?': DashboardFiltersResponseSchemaSchema.describe(
    'Metadata about dashboard native filters applied to the query. Only present when filters_dashboard_id is provided.',
  ),
  'result?': type(ChartDataResponseResultSchema)
    .array()
    .describe('A list of results for each corresponding query in the request.'),
}).configure({ ref: 'ChartDataResponseSchema' })

export type ChartDataResponseSchema = typeof ChartDataResponseSchemaSchema.infer

export const ChartDataRestApiGetSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'ChartDataRestApi.get',
})

export type ChartDataRestApiGet = typeof ChartDataRestApiGetSchema.infer

export const ChartDataRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ChartDataRestApi.get_list.User' })

export type ChartDataRestApiGetListUser = typeof ChartDataRestApiGetListUserSchema.infer

export const ChartDataRestApiGetListUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ChartDataRestApi.get_list.User1' })

export type ChartDataRestApiGetListUser1 = typeof ChartDataRestApiGetListUser1Schema.infer

export const ChartDataRestApiGetListDashboardSchema = type({
  'dashboard_title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer',
}).configure({ ref: 'ChartDataRestApi.get_list.Dashboard' })

export type ChartDataRestApiGetListDashboard = typeof ChartDataRestApiGetListDashboardSchema.infer

export const ChartDataRestApiGetListSubjectSchema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'ChartDataRestApi.get_list.Subject' })

export type ChartDataRestApiGetListSubject = typeof ChartDataRestApiGetListSubjectSchema.infer

export const ChartDataRestApiGetListUser2Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ChartDataRestApi.get_list.User2' })

export type ChartDataRestApiGetListUser2 = typeof ChartDataRestApiGetListUser2Schema.infer

export const ChartDataRestApiGetListSqlaTableSchema = type({
  'default_endpoint?': 'string | null',
  table_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
}).configure({ ref: 'ChartDataRestApi.get_list.SqlaTable' })

export type ChartDataRestApiGetListSqlaTable = typeof ChartDataRestApiGetListSqlaTableSchema.infer

export const ChartDataRestApiGetListTagSchema = type({
  'id?': 'number.integer',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'type?': '1 | 2 | 3 | 4',
}).configure({ ref: 'ChartDataRestApi.get_list.Tag' })

export type ChartDataRestApiGetListTag = typeof ChartDataRestApiGetListTagSchema.infer

export const ChartDataRestApiGetListSubject1Schema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'ChartDataRestApi.get_list.Subject1' })

export type ChartDataRestApiGetListSubject1 = typeof ChartDataRestApiGetListSubject1Schema.infer

export const ChartDataRestApiGetListSchema = type({
  'cache_timeout?': 'number.integer | null',
  'certification_details?': 'string | null',
  'certified_by?': 'string | null',
  'changed_by?': ChartDataRestApiGetListUserSchema,
  'changed_by_name?': 'unknown',
  'changed_on_delta_humanized?': 'unknown',
  'changed_on_dttm?': 'unknown',
  'changed_on_utc?': 'unknown',
  'created_by?': ChartDataRestApiGetListUser1Schema,
  'created_by_name?': 'unknown',
  'created_on_delta_humanized?': 'unknown',
  'dashboards?': type(ChartDataRestApiGetListDashboardSchema).array(),
  'datasource_id?': 'number.integer | null',
  'datasource_name_text?': 'unknown',
  'datasource_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  ).or('null'),
  'datasource_url?': 'unknown',
  'description?': 'string | null',
  'description_markeddown?': 'unknown',
  'edit_url?': 'unknown',
  'editors?': type(ChartDataRestApiGetListSubjectSchema).array(),
  'form_data?': 'unknown',
  'id?': 'number.integer',
  'is_managed_externally?': 'boolean',
  'last_saved_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_saved_by?': ChartDataRestApiGetListUser2Schema,
  'localized_name?': 'unknown',
  'params?': 'string | null',
  'slice_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'slice_url?': 'unknown',
  'table?': ChartDataRestApiGetListSqlaTableSchema,
  'tags?': type(ChartDataRestApiGetListTagSchema).array(),
  'thumbnail_url?': 'unknown',
  'url?': 'unknown',
  'uuid?': 'string.uuid | null',
  'viewers?': type(ChartDataRestApiGetListSubject1Schema).array(),
  'viz_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
}).configure({ ref: 'ChartDataRestApi.get_list' })

export type ChartDataRestApiGetList = typeof ChartDataRestApiGetListSchema.infer

export const ChartDataRestApiPostSchema = type({
  'cache_timeout?': type('number.integer | null').describe(
    'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
  ),
  'certification_details?': type('string | null').describe('Details of the certification'),
  'certified_by?': type('string | null').describe('Person or group that has certified this chart'),
  'dashboards?': type(
    type('number.integer').describe('A list of dashboards to include this new chart to.'),
  ).array(),
  datasource_id: type('number.integer').describe(
    'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
  ),
  'datasource_name?': type('string | null').describe('The datasource name.'),
  datasource_type: type(
    "'table' | 'dataset' | 'query' | 'saved_query' | 'view' | 'semantic_view'",
  ).describe('The type of dataset/datasource identified on `datasource_id`.'),
  'description?': type('string | null').describe('A description of the chart propose.'),
  'editors?': type(
    type(type('number.integer').describe('Subject ID, not a user ID.'))
      .or(
        type({
          id: 'number.integer >= 1',
          type: "'user' | 'role' | 'group' | 'subject'",
          '+': 'reject',
        }),
      )
      .describe('Subject IDs or explicit principal references that can alter the chart.'),
  ).array(),
  'external_url?': 'string | null',
  'is_managed_externally?': 'boolean | null',
  'params?': type('string | null').describe(
    'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
  ),
  'query_context?': type('string | null').describe(
    'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
  ),
  'query_context_generation?': type('boolean | null').describe(
    'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
  ),
  slice_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('The name of the chart.'),
  'uuid?': 'string.uuid | null',
  'viewers?': type(
    type(type('number.integer').describe('Subject ID, not a user ID.'))
      .or(
        type({
          id: 'number.integer >= 1',
          type: "'user' | 'role' | 'group' | 'subject'",
          '+': 'reject',
        }),
      )
      .describe('Subject IDs or explicit principal references that can view the chart.'),
  ).array(),
  'viz_type?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('The type of chart visualization used.'),
}).configure({ ref: 'ChartDataRestApi.post' })

export type ChartDataRestApiPost = typeof ChartDataRestApiPostSchema.infer

export const ChartDataRestApiPutSchema = type({
  'cache_timeout?': type('number.integer | null').describe(
    'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
  ),
  'certification_details?': type('string | null').describe('Details of the certification'),
  'certified_by?': type('string | null').describe('Person or group that has certified this chart'),
  'dashboards?': type(
    type('number.integer').describe('A list of dashboards to include this new chart to.'),
  ).array(),
  'datasource_id?': type('number.integer | null').describe(
    'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
  ),
  'datasource_type?': type(
    "'table' | 'dataset' | 'query' | 'saved_query' | 'view' | 'semantic_view' | null",
  ).describe('The type of dataset/datasource identified on `datasource_id`.'),
  'description?': type('string | null').describe('A description of the chart propose.'),
  'editors?': type(
    type(type('number.integer').describe('Subject ID, not a user ID.'))
      .or(
        type({
          id: 'number.integer >= 1',
          type: "'user' | 'role' | 'group' | 'subject'",
          '+': 'reject',
        }),
      )
      .describe('Subject IDs or explicit principal references that can alter the chart.'),
  ).array(),
  'external_url?': 'string | null',
  'is_managed_externally?': 'boolean | null',
  'normalization_changes?': type(
    type(
      type(
        type({
          control: type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
          from_present: 'boolean',
          'from_value?': 'unknown',
          to_present: 'boolean',
          'to_value?': 'unknown',
        }),
      ).array(),
    ).and(type('unknown[] <= 256')),
  )
    .or('null')
    .describe(
      'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
    ),
  'params?': type('string | null').describe(
    'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
  ),
  'query_context?': type('string | null').describe(
    'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
  ),
  'query_context_generation?': type('boolean | null').describe(
    'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
  ),
  'slice_name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('The name of the chart.'),
  'tags?': type(type('number.integer').describe('Tags to be associated with the chart')).array(),
  'uuid?': 'string.uuid | null',
  'viewers?': type(
    type(type('number.integer').describe('Subject ID, not a user ID.'))
      .or(
        type({
          id: 'number.integer >= 1',
          type: "'user' | 'role' | 'group' | 'subject'",
          '+': 'reject',
        }),
      )
      .describe('Subject IDs or explicit principal references that can view the chart.'),
  ).array(),
  'viz_type?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('The type of chart visualization used.'),
}).configure({ ref: 'ChartDataRestApi.put' })

export type ChartDataRestApiPut = typeof ChartDataRestApiPutSchema.infer

export const ChartDataRollingOptionsSchemaSchema = type({
  'center?': type('boolean').describe(
    'Should the label be at the center of the window.Default: `false`',
  ),
  columns: type({}).describe(
    "columns on which to perform rolling, mapping source column to target column. For instance, `{'y': 'y'}` will replace the column `y` with the rolling value in `y`, while `{'y': 'y2'}` will add a column `y2` based on rolling values calculated from `y`, leaving the original column `y` unchanged.",
  ),
  'min_periods?': type('number.integer').describe(
    'The minimum amount of periods required for a row to be included in the result set.',
  ),
  rolling_type: type
    .enumerated(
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
    )
    .describe('Type of rolling window. Any numpy function will work.'),
  'rolling_type_options?': type({}).describe(
    'Optional options to pass to rolling method. Needed for e.g. quantile operation.',
  ),
  'win_type?': type(
    "'boxcar' | 'triang' | 'blackman' | 'hamming' | 'bartlett' | 'parzen' | 'bohman' | 'blackmanharris' | 'nuttall' | 'barthann' | 'kaiser' | 'gaussian' | 'general_gaussian' | 'slepian' | 'exponential'",
  ).describe(
    'Type of window function. See [SciPy window functions](https://docs.scipy.org/doc/scipy/reference /signal.windows.html#module-scipy.signal.windows) for more details. Some window functions require passing additional parameters to `rolling_type_options`. For instance, to use `gaussian`, the parameter `std` needs to be provided.',
  ),
  window: type('number.integer >= 1 & number.integer <= 10000').describe(
    'Size of the rolling window in days.',
  ),
}).configure({ ref: 'ChartDataRollingOptionsSchema' })

export type ChartDataRollingOptionsSchema = typeof ChartDataRollingOptionsSchemaSchema.infer

export const ChartDataSelectOptionsSchemaSchema = type({
  'columns?': type('string[]').describe(
    'Columns which to select from the input data, in the desired order. If columns are renamed, the original column name should be referenced here.',
  ),
  'exclude?': type('string[]').describe('Columns to exclude from selection.'),
  'rename?': type(type({}))
    .array()
    .describe(
      "columns which to rename, mapping source column to target column. For instance, `{'y': 'y2'}` will rename the column `y` to `y2`.",
    ),
}).configure({ ref: 'ChartDataSelectOptionsSchema' })

export type ChartDataSelectOptionsSchema = typeof ChartDataSelectOptionsSchemaSchema.infer

export const ChartDataSortOptionsSchemaSchema = type({
  'ascending?': type('unknown').describe(
    'Sort ascending (the default) or descending. A list of booleans may be given to set the direction per entry in `by`.',
  ),
  'by?': type('unknown').describe(
    'Name, or list of names, of the columns to sort by. Ignored when `is_sort_index` is set.',
  ),
  'is_sort_index?': type('boolean').describe(
    'Whether to sort by the index rather than by column values.',
  ),
}).configure({ ref: 'ChartDataSortOptionsSchema' })

export type ChartDataSortOptionsSchema = typeof ChartDataSortOptionsSchemaSchema.infer

export const ChartDataStopSchemaSchema = type({
  client_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      "The `client_id` sent with the chart-data request whose query should be cancelled. Resolved within the requesting user's own in-flight queries only.",
    ),
}).configure({ ref: 'ChartDataStopSchema' })

export type ChartDataStopSchema = typeof ChartDataStopSchemaSchema.infer

export const ChartEntityResponseSchemaSchema = type({
  'cache_timeout?': type('number.integer').describe(
    'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
  ),
  'certification_details?': type('string').describe('Details of the certification'),
  'certified_by?': type('string').describe('Person or group that has certified this chart'),
  'changed_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO date that the chart was last changed.'),
  'description?': type('string').describe('A description of the chart propose.'),
  'description_markeddown?': type('string').describe(
    'Sanitized HTML version of the chart description.',
  ),
  'form_data?': type({}).describe(
    "Form data from the Explore controls used to form the chart's data query.",
  ),
  'id?': type('number.integer').describe('The id of the chart.'),
  'localized_name?': type('string | null').describe(
    "The chart name resolved for the viewer's locale (read-only). Falls back to slice_name when no translation applies.",
  ),
  'slice_name?': type('string').describe('The name of the chart.'),
  'slice_url?': type('string').describe('The URL of the chart.'),
}).configure({ ref: 'ChartEntityResponseSchema' })

export type ChartEntityResponseSchema = typeof ChartEntityResponseSchemaSchema.infer

export const ChartFavStarResponseResultSchema = type({
  'id?': type('number.integer').describe('The Chart id'),
  'value?': type('boolean').describe('The FaveStar value'),
}).configure({ ref: 'ChartFavStarResponseResult' })

export type ChartFavStarResponseResult = typeof ChartFavStarResponseResultSchema.infer

export const ChartGetDatasourceObjectDataResponseSchema = type({
  'datasource_id?': type('number.integer').describe('The datasource identifier'),
  'datasource_type?': type('number.integer').describe('The datasource type'),
}).configure({ ref: 'ChartGetDatasourceObjectDataResponse' })

export type ChartGetDatasourceObjectDataResponse =
  typeof ChartGetDatasourceObjectDataResponseSchema.infer

export const ChartGetDatasourceObjectResponseSchema = type({
  'label?': type('string').describe('The name of the datasource'),
  'value?': ChartGetDatasourceObjectDataResponseSchema,
}).configure({ ref: 'ChartGetDatasourceObjectResponse' })

export type ChartGetDatasourceObjectResponse = typeof ChartGetDatasourceObjectResponseSchema.infer

export const ChartGetDatasourceResponseSchemaSchema = type({
  'count?': type('number.integer').describe('The total number of datasources'),
  'result?': ChartGetDatasourceObjectResponseSchema,
}).configure({ ref: 'ChartGetDatasourceResponseSchema' })

export type ChartGetDatasourceResponseSchema = typeof ChartGetDatasourceResponseSchemaSchema.infer

export const DashboardSchema = type({
  'dashboard_title?': 'string',
  'id?': 'number.integer',
  'json_metadata?': 'string',
}).configure({ ref: 'Dashboard' })

export type Dashboard = typeof DashboardSchema.infer

export const SubjectResponseSchema = type({
  'id?': 'number.integer',
  'img?': 'string',
  'label?': 'string',
  'secondary_label?': 'string',
  'type?': 'number.integer',
}).configure({ ref: 'SubjectResponse' })

export type SubjectResponse = typeof SubjectResponseSchema.infer

export const TagSchema = type({
  'id?': 'number.integer',
  'name?': 'string',
  'type?': '1 | 2 | 3 | 4',
}).configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const ChartGetResponseSchemaSchema = type({
  'cache_timeout?': 'string',
  'certification_details?': 'string',
  'certified_by?': 'string',
  'changed_on_delta_humanized?': 'string',
  'dashboards?': type(DashboardSchema).array(),
  'datasource_id?': 'number.integer',
  'datasource_name_text?': 'unknown',
  'datasource_type?': 'string',
  'datasource_url?': 'unknown',
  'datasource_uuid?': 'string.uuid',
  'description?': 'string',
  'editors?': type(SubjectResponseSchema).array(),
  'id?': type('number.integer').describe('The id of the chart.'),
  'is_managed_externally?': 'boolean',
  'localized_name?': 'string | null',
  'params?': 'string',
  'query_context?': 'string',
  'slice_name?': 'string',
  'tags?': type(TagSchema).array(),
  'thumbnail_url?': 'string',
  'url?': 'string',
  'uuid?': 'string.uuid',
  'viewers?': type(SubjectResponseSchema).array(),
  'viz_type?': 'string',
}).configure({ ref: 'ChartGetResponseSchema' })

export type ChartGetResponseSchema = typeof ChartGetResponseSchemaSchema.infer

export const ChartRestApiGetSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'ChartRestApi.get',
})

export type ChartRestApiGet = typeof ChartRestApiGetSchema.infer

export const ChartRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ChartRestApi.get_list.User' })

export type ChartRestApiGetListUser = typeof ChartRestApiGetListUserSchema.infer

export const ChartRestApiGetListUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ChartRestApi.get_list.User1' })

export type ChartRestApiGetListUser1 = typeof ChartRestApiGetListUser1Schema.infer

export const ChartRestApiGetListDashboardSchema = type({
  'dashboard_title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer',
}).configure({ ref: 'ChartRestApi.get_list.Dashboard' })

export type ChartRestApiGetListDashboard = typeof ChartRestApiGetListDashboardSchema.infer

export const ChartRestApiGetListSubjectSchema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'ChartRestApi.get_list.Subject' })

export type ChartRestApiGetListSubject = typeof ChartRestApiGetListSubjectSchema.infer

export const ChartRestApiGetListUser2Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ChartRestApi.get_list.User2' })

export type ChartRestApiGetListUser2 = typeof ChartRestApiGetListUser2Schema.infer

export const ChartRestApiGetListSqlaTableSchema = type({
  'default_endpoint?': 'string | null',
  table_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
}).configure({ ref: 'ChartRestApi.get_list.SqlaTable' })

export type ChartRestApiGetListSqlaTable = typeof ChartRestApiGetListSqlaTableSchema.infer

export const ChartRestApiGetListTagSchema = type({
  'id?': 'number.integer',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'type?': '1 | 2 | 3 | 4',
}).configure({ ref: 'ChartRestApi.get_list.Tag' })

export type ChartRestApiGetListTag = typeof ChartRestApiGetListTagSchema.infer

export const ChartRestApiGetListSubject1Schema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'ChartRestApi.get_list.Subject1' })

export type ChartRestApiGetListSubject1 = typeof ChartRestApiGetListSubject1Schema.infer

export const ChartRestApiGetListSchema = type({
  'cache_timeout?': 'number.integer | null',
  'certification_details?': 'string | null',
  'certified_by?': 'string | null',
  'changed_by?': ChartRestApiGetListUserSchema,
  'changed_by_name?': 'unknown',
  'changed_on_delta_humanized?': 'unknown',
  'changed_on_dttm?': 'unknown',
  'changed_on_utc?': 'unknown',
  'created_by?': ChartRestApiGetListUser1Schema,
  'created_by_name?': 'unknown',
  'created_on_delta_humanized?': 'unknown',
  'dashboards?': type(ChartRestApiGetListDashboardSchema).array(),
  'datasource_id?': 'number.integer | null',
  'datasource_name_text?': 'unknown',
  'datasource_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  ).or('null'),
  'datasource_url?': 'unknown',
  'description?': 'string | null',
  'description_markeddown?': 'unknown',
  'edit_url?': 'unknown',
  'editors?': type(ChartRestApiGetListSubjectSchema).array(),
  'form_data?': 'unknown',
  'id?': 'number.integer',
  'is_managed_externally?': 'boolean',
  'last_saved_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_saved_by?': ChartRestApiGetListUser2Schema,
  'localized_name?': 'unknown',
  'params?': 'string | null',
  'slice_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'slice_url?': 'unknown',
  'table?': ChartRestApiGetListSqlaTableSchema,
  'tags?': type(ChartRestApiGetListTagSchema).array(),
  'thumbnail_url?': 'unknown',
  'url?': 'unknown',
  'uuid?': 'string.uuid | null',
  'viewers?': type(ChartRestApiGetListSubject1Schema).array(),
  'viz_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
}).configure({ ref: 'ChartRestApi.get_list' })

export type ChartRestApiGetList = typeof ChartRestApiGetListSchema.infer

export const ChartRestApiPostSchema = type({
  'cache_timeout?': type('number.integer | null').describe(
    'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
  ),
  'certification_details?': type('string | null').describe('Details of the certification'),
  'certified_by?': type('string | null').describe('Person or group that has certified this chart'),
  'dashboards?': type(
    type('number.integer').describe('A list of dashboards to include this new chart to.'),
  ).array(),
  datasource_id: type('number.integer').describe(
    'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
  ),
  'datasource_name?': type('string | null').describe('The datasource name.'),
  datasource_type: type(
    "'table' | 'dataset' | 'query' | 'saved_query' | 'view' | 'semantic_view'",
  ).describe('The type of dataset/datasource identified on `datasource_id`.'),
  'description?': type('string | null').describe('A description of the chart propose.'),
  'editors?': type(
    type(type('number.integer').describe('Subject ID, not a user ID.'))
      .or(
        type({
          id: 'number.integer >= 1',
          type: "'user' | 'role' | 'group' | 'subject'",
          '+': 'reject',
        }),
      )
      .describe('Subject IDs or explicit principal references that can alter the chart.'),
  ).array(),
  'external_url?': 'string | null',
  'is_managed_externally?': 'boolean | null',
  'params?': type('string | null').describe(
    'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
  ),
  'query_context?': type('string | null').describe(
    'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
  ),
  'query_context_generation?': type('boolean | null').describe(
    'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
  ),
  slice_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('The name of the chart.'),
  'uuid?': 'string.uuid | null',
  'viewers?': type(
    type(type('number.integer').describe('Subject ID, not a user ID.'))
      .or(
        type({
          id: 'number.integer >= 1',
          type: "'user' | 'role' | 'group' | 'subject'",
          '+': 'reject',
        }),
      )
      .describe('Subject IDs or explicit principal references that can view the chart.'),
  ).array(),
  'viz_type?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('The type of chart visualization used.'),
}).configure({ ref: 'ChartRestApi.post' })

export type ChartRestApiPost = typeof ChartRestApiPostSchema.infer

export const ChartRestApiPutSchema = type({
  'cache_timeout?': type('number.integer | null').describe(
    'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
  ),
  'certification_details?': type('string | null').describe('Details of the certification'),
  'certified_by?': type('string | null').describe('Person or group that has certified this chart'),
  'dashboards?': type(
    type('number.integer').describe('A list of dashboards to include this new chart to.'),
  ).array(),
  'datasource_id?': type('number.integer | null').describe(
    'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
  ),
  'datasource_type?': type(
    "'table' | 'dataset' | 'query' | 'saved_query' | 'view' | 'semantic_view' | null",
  ).describe('The type of dataset/datasource identified on `datasource_id`.'),
  'description?': type('string | null').describe('A description of the chart propose.'),
  'editors?': type(
    type(type('number.integer').describe('Subject ID, not a user ID.'))
      .or(
        type({
          id: 'number.integer >= 1',
          type: "'user' | 'role' | 'group' | 'subject'",
          '+': 'reject',
        }),
      )
      .describe('Subject IDs or explicit principal references that can alter the chart.'),
  ).array(),
  'external_url?': 'string | null',
  'is_managed_externally?': 'boolean | null',
  'normalization_changes?': type(
    type(
      type(
        type({
          control: type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
          from_present: 'boolean',
          'from_value?': 'unknown',
          to_present: 'boolean',
          'to_value?': 'unknown',
        }),
      ).array(),
    ).and(type('unknown[] <= 256')),
  )
    .or('null')
    .describe(
      'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
    ),
  'params?': type('string | null').describe(
    'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
  ),
  'query_context?': type('string | null').describe(
    'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
  ),
  'query_context_generation?': type('boolean | null').describe(
    'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
  ),
  'slice_name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('The name of the chart.'),
  'tags?': type(type('number.integer').describe('Tags to be associated with the chart')).array(),
  'uuid?': 'string.uuid | null',
  'viewers?': type(
    type(type('number.integer').describe('Subject ID, not a user ID.'))
      .or(
        type({
          id: 'number.integer >= 1',
          type: "'user' | 'role' | 'group' | 'subject'",
          '+': 'reject',
        }),
      )
      .describe('Subject IDs or explicit principal references that can view the chart.'),
  ).array(),
  'viz_type?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('The type of chart visualization used.'),
}).configure({ ref: 'ChartRestApi.put' })

export type ChartRestApiPut = typeof ChartRestApiPutSchema.infer

export const CssTemplateRestApiGetUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'CssTemplateRestApi.get.User' })

export type CssTemplateRestApiGetUser = typeof CssTemplateRestApiGetUserSchema.infer

export const CssTemplateRestApiGetUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'CssTemplateRestApi.get.User1' })

export type CssTemplateRestApiGetUser1 = typeof CssTemplateRestApiGetUser1Schema.infer

export const CssTemplateRestApiGetSchema = type({
  'changed_by?': CssTemplateRestApiGetUserSchema,
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': CssTemplateRestApiGetUser1Schema,
  'css?': 'string | null',
  'id?': 'number.integer',
  'template_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
}).configure({ ref: 'CssTemplateRestApi.get' })

export type CssTemplateRestApiGet = typeof CssTemplateRestApiGetSchema.infer

export const CssTemplateRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'CssTemplateRestApi.get_list.User' })

export type CssTemplateRestApiGetListUser = typeof CssTemplateRestApiGetListUserSchema.infer

export const CssTemplateRestApiGetListUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'CssTemplateRestApi.get_list.User1' })

export type CssTemplateRestApiGetListUser1 = typeof CssTemplateRestApiGetListUser1Schema.infer

export const CssTemplateRestApiGetListSchema = type({
  'changed_by?': CssTemplateRestApiGetListUserSchema,
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': CssTemplateRestApiGetListUser1Schema,
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'css?': 'string | null',
  'id?': 'number.integer',
  'template_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
}).configure({ ref: 'CssTemplateRestApi.get_list' })

export type CssTemplateRestApiGetList = typeof CssTemplateRestApiGetListSchema.infer

export const CssTemplateRestApiPostSchema = type({
  'css?': 'string | null',
  'template_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
}).configure({ ref: 'CssTemplateRestApi.post' })

export type CssTemplateRestApiPost = typeof CssTemplateRestApiPostSchema.infer

export const CssTemplateRestApiPutSchema = type({
  'css?': 'string | null',
  'template_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
}).configure({ ref: 'CssTemplateRestApi.put' })

export type CssTemplateRestApiPut = typeof CssTemplateRestApiPutSchema.infer

export const CurrentUserPutSchemaSchema = type({
  'current_password?': type('string').describe(
    "The current user's existing password; required when the account has one",
  ),
  'first_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("The current user's first name"),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("The current user's last name"),
  'password?': type('string').describe(
    "The current user's new password; requires current_password when the account already has one",
  ),
}).configure({ ref: 'CurrentUserPutSchema' })

export type CurrentUserPutSchema = typeof CurrentUserPutSchemaSchema.infer

export const DashboardCacheScreenshotResponseSchemaSchema = type({
  'cache_key?': type('string').describe('The cache key'),
  'dashboard_url?': type('string').describe('The url to render the dashboard'),
  'image_url?': type('string').describe('The url to fetch the screenshot'),
  'task_status?': type('string').describe('The status of the async screenshot'),
  'task_timeout_seconds?': type('number.integer').describe(
    'The client wait budget for the Pending and Computing task states',
  ),
  'task_updated_at?': type('string').describe('The timestamp of the last change in status'),
}).configure({ ref: 'DashboardCacheScreenshotResponseSchema' })

export type DashboardCacheScreenshotResponseSchema =
  typeof DashboardCacheScreenshotResponseSchemaSchema.infer

export const DashboardChartCustomizationsConfigUpdateSchemaSchema = type({
  'deleted?': 'string[]',
  'modified?': 'unknown[]',
  'reordered?': 'string[]',
}).configure({ ref: 'DashboardChartCustomizationsConfigUpdateSchema' })

export type DashboardChartCustomizationsConfigUpdateSchema =
  typeof DashboardChartCustomizationsConfigUpdateSchemaSchema.infer

export const DashboardColorsConfigUpdateSchemaSchema = type({
  'color_namespace?': 'string | null',
  'color_scheme?': 'string | null',
  'color_scheme_domain?': 'string[]',
  'label_colors?': type({}),
  'map_label_colors?': type({}),
  'shared_label_colors?': 'string[]',
}).configure({ ref: 'DashboardColorsConfigUpdateSchema' })

export type DashboardColorsConfigUpdateSchema = typeof DashboardColorsConfigUpdateSchemaSchema.infer

export const DashboardCopySchemaSchema = type({
  'css?': type('string').describe('Override CSS for the dashboard.'),
  'dashboard_title?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  )
    .or('null')
    .describe('A title for the dashboard.'),
  'duplicate_slices?': type('boolean').describe(
    'Whether or not to also copy all charts on the dashboard',
  ),
  json_metadata: type('string').describe(
    'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
  ),
  'replace_metadata?': type('boolean').describe(
    "Use json_metadata as the complete copy settings instead of merging with the source dashboard's settings. Defaults to false. Chart-specific settings are pruned and remapped in both modes.",
  ),
}).configure({ ref: 'DashboardCopySchema' })

export type DashboardCopySchema = typeof DashboardCopySchemaSchema.infer

export const DatabaseSchema = type({
  'allow_multi_catalog?': 'boolean',
  'allows_cost_estimate?': 'boolean',
  'allows_subquery?': 'boolean',
  'allows_virtual_table_explore?': 'boolean',
  'backend?': 'string',
  'disable_data_preview?': 'boolean',
  'disable_drill_to_detail?': 'boolean',
  'explore_database_id?': 'number.integer',
  'id?': 'number.integer',
  'name?': 'string',
}).configure({ ref: 'Database' })

export type Database = typeof DatabaseSchema.infer

export const DashboardDatasetSchemaSchema = type({
  'always_filter_main_dttm?': 'boolean',
  'cache_timeout?': 'number.integer',
  'chart_display_labels?': type({ '[string]': type({ '[string]': 'string' }) }).describe(
    'Display labels keyed by member chart ID, then by the raw column or metric ID that chart uses. Only charts the caller can access and labels configured for their saved dimensions and metrics are included; omitted for semantic views, when there are none, or when the caller has datasource access and already receives verbose_map.',
  ),
  'column_formats?': type({}),
  'column_names?': 'string[]',
  'column_types?': 'number.integer[]',
  'columns?': type(type({})).array(),
  'currency_code_column?': 'string',
  'database?': DatabaseSchema,
  'datasource_name?': 'string',
  'default_endpoint?': 'string',
  'edit_url?': 'string',
  'editors?': type(SubjectResponseSchema).array(),
  'fetch_values_predicate?': 'string',
  'filter_select?': 'boolean',
  'filter_select_enabled?': 'boolean',
  'granularity_sqla?': 'string[][]',
  'health_check_message?': 'string',
  'id?': 'number.integer',
  'is_sqllab_view?': 'boolean',
  'main_dttm_col?': 'string',
  'metadata_error?': type('string').describe('Validation error for this dataset only.'),
  'metrics?': type(type({})).array(),
  'name?': 'string',
  'normalize_columns?': 'boolean',
  'offset?': 'number.integer',
  'order_by_choices?': 'string[][]',
  'params?': 'string',
  'parent?': type({}),
  'partition_column?': 'string | null',
  'partition_filter_mapping?': type(type({})).or('null'),
  'partition_mapped_column?': 'string | null',
  'perm?': 'string',
  'schema?': 'string',
  'select_star?': 'string',
  'semantic_view_features?': 'string[]',
  'sql?': 'string',
  'supports_drill_to_detail?': 'boolean',
  'supports_samples?': 'boolean',
  'table_name?': 'string',
  'template_params?': 'string',
  'time_grain_sqla?': 'string[][]',
  'type?': 'string',
  'uid?': 'string',
  'verbose_map?': type({ '[string]': 'string' }),
}).configure({ ref: 'DashboardDatasetSchema' })

export type DashboardDatasetSchema = typeof DashboardDatasetSchemaSchema.infer

export const DashboardExportXlsxPostSchemaSchema = type({
  'active_data_mask?': type({ '[string]': type({}) }).describe(
    'Live dashboard filter state keyed by native filter id, each carrying an extraFormData object.',
  ),
  'mode?': type("'data' | 'images'").describe(
    "Export mode: 'data' streams each chart's tabular result (default); 'images' embeds non-table charts as rendered images and keeps table charts tabular.",
  ),
}).configure({ ref: 'DashboardExportXlsxPostSchema' })

export type DashboardExportXlsxPostSchema = typeof DashboardExportXlsxPostSchemaSchema.infer

export const DashboardExportXlsxResponseSchemaSchema = type({
  'job_id?': type('string').describe('Correlation id for the async export task'),
}).configure({ ref: 'DashboardExportXlsxResponseSchema' })

export type DashboardExportXlsxResponseSchema = typeof DashboardExportXlsxResponseSchemaSchema.infer

export const UserSchema = type({
  'first_name?': 'string',
  'id?': 'number.integer',
  'last_name?': 'string',
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const Tag1Schema = type({
  'id?': 'number.integer',
  'name?': 'string',
  'type?': '1 | 2 | 3 | 4',
}).configure({ ref: 'Tag1' })

export type Tag1 = typeof Tag1Schema.infer

export const ThemeSchema = type({
  'id?': 'number.integer',
  'json_data?': 'string',
  'theme_name?': 'string',
}).configure({ ref: 'Theme' })

export type Theme = typeof ThemeSchema.infer

export const DashboardGetResponseSchemaSchema = type({
  'certification_details?': type('string').describe('Details of the certification'),
  'certified_by?': type('string').describe('Person or group that has certified this dashboard'),
  'changed_by?': UserSchema,
  'changed_by_name?': 'string',
  'changed_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'changed_on_delta_humanized?': 'string',
  'charts?': type(
    type('string').describe(
      "The names of the dashboard's charts. Names are used for legacy reasons.",
    ),
  ).array(),
  'created_by?': UserSchema,
  'created_on_delta_humanized?': 'string',
  'css?': type('string').describe('Override CSS for the dashboard.'),
  'custom_tags?': type(Tag1Schema).array(),
  'dashboard_title?': type('string').describe('A title for the dashboard.'),
  'description?': 'string | null',
  'editors?': type(SubjectResponseSchema).array(),
  'id?': 'number.integer',
  'is_managed_externally?': 'boolean | null',
  'json_metadata?': type('string').describe(
    'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
  ),
  'localized_title?': type('string | null').describe(
    "The dashboard title resolved for the viewer's locale (read-only). Falls back to dashboard_title when no translation applies.",
  ),
  'position_json?': type('string').describe(
    'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
  ),
  'published?': 'boolean',
  'slug?': 'string',
  'tags?': type(Tag1Schema).array(),
  'theme?': type(ThemeSchema).or('null'),
  'thumbnail_url?': 'string | null',
  'url?': 'string',
  'uuid?': 'string.uuid | null',
  'viewers?': type(SubjectResponseSchema).array(),
}).configure({ ref: 'DashboardGetResponseSchema' })

export type DashboardGetResponseSchema = typeof DashboardGetResponseSchemaSchema.infer

export const DashboardNativeFiltersConfigUpdateSchemaSchema = type({
  'deleted?': 'string[]',
  'modified?': 'unknown[]',
  'reordered?': 'string[]',
}).configure({ ref: 'DashboardNativeFiltersConfigUpdateSchema' })

export type DashboardNativeFiltersConfigUpdateSchema =
  typeof DashboardNativeFiltersConfigUpdateSchemaSchema.infer

export const DashboardPermalinkStateSchemaSchema = type({
  'activeTabs?': type(type('string | null').array())
    .or('null')
    .describe('Current active dashboard tabs'),
  'anchor?': type('string | null').describe('Optional anchor link added to url hash'),
  'chartStates?': type(type({}))
    .or('null')
    .describe('Chart-level state for stateful tables (column order, sorting, filtering)'),
  'dataMask?': type(type({})).or('null').describe('Data mask used for native filter state'),
  'urlParams?': type(type(type('unknown | null').describe('URL Parameter key-value pair')).array())
    .or('null')
    .describe('URL Parameters'),
}).configure({ ref: 'DashboardPermalinkStateSchema' })

export type DashboardPermalinkStateSchema = typeof DashboardPermalinkStateSchemaSchema.infer

export const DashboardRestApiGetSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'DashboardRestApi.get',
})

export type DashboardRestApiGet = typeof DashboardRestApiGetSchema.infer

export const DashboardRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'DashboardRestApi.get_list.User' })

export type DashboardRestApiGetListUser = typeof DashboardRestApiGetListUserSchema.infer

export const DashboardRestApiGetListUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'DashboardRestApi.get_list.User1' })

export type DashboardRestApiGetListUser1 = typeof DashboardRestApiGetListUser1Schema.infer

export const DashboardRestApiGetListSubjectSchema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'DashboardRestApi.get_list.Subject' })

export type DashboardRestApiGetListSubject = typeof DashboardRestApiGetListSubjectSchema.infer

export const DashboardRestApiGetListTagSchema = type({
  'id?': 'number.integer',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'type?': '1 | 2 | 3 | 4',
}).configure({ ref: 'DashboardRestApi.get_list.Tag' })

export type DashboardRestApiGetListTag = typeof DashboardRestApiGetListTagSchema.infer

export const DashboardRestApiGetListSubject1Schema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'DashboardRestApi.get_list.Subject1' })

export type DashboardRestApiGetListSubject1 = typeof DashboardRestApiGetListSubject1Schema.infer

export const DashboardRestApiGetListSchema = type({
  'certification_details?': 'string | null',
  'certified_by?': 'string | null',
  'changed_by?': DashboardRestApiGetListUserSchema,
  'changed_by_name?': 'unknown',
  'changed_on_delta_humanized?': 'unknown',
  'changed_on_utc?': 'unknown',
  'created_by?': DashboardRestApiGetListUser1Schema,
  'created_on_delta_humanized?': 'unknown',
  'dashboard_title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  'description?': 'string | null',
  'editors?': type(DashboardRestApiGetListSubjectSchema).array(),
  'id?': 'number.integer',
  'is_managed_externally?': 'boolean',
  'localized_title?': 'unknown',
  'published?': 'boolean | null',
  'slug?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'status?': 'unknown',
  'tags?': type(DashboardRestApiGetListTagSchema).array(),
  'url?': 'unknown',
  'uuid?': 'string.uuid | null',
  'viewers?': type(DashboardRestApiGetListSubject1Schema).array(),
}).configure({ ref: 'DashboardRestApi.get_list' })

export type DashboardRestApiGetList = typeof DashboardRestApiGetListSchema.infer

export const DashboardRestApiPostSchema = type({
  'certification_details?': type('string | null').describe('Details of the certification'),
  'certified_by?': type('string | null').describe(
    'Person or group that has certified this dashboard',
  ),
  'css?': type('string').describe('Override CSS for the dashboard.'),
  'dashboard_title?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  )
    .or('null')
    .describe('A title for the dashboard.'),
  'description?': type('string | null').describe('A description for the dashboard.'),
  'editors?': type(
    type(type('number.integer').describe('Subject ID, not a user ID.'))
      .or(
        type({
          id: 'number.integer >= 1',
          type: "'user' | 'role' | 'group' | 'subject'",
          '+': 'reject',
        }),
      )
      .describe('Subject IDs or explicit principal references that can alter the dashboard.'),
  ).array(),
  'external_url?': 'string | null',
  'is_managed_externally?': 'boolean | null',
  'json_metadata?': type('string').describe(
    'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
  ),
  'position_json?': type('string').describe(
    'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
  ),
  'published?': type('boolean').describe(
    'Determines whether or not this dashboard is visible in the list of all dashboards.',
  ),
  'slug?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe('Unique identifying part for the web address of the dashboard.'),
  'theme_id?': type('number.integer | null').describe('Theme ID for the dashboard'),
  'uuid?': 'string.uuid | null',
  'viewers?': type(
    type(type('number.integer').describe('Subject ID, not a user ID.'))
      .or(
        type({
          id: 'number.integer >= 1',
          type: "'user' | 'role' | 'group' | 'subject'",
          '+': 'reject',
        }),
      )
      .describe('Subject IDs or explicit principal references that can view the dashboard.'),
  ).array(),
}).configure({ ref: 'DashboardRestApi.post' })

export type DashboardRestApiPost = typeof DashboardRestApiPostSchema.infer

export const DashboardRestApiPutSchema = type({
  'certification_details?': type('string | null').describe('Details of the certification'),
  'certified_by?': type('string | null').describe(
    'Person or group that has certified this dashboard',
  ),
  'css?': type('string | null').describe('Override CSS for the dashboard.'),
  'dashboard_title?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  )
    .or('null')
    .describe('A title for the dashboard.'),
  'description?': type('string | null').describe('A description for the dashboard.'),
  'editors?': type(
    type(
      type(type('number.integer').describe('Subject ID, not a user ID.')).or(
        type({
          id: 'number.integer >= 1',
          type: "'user' | 'role' | 'group' | 'subject'",
          '+': 'reject',
        }),
      ),
    )
      .or('null')
      .describe('Subject IDs or explicit principal references that can alter the dashboard.'),
  ).array(),
  'external_url?': 'string | null',
  'is_managed_externally?': 'boolean | null',
  'json_metadata?': type('string | null').describe(
    'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
  ),
  'position_json?': type('string | null').describe(
    'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
  ),
  'published?': type('boolean | null').describe(
    'Determines whether or not this dashboard is visible in the list of all dashboards.',
  ),
  'slug?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe('Unique identifying part for the web address of the dashboard.'),
  'tags?': type(
    type('number.integer | null').describe('Tags to be associated with the dashboard'),
  ).array(),
  'theme_id?': type('number.integer | null').describe('Theme ID for the dashboard'),
  'uuid?': 'string.uuid | null',
  'viewers?': type(
    type(
      type(type('number.integer').describe('Subject ID, not a user ID.')).or(
        type({
          id: 'number.integer >= 1',
          type: "'user' | 'role' | 'group' | 'subject'",
          '+': 'reject',
        }),
      ),
    )
      .or('null')
      .describe('Subject IDs or explicit principal references that can view the dashboard.'),
  ).array(),
}).configure({ ref: 'DashboardRestApi.put' })

export type DashboardRestApiPut = typeof DashboardRestApiPutSchema.infer

export const DashboardScreenshotPostSchemaSchema = type({
  'activeTabs?': type('string[]').describe('A list representing active tabs.'),
  'anchor?': type('string').describe('A string representing the anchor.'),
  'dataMask?': type({ '[string]': 'unknown' }).describe('An object representing the data mask.'),
  'urlParams?': type('unknown[]').describe('A list of tuples, each containing two strings.'),
}).configure({ ref: 'DashboardScreenshotPostSchema' })

export type DashboardScreenshotPostSchema = typeof DashboardScreenshotPostSchemaSchema.infer

export const Database1Schema = type({ 'database_name?': 'string' }).configure({ ref: 'Database1' })

export type Database1 = typeof Database1Schema.infer

export const EncryptedExtraExpirationSchema = type({
  'expired?': type('boolean').describe('Whether the stored JWT has expired'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the stored JWT expires, from its exp claim, in UTC'),
}).configure({ ref: 'EncryptedExtraExpiration' })

export type EncryptedExtraExpiration = typeof EncryptedExtraExpirationSchema.infer

export const IdentifierQuoteSchema = type({
  'end?': type('string').describe('Character that closes a quoted identifier'),
  'escape_by_doubling?': type('boolean').describe(
    "Whether an embedded closing-quote character is escaped by doubling it (True) or with a backslash escape (False, e.g. BigQuery's GoogleSQL backtick identifiers)",
  ),
  'start?': type('string').describe('Character that opens a quoted identifier'),
}).configure({ ref: 'IdentifierQuote' })

export type IdentifierQuote = typeof IdentifierQuoteSchema.infer

export const EngineInformationSchema = type({
  'disable_ssh_tunneling?': type('boolean').describe('SSH tunnel is not available to the database'),
  'encrypted_extra_expirations?': type({ '[string]': EncryptedExtraExpirationSchema }).describe(
    'On `/connection` only: JSONPath of each stored sensitive encrypted_extra field holding a JWT with an exp claim, and when it expires. The signature is not verified.',
  ),
  'encrypted_extra_sensitive_fields?': type({ '[string]': 'string' }).describe(
    "JSONPath of each sensitive encrypted_extra field and its label. On the database GET and on `available`: the engine's declared patterns. On `/connection`: the fields present in the stored encrypted_extra.",
  ),
  'identifier_quote?': IdentifierQuoteSchema.describe(
    'Characters used to quote identifiers for this dialect',
  ),
  'oauth2_enabled?': type('boolean').describe(
    'OAuth2 authentication is enabled on this connection',
  ),
  'partition_value_transform_default?': type('string | null').describe(
    'Default partition value transform the dataset editor offers, or null for none',
  ),
  'supports_dynamic_catalog?': type('boolean').describe(
    'The database supports multiple catalogs in a single connection',
  ),
  'supports_file_upload?': type('boolean').describe('Users can upload files to the database'),
  'supports_oauth2?': type('boolean').describe('The database supports OAuth2'),
  'supports_offset?': type('boolean').describe(
    'The database supports OFFSET in SQL queries. Engines like Elasticsearch SQL return False.',
  ),
  'supports_partition_filter_mapping?': type('boolean').describe(
    "The dataset editor offers partition filter mapping on this database's datasets",
  ),
  'supports_schemas?': type('boolean').describe('The database uses schemas to organize tables'),
}).configure({ ref: 'EngineInformation' })

export type EngineInformation = typeof EngineInformationSchema.infer

export const DatabaseSSHTunnelSchema = type({
  'id?': type('number.integer | null').describe('SSH Tunnel ID (for updates)'),
  'password?': 'string',
  'private_key?': 'string',
  'private_key_password?': 'string',
  'server_address?': type('string')
    .and(/^[A-Za-z0-9._:\-\[\]]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'server_host_key?': type('string | null').describe(
    "Expected SSH server host key in authorized-key form (e.g. 'ssh-ed25519 AAAA...'). When set, the server's host key is verified against it before the tunnel is opened.",
  ),
  'server_port?': 'number.integer',
  'username?': 'string',
}).configure({ ref: 'DatabaseSSHTunnel' })

export type DatabaseSSHTunnel = typeof DatabaseSSHTunnelSchema.infer

export const DatabaseConnectionSchemaSchema = type({
  'allow_ctas?': type('boolean').describe('Allow CREATE TABLE AS option in SQL Lab'),
  'allow_cvas?': type('boolean').describe('Allow CREATE VIEW AS option in SQL Lab'),
  'allow_dml?': type('boolean').describe(
    'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
  ),
  'allow_file_upload?': type('boolean').describe(
    'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
  ),
  'allow_run_async?': type('boolean').describe(
    'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
  ),
  'backend?': type('string | null').describe('SQLAlchemy engine to use'),
  'cache_timeout?': type('number.integer >= -1 | null').describe(
    'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
  ),
  'configuration_method?': type('string').describe(
    'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
  ),
  'database_name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('A database name to identify this connection.'),
  'driver?': type('string | null').describe('SQLAlchemy driver to use'),
  'engine_information?': EngineInformationSchema,
  'expose_in_sqllab?': type('boolean').describe('Expose this database to SQLLab'),
  'extra?': type('string').describe(
    '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
  ),
  'force_ctas_schema?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe(
      'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    ),
  'id?': type('number.integer').describe('Database ID (for updates)'),
  'impersonate_user?': type('boolean').describe(
    'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
  ),
  'is_managed_externally?': 'boolean | null',
  'masked_encrypted_extra?': type('string | null').describe(
    '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
  ),
  'parameters?': type({ '[string]': 'unknown' }).describe(
    'DB-specific parameters for configuration',
  ),
  'parameters_schema?': type({ '[string]': 'unknown' }).describe(
    'JSONSchema for configuring the database by parameters instead of SQLAlchemy URI',
  ),
  'server_cert?': type('string | null').describe(
    '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
  ),
  'sqlalchemy_uri?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    ),
  'ssh_tunnel?': type(DatabaseSSHTunnelSchema).or('null'),
  'uuid?': 'string',
}).configure({ ref: 'DatabaseConnectionSchema' })

export type DatabaseConnectionSchema = typeof DatabaseConnectionSchemaSchema.infer

export const DatabaseFunctionNamesResponseSchema = type({
  'function_names?': 'string[]',
}).configure({ ref: 'DatabaseFunctionNamesResponse' })

export type DatabaseFunctionNamesResponse = typeof DatabaseFunctionNamesResponseSchema.infer

export const DatabaseOAuth2TokensDeleteSchemaSchema = type({
  token_ids: type('number.integer >= 1[]').and(type('1 <= unknown[] <= 100')),
}).configure({ ref: 'DatabaseOAuth2TokensDeleteSchema' })

export type DatabaseOAuth2TokensDeleteSchema = typeof DatabaseOAuth2TokensDeleteSchemaSchema.infer

export const DatabaseOAuth2TokensRestApiGetSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'DatabaseOAuth2TokensRestApi.get',
})

export type DatabaseOAuth2TokensRestApiGet = typeof DatabaseOAuth2TokensRestApiGetSchema.infer

export const DatabaseOAuth2TokensRestApiGetListUserSchema = type({
  email: type('string').narrow(
    (data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'),
  ),
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
}).configure({ ref: 'DatabaseOAuth2TokensRestApi.get_list.User' })

export type DatabaseOAuth2TokensRestApiGetListUser =
  typeof DatabaseOAuth2TokensRestApiGetListUserSchema.infer

export const DatabaseOAuth2TokensRestApiGetListSchema = type({
  'access_token_expiration?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer',
  user: DatabaseOAuth2TokensRestApiGetListUserSchema,
}).configure({ ref: 'DatabaseOAuth2TokensRestApi.get_list' })

export type DatabaseOAuth2TokensRestApiGetList =
  typeof DatabaseOAuth2TokensRestApiGetListSchema.infer

export const DatabaseOAuth2TokensRestApiPostSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'DatabaseOAuth2TokensRestApi.post',
})

export type DatabaseOAuth2TokensRestApiPost = typeof DatabaseOAuth2TokensRestApiPostSchema.infer

export const DatabaseOAuth2TokensRestApiPutSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'DatabaseOAuth2TokensRestApi.put',
})

export type DatabaseOAuth2TokensRestApiPut = typeof DatabaseOAuth2TokensRestApiPutSchema.infer

export const DatabaseRelatedChartSchema = type({
  'id?': 'number.integer',
  'slice_name?': 'string',
  'viz_type?': 'string',
}).configure({ ref: 'DatabaseRelatedChart' })

export type DatabaseRelatedChart = typeof DatabaseRelatedChartSchema.infer

export const DatabaseRelatedChartsSchema = type({
  'count?': type('number.integer').describe('Chart count'),
  'result?': type(DatabaseRelatedChartSchema).array().describe('A list of dashboards'),
}).configure({ ref: 'DatabaseRelatedCharts' })

export type DatabaseRelatedCharts = typeof DatabaseRelatedChartsSchema.infer

export const DatabaseRelatedDashboardSchema = type({
  'id?': 'number.integer',
  'json_metadata?': type({}),
  'slug?': 'string',
  'title?': 'string',
}).configure({ ref: 'DatabaseRelatedDashboard' })

export type DatabaseRelatedDashboard = typeof DatabaseRelatedDashboardSchema.infer

export const DatabaseRelatedDashboardsSchema = type({
  'count?': type('number.integer').describe('Dashboard count'),
  'result?': type(DatabaseRelatedDashboardSchema).array().describe('A list of dashboards'),
}).configure({ ref: 'DatabaseRelatedDashboards' })

export type DatabaseRelatedDashboards = typeof DatabaseRelatedDashboardsSchema.infer

export const DatabaseRelatedDatasetSchema = type({
  'id?': 'number.integer',
  'schema?': 'string',
  'table_name?': 'string',
}).configure({ ref: 'DatabaseRelatedDataset' })

export type DatabaseRelatedDataset = typeof DatabaseRelatedDatasetSchema.infer

export const DatabaseRelatedDatasetsSchema = type({
  'count?': type('number.integer').describe('Dataset count'),
  'result?': type(DatabaseRelatedDatasetSchema).array().describe('A list of datasets'),
}).configure({ ref: 'DatabaseRelatedDatasets' })

export type DatabaseRelatedDatasets = typeof DatabaseRelatedDatasetsSchema.infer

export const DatabaseRelatedObjectsResponseSchema = type({
  'charts?': DatabaseRelatedChartsSchema,
  'dashboards?': DatabaseRelatedDashboardsSchema,
  'datasets?': DatabaseRelatedDatasetsSchema,
}).configure({ ref: 'DatabaseRelatedObjectsResponse' })

export type DatabaseRelatedObjectsResponse = typeof DatabaseRelatedObjectsResponseSchema.infer

export const DatabaseRestApiGetSchema = type({
  'allow_ctas?': 'boolean | null',
  'allow_cvas?': 'boolean | null',
  'allow_dml?': 'boolean | null',
  'allow_file_upload?': 'boolean | null',
  'allow_run_async?': 'boolean | null',
  'backend?': 'unknown',
  'cache_timeout?': 'number.integer | null',
  'configuration_method?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'driver?': 'unknown',
  'engine_information?': 'unknown',
  'expose_in_sqllab?': 'boolean | null',
  'force_ctas_schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer',
  'impersonate_user?': 'boolean | null',
  'is_managed_externally?': 'boolean',
  'uuid?': 'string.uuid | null',
}).configure({ ref: 'DatabaseRestApi.get' })

export type DatabaseRestApiGet = typeof DatabaseRestApiGetSchema.infer

export const DatabaseRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'DatabaseRestApi.get_list.User' })

export type DatabaseRestApiGetListUser = typeof DatabaseRestApiGetListUserSchema.infer

export const DatabaseRestApiGetListUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'DatabaseRestApi.get_list.User1' })

export type DatabaseRestApiGetListUser1 = typeof DatabaseRestApiGetListUser1Schema.infer

export const DatabaseRestApiGetListSchema = type({
  'allow_ctas?': 'boolean | null',
  'allow_cvas?': 'boolean | null',
  'allow_dml?': 'boolean | null',
  'allow_file_upload?': 'boolean | null',
  'allow_multi_catalog?': 'unknown',
  'allow_run_async?': 'boolean | null',
  'allows_cost_estimate?': 'unknown',
  'allows_subquery?': 'unknown',
  'allows_virtual_table_explore?': 'unknown',
  'backend?': 'unknown',
  'changed_by?': DatabaseRestApiGetListUserSchema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'changed_on_delta_humanized?': 'unknown',
  'configuration_method?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'created_by?': DatabaseRestApiGetListUser1Schema,
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'disable_data_preview?': 'unknown',
  'disable_drill_to_detail?': 'unknown',
  'engine_information?': 'unknown',
  'explore_database_id?': 'unknown',
  'expose_in_sqllab?': 'boolean | null',
  'extra?': 'string | null',
  'force_ctas_schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer',
  'uuid?': 'string.uuid | null',
}).configure({ ref: 'DatabaseRestApi.get_list' })

export type DatabaseRestApiGetList = typeof DatabaseRestApiGetListSchema.infer

export const DatabaseRestApiPostSchema = type({
  'allow_ctas?': type('boolean').describe('Allow CREATE TABLE AS option in SQL Lab'),
  'allow_cvas?': type('boolean').describe('Allow CREATE VIEW AS option in SQL Lab'),
  'allow_dml?': type('boolean').describe(
    'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
  ),
  'allow_file_upload?': type('boolean').describe(
    'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
  ),
  'allow_run_async?': type('boolean').describe(
    'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
  ),
  'cache_timeout?': type('number.integer >= -1 | null').describe(
    'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
  ),
  'configuration_method?': type("'sqlalchemy_form' | 'dynamic_form'").describe(
    'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
  ),
  database_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('A database name to identify this connection.'),
  'driver?': type('string | null').describe('SQLAlchemy driver to use'),
  'engine?': type('string | null').describe('SQLAlchemy engine to use'),
  'expose_in_sqllab?': type('boolean').describe('Expose this database to SQLLab'),
  'external_url?': 'string | null',
  'extra?': type('string').describe(
    '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
  ),
  'force_ctas_schema?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe(
      'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    ),
  'impersonate_user?': type('boolean').describe(
    'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
  ),
  'is_managed_externally?': 'boolean | null',
  'masked_encrypted_extra?': type('string | null').describe(
    '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
  ),
  'parameters?': type({ '[string]': 'unknown' }).describe(
    'DB-specific parameters for configuration',
  ),
  'server_cert?': type('string | null').describe(
    '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
  ),
  'sqlalchemy_uri?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    ),
  'ssh_tunnel?': type(DatabaseSSHTunnelSchema).or('null'),
  'uuid?': 'string',
}).configure({ ref: 'DatabaseRestApi.post' })

export type DatabaseRestApiPost = typeof DatabaseRestApiPostSchema.infer

export const DatabaseRestApiPutSchema = type({
  'allow_ctas?': type('boolean').describe('Allow CREATE TABLE AS option in SQL Lab'),
  'allow_cvas?': type('boolean').describe('Allow CREATE VIEW AS option in SQL Lab'),
  'allow_dml?': type('boolean').describe(
    'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
  ),
  'allow_file_upload?': type('boolean').describe(
    'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
  ),
  'allow_run_async?': type('boolean').describe(
    'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
  ),
  'cache_timeout?': type('number.integer >= -1 | null').describe(
    'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
  ),
  'configuration_method?': type("'sqlalchemy_form' | 'dynamic_form'").describe(
    'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
  ),
  'database_name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('A database name to identify this connection.'),
  'driver?': type('string | null').describe('SQLAlchemy driver to use'),
  'engine?': type('string | null').describe('SQLAlchemy engine to use'),
  'expose_in_sqllab?': type('boolean').describe('Expose this database to SQLLab'),
  'external_url?': 'string | null',
  'extra?': type('string').describe(
    '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
  ),
  'force_ctas_schema?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe(
      'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    ),
  'impersonate_user?': type('boolean').describe(
    'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
  ),
  'is_managed_externally?': 'boolean | null',
  'masked_encrypted_extra?': type('string | null').describe(
    '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
  ),
  'parameters?': type({ '[string]': 'unknown' }).describe(
    'DB-specific parameters for configuration',
  ),
  'server_cert?': type('string | null').describe(
    '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
  ),
  'sqlalchemy_uri?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    ),
  'ssh_tunnel?': type(DatabaseSSHTunnelSchema).or('null'),
  'uuid?': 'string',
}).configure({ ref: 'DatabaseRestApi.put' })

export type DatabaseRestApiPut = typeof DatabaseRestApiPutSchema.infer

export const DatabaseSSHTunnelValidationSchema = type({
  'id?': type('number.integer | null').describe('SSH Tunnel ID (for updates)'),
  'password?': 'string | null',
  'private_key?': 'string | null',
  'private_key_password?': 'string | null',
  'server_address?': 'string | null',
  'server_host_key?': 'string | null',
  'server_port?': 'number.integer | null',
  'username?': 'string | null',
}).configure({ ref: 'DatabaseSSHTunnelValidation' })

export type DatabaseSSHTunnelValidation = typeof DatabaseSSHTunnelValidationSchema.infer

export const DatabaseSchemaAccessForFileUploadResponseSchema = type({
  'schemas?': type('string[]').describe(
    'The list of schemas allowed for the database to upload information',
  ),
}).configure({ ref: 'DatabaseSchemaAccessForFileUploadResponse' })

export type DatabaseSchemaAccessForFileUploadResponse =
  typeof DatabaseSchemaAccessForFileUploadResponseSchema.infer

export const DatabaseTablesResponseSchema = type({
  'extra?': type({}).describe('Extra data used to specify column metadata'),
  'type?': type('string').describe('table or view'),
  'value?': type('string').describe('The table or view name'),
}).configure({ ref: 'DatabaseTablesResponse' })

export type DatabaseTablesResponse = typeof DatabaseTablesResponseSchema.infer

export const DatabaseTestConnectionSchemaSchema = type({
  'configuration_method?': type("'sqlalchemy_form' | 'dynamic_form'").describe(
    'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
  ),
  'database_name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('A database name to identify this connection.'),
  'driver?': type('string | null').describe('SQLAlchemy driver to use'),
  'engine?': type('string | null').describe('SQLAlchemy engine to use'),
  'extra?': type('string').describe(
    '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
  ),
  'impersonate_user?': type('boolean').describe(
    'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
  ),
  'masked_encrypted_extra?': type('string | null').describe(
    '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
  ),
  'parameters?': type({ '[string]': 'unknown' }).describe(
    'DB-specific parameters for configuration',
  ),
  'server_cert?': type('string | null').describe(
    '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
  ),
  'sqlalchemy_uri?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    ),
  'ssh_tunnel?': type(DatabaseSSHTunnelSchema).or('null'),
}).configure({ ref: 'DatabaseTestConnectionSchema' })

export type DatabaseTestConnectionSchema = typeof DatabaseTestConnectionSchemaSchema.infer

export const DatabaseValidateParametersSchemaSchema = type({
  'catalog?': type({ '[string]': 'unknown | null' }).describe(
    'Gsheets specific column for managing label to sheet urls',
  ),
  configuration_method: type("'sqlalchemy_form' | 'dynamic_form'").describe(
    'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
  ),
  'database_name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('A database name to identify this connection.'),
  'driver?': type('string | null').describe('SQLAlchemy driver to use'),
  engine: type('string').describe('SQLAlchemy engine to use'),
  'extra?': type('string').describe(
    '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
  ),
  'id?': type('number.integer | null').describe('Database ID (for updates)'),
  'impersonate_user?': type('boolean').describe(
    'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
  ),
  'masked_encrypted_extra?': type('string | null').describe(
    '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
  ),
  'parameters?': type({ '[string]': 'unknown | null' }).describe(
    'DB-specific parameters for configuration',
  ),
  'server_cert?': type('string | null').describe(
    '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
  ),
  'ssh_tunnel?': type(DatabaseSSHTunnelValidationSchema).or('null'),
}).configure({ ref: 'DatabaseValidateParametersSchema' })

export type DatabaseValidateParametersSchema = typeof DatabaseValidateParametersSchemaSchema.infer

export const RlsRoleSchema = type({
  'id?': type('number.integer').describe('Role ID.'),
  'name?': type('string').describe('Role name.'),
}).configure({ ref: 'RlsRole' })

export type RlsRole = typeof RlsRoleSchema.infer

export const RlsFilterSchema = type({
  'clause?': type('string | null').describe('RLS filter clause.'),
  'filter_type?': type('string | null').describe('RLS filter type.'),
  'group_key?': type('string | null').describe('RLS filter group key.'),
  'id?': type('number.integer').describe('RLS filter ID.'),
  'inherited?': type('boolean').describe(
    'If the filter is inherited from underlying physical tables.',
  ),
  'name?': type('string').describe('RLS filter name.'),
  'roles?': type(RlsRoleSchema).array().describe('Roles associated with the RLS filter.'),
}).configure({ ref: 'RlsFilter' })

export type RlsFilter = typeof RlsFilterSchema.infer

export const DatasetSchema = type({
  'cache_timeout?': type('number.integer').describe(
    'Duration (in seconds) of the caching timeout for this dataset.',
  ),
  'column_formats?': type({}).describe('Column formats.'),
  'columns?': type(type({})).array().describe('Columns metadata.'),
  'database?': type({}).describe('Database associated with the dataset.'),
  'datasource_name?': type('string').describe('Dataset name.'),
  'default_endpoint?': type('string').describe('Default endpoint for the dataset.'),
  'description?': type('string').describe('Dataset description.'),
  'edit_url?': type('string').describe('The URL for editing the dataset.'),
  'editors?': type(SubjectResponseSchema).array().describe('List of editors'),
  'extra?': type({}).describe('JSON string containing extra configuration elements.'),
  'fetch_values_predicate?': type('string').describe(
    'Predicate used when fetching values from the dataset.',
  ),
  'filter_select?': type('boolean').describe('SELECT filter applied to the dataset.'),
  'filter_select_enabled?': type('boolean').describe('If the SELECT filter is enabled.'),
  'granularity_sqla?': type(type(type({})).array())
    .array()
    .describe(
      'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
    ),
  'health_check_message?': type('string').describe('Health check message.'),
  'id?': type('number.integer').describe('Dataset ID.'),
  'is_sqllab_view?': type('boolean').describe('If the dataset is a SQL Lab view.'),
  'main_dttm_col?': type('string').describe('The main temporal column.'),
  'metrics?': type(type({})).array().describe('Dataset metrics.'),
  'name?': type('string').describe('Dataset name.'),
  'offset?': type('number.integer').describe('Dataset offset.'),
  'order_by_choices?': type('string[][]').describe('List of order by columns.'),
  'params?': type({}).describe('Extra params for the dataset.'),
  'perm?': type('string').describe('Permission expression.'),
  'rls_filters?': type(RlsFilterSchema)
    .array()
    .describe('Row-level security filters applied to this dataset.'),
  'schema?': type('string').describe('Dataset schema.'),
  'select_star?': type('string').describe('Select all clause.'),
  'sql?': type('string').describe('A SQL statement that defines the dataset.'),
  'table_name?': type('string').describe('The name of the table associated with the dataset.'),
  'template_params?': type({}).describe('Table template params.'),
  'time_grain_sqla?': type('string[][]').describe(
    'List of temporal granularities supported by the dataset.',
  ),
  'type?': type('string').describe('Dataset type.'),
  'uid?': type('string').describe('Dataset unique identifier.'),
  'verbose_map?': type({}).describe('Mapping from raw name to verbose name.'),
}).configure({ ref: 'Dataset' })

export type Dataset = typeof DatasetSchema.infer

export const DatasetCacheWarmUpRequestSchemaSchema = type({
  'dashboard_id?': type('number.integer').describe(
    'The ID of the dashboard to get filters for when warming cache',
  ),
  db_name: type('string').describe('The name of the database where the table is located'),
  'extra_filters?': type('string').describe('Extra filters to apply when warming up cache'),
  table_name: type('string').describe('The name of the table to warm up cache for'),
}).configure({ ref: 'DatasetCacheWarmUpRequestSchema' })

export type DatasetCacheWarmUpRequestSchema = typeof DatasetCacheWarmUpRequestSchemaSchema.infer

export const DatasetCacheWarmUpResponseSingleSchema = type({
  'chart_id?': type('number.integer').describe('The ID of the chart the status belongs to'),
  'viz_error?': type('string').describe('Error that occurred when warming cache for chart'),
  'viz_status?': type('string').describe('Status of the underlying query for the viz'),
}).configure({ ref: 'DatasetCacheWarmUpResponseSingle' })

export type DatasetCacheWarmUpResponseSingle = typeof DatasetCacheWarmUpResponseSingleSchema.infer

export const DatasetCacheWarmUpResponseSchemaSchema = type({
  'result?': type(DatasetCacheWarmUpResponseSingleSchema)
    .array()
    .describe("A list of each chart's warmup status and errors if any"),
}).configure({ ref: 'DatasetCacheWarmUpResponseSchema' })

export type DatasetCacheWarmUpResponseSchema = typeof DatasetCacheWarmUpResponseSchemaSchema.infer

export const DatasetColumnsPutSchema = type({
  'advanced_data_type?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  'certification_details?': 'string | null',
  'certified_by?': 'string | null',
  column_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'datetime_format?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  ).or('null'),
  'description?': 'string | null',
  'expression?': 'string | null',
  'extra?': 'string | null',
  'filterable?': 'boolean',
  'groupby?': 'boolean',
  'id?': 'number.integer',
  'is_active?': 'boolean | null',
  'is_certified?': 'boolean | null',
  'is_dttm?': 'boolean | null',
  'partition_transform_is_monotonic?': 'boolean | null',
  'partition_value_transform?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe(
      "SQL expression containing a :value placeholder. Filters on this column are mirrored onto the dataset's partition column with the value passed through this transform.",
    ),
  'python_date_format?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  'type?': 'string | null',
  'uuid?': 'string.uuid | null',
  'verbose_name?': 'string | null',
  'warning_markdown?': 'string | null',
}).configure({ ref: 'DatasetColumnsPut' })

export type DatasetColumnsPut = typeof DatasetColumnsPutSchema.infer

export const DatasetColumnsRestApiGetSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'DatasetColumnsRestApi.get',
})

export type DatasetColumnsRestApiGet = typeof DatasetColumnsRestApiGetSchema.infer

export const DatasetColumnsRestApiGetListSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'DatasetColumnsRestApi.get_list',
})

export type DatasetColumnsRestApiGetList = typeof DatasetColumnsRestApiGetListSchema.infer

export const DatasetColumnsRestApiPostSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'DatasetColumnsRestApi.post',
})

export type DatasetColumnsRestApiPost = typeof DatasetColumnsRestApiPostSchema.infer

export const DatasetColumnsRestApiPutSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'DatasetColumnsRestApi.put',
})

export type DatasetColumnsRestApiPut = typeof DatasetColumnsRestApiPutSchema.infer

export const DatasetDuplicateSchemaSchema = type({
  base_model_id: 'number.integer',
  table_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
}).configure({ ref: 'DatasetDuplicateSchema' })

export type DatasetDuplicateSchema = typeof DatasetDuplicateSchemaSchema.infer

export const DatasetMetricCurrencyPutSchema = type({
  'symbol?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'symbolPosition?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
}).configure({ ref: 'DatasetMetricCurrencyPut' })

export type DatasetMetricCurrencyPut = typeof DatasetMetricCurrencyPutSchema.infer

export const DatasetMetricRestApiGetSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'DatasetMetricRestApi.get',
})

export type DatasetMetricRestApiGet = typeof DatasetMetricRestApiGetSchema.infer

export const DatasetMetricRestApiGetListSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'DatasetMetricRestApi.get_list',
})

export type DatasetMetricRestApiGetList = typeof DatasetMetricRestApiGetListSchema.infer

export const DatasetMetricRestApiPostSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'DatasetMetricRestApi.post',
})

export type DatasetMetricRestApiPost = typeof DatasetMetricRestApiPostSchema.infer

export const DatasetMetricRestApiPutSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'DatasetMetricRestApi.put',
})

export type DatasetMetricRestApiPut = typeof DatasetMetricRestApiPutSchema.infer

export const DatasetMetricsPutSchema = type({
  'certification_details?': 'string | null',
  'certified_by?': 'string | null',
  'currency?': type(DatasetMetricCurrencyPutSchema).or('null'),
  'd3format?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  ).or('null'),
  'description?': 'string | null',
  expression: 'string',
  'extra?': 'string | null',
  'id?': 'number.integer',
  'is_certified?': 'boolean | null',
  metric_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'metric_type?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  ).or('null'),
  'uuid?': 'string.uuid | null',
  'verbose_name?': 'string | null',
  'warning_markdown?': 'string | null',
  'warning_text?': 'string | null',
}).configure({ ref: 'DatasetMetricsPut' })

export type DatasetMetricsPut = typeof DatasetMetricsPutSchema.infer

export const DatasetPurgeImpactObjectSchema = type({
  archived: 'boolean',
  name: 'string',
  url: 'string | null',
  uuid: 'string.uuid',
}).configure({ ref: 'DatasetPurgeImpactObject' })

export type DatasetPurgeImpactObject = typeof DatasetPurgeImpactObjectSchema.infer

export const DatasetPurgeImpactCollectionSchema = type({
  count: 'number.integer >= 0',
  restricted_count: 'number.integer >= 0',
  result: type(DatasetPurgeImpactObjectSchema).array(),
}).configure({ ref: 'DatasetPurgeImpactCollection' })

export type DatasetPurgeImpactCollection = typeof DatasetPurgeImpactCollectionSchema.infer

export const DatasetPurgeImpactSchemaSchema = type({
  charts: DatasetPurgeImpactCollectionSchema,
  dashboards: DatasetPurgeImpactCollectionSchema,
  impact_token: 'string',
}).configure({ ref: 'DatasetPurgeImpactSchema' })

export type DatasetPurgeImpactSchema = typeof DatasetPurgeImpactSchemaSchema.infer

export const DatasetPurgeRequestSchemaSchema = type({
  confirmed_impact_token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'DatasetPurgeRequestSchema' })

export type DatasetPurgeRequestSchema = typeof DatasetPurgeRequestSchemaSchema.infer

export const DatasetRelatedChartSchema = type({
  'id?': 'number.integer',
  'slice_name?': 'string',
  'viz_type?': 'string',
}).configure({ ref: 'DatasetRelatedChart' })

export type DatasetRelatedChart = typeof DatasetRelatedChartSchema.infer

export const DatasetRelatedChartsSchema = type({
  'count?': type('number.integer').describe('Chart count'),
  'restricted_count?': type('number.integer').describe('Charts the current user cannot access'),
  'result?': type(DatasetRelatedChartSchema).array().describe('A list of dashboards'),
}).configure({ ref: 'DatasetRelatedCharts' })

export type DatasetRelatedCharts = typeof DatasetRelatedChartsSchema.infer

export const DatasetRelatedDashboardSchema = type({
  'id?': 'number.integer',
  'json_metadata?': type({}),
  'slug?': 'string',
  'title?': 'string',
}).configure({ ref: 'DatasetRelatedDashboard' })

export type DatasetRelatedDashboard = typeof DatasetRelatedDashboardSchema.infer

export const DatasetRelatedDashboardsSchema = type({
  'count?': type('number.integer').describe('Dashboard count'),
  'restricted_count?': type('number.integer').describe('Dashboards the current user cannot access'),
  'result?': type(DatasetRelatedDashboardSchema).array().describe('A list of dashboards'),
}).configure({ ref: 'DatasetRelatedDashboards' })

export type DatasetRelatedDashboards = typeof DatasetRelatedDashboardsSchema.infer

export const DatasetRelatedObjectsResponseSchema = type({
  'charts?': DatasetRelatedChartsSchema,
  'dashboards?': DatasetRelatedDashboardsSchema,
}).configure({ ref: 'DatasetRelatedObjectsResponse' })

export type DatasetRelatedObjectsResponse = typeof DatasetRelatedObjectsResponseSchema.infer

export const DatasetRestApiGetUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'DatasetRestApi.get.User1' })

export type DatasetRestApiGetUser1 = typeof DatasetRestApiGetUser1Schema.infer

export const DatasetRestApiGetTableColumnSchema = type({
  'advanced_data_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'certification_details?': 'unknown',
  'certified_by?': 'unknown',
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  column_name: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': 'string | null',
  'expression?': 'string | null',
  'extra?': 'string | null',
  'filterable?': 'boolean | null',
  'groupby?': 'boolean | null',
  'id?': 'number.integer',
  'is_active?': 'boolean | null',
  'is_certified?': 'unknown',
  'is_dttm?': 'boolean | null',
  'partition_transform_is_monotonic?': 'boolean | null',
  'partition_value_transform?': 'string | null',
  'python_date_format?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'type?': 'string | null',
  'type_generic?': 'unknown',
  'uuid?': 'string.uuid | null',
  'verbose_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  ).or('null'),
  'warning_markdown?': 'unknown',
}).configure({ ref: 'DatasetRestApi.get.TableColumn' })

export type DatasetRestApiGetTableColumn = typeof DatasetRestApiGetTableColumnSchema.infer

export const DatasetRestApiGetUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'DatasetRestApi.get.User' })

export type DatasetRestApiGetUser = typeof DatasetRestApiGetUserSchema.infer

export const DatasetRestApiGetDatabaseSchema = type({
  'allow_multi_catalog?': 'unknown',
  'backend?': 'unknown',
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'id?': 'number.integer',
  'uuid?': 'string.uuid | null',
}).configure({ ref: 'DatasetRestApi.get.Database' })

export type DatasetRestApiGetDatabase = typeof DatasetRestApiGetDatabaseSchema.infer

export const DatasetRestApiGetSubjectSchema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'DatasetRestApi.get.Subject' })

export type DatasetRestApiGetSubject = typeof DatasetRestApiGetSubjectSchema.infer

export const DatasetRestApiGetSqlMetricSchema = type({
  'certification_details?': 'unknown',
  'certified_by?': 'unknown',
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'currency?': 'unknown | null',
  'd3format?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).or('null'),
  'description?': 'string | null',
  expression: 'string',
  'extra?': 'string | null',
  'id?': 'number.integer',
  'is_certified?': 'unknown',
  metric_name: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'metric_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
    ),
  ).or('null'),
  'uuid?': 'string.uuid | null',
  'verbose_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  ).or('null'),
  'warning_markdown?': 'unknown',
  'warning_text?': 'string | null',
}).configure({ ref: 'DatasetRestApi.get.SqlMetric' })

export type DatasetRestApiGetSqlMetric = typeof DatasetRestApiGetSqlMetricSchema.infer

export const DatasetRestApiGetSchema = type({
  'always_filter_main_dttm?': 'boolean | null',
  'cache_timeout?': 'unknown',
  'catalog?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'changed_by?': DatasetRestApiGetUser1Schema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'changed_on_humanized?': 'unknown',
  'column_formats?': 'unknown',
  columns: type(DatasetRestApiGetTableColumnSchema).array(),
  'created_by?': DatasetRestApiGetUserSchema,
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'created_on_humanized?': 'unknown',
  'currency_code_column?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  database: DatasetRestApiGetDatabaseSchema,
  'datasource_name?': 'unknown',
  'datasource_type?': 'unknown',
  'default_endpoint?': 'string | null',
  'description?': 'string | null',
  'editors?': type(DatasetRestApiGetSubjectSchema).array(),
  'extra?': 'string | null',
  'fetch_values_predicate?': 'string | null',
  'filter_select_enabled?': 'boolean | null',
  'folders?': 'unknown | null',
  'granularity_sqla?': 'unknown',
  'id?': 'number.integer',
  'is_managed_externally?': 'boolean',
  'is_sqllab_view?': 'boolean | null',
  'kind?': 'unknown',
  'main_dttm_col?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  metrics: type(DatasetRestApiGetSqlMetricSchema).array(),
  'name?': 'unknown',
  'normalize_columns?': 'boolean | null',
  'offset?': 'number.integer | null',
  'order_by_choices?': 'unknown',
  'partition_column?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'partition_filter_mapping?': 'unknown',
  'partition_mapped_column?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'partition_value_transform_default?': 'unknown',
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'select_star?': 'unknown',
  'sql?': 'string | null',
  'supports_partition_filter_mapping?': 'unknown',
  table_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'template_params?': 'string | null',
  'time_grain_sqla?': 'unknown',
  'uid?': 'unknown',
  'url?': 'unknown',
  'uuid?': 'string.uuid | null',
  'verbose_map?': 'unknown',
}).configure({ ref: 'DatasetRestApi.get' })

export type DatasetRestApiGet = typeof DatasetRestApiGetSchema.infer

export const DatasetRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'DatasetRestApi.get_list.User' })

export type DatasetRestApiGetListUser = typeof DatasetRestApiGetListUserSchema.infer

export const DatasetRestApiGetListDatabaseSchema = type({
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'id?': 'number.integer',
  'uuid?': 'string.uuid | null',
}).configure({ ref: 'DatasetRestApi.get_list.Database' })

export type DatasetRestApiGetListDatabase = typeof DatasetRestApiGetListDatabaseSchema.infer

export const DatasetRestApiGetListSubjectSchema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'DatasetRestApi.get_list.Subject' })

export type DatasetRestApiGetListSubject = typeof DatasetRestApiGetListSubjectSchema.infer

export const DatasetRestApiGetListSchema = type({
  'catalog?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'changed_by?': DatasetRestApiGetListUserSchema,
  'changed_by_name?': 'unknown',
  'changed_on_delta_humanized?': 'unknown',
  'changed_on_utc?': 'unknown',
  database: DatasetRestApiGetListDatabaseSchema,
  'datasource_type?': 'unknown',
  'default_endpoint?': 'string | null',
  'description?': 'string | null',
  'editors?': type(DatasetRestApiGetListSubjectSchema).array(),
  'explore_url?': 'unknown',
  'extra?': 'string | null',
  'id?': 'number.integer',
  'kind?': 'unknown',
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'sql?': 'string | null',
  table_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'uuid?': 'string.uuid | null',
}).configure({ ref: 'DatasetRestApi.get_list' })

export type DatasetRestApiGetList = typeof DatasetRestApiGetListSchema.infer

export const DatasetRestApiPostSchema = type({
  'always_filter_main_dttm?': 'boolean',
  'catalog?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  ).or('null'),
  'currency_code_column?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  ).or('null'),
  database: 'number.integer',
  'editors?': type(
    type(type('number.integer').describe('Subject ID, not a user ID.')).or(
      type({
        id: 'number.integer >= 1',
        type: "'user' | 'role' | 'group' | 'subject'",
        '+': 'reject',
      }),
    ),
  ).array(),
  'external_url?': 'string | null',
  'is_managed_externally?': 'boolean | null',
  'normalize_columns?': 'boolean',
  'partition_column?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  ).or('null'),
  'partition_mapped_column?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  ).or('null'),
  'schema?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  ).or('null'),
  'sql?': 'string | null',
  table_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  'template_params?': 'string | null',
  'uuid?': 'string.uuid | null',
}).configure({ ref: 'DatasetRestApi.post' })

export type DatasetRestApiPost = typeof DatasetRestApiPostSchema.infer

export const FolderSchema = scope({
  FolderSchema: {
    'children?': 'FolderSchema[] | null',
    'description?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    ).or('null'),
    'name?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
    'type?': "'metric' | 'column' | 'folder'",
    uuid: 'string.uuid',
  },
})
  .export()
  .FolderSchema.configure({ ref: 'Folder' })

export type Folder = typeof FolderSchema.infer

export const DatasetRestApiPutSchema = type({
  'always_filter_main_dttm?': 'boolean',
  'cache_timeout?': 'number.integer | null',
  'catalog?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  ).or('null'),
  'columns?': type(DatasetColumnsPutSchema).array(),
  'currency_code_column?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  ).or('null'),
  'database_id?': 'number.integer',
  'default_endpoint?': 'string | null',
  'description?': 'string | null',
  'editors?': type(
    type(type('number.integer').describe('Subject ID, not a user ID.')).or(
      type({
        id: 'number.integer >= 1',
        type: "'user' | 'role' | 'group' | 'subject'",
        '+': 'reject',
      }),
    ),
  ).array(),
  'external_url?': 'string | null',
  'extra?': 'string | null',
  'fetch_values_predicate?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  ).or('null'),
  'filter_select_enabled?': 'boolean | null',
  'folders?': type(FolderSchema).array(),
  'is_managed_externally?': 'boolean | null',
  'is_sqllab_view?': 'boolean | null',
  'main_dttm_col?': 'string | null',
  'metrics?': type(DatasetMetricsPutSchema).array(),
  'normalize_columns?': 'boolean | null',
  'offset?': 'number.integer | null',
  'partition_column?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  ).or('null'),
  'partition_mapped_column?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  ).or('null'),
  'schema?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  'sql?': 'string | null',
  'table_name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  ).or('null'),
  'template_params?': 'string | null',
  'uuid?': 'string.uuid | null',
}).configure({ ref: 'DatasetRestApi.put' })

export type DatasetRestApiPut = typeof DatasetRestApiPutSchema.infer

export const DatasourceQueryOrderSchema = type({
  column: type('string').describe('Metric or dimension name to sort by.'),
  'descending?': type('boolean').describe('Sort this column descending.'),
}).configure({ ref: 'DatasourceQueryOrder' })

export type DatasourceQueryOrder = typeof DatasourceQueryOrderSchema.infer

export const DatasourceQuerySchemaSchema = type({
  'cache_timeout?': type('number.integer >= -1 | null').describe(
    'Seconds to cache for; -1 disables caching.',
  ),
  'dimensions?': type('unknown[]').describe('Dimension/column names to group by.'),
  'filters?': type(ChartDataFilterSchema).array().describe('Filters to apply, AND-ed together.'),
  'force?': 'boolean',
  'limit?': type('number.integer >= 1 & number.integer <= 50000 | null').describe(
    'Rows to return. Also clamped server-side by ROW_LIMIT.',
  ),
  'metrics?': type('unknown[]').describe(
    'Saved metric names, or ad-hoc metric objects (datasets only). See ChartDataAdhocMetricSchema.',
  ),
  'offset?': type('number.integer >= 0').describe('Rows to skip, for pagination.'),
  'order?': type(DatasourceQueryOrderSchema)
    .array()
    .describe('Ordering terms, applied in sequence. Each carries its own direction.'),
  'result_format?': type("'csv' | 'json' | 'xlsx' | 'arrow'").describe(
    "'json' (default) or 'arrow' for an Arrow IPC stream.",
  ),
  'semantic_selection_version?': type('string | null').describe(
    'Identity version from datasource metadata, after selecting its current metric and dimension IDs. Never infer legacy IDs.',
  ),
  'time_column?': type('string | null').describe(
    'Temporal column the time range applies to. Inferred from the datasource when omitted.',
  ),
  'time_grain?': type('string | null').describe("ISO 8601 duration, e.g. 'P1D' or 'PT1H'."),
  'time_range?': type('string | null').describe(
    "e.g. 'Last 30 days' or '2024-01-01 : 2024-12-31'.",
  ),
  'use_cache?': 'boolean',
}).configure({ ref: 'DatasourceQuerySchema' })

export type DatasourceQuerySchema = typeof DatasourceQuerySchemaSchema.infer

export const DistinctResultResponseSchema = type({
  'text?': type('string').describe('The distinct item'),
}).configure({ ref: 'DistinctResultResponse' })

export type DistinctResultResponse = typeof DistinctResultResponseSchema.infer

export const DistincResponseSchemaSchema = type({
  'count?': type('number.integer').describe('The total number of distinct values'),
  'result?': type(DistinctResultResponseSchema).array(),
}).configure({ ref: 'DistincResponseSchema' })

export type DistincResponseSchema = typeof DistincResponseSchemaSchema.infer

export const EmbeddedDashboardConfigSchema = type({ allowed_domains: 'string[]' }).configure({
  ref: 'EmbeddedDashboardConfig',
})

export type EmbeddedDashboardConfig = typeof EmbeddedDashboardConfigSchema.infer

export const User1Schema = type({
  'first_name?': 'string',
  'id?': 'number.integer',
  'last_name?': 'string',
  'username?': 'string',
}).configure({ ref: 'User1' })

export type User1 = typeof User1Schema.infer

export const EmbeddedDashboardResponseSchemaSchema = type({
  'allowed_domains?': 'string[]',
  'changed_by?': User1Schema,
  'changed_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dashboard_id?': 'string',
  'uuid?': 'string',
}).configure({ ref: 'EmbeddedDashboardResponseSchema' })

export type EmbeddedDashboardResponseSchema = typeof EmbeddedDashboardResponseSchemaSchema.infer

export const EmbeddedDashboardRestApiGetSchema = type({ 'uuid?': 'string.uuid' }).configure({
  ref: 'EmbeddedDashboardRestApi.get',
})

export type EmbeddedDashboardRestApiGet = typeof EmbeddedDashboardRestApiGetSchema.infer

export const EmbeddedDashboardRestApiGetListSchema = type({ 'uuid?': 'string.uuid' }).configure({
  ref: 'EmbeddedDashboardRestApi.get_list',
})

export type EmbeddedDashboardRestApiGetList = typeof EmbeddedDashboardRestApiGetListSchema.infer

export const EmbeddedDashboardRestApiPostSchema = type({ 'uuid?': 'string.uuid' }).configure({
  ref: 'EmbeddedDashboardRestApi.post',
})

export type EmbeddedDashboardRestApiPost = typeof EmbeddedDashboardRestApiPostSchema.infer

export const EmbeddedDashboardRestApiPutSchema = type({ 'uuid?': 'string.uuid' }).configure({
  ref: 'EmbeddedDashboardRestApi.put',
})

export type EmbeddedDashboardRestApiPut = typeof EmbeddedDashboardRestApiPutSchema.infer

export const EncryptedExtraHintSchemaSchema = type({
  'expired?': type('boolean | null').describe(
    'Whether the stored JWT has expired; null when expires_at is null',
  ),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the stored JWT expires, from its exp claim, in UTC; null when the value is not a JWT with an exp claim',
    ),
  label: type('string').describe('Human readable name of the masked field'),
  path: type('string').describe('JSONPath of the masked field'),
  'suffix?': type('string | null').describe(
    'Last characters of the stored value (of the base64 body for a PEM key), null when the value is too short to reveal any',
  ),
}).configure({ ref: 'EncryptedExtraHintSchema' })

export type EncryptedExtraHintSchema = typeof EncryptedExtraHintSchemaSchema.infer

export const EncryptedExtraHintsResponseSchemaSchema = type({
  'result?': type(EncryptedExtraHintSchemaSchema).array(),
}).configure({ ref: 'EncryptedExtraHintsResponseSchema' })

export type EncryptedExtraHintsResponseSchema = typeof EncryptedExtraHintsResponseSchemaSchema.infer

export const EstimateQueryCostSchemaSchema = type({
  'catalog?': type('string | null').describe('The database catalog'),
  database_id: type('number.integer').describe('The database id'),
  'schema?': type('string | null').describe('The database schema'),
  sql: type('string').describe('The SQL query to estimate'),
  'template_params?': type({}).describe('The SQL query template params'),
}).configure({ ref: 'EstimateQueryCostSchema' })

export type EstimateQueryCostSchema = typeof EstimateQueryCostSchemaSchema.infer

export const ExecutePayloadSchemaSchema = type({
  'catalog?': 'string | null',
  'client_id?': 'string | null',
  'ctas_method?': 'string | null',
  database_id: 'number.integer',
  'expand_data?': 'boolean | null',
  'queryLimit?': 'number.integer | null',
  'runAsync?': 'boolean | null',
  'schema?': 'string | null',
  'select_as_cta?': 'boolean | null',
  sql: 'string',
  'sql_editor_id?': 'string | null',
  'tab?': 'string | null',
  'templateParams?': 'string | null',
  'tmp_table_name?': type(type('string').and(/^([A-Za-z_][A-Za-z0-9_]*)?\Z/)).or('null'),
}).configure({ ref: 'ExecutePayloadSchema' })

export type ExecutePayloadSchema = typeof ExecutePayloadSchemaSchema.infer

export const SliceSchema = type({
  'cache_timeout?': type('number.integer').describe(
    'Duration (in seconds) of the caching timeout for this chart.',
  ),
  'certification_details?': type('string').describe('Details of the certification.'),
  'certified_by?': type('string').describe('Person or group that has certified this dashboard.'),
  'changed_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the last modification.'),
  'changed_on_humanized?': type('string').describe(
    'Timestamp of the last modification in human readable form.',
  ),
  'datasource?': type('string').describe('Datasource identifier.'),
  'description?': type('string').describe('Slice description.'),
  'description_markeddown?': type('string').describe(
    'Sanitized HTML version of the chart description.',
  ),
  'edit_url?': type('string').describe('The URL for editing the slice.'),
  'editors?': type(SubjectResponseSchema).array().describe('List of editors'),
  'form_data?': type({}).describe('Form data associated with the slice.'),
  'is_managed_externally?': type('boolean').describe('If the chart is managed outside externally.'),
  'localized_name?': type('string | null').describe(
    "The slice name resolved for the viewer's locale (read-only). Falls back to slice_name when no translation applies.",
  ),
  'modified?': type('string').describe('Last modification in human readable form.'),
  'query_context?': type({}).describe('The context associated with the query.'),
  'slice_id?': type('number.integer').describe('The slice ID.'),
  'slice_name?': type('string').describe('The slice name.'),
  'slice_url?': type('string').describe('The slice URL.'),
}).configure({ ref: 'Slice' })

export type Slice = typeof SliceSchema.infer

export const ExploreContextSchemaSchema = type({
  'dataset?': DatasetSchema,
  'form_data?': type({}).describe(
    "Form data from the Explore controls used to form the chart's data query.",
  ),
  'message?': type('string').describe('Any message related to the processed request.'),
  'slice?': SliceSchema,
}).configure({ ref: 'ExploreContextSchema' })

export type ExploreContextSchema = typeof ExploreContextSchemaSchema.infer

export const ExplorePermalinkStateSchemaSchema = type({
  'chartState?': type(type({}))
    .or('null')
    .describe('Chart-level state for stateful tables (column filters, sorting, column order)'),
  formData: type({}).describe('Chart form data'),
  'urlParams?': type(type(type('unknown | null').describe('URL Parameter key-value pair')).array())
    .or('null')
    .describe('URL Parameters'),
}).configure({ ref: 'ExplorePermalinkStateSchema' })

export type ExplorePermalinkStateSchema = typeof ExplorePermalinkStateSchemaSchema.infer

export const FormDataPostSchemaSchema = type({
  'chart_id?': type('number.integer').describe('The chart ID'),
  datasource_id: type('number.integer').describe('The datasource ID'),
  datasource_type: type(
    "'table' | 'dataset' | 'query' | 'saved_query' | 'view' | 'semantic_view'",
  ).describe('The datasource type'),
  form_data: type('string').describe('Any type of JSON supported text.'),
}).configure({ ref: 'FormDataPostSchema' })

export type FormDataPostSchema = typeof FormDataPostSchemaSchema.infer

export const FormDataPutSchemaSchema = type({
  'chart_id?': type('number.integer').describe('The chart ID'),
  datasource_id: type('number.integer').describe('The datasource ID'),
  datasource_type: type(
    "'table' | 'dataset' | 'query' | 'saved_query' | 'view' | 'semantic_view'",
  ).describe('The datasource type'),
  form_data: type('string').describe('Any type of JSON supported text.'),
}).configure({ ref: 'FormDataPutSchema' })

export type FormDataPutSchema = typeof FormDataPutSchemaSchema.infer

export const FormatQueryPayloadSchemaSchema = type({
  'database_id?': type('number.integer | null').describe('The database id'),
  'engine?': 'string | null',
  sql: 'string',
  'template_params?': type('string | null').describe(
    'The SQL query template params as JSON string',
  ),
}).configure({ ref: 'FormatQueryPayloadSchema' })

export type FormatQueryPayloadSchema = typeof FormatQueryPayloadSchemaSchema.infer

export const GetFavStarIdsSchemaSchema = type({
  'result?': type(ChartFavStarResponseResultSchema)
    .array()
    .describe('A list of results for each corresponding chart in the request'),
}).configure({ ref: 'GetFavStarIdsSchema' })

export type GetFavStarIdsSchema = typeof GetFavStarIdsSchemaSchema.infer

export const GetOrCreateDatasetSchemaSchema = type({
  'always_filter_main_dttm?': 'boolean',
  'catalog?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('The catalog the table belongs to'),
  database_id: type('number.integer').describe('ID of database table belongs to'),
  'normalize_columns?': 'boolean',
  'schema?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('The schema the table belongs to'),
  table_name: type('string').describe('Name of table'),
  'template_params?': type('string').describe('Template params for the table'),
}).configure({ ref: 'GetOrCreateDatasetSchema' })

export type GetOrCreateDatasetSchema = typeof GetOrCreateDatasetSchemaSchema.infer

export const GroupPostSchemaSchema = type({
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
  )
    .or('null')
    .describe('Group description'),
  'label?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  )
    .or('null')
    .describe('Group label'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Group name'),
  'roles?': type('number.integer[]').describe('Group roles'),
  'users?': type('number.integer[]').describe('Group users'),
}).configure({ ref: 'GroupPostSchema' })

export type GroupPostSchema = typeof GroupPostSchemaSchema.infer

export const GroupPutSchemaSchema = type({
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
  )
    .or('null')
    .describe('Group description'),
  'label?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  )
    .or('null')
    .describe('Group label'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Group name'),
  'roles?': type('number.integer[]').describe('Group roles'),
  'users?': type('number.integer[]').describe('Group users'),
}).configure({ ref: 'GroupPutSchema' })

export type GroupPutSchema = typeof GroupPutSchemaSchema.infer

export const ResourceSchema = type({ id: 'string', type: "'dashboard'" }).configure({
  ref: 'Resource',
})

export type Resource = typeof ResourceSchema.infer

export const RlsRuleSchema = type({
  clause: 'string',
  'dataset?': 'number.integer >= 1',
  '+': 'reject',
}).configure({ ref: 'RlsRule' })

export type RlsRule = typeof RlsRuleSchema.infer

export const User2Schema = type({
  'attributes?': type(type({ '[string]': 'unknown | null' })).or('null'),
  'first_name?': 'string',
  'last_name?': 'string',
  'username?': 'string',
}).configure({ ref: 'User2' })

export type User2 = typeof User2Schema.infer

export const GuestTokenCreateSchema = type({
  'datasets?': type('number.integer[] | null').describe(
    'Optional allowlist of dataset IDs the guest may access. When omitted all datasets linked to the embedded dashboard are accessible, preserving the default behaviour.',
  ),
  resources: type(ResourceSchema).array(),
  rls: type(RlsRuleSchema).array(),
  'user?': User2Schema,
}).configure({ ref: 'GuestTokenCreate' })

export type GuestTokenCreate = typeof GuestTokenCreateSchema.infer

export const LogRestApiGetUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
}).configure({ ref: 'LogRestApi.get.User' })

export type LogRestApiGetUser = typeof LogRestApiGetUserSchema.infer

export const LogRestApiGetSchema = type({
  'action?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  ).or('null'),
  'canvas_id?': 'number.integer | null',
  'dashboard_id?': 'number.integer | null',
  'dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'duration_ms?': 'number.integer | null',
  'json?': 'string | null',
  'referrer?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  ).or('null'),
  'slice_id?': 'number.integer | null',
  'user?': LogRestApiGetUserSchema,
  'user_id?': 'unknown | null',
}).configure({ ref: 'LogRestApi.get' })

export type LogRestApiGet = typeof LogRestApiGetSchema.infer

export const LogRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
}).configure({ ref: 'LogRestApi.get_list.User' })

export type LogRestApiGetListUser = typeof LogRestApiGetListUserSchema.infer

export const LogRestApiGetListSchema = type({
  'action?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  ).or('null'),
  'canvas_id?': 'number.integer | null',
  'dashboard_id?': 'number.integer | null',
  'dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'duration_ms?': 'number.integer | null',
  'json?': 'string | null',
  'referrer?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  ).or('null'),
  'slice_id?': 'number.integer | null',
  'user?': LogRestApiGetListUserSchema,
  'user_id?': 'unknown | null',
}).configure({ ref: 'LogRestApi.get_list' })

export type LogRestApiGetList = typeof LogRestApiGetListSchema.infer

export const LogRestApiPostSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'LogRestApi.post',
})

export type LogRestApiPost = typeof LogRestApiPostSchema.infer

export const LogRestApiPutSchema = type({
  'action?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  ).or('null'),
  'dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'json?': 'string | null',
  'user?': 'unknown | null',
}).configure({ ref: 'LogRestApi.put' })

export type LogRestApiPut = typeof LogRestApiPutSchema.infer

export const PartitionMappingPreviewSchemaSchema = type({
  'is_monotonic?': type('boolean').describe(
    'Whether the owner has declared the transform order-preserving. Range operators only mirror when they have.',
  ),
  mapped_column: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('Column whose filters would be mirrored'),
  'operator?': type("'<' | '<=' | '==' | '>' | '>=' | 'IN'").describe(
    'Filter operator being mirrored. Only operators the preview can construct are accepted: TEMPORAL_RANGE is mirrored by the query path as two bounds decomposed from a since/until pair, which this request has no way to express.',
  ),
  'partition_column?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe(
      'Candidate partition column. The editor previews a mapping before it is saved, so this overrides the stored value; omitted, the stored one is used.',
    ),
  sample_values: type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 50'))
    .describe(
      'Values to evaluate the transform at. A comparison operator takes one; IN takes the whole list.',
    ),
  'validation_partition_values?': type(
    type(type(type('string').and(/^-?[0-9]{1,19}$/)).array()).and(type('1 <= unknown[] <= 3')),
  )
    .or('null')
    .describe('One to three existing integer partition keys for explicit data validation'),
  value_transform: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('SQL expression containing a :value placeholder'),
}).configure({ ref: 'PartitionMappingPreviewSchema' })

export type PartitionMappingPreviewSchema = typeof PartitionMappingPreviewSchemaSchema.infer

export const PasswordRecoveryRequestSchemaSchema = type({
  email: type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
}).configure({ ref: 'PasswordRecoveryRequestSchema' })

export type PasswordRecoveryRequestSchema = typeof PasswordRecoveryRequestSchemaSchema.infer

export const PasswordRecoveryResetSchemaSchema = type({
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  token: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
}).configure({ ref: 'PasswordRecoveryResetSchema' })

export type PasswordRecoveryResetSchema = typeof PasswordRecoveryResetSchemaSchema.infer

export const PermissionApiGetSchema = type({
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).configure({ ref: 'PermissionApi.get' })

export type PermissionApiGet = typeof PermissionApiGetSchema.infer

export const PermissionApiGetListSchema = type({
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).configure({ ref: 'PermissionApi.get_list' })

export type PermissionApiGetList = typeof PermissionApiGetListSchema.infer

export const PermissionApiPostSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).configure({ ref: 'PermissionApi.post' })

export type PermissionApiPost = typeof PermissionApiPostSchema.infer

export const PermissionApiPutSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).configure({ ref: 'PermissionApi.put' })

export type PermissionApiPut = typeof PermissionApiPutSchema.infer

export const QueryResultSchema = type({
  'changed_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ctas?': 'boolean',
  'db?': 'string',
  'dbId?': 'number.integer',
  'endDttm?': 'number',
  'errorMessage?': 'string | null',
  'executedSql?': 'string',
  'extra?': type({}),
  'id?': 'string',
  'limit?': 'number.integer',
  'limitingFactor?': 'string',
  'progress?': 'number.integer',
  'queryId?': 'number.integer',
  'resultsKey?': 'string',
  'rows?': 'number.integer',
  'schema?': 'string',
  'serverId?': 'number.integer',
  'sql?': 'string',
  'sqlEditorId?': 'string',
  'startDttm?': 'number',
  'state?': 'string',
  'tab?': 'string',
  'tempSchema?': 'string | null',
  'tempTable?': 'string | null',
  'trackingUrl?': 'string | null',
  'user?': 'string',
  'userId?': 'number.integer',
}).configure({ ref: 'QueryResult' })

export type QueryResult = typeof QueryResultSchema.infer

export const QueryExecutionResponseSchemaSchema = type({
  'columns?': type(type({})).array(),
  'data?': type(type({})).array(),
  'expanded_columns?': type(type({})).array(),
  'query?': QueryResultSchema,
  'query_id?': 'number.integer',
  'selected_columns?': type(type({})).array(),
  'status?': 'string',
}).configure({ ref: 'QueryExecutionResponseSchema' })

export type QueryExecutionResponseSchema = typeof QueryExecutionResponseSchemaSchema.infer

export const QueryRestApiGetDatabaseSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'QueryRestApi.get.Database',
})

export type QueryRestApiGetDatabase = typeof QueryRestApiGetDatabaseSchema.infer

export const QueryRestApiGetSchema = type({
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  client_id: type('string').narrow(
    (data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'),
  ),
  database: QueryRestApiGetDatabaseSchema,
  'end_result_backend_time?': 'number | null',
  'end_time?': 'number | null',
  'error_message?': 'string | null',
  'executed_sql?': 'string | null',
  'id?': 'number.integer',
  'limit?': 'number.integer | null',
  'progress?': 'number.integer | null',
  'results_key?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
    ),
  ).or('null'),
  'rows?': 'number.integer | null',
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'select_as_cta?': 'boolean | null',
  'select_as_cta_used?': 'boolean | null',
  'select_sql?': 'string | null',
  'sql?': 'string | null',
  'sql_editor_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'start_running_time?': 'number | null',
  'start_time?': 'number | null',
  'status?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
    ),
  ).or('null'),
  'tab_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'tmp_schema_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'tmp_table_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'tracking_url?': 'unknown',
}).configure({ ref: 'QueryRestApi.get' })

export type QueryRestApiGet = typeof QueryRestApiGetSchema.infer

export const QueryRestApiGetListSchema = type({
  'changed_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'database?': Database1Schema,
  'end_time?': 'number',
  'executed_sql?': 'string',
  'id?': 'number.integer',
  'rows?': 'number.integer',
  'schema?': 'string',
  'sql?': 'string',
  'sql_tables?': 'unknown',
  'start_running_time?': 'number',
  'start_time?': 'number',
  'status?': 'string',
  'tab_name?': 'string',
  'tmp_table_name?': 'string',
  'tracking_url?': 'string',
  'user?': UserSchema,
}).configure({ ref: 'QueryRestApi.get_list' })

export type QueryRestApiGetList = typeof QueryRestApiGetListSchema.infer

export const QueryRestApiPostSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'QueryRestApi.post',
})

export type QueryRestApiPost = typeof QueryRestApiPostSchema.infer

export const QueryRestApiPutSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'QueryRestApi.put',
})

export type QueryRestApiPut = typeof QueryRestApiPutSchema.infer

export const TablesSchema = type({
  'id?': 'number.integer',
  'schema?': 'string',
  'table_name?': 'string',
}).configure({ ref: 'Tables' })

export type Tables = typeof TablesSchema.infer

export const RLSRestApiGetSchema = type({
  'clause?': type('string').describe('clause_description'),
  'description?': type('string').describe('description_description'),
  'filter_type?': type("'Regular' | 'Base'").describe('filter_type_description'),
  'group_key?': type('string').describe('group_key_description'),
  'id?': type('number.integer').describe('id_description'),
  'name?': type('string').describe('name_description'),
  'subjects?': type(SubjectResponseSchema).array(),
  'tables?': type(TablesSchema).array(),
}).configure({ ref: 'RLSRestApi.get' })

export type RLSRestApiGet = typeof RLSRestApiGetSchema.infer

export const RLSRestApiGetListSchema = type({
  'changed_by?': UserSchema,
  'changed_on_delta_humanized?': 'unknown',
  'clause?': type('string').describe('clause_description'),
  'description?': type('string').describe('description_description'),
  'filter_type?': type("'Regular' | 'Base'").describe('filter_type_description'),
  'group_key?': type('string').describe('group_key_description'),
  'id?': type('number.integer').describe('id_description'),
  'name?': type('string').describe('name_description'),
  'subjects?': type(SubjectResponseSchema).array(),
  'tables?': type(TablesSchema).array(),
}).configure({ ref: 'RLSRestApi.get_list' })

export type RLSRestApiGetList = typeof RLSRestApiGetListSchema.infer

export const RLSRestApiPostSchema = type({
  clause: type('string').describe('clause_description'),
  'description?': type('string | null').describe('description_description'),
  filter_type: type("'Regular' | 'Base'").describe('filter_type_description'),
  'group_key?': type('string | null').describe('group_key_description'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('name_description'),
  'subjects?': type('number.integer[]').describe(
    'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
  ),
  tables: type('number.integer[]').and(type('unknown[] >= 1')).describe('tables_description'),
}).configure({ ref: 'RLSRestApi.post' })

export type RLSRestApiPost = typeof RLSRestApiPostSchema.infer

export const RLSRestApiPutSchema = type({
  'clause?': type('string').describe('clause_description'),
  'description?': type('string | null').describe('description_description'),
  'filter_type?': type("'Regular' | 'Base'").describe('filter_type_description'),
  'group_key?': type('string | null').describe('group_key_description'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('name_description'),
  'subjects?': type('number.integer[]').describe(
    'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
  ),
  'tables?': type('number.integer[]').and(type('unknown[] >= 1')).describe('tables_description'),
}).configure({ ref: 'RLSRestApi.put' })

export type RLSRestApiPut = typeof RLSRestApiPutSchema.infer

export const RecentActivitySchema = type({
  'action?': type('string').describe('Action taken describing type of activity'),
  'item_title?': type('string').describe('Title of item'),
  'item_type?': type('string').describe('Type of item, e.g. slice or dashboard'),
  'item_url?': type('string').describe('URL to item'),
  'time?': type('number').describe('Time of activity, in epoch milliseconds'),
  'time_delta_humanized?': type('string').describe(
    'Human-readable description of how long ago activity took place.',
  ),
}).configure({ ref: 'RecentActivity' })

export type RecentActivity = typeof RecentActivitySchema.infer

export const RecentActivityResponseSchemaSchema = type({
  'result?': type(RecentActivitySchema).array().describe('A list of recent activity objects'),
}).configure({ ref: 'RecentActivityResponseSchema' })

export type RecentActivityResponseSchema = typeof RecentActivityResponseSchemaSchema.infer

export const RecentActivitySchemaSchema = type({
  'action?': type('string').describe('Action taken describing type of activity'),
  'item_title?': type('string').describe('Title of item'),
  'item_type?': type('string').describe('Type of item, e.g. slice or dashboard'),
  'item_url?': type('string').describe('URL to item'),
  'time?': type('number').describe('Time of activity, in epoch milliseconds'),
  'time_delta_humanized?': type('string').describe(
    'Human-readable description of how long ago activity took place.',
  ),
}).configure({ ref: 'RecentActivitySchema' })

export type RecentActivitySchema = typeof RecentActivitySchemaSchema.infer

export const RelatedResultResponseSchema = type({
  'extra?': type({}).describe('The extra metadata for related item'),
  'text?': type('string').describe('The related item string representation'),
  'value?': type('number.integer').describe('The related item identifier'),
}).configure({ ref: 'RelatedResultResponse' })

export type RelatedResultResponse = typeof RelatedResultResponseSchema.infer

export const RelatedResponseSchemaSchema = type({
  'count?': type('number.integer').describe('The total number of related values'),
  'result?': type(RelatedResultResponseSchema).array(),
}).configure({ ref: 'RelatedResponseSchema' })

export type RelatedResponseSchema = typeof RelatedResponseSchemaSchema.infer

export const ReportConfigImpactedSchemaSchema = type({
  'detail?': type('string').describe('The offending e-mail address or crontab'),
  'id?': 'number.integer',
  'name?': 'string',
  'reason?': type('string').describe("Either 'recipient' or 'frequency'"),
  'type?': 'string',
}).configure({ ref: 'ReportConfigImpactedSchema' })

export type ReportConfigImpactedSchema = typeof ReportConfigImpactedSchemaSchema.infer

export const ReportConfigurationSchemaSchema = type({
  'alert_minimum_interval?': type('number.integer >= 0 | null').describe(
    'Minimum interval between alert executions, in seconds. Values below 120 do not restrict schedules. Falls back to ALERT_MINIMUM_INTERVAL only before this setting has been saved.',
  ),
  'alerts_attach_reports?': type('boolean | null').describe(
    'Whether alerts deliver their attachment (screenshot, PDF, CSV or XLSX). When disabled, alerts only send the message and link. Falls back to the FF until a row has first been saved.',
  ),
  'allowed_email_domains?': type('string[] | null').describe(
    'E-mail domains accepted as recipients. An empty list allows any domain.',
  ),
  'date_format_in_email_subject?': type('boolean | null').describe(
    'Render strftime date placeholders in email subjects. Falls back to the DATE_FORMAT_IN_EMAIL_SUBJECT FF until first saved.',
  ),
  'limit_recipients_to_users?': type('boolean | null').describe(
    'When enabled, only e-mail addresses of existing active users are accepted as recipients.',
  ),
  'report_minimum_interval?': type('number.integer >= 0 | null').describe(
    'Minimum interval between report executions, in seconds. Values below 120 do not restrict schedules. Falls back to REPORT_MINIMUM_INTERVAL only before this setting has been saved.',
  ),
}).configure({ ref: 'ReportConfigurationSchema' })

export type ReportConfigurationSchema = typeof ReportConfigurationSchemaSchema.infer

export const ReportExecutionLogRestApiGetSchema = type({
  'end_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'error_message?': 'string | null',
  'id?': 'number.integer',
  scheduled_dttm: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  state: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'uuid?': 'string.uuid | null',
  'value?': 'number | null',
  'value_row_json?': 'string | null',
}).configure({ ref: 'ReportExecutionLogRestApi.get' })

export type ReportExecutionLogRestApiGet = typeof ReportExecutionLogRestApiGetSchema.infer

export const ReportExecutionLogRestApiGetListSchema = type({
  'end_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'error_message?': 'string | null',
  'id?': 'number.integer',
  scheduled_dttm: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  state: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'uuid?': 'string.uuid | null',
  'value?': 'number | null',
  'value_row_json?': 'string | null',
}).configure({ ref: 'ReportExecutionLogRestApi.get_list' })

export type ReportExecutionLogRestApiGetList = typeof ReportExecutionLogRestApiGetListSchema.infer

export const ReportExecutionLogRestApiPostSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'ReportExecutionLogRestApi.post',
})

export type ReportExecutionLogRestApiPost = typeof ReportExecutionLogRestApiPostSchema.infer

export const ReportExecutionLogRestApiPutSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'ReportExecutionLogRestApi.put',
})

export type ReportExecutionLogRestApiPut = typeof ReportExecutionLogRestApiPutSchema.infer

export const ReportRecipientConfigJSONSchema = type({
  'bccTarget?': 'string',
  'ccTarget?': 'string',
  'target?': 'string',
}).configure({ ref: 'ReportRecipientConfigJSON' })

export type ReportRecipientConfigJSON = typeof ReportRecipientConfigJSONSchema.infer

export const ReportRecipientSchema = type({
  'recipient_config_json?': ReportRecipientConfigJSONSchema,
  type: type("'Email' | 'Slack' | 'SlackV2' | 'Webhook' | 'Teams'").describe(
    'The recipient type, check spec for valid options',
  ),
}).configure({ ref: 'ReportRecipient' })

export type ReportRecipient = typeof ReportRecipientSchema.infer

export const ReportScheduleRestApiGetSliceSchema = type({
  'id?': 'number.integer',
  'slice_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'viz_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
}).configure({ ref: 'ReportScheduleRestApi.get.Slice' })

export type ReportScheduleRestApiGetSlice = typeof ReportScheduleRestApiGetSliceSchema.infer

export const ReportScheduleRestApiGetDashboardSchema = type({
  'dashboard_title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer',
}).configure({ ref: 'ReportScheduleRestApi.get.Dashboard' })

export type ReportScheduleRestApiGetDashboard = typeof ReportScheduleRestApiGetDashboardSchema.infer

export const ReportScheduleRestApiGetDatabaseSchema = type({
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'id?': 'number.integer',
}).configure({ ref: 'ReportScheduleRestApi.get.Database' })

export type ReportScheduleRestApiGetDatabase = typeof ReportScheduleRestApiGetDatabaseSchema.infer

export const ReportScheduleRestApiGetSubjectSchema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'ReportScheduleRestApi.get.Subject' })

export type ReportScheduleRestApiGetSubject = typeof ReportScheduleRestApiGetSubjectSchema.infer

export const ReportScheduleRestApiGetReportRecipientsSchema = type({
  'id?': 'number.integer',
  'recipient_config_json?': 'string | null',
  type: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
}).configure({ ref: 'ReportScheduleRestApi.get.ReportRecipients' })

export type ReportScheduleRestApiGetReportRecipients =
  typeof ReportScheduleRestApiGetReportRecipientsSchema.infer

export const ReportScheduleRestApiGetUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ReportScheduleRestApi.get.User' })

export type ReportScheduleRestApiGetUser = typeof ReportScheduleRestApiGetUserSchema.infer

export const ReportScheduleRestApiGetUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ReportScheduleRestApi.get.User1' })

export type ReportScheduleRestApiGetUser1 = typeof ReportScheduleRestApiGetUser1Schema.infer

export const ReportScheduleRestApiGetSchema = type({
  'active?': 'boolean | null',
  'chart?': ReportScheduleRestApiGetSliceSchema,
  'context_markdown?': 'string | null',
  'creation_method?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  crontab: type('string').narrow(
    (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
  ),
  'custom_width?': 'number.integer | null',
  'dashboard?': ReportScheduleRestApiGetDashboardSchema,
  'database?': ReportScheduleRestApiGetDatabaseSchema,
  'description?': 'string | null',
  'editors?': type(ReportScheduleRestApiGetSubjectSchema).array(),
  'email_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'extra?': 'unknown',
  'force_screenshot?': 'boolean | null',
  'grace_period?': 'number.integer | null',
  'id?': 'number.integer',
  'include_cta?': 'boolean | null',
  'last_eval_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  'last_value?': 'number | null',
  'last_value_row_json?': 'string | null',
  'log_retention?': 'number.integer | null',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  recipients: type(ReportScheduleRestApiGetReportRecipientsSchema).array(),
  'report_format?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  'retry_max_attempts?': 'number.integer',
  'retry_notify_owners?': 'boolean',
  'retry_notify_recipients?': 'boolean',
  'retry_on_failure?': 'boolean',
  'run_alert_query_as?': ReportScheduleRestApiGetUserSchema,
  'run_alert_query_as_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  'run_as?': ReportScheduleRestApiGetUser1Schema,
  'run_as_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  'send_failed_reports?': 'boolean',
  'sql?': 'string | null',
  'timezone?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  type: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'validator_config_json?': 'string | null',
  'validator_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'working_timeout?': 'number.integer | null',
}).configure({ ref: 'ReportScheduleRestApi.get' })

export type ReportScheduleRestApiGet = typeof ReportScheduleRestApiGetSchema.infer

export const ReportScheduleRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ReportScheduleRestApi.get_list.User' })

export type ReportScheduleRestApiGetListUser = typeof ReportScheduleRestApiGetListUserSchema.infer

export const ReportScheduleRestApiGetListUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ReportScheduleRestApi.get_list.User1' })

export type ReportScheduleRestApiGetListUser1 = typeof ReportScheduleRestApiGetListUser1Schema.infer

export const ReportScheduleRestApiGetListSubjectSchema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'ReportScheduleRestApi.get_list.Subject' })

export type ReportScheduleRestApiGetListSubject =
  typeof ReportScheduleRestApiGetListSubjectSchema.infer

export const ReportScheduleRestApiGetListReportRecipientsSchema = type({
  'id?': 'number.integer',
  type: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
}).configure({ ref: 'ReportScheduleRestApi.get_list.ReportRecipients' })

export type ReportScheduleRestApiGetListReportRecipients =
  typeof ReportScheduleRestApiGetListReportRecipientsSchema.infer

export const ReportScheduleRestApiGetListUser2Schema = type({ 'id?': 'number.integer' }).configure({
  ref: 'ReportScheduleRestApi.get_list.User2',
})

export type ReportScheduleRestApiGetListUser2 = typeof ReportScheduleRestApiGetListUser2Schema.infer

export const ReportScheduleRestApiGetListSchema = type({
  'active?': 'boolean | null',
  'changed_by?': ReportScheduleRestApiGetListUserSchema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'changed_on_delta_humanized?': 'unknown',
  'chart_id?': 'unknown | null',
  'created_by?': ReportScheduleRestApiGetListUser1Schema,
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'creation_method?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  crontab: type('string').narrow(
    (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
  ),
  'crontab_humanized?': 'unknown',
  'dashboard_id?': 'unknown | null',
  'description?': 'string | null',
  'editors?': type(ReportScheduleRestApiGetListSubjectSchema).array(),
  'extra?': 'unknown',
  'id?': 'number.integer',
  'last_eval_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  recipients: type(ReportScheduleRestApiGetListReportRecipientsSchema).array(),
  'report_format?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  'retry_max_attempts?': 'number.integer',
  'retry_notify_owners?': 'boolean',
  'retry_notify_recipients?': 'boolean',
  'retry_on_failure?': 'boolean',
  'run_as?': ReportScheduleRestApiGetListUser2Schema,
  'run_as_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  'send_failed_reports?': 'boolean',
  'timezone?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  type: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
}).configure({ ref: 'ReportScheduleRestApi.get_list' })

export type ReportScheduleRestApiGetList = typeof ReportScheduleRestApiGetListSchema.infer

export const ValidatorConfigJSONSchema = type({
  'op?': type("'<' | '<=' | '>' | '>=' | '==' | '!='").describe(
    'The operation to compare with a threshold to apply to the SQL output\n',
  ),
  'threshold?': 'number',
}).configure({ ref: 'ValidatorConfigJSON' })

export type ValidatorConfigJSON = typeof ValidatorConfigJSONSchema.infer

export const ReportScheduleRestApiPostSchema = type({
  'active?': 'boolean',
  'chart?': 'number.integer | null',
  'context_markdown?': type('string | null').describe('Markdown description'),
  'creation_method?': type("'charts' | 'dashboards' | 'alerts_reports'").describe(
    'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
  ),
  crontab: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
    ),
  'custom_width?': type('number.integer | null').describe(
    'Custom width of the screenshot in pixels',
  ),
  'dashboard?': 'number.integer | null',
  'database?': 'number.integer',
  'description?': type('string | null').describe(
    'Use a nice description to give context to this Alert/Report',
  ),
  'editors?': type(
    type(type('number.integer').describe('Subject ID, not a user ID.'))
      .or(
        type({
          id: 'number.integer >= 1',
          type: "'user' | 'role' | 'group' | 'subject'",
          '+': 'reject',
        }),
      )
      .describe('Subject IDs or explicit principal references that can alter the report.'),
  ).array(),
  'email_subject?': type('string | null').describe('The report schedule subject line'),
  'extra?': type({}),
  'force_screenshot?': 'boolean',
  'grace_period?': type('number.integer >= 1').describe(
    'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
  ),
  'include_cta?': type('boolean | null').describe(
    "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
  ),
  'log_retention?': type('number.integer >= 1').describe(
    'How long to keep the logs around for this report (in days)',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('The report schedule name.'),
  'recipients?': type(ReportRecipientSchema).array(),
  'report_format?': type("'PDF' | 'PNG' | 'CSV' | 'XLSX' | 'TEXT' | 'NONE'").describe(
    'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
  ),
  'retry_max_attempts?': type('number.integer >= 1 & number.integer <= 10').describe(
    'Maximum number of retry attempts (1–10)',
  ),
  'retry_notify_owners?': type('boolean').describe('Notify report owners on each retry attempt'),
  'retry_notify_recipients?': type('boolean').describe(
    'Notify report recipients on each retry attempt',
  ),
  'retry_on_failure?': type('boolean').describe('Enable automatic retries on report failure'),
  'run_alert_query_as?': type('number.integer | null').describe(
    'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
  ),
  'run_alert_query_as_type?': type("'fixed_user' | null").describe(
    'Alert query executor type; null inherits run_as.',
  ),
  'run_as?': type('number.integer | null').describe(
    'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
  ),
  'run_as_type?': type("'fixed_user' | null").describe(
    'Explicit executor type; fixed_user requires run_as.',
  ),
  'send_failed_reports?': type('boolean').describe(
    'Send the failed report to all recipients after retries are exhausted',
  ),
  'sql?': type('string').describe(
    'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
  ),
  'timezone?': type
    .enumerated(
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
    )
    .describe('A timezone string that represents the location of the timezone.'),
  type: type("'Alert' | 'Report'").describe('The report schedule type'),
  'validator_config_json?': ValidatorConfigJSONSchema,
  'validator_type?': type("'not null' | 'operator'").describe(
    'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
  ),
  'working_timeout?': type('number.integer >= 1').describe(
    "If an alert is staled at a working state, how long until it's state is reset to error",
  ),
}).configure({ ref: 'ReportScheduleRestApi.post' })

export type ReportScheduleRestApiPost = typeof ReportScheduleRestApiPostSchema.infer

export const ReportScheduleRestApiPutSchema = type({
  'active?': 'boolean',
  'chart?': 'number.integer | null',
  'context_markdown?': type('string | null').describe('Markdown description'),
  'creation_method?': type("'charts' | 'dashboards' | 'alerts_reports' | null").describe(
    'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
  ),
  'crontab?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
    ),
  'custom_width?': type('number.integer | null').describe(
    'Custom width of the screenshot in pixels',
  ),
  'dashboard?': 'number.integer | null',
  'database?': 'number.integer | null',
  'description?': type('string | null').describe(
    'Use a nice description to give context to this Alert/Report',
  ),
  'editors?': type(
    type(type('number.integer').describe('Subject ID, not a user ID.'))
      .or(
        type({
          id: 'number.integer >= 1',
          type: "'user' | 'role' | 'group' | 'subject'",
          '+': 'reject',
        }),
      )
      .describe('Subject IDs or explicit principal references that can alter the report.'),
  ).array(),
  'email_subject?': type('string | null').describe('The report schedule subject line'),
  'extra?': type({}),
  'force_screenshot?': 'boolean',
  'grace_period?': type('number.integer >= 1').describe(
    'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
  ),
  'include_cta?': type('boolean | null').describe(
    "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
  ),
  'log_retention?': type('number.integer >= 0').describe(
    'How long to keep the logs around for this report (in days)',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('The report schedule name.'),
  'recipients?': type(ReportRecipientSchema).array(),
  'report_format?': type("'PDF' | 'PNG' | 'CSV' | 'XLSX' | 'TEXT' | 'NONE'").describe(
    'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
  ),
  'retry_max_attempts?': type('number.integer >= 1 & number.integer <= 10').describe(
    'Maximum number of retry attempts (1–10)',
  ),
  'retry_notify_owners?': type('boolean').describe('Notify report owners on each retry attempt'),
  'retry_notify_recipients?': type('boolean').describe(
    'Notify report recipients on each retry attempt',
  ),
  'retry_on_failure?': type('boolean').describe('Enable automatic retries on report failure'),
  'run_alert_query_as?': type('number.integer | null').describe(
    'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
  ),
  'run_alert_query_as_type?': type("'fixed_user' | null").describe(
    'Alert query executor type; null inherits run_as.',
  ),
  'run_as?': type('number.integer | null').describe(
    'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
  ),
  'run_as_type?': type("'fixed_user' | null").describe(
    'Explicit executor type; fixed_user requires run_as.',
  ),
  'send_failed_reports?': type('boolean').describe(
    'Send the failed report to all recipients after retries are exhausted',
  ),
  'sql?': type('string | null').describe(
    'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
  ),
  'timezone?': type
    .enumerated(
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
    )
    .describe('A timezone string that represents the location of the timezone.'),
  'type?': type("'Alert' | 'Report'").describe('The report schedule type'),
  'validator_config_json?': ValidatorConfigJSONSchema,
  'validator_type?': type("'not null' | 'operator' | null").describe(
    'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
  ),
  'working_timeout?': type('number.integer >= 1 | null').describe(
    "If an alert is staled at a working state, how long until it's state is reset to error",
  ),
}).configure({ ref: 'ReportScheduleRestApi.put' })

export type ReportScheduleRestApiPut = typeof ReportScheduleRestApiPutSchema.infer

export const RoleGroupPutSchemaSchema = type({
  group_ids: type('number.integer[]').describe('List of group ids'),
}).configure({ ref: 'RoleGroupPutSchema' })

export type RoleGroupPutSchema = typeof RoleGroupPutSchemaSchema.infer

export const RolePermissionListSchemaSchema = type({
  'id?': 'number.integer',
  'permission_name?': 'string',
  'view_menu_name?': 'string',
}).configure({ ref: 'RolePermissionListSchema' })

export type RolePermissionListSchema = typeof RolePermissionListSchemaSchema.infer

export const RolePermissionPostSchemaSchema = type({
  permission_view_menu_ids: type('number.integer[]').describe('List of permission view menu id'),
}).configure({ ref: 'RolePermissionPostSchema' })

export type RolePermissionPostSchema = typeof RolePermissionPostSchemaSchema.infer

export const RoleResponseSchemaSchema = type({
  'id?': 'number.integer',
  'name?': 'string',
  'permission_ids?': 'number.integer[]',
  'user_ids?': 'number.integer[]',
}).configure({ ref: 'RoleResponseSchema' })

export type RoleResponseSchema = typeof RoleResponseSchemaSchema.infer

export const RoleUserPutSchemaSchema = type({
  user_ids: type('number.integer[]').describe('List of user ids'),
}).configure({ ref: 'RoleUserPutSchema' })

export type RoleUserPutSchema = typeof RoleUserPutSchemaSchema.infer

export const RolesResponseSchemaSchema = type({
  'count?': 'number.integer',
  'ids?': 'number.integer[]',
  'result?': type(RoleResponseSchemaSchema).array(),
}).configure({ ref: 'RolesResponseSchema' })

export type RolesResponseSchema = typeof RolesResponseSchemaSchema.infer

export const SQLLabBootstrapDatabaseSchema = type({
  'allow_ctas?': 'boolean',
  'allow_cvas?': 'boolean',
  'allow_dml?': 'boolean',
  'allow_file_upload?': 'boolean',
  'allow_multi_catalog?': 'boolean',
  'allow_run_async?': 'boolean',
  'allows_cost_estimate?': 'boolean | null',
  'allows_subquery?': 'boolean',
  'allows_virtual_table_explore?': 'boolean',
  'backend?': type('string').describe('The database backend'),
  'database_name?': type('string').describe('The database name'),
  'disable_data_preview?': 'boolean',
  'disable_drill_to_detail?': 'boolean',
  'engine_information?': EngineInformationSchema.describe(
    'Dialect capabilities, including identifier_quote',
  ),
  'expose_in_sqllab?': 'boolean',
  'force_ctas_schema?': 'string | null',
  'id?': type('number.integer').describe('The database id'),
}).configure({ ref: 'SQLLabBootstrapDatabase' })

export type SQLLabBootstrapDatabase = typeof SQLLabBootstrapDatabaseSchema.infer

export const TableSchema = type({
  'database_id?': 'number.integer',
  'description?': 'string',
  'expanded?': 'boolean',
  'id?': 'number.integer',
  'schema?': 'string',
  'tab_state_id?': 'number.integer',
  'table?': 'string',
}).configure({ ref: 'Table' })

export type Table = typeof TableSchema.infer

export const TabStateSchema = type({
  'active?': 'boolean',
  'autorun?': 'boolean',
  'database_id?': 'number.integer',
  'extra_json?': type({}),
  'hide_left_bar?': 'boolean',
  'id?': 'string',
  'label?': 'string',
  'latest_query?': QueryResultSchema,
  'query_limit?': 'number.integer',
  'saved_query?': type(type({})).or('null'),
  'schema?': 'string',
  'sql?': 'string',
  'table_schemas?': type(TableSchema).array(),
  'user_id?': 'number.integer',
}).configure({ ref: 'TabState' })

export type TabState = typeof TabStateSchema.infer

export const SQLLabBootstrapSchemaSchema = type({
  'active_tab?': TabStateSchema,
  'databases?': type({ '[string]': SQLLabBootstrapDatabaseSchema }),
  'queries?': type({ '[string]': QueryResultSchema }),
  'tab_state_ids?': 'string[]',
}).configure({ ref: 'SQLLabBootstrapSchema' })

export type SQLLabBootstrapSchema = typeof SQLLabBootstrapSchemaSchema.infer

export const SavedQueryRestApiGetUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SavedQueryRestApi.get.User' })

export type SavedQueryRestApiGetUser = typeof SavedQueryRestApiGetUserSchema.infer

export const SavedQueryRestApiGetUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SavedQueryRestApi.get.User1' })

export type SavedQueryRestApiGetUser1 = typeof SavedQueryRestApiGetUser1Schema.infer

export const SavedQueryRestApiGetDatabaseSchema = type({
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'id?': 'number.integer',
}).configure({ ref: 'SavedQueryRestApi.get.Database' })

export type SavedQueryRestApiGetDatabase = typeof SavedQueryRestApiGetDatabaseSchema.infer

export const SavedQueryRestApiGetSchema = type({
  'catalog?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'changed_by?': SavedQueryRestApiGetUserSchema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': SavedQueryRestApiGetUser1Schema,
  'database?': SavedQueryRestApiGetDatabaseSchema,
  'description?': 'string | null',
  'id?': 'number.integer',
  'label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).or('null'),
  'sql?': 'string | null',
  'sql_tables?': 'unknown',
  'template_parameters?': 'string | null',
}).configure({ ref: 'SavedQueryRestApi.get' })

export type SavedQueryRestApiGet = typeof SavedQueryRestApiGetSchema.infer

export const SavedQueryRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SavedQueryRestApi.get_list.User' })

export type SavedQueryRestApiGetListUser = typeof SavedQueryRestApiGetListUserSchema.infer

export const SavedQueryRestApiGetListUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SavedQueryRestApi.get_list.User1' })

export type SavedQueryRestApiGetListUser1 = typeof SavedQueryRestApiGetListUser1Schema.infer

export const SavedQueryRestApiGetListDatabaseSchema = type({
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'id?': 'number.integer',
}).configure({ ref: 'SavedQueryRestApi.get_list.Database' })

export type SavedQueryRestApiGetListDatabase = typeof SavedQueryRestApiGetListDatabaseSchema.infer

export const SavedQueryRestApiGetListTagSchema = type({
  'id?': 'number.integer',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'type?': '1 | 2 | 3 | 4',
}).configure({ ref: 'SavedQueryRestApi.get_list.Tag' })

export type SavedQueryRestApiGetListTag = typeof SavedQueryRestApiGetListTagSchema.infer

export const SavedQueryRestApiGetListSchema = type({
  'catalog?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'changed_by?': SavedQueryRestApiGetListUserSchema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': SavedQueryRestApiGetListUser1Schema,
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'database?': SavedQueryRestApiGetListDatabaseSchema,
  'db_id?': 'unknown | null',
  'description?': 'string | null',
  'extra?': 'unknown',
  'id?': 'number.integer',
  'label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'last_run_delta_humanized?': 'unknown',
  'rows?': 'number.integer | null',
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).or('null'),
  'sql?': 'string | null',
  'sql_tables?': 'unknown',
  'tags?': type(SavedQueryRestApiGetListTagSchema).array(),
}).configure({ ref: 'SavedQueryRestApi.get_list' })

export type SavedQueryRestApiGetList = typeof SavedQueryRestApiGetListSchema.infer

export const SavedQueryRestApiPostSchema = type({
  'catalog?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'db_id?': 'unknown | null',
  'description?': 'string | null',
  'extra_json?': 'string | null',
  'label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).or('null'),
  'sql?': 'string | null',
  'template_parameters?': 'string | null',
}).configure({ ref: 'SavedQueryRestApi.post' })

export type SavedQueryRestApiPost = typeof SavedQueryRestApiPostSchema.infer

export const SavedQueryRestApiPutSchema = type({
  'catalog?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'db_id?': 'unknown | null',
  'description?': 'string | null',
  'extra_json?': 'string | null',
  'label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).or('null'),
  'sql?': 'string | null',
  'template_parameters?': 'string | null',
}).configure({ ref: 'SavedQueryRestApi.put' })

export type SavedQueryRestApiPut = typeof SavedQueryRestApiPutSchema.infer

export const SchemasResponseSchemaSchema = type({
  'result?': type(type('string').describe('A database schema name')).array(),
}).configure({ ref: 'SchemasResponseSchema' })

export type SchemasResponseSchema = typeof SchemasResponseSchemaSchema.infer

export const SelectStarResponseSchemaSchema = type({
  'result?': type('string').describe('SQL select star'),
}).configure({ ref: 'SelectStarResponseSchema' })

export type SelectStarResponseSchema = typeof SelectStarResponseSchemaSchema.infer

export const SemanticViewRestApiGetSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'SemanticViewRestApi.get',
})

export type SemanticViewRestApiGet = typeof SemanticViewRestApiGetSchema.infer

export const SemanticViewRestApiGetListSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'SemanticViewRestApi.get_list',
})

export type SemanticViewRestApiGetList = typeof SemanticViewRestApiGetListSchema.infer

export const SemanticViewRestApiPostSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'SemanticViewRestApi.post',
})

export type SemanticViewRestApiPost = typeof SemanticViewRestApiPostSchema.infer

export const SemanticViewRestApiPutSchema = type({
  'cache_timeout?': 'number.integer | null',
  'description?': 'string | null',
}).configure({ ref: 'SemanticViewRestApi.put' })

export type SemanticViewRestApiPut = typeof SemanticViewRestApiPutSchema.infer

export const SqlLabPermalinkSchemaSchema = type({
  'autorun?': 'boolean',
  'catalog?': type('string | null').describe('The catalog name of the query'),
  dbId: type('number.integer').describe('The id of the database'),
  name: type('string').describe('The label of the editor tab'),
  'schema?': type('string | null').describe('The schema name of the query'),
  sql: type('string').describe('SQL query text'),
  'templateParams?': type('string | null').describe(
    'stringfied JSON string for template parameters',
  ),
}).configure({ ref: 'SqlLabPermalinkSchema' })

export type SqlLabPermalinkSchema = typeof SqlLabPermalinkSchemaSchema.infer

export const StopQuerySchemaSchema = type({ client_id: 'string' }).configure({
  ref: 'StopQuerySchema',
})

export type StopQuerySchema = typeof StopQuerySchemaSchema.infer

export const SubjectRestApiGetUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SubjectRestApi.get.User1' })

export type SubjectRestApiGetUser1 = typeof SubjectRestApiGetUser1Schema.infer

export const SubjectRestApiGetGroupSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer',
  'label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
    ),
  ).or('null'),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).configure({ ref: 'SubjectRestApi.get.Group' })

export type SubjectRestApiGetGroup = typeof SubjectRestApiGetGroupSchema.infer

export const SubjectRestApiGetRoleSchema = type({
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SubjectRestApi.get.Role' })

export type SubjectRestApiGetRole = typeof SubjectRestApiGetRoleSchema.infer

export const SubjectRestApiGetUserSchema = type({
  'active?': 'boolean | null',
  email: type('string').narrow(
    (data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'),
  ),
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
}).configure({ ref: 'SubjectRestApi.get.User' })

export type SubjectRestApiGetUser = typeof SubjectRestApiGetUserSchema.infer

export const SubjectRestApiGetSchema = type({
  'active?': 'boolean | null',
  'changed_by?': SubjectRestApiGetUser1Schema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'extra_search?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'group?': SubjectRestApiGetGroupSchema,
  'group_id?': 'unknown | null',
  'id?': 'number.integer',
  'img?': 'unknown',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'role?': SubjectRestApiGetRoleSchema,
  'role_id?': 'unknown | null',
  'secondary_label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  type: 'number.integer',
  'user?': SubjectRestApiGetUserSchema,
  'user_id?': 'unknown | null',
  'uuid?': 'string.uuid | null',
}).configure({ ref: 'SubjectRestApi.get' })

export type SubjectRestApiGet = typeof SubjectRestApiGetSchema.infer

export const SubjectRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SubjectRestApi.get_list.User' })

export type SubjectRestApiGetListUser = typeof SubjectRestApiGetListUserSchema.infer

export const SubjectRestApiGetListSchema = type({
  'active?': 'boolean | null',
  'changed_by?': SubjectRestApiGetListUserSchema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'extra_search?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'group_id?': 'unknown | null',
  'id?': 'number.integer',
  'img?': 'unknown',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'role_id?': 'unknown | null',
  'secondary_label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  type: 'number.integer',
  'user_id?': 'unknown | null',
  'uuid?': 'string.uuid | null',
}).configure({ ref: 'SubjectRestApi.get_list' })

export type SubjectRestApiGetList = typeof SubjectRestApiGetListSchema.infer

export const SubjectRestApiPostSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'SubjectRestApi.post',
})

export type SubjectRestApiPost = typeof SubjectRestApiPostSchema.infer

export const SubjectRestApiPutSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'SubjectRestApi.put',
})

export type SubjectRestApiPut = typeof SubjectRestApiPutSchema.infer

export const SupersetGroupApiGetRoleSchema = type({
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SupersetGroupApi.get.Role' })

export type SupersetGroupApiGetRole = typeof SupersetGroupApiGetRoleSchema.infer

export const SupersetGroupApiGetUserSchema = type({
  'id?': 'number.integer',
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
}).configure({ ref: 'SupersetGroupApi.get.User' })

export type SupersetGroupApiGetUser = typeof SupersetGroupApiGetUserSchema.infer

export const SupersetGroupApiGetSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer',
  'label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
    ),
  ).or('null'),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'roles?': type(SupersetGroupApiGetRoleSchema).array(),
  'users?': type(SupersetGroupApiGetUserSchema).array(),
}).configure({ ref: 'SupersetGroupApi.get' })

export type SupersetGroupApiGet = typeof SupersetGroupApiGetSchema.infer

export const SupersetGroupApiGetListRoleSchema = type({
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SupersetGroupApi.get_list.Role' })

export type SupersetGroupApiGetListRole = typeof SupersetGroupApiGetListRoleSchema.infer

export const SupersetGroupApiGetListUserSchema = type({
  'id?': 'number.integer',
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
}).configure({ ref: 'SupersetGroupApi.get_list.User' })

export type SupersetGroupApiGetListUser = typeof SupersetGroupApiGetListUserSchema.infer

export const SupersetGroupApiGetListSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer',
  'label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
    ),
  ).or('null'),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'roles?': type(SupersetGroupApiGetListRoleSchema).array(),
  'users?': type(SupersetGroupApiGetListUserSchema).array(),
}).configure({ ref: 'SupersetGroupApi.get_list' })

export type SupersetGroupApiGetList = typeof SupersetGroupApiGetListSchema.infer

export const SupersetGroupApiPostSchema = type({
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
  )
    .or('null')
    .describe('Group description'),
  'label?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  )
    .or('null')
    .describe('Group label'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Group name'),
  'roles?': type('number.integer[]').describe('Group roles'),
  'users?': type('number.integer[]').describe('Group users'),
}).configure({ ref: 'SupersetGroupApi.post' })

export type SupersetGroupApiPost = typeof SupersetGroupApiPostSchema.infer

export const SupersetGroupApiPutSchema = type({
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
  )
    .or('null')
    .describe('Group description'),
  'label?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  )
    .or('null')
    .describe('Group label'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Group name'),
  'roles?': type('number.integer[]').describe('Group roles'),
  'users?': type('number.integer[]').describe('Group users'),
}).configure({ ref: 'SupersetGroupApi.put' })

export type SupersetGroupApiPut = typeof SupersetGroupApiPutSchema.infer

export const SupersetPermissionViewMenuApiGetPermissionSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).configure({ ref: 'SupersetPermissionViewMenuApi.get.Permission' })

export type SupersetPermissionViewMenuApiGetPermission =
  typeof SupersetPermissionViewMenuApiGetPermissionSchema.infer

export const SupersetPermissionViewMenuApiGetViewMenuSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
}).configure({ ref: 'SupersetPermissionViewMenuApi.get.ViewMenu' })

export type SupersetPermissionViewMenuApiGetViewMenu =
  typeof SupersetPermissionViewMenuApiGetViewMenuSchema.infer

export const SupersetPermissionViewMenuApiGetSchema = type({
  'id?': 'number.integer',
  permission: SupersetPermissionViewMenuApiGetPermissionSchema,
  view_menu: SupersetPermissionViewMenuApiGetViewMenuSchema,
}).configure({ ref: 'SupersetPermissionViewMenuApi.get' })

export type SupersetPermissionViewMenuApiGet = typeof SupersetPermissionViewMenuApiGetSchema.infer

export const SupersetPermissionViewMenuApiGetListPermissionSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).configure({ ref: 'SupersetPermissionViewMenuApi.get_list.Permission' })

export type SupersetPermissionViewMenuApiGetListPermission =
  typeof SupersetPermissionViewMenuApiGetListPermissionSchema.infer

export const SupersetPermissionViewMenuApiGetListViewMenuSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
}).configure({ ref: 'SupersetPermissionViewMenuApi.get_list.ViewMenu' })

export type SupersetPermissionViewMenuApiGetListViewMenu =
  typeof SupersetPermissionViewMenuApiGetListViewMenuSchema.infer

export const SupersetPermissionViewMenuApiGetListSchema = type({
  'id?': 'number.integer',
  permission: SupersetPermissionViewMenuApiGetListPermissionSchema,
  view_menu: SupersetPermissionViewMenuApiGetListViewMenuSchema,
}).configure({ ref: 'SupersetPermissionViewMenuApi.get_list' })

export type SupersetPermissionViewMenuApiGetList =
  typeof SupersetPermissionViewMenuApiGetListSchema.infer

export const SupersetPermissionViewMenuApiPostSchema = type({
  'permission_id?': 'unknown | null',
  'view_menu_id?': 'unknown | null',
}).configure({ ref: 'SupersetPermissionViewMenuApi.post' })

export type SupersetPermissionViewMenuApiPost = typeof SupersetPermissionViewMenuApiPostSchema.infer

export const SupersetPermissionViewMenuApiPutSchema = type({
  'permission_id?': 'unknown | null',
  'view_menu_id?': 'unknown | null',
}).configure({ ref: 'SupersetPermissionViewMenuApi.put' })

export type SupersetPermissionViewMenuApiPut = typeof SupersetPermissionViewMenuApiPutSchema.infer

export const SupersetRoleApiGetSchema = type({
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SupersetRoleApi.get' })

export type SupersetRoleApiGet = typeof SupersetRoleApiGetSchema.infer

export const SupersetRoleApiGetListSchema = type({
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SupersetRoleApi.get_list' })

export type SupersetRoleApiGetList = typeof SupersetRoleApiGetListSchema.infer

export const SupersetRoleApiPostSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SupersetRoleApi.post' })

export type SupersetRoleApiPost = typeof SupersetRoleApiPostSchema.infer

export const SupersetRoleApiPutSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SupersetRoleApi.put' })

export type SupersetRoleApiPut = typeof SupersetRoleApiPutSchema.infer

export const SupersetUserApiGetUser1Schema = type({ 'id?': 'number.integer' }).configure({
  ref: 'SupersetUserApi.get.User1',
})

export type SupersetUserApiGetUser1 = typeof SupersetUserApiGetUser1Schema.infer

export const SupersetUserApiGetUserSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'SupersetUserApi.get.User',
})

export type SupersetUserApiGetUser = typeof SupersetUserApiGetUserSchema.infer

export const SupersetUserApiGetGroupSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer',
  'label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
    ),
  ).or('null'),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).configure({ ref: 'SupersetUserApi.get.Group' })

export type SupersetUserApiGetGroup = typeof SupersetUserApiGetGroupSchema.infer

export const SupersetUserApiGetRoleSchema = type({
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SupersetUserApi.get.Role' })

export type SupersetUserApiGetRole = typeof SupersetUserApiGetRoleSchema.infer

export const SupersetUserApiGetSchema = type({
  'active?': 'boolean | null',
  'changed_by?': SupersetUserApiGetUser1Schema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'created_by?': SupersetUserApiGetUserSchema,
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  email: type('string').narrow(
    (data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'),
  ),
  'fail_login_count?': 'number.integer | null',
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'groups?': type(SupersetUserApiGetGroupSchema).array(),
  'id?': 'number.integer',
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'login_count?': 'number.integer | null',
  'roles?': type(SupersetUserApiGetRoleSchema).array(),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
}).configure({ ref: 'SupersetUserApi.get' })

export type SupersetUserApiGet = typeof SupersetUserApiGetSchema.infer

export const SupersetUserApiGetListUser1Schema = type({ 'id?': 'number.integer' }).configure({
  ref: 'SupersetUserApi.get_list.User1',
})

export type SupersetUserApiGetListUser1 = typeof SupersetUserApiGetListUser1Schema.infer

export const SupersetUserApiGetListUserSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'SupersetUserApi.get_list.User',
})

export type SupersetUserApiGetListUser = typeof SupersetUserApiGetListUserSchema.infer

export const SupersetUserApiGetListGroupSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer',
  'label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
    ),
  ).or('null'),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).configure({ ref: 'SupersetUserApi.get_list.Group' })

export type SupersetUserApiGetListGroup = typeof SupersetUserApiGetListGroupSchema.infer

export const SupersetUserApiGetListRoleSchema = type({
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'SupersetUserApi.get_list.Role' })

export type SupersetUserApiGetListRole = typeof SupersetUserApiGetListRoleSchema.infer

export const SupersetUserApiGetListSchema = type({
  'active?': 'boolean | null',
  'changed_by?': SupersetUserApiGetListUser1Schema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'created_by?': SupersetUserApiGetListUserSchema,
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  email: type('string').narrow(
    (data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'),
  ),
  'fail_login_count?': 'number.integer | null',
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'groups?': type(SupersetUserApiGetListGroupSchema).array(),
  'id?': 'number.integer',
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'login_count?': 'number.integer | null',
  'roles?': type(SupersetUserApiGetListRoleSchema).array(),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
}).configure({ ref: 'SupersetUserApi.get_list' })

export type SupersetUserApiGetList = typeof SupersetUserApiGetListSchema.infer

export const SupersetUserApiPostSchema = type({
  'active?': type('boolean').describe(
    "Is user active?It's not a good policy to remove a user, just make it inactive",
  ),
  email: type('string').describe("The user's email"),
  first_name: type('string').describe("The user's first name"),
  'groups?': type('number.integer[]').describe("The user's roles"),
  last_name: type('string').describe("The user's last name"),
  password: type('string').describe("The user's password for authentication"),
  'roles?': type('number.integer[]').describe("The user's roles"),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe("The user's username"),
}).configure({ ref: 'SupersetUserApi.post' })

export type SupersetUserApiPost = typeof SupersetUserApiPostSchema.infer

export const SupersetUserApiPutSchema = type({
  'active?': type('boolean').describe(
    "Is user active?It's not a good policy to remove a user, just make it inactive",
  ),
  'email?': type('string').describe("The user's email"),
  'first_name?': type('string').describe("The user's first name"),
  'groups?': type('number.integer[]').describe("The user's roles"),
  'last_name?': type('string').describe("The user's last name"),
  'password?': type('string').describe("The user's password for authentication"),
  'roles?': type('number.integer[]').describe("The user's roles"),
  'username?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe("The user's username"),
}).configure({ ref: 'SupersetUserApi.put' })

export type SupersetUserApiPut = typeof SupersetUserApiPutSchema.infer

export const TabSchema = scope({
  TabSchema: {
    'children?': 'TabSchema[]',
    'parents?': 'string[]',
    'title?': 'string',
    'value?': 'string',
  },
})
  .export()
  .TabSchema.configure({ ref: 'Tab' })

export type Tab = typeof TabSchema.infer

export const TableExtraMetadataResponseSchemaSchema = type({
  'clustering?': type({}),
  'metadata?': type({}),
  'partitions?': type({}),
}).configure({ ref: 'TableExtraMetadataResponseSchema' })

export type TableExtraMetadataResponseSchema = typeof TableExtraMetadataResponseSchemaSchema.infer

export const TableMetadataColumnsResponseSchema = type({
  'duplicates_constraint?': 'string',
  'keys?': type('string[]').describe(''),
  'longType?': type('string').describe('The actual backend long type for the column'),
  'name?': type('string').describe('The column name'),
  'type?': type('string').describe('The column type'),
}).configure({ ref: 'TableMetadataColumnsResponse' })

export type TableMetadataColumnsResponse = typeof TableMetadataColumnsResponseSchema.infer

export const TableMetadataOptionsResponseSchema = type({
  'deferrable?': 'boolean',
  'initially?': 'boolean',
  'match?': 'boolean',
  'ondelete?': 'boolean',
  'onupdate?': 'boolean',
}).configure({ ref: 'TableMetadataOptionsResponse' })

export type TableMetadataOptionsResponse = typeof TableMetadataOptionsResponseSchema.infer

export const TableMetadataForeignKeysIndexesResponseSchema = type({
  'column_names?': type(
    type('string').describe('A list of column names that compose the foreign key or  index'),
  ).array(),
  'name?': type('string').describe('The name of the foreign key or index'),
  'options?': TableMetadataOptionsResponseSchema,
  'referred_columns?': 'string[]',
  'referred_schema?': 'string',
  'referred_table?': 'string',
  'type?': 'string',
}).configure({ ref: 'TableMetadataForeignKeysIndexesResponse' })

export type TableMetadataForeignKeysIndexesResponse =
  typeof TableMetadataForeignKeysIndexesResponseSchema.infer

export const TableMetadataPrimaryKeyResponseSchema = type({
  'column_names?': type(
    type('string').describe('A list of column names that compose the primary key'),
  ).array(),
  'name?': type('string').describe('The primary key index name'),
  'type?': 'string',
}).configure({ ref: 'TableMetadataPrimaryKeyResponse' })

export type TableMetadataPrimaryKeyResponse = typeof TableMetadataPrimaryKeyResponseSchema.infer

export const TableMetadataResponseSchemaSchema = type({
  'columns?': type(TableMetadataColumnsResponseSchema)
    .array()
    .describe('A list of columns and their metadata'),
  'foreignKeys?': type(TableMetadataForeignKeysIndexesResponseSchema)
    .array()
    .describe('A list of foreign keys and their metadata'),
  'indexes?': type(TableMetadataForeignKeysIndexesResponseSchema)
    .array()
    .describe('A list of indexes and their metadata'),
  'name?': type('string').describe('The name of the table'),
  'primaryKey?': TableMetadataPrimaryKeyResponseSchema.describe('Primary keys metadata'),
  'selectStar?': type('string').describe('SQL select star'),
}).configure({ ref: 'TableMetadataResponseSchema' })

export type TableMetadataResponseSchema = typeof TableMetadataResponseSchemaSchema.infer

export const TabsPayloadSchemaSchema = type({
  'all_tabs?': type({ '[string]': 'string' }),
  'tab_tree?': type(TabSchema).array(),
}).configure({ ref: 'TabsPayloadSchema' })

export type TabsPayloadSchema = typeof TabsPayloadSchemaSchema.infer

export const TagGetResponseSchemaSchema = type({
  'id?': 'number.integer',
  'name?': 'string',
  'type?': 'string',
}).configure({ ref: 'TagGetResponseSchema' })

export type TagGetResponseSchema = typeof TagGetResponseSchemaSchema.infer

export const TagObjectSchema = type({
  'description?': 'string | null',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'objects_to_tag?': type('unknown[]').describe('Objects to tag'),
}).configure({ ref: 'TagObject' })

export type TagObject = typeof TagObjectSchema.infer

export const TagPostBulkResponseObjectSchema = type({
  'objects_skipped?': type('unknown[]').describe('Objects to tag'),
  'objects_tagged?': type('unknown[]').describe('Objects to tag'),
}).configure({ ref: 'TagPostBulkResponseObject' })

export type TagPostBulkResponseObject = typeof TagPostBulkResponseObjectSchema.infer

export const TagPostBulkResponseSchemaSchema = type({
  'result?': TagPostBulkResponseObjectSchema,
}).configure({ ref: 'TagPostBulkResponseSchema' })

export type TagPostBulkResponseSchema = typeof TagPostBulkResponseSchemaSchema.infer

export const TagPostBulkSchemaSchema = type({ 'tags?': type(TagObjectSchema).array() }).configure({
  ref: 'TagPostBulkSchema',
})

export type TagPostBulkSchema = typeof TagPostBulkSchemaSchema.infer

export const TagRestApiGetUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'TagRestApi.get.User' })

export type TagRestApiGetUser = typeof TagRestApiGetUserSchema.infer

export const TagRestApiGetUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'TagRestApi.get.User1' })

export type TagRestApiGetUser1 = typeof TagRestApiGetUser1Schema.infer

export const TagRestApiGetSchema = type({
  'changed_by?': TagRestApiGetUserSchema,
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': TagRestApiGetUser1Schema,
  'created_on_delta_humanized?': 'unknown',
  'description?': 'string | null',
  'id?': 'number.integer',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'type?': '1 | 2 | 3 | 4',
}).configure({ ref: 'TagRestApi.get' })

export type TagRestApiGet = typeof TagRestApiGetSchema.infer

export const TagRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'TagRestApi.get_list.User' })

export type TagRestApiGetListUser = typeof TagRestApiGetListUserSchema.infer

export const TagRestApiGetListUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'TagRestApi.get_list.User1' })

export type TagRestApiGetListUser1 = typeof TagRestApiGetListUser1Schema.infer

export const TagRestApiGetListSchema = type({
  'changed_by?': TagRestApiGetListUserSchema,
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': TagRestApiGetListUser1Schema,
  'created_on_delta_humanized?': 'unknown',
  'description?': 'string | null',
  'id?': 'number.integer',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'type?': '1 | 2 | 3 | 4',
}).configure({ ref: 'TagRestApi.get_list' })

export type TagRestApiGetList = typeof TagRestApiGetListSchema.infer

export const TagRestApiPostSchema = type({
  'description?': 'string | null',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'objects_to_tag?': type('unknown[]').describe('Objects to tag'),
}).configure({ ref: 'TagRestApi.post' })

export type TagRestApiPost = typeof TagRestApiPostSchema.infer

export const TagRestApiPutSchema = type({
  'description?': 'string | null',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'objects_to_tag?': type('unknown[]').describe('Objects to tag'),
}).configure({ ref: 'TagRestApi.put' })

export type TagRestApiPut = typeof TagRestApiPutSchema.infer

export const TaggedObjectEntityResponseSchemaSchema = type({
  'changed_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': UserSchema,
  'creator?': 'string',
  'editors?': type(SubjectResponseSchema).array(),
  'id?': 'number.integer',
  'name?': 'string',
  'tags?': type(TagGetResponseSchemaSchema).array(),
  'type?': 'string',
  'url?': 'string',
}).configure({ ref: 'TaggedObjectEntityResponseSchema' })

export type TaggedObjectEntityResponseSchema = typeof TaggedObjectEntityResponseSchemaSchema.infer

export const TemporaryCachePostSchemaSchema = type({
  value: type('string').describe('Any type of JSON supported text.'),
}).configure({ ref: 'TemporaryCachePostSchema' })

export type TemporaryCachePostSchema = typeof TemporaryCachePostSchemaSchema.infer

export const TemporaryCachePutSchemaSchema = type({
  value: type('string').describe('Any type of JSON supported text.'),
}).configure({ ref: 'TemporaryCachePutSchema' })

export type TemporaryCachePutSchema = typeof TemporaryCachePutSchemaSchema.infer

export const ThemeRestApiGetUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ThemeRestApi.get.User' })

export type ThemeRestApiGetUser = typeof ThemeRestApiGetUserSchema.infer

export const ThemeRestApiGetUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ThemeRestApi.get.User1' })

export type ThemeRestApiGetUser1 = typeof ThemeRestApiGetUser1Schema.infer

export const ThemeRestApiGetSubjectSchema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'ThemeRestApi.get.Subject' })

export type ThemeRestApiGetSubject = typeof ThemeRestApiGetSubjectSchema.infer

export const ThemeRestApiGetSchema = type({
  'changed_by?': ThemeRestApiGetUserSchema,
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': ThemeRestApiGetUser1Schema,
  'editors?': type(ThemeRestApiGetSubjectSchema).array(),
  'id?': 'number.integer',
  'is_system?': 'boolean',
  'is_system_dark?': 'boolean',
  'is_system_default?': 'boolean',
  'json_data?': 'string | null',
  'theme_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'uuid?': 'string.uuid | null',
}).configure({ ref: 'ThemeRestApi.get' })

export type ThemeRestApiGet = typeof ThemeRestApiGetSchema.infer

export const ThemeRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ThemeRestApi.get_list.User' })

export type ThemeRestApiGetListUser = typeof ThemeRestApiGetListUserSchema.infer

export const ThemeRestApiGetListUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ThemeRestApi.get_list.User1' })

export type ThemeRestApiGetListUser1 = typeof ThemeRestApiGetListUser1Schema.infer

export const ThemeRestApiGetListSubjectSchema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'ThemeRestApi.get_list.Subject' })

export type ThemeRestApiGetListSubject = typeof ThemeRestApiGetListSubjectSchema.infer

export const ThemeRestApiGetListSchema = type({
  'changed_by?': ThemeRestApiGetListUserSchema,
  'changed_by_name?': 'unknown',
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': ThemeRestApiGetListUser1Schema,
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'editors?': type(ThemeRestApiGetListSubjectSchema).array(),
  'id?': 'number.integer',
  'is_system?': 'boolean',
  'is_system_dark?': 'boolean',
  'is_system_default?': 'boolean',
  'json_data?': 'string | null',
  'theme_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'uuid?': 'string.uuid | null',
}).configure({ ref: 'ThemeRestApi.get_list' })

export type ThemeRestApiGetList = typeof ThemeRestApiGetListSchema.infer

export const ThemeRestApiPostSchema = type({
  'editors?': type(
    type('number.integer').describe(
      'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
    ),
  ).array(),
  json_data: 'string',
  theme_name: 'string',
}).configure({ ref: 'ThemeRestApi.post' })

export type ThemeRestApiPost = typeof ThemeRestApiPostSchema.infer

export const ThemeRestApiPutSchema = type({
  'editors?': type(
    type('number.integer').describe(
      'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
    ),
  ).array(),
  json_data: 'string',
  theme_name: 'string',
}).configure({ ref: 'ThemeRestApi.put' })

export type ThemeRestApiPut = typeof ThemeRestApiPutSchema.infer

export const UploadFileMetadataItemSchema = type({
  'column_names?': type('string[]').describe('A list of columns names in the sheet'),
  'sheet_name?': type('string').describe('The name of the sheet'),
}).configure({ ref: 'UploadFileMetadataItem' })

export type UploadFileMetadataItem = typeof UploadFileMetadataItemSchema.infer

export const UploadFileMetadataSchema = type({
  'items?': type(UploadFileMetadataItemSchema).array(),
}).configure({ ref: 'UploadFileMetadata' })

export type UploadFileMetadata = typeof UploadFileMetadataSchema.infer

export const UploadFileMetadataPostSchemaSchema = type({
  'delimiter?': type('string').describe(
    'The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
  ),
  file: type('File').describe('The file to upload'),
  'header_row?': type('number.integer').describe(
    'Row containing the headers to use as column names(0 is first line of data). Leave empty if there is no header row.',
  ),
  type: type("'csv' | 'excel' | 'columnar'").describe('File type to upload'),
}).configure({ ref: 'UploadFileMetadataPostSchema' })

export type UploadFileMetadataPostSchema = typeof UploadFileMetadataPostSchemaSchema.infer

export const UploadPostSchemaSchema = type({
  'already_exists?': type("'fail' | 'replace' | 'append'").describe(
    'What to do if the table already exists accepts: fail, replace, append',
  ),
  'column_data_types?': type('string').describe(
    "[CSV only] A dictionary with column names and their data types if you need to change the defaults. Example: {'user_id':'int'}. Check Python Pandas library for supported data types",
  ),
  'column_dates?': type('string[]').describe(
    '[CSV and Excel only] A list of column names that should be parsed as dates. Example: date,timestamp',
  ),
  'columns_read?': type('string[]').describe('A List of the column names that should be read'),
  'dataframe_index?': type('boolean').describe('Write dataframe index as a column.'),
  'day_first?': type('boolean').describe(
    '[CSV only] DD/MM format dates, international and European format',
  ),
  'decimal_character?': type('string').describe(
    "[CSV and Excel only] Character to recognize as decimal point. Default is '.'",
  ),
  'delimiter?': type('string').describe(
    '[CSV only] The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
  ),
  file: type('string').describe('The file to upload'),
  'header_row?': type('number.integer').describe(
    '[CSV and Excel only] Row containing the headers to use as column names (0 is first line of data). Leave empty if there is no header row.',
  ),
  'index_column?': type('string').describe(
    '[CSV and Excel only] Column to use as the row labels of the dataframe. Leave empty if no index column',
  ),
  'index_label?': type('string').describe('Index label for index column.'),
  'null_values?': type('string[]').describe(
    "[CSV and Excel only] A list of strings that should be treated as null. Examples: '' for empty strings, 'None', 'N/A', Warning: Hive database supports only a single value",
  ),
  'rows_to_read?': type('number.integer >= 1 | null').describe(
    '[CSV and Excel only] Number of rows to read from the file. If None, reads all rows.',
  ),
  'schema?': type('string').describe('The schema to upload the data file to.'),
  'sheet_name?': type('string').describe(
    '[Excel only]] Strings used for sheet names (default is the first sheet).',
  ),
  'skip_blank_lines?': type('boolean').describe('[CSV only] Skip blank lines in the CSV file.'),
  'skip_initial_space?': type('boolean').describe('[CSV only] Skip spaces after delimiter.'),
  'skip_rows?': type('number.integer').describe(
    '[CSV and Excel only] Number of rows to skip at start of file.',
  ),
  table_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe('The name of the table to be created/appended'),
  type: type("'csv' | 'excel' | 'columnar'").describe('File type to upload'),
}).configure({ ref: 'UploadPostSchema' })

export type UploadPostSchema = typeof UploadPostSchemaSchema.infer

export const UserGroupSchema = type({ 'id?': 'number.integer', 'name?': 'string' }).configure({
  ref: 'UserGroup',
})

export type UserGroup = typeof UserGroupSchema.infer

export const UserRegistrationsRestAPIGetSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'UserRegistrationsRestAPI.get',
})

export type UserRegistrationsRestAPIGet = typeof UserRegistrationsRestAPIGetSchema.infer

export const UserRegistrationsRestAPIGetListSchema = type({
  email: type('string').narrow(
    (data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'),
  ),
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'registration_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
}).configure({ ref: 'UserRegistrationsRestAPI.get_list' })

export type UserRegistrationsRestAPIGetList = typeof UserRegistrationsRestAPIGetListSchema.infer

export const UserRegistrationsRestAPIPostSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'UserRegistrationsRestAPI.post',
})

export type UserRegistrationsRestAPIPost = typeof UserRegistrationsRestAPIPostSchema.infer

export const UserRegistrationsRestAPIPutSchema = type({ 'id?': 'number.integer' }).configure({
  ref: 'UserRegistrationsRestAPI.put',
})

export type UserRegistrationsRestAPIPut = typeof UserRegistrationsRestAPIPutSchema.infer

export const UserResponseSchemaSchema = type({
  'email?': 'string',
  'first_name?': 'string',
  'groups?': type(UserGroupSchema).array(),
  'id?': 'number.integer',
  'is_active?': 'boolean',
  'is_anonymous?': 'boolean',
  'last_name?': 'string',
  'login_count?': 'number.integer',
  'username?': 'string',
}).configure({ ref: 'UserResponseSchema' })

export type UserResponseSchema = typeof UserResponseSchemaSchema.infer

export const ValidateSQLRequestSchema = type({
  'catalog?': 'string | null',
  'schema?': 'string | null',
  sql: type('string').describe('SQL statement to validate'),
  'template_params?': type(type({})).or('null'),
}).configure({ ref: 'ValidateSQLRequest' })

export type ValidateSQLRequest = typeof ValidateSQLRequestSchema.infer

export const ValidateSQLResponseSchema = type({
  'end_column?': 'number.integer',
  'line_number?': 'number.integer',
  'message?': 'string',
  'start_column?': 'number.integer',
}).configure({ ref: 'ValidateSQLResponse' })

export type ValidateSQLResponse = typeof ValidateSQLResponseSchema.infer

export const VersionChangeRecordSchema = type({
  'from_value?': type('unknown | null').describe(
    'Value at path before the save; null when the field did not exist.',
  ),
  'kind?': type('string').describe(
    "Semantic category of the change. First-class values in V1: 'filter', 'metric', 'dimension', 'column', 'chart', 'time_range', 'color_palette'. Falls back to 'field' for generic scalar changes that don't map to a named kind.",
  ),
  'operation?': type('string').describe(
    "The verb for this change: 'add', 'remove', 'move', 'edit', 'update' (a collapsed-summary record for a field whose per-leaf changes exceeded the cap), or 'announce' (a synthetic headline record). Surfaced explicitly so consumers need not infer the verb from from_value/to_value null-tests — 'move' in particular cannot be derived that way.",
  ),
  'path?': type('unknown').describe(
    "Array of segments locating the change in the entity's state. Example: ['params', 'adhoc_filters', 'country'].",
  ),
  'to_value?': type('unknown | null').describe(
    'Value at path after the save; null when the field was removed.',
  ),
}).configure({ ref: 'VersionChangeRecord' })

export type VersionChangeRecord = typeof VersionChangeRecordSchema.infer

export const VersionChangedBySchema = type({
  'first_name?': 'string',
  'id?': 'number.integer',
  'last_name?': 'string',
}).configure({ ref: 'VersionChangedBy' })

export type VersionChangedBy = typeof VersionChangedBySchema.infer

export const VersionListItemSchemaSchema = type({
  'changed_by?': type(VersionChangedBySchema)
    .or('null')
    .describe(
      'User who produced the version, or null when the commit had no authenticated Flask user (CLI, Celery, import).',
    ),
  'changes?': type(VersionChangeRecordSchema)
    .array()
    .describe(
      'Structured diff records describing the atomic field-level changes at this version, ordered by emission sequence. Empty for baseline (op=0) transactions per spec M4.',
    ),
  'issued_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC timestamp of the commit that produced the row'),
  'operation_type?': type('string').describe(
    "One of 'baseline', 'update', or 'delete', derived from the Continuum integer constant. Restore is not a distinct operation_type: a restore surfaces as 'update' carrying ``action_kind='restore'`` (see ACTIVITY_ACTION_KINDS).",
  ),
  'transaction_id?': type('number.integer').describe('Underlying Continuum transaction id'),
  'version_number?': type('number.integer').describe(
    '0-based position in the history, oldest first',
  ),
  'version_uuid?': type('string.uuid').describe(
    'Deterministic UUIDv5 derived from the entity UUID and the Continuum transaction id — stable across replicas and retention pruning. The handle accepted by the get/restore version endpoints.',
  ),
}).configure({ ref: 'VersionListItemSchema' })

export type VersionListItemSchema = typeof VersionListItemSchemaSchema.infer

export const ViewMenuApiGetSchema = type({
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
}).configure({ ref: 'ViewMenuApi.get' })

export type ViewMenuApiGet = typeof ViewMenuApiGetSchema.infer

export const ViewMenuApiGetListSchema = type({
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
}).configure({ ref: 'ViewMenuApi.get_list' })

export type ViewMenuApiGetList = typeof ViewMenuApiGetListSchema.infer

export const ViewMenuApiPostSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
}).configure({ ref: 'ViewMenuApi.post' })

export type ViewMenuApiPost = typeof ViewMenuApiPostSchema.infer

export const ViewMenuApiPutSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
}).configure({ ref: 'ViewMenuApi.put' })

export type ViewMenuApiPut = typeof ViewMenuApiPutSchema.infer

export const WidgetRestApiGetUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'WidgetRestApi.get.User1' })

export type WidgetRestApiGetUser1 = typeof WidgetRestApiGetUser1Schema.infer

export const WidgetRestApiGetUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'WidgetRestApi.get.User' })

export type WidgetRestApiGetUser = typeof WidgetRestApiGetUserSchema.infer

export const WidgetRestApiGetSubjectSchema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'WidgetRestApi.get.Subject' })

export type WidgetRestApiGetSubject = typeof WidgetRestApiGetSubjectSchema.infer

export const WidgetRestApiGetSubject1Schema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'WidgetRestApi.get.Subject1' })

export type WidgetRestApiGetSubject1 = typeof WidgetRestApiGetSubject1Schema.infer

export const WidgetRestApiGetSchema = type({
  'changed_by?': WidgetRestApiGetUser1Schema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': WidgetRestApiGetUserSchema,
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'created_on_delta_humanized?': 'unknown',
  'description?': 'string | null',
  'editors?': type(WidgetRestApiGetSubjectSchema).array(),
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'props?': 'unknown',
  'revision?': 'number.integer',
  'schema_version?': 'number.integer',
  'uuid?': 'string.uuid | null',
  'viewers?': type(WidgetRestApiGetSubject1Schema).array(),
  widget_type: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
}).configure({ ref: 'WidgetRestApi.get' })

export type WidgetRestApiGet = typeof WidgetRestApiGetSchema.infer

export const WidgetRestApiGetListUser1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'WidgetRestApi.get_list.User1' })

export type WidgetRestApiGetListUser1 = typeof WidgetRestApiGetListUser1Schema.infer

export const WidgetRestApiGetListUserSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'WidgetRestApi.get_list.User' })

export type WidgetRestApiGetListUser = typeof WidgetRestApiGetListUserSchema.infer

export const WidgetRestApiGetListSubjectSchema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'WidgetRestApi.get_list.Subject' })

export type WidgetRestApiGetListSubject = typeof WidgetRestApiGetListSubjectSchema.infer

export const WidgetRestApiGetListSubject1Schema = type({
  'id?': 'number.integer',
  label: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  type: 'number.integer',
}).configure({ ref: 'WidgetRestApi.get_list.Subject1' })

export type WidgetRestApiGetListSubject1 = typeof WidgetRestApiGetListSubject1Schema.infer

export const WidgetRestApiGetListSchema = type({
  'changed_by?': WidgetRestApiGetListUser1Schema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': WidgetRestApiGetListUserSchema,
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'created_on_delta_humanized?': 'unknown',
  'description?': 'string | null',
  'editors?': type(WidgetRestApiGetListSubjectSchema).array(),
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'props?': 'unknown',
  'revision?': 'number.integer',
  'schema_version?': 'number.integer',
  'uuid?': 'string.uuid | null',
  'viewers?': type(WidgetRestApiGetListSubject1Schema).array(),
  widget_type: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
}).configure({ ref: 'WidgetRestApi.get_list' })

export type WidgetRestApiGetList = typeof WidgetRestApiGetListSchema.infer

export const WidgetRestApiPostSchema = type({
  'description?': type('string | null').describe(
    'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
  ),
  'editors?': type('number.integer[]').describe(
    'A list of subject IDs (users, roles, or groups) that can alter the widget.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('The display name of the widget.'),
  'props?': type({}).describe("The widget's type-specific values, as a JSON object."),
  'schema_version?': type('number.integer >= 1 | null').describe(
    "The version of the widget's schema that the props conform to.",
  ),
  'viewers?': type('number.integer[]').describe(
    'A list of subject IDs (users, roles, or groups) that can view the widget.',
  ),
  widget_type: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('The namespaced id of the registered widget this is an instance of.'),
}).configure({ ref: 'WidgetRestApi.post' })

export type WidgetRestApiPost = typeof WidgetRestApiPostSchema.infer

export const WidgetRestApiPutSchema = type({
  'description?': type('string | null').describe(
    'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
  ),
  'editors?': type('number.integer[]').describe(
    'A list of subject IDs (users, roles, or groups) that can alter the widget.',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('The display name of the widget.'),
  'props?': type({}).describe("The widget's type-specific values, as a JSON object."),
  'schema_version?': type('number.integer >= 1').describe(
    "The version of the widget's schema that the props conform to.",
  ),
  'viewers?': type('number.integer[]').describe(
    'A list of subject IDs (users, roles, or groups) that can view the widget.',
  ),
}).configure({ ref: 'WidgetRestApi.put' })

export type WidgetRestApiPut = typeof WidgetRestApiPutSchema.infer

export const AdvancedDataTypeConvertSchemaSchema = type({
  type: 'string',
  values: type('unknown[]').and(type('unknown[] >= 1')),
}).configure({ ref: 'advanced_data_type_convert_schema' })

export type AdvancedDataTypeConvertSchema = typeof AdvancedDataTypeConvertSchemaSchema.infer

export const ChartGetListSchemaSchema = type({
  'columns?': 'string[]',
  'filters?': type(
    type({
      col: 'string',
      opr: 'string',
      value: type(type(type('number').or('string')).or('boolean')).or(
        type('number | string | boolean').array(),
      ),
    }),
  ).array(),
  'include_archived_dashboards?': type('boolean').describe(
    "Append archived dashboards the caller may enumerate to each returned chart's dashboards, marked archived. Ignored unless soft delete is enabled.",
  ),
  'keys?': type(
    "'list_columns' | 'order_columns' | 'label_columns' | 'description_columns' | 'list_title' | 'none'",
  ).array(),
  'order_column?': 'string',
  'order_direction?': "'asc' | 'desc'",
  'page?': 'number.integer',
  'page_size?': 'number.integer',
  'select_columns?': 'string[]',
  'viz_type_order?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
    ).array(),
  )
    .and(type('unknown[] <= 256'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Visualization type slugs in display-name order. Used only when order_column is viz_type.',
    ),
}).configure({ ref: 'chart_get_list_schema' })

export type ChartGetListSchema = typeof ChartGetListSchemaSchema.infer

export const DatabaseCatalogsQuerySchemaSchema = type({ 'force?': 'boolean' }).configure({
  ref: 'database_catalogs_query_schema',
})

export type DatabaseCatalogsQuerySchema = typeof DatabaseCatalogsQuerySchemaSchema.infer

export const DatabaseSchemasQuerySchemaSchema = type({
  'catalog?': 'string',
  'force?': 'boolean',
  'upload_allowed?': 'boolean',
}).configure({ ref: 'database_schemas_query_schema' })

export type DatabaseSchemasQuerySchema = typeof DatabaseSchemasQuerySchemaSchema.infer

export const DatabaseTablesQuerySchemaSchema = type({
  'catalog_name?': 'string',
  'force?': 'boolean',
  schema_name: 'string',
}).configure({ ref: 'database_tables_query_schema' })

export type DatabaseTablesQuerySchema = typeof DatabaseTablesQuerySchemaSchema.infer

export const DeleteTagsSchemaSchema = type('string[]').configure({ ref: 'delete_tags_schema' })

export type DeleteTagsSchema = typeof DeleteTagsSchemaSchema.infer

export const GetDeleteIdsSchemaSchema = type('number.integer[]').configure({
  ref: 'get_delete_ids_schema',
})

export type GetDeleteIdsSchema = typeof GetDeleteIdsSchemaSchema.infer

export const GetExportIdsSchemaSchema = type('number.integer[]').configure({
  ref: 'get_export_ids_schema',
})

export type GetExportIdsSchema = typeof GetExportIdsSchemaSchema.infer

export const GetFavStarIdsSchema2Schema = type('number.integer[]').configure({
  ref: 'get_fav_star_ids_schema',
})

export type GetFavStarIdsSchema2 = typeof GetFavStarIdsSchema2Schema.infer

export const GetInfoSchemaSchema = type({
  'add_columns?': type({
    '[string]': type({ 'page?': 'number.integer', 'page_size?': 'number.integer' }),
  }),
  'edit_columns?': type({
    '[string]': type({ 'page?': 'number.integer', 'page_size?': 'number.integer' }),
  }),
  'keys?': type(
    "'add_columns' | 'edit_columns' | 'filters' | 'permissions' | 'add_title' | 'edit_title' | 'none'",
  ).array(),
}).configure({ ref: 'get_info_schema' })

export type GetInfoSchema = typeof GetInfoSchemaSchema.infer

export const GetItemSchemaSchema = type({
  'columns?': 'string[]',
  'keys?': type(
    "'show_columns' | 'description_columns' | 'label_columns' | 'show_title' | 'none'",
  ).array(),
}).configure({ ref: 'get_item_schema' })

export type GetItemSchema = typeof GetItemSchemaSchema.infer

export const GetListSchemaSchema = type({
  'columns?': 'string[]',
  'filters?': type(
    type({
      col: 'string',
      opr: 'string',
      value: type(type(type('number').or('string')).or('boolean')).or(
        type('number | string | boolean').array(),
      ),
    }),
  ).array(),
  'keys?': type(
    "'list_columns' | 'order_columns' | 'label_columns' | 'description_columns' | 'list_title' | 'none'",
  ).array(),
  'order_column?': 'string',
  'order_direction?': "'asc' | 'desc'",
  'page?': 'number.integer',
  'page_size?': 'number.integer',
  'select_columns?': 'string[]',
}).configure({ ref: 'get_list_schema' })

export type GetListSchema = typeof GetListSchemaSchema.infer

export const GetRecentActivitySchemaSchema = type({
  'actions?': 'string[]',
  'distinct?': 'boolean',
  'page?': 'number',
  'page_size?': 'number',
}).configure({ ref: 'get_recent_activity_schema' })

export type GetRecentActivitySchema = typeof GetRecentActivitySchemaSchema.infer

export const GetRelatedObjectsIdsSchemaSchema = type('number.integer[]').configure({
  ref: 'get_related_objects_ids_schema',
})

export type GetRelatedObjectsIdsSchema = typeof GetRelatedObjectsIdsSchemaSchema.infer

export const GetRelatedSchemaSchema = type({
  'filter?': 'string',
  'include_ids?': 'number.integer[]',
  'page?': 'number.integer',
  'page_size?': 'number.integer',
}).configure({ ref: 'get_related_schema' })

export type GetRelatedSchema = typeof GetRelatedSchemaSchema.infer

export const GetSlackChannelsSchemaSchema = type({
  'exact_match?': 'boolean',
  'force?': 'boolean',
  'page?': 'number.integer >= 0',
  'page_size?': 'number.integer >= 1',
  'search_string?': 'string',
  'types?': type("'public_channel' | 'private_channel'").array(),
}).configure({ ref: 'get_slack_channels_schema' })

export type GetSlackChannelsSchema = typeof GetSlackChannelsSchemaSchema.infer

export const QueriesGetUpdatedSinceSchemaSchema = type({ last_updated_ms: 'number' }).configure({
  ref: 'queries_get_updated_since_schema',
})

export type QueriesGetUpdatedSinceSchema = typeof QueriesGetUpdatedSinceSchemaSchema.infer

export const ScreenshotQuerySchemaSchema = type({
  'force?': 'boolean',
  'thumb_size?': 'number.integer[]',
  'window_size?': 'number.integer[]',
}).configure({ ref: 'screenshot_query_schema' })

export type ScreenshotQuerySchema = typeof ScreenshotQuerySchemaSchema.infer

export const SqlLabGetResultsSchemaSchema = type({ key: 'string' }).configure({
  ref: 'sql_lab_get_results_schema',
})

export type SqlLabGetResultsSchema = typeof SqlLabGetResultsSchemaSchema.infer

export const ThumbnailQuerySchemaSchema = type({ 'force?': 'boolean' }).configure({
  ref: 'thumbnail_query_schema',
})

export type ThumbnailQuerySchema = typeof ThumbnailQuerySchemaSchema.infer

export const ApiKeySecurityScheme = {
  bearerFormat: 'API Key',
  description: 'API key authentication using Bearer token',
  scheme: 'bearer',
  type: 'http',
}
export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
export const JwtRefreshSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const _400Response = {
  content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
  description: 'Bad request',
}
export const _401Response = {
  content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
  description: 'Unauthorized',
}
export const _403Response = {
  content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
  description: 'Forbidden',
}
export const _404Response = {
  content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
  description: 'Not found',
}
export const _410Response = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'errors?': type(
            type({
              'error_type?': type.enumerated(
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
              ),
              'extra?': type({}),
              'level?': "'info' | 'warning' | 'error'",
              'message?': 'string',
            }),
          ).array(),
          'message?': 'string',
        }),
      ),
    },
  },
  description: 'Gone',
}
export const _422Response = {
  content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
  description: 'Could not process entity',
}
export const _500Response = {
  content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
  description: 'Fatal error',
}
