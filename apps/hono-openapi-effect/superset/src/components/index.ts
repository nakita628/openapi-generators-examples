import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const ActivityChangedBySchema = Schema.Struct({
  first_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ActivityChangedBy' })

export type ActivityChangedBy = Schema.Schema.Type<typeof ActivityChangedBySchema>

export const ActivityImpactChartSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Chart id.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Chart name at the change's transaction — it may differ from the live name if the chart was renamed since.",
    }),
  ),
}).annotate({ identifier: 'ActivityImpactChart' })

export type ActivityImpactChart = Schema.Schema.Type<typeof ActivityImpactChartSchema>

export const ActivityImpactSchema = Schema.Struct({
  affected_charts: Schema.optionalKey(
    Schema.Array(ActivityImpactChartSchema).annotate({
      description:
        "The affected sibling charts (id + name), sorted by name — the detail behind the ``charts`` count, rendered as the rollup entry's hover tooltip. Capped at 50 entries per record; ``charts`` always carries the full count.",
    }),
  ),
  charts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of sibling charts on the path entity affected by the same related-record change at this transaction.',
    }),
  ),
}).annotate({ identifier: 'ActivityImpact' })

export type ActivityImpact = Schema.Schema.Type<typeof ActivityImpactSchema>

export const ActivityRecordSchema = Schema.Struct({
  action_kind: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['clone', 'import', 'restore'])).annotate({
      description:
        "Transaction-level avenue that produced this record's batch: ``restore`` / ``import`` / ``clone``. ``null`` for ordinary saves. All records sharing a ``transaction_id`` share the same action_kind. The schema's third ``*_kind`` column (entity_kind / kind / action_kind), at transaction scope.",
    }),
  ),
  changed_by: Schema.optionalKey(
    Schema.NullOr(ActivityChangedBySchema).annotate({
      description:
        'User who produced the change, or ``null`` when the saving user no longer exists in ``ab_user``.',
    }),
  ),
  creation_kind: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['pre_tracking', 'created', 'imported', 'unknown'])).annotate({
      description:
        'Set only on the synthetic starting-version record (``kind == "__creation__"``): how the entity came to exist. ``"pre_tracking"`` — a retroactive baseline for an entity that predates versioning; ``"created"`` — a creation with tracking on; ``"imported"`` — an import, attributed to the importing user; ``"unknown"`` — an unstamped starting version whose creation provenance cannot be established. Machine values: display copy is owned by the client.',
    }),
  ),
  entity_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True iff the source entity is hard-deleted (no live row by ``entity_id``). False for live and soft-deleted entities.',
    }),
  ),
  entity_deletion_state: Schema.optionalKey(
    Schema.NullOr(Schema.Literal('soft_deleted')).annotate({
      description:
        'Present when the source entity has non-null ``deleted_at`` Absent or ``null`` otherwise.',
    }),
  ),
  entity_kind: Schema.optionalKey(
    Schema.Literals(['dashboard', 'chart', 'dataset']).annotate({
      description:
        'User-facing kind of the source entity: one of ``"dashboard"`` / ``"chart"`` / ``"dataset"``.',
    }),
  ),
  entity_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the source entity *at the time of the change* — denormalized from the validity-strategy shadow row, or from the capture-time payload for ``__archive__`` records. Preserved across renames; redacted for deleted related entities.',
    }),
  ),
  entity_uuid: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'UUID of the source entity; ``null`` only when ``entity_deleted: true`` (the entity has been hard-deleted since the change was recorded).',
    }),
  ),
  first_tracked_save: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True when this record's transaction is the entity's FIRST tracked save (first UPDATE after the retroactive baseline). Such transactions can carry dozens of params-normalization records for entities that predate versioning; clients use the marker to collapse them rather than render each delta as a user edit. Matched against the LIVE row's (id, uuid), so it is always false for hard-deleted entities (no live row) and for shadow rows predating the entity's current uuid.",
    }),
  ),
  from_value: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: "Prior value; ``null`` = didn't exist.",
    }),
  ),
  impact: Schema.optionalKey(
    Schema.NullOr(ActivityImpactSchema).annotate({
      description:
        'Optional dependent-count for ``source: "related"`` records — e.g., ``{"charts": 4}`` for a dataset edit that affected 4 charts on the path dashboard at the change\'s transaction. Absent for ``source: "self"`` records and for related records without dependents.',
    }),
  ),
  issued_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UTC timestamp; primary ordering key (DESC).' }),
  ),
  kind: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Content category — what kind of thing changed. ``field`` is the fallback for scalar changes without a more specific category. Per-record. ``__archive__`` announces a chart archive in related dashboard activity only.',
    }),
  ),
  operation: Schema.optionalKey(
    Schema.Literals(['add', 'remove', 'move', 'edit', 'update', 'announce']).annotate({
      description:
        'Per-record verb: ``add`` / ``remove`` / ``move`` / ``edit``. Explicit instead of inferred from ``from_value`` / ``to_value`` null-tests. ``move`` only fires for layout records.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        "Pure navigation address — no verb or kind embedded. Examples: ``['slice_name']``, ``['params', 'adhoc_filters', 'country']``, ``['CHART-x']`` for a layout add/remove/move, ``['HEADER-y', 'text']`` for a layout edit leaf. The verb lives in ``operation``, the element type in ``kind``.",
    }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['self', 'related']).annotate({
      description:
        '``"self"`` if ``(entity_kind, entity_id)`` matches the path entity; else ``"related"``. Drives the frontend\'s no-group-under-save rendering rule.',
    }),
  ),
  summary: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Synthesized headline for ``source: "related"`` records — e.g., ``"Dataset updated: Sales Transactions"`` or ``"Chart archived: Sales"``. Empty string for ``source: "self"`` records, except ``__meta__`` self records (e.g. restore announcements), which carry their own headline.',
    }),
  ),
  to_value: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        "New value; ``null`` = removed. For ``__archive__``, an object with the archived chart's ``entity_uuid`` and capture-time ``entity_name``; null when related detail is redacted.",
    }),
  ),
  transaction_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Stable secondary ordering key; never reused.',
    }),
  ),
  version_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Stable UUIDv5 identifier for the source version (``derive_version_uuid(entity_uuid, transaction_id)``). Identical to what ``/versions/<version_uuid>/`` would return for the same change.',
    }),
  ),
}).annotate({ identifier: 'ActivityRecord' })

export type ActivityRecord = Schema.Schema.Type<typeof ActivityRecordSchema>

export const ActivityResponseSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total record count across all pages (the filtered + denormalized stream), not just the current page. When ``truncated`` is true this is a floor (the count within the fetched window), not the absolute total.',
    }),
  ),
  result: Schema.optionalKey(Schema.Array(ActivityRecordSchema)),
  truncated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when the request hit the per-request fetch ceiling and older records exist beyond the returned window. Narrow the time range (``since``/``until``) to see them.',
    }),
  ),
}).annotate({ identifier: 'ActivityResponse' })

export type ActivityResponse = Schema.Schema.Type<typeof ActivityResponseSchema>

export const AdvancedDataTypeSchemaSchema = Schema.Struct({
  display_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The string representation of the parsed values' }),
  ),
  error_message: Schema.optionalKey(Schema.String),
  valid_filter_operators: Schema.optionalKey(Schema.Array(Schema.String)),
  values: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'parsed value (can be any value)' })),
  ),
}).annotate({ identifier: 'AdvancedDataTypeSchema' })

export type AdvancedDataTypeSchema = Schema.Schema.Type<typeof AdvancedDataTypeSchemaSchema>

export const AnnotationLayerSchema = Schema.Struct({
  annotationType: Schema.optionalKey(
    Schema.Literals(['FORMULA', 'INTERVAL', 'EVENT', 'TIME_SERIES']).annotate({
      description: 'Type of annotation layer',
    }),
  ),
  color: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Layer color' })),
  descriptionColumns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Columns to use as the description. If none are provided, all will be shown.',
    }),
  ),
  hideLine: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Should line be hidden. Only applies to line annotations',
    }),
  ),
  intervalEndColumn: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Column containing end of interval. Only applies to interval layers',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name of layer' }),
  opacity: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['', 'opacityLow', 'opacityMedium', 'opacityHigh'])).annotate({
      description: 'Opacity of layer',
    }),
  ),
  overrides: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.Unknown))).annotate({
      description: 'which properties should be overridable',
    }),
  ),
  show: Schema.Boolean.annotate({ description: 'Should the layer be shown' }),
  showLabel: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Should the label always be shown' }),
  ),
  showMarkers: Schema.Boolean.annotate({
    description: 'Should markers be shown. Only applies to line annotations.',
  }),
  sourceType: Schema.optionalKey(
    Schema.Literals(['', 'line', 'NATIVE', 'table']).annotate({
      description: 'Type of source for annotation data',
    }),
  ),
  style: Schema.optionalKey(
    Schema.Literals(['dashed', 'dotted', 'solid', 'longDashed']).annotate({
      description: 'Line style. Only applies to time-series annotations',
    }),
  ),
  timeColumn: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Column with event date or interval start date',
    }),
  ),
  titleColumn: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Column with title' }),
  ),
  value: Schema.Unknown.annotate({
    description:
      'For formula annotations, this contains the formula. For other types, this is the primary key of the source object.',
  }),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Width of annotation line',
    }),
  ),
}).annotate({ identifier: 'AnnotationLayer' })

export type AnnotationLayer = Schema.Schema.Type<typeof AnnotationLayerSchema>

export const AnnotationLayerRestApiGetSchema = Schema.Struct({
  descr: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'AnnotationLayerRestApi.get' })

export type AnnotationLayerRestApiGet = Schema.Schema.Type<typeof AnnotationLayerRestApiGetSchema>

export const AnnotationLayerRestApiGetListUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'AnnotationLayerRestApi.get_list.User1' })

export type AnnotationLayerRestApiGetListUser1 = Schema.Schema.Type<
  typeof AnnotationLayerRestApiGetListUser1Schema
>

export const AnnotationLayerRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'AnnotationLayerRestApi.get_list.User' })

export type AnnotationLayerRestApiGetListUser = Schema.Schema.Type<
  typeof AnnotationLayerRestApiGetListUserSchema
>

export const AnnotationLayerRestApiGetListSchema = Schema.Struct({
  changed_by: Schema.optionalKey(AnnotationLayerRestApiGetListUser1Schema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(AnnotationLayerRestApiGetListUserSchema),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  descr: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'AnnotationLayerRestApi.get_list' })

export type AnnotationLayerRestApiGetList = Schema.Schema.Type<
  typeof AnnotationLayerRestApiGetListSchema
>

export const AnnotationLayerRestApiPostSchema = Schema.Struct({
  descr: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Give a description for this annotation layer',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: 'The annotation layer name' }),
}).annotate({ identifier: 'AnnotationLayerRestApi.post' })

export type AnnotationLayerRestApiPost = Schema.Schema.Type<typeof AnnotationLayerRestApiPostSchema>

export const AnnotationLayerRestApiPutSchema = Schema.Struct({
  descr: Schema.optionalKey(
    Schema.String.annotate({ description: 'Give a description for this annotation layer' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({ description: 'The annotation layer name' }),
  ),
}).annotate({ identifier: 'AnnotationLayerRestApi.put' })

export type AnnotationLayerRestApiPut = Schema.Schema.Type<typeof AnnotationLayerRestApiPutSchema>

export const AnnotationRestApiGetAnnotationLayerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'AnnotationRestApi.get.AnnotationLayer' })

export type AnnotationRestApiGetAnnotationLayer = Schema.Schema.Type<
  typeof AnnotationRestApiGetAnnotationLayerSchema
>

export const AnnotationRestApiGetSchema = Schema.Struct({
  end_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  json_metadata: Schema.optionalKey(Schema.NullOr(Schema.String)),
  layer: AnnotationRestApiGetAnnotationLayerSchema,
  long_descr: Schema.optionalKey(Schema.NullOr(Schema.String)),
  short_descr: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ),
  ),
  start_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
}).annotate({ identifier: 'AnnotationRestApi.get' })

export type AnnotationRestApiGet = Schema.Schema.Type<typeof AnnotationRestApiGetSchema>

export const AnnotationRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'AnnotationRestApi.get_list.User' })

export type AnnotationRestApiGetListUser = Schema.Schema.Type<
  typeof AnnotationRestApiGetListUserSchema
>

export const AnnotationRestApiGetListUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'AnnotationRestApi.get_list.User1' })

export type AnnotationRestApiGetListUser1 = Schema.Schema.Type<
  typeof AnnotationRestApiGetListUser1Schema
>

export const AnnotationRestApiGetListSchema = Schema.Struct({
  changed_by: Schema.optionalKey(AnnotationRestApiGetListUserSchema),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(AnnotationRestApiGetListUser1Schema),
  end_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  long_descr: Schema.optionalKey(Schema.NullOr(Schema.String)),
  short_descr: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ),
  ),
  start_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
}).annotate({ identifier: 'AnnotationRestApi.get_list' })

export type AnnotationRestApiGetList = Schema.Schema.Type<typeof AnnotationRestApiGetListSchema>

export const AnnotationRestApiPostSchema = Schema.Struct({
  end_dttm: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The annotation end date time' }),
  json_metadata: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'JSON metadata' }),
  ),
  long_descr: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A long description' }),
  ),
  short_descr: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({ description: 'A short description' }),
  start_dttm: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The annotation start date time' }),
}).annotate({ identifier: 'AnnotationRestApi.post' })

export type AnnotationRestApiPost = Schema.Schema.Type<typeof AnnotationRestApiPostSchema>

export const AnnotationRestApiPutSchema = Schema.Struct({
  end_dttm: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The annotation end date time' }),
  ),
  json_metadata: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'JSON metadata' }),
  ),
  long_descr: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A long description' }),
  ),
  short_descr: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'A short description' }),
  ),
  start_dttm: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The annotation start date time' }),
  ),
}).annotate({ identifier: 'AnnotationRestApi.put' })

export type AnnotationRestApiPut = Schema.Schema.Type<typeof AnnotationRestApiPutSchema>

export const AvailableDomainsSchemaSchema = Schema.Struct({
  domains: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'AvailableDomainsSchema' })

export type AvailableDomainsSchema = Schema.Schema.Type<typeof AvailableDomainsSchemaSchema>

export const DatasourceSchema = Schema.Struct({
  catalog: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Datasource catalog' }),
  ),
  database_name: Schema.optionalKey(Schema.String.annotate({ description: 'Datasource name' })),
  datasource_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The datasource name.' }),
  ),
  datasource_type: Schema.Literals([
    'table',
    'dataset',
    'query',
    'saved_query',
    'view',
    'semantic_view',
  ]).annotate({ description: 'The type of dataset/datasource identified on `datasource_id`.' }),
  schema: Schema.optionalKey(Schema.String.annotate({ description: 'Datasource schema' })),
}).annotate({ identifier: 'Datasource' })

export type Datasource = Schema.Schema.Type<typeof DatasourceSchema>

export const CacheInvalidationRequestSchemaSchema = Schema.Struct({
  datasource_uids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The uid of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_uid` ',
    }),
  ),
  datasources: Schema.optionalKey(
    Schema.Array(DatasourceSchema).annotate({
      description: 'A list of the data source and database names',
    }),
  ),
}).annotate({ identifier: 'CacheInvalidationRequestSchema' })

export type CacheInvalidationRequestSchema = Schema.Schema.Type<
  typeof CacheInvalidationRequestSchemaSchema
>

export const CacheRestApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'CacheRestApi.get' })

export type CacheRestApiGet = Schema.Schema.Type<typeof CacheRestApiGetSchema>

export const CacheRestApiGetListSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'CacheRestApi.get_list' })

export type CacheRestApiGetList = Schema.Schema.Type<typeof CacheRestApiGetListSchema>

export const CacheRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'CacheRestApi.post' })

export type CacheRestApiPost = Schema.Schema.Type<typeof CacheRestApiPostSchema>

export const CacheRestApiPutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'CacheRestApi.put' })

export type CacheRestApiPut = Schema.Schema.Type<typeof CacheRestApiPutSchema>

export const CanvasRestApiGetUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'CanvasRestApi.get.User' })

export type CanvasRestApiGetUser = Schema.Schema.Type<typeof CanvasRestApiGetUserSchema>

export const CanvasRestApiGetUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'CanvasRestApi.get.User1' })

export type CanvasRestApiGetUser1 = Schema.Schema.Type<typeof CanvasRestApiGetUser1Schema>

export const CanvasRestApiGetSubjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'CanvasRestApi.get.Subject' })

export type CanvasRestApiGetSubject = Schema.Schema.Type<typeof CanvasRestApiGetSubjectSchema>

export const CanvasRestApiGetThemeSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  json_data: Schema.optionalKey(Schema.NullOr(Schema.String)),
  theme_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'CanvasRestApi.get.Theme' })

export type CanvasRestApiGetTheme = Schema.Schema.Type<typeof CanvasRestApiGetThemeSchema>

export const CanvasRestApiGetSubject1Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'CanvasRestApi.get.Subject1' })

export type CanvasRestApiGetSubject1 = Schema.Schema.Type<typeof CanvasRestApiGetSubject1Schema>

export const CanvasRestApiGetSchema = Schema.Struct({
  certification_details: Schema.optionalKey(Schema.NullOr(Schema.String)),
  certified_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changed_by: Schema.optionalKey(CanvasRestApiGetUserSchema),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(CanvasRestApiGetUser1Schema),
  css: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  editors: Schema.optionalKey(Schema.Array(CanvasRestApiGetSubjectSchema)),
  external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_managed_externally: Schema.optionalKey(Schema.Boolean),
  revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  slug: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  theme: Schema.optionalKey(CanvasRestApiGetThemeSchema),
  theme_id: Schema.NullOr(Schema.Unknown).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  viewers: Schema.optionalKey(Schema.Array(CanvasRestApiGetSubject1Schema)),
}).annotate({ identifier: 'CanvasRestApi.get' })

export type CanvasRestApiGet = Schema.Schema.Type<typeof CanvasRestApiGetSchema>

export const CanvasRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'CanvasRestApi.get_list.User' })

export type CanvasRestApiGetListUser = Schema.Schema.Type<typeof CanvasRestApiGetListUserSchema>

export const CanvasRestApiGetListUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'CanvasRestApi.get_list.User1' })

export type CanvasRestApiGetListUser1 = Schema.Schema.Type<typeof CanvasRestApiGetListUser1Schema>

export const CanvasRestApiGetListSubjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'CanvasRestApi.get_list.Subject' })

export type CanvasRestApiGetListSubject = Schema.Schema.Type<
  typeof CanvasRestApiGetListSubjectSchema
>

export const CanvasRestApiGetListSchema = Schema.Struct({
  certification_details: Schema.optionalKey(Schema.NullOr(Schema.String)),
  certified_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changed_by: Schema.optionalKey(CanvasRestApiGetListUserSchema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(CanvasRestApiGetListUser1Schema),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  editors: Schema.optionalKey(Schema.Array(CanvasRestApiGetListSubjectSchema)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  slug: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
}).annotate({ identifier: 'CanvasRestApi.get_list' })

export type CanvasRestApiGetList = Schema.Schema.Type<typeof CanvasRestApiGetListSchema>

export const CanvasRestApiPostSchema = Schema.Struct({
  certification_details: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Details of the certification.' }),
  ),
  certified_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Person or group that has certified this canvas.',
    }),
  ),
  css: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Custom CSS applied to the canvas page.',
    }),
  ),
  definition: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Initial canvas definition. Changed afterwards only through the definition operations endpoint.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'What the canvas shows, for readers and agents.',
    }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
      }),
    ),
  ),
  external_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Where the canvas is managed when managed externally.',
    }),
  ),
  is_managed_externally: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the canvas is managed by an external system, e.g. as code.',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^(?!\d+$)(?!list$)[\w-]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
    }),
  ),
  theme_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Theme applied to the canvas; the default theme when unset.',
    }),
  ),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({ description: "The canvas' title." }),
  viewers: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Subject ids (users, roles or groups) that can view the canvas.',
      }),
    ),
  ),
}).annotate({ identifier: 'CanvasRestApi.post' })

export type CanvasRestApiPost = Schema.Schema.Type<typeof CanvasRestApiPostSchema>

export const CanvasRestApiPutSchema = Schema.Struct({
  certification_details: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Details of the certification.' }),
  ),
  certified_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Person or group that has certified this canvas.',
    }),
  ),
  css: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Custom CSS applied to the canvas page.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'What the canvas shows, for readers and agents.',
    }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
      }),
    ),
  ),
  external_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Where the canvas is managed when managed externally.',
    }),
  ),
  is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  slug: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^(?!\d+$)(?!list$)[\w-]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
    }),
  ),
  theme_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Theme applied to the canvas; the default theme when unset.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: "The canvas' title." }),
  ),
  viewers: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Subject ids (users, roles or groups) that can view the canvas.',
      }),
    ),
  ),
}).annotate({ identifier: 'CanvasRestApi.put' })

export type CanvasRestApiPut = Schema.Schema.Type<typeof CanvasRestApiPutSchema>

export const CatalogsResponseSchemaSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'A database catalog name' })),
  ),
}).annotate({ identifier: 'CatalogsResponseSchema' })

export type CatalogsResponseSchema = Schema.Schema.Type<typeof CatalogsResponseSchemaSchema>

export const ChartCacheScreenshotResponseSchemaSchema = Schema.Struct({
  cache_key: Schema.optionalKey(Schema.String.annotate({ description: 'The cache key' })),
  chart_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url to render the chart' }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url to fetch the screenshot' }),
  ),
  task_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The status of the async screenshot' }),
  ),
  task_updated_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of the last change in status' }),
  ),
}).annotate({ identifier: 'ChartCacheScreenshotResponseSchema' })

export type ChartCacheScreenshotResponseSchema = Schema.Schema.Type<
  typeof ChartCacheScreenshotResponseSchemaSchema
>

export const ChartCacheWarmUpRequestSchemaSchema = Schema.Struct({
  chart_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The ID of the chart to warm up cache for',
  }),
  dashboard_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the dashboard to get filters for when warming cache',
    }),
  ),
  extra_filters: Schema.optionalKey(
    Schema.String.annotate({ description: 'Extra filters to apply when warming up cache' }),
  ),
}).annotate({ identifier: 'ChartCacheWarmUpRequestSchema' })

export type ChartCacheWarmUpRequestSchema = Schema.Schema.Type<
  typeof ChartCacheWarmUpRequestSchemaSchema
>

export const ChartCacheWarmUpResponseSingleSchema = Schema.Struct({
  chart_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the chart the status belongs to',
    }),
  ),
  viz_error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error that occurred when warming cache for chart' }),
  ),
  viz_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status of the underlying query for the viz' }),
  ),
}).annotate({ identifier: 'ChartCacheWarmUpResponseSingle' })

export type ChartCacheWarmUpResponseSingle = Schema.Schema.Type<
  typeof ChartCacheWarmUpResponseSingleSchema
>

export const ChartCacheWarmUpResponseSchemaSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(ChartCacheWarmUpResponseSingleSchema).annotate({
      description: "A list of each chart's warmup status and errors if any",
    }),
  ),
}).annotate({ identifier: 'ChartCacheWarmUpResponseSchema' })

export type ChartCacheWarmUpResponseSchema = Schema.Schema.Type<
  typeof ChartCacheWarmUpResponseSchemaSchema
>

export const ChartDataColumnSchema = Schema.Struct({
  column_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the target column',
      jsonSchemaExamples: ['mycol'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of target column',
      jsonSchemaExamples: ['BIGINT'],
    }),
  ),
}).annotate({ identifier: 'ChartDataColumn' })

export type ChartDataColumn = Schema.Schema.Type<typeof ChartDataColumnSchema>

export const ChartDataAdhocMetricSchemaSchema = Schema.Struct({
  aggregate: Schema.optionalKey(
    Schema.Literals([
      'AVG',
      'COUNT',
      'COUNT_DISTINCT',
      'MAX',
      'MIN',
      'SUM',
      'MEDIAN',
      'STDDEV_SAMP',
      'VAR_SAMP',
    ]).annotate({ description: 'Aggregation operator.Only required for simple expression types.' }),
  ),
  column: Schema.optionalKey(ChartDataColumnSchema),
  expressionType: Schema.Literals(['SIMPLE', 'SQL']).annotate({
    description: 'Simple or SQL metric',
    jsonSchemaExamples: ['SQL'],
  }),
  hasCustomLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When false, the label will be automatically generated based on the aggregate expression. When true, a custom label has to be specified.',
      jsonSchemaExamples: [true],
    }),
  ),
  isExtra: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the filter has been added by a filter component as opposed to being a part of the original query.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label for the metric. Is automatically generated unlesshasCustomLabel is true, in which case label must be defined.',
      jsonSchemaExamples: ['Weighted observations'],
    }),
  ),
  optionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier. Can be any string value, as long as all metrics have a unique identifier. If undefined, a random namewill be generated.',
      jsonSchemaExamples: ['metric_aec60732-fac0-4b17-b736-93f1a5c93e30'],
    }),
  ),
  sqlExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The metric as defined by a SQL aggregate expression. Only required for SQL expression type.',
      jsonSchemaExamples: ['SUM(weight * observations) / SUM(weight)'],
    }),
  ),
  timeGrain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional time grain for temporal filters',
      jsonSchemaExamples: ['PT1M'],
    }),
  ),
}).annotate({ identifier: 'ChartDataAdhocMetricSchema' })

export type ChartDataAdhocMetricSchema = Schema.Schema.Type<typeof ChartDataAdhocMetricSchemaSchema>

export const ChartDataAggregateOptionsSchemaSchema = Schema.Struct({
  aggregates: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      jsonSchemaExamples: [
        { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
      ],
    }),
  ),
  groupby: Schema.Array(Schema.String.annotate({ description: 'Columns by which to group by' })),
}).annotate({ identifier: 'ChartDataAggregateOptionsSchema' })

export type ChartDataAggregateOptionsSchema = Schema.Schema.Type<
  typeof ChartDataAggregateOptionsSchemaSchema
>

export const ChartDataAsyncResponseSchemaSchema = Schema.Struct({
  cursor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Status-changes recovery cursor captured before any task was created. The client polls `/api/v1/task/status_changes` from it and is guaranteed to observe each task's completion.",
    }),
  ),
  tab_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The per-client (e.g. browser-tab) id echoed back when the caller advertised one, so a later cancel detaches exactly that client. Absent when the caller supplied none.',
    }),
  ),
  task_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "UUIDs of the scheduled GTF tasks (one per QueryObject that missed the cache), in query order. The client polls `/api/v1/task/status_changes`, aggregates these tasks' statuses, and re-issues this request once they all succeed.",
    }),
  ),
}).annotate({ identifier: 'ChartDataAsyncResponseSchema' })

export type ChartDataAsyncResponseSchema = Schema.Schema.Type<
  typeof ChartDataAsyncResponseSchemaSchema
>

export const ChartDataBoxplotOptionsSchemaSchema = Schema.Struct({
  groupby: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(Schema.String.annotate({ description: 'Columns by which to group the query.' })),
    ),
  ),
  metrics: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({
      description:
        'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics. When metrics is undefined or null, the query is executed without a groupby. However, when metrics is an array (length >= 0), a groupby clause is added to the query.',
    }),
  ),
  percentiles: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Upper and lower percentiles for percentile whisker type.',
      jsonSchemaExamples: [[1, 99]],
    }),
  ),
  whisker_type: Schema.Literals(['tukey', 'min/max', 'percentile']).annotate({
    description: 'Whisker type. Any numpy function will work.',
    jsonSchemaExamples: ['tukey'],
  }),
}).annotate({ identifier: 'ChartDataBoxplotOptionsSchema' })

export type ChartDataBoxplotOptionsSchema = Schema.Schema.Type<
  typeof ChartDataBoxplotOptionsSchemaSchema
>

export const ChartDataContributionOptionsSchemaSchema = Schema.Struct({
  orientation: Schema.Literals(['row', 'column']).annotate({
    description: 'Should cell values be calculated across the row or column.',
    jsonSchemaExamples: ['row'],
  }),
}).annotate({ identifier: 'ChartDataContributionOptionsSchema' })

export type ChartDataContributionOptionsSchema = Schema.Schema.Type<
  typeof ChartDataContributionOptionsSchemaSchema
>

export const ChartDataDatasourceSchema = Schema.Struct({
  id: Schema.Unknown.annotate({ description: 'Datasource id or uuid' }),
  type: Schema.optionalKey(
    Schema.Literals(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view']).annotate(
      { description: 'Datasource type' },
    ),
  ),
}).annotate({ identifier: 'ChartDataDatasource' })

export type ChartDataDatasource = Schema.Schema.Type<typeof ChartDataDatasourceSchema>

export const ChartDataExtrasSchema = Schema.Struct({
  column_order: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        "Ordered list of column names for result ordering. Used to preserve user's column reordering (including mixed dimension columns and metrics)",
    }),
  ),
  having: Schema.optionalKey(
    Schema.String.annotate({
      description: 'HAVING clause to be added to aggregate queries using AND operator.',
    }),
  ),
  instant_time_comparison_range: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'This is only set using the new time comparison controls that is made available in some plugins behind the experimental feature flag.',
    }),
  ),
  relative_end: Schema.optionalKey(
    Schema.Literals(['today', 'now']).annotate({
      description:
        'End time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
    }),
  ),
  relative_start: Schema.optionalKey(
    Schema.Literals(['today', 'now']).annotate({
      description:
        'Start time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
    }),
  ),
  semantic_selection_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Identity encoding used for semantic member selections.',
    }),
  ),
  time_grain_sqla: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'To what level of granularity should the temporal column be aggregated. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
      jsonSchemaExamples: ['P1D'],
    }),
  ),
  transpile_to_dialect: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true, WHERE/HAVING clauses will be transpiled to the target database dialect using SQLGlot.',
    }),
  ),
  where: Schema.optionalKey(
    Schema.String.annotate({
      description: 'WHERE clause to be added to queries using AND operator.',
    }),
  ),
}).annotate({ identifier: 'ChartDataExtras' })

export type ChartDataExtras = Schema.Schema.Type<typeof ChartDataExtrasSchema>

export const ChartDataFilterSchema = Schema.Struct({
  col: Schema.Unknown.annotate({
    description:
      'The column to filter by. Can be either a string (physical or saved expression) or an object (adhoc column)',
    jsonSchemaExamples: ['country'],
  }),
  grain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional time grain for temporal filters',
      jsonSchemaExamples: ['PT1M'],
    }),
  ),
  isExtra: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the filter has been added by a filter component as opposed to being a part of the original query.',
    }),
  ),
  op: Schema.Literals([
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
  ]).annotate({ description: 'The comparison operator.', jsonSchemaExamples: ['IN'] }),
  val: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'The value or values to compare against. Can be a string, integer, decimal, None or list, depending on the operator.',
      jsonSchemaExamples: [['China', 'France', 'Japan']],
    }),
  ),
}).annotate({ identifier: 'ChartDataFilter' })

export type ChartDataFilter = Schema.Schema.Type<typeof ChartDataFilterSchema>

export const ChartDataGeodeticParseOptionsSchemaSchema = Schema.Struct({
  altitude: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of target column for decoded altitude. If omitted, altitude information in geodetic string is ignored.',
    }),
  ),
  geodetic: Schema.String.annotate({
    description: 'Name of source column containing geodetic point strings',
  }),
  latitude: Schema.String.annotate({ description: 'Name of target column for decoded latitude' }),
  longitude: Schema.String.annotate({ description: 'Name of target column for decoded longitude' }),
}).annotate({ identifier: 'ChartDataGeodeticParseOptionsSchema' })

export type ChartDataGeodeticParseOptionsSchema = Schema.Schema.Type<
  typeof ChartDataGeodeticParseOptionsSchemaSchema
>

export const ChartDataGeohashDecodeOptionsSchemaSchema = Schema.Struct({
  geohash: Schema.String.annotate({
    description: 'Name of source column containing geohash string',
  }),
  latitude: Schema.String.annotate({ description: 'Name of target column for decoded latitude' }),
  longitude: Schema.String.annotate({ description: 'Name of target column for decoded longitude' }),
}).annotate({ identifier: 'ChartDataGeohashDecodeOptionsSchema' })

export type ChartDataGeohashDecodeOptionsSchema = Schema.Schema.Type<
  typeof ChartDataGeohashDecodeOptionsSchemaSchema
>

export const ChartDataGeohashEncodeOptionsSchemaSchema = Schema.Struct({
  geohash: Schema.String.annotate({
    description: 'Name of target column for encoded geohash string',
  }),
  latitude: Schema.String.annotate({ description: 'Name of source latitude column' }),
  longitude: Schema.String.annotate({ description: 'Name of source longitude column' }),
}).annotate({ identifier: 'ChartDataGeohashEncodeOptionsSchema' })

export type ChartDataGeohashEncodeOptionsSchema = Schema.Schema.Type<
  typeof ChartDataGeohashEncodeOptionsSchemaSchema
>

export const ChartDataPivotOptionsSchemaSchema = Schema.Struct({
  aggregates: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      jsonSchemaExamples: [
        { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
      ],
    }),
  ),
  column_fill_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value to replace missing pivot columns names with.' }),
  ),
  columns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Columns to group by on the table columns',
    }),
  ),
  drop_missing_columns: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Do not include columns whose entries are all missing (default: `true`).',
    }),
  ),
  index: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'Columns to group by on the table index (=rows)' }),
  marginal_distribution_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of marginal distribution row/column. (default: `All`)',
    }),
  ),
  marginal_distributions: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Add totals for row/column. (default: `false`)' }),
  ),
  metric_fill_value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Value to replace missing values with in aggregate calculations.',
    }),
  ),
}).annotate({ identifier: 'ChartDataPivotOptionsSchema' })

export type ChartDataPivotOptionsSchema = Schema.Schema.Type<
  typeof ChartDataPivotOptionsSchemaSchema
>

export const ChartDataPostProcessingOperationSchema = Schema.Struct({
  operation: Schema.String.annotate({
    description: 'Post processing operation type',
    jsonSchemaExamples: ['aggregate'],
  }),
  options: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Options specifying how to perform the operation. Please refer to the respective post processing operation option schemas. For example, `ChartDataPostProcessingOperationOptions` specifies the required options for the pivot operation.',
      jsonSchemaExamples: [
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
}).annotate({ identifier: 'ChartDataPostProcessingOperation' })

export type ChartDataPostProcessingOperation = Schema.Schema.Type<
  typeof ChartDataPostProcessingOperationSchema
>

export const ChartDataProphetOptionsSchemaSchema = Schema.Struct({
  confidence_interval: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({ description: 'Width of predicted confidence interval', jsonSchemaExamples: [0.8] }),
  daily_seasonality: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Should daily seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      jsonSchemaExamples: [false],
    }),
  ),
  index: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the column holding the x-axis data. Defaults to `__timestamp`.',
      jsonSchemaExamples: ['__timestamp'],
    }),
  ),
  periods: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Time periods (in units of `time_grain`) to predict into the future',
    jsonSchemaExamples: [7],
  }),
  time_grain: Schema.Literals([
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
  ]).annotate({
    description:
      'Time grain used to specify time period increments in prediction. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
    jsonSchemaExamples: ['P1D'],
  }),
  weekly_seasonality: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Should weekly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      jsonSchemaExamples: [false],
    }),
  ),
  yearly_seasonality: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Should yearly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ identifier: 'ChartDataProphetOptionsSchema' })

export type ChartDataProphetOptionsSchema = Schema.Schema.Type<
  typeof ChartDataProphetOptionsSchemaSchema
>

export const ChartDataQueryObjectSchema = Schema.Struct({
  annotation_layers: Schema.optionalKey(
    Schema.NullOr(Schema.Array(AnnotationLayerSchema)).annotate({
      description: 'Annotation layers to apply to chart',
    }),
  ),
  applied_time_extras: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'A mapping of temporal extras that have been applied to the query',
      jsonSchemaExamples: [{ __time_range: '1 year ago : now' }],
    }),
  ),
  apply_fetch_values_predicate: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Add fetch values predicate (where clause) to query if defined in datasource',
    }),
  ),
  columns: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({
      description: 'Columns which to select in the query.',
    }),
  ),
  datasource: Schema.optionalKey(Schema.NullOr(ChartDataDatasourceSchema)),
  extras: Schema.optionalKey(
    Schema.NullOr(ChartDataExtrasSchema).annotate({
      description: 'Extra parameters to add to the query.',
    }),
  ),
  filters: Schema.optionalKey(Schema.NullOr(Schema.Array(ChartDataFilterSchema))),
  force_nonce: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Per-query forced-refresh idempotency token: the async task's UUID (as returned in the 202 `task_ids`, in query order). Sent on the synchronous read-back of a forced refresh so it reads the result the task warmed instead of recomputing. Because the token is the task's identity, concurrent refreshes joining the same shared task read back under the same token. Ignored when `force` is false.",
    }),
  ),
  granularity: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Name of temporal column used for time filtering. ',
    }),
  ),
  granularity_sqla: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  group_others_when_limit_reached: Schema.NullOr(Schema.Boolean)
    .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
    .annotate({
      description:
        "When true, groups remaining series into an 'Others' category when series limit is reached. Prevents incomplete data.",
    }),
  groupby: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({
      description:
        'Columns by which to group the query. This field is deprecated, use `columns` instead.',
    }),
  ),
  grouping_sets: Schema.NullOr(Schema.Array(Schema.Array(Schema.String)))
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Rollup levels for non-additive totals: each entry is the list of groupby columns to group at that level (e.g. the empty list is the grand total). When set and the engine supports it, the levels are computed in a single GROUPING SETS query.',
    }),
  having: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'HAVING clause to be added to aggregate queries using AND operator. This field is deprecated and should be passed to `extras`.',
      jsonSchemaDeprecated: true,
    }),
  ),
  is_rowcount: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Should the rowcount of the actual query be returned',
    }),
  ),
  is_timeseries: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Is the `query_object` a timeseries.' }),
  ),
  metrics: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({
      description:
        'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
    }),
  ),
  order_desc: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Reverse order. Default: `false`' }),
  ),
  orderby: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({
      description:
        'Expects a list of lists where the first element is the column name which to sort by, and the second element is a boolean.',
      jsonSchemaExamples: [
        [
          ['my_col_1', false],
          ['my_col_2', true],
        ],
      ],
    }),
  ),
  post_processing: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.NullOr(ChartDataPostProcessingOperationSchema))).annotate({
      description:
        'Post processing operations to be applied to the result set. Operations are applied to the result set in sequential order.',
    }),
  ),
  result_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
  row_limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Maximum row count (0=disabled). Default: `config["ROW_LIMIT"]`',
    }),
  ),
  row_offset: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Number of rows to skip. Default: `0`',
    }),
  ),
  series_columns: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({
      description:
        'Columns to use when limiting series count. All columns must be present in the `columns` property. Requires `series_limit` and `series_limit_metric` to be set.',
    }),
  ),
  series_limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Maximum number of series. Requires `series` and `series_limit_metric` to be set.',
    }),
  ),
  series_limit_metric: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'Metric used to limit timeseries queries by. Requires `series` and `series_limit` to be set.',
    }),
  ),
  time_compare_full_range: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "When using a time comparison (time_offsets), plot each shifted series across its full time range instead of truncating it to the main series' range. Useful for comparing a partial current period against complete prior periods.",
    }),
  ),
  time_offsets: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  time_range: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A time rage, either expressed as a colon separated string `since : until` or human readable freeform. Valid formats for `since` and `until` are: \n- ISO 8601\n- X days/years/hours/day/year/weeks\n- X days/years/hours/day/year/weeks ago\n- X days/years/hours/day/year/weeks from now\n\nAdditionally, the following freeform can be used:\n\n- Last day\n- Last week\n- Last month\n- Last quarter\n- Last year\n- No filter\n- Last X seconds/minutes/hours/days/weeks/months/years\n- Next X seconds/minutes/hours/days/weeks/months/years\n',
      jsonSchemaExamples: ['Last week'],
    }),
  ),
  time_shift: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A human-readable date/time string. Please refer to [parsdatetime](https://github.com/bear/parsedatetime) documentation for details on valid values.',
    }),
  ),
  timeseries_limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Maximum row count for timeseries queries. This field is deprecated, use `series_limit` instead.Default: `0`',
    }),
  ),
  timeseries_limit_metric: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'Metric used to limit timeseries queries by. This field is deprecated, use `series_limit_metric` instead.',
    }),
  ),
  url_params: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({ description: 'The value of the query parameter' }),
      ),
    ).annotate({ description: 'Optional query parameters passed to a dashboard or Explore  view' }),
  ),
  where: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'WHERE clause to be added to queries using AND operator.This field is deprecated and should be passed to `extras`.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ identifier: 'ChartDataQueryObject' })

export type ChartDataQueryObject = Schema.Schema.Type<typeof ChartDataQueryObjectSchema>

export const ChartDataQueryContextSchemaSchema = Schema.Struct({
  async_mode: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Opt this request into asynchronous execution on the Global Task Framework (requires the GLOBAL_ASYNC_QUERIES feature flag). When true the response is HTTP 202 with the query task ids to poll; when absent or false the query runs synchronously (HTTP 200). Default: `false`.',
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    ).annotate({
      description:
        "Client-generated id identifying this chart query run. When the database supports query cancellation, it lets the client stop the running query via POST /api/v1/chart/data/stop. Scoped to the requesting user, so it can never address another user's query.",
    }),
  ),
  custom_cache_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Override the default cache timeout',
    }),
  ),
  datasource: Schema.optionalKey(ChartDataDatasourceSchema),
  force: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Should the queries be forced to load from the source. Default: `false`',
    }),
  ),
  force_nonce: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Forced-refresh idempotency token for a single-query request: the async task's UUID (as returned in the 202 `task_ids`). Sent on the synchronous read-back of a forced refresh so it reads the result the task warmed instead of recomputing; concurrent refreshes joining the same shared task read back under the same token. Multi-query requests set the per-query `force_nonce` on each query instead. Ignored when `force` is false.",
    }),
  ),
  form_data: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  queries: Schema.optionalKey(Schema.Array(ChartDataQueryObjectSchema)),
  result_format: Schema.optionalKey(Schema.Literals(['csv', 'json', 'xlsx', 'arrow'])),
  result_type: Schema.optionalKey(
    Schema.Literals([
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
  tab_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Opaque per-browser-tab id (see the frontend `getTabId`). On an async request it ref-counts this tab as a consumer of the shared chart-data task so a cancel/navigate-away from one tab doesn't abort a task another tab still awaits. Read by the API as a request-level routing hint; not part of the query context.",
    }),
  ),
}).annotate({ identifier: 'ChartDataQueryContextSchema' })

export type ChartDataQueryContextSchema = Schema.Schema.Type<
  typeof ChartDataQueryContextSchemaSchema
>

export const ChartDataQueryTimingSchema = Schema.Struct({
  cache_resolution_ms: Schema.NullOr(Schema.Number),
  data_acquisition_ms: Schema.NullOr(Schema.Number),
  payload_assembly_ms: Schema.NullOr(Schema.Number),
  query_planning_ms: Schema.NullOr(Schema.Number),
  total_ms: Schema.Number,
}).annotate({ identifier: 'ChartDataQueryTiming' })

export type ChartDataQueryTiming = Schema.Schema.Type<typeof ChartDataQueryTimingSchema>

export const ChartDataTimingSchema = Schema.Struct({
  query: ChartDataQueryTimingSchema,
  version: Schema.Literal(1),
}).annotate({ identifier: 'ChartDataTiming' })

export type ChartDataTiming = Schema.Schema.Type<typeof ChartDataTimingSchema>

export const ChartDataResponseResultSchema = Schema.Struct({
  annotation_data: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Record(Schema.String, Schema.String))).annotate({
      description: 'All requested annotation data',
    }),
  ),
  applied_filters: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'A list with applied filters' }),
  ),
  cache_key: Schema.NullOr(Schema.String).annotate({
    description: 'Unique cache key for query object',
  }),
  cache_timeout: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'Cache timeout in following order: custom timeout, datasource timeout, cache default timeout, config default cache timeout.',
  }),
  cached_dttm: Schema.NullOr(Schema.String).annotate({ description: 'Cache timestamp' }),
  colnames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of column names' }),
  ),
  coltypes: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'A list of generic data types of each column',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'A list with results' }),
  ),
  detected_currency: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Detected ISO 4217 currency code when AUTO mode is used. Returns the currency code if all filtered data contains a single currency or null if multiple currencies are present.',
    }),
  error: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Error' })),
  from_dttm: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Start timestamp of time range',
    }),
  ),
  is_cached: Schema.Boolean.annotate({ description: 'Is the result cached' }),
  queried_dttm: Schema.NullOr(Schema.String).annotate({
    description: 'UTC timestamp when the query was executed (ISO 8601 format)',
  }),
  query: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The executed query statement. May be absent when validation errors occur.',
    }),
  ),
  rejected_filters: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'A list with rejected filters' }),
  ),
  rowcount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Amount of rows in result set' }),
  ),
  semantic_cache_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['HIT', 'MISS', 'MIXED'])).annotate({
      description:
        'Semantic containment cache provenance of this query: HIT when every semantic query behind it was served from containment, MISS when none was, MIXED when only some were (for example a time-comparison offset).',
    }),
  ),
  stacktrace: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Stacktrace if there was an error' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'stopped',
      'failed',
      'pending',
      'running',
      'scheduled',
      'success',
      'timed_out',
    ]).annotate({ description: 'Status of the query' }),
  ),
  timing: Schema.optionalKey(
    ChartDataTimingSchema.annotate({
      description:
        'Optional versioned query lifecycle timing breakdown in milliseconds. Present only when CHART_DATA_INCLUDE_TIMING is enabled; disabled by default.',
    }),
  ),
  to_dttm: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'End timestamp of time range',
    }),
  ),
  warning: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Warning message when results were truncated',
    }),
  ),
}).annotate({ identifier: 'ChartDataResponseResult' })

export type ChartDataResponseResult = Schema.Schema.Type<typeof ChartDataResponseResultSchema>

export const DashboardFilterInfoSchema = Schema.Struct({
  column: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Target column name for the filter' }),
  ),
  id: Schema.String.annotate({ description: 'The native filter ID' }),
  name: Schema.String.annotate({ description: 'The native filter name' }),
  status: Schema.String.annotate({
    description:
      "Filter status: 'applied' (default value was included in the query), 'not_applied' (filter had no default value and was omitted, matching dashboard initial-load behavior), or 'not_applied_uses_default_to_first_item_prequery' (filter uses defaultToFirstItem which requires a pre-query to resolve and cannot be applied server-side)",
  }),
}).annotate({ identifier: 'DashboardFilterInfo' })

export type DashboardFilterInfo = Schema.Schema.Type<typeof DashboardFilterInfoSchema>

export const DashboardFiltersResponseSchemaSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Array(DashboardFilterInfoSchema).annotate({
      description:
        'Metadata about each in-scope dashboard native filter and whether its default value was applied to the query',
    }),
  ),
}).annotate({ identifier: 'DashboardFiltersResponseSchema' })

export type DashboardFiltersResponseSchema = Schema.Schema.Type<
  typeof DashboardFiltersResponseSchemaSchema
>

export const ChartDataResponseSchemaSchema = Schema.Struct({
  dashboard_filters: Schema.optionalKey(
    DashboardFiltersResponseSchemaSchema.annotate({
      description:
        'Metadata about dashboard native filters applied to the query. Only present when filters_dashboard_id is provided.',
    }),
  ),
  result: Schema.optionalKey(
    Schema.Array(ChartDataResponseResultSchema).annotate({
      description: 'A list of results for each corresponding query in the request.',
    }),
  ),
}).annotate({ identifier: 'ChartDataResponseSchema' })

export type ChartDataResponseSchema = Schema.Schema.Type<typeof ChartDataResponseSchemaSchema>

export const ChartDataRestApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ChartDataRestApi.get' })

export type ChartDataRestApiGet = Schema.Schema.Type<typeof ChartDataRestApiGetSchema>

export const ChartDataRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'ChartDataRestApi.get_list.User' })

export type ChartDataRestApiGetListUser = Schema.Schema.Type<
  typeof ChartDataRestApiGetListUserSchema
>

export const ChartDataRestApiGetListUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'ChartDataRestApi.get_list.User1' })

export type ChartDataRestApiGetListUser1 = Schema.Schema.Type<
  typeof ChartDataRestApiGetListUser1Schema
>

export const ChartDataRestApiGetListDashboardSchema = Schema.Struct({
  dashboard_title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ChartDataRestApi.get_list.Dashboard' })

export type ChartDataRestApiGetListDashboard = Schema.Schema.Type<
  typeof ChartDataRestApiGetListDashboardSchema
>

export const ChartDataRestApiGetListSubjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'ChartDataRestApi.get_list.Subject' })

export type ChartDataRestApiGetListSubject = Schema.Schema.Type<
  typeof ChartDataRestApiGetListSubjectSchema
>

export const ChartDataRestApiGetListUser2Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'ChartDataRestApi.get_list.User2' })

export type ChartDataRestApiGetListUser2 = Schema.Schema.Type<
  typeof ChartDataRestApiGetListUser2Schema
>

export const ChartDataRestApiGetListSqlaTableSchema = Schema.Struct({
  default_endpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
  table_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'ChartDataRestApi.get_list.SqlaTable' })

export type ChartDataRestApiGetListSqlaTable = Schema.Schema.Type<
  typeof ChartDataRestApiGetListSqlaTableSchema
>

export const ChartDataRestApiGetListTagSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(Schema.Literals([1, 2, 3, 4])),
}).annotate({ identifier: 'ChartDataRestApi.get_list.Tag' })

export type ChartDataRestApiGetListTag = Schema.Schema.Type<typeof ChartDataRestApiGetListTagSchema>

export const ChartDataRestApiGetListSubject1Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'ChartDataRestApi.get_list.Subject1' })

export type ChartDataRestApiGetListSubject1 = Schema.Schema.Type<
  typeof ChartDataRestApiGetListSubject1Schema
>

export const ChartDataRestApiGetListSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  certification_details: Schema.optionalKey(Schema.NullOr(Schema.String)),
  certified_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changed_by: Schema.optionalKey(ChartDataRestApiGetListUserSchema),
  changed_by_name: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_dttm: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_utc: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(ChartDataRestApiGetListUser1Schema),
  created_by_name: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  dashboards: Schema.optionalKey(Schema.Array(ChartDataRestApiGetListDashboardSchema)),
  datasource_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  datasource_name_text: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  datasource_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
  datasource_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description_markeddown: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  edit_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  editors: Schema.optionalKey(Schema.Array(ChartDataRestApiGetListSubjectSchema)),
  form_data: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_managed_externally: Schema.optionalKey(Schema.Boolean),
  last_saved_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_saved_by: Schema.optionalKey(ChartDataRestApiGetListUser2Schema),
  localized_name: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  params: Schema.optionalKey(Schema.NullOr(Schema.String)),
  slice_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  slice_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  table: Schema.optionalKey(ChartDataRestApiGetListSqlaTableSchema),
  tags: Schema.optionalKey(Schema.Array(ChartDataRestApiGetListTagSchema)),
  thumbnail_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  viewers: Schema.optionalKey(Schema.Array(ChartDataRestApiGetListSubject1Schema)),
  viz_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'ChartDataRestApi.get_list' })

export type ChartDataRestApiGetList = Schema.Schema.Type<typeof ChartDataRestApiGetListSchema>

export const ChartDataRestApiPostSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    }),
  ),
  certification_details: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Details of the certification' }),
  ),
  certified_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Person or group that has certified this chart',
    }),
  ),
  dashboards: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'A list of dashboards to include this new chart to.',
      }),
    ),
  ),
  datasource_id: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
  }),
  datasource_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The datasource name.' }),
  ),
  datasource_type: Schema.Literals([
    'table',
    'dataset',
    'query',
    'saved_query',
    'view',
    'semantic_view',
  ]).annotate({ description: 'The type of dataset/datasource identified on `datasource_id`.' }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A description of the chart propose.' }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subject ID, not a user ID.' }),
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            type: Schema.Literals(['user', 'role', 'group', 'subject']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type'].includes(key)),
          ),
        ),
      ]).annotate({
        description: 'Subject IDs or explicit principal references that can alter the chart.',
      }),
    ),
  ),
  external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  params: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
    }),
  ),
  query_context: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
    }),
  ),
  query_context_generation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
    }),
  ),
  slice_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: 'The name of the chart.' }),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  viewers: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subject ID, not a user ID.' }),
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            type: Schema.Literals(['user', 'role', 'group', 'subject']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type'].includes(key)),
          ),
        ),
      ]).annotate({
        description: 'Subject IDs or explicit principal references that can view the chart.',
      }),
    ),
  ),
  viz_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description: 'The type of chart visualization used.',
      jsonSchemaExamples: [['bar', 'area', 'table']],
    }),
  ),
}).annotate({ identifier: 'ChartDataRestApi.post' })

export type ChartDataRestApiPost = Schema.Schema.Type<typeof ChartDataRestApiPostSchema>

export const ChartDataRestApiPutSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    }),
  ),
  certification_details: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Details of the certification' }),
  ),
  certified_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Person or group that has certified this chart',
    }),
  ),
  dashboards: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'A list of dashboards to include this new chart to.',
      }),
    ),
  ),
  datasource_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
    }),
  ),
  datasource_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view']),
    ).annotate({ description: 'The type of dataset/datasource identified on `datasource_id`.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A description of the chart propose.' }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subject ID, not a user ID.' }),
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            type: Schema.Literals(['user', 'role', 'group', 'subject']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type'].includes(key)),
          ),
        ),
      ]).annotate({
        description: 'Subject IDs or explicit principal references that can alter the chart.',
      }),
    ),
  ),
  external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  normalization_changes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          control: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          from_present: Schema.Boolean,
          from_value: Schema.optionalKey(Schema.Unknown),
          to_present: Schema.Boolean,
          to_value: Schema.optionalKey(Schema.Unknown),
        }),
      ).check(Schema.isMaxLength(256)),
    ).annotate({
      description:
        'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
      writeOnly: true,
    }),
  ),
  params: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
    }),
  ),
  query_context: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
    }),
  ),
  query_context_generation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
    }),
  ),
  slice_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({ description: 'The name of the chart.' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Tags to be associated with the chart',
      }),
    ),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  viewers: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subject ID, not a user ID.' }),
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            type: Schema.Literals(['user', 'role', 'group', 'subject']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type'].includes(key)),
          ),
        ),
      ]).annotate({
        description: 'Subject IDs or explicit principal references that can view the chart.',
      }),
    ),
  ),
  viz_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description: 'The type of chart visualization used.',
      jsonSchemaExamples: [['bar', 'area', 'table']],
    }),
  ),
}).annotate({ identifier: 'ChartDataRestApi.put' })

export type ChartDataRestApiPut = Schema.Schema.Type<typeof ChartDataRestApiPutSchema>

export const ChartDataRollingOptionsSchemaSchema = Schema.Struct({
  center: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Should the label be at the center of the window.Default: `false`',
      jsonSchemaExamples: [false],
    }),
  ),
  columns: Schema.Struct({}).annotate({
    description:
      "columns on which to perform rolling, mapping source column to target column. For instance, `{'y': 'y'}` will replace the column `y` with the rolling value in `y`, while `{'y': 'y2'}` will add a column `y2` based on rolling values calculated from `y`, leaving the original column `y` unchanged.",
    jsonSchemaExamples: [{ sales: 'weekly_rolling_sales' }],
  }),
  min_periods: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The minimum amount of periods required for a row to be included in the result set.',
      jsonSchemaExamples: [7],
    }),
  ),
  rolling_type: Schema.Literals([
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
  ]).annotate({
    description: 'Type of rolling window. Any numpy function will work.',
    jsonSchemaExamples: ['percentile'],
  }),
  rolling_type_options: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Optional options to pass to rolling method. Needed for e.g. quantile operation.',
      jsonSchemaExamples: [{}],
    }),
  ),
  win_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Type of window function. See [SciPy window functions](https://docs.scipy.org/doc/scipy/reference /signal.windows.html#module-scipy.signal.windows) for more details. Some window functions require passing additional parameters to `rolling_type_options`. For instance, to use `gaussian`, the parameter `std` needs to be provided.',
    }),
  ),
  window: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(10000),
  ).annotate({ description: 'Size of the rolling window in days.', jsonSchemaExamples: [7] }),
}).annotate({ identifier: 'ChartDataRollingOptionsSchema' })

export type ChartDataRollingOptionsSchema = Schema.Schema.Type<
  typeof ChartDataRollingOptionsSchemaSchema
>

export const ChartDataSelectOptionsSchemaSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Columns which to select from the input data, in the desired order. If columns are renamed, the original column name should be referenced here.',
      jsonSchemaExamples: [['country', 'gender', 'age']],
    }),
  ),
  exclude: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Columns to exclude from selection.',
      jsonSchemaExamples: [['my_temp_column']],
    }),
  ),
  rename: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description:
        "columns which to rename, mapping source column to target column. For instance, `{'y': 'y2'}` will rename the column `y` to `y2`.",
      jsonSchemaExamples: [[{ age: 'average_age' }]],
    }),
  ),
}).annotate({ identifier: 'ChartDataSelectOptionsSchema' })

export type ChartDataSelectOptionsSchema = Schema.Schema.Type<
  typeof ChartDataSelectOptionsSchemaSchema
>

export const ChartDataSortOptionsSchemaSchema = Schema.Struct({
  ascending: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Sort ascending (the default) or descending. A list of booleans may be given to set the direction per entry in `by`.',
      jsonSchemaExamples: [true],
    }),
  ),
  by: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Name, or list of names, of the columns to sort by. Ignored when `is_sort_index` is set.',
      jsonSchemaExamples: ['country'],
    }),
  ),
  is_sort_index: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to sort by the index rather than by column values.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ identifier: 'ChartDataSortOptionsSchema' })

export type ChartDataSortOptionsSchema = Schema.Schema.Type<typeof ChartDataSortOptionsSchemaSchema>

export const ChartDataStopSchemaSchema = Schema.Struct({
  client_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      "The `client_id` sent with the chart-data request whose query should be cancelled. Resolved within the requesting user's own in-flight queries only.",
  }),
}).annotate({ identifier: 'ChartDataStopSchema' })

export type ChartDataStopSchema = Schema.Schema.Type<typeof ChartDataStopSchemaSchema>

export const ChartEntityResponseSchemaSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    }),
  ),
  certification_details: Schema.optionalKey(
    Schema.String.annotate({ description: 'Details of the certification' }),
  ),
  certified_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Person or group that has certified this chart' }),
  ),
  changed_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The ISO date that the chart was last changed.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the chart propose.' }),
  ),
  description_markeddown: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sanitized HTML version of the chart description.' }),
  ),
  form_data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "Form data from the Explore controls used to form the chart's data query.",
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The id of the chart.' }),
  ),
  localized_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The chart name resolved for the viewer's locale (read-only). Falls back to slice_name when no translation applies.",
      readOnly: true,
    }),
  ),
  slice_name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the chart.' })),
  slice_url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the chart.' })),
}).annotate({ identifier: 'ChartEntityResponseSchema' })

export type ChartEntityResponseSchema = Schema.Schema.Type<typeof ChartEntityResponseSchemaSchema>

export const ChartFavStarResponseResultSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The Chart id' }),
  ),
  value: Schema.optionalKey(Schema.Boolean.annotate({ description: 'The FaveStar value' })),
}).annotate({ identifier: 'ChartFavStarResponseResult' })

export type ChartFavStarResponseResult = Schema.Schema.Type<typeof ChartFavStarResponseResultSchema>

export const ChartGetDatasourceObjectDataResponseSchema = Schema.Struct({
  datasource_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The datasource identifier' }),
  ),
  datasource_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The datasource type' }),
  ),
}).annotate({ identifier: 'ChartGetDatasourceObjectDataResponse' })

export type ChartGetDatasourceObjectDataResponse = Schema.Schema.Type<
  typeof ChartGetDatasourceObjectDataResponseSchema
>

export const ChartGetDatasourceObjectResponseSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the datasource' })),
  value: Schema.optionalKey(ChartGetDatasourceObjectDataResponseSchema),
}).annotate({ identifier: 'ChartGetDatasourceObjectResponse' })

export type ChartGetDatasourceObjectResponse = Schema.Schema.Type<
  typeof ChartGetDatasourceObjectResponseSchema
>

export const ChartGetDatasourceResponseSchemaSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of datasources',
    }),
  ),
  result: Schema.optionalKey(ChartGetDatasourceObjectResponseSchema),
}).annotate({ identifier: 'ChartGetDatasourceResponseSchema' })

export type ChartGetDatasourceResponseSchema = Schema.Schema.Type<
  typeof ChartGetDatasourceResponseSchemaSchema
>

export const DashboardSchema = Schema.Struct({
  dashboard_title: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  json_metadata: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Dashboard' })

export type Dashboard = Schema.Schema.Type<typeof DashboardSchema>

export const SubjectResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  img: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  secondary_label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SubjectResponse' })

export type SubjectResponse = Schema.Schema.Type<typeof SubjectResponseSchema>

export const TagSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals([1, 2, 3, 4])),
}).annotate({ identifier: 'Tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const ChartGetResponseSchemaSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(Schema.String),
  certification_details: Schema.optionalKey(Schema.String),
  certified_by: Schema.optionalKey(Schema.String),
  changed_on_delta_humanized: Schema.optionalKey(Schema.String),
  dashboards: Schema.optionalKey(Schema.Array(DashboardSchema)),
  datasource_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  datasource_name_text: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  datasource_type: Schema.optionalKey(Schema.String),
  datasource_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  datasource_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  description: Schema.optionalKey(Schema.String),
  editors: Schema.optionalKey(Schema.Array(SubjectResponseSchema)),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The id of the chart.' }),
  ),
  is_managed_externally: Schema.optionalKey(Schema.Boolean),
  localized_name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  params: Schema.optionalKey(Schema.String),
  query_context: Schema.optionalKey(Schema.String),
  slice_name: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(TagSchema)),
  thumbnail_url: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  viewers: Schema.optionalKey(Schema.Array(SubjectResponseSchema)),
  viz_type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ChartGetResponseSchema' })

export type ChartGetResponseSchema = Schema.Schema.Type<typeof ChartGetResponseSchemaSchema>

export const ChartRestApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ChartRestApi.get' })

export type ChartRestApiGet = Schema.Schema.Type<typeof ChartRestApiGetSchema>

export const ChartRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'ChartRestApi.get_list.User' })

export type ChartRestApiGetListUser = Schema.Schema.Type<typeof ChartRestApiGetListUserSchema>

export const ChartRestApiGetListUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'ChartRestApi.get_list.User1' })

export type ChartRestApiGetListUser1 = Schema.Schema.Type<typeof ChartRestApiGetListUser1Schema>

export const ChartRestApiGetListDashboardSchema = Schema.Struct({
  dashboard_title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ChartRestApi.get_list.Dashboard' })

export type ChartRestApiGetListDashboard = Schema.Schema.Type<
  typeof ChartRestApiGetListDashboardSchema
>

export const ChartRestApiGetListSubjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'ChartRestApi.get_list.Subject' })

export type ChartRestApiGetListSubject = Schema.Schema.Type<typeof ChartRestApiGetListSubjectSchema>

export const ChartRestApiGetListUser2Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'ChartRestApi.get_list.User2' })

export type ChartRestApiGetListUser2 = Schema.Schema.Type<typeof ChartRestApiGetListUser2Schema>

export const ChartRestApiGetListSqlaTableSchema = Schema.Struct({
  default_endpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
  table_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'ChartRestApi.get_list.SqlaTable' })

export type ChartRestApiGetListSqlaTable = Schema.Schema.Type<
  typeof ChartRestApiGetListSqlaTableSchema
>

export const ChartRestApiGetListTagSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(Schema.Literals([1, 2, 3, 4])),
}).annotate({ identifier: 'ChartRestApi.get_list.Tag' })

export type ChartRestApiGetListTag = Schema.Schema.Type<typeof ChartRestApiGetListTagSchema>

export const ChartRestApiGetListSubject1Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'ChartRestApi.get_list.Subject1' })

export type ChartRestApiGetListSubject1 = Schema.Schema.Type<
  typeof ChartRestApiGetListSubject1Schema
>

export const ChartRestApiGetListSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  certification_details: Schema.optionalKey(Schema.NullOr(Schema.String)),
  certified_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changed_by: Schema.optionalKey(ChartRestApiGetListUserSchema),
  changed_by_name: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_dttm: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_utc: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(ChartRestApiGetListUser1Schema),
  created_by_name: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  dashboards: Schema.optionalKey(Schema.Array(ChartRestApiGetListDashboardSchema)),
  datasource_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  datasource_name_text: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  datasource_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
  datasource_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description_markeddown: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  edit_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  editors: Schema.optionalKey(Schema.Array(ChartRestApiGetListSubjectSchema)),
  form_data: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_managed_externally: Schema.optionalKey(Schema.Boolean),
  last_saved_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_saved_by: Schema.optionalKey(ChartRestApiGetListUser2Schema),
  localized_name: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  params: Schema.optionalKey(Schema.NullOr(Schema.String)),
  slice_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  slice_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  table: Schema.optionalKey(ChartRestApiGetListSqlaTableSchema),
  tags: Schema.optionalKey(Schema.Array(ChartRestApiGetListTagSchema)),
  thumbnail_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  viewers: Schema.optionalKey(Schema.Array(ChartRestApiGetListSubject1Schema)),
  viz_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'ChartRestApi.get_list' })

export type ChartRestApiGetList = Schema.Schema.Type<typeof ChartRestApiGetListSchema>

export const ChartRestApiPostSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    }),
  ),
  certification_details: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Details of the certification' }),
  ),
  certified_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Person or group that has certified this chart',
    }),
  ),
  dashboards: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'A list of dashboards to include this new chart to.',
      }),
    ),
  ),
  datasource_id: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
  }),
  datasource_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The datasource name.' }),
  ),
  datasource_type: Schema.Literals([
    'table',
    'dataset',
    'query',
    'saved_query',
    'view',
    'semantic_view',
  ]).annotate({ description: 'The type of dataset/datasource identified on `datasource_id`.' }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A description of the chart propose.' }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subject ID, not a user ID.' }),
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            type: Schema.Literals(['user', 'role', 'group', 'subject']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type'].includes(key)),
          ),
        ),
      ]).annotate({
        description: 'Subject IDs or explicit principal references that can alter the chart.',
      }),
    ),
  ),
  external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  params: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
    }),
  ),
  query_context: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
    }),
  ),
  query_context_generation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
    }),
  ),
  slice_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: 'The name of the chart.' }),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  viewers: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subject ID, not a user ID.' }),
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            type: Schema.Literals(['user', 'role', 'group', 'subject']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type'].includes(key)),
          ),
        ),
      ]).annotate({
        description: 'Subject IDs or explicit principal references that can view the chart.',
      }),
    ),
  ),
  viz_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description: 'The type of chart visualization used.',
      jsonSchemaExamples: [['bar', 'area', 'table']],
    }),
  ),
}).annotate({ identifier: 'ChartRestApi.post' })

export type ChartRestApiPost = Schema.Schema.Type<typeof ChartRestApiPostSchema>

export const ChartRestApiPutSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    }),
  ),
  certification_details: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Details of the certification' }),
  ),
  certified_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Person or group that has certified this chart',
    }),
  ),
  dashboards: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'A list of dashboards to include this new chart to.',
      }),
    ),
  ),
  datasource_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
    }),
  ),
  datasource_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view']),
    ).annotate({ description: 'The type of dataset/datasource identified on `datasource_id`.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A description of the chart propose.' }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subject ID, not a user ID.' }),
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            type: Schema.Literals(['user', 'role', 'group', 'subject']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type'].includes(key)),
          ),
        ),
      ]).annotate({
        description: 'Subject IDs or explicit principal references that can alter the chart.',
      }),
    ),
  ),
  external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  normalization_changes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          control: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          from_present: Schema.Boolean,
          from_value: Schema.optionalKey(Schema.Unknown),
          to_present: Schema.Boolean,
          to_value: Schema.optionalKey(Schema.Unknown),
        }),
      ).check(Schema.isMaxLength(256)),
    ).annotate({
      description:
        'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
      writeOnly: true,
    }),
  ),
  params: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
    }),
  ),
  query_context: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
    }),
  ),
  query_context_generation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
    }),
  ),
  slice_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({ description: 'The name of the chart.' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Tags to be associated with the chart',
      }),
    ),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  viewers: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subject ID, not a user ID.' }),
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            type: Schema.Literals(['user', 'role', 'group', 'subject']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type'].includes(key)),
          ),
        ),
      ]).annotate({
        description: 'Subject IDs or explicit principal references that can view the chart.',
      }),
    ),
  ),
  viz_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description: 'The type of chart visualization used.',
      jsonSchemaExamples: [['bar', 'area', 'table']],
    }),
  ),
}).annotate({ identifier: 'ChartRestApi.put' })

export type ChartRestApiPut = Schema.Schema.Type<typeof ChartRestApiPutSchema>

export const CssTemplateRestApiGetUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'CssTemplateRestApi.get.User' })

export type CssTemplateRestApiGetUser = Schema.Schema.Type<typeof CssTemplateRestApiGetUserSchema>

export const CssTemplateRestApiGetUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'CssTemplateRestApi.get.User1' })

export type CssTemplateRestApiGetUser1 = Schema.Schema.Type<typeof CssTemplateRestApiGetUser1Schema>

export const CssTemplateRestApiGetSchema = Schema.Struct({
  changed_by: Schema.optionalKey(CssTemplateRestApiGetUserSchema),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(CssTemplateRestApiGetUser1Schema),
  css: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  template_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'CssTemplateRestApi.get' })

export type CssTemplateRestApiGet = Schema.Schema.Type<typeof CssTemplateRestApiGetSchema>

export const CssTemplateRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'CssTemplateRestApi.get_list.User' })

export type CssTemplateRestApiGetListUser = Schema.Schema.Type<
  typeof CssTemplateRestApiGetListUserSchema
>

export const CssTemplateRestApiGetListUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'CssTemplateRestApi.get_list.User1' })

export type CssTemplateRestApiGetListUser1 = Schema.Schema.Type<
  typeof CssTemplateRestApiGetListUser1Schema
>

export const CssTemplateRestApiGetListSchema = Schema.Struct({
  changed_by: Schema.optionalKey(CssTemplateRestApiGetListUserSchema),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(CssTemplateRestApiGetListUser1Schema),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  css: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  template_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'CssTemplateRestApi.get_list' })

export type CssTemplateRestApiGetList = Schema.Schema.Type<typeof CssTemplateRestApiGetListSchema>

export const CssTemplateRestApiPostSchema = Schema.Struct({
  css: Schema.optionalKey(Schema.NullOr(Schema.String)),
  template_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'CssTemplateRestApi.post' })

export type CssTemplateRestApiPost = Schema.Schema.Type<typeof CssTemplateRestApiPostSchema>

export const CssTemplateRestApiPutSchema = Schema.Struct({
  css: Schema.optionalKey(Schema.NullOr(Schema.String)),
  template_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'CssTemplateRestApi.put' })

export type CssTemplateRestApiPut = Schema.Schema.Type<typeof CssTemplateRestApiPutSchema>

export const CurrentUserPutSchemaSchema = Schema.Struct({
  current_password: Schema.optionalKey(
    Schema.String.annotate({
      description: "The current user's existing password; required when the account has one",
      writeOnly: true,
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: "The current user's first name" }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: "The current user's last name" }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The current user's new password; requires current_password when the account already has one",
    }),
  ),
}).annotate({ identifier: 'CurrentUserPutSchema' })

export type CurrentUserPutSchema = Schema.Schema.Type<typeof CurrentUserPutSchemaSchema>

export const DashboardCacheScreenshotResponseSchemaSchema = Schema.Struct({
  cache_key: Schema.optionalKey(Schema.String.annotate({ description: 'The cache key' })),
  dashboard_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url to render the dashboard' }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url to fetch the screenshot' }),
  ),
  task_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The status of the async screenshot' }),
  ),
  task_timeout_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The client wait budget for the Pending and Computing task states',
    }),
  ),
  task_updated_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of the last change in status' }),
  ),
}).annotate({ identifier: 'DashboardCacheScreenshotResponseSchema' })

export type DashboardCacheScreenshotResponseSchema = Schema.Schema.Type<
  typeof DashboardCacheScreenshotResponseSchemaSchema
>

export const DashboardChartCustomizationsConfigUpdateSchemaSchema = Schema.Struct({
  deleted: Schema.optionalKey(Schema.Array(Schema.String)),
  modified: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  reordered: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'DashboardChartCustomizationsConfigUpdateSchema' })

export type DashboardChartCustomizationsConfigUpdateSchema = Schema.Schema.Type<
  typeof DashboardChartCustomizationsConfigUpdateSchemaSchema
>

export const DashboardColorsConfigUpdateSchemaSchema = Schema.Struct({
  color_namespace: Schema.optionalKey(Schema.NullOr(Schema.String)),
  color_scheme: Schema.optionalKey(Schema.NullOr(Schema.String)),
  color_scheme_domain: Schema.optionalKey(Schema.Array(Schema.String)),
  label_colors: Schema.optionalKey(Schema.Struct({})),
  map_label_colors: Schema.optionalKey(Schema.Struct({})),
  shared_label_colors: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'DashboardColorsConfigUpdateSchema' })

export type DashboardColorsConfigUpdateSchema = Schema.Schema.Type<
  typeof DashboardColorsConfigUpdateSchemaSchema
>

export const DashboardCopySchemaSchema = Schema.Struct({
  css: Schema.optionalKey(
    Schema.String.annotate({ description: 'Override CSS for the dashboard.' }),
  ),
  dashboard_title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ).annotate({ description: 'A title for the dashboard.' }),
  ),
  duplicate_slices: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not to also copy all charts on the dashboard',
    }),
  ),
  json_metadata: Schema.String.annotate({
    description:
      'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
  }),
  replace_metadata: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        "Use json_metadata as the complete copy settings instead of merging with the source dashboard's settings. Defaults to false. Chart-specific settings are pruned and remapped in both modes.",
    },
  ),
}).annotate({ identifier: 'DashboardCopySchema' })

export type DashboardCopySchema = Schema.Schema.Type<typeof DashboardCopySchemaSchema>

export const DatabaseSchema = Schema.Struct({
  allow_multi_catalog: Schema.optionalKey(Schema.Boolean),
  allows_cost_estimate: Schema.optionalKey(Schema.Boolean),
  allows_subquery: Schema.optionalKey(Schema.Boolean),
  allows_virtual_table_explore: Schema.optionalKey(Schema.Boolean),
  backend: Schema.optionalKey(Schema.String),
  disable_data_preview: Schema.optionalKey(Schema.Boolean),
  disable_drill_to_detail: Schema.optionalKey(Schema.Boolean),
  explore_database_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Database' })

export type Database = Schema.Schema.Type<typeof DatabaseSchema>

export const DashboardDatasetSchemaSchema = Schema.Struct({
  always_filter_main_dttm: Schema.optionalKey(Schema.Boolean),
  cache_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  chart_display_labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)).annotate({
      description:
        'Display labels keyed by member chart ID, then by the raw column or metric ID that chart uses. Only charts the caller can access and labels configured for their saved dimensions and metrics are included; omitted for semantic views, when there are none, or when the caller has datasource access and already receives verbose_map.',
    }),
  ),
  column_formats: Schema.optionalKey(Schema.Struct({})),
  column_names: Schema.optionalKey(Schema.Array(Schema.String)),
  column_types: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  columns: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  currency_code_column: Schema.optionalKey(Schema.String),
  database: Schema.optionalKey(DatabaseSchema),
  datasource_name: Schema.optionalKey(Schema.String),
  default_endpoint: Schema.optionalKey(Schema.String),
  edit_url: Schema.optionalKey(Schema.String),
  editors: Schema.optionalKey(Schema.Array(SubjectResponseSchema)),
  fetch_values_predicate: Schema.optionalKey(Schema.String),
  filter_select: Schema.optionalKey(Schema.Boolean),
  filter_select_enabled: Schema.optionalKey(Schema.Boolean),
  granularity_sqla: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
  health_check_message: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_sqllab_view: Schema.optionalKey(Schema.Boolean),
  main_dttm_col: Schema.optionalKey(Schema.String),
  metadata_error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Validation error for this dataset only.' }),
  ),
  metrics: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  name: Schema.optionalKey(Schema.String),
  normalize_columns: Schema.optionalKey(Schema.Boolean),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  order_by_choices: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
  params: Schema.optionalKey(Schema.String),
  parent: Schema.optionalKey(Schema.Struct({})),
  partition_column: Schema.optionalKey(Schema.NullOr(Schema.String)),
  partition_filter_mapping: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  partition_mapped_column: Schema.optionalKey(Schema.NullOr(Schema.String)),
  perm: Schema.optionalKey(Schema.String),
  schema: Schema.optionalKey(Schema.String),
  select_star: Schema.optionalKey(Schema.String),
  semantic_view_features: Schema.optionalKey(Schema.Array(Schema.String)),
  sql: Schema.optionalKey(Schema.String),
  supports_drill_to_detail: Schema.optionalKey(Schema.Boolean),
  supports_samples: Schema.optionalKey(Schema.Boolean),
  table_name: Schema.optionalKey(Schema.String),
  template_params: Schema.optionalKey(Schema.String),
  time_grain_sqla: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
  type: Schema.optionalKey(Schema.String),
  uid: Schema.optionalKey(Schema.String),
  verbose_map: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ identifier: 'DashboardDatasetSchema' })

export type DashboardDatasetSchema = Schema.Schema.Type<typeof DashboardDatasetSchemaSchema>

export const DashboardExportXlsxPostSchemaSchema = Schema.Struct({
  active_data_mask: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({})).annotate({
      description:
        'Live dashboard filter state keyed by native filter id, each carrying an extraFormData object.',
    }),
  ),
  mode: Schema.Literals(['data', 'images'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('data')))
    .annotate({
      description:
        "Export mode: 'data' streams each chart's tabular result (default); 'images' embeds non-table charts as rendered images and keeps table charts tabular.",
    }),
}).annotate({ identifier: 'DashboardExportXlsxPostSchema' })

export type DashboardExportXlsxPostSchema = Schema.Schema.Type<
  typeof DashboardExportXlsxPostSchemaSchema
>

export const DashboardExportXlsxResponseSchemaSchema = Schema.Struct({
  job_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Correlation id for the async export task' }),
  ),
}).annotate({ identifier: 'DashboardExportXlsxResponseSchema' })

export type DashboardExportXlsxResponseSchema = Schema.Schema.Type<
  typeof DashboardExportXlsxResponseSchemaSchema
>

export const UserSchema = Schema.Struct({
  first_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const Tag1Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals([1, 2, 3, 4])),
}).annotate({ identifier: 'Tag1' })

export type Tag1 = Schema.Schema.Type<typeof Tag1Schema>

export const ThemeSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  json_data: Schema.optionalKey(Schema.String),
  theme_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Theme' })

export type Theme = Schema.Schema.Type<typeof ThemeSchema>

export const DashboardGetResponseSchemaSchema = Schema.Struct({
  certification_details: Schema.optionalKey(
    Schema.String.annotate({ description: 'Details of the certification' }),
  ),
  certified_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Person or group that has certified this dashboard' }),
  ),
  changed_by: Schema.optionalKey(UserSchema),
  changed_by_name: Schema.optionalKey(Schema.String),
  changed_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  changed_on_delta_humanized: Schema.optionalKey(Schema.String),
  charts: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "The names of the dashboard's charts. Names are used for legacy reasons.",
      }),
    ),
  ),
  created_by: Schema.optionalKey(UserSchema),
  created_on_delta_humanized: Schema.optionalKey(Schema.String),
  css: Schema.optionalKey(
    Schema.String.annotate({ description: 'Override CSS for the dashboard.' }),
  ),
  custom_tags: Schema.optionalKey(Schema.Array(Tag1Schema)),
  dashboard_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A title for the dashboard.' }),
  ),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  editors: Schema.optionalKey(Schema.Array(SubjectResponseSchema)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  json_metadata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    }),
  ),
  localized_title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The dashboard title resolved for the viewer's locale (read-only). Falls back to dashboard_title when no translation applies.",
      readOnly: true,
    }),
  ),
  position_json: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    }),
  ),
  published: Schema.optionalKey(Schema.Boolean),
  slug: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Tag1Schema)),
  theme: Schema.optionalKey(Schema.NullOr(ThemeSchema)),
  thumbnail_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  url: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  viewers: Schema.optionalKey(Schema.Array(SubjectResponseSchema)),
}).annotate({ identifier: 'DashboardGetResponseSchema' })

export type DashboardGetResponseSchema = Schema.Schema.Type<typeof DashboardGetResponseSchemaSchema>

export const DashboardNativeFiltersConfigUpdateSchemaSchema = Schema.Struct({
  deleted: Schema.optionalKey(Schema.Array(Schema.String)),
  modified: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  reordered: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'DashboardNativeFiltersConfigUpdateSchema' })

export type DashboardNativeFiltersConfigUpdateSchema = Schema.Schema.Type<
  typeof DashboardNativeFiltersConfigUpdateSchemaSchema
>

export const DashboardPermalinkStateSchemaSchema = Schema.Struct({
  activeTabs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.NullOr(Schema.String))).annotate({
      description: 'Current active dashboard tabs',
    }),
  ),
  anchor: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional anchor link added to url hash',
    }),
  ),
  chartStates: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Chart-level state for stateful tables (column order, sorting, filtering)',
    }),
  ),
  dataMask: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Data mask used for native filter state',
    }),
  ),
  urlParams: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.NullOr(Schema.Unknown).annotate({ description: 'URL Parameter key-value pair' }),
      ),
    ).annotate({ description: 'URL Parameters' }),
  ),
}).annotate({ identifier: 'DashboardPermalinkStateSchema' })

export type DashboardPermalinkStateSchema = Schema.Schema.Type<
  typeof DashboardPermalinkStateSchemaSchema
>

export const DashboardRestApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DashboardRestApi.get' })

export type DashboardRestApiGet = Schema.Schema.Type<typeof DashboardRestApiGetSchema>

export const DashboardRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'DashboardRestApi.get_list.User' })

export type DashboardRestApiGetListUser = Schema.Schema.Type<
  typeof DashboardRestApiGetListUserSchema
>

export const DashboardRestApiGetListUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'DashboardRestApi.get_list.User1' })

export type DashboardRestApiGetListUser1 = Schema.Schema.Type<
  typeof DashboardRestApiGetListUser1Schema
>

export const DashboardRestApiGetListSubjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'DashboardRestApi.get_list.Subject' })

export type DashboardRestApiGetListSubject = Schema.Schema.Type<
  typeof DashboardRestApiGetListSubjectSchema
>

export const DashboardRestApiGetListTagSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(Schema.Literals([1, 2, 3, 4])),
}).annotate({ identifier: 'DashboardRestApi.get_list.Tag' })

export type DashboardRestApiGetListTag = Schema.Schema.Type<typeof DashboardRestApiGetListTagSchema>

export const DashboardRestApiGetListSubject1Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'DashboardRestApi.get_list.Subject1' })

export type DashboardRestApiGetListSubject1 = Schema.Schema.Type<
  typeof DashboardRestApiGetListSubject1Schema
>

export const DashboardRestApiGetListSchema = Schema.Struct({
  certification_details: Schema.optionalKey(Schema.NullOr(Schema.String)),
  certified_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changed_by: Schema.optionalKey(DashboardRestApiGetListUserSchema),
  changed_by_name: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_utc: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(DashboardRestApiGetListUser1Schema),
  created_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  dashboard_title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  editors: Schema.optionalKey(Schema.Array(DashboardRestApiGetListSubjectSchema)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_managed_externally: Schema.optionalKey(Schema.Boolean),
  localized_title: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  published: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  slug: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  status: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  tags: Schema.optionalKey(Schema.Array(DashboardRestApiGetListTagSchema)),
  url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  viewers: Schema.optionalKey(Schema.Array(DashboardRestApiGetListSubject1Schema)),
}).annotate({ identifier: 'DashboardRestApi.get_list' })

export type DashboardRestApiGetList = Schema.Schema.Type<typeof DashboardRestApiGetListSchema>

export const DashboardRestApiPostSchema = Schema.Struct({
  certification_details: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Details of the certification' }),
  ),
  certified_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Person or group that has certified this dashboard',
    }),
  ),
  css: Schema.optionalKey(
    Schema.String.annotate({ description: 'Override CSS for the dashboard.' }),
  ),
  dashboard_title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ).annotate({ description: 'A title for the dashboard.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A description for the dashboard.' }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subject ID, not a user ID.' }),
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            type: Schema.Literals(['user', 'role', 'group', 'subject']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type'].includes(key)),
          ),
        ),
      ]).annotate({
        description: 'Subject IDs or explicit principal references that can alter the dashboard.',
      }),
    ),
  ),
  external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  json_metadata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    }),
  ),
  position_json: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    }),
  ),
  published: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'Unique identifying part for the web address of the dashboard.' }),
  ),
  theme_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Theme ID for the dashboard',
    }),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  viewers: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subject ID, not a user ID.' }),
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            type: Schema.Literals(['user', 'role', 'group', 'subject']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type'].includes(key)),
          ),
        ),
      ]).annotate({
        description: 'Subject IDs or explicit principal references that can view the dashboard.',
      }),
    ),
  ),
}).annotate({ identifier: 'DashboardRestApi.post' })

export type DashboardRestApiPost = Schema.Schema.Type<typeof DashboardRestApiPostSchema>

export const DashboardRestApiPutSchema = Schema.Struct({
  certification_details: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Details of the certification' }),
  ),
  certified_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Person or group that has certified this dashboard',
    }),
  ),
  css: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Override CSS for the dashboard.' }),
  ),
  dashboard_title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ).annotate({ description: 'A title for the dashboard.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A description for the dashboard.' }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(
        Schema.Union([
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Subject ID, not a user ID.',
          }),
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
              type: Schema.Literals(['user', 'role', 'group', 'subject']),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'type'].includes(key)),
            ),
          ),
        ]),
      ).annotate({
        description: 'Subject IDs or explicit principal references that can alter the dashboard.',
      }),
    ),
  ),
  external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  json_metadata: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    }),
  ),
  position_json: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    }),
  ),
  published: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
    }),
  ),
  slug: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'Unique identifying part for the web address of the dashboard.' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Tags to be associated with the dashboard',
      }),
    ),
  ),
  theme_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Theme ID for the dashboard',
    }),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  viewers: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(
        Schema.Union([
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Subject ID, not a user ID.',
          }),
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
              type: Schema.Literals(['user', 'role', 'group', 'subject']),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'type'].includes(key)),
            ),
          ),
        ]),
      ).annotate({
        description: 'Subject IDs or explicit principal references that can view the dashboard.',
      }),
    ),
  ),
}).annotate({ identifier: 'DashboardRestApi.put' })

export type DashboardRestApiPut = Schema.Schema.Type<typeof DashboardRestApiPutSchema>

export const DashboardScreenshotPostSchemaSchema = Schema.Struct({
  activeTabs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list representing active tabs.' }),
  ),
  anchor: Schema.optionalKey(
    Schema.String.annotate({ description: 'A string representing the anchor.' }),
  ),
  dataMask: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'An object representing the data mask.',
    }),
  ),
  urlParams: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'A list of tuples, each containing two strings.',
    }),
  ),
}).annotate({ identifier: 'DashboardScreenshotPostSchema' })

export type DashboardScreenshotPostSchema = Schema.Schema.Type<
  typeof DashboardScreenshotPostSchemaSchema
>

export const Database1Schema = Schema.Struct({
  database_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Database1' })

export type Database1 = Schema.Schema.Type<typeof Database1Schema>

export const EncryptedExtraExpirationSchema = Schema.Struct({
  expired: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the stored JWT has expired' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the stored JWT expires, from its exp claim, in UTC' }),
  ),
}).annotate({ identifier: 'EncryptedExtraExpiration' })

export type EncryptedExtraExpiration = Schema.Schema.Type<typeof EncryptedExtraExpirationSchema>

export const IdentifierQuoteSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.annotate({ description: 'Character that closes a quoted identifier' }),
  ),
  escape_by_doubling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether an embedded closing-quote character is escaped by doubling it (True) or with a backslash escape (False, e.g. BigQuery's GoogleSQL backtick identifiers)",
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({ description: 'Character that opens a quoted identifier' }),
  ),
}).annotate({ identifier: 'IdentifierQuote' })

export type IdentifierQuote = Schema.Schema.Type<typeof IdentifierQuoteSchema>

export const EngineInformationSchema = Schema.Struct({
  disable_ssh_tunneling: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'SSH tunnel is not available to the database' }),
  ),
  encrypted_extra_expirations: Schema.optionalKey(
    Schema.Record(Schema.String, EncryptedExtraExpirationSchema).annotate({
      description:
        'On `/connection` only: JSONPath of each stored sensitive encrypted_extra field holding a JWT with an exp claim, and when it expires. The signature is not verified.',
    }),
  ),
  encrypted_extra_sensitive_fields: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "JSONPath of each sensitive encrypted_extra field and its label. On the database GET and on `available`: the engine's declared patterns. On `/connection`: the fields present in the stored encrypted_extra.",
    }),
  ),
  identifier_quote: Schema.optionalKey(
    IdentifierQuoteSchema.annotate({
      description: 'Characters used to quote identifiers for this dialect',
    }),
  ),
  oauth2_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'OAuth2 authentication is enabled on this connection' }),
  ),
  partition_value_transform_default: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Default partition value transform the dataset editor offers, or null for none',
    }),
  ),
  supports_dynamic_catalog: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The database supports multiple catalogs in a single connection',
    }),
  ),
  supports_file_upload: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Users can upload files to the database' }),
  ),
  supports_oauth2: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The database supports OAuth2' }),
  ),
  supports_offset: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The database supports OFFSET in SQL queries. Engines like Elasticsearch SQL return False.',
    }),
  ),
  supports_partition_filter_mapping: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The dataset editor offers partition filter mapping on this database's datasets",
    }),
  ),
  supports_schemas: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The database uses schemas to organize tables' }),
  ),
}).annotate({ identifier: 'EngineInformation' })

export type EngineInformation = Schema.Schema.Type<typeof EngineInformationSchema>

export const DatabaseSSHTunnelSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'SSH Tunnel ID (for updates)',
    }),
  ),
  password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  private_key: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  private_key_password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  server_address: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9._:\-\[\]]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  server_host_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Expected SSH server host key in authorized-key form (e.g. 'ssh-ed25519 AAAA...'). When set, the server's host key is verified against it before the tunnel is opened.",
    }),
  ),
  server_port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  username: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatabaseSSHTunnel' })

export type DatabaseSSHTunnel = Schema.Schema.Type<typeof DatabaseSSHTunnelSchema>

export const DatabaseConnectionSchemaSchema = Schema.Struct({
  allow_ctas: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow CREATE TABLE AS option in SQL Lab' }),
  ),
  allow_cvas: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow CREATE VIEW AS option in SQL Lab' }),
  ),
  allow_dml: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    }),
  ),
  allow_file_upload: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    }),
  ),
  allow_run_async: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    }),
  ),
  backend: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'SQLAlchemy engine to use' }),
  ),
  cache_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1))).annotate({
      description:
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
    }),
  ),
  configuration_method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    }),
  ),
  database_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({ description: 'A database name to identify this connection.' }),
  ),
  driver: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'SQLAlchemy driver to use' }),
  ),
  engine_information: Schema.optionalKey(EngineInformationSchema),
  expose_in_sqllab: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Expose this database to SQLLab' }),
  ),
  extra: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    }),
  ),
  force_ctas_schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description:
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Database ID (for updates)' }),
  ),
  impersonate_user: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  masked_encrypted_extra: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'DB-specific parameters for configuration',
    }),
  ),
  parameters_schema: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'JSONSchema for configuring the database by parameters instead of SQLAlchemy URI',
    }),
  ),
  server_cert: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    }),
  ),
  sqlalchemy_uri: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    }),
  ),
  ssh_tunnel: Schema.optionalKey(Schema.NullOr(DatabaseSSHTunnelSchema)),
  uuid: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatabaseConnectionSchema' })

export type DatabaseConnectionSchema = Schema.Schema.Type<typeof DatabaseConnectionSchemaSchema>

export const DatabaseFunctionNamesResponseSchema = Schema.Struct({
  function_names: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'DatabaseFunctionNamesResponse' })

export type DatabaseFunctionNamesResponse = Schema.Schema.Type<
  typeof DatabaseFunctionNamesResponseSchema
>

export const DatabaseOAuth2TokensDeleteSchemaSchema = Schema.Struct({
  token_ids: Schema.Array(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
}).annotate({ identifier: 'DatabaseOAuth2TokensDeleteSchema' })

export type DatabaseOAuth2TokensDeleteSchema = Schema.Schema.Type<
  typeof DatabaseOAuth2TokensDeleteSchemaSchema
>

export const DatabaseOAuth2TokensRestApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DatabaseOAuth2TokensRestApi.get' })

export type DatabaseOAuth2TokensRestApiGet = Schema.Schema.Type<
  typeof DatabaseOAuth2TokensRestApiGetSchema
>

export const DatabaseOAuth2TokensRestApiGetListUserSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 320, {
      expected: 'a string of at most 320 characters',
    }),
  ),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
}).annotate({ identifier: 'DatabaseOAuth2TokensRestApi.get_list.User' })

export type DatabaseOAuth2TokensRestApiGetListUser = Schema.Schema.Type<
  typeof DatabaseOAuth2TokensRestApiGetListUserSchema
>

export const DatabaseOAuth2TokensRestApiGetListSchema = Schema.Struct({
  access_token_expiration: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  user: DatabaseOAuth2TokensRestApiGetListUserSchema,
}).annotate({ identifier: 'DatabaseOAuth2TokensRestApi.get_list' })

export type DatabaseOAuth2TokensRestApiGetList = Schema.Schema.Type<
  typeof DatabaseOAuth2TokensRestApiGetListSchema
>

export const DatabaseOAuth2TokensRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DatabaseOAuth2TokensRestApi.post' })

export type DatabaseOAuth2TokensRestApiPost = Schema.Schema.Type<
  typeof DatabaseOAuth2TokensRestApiPostSchema
>

export const DatabaseOAuth2TokensRestApiPutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DatabaseOAuth2TokensRestApi.put' })

export type DatabaseOAuth2TokensRestApiPut = Schema.Schema.Type<
  typeof DatabaseOAuth2TokensRestApiPutSchema
>

export const DatabaseRelatedChartSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  slice_name: Schema.optionalKey(Schema.String),
  viz_type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatabaseRelatedChart' })

export type DatabaseRelatedChart = Schema.Schema.Type<typeof DatabaseRelatedChartSchema>

export const DatabaseRelatedChartsSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Chart count' }),
  ),
  result: Schema.optionalKey(
    Schema.Array(DatabaseRelatedChartSchema).annotate({ description: 'A list of dashboards' }),
  ),
}).annotate({ identifier: 'DatabaseRelatedCharts' })

export type DatabaseRelatedCharts = Schema.Schema.Type<typeof DatabaseRelatedChartsSchema>

export const DatabaseRelatedDashboardSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  json_metadata: Schema.optionalKey(Schema.Struct({})),
  slug: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatabaseRelatedDashboard' })

export type DatabaseRelatedDashboard = Schema.Schema.Type<typeof DatabaseRelatedDashboardSchema>

export const DatabaseRelatedDashboardsSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Dashboard count' }),
  ),
  result: Schema.optionalKey(
    Schema.Array(DatabaseRelatedDashboardSchema).annotate({ description: 'A list of dashboards' }),
  ),
}).annotate({ identifier: 'DatabaseRelatedDashboards' })

export type DatabaseRelatedDashboards = Schema.Schema.Type<typeof DatabaseRelatedDashboardsSchema>

export const DatabaseRelatedDatasetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  schema: Schema.optionalKey(Schema.String),
  table_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatabaseRelatedDataset' })

export type DatabaseRelatedDataset = Schema.Schema.Type<typeof DatabaseRelatedDatasetSchema>

export const DatabaseRelatedDatasetsSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Dataset count' }),
  ),
  result: Schema.optionalKey(
    Schema.Array(DatabaseRelatedDatasetSchema).annotate({ description: 'A list of datasets' }),
  ),
}).annotate({ identifier: 'DatabaseRelatedDatasets' })

export type DatabaseRelatedDatasets = Schema.Schema.Type<typeof DatabaseRelatedDatasetsSchema>

export const DatabaseRelatedObjectsResponseSchema = Schema.Struct({
  charts: Schema.optionalKey(DatabaseRelatedChartsSchema),
  dashboards: Schema.optionalKey(DatabaseRelatedDashboardsSchema),
  datasets: Schema.optionalKey(DatabaseRelatedDatasetsSchema),
}).annotate({ identifier: 'DatabaseRelatedObjectsResponse' })

export type DatabaseRelatedObjectsResponse = Schema.Schema.Type<
  typeof DatabaseRelatedObjectsResponseSchema
>

export const DatabaseRestApiGetSchema = Schema.Struct({
  allow_ctas: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_cvas: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_dml: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_file_upload: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_run_async: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  backend: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  cache_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  configuration_method: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  driver: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  engine_information: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  expose_in_sqllab: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  force_ctas_schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  impersonate_user: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  is_managed_externally: Schema.optionalKey(Schema.Boolean),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
}).annotate({ identifier: 'DatabaseRestApi.get' })

export type DatabaseRestApiGet = Schema.Schema.Type<typeof DatabaseRestApiGetSchema>

export const DatabaseRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'DatabaseRestApi.get_list.User' })

export type DatabaseRestApiGetListUser = Schema.Schema.Type<typeof DatabaseRestApiGetListUserSchema>

export const DatabaseRestApiGetListUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'DatabaseRestApi.get_list.User1' })

export type DatabaseRestApiGetListUser1 = Schema.Schema.Type<
  typeof DatabaseRestApiGetListUser1Schema
>

export const DatabaseRestApiGetListSchema = Schema.Struct({
  allow_ctas: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_cvas: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_dml: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_file_upload: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_multi_catalog: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  allow_run_async: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allows_cost_estimate: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  allows_subquery: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  allows_virtual_table_explore: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  backend: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_by: Schema.optionalKey(DatabaseRestApiGetListUserSchema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  configuration_method: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  created_by: Schema.optionalKey(DatabaseRestApiGetListUser1Schema),
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  disable_data_preview: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  disable_drill_to_detail: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  engine_information: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  explore_database_id: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  expose_in_sqllab: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  force_ctas_schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
}).annotate({ identifier: 'DatabaseRestApi.get_list' })

export type DatabaseRestApiGetList = Schema.Schema.Type<typeof DatabaseRestApiGetListSchema>

export const DatabaseRestApiPostSchema = Schema.Struct({
  allow_ctas: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow CREATE TABLE AS option in SQL Lab' }),
  ),
  allow_cvas: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow CREATE VIEW AS option in SQL Lab' }),
  ),
  allow_dml: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    }),
  ),
  allow_file_upload: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    }),
  ),
  allow_run_async: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    }),
  ),
  cache_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1))).annotate({
      description:
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
    }),
  ),
  configuration_method: Schema.Literals(['sqlalchemy_form', 'dynamic_form'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('sqlalchemy_form')))
    .annotate({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    }),
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: 'A database name to identify this connection.' }),
  driver: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'SQLAlchemy driver to use' }),
  ),
  engine: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'SQLAlchemy engine to use' }),
  ),
  expose_in_sqllab: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Expose this database to SQLLab' }),
  ),
  external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  extra: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    }),
  ),
  force_ctas_schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description:
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    }),
  ),
  impersonate_user: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  masked_encrypted_extra: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'DB-specific parameters for configuration',
    }),
  ),
  server_cert: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    }),
  ),
  sqlalchemy_uri: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    }),
  ),
  ssh_tunnel: Schema.optionalKey(Schema.NullOr(DatabaseSSHTunnelSchema)),
  uuid: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatabaseRestApi.post' })

export type DatabaseRestApiPost = Schema.Schema.Type<typeof DatabaseRestApiPostSchema>

export const DatabaseRestApiPutSchema = Schema.Struct({
  allow_ctas: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow CREATE TABLE AS option in SQL Lab' }),
  ),
  allow_cvas: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow CREATE VIEW AS option in SQL Lab' }),
  ),
  allow_dml: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    }),
  ),
  allow_file_upload: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    }),
  ),
  allow_run_async: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    }),
  ),
  cache_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1))).annotate({
      description:
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
    }),
  ),
  configuration_method: Schema.Literals(['sqlalchemy_form', 'dynamic_form'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('sqlalchemy_form')))
    .annotate({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    }),
  database_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({ description: 'A database name to identify this connection.' }),
  ),
  driver: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'SQLAlchemy driver to use' }),
  ),
  engine: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'SQLAlchemy engine to use' }),
  ),
  expose_in_sqllab: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Expose this database to SQLLab' }),
  ),
  external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  extra: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    }),
  ),
  force_ctas_schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description:
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    }),
  ),
  impersonate_user: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  masked_encrypted_extra: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'DB-specific parameters for configuration',
    }),
  ),
  server_cert: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    }),
  ),
  sqlalchemy_uri: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    }),
  ),
  ssh_tunnel: Schema.optionalKey(Schema.NullOr(DatabaseSSHTunnelSchema)),
  uuid: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatabaseRestApi.put' })

export type DatabaseRestApiPut = Schema.Schema.Type<typeof DatabaseRestApiPutSchema>

export const DatabaseSSHTunnelValidationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'SSH Tunnel ID (for updates)',
    }),
  ),
  password: Schema.optionalKey(Schema.NullOr(Schema.String)),
  private_key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  private_key_password: Schema.optionalKey(Schema.NullOr(Schema.String)),
  server_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  server_host_key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  server_port: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  username: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'DatabaseSSHTunnelValidation' })

export type DatabaseSSHTunnelValidation = Schema.Schema.Type<
  typeof DatabaseSSHTunnelValidationSchema
>

export const DatabaseSchemaAccessForFileUploadResponseSchema = Schema.Struct({
  schemas: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of schemas allowed for the database to upload information',
    }),
  ),
}).annotate({ identifier: 'DatabaseSchemaAccessForFileUploadResponse' })

export type DatabaseSchemaAccessForFileUploadResponse = Schema.Schema.Type<
  typeof DatabaseSchemaAccessForFileUploadResponseSchema
>

export const DatabaseTablesResponseSchema = Schema.Struct({
  extra: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Extra data used to specify column metadata' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'table or view' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The table or view name' })),
}).annotate({ identifier: 'DatabaseTablesResponse' })

export type DatabaseTablesResponse = Schema.Schema.Type<typeof DatabaseTablesResponseSchema>

export const DatabaseTestConnectionSchemaSchema = Schema.Struct({
  configuration_method: Schema.Literals(['sqlalchemy_form', 'dynamic_form'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('sqlalchemy_form')))
    .annotate({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    }),
  database_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({ description: 'A database name to identify this connection.' }),
  ),
  driver: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'SQLAlchemy driver to use' }),
  ),
  engine: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'SQLAlchemy engine to use' }),
  ),
  extra: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    }),
  ),
  impersonate_user: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  masked_encrypted_extra: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'DB-specific parameters for configuration',
    }),
  ),
  server_cert: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    }),
  ),
  sqlalchemy_uri: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    }),
  ),
  ssh_tunnel: Schema.optionalKey(Schema.NullOr(DatabaseSSHTunnelSchema)),
}).annotate({ identifier: 'DatabaseTestConnectionSchema' })

export type DatabaseTestConnectionSchema = Schema.Schema.Type<
  typeof DatabaseTestConnectionSchemaSchema
>

export const DatabaseValidateParametersSchemaSchema = Schema.Struct({
  catalog: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.NullOr(Schema.Unknown)).annotate({
      description: 'Gsheets specific column for managing label to sheet urls',
    }),
  ),
  configuration_method: Schema.Literals(['sqlalchemy_form', 'dynamic_form']).annotate({
    description:
      'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
  }),
  database_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({ description: 'A database name to identify this connection.' }),
  ),
  driver: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'SQLAlchemy driver to use' }),
  ),
  engine: Schema.String.annotate({ description: 'SQLAlchemy engine to use' }),
  extra: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    }),
  ),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Database ID (for updates)',
    }),
  ),
  impersonate_user: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  masked_encrypted_extra: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.NullOr(Schema.Unknown)).annotate({
      description: 'DB-specific parameters for configuration',
    }),
  ),
  server_cert: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    }),
  ),
  ssh_tunnel: Schema.optionalKey(Schema.NullOr(DatabaseSSHTunnelValidationSchema)),
}).annotate({ identifier: 'DatabaseValidateParametersSchema' })

export type DatabaseValidateParametersSchema = Schema.Schema.Type<
  typeof DatabaseValidateParametersSchemaSchema
>

export const RlsRoleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'Role ID.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Role name.' })),
}).annotate({ identifier: 'RlsRole' })

export type RlsRole = Schema.Schema.Type<typeof RlsRoleSchema>

export const RlsFilterSchema = Schema.Struct({
  clause: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'RLS filter clause.' }),
  ),
  filter_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'RLS filter type.' }),
  ),
  group_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'RLS filter group key.' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'RLS filter ID.' }),
  ),
  inherited: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If the filter is inherited from underlying physical tables.',
  }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'RLS filter name.' })),
  roles: Schema.Array(RlsRoleSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Roles associated with the RLS filter.' }),
}).annotate({ identifier: 'RlsFilter' })

export type RlsFilter = Schema.Schema.Type<typeof RlsFilterSchema>

export const DatasetSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Duration (in seconds) of the caching timeout for this dataset.',
    }),
  ),
  column_formats: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Column formats.' }),
  ),
  columns: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'Columns metadata.' }),
  ),
  database: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Database associated with the dataset.' }),
  ),
  datasource_name: Schema.optionalKey(Schema.String.annotate({ description: 'Dataset name.' })),
  default_endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default endpoint for the dataset.' }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Dataset description.' })),
  edit_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL for editing the dataset.' }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(SubjectResponseSchema).annotate({ description: 'List of editors' }),
  ),
  extra: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'JSON string containing extra configuration elements.',
    }),
  ),
  fetch_values_predicate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Predicate used when fetching values from the dataset.',
    }),
  ),
  filter_select: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'SELECT filter applied to the dataset.' }),
  ),
  filter_select_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the SELECT filter is enabled.' }),
  ),
  granularity_sqla: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Struct({}))).annotate({
      description:
        'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
    }),
  ),
  health_check_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Health check message.' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Dataset ID.' }),
  ),
  is_sqllab_view: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the dataset is a SQL Lab view.' }),
  ),
  main_dttm_col: Schema.optionalKey(
    Schema.String.annotate({ description: 'The main temporal column.' }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'Dataset metrics.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Dataset name.' })),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Dataset offset.' }),
  ),
  order_by_choices: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.String)).annotate({
      description: 'List of order by columns.',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Extra params for the dataset.' }),
  ),
  perm: Schema.optionalKey(Schema.String.annotate({ description: 'Permission expression.' })),
  rls_filters: Schema.Array(RlsFilterSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Row-level security filters applied to this dataset.' }),
  schema: Schema.optionalKey(Schema.String.annotate({ description: 'Dataset schema.' })),
  select_star: Schema.optionalKey(Schema.String.annotate({ description: 'Select all clause.' })),
  sql: Schema.optionalKey(
    Schema.String.annotate({ description: 'A SQL statement that defines the dataset.' }),
  ),
  table_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the table associated with the dataset.' }),
  ),
  template_params: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Table template params.' }),
  ),
  time_grain_sqla: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.String)).annotate({
      description: 'List of temporal granularities supported by the dataset.',
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Dataset type.' })),
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Dataset unique identifier.' })),
  verbose_map: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Mapping from raw name to verbose name.' }),
  ),
}).annotate({ identifier: 'Dataset' })

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const DatasetCacheWarmUpRequestSchemaSchema = Schema.Struct({
  dashboard_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the dashboard to get filters for when warming cache',
    }),
  ),
  db_name: Schema.String.annotate({
    description: 'The name of the database where the table is located',
  }),
  extra_filters: Schema.optionalKey(
    Schema.String.annotate({ description: 'Extra filters to apply when warming up cache' }),
  ),
  table_name: Schema.String.annotate({ description: 'The name of the table to warm up cache for' }),
}).annotate({ identifier: 'DatasetCacheWarmUpRequestSchema' })

export type DatasetCacheWarmUpRequestSchema = Schema.Schema.Type<
  typeof DatasetCacheWarmUpRequestSchemaSchema
>

export const DatasetCacheWarmUpResponseSingleSchema = Schema.Struct({
  chart_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the chart the status belongs to',
    }),
  ),
  viz_error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error that occurred when warming cache for chart' }),
  ),
  viz_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status of the underlying query for the viz' }),
  ),
}).annotate({ identifier: 'DatasetCacheWarmUpResponseSingle' })

export type DatasetCacheWarmUpResponseSingle = Schema.Schema.Type<
  typeof DatasetCacheWarmUpResponseSingleSchema
>

export const DatasetCacheWarmUpResponseSchemaSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(DatasetCacheWarmUpResponseSingleSchema).annotate({
      description: "A list of each chart's warmup status and errors if any",
    }),
  ),
}).annotate({ identifier: 'DatasetCacheWarmUpResponseSchema' })

export type DatasetCacheWarmUpResponseSchema = Schema.Schema.Type<
  typeof DatasetCacheWarmUpResponseSchemaSchema
>

export const DatasetColumnsPutSchema = Schema.Struct({
  advanced_data_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  certification_details: Schema.optionalKey(Schema.NullOr(Schema.String)),
  certified_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
  column_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  datetime_format: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  expression: Schema.optionalKey(Schema.NullOr(Schema.String)),
  extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filterable: Schema.optionalKey(Schema.Boolean),
  groupby: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  is_certified: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  is_dttm: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  partition_transform_is_monotonic: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  partition_value_transform: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({
      description:
        "SQL expression containing a :value placeholder. Filters on this column are mirrored onto the dataset's partition column with the value passed through this transform.",
    }),
  ),
  python_date_format: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  verbose_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  warning_markdown: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'DatasetColumnsPut' })

export type DatasetColumnsPut = Schema.Schema.Type<typeof DatasetColumnsPutSchema>

export const DatasetColumnsRestApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DatasetColumnsRestApi.get' })

export type DatasetColumnsRestApiGet = Schema.Schema.Type<typeof DatasetColumnsRestApiGetSchema>

export const DatasetColumnsRestApiGetListSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DatasetColumnsRestApi.get_list' })

export type DatasetColumnsRestApiGetList = Schema.Schema.Type<
  typeof DatasetColumnsRestApiGetListSchema
>

export const DatasetColumnsRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DatasetColumnsRestApi.post' })

export type DatasetColumnsRestApiPost = Schema.Schema.Type<typeof DatasetColumnsRestApiPostSchema>

export const DatasetColumnsRestApiPutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DatasetColumnsRestApi.put' })

export type DatasetColumnsRestApiPut = Schema.Schema.Type<typeof DatasetColumnsRestApiPutSchema>

export const DatasetDuplicateSchemaSchema = Schema.Struct({
  base_model_id: Schema.Number.check(Schema.isInt()),
  table_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'DatasetDuplicateSchema' })

export type DatasetDuplicateSchema = Schema.Schema.Type<typeof DatasetDuplicateSchemaSchema>

export const DatasetMetricCurrencyPutSchema = Schema.Struct({
  symbol: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  symbolPosition: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
}).annotate({ identifier: 'DatasetMetricCurrencyPut' })

export type DatasetMetricCurrencyPut = Schema.Schema.Type<typeof DatasetMetricCurrencyPutSchema>

export const DatasetMetricRestApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DatasetMetricRestApi.get' })

export type DatasetMetricRestApiGet = Schema.Schema.Type<typeof DatasetMetricRestApiGetSchema>

export const DatasetMetricRestApiGetListSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DatasetMetricRestApi.get_list' })

export type DatasetMetricRestApiGetList = Schema.Schema.Type<
  typeof DatasetMetricRestApiGetListSchema
>

export const DatasetMetricRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DatasetMetricRestApi.post' })

export type DatasetMetricRestApiPost = Schema.Schema.Type<typeof DatasetMetricRestApiPostSchema>

export const DatasetMetricRestApiPutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DatasetMetricRestApi.put' })

export type DatasetMetricRestApiPut = Schema.Schema.Type<typeof DatasetMetricRestApiPutSchema>

export const DatasetMetricsPutSchema = Schema.Struct({
  certification_details: Schema.optionalKey(Schema.NullOr(Schema.String)),
  certified_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
  currency: Schema.optionalKey(Schema.NullOr(DatasetMetricCurrencyPutSchema)),
  d3format: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  expression: Schema.String,
  extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_certified: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  metric_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  metric_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  verbose_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  warning_markdown: Schema.optionalKey(Schema.NullOr(Schema.String)),
  warning_text: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'DatasetMetricsPut' })

export type DatasetMetricsPut = Schema.Schema.Type<typeof DatasetMetricsPutSchema>

export const DatasetPurgeImpactObjectSchema = Schema.Struct({
  archived: Schema.Boolean,
  name: Schema.String,
  url: Schema.NullOr(Schema.String),
  uuid: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'DatasetPurgeImpactObject' })

export type DatasetPurgeImpactObject = Schema.Schema.Type<typeof DatasetPurgeImpactObjectSchema>

export const DatasetPurgeImpactCollectionSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  restricted_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  result: Schema.Array(DatasetPurgeImpactObjectSchema),
}).annotate({ identifier: 'DatasetPurgeImpactCollection' })

export type DatasetPurgeImpactCollection = Schema.Schema.Type<
  typeof DatasetPurgeImpactCollectionSchema
>

export const DatasetPurgeImpactSchemaSchema = Schema.Struct({
  charts: DatasetPurgeImpactCollectionSchema,
  dashboards: DatasetPurgeImpactCollectionSchema,
  impact_token: Schema.String,
}).annotate({ identifier: 'DatasetPurgeImpactSchema' })

export type DatasetPurgeImpactSchema = Schema.Schema.Type<typeof DatasetPurgeImpactSchemaSchema>

export const DatasetPurgeRequestSchemaSchema = Schema.Struct({
  confirmed_impact_token: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
}).annotate({ identifier: 'DatasetPurgeRequestSchema' })

export type DatasetPurgeRequestSchema = Schema.Schema.Type<typeof DatasetPurgeRequestSchemaSchema>

export const DatasetRelatedChartSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  slice_name: Schema.optionalKey(Schema.String),
  viz_type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatasetRelatedChart' })

export type DatasetRelatedChart = Schema.Schema.Type<typeof DatasetRelatedChartSchema>

export const DatasetRelatedChartsSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Chart count' }),
  ),
  restricted_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Charts the current user cannot access',
    }),
  ),
  result: Schema.optionalKey(
    Schema.Array(DatasetRelatedChartSchema).annotate({ description: 'A list of dashboards' }),
  ),
}).annotate({ identifier: 'DatasetRelatedCharts' })

export type DatasetRelatedCharts = Schema.Schema.Type<typeof DatasetRelatedChartsSchema>

export const DatasetRelatedDashboardSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  json_metadata: Schema.optionalKey(Schema.Struct({})),
  slug: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatasetRelatedDashboard' })

export type DatasetRelatedDashboard = Schema.Schema.Type<typeof DatasetRelatedDashboardSchema>

export const DatasetRelatedDashboardsSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Dashboard count' }),
  ),
  restricted_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Dashboards the current user cannot access',
    }),
  ),
  result: Schema.optionalKey(
    Schema.Array(DatasetRelatedDashboardSchema).annotate({ description: 'A list of dashboards' }),
  ),
}).annotate({ identifier: 'DatasetRelatedDashboards' })

export type DatasetRelatedDashboards = Schema.Schema.Type<typeof DatasetRelatedDashboardsSchema>

export const DatasetRelatedObjectsResponseSchema = Schema.Struct({
  charts: Schema.optionalKey(DatasetRelatedChartsSchema),
  dashboards: Schema.optionalKey(DatasetRelatedDashboardsSchema),
}).annotate({ identifier: 'DatasetRelatedObjectsResponse' })

export type DatasetRelatedObjectsResponse = Schema.Schema.Type<
  typeof DatasetRelatedObjectsResponseSchema
>

export const DatasetRestApiGetUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'DatasetRestApi.get.User1' })

export type DatasetRestApiGetUser1 = Schema.Schema.Type<typeof DatasetRestApiGetUser1Schema>

export const DatasetRestApiGetTableColumnSchema = Schema.Struct({
  advanced_data_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  certification_details: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  certified_by: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  column_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  expression: Schema.optionalKey(Schema.NullOr(Schema.String)),
  extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filterable: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  groupby: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  is_certified: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  is_dttm: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  partition_transform_is_monotonic: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  partition_value_transform: Schema.optionalKey(Schema.NullOr(Schema.String)),
  python_date_format: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  type_generic: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  verbose_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ),
  ),
  warning_markdown: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
}).annotate({ identifier: 'DatasetRestApi.get.TableColumn' })

export type DatasetRestApiGetTableColumn = Schema.Schema.Type<
  typeof DatasetRestApiGetTableColumnSchema
>

export const DatasetRestApiGetUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'DatasetRestApi.get.User' })

export type DatasetRestApiGetUser = Schema.Schema.Type<typeof DatasetRestApiGetUserSchema>

export const DatasetRestApiGetDatabaseSchema = Schema.Struct({
  allow_multi_catalog: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  backend: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
}).annotate({ identifier: 'DatasetRestApi.get.Database' })

export type DatasetRestApiGetDatabase = Schema.Schema.Type<typeof DatasetRestApiGetDatabaseSchema>

export const DatasetRestApiGetSubjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'DatasetRestApi.get.Subject' })

export type DatasetRestApiGetSubject = Schema.Schema.Type<typeof DatasetRestApiGetSubjectSchema>

export const DatasetRestApiGetSqlMetricSchema = Schema.Struct({
  certification_details: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  certified_by: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  currency: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  d3format: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  expression: Schema.String,
  extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_certified: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  metric_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  metric_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  verbose_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ),
  ),
  warning_markdown: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  warning_text: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'DatasetRestApi.get.SqlMetric' })

export type DatasetRestApiGetSqlMetric = Schema.Schema.Type<typeof DatasetRestApiGetSqlMetricSchema>

export const DatasetRestApiGetSchema = Schema.Struct({
  always_filter_main_dttm: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  cache_timeout: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  catalog: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  changed_by: Schema.optionalKey(DatasetRestApiGetUser1Schema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  column_formats: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  columns: Schema.Array(DatasetRestApiGetTableColumnSchema),
  created_by: Schema.optionalKey(DatasetRestApiGetUserSchema),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  currency_code_column: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  database: DatasetRestApiGetDatabaseSchema,
  datasource_name: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  datasource_type: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  default_endpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  editors: Schema.optionalKey(Schema.Array(DatasetRestApiGetSubjectSchema)),
  extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fetch_values_predicate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filter_select_enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  folders: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  granularity_sqla: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_managed_externally: Schema.optionalKey(Schema.Boolean),
  is_sqllab_view: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  kind: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  main_dttm_col: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  metrics: Schema.Array(DatasetRestApiGetSqlMetricSchema),
  name: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  normalize_columns: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  offset: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  order_by_choices: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  partition_column: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  partition_filter_mapping: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  partition_mapped_column: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  partition_value_transform_default: Schema.optionalKey(
    Schema.Unknown.annotate({ readOnly: true }),
  ),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  select_star: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  supports_partition_filter_mapping: Schema.optionalKey(
    Schema.Unknown.annotate({ readOnly: true }),
  ),
  table_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  template_params: Schema.optionalKey(Schema.NullOr(Schema.String)),
  time_grain_sqla: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  uid: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  verbose_map: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
}).annotate({ identifier: 'DatasetRestApi.get' })

export type DatasetRestApiGet = Schema.Schema.Type<typeof DatasetRestApiGetSchema>

export const DatasetRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'DatasetRestApi.get_list.User' })

export type DatasetRestApiGetListUser = Schema.Schema.Type<typeof DatasetRestApiGetListUserSchema>

export const DatasetRestApiGetListDatabaseSchema = Schema.Struct({
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
}).annotate({ identifier: 'DatasetRestApi.get_list.Database' })

export type DatasetRestApiGetListDatabase = Schema.Schema.Type<
  typeof DatasetRestApiGetListDatabaseSchema
>

export const DatasetRestApiGetListSubjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'DatasetRestApi.get_list.Subject' })

export type DatasetRestApiGetListSubject = Schema.Schema.Type<
  typeof DatasetRestApiGetListSubjectSchema
>

export const DatasetRestApiGetListSchema = Schema.Struct({
  catalog: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  changed_by: Schema.optionalKey(DatasetRestApiGetListUserSchema),
  changed_by_name: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_utc: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  database: DatasetRestApiGetListDatabaseSchema,
  datasource_type: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  default_endpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  editors: Schema.optionalKey(Schema.Array(DatasetRestApiGetListSubjectSchema)),
  explore_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  kind: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  table_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
}).annotate({ identifier: 'DatasetRestApi.get_list' })

export type DatasetRestApiGetList = Schema.Schema.Type<typeof DatasetRestApiGetListSchema>

export const DatasetRestApiPostSchema = Schema.Struct({
  always_filter_main_dttm: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  catalog: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  currency_code_column: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  database: Schema.Number.check(Schema.isInt()),
  editors: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subject ID, not a user ID.' }),
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            type: Schema.Literals(['user', 'role', 'group', 'subject']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type'].includes(key)),
          ),
        ),
      ]),
    ),
  ),
  external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  normalize_columns: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  partition_column: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  partition_mapped_column: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  table_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  template_params: Schema.optionalKey(Schema.NullOr(Schema.String)),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
}).annotate({ identifier: 'DatasetRestApi.post' })

export type DatasetRestApiPost = Schema.Schema.Type<typeof DatasetRestApiPostSchema>

type FolderType = {
  children?: readonly FolderType[] | null
  description?: string | null
  name?: string
  type?: 'metric' | 'column' | 'folder'
  uuid: string
}

export const FolderSchema: Schema.Codec<FolderType, unknown> = Schema.Struct({
  children: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.suspend(() => FolderSchema)))),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  type: Schema.optionalKey(Schema.Literals(['metric', 'column', 'folder'])),
  uuid: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'Folder' })

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const DatasetRestApiPutSchema = Schema.Struct({
  always_filter_main_dttm: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  cache_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  catalog: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  columns: Schema.optionalKey(Schema.Array(DatasetColumnsPutSchema)),
  currency_code_column: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  database_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  default_endpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  editors: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subject ID, not a user ID.' }),
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            type: Schema.Literals(['user', 'role', 'group', 'subject']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type'].includes(key)),
          ),
        ),
      ]),
    ),
  ),
  external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fetch_values_predicate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ),
  ),
  filter_select_enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  folders: Schema.optionalKey(Schema.Array(FolderSchema)),
  is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  is_sqllab_view: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  main_dttm_col: Schema.optionalKey(Schema.NullOr(Schema.String)),
  metrics: Schema.optionalKey(Schema.Array(DatasetMetricsPutSchema)),
  normalize_columns: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  offset: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  partition_column: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  partition_mapped_column: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  table_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  template_params: Schema.optionalKey(Schema.NullOr(Schema.String)),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
}).annotate({ identifier: 'DatasetRestApi.put' })

export type DatasetRestApiPut = Schema.Schema.Type<typeof DatasetRestApiPutSchema>

export const DatasourceQueryOrderSchema = Schema.Struct({
  column: Schema.String.annotate({ description: 'Metric or dimension name to sort by.' }),
  descending: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Sort this column descending.',
  }),
}).annotate({ identifier: 'DatasourceQueryOrder' })

export type DatasourceQueryOrder = Schema.Schema.Type<typeof DatasourceQueryOrderSchema>

export const DatasourceQuerySchemaSchema = Schema.Struct({
  cache_timeout: Schema.NullOr(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Seconds to cache for; -1 disables caching.' }),
  dimensions: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'Dimension/column names to group by.' }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(ChartDataFilterSchema).annotate({
      description: 'Filters to apply, AND-ed together.',
    }),
  ),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  limit: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50000),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Rows to return. Also clamped server-side by ROW_LIMIT.' }),
  metrics: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'Saved metric names, or ad-hoc metric objects (datasets only). See ChartDataAdhocMetricSchema.',
    }),
  ),
  offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Rows to skip, for pagination.' }),
  order: Schema.optionalKey(
    Schema.Array(DatasourceQueryOrderSchema).annotate({
      description: 'Ordering terms, applied in sequence. Each carries its own direction.',
    }),
  ),
  result_format: Schema.Literals(['csv', 'json', 'xlsx', 'arrow'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('json')))
    .annotate({ description: "'json' (default) or 'arrow' for an Arrow IPC stream." }),
  semantic_selection_version: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Identity version from datasource metadata, after selecting its current metric and dimension IDs. Never infer legacy IDs.',
    }),
  time_column: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Temporal column the time range applies to. Inferred from the datasource when omitted.',
    }),
  time_grain: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: "ISO 8601 duration, e.g. 'P1D' or 'PT1H'." }),
  time_range: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: "e.g. 'Last 30 days' or '2024-01-01 : 2024-12-31'." }),
  use_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
}).annotate({ identifier: 'DatasourceQuerySchema' })

export type DatasourceQuerySchema = Schema.Schema.Type<typeof DatasourceQuerySchemaSchema>

export const DistinctResultResponseSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String.annotate({ description: 'The distinct item' })),
}).annotate({ identifier: 'DistinctResultResponse' })

export type DistinctResultResponse = Schema.Schema.Type<typeof DistinctResultResponseSchema>

export const DistincResponseSchemaSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of distinct values',
    }),
  ),
  result: Schema.optionalKey(Schema.Array(DistinctResultResponseSchema)),
}).annotate({ identifier: 'DistincResponseSchema' })

export type DistincResponseSchema = Schema.Schema.Type<typeof DistincResponseSchemaSchema>

export const EmbeddedDashboardConfigSchema = Schema.Struct({
  allowed_domains: Schema.Array(Schema.String),
}).annotate({ identifier: 'EmbeddedDashboardConfig' })

export type EmbeddedDashboardConfig = Schema.Schema.Type<typeof EmbeddedDashboardConfigSchema>

export const User1Schema = Schema.Struct({
  first_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'User1' })

export type User1 = Schema.Schema.Type<typeof User1Schema>

export const EmbeddedDashboardResponseSchemaSchema = Schema.Struct({
  allowed_domains: Schema.optionalKey(Schema.Array(Schema.String)),
  changed_by: Schema.optionalKey(User1Schema),
  changed_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dashboard_id: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'EmbeddedDashboardResponseSchema' })

export type EmbeddedDashboardResponseSchema = Schema.Schema.Type<
  typeof EmbeddedDashboardResponseSchemaSchema
>

export const EmbeddedDashboardRestApiGetSchema = Schema.Struct({
  uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'EmbeddedDashboardRestApi.get' })

export type EmbeddedDashboardRestApiGet = Schema.Schema.Type<
  typeof EmbeddedDashboardRestApiGetSchema
>

export const EmbeddedDashboardRestApiGetListSchema = Schema.Struct({
  uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'EmbeddedDashboardRestApi.get_list' })

export type EmbeddedDashboardRestApiGetList = Schema.Schema.Type<
  typeof EmbeddedDashboardRestApiGetListSchema
>

export const EmbeddedDashboardRestApiPostSchema = Schema.Struct({
  uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'EmbeddedDashboardRestApi.post' })

export type EmbeddedDashboardRestApiPost = Schema.Schema.Type<
  typeof EmbeddedDashboardRestApiPostSchema
>

export const EmbeddedDashboardRestApiPutSchema = Schema.Struct({
  uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'EmbeddedDashboardRestApi.put' })

export type EmbeddedDashboardRestApiPut = Schema.Schema.Type<
  typeof EmbeddedDashboardRestApiPutSchema
>

export const EncryptedExtraHintSchemaSchema = Schema.Struct({
  expired: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the stored JWT has expired; null when expires_at is null',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'When the stored JWT expires, from its exp claim, in UTC; null when the value is not a JWT with an exp claim',
    }),
  ),
  label: Schema.String.annotate({ description: 'Human readable name of the masked field' }),
  path: Schema.String.annotate({ description: 'JSONPath of the masked field' }),
  suffix: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Last characters of the stored value (of the base64 body for a PEM key), null when the value is too short to reveal any',
    }),
  ),
}).annotate({ identifier: 'EncryptedExtraHintSchema' })

export type EncryptedExtraHintSchema = Schema.Schema.Type<typeof EncryptedExtraHintSchemaSchema>

export const EncryptedExtraHintsResponseSchemaSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.Array(EncryptedExtraHintSchemaSchema)),
}).annotate({ identifier: 'EncryptedExtraHintsResponseSchema' })

export type EncryptedExtraHintsResponseSchema = Schema.Schema.Type<
  typeof EncryptedExtraHintsResponseSchemaSchema
>

export const EstimateQueryCostSchemaSchema = Schema.Struct({
  catalog: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The database catalog' }),
  ),
  database_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'The database id' }),
  schema: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The database schema' }),
  ),
  sql: Schema.String.annotate({ description: 'The SQL query to estimate' }),
  template_params: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The SQL query template params' }),
  ),
}).annotate({ identifier: 'EstimateQueryCostSchema' })

export type EstimateQueryCostSchema = Schema.Schema.Type<typeof EstimateQueryCostSchemaSchema>

export const ExecutePayloadSchemaSchema = Schema.Struct({
  catalog: Schema.optionalKey(Schema.NullOr(Schema.String)),
  client_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ctas_method: Schema.optionalKey(Schema.NullOr(Schema.String)),
  database_id: Schema.Number.check(Schema.isInt()),
  expand_data: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  queryLimit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  runAsync: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  schema: Schema.optionalKey(Schema.NullOr(Schema.String)),
  select_as_cta: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  sql: Schema.String,
  sql_editor_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tab: Schema.optionalKey(Schema.NullOr(Schema.String)),
  templateParams: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tmp_table_name: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^([A-Za-z_][A-Za-z0-9_]*)?\Z/))),
  ),
}).annotate({ identifier: 'ExecutePayloadSchema' })

export type ExecutePayloadSchema = Schema.Schema.Type<typeof ExecutePayloadSchemaSchema>

export const SliceSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Duration (in seconds) of the caching timeout for this chart.',
    }),
  ),
  certification_details: Schema.optionalKey(
    Schema.String.annotate({ description: 'Details of the certification.' }),
  ),
  certified_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Person or group that has certified this dashboard.' }),
  ),
  changed_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of the last modification.' }),
  ),
  changed_on_humanized: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of the last modification in human readable form.',
    }),
  ),
  datasource: Schema.optionalKey(Schema.String.annotate({ description: 'Datasource identifier.' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Slice description.' })),
  description_markeddown: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sanitized HTML version of the chart description.' }),
  ),
  edit_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL for editing the slice.' }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(SubjectResponseSchema).annotate({ description: 'List of editors' }),
  ),
  form_data: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Form data associated with the slice.' }),
  ),
  is_managed_externally: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the chart is managed outside externally.' }),
  ),
  localized_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The slice name resolved for the viewer's locale (read-only). Falls back to slice_name when no translation applies.",
      readOnly: true,
    }),
  ),
  modified: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last modification in human readable form.' }),
  ),
  query_context: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The context associated with the query.' }),
  ),
  slice_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The slice ID.' }),
  ),
  slice_name: Schema.optionalKey(Schema.String.annotate({ description: 'The slice name.' })),
  slice_url: Schema.optionalKey(Schema.String.annotate({ description: 'The slice URL.' })),
}).annotate({ identifier: 'Slice' })

export type Slice = Schema.Schema.Type<typeof SliceSchema>

export const ExploreContextSchemaSchema = Schema.Struct({
  dataset: Schema.optionalKey(DatasetSchema),
  form_data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "Form data from the Explore controls used to form the chart's data query.",
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Any message related to the processed request.' }),
  ),
  slice: Schema.optionalKey(SliceSchema),
}).annotate({ identifier: 'ExploreContextSchema' })

export type ExploreContextSchema = Schema.Schema.Type<typeof ExploreContextSchemaSchema>

export const ExplorePermalinkStateSchemaSchema = Schema.Struct({
  chartState: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Chart-level state for stateful tables (column filters, sorting, column order)',
    }),
  ),
  formData: Schema.Struct({}).annotate({ description: 'Chart form data' }),
  urlParams: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.NullOr(Schema.Unknown).annotate({ description: 'URL Parameter key-value pair' }),
      ),
    ).annotate({ description: 'URL Parameters' }),
  ),
}).annotate({ identifier: 'ExplorePermalinkStateSchema' })

export type ExplorePermalinkStateSchema = Schema.Schema.Type<
  typeof ExplorePermalinkStateSchemaSchema
>

export const FormDataPostSchemaSchema = Schema.Struct({
  chart_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The chart ID' }),
  ),
  datasource_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'The datasource ID' }),
  datasource_type: Schema.Literals([
    'table',
    'dataset',
    'query',
    'saved_query',
    'view',
    'semantic_view',
  ]).annotate({ description: 'The datasource type' }),
  form_data: Schema.String.annotate({ description: 'Any type of JSON supported text.' }),
}).annotate({ identifier: 'FormDataPostSchema' })

export type FormDataPostSchema = Schema.Schema.Type<typeof FormDataPostSchemaSchema>

export const FormDataPutSchemaSchema = Schema.Struct({
  chart_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The chart ID' }),
  ),
  datasource_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'The datasource ID' }),
  datasource_type: Schema.Literals([
    'table',
    'dataset',
    'query',
    'saved_query',
    'view',
    'semantic_view',
  ]).annotate({ description: 'The datasource type' }),
  form_data: Schema.String.annotate({ description: 'Any type of JSON supported text.' }),
}).annotate({ identifier: 'FormDataPutSchema' })

export type FormDataPutSchema = Schema.Schema.Type<typeof FormDataPutSchemaSchema>

export const FormatQueryPayloadSchemaSchema = Schema.Struct({
  database_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'The database id' }),
  ),
  engine: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sql: Schema.String,
  template_params: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The SQL query template params as JSON string',
    }),
  ),
}).annotate({ identifier: 'FormatQueryPayloadSchema' })

export type FormatQueryPayloadSchema = Schema.Schema.Type<typeof FormatQueryPayloadSchemaSchema>

export const GetFavStarIdsSchemaSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(ChartFavStarResponseResultSchema).annotate({
      description: 'A list of results for each corresponding chart in the request',
    }),
  ),
}).annotate({ identifier: 'GetFavStarIdsSchema' })

export type GetFavStarIdsSchema = Schema.Schema.Type<typeof GetFavStarIdsSchemaSchema>

export const GetOrCreateDatasetSchemaSchema = Schema.Struct({
  always_filter_main_dttm: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  catalog: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({ description: 'The catalog the table belongs to' }),
  ),
  database_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of database table belongs to',
  }),
  normalize_columns: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({ description: 'The schema the table belongs to' }),
  ),
  table_name: Schema.String.annotate({ description: 'Name of table' }),
  template_params: Schema.optionalKey(
    Schema.String.annotate({ description: 'Template params for the table' }),
  ),
}).annotate({ identifier: 'GetOrCreateDatasetSchema' })

export type GetOrCreateDatasetSchema = Schema.Schema.Type<typeof GetOrCreateDatasetSchemaSchema>

export const GroupPostSchemaSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ).annotate({ description: 'Group description' }),
  ),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ),
    ).annotate({ description: 'Group label' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Group name' }),
  roles: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: 'Group roles' }),
  ),
  users: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: 'Group users' }),
  ),
}).annotate({ identifier: 'GroupPostSchema' })

export type GroupPostSchema = Schema.Schema.Type<typeof GroupPostSchemaSchema>

export const GroupPutSchemaSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ).annotate({ description: 'Group description' }),
  ),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ),
    ).annotate({ description: 'Group label' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Group name' }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: 'Group roles' }),
  ),
  users: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: 'Group users' }),
  ),
}).annotate({ identifier: 'GroupPutSchema' })

export type GroupPutSchema = Schema.Schema.Type<typeof GroupPutSchemaSchema>

export const ResourceSchema = Schema.Struct({
  id: Schema.String,
  type: Schema.Literal('dashboard'),
}).annotate({ identifier: 'Resource' })

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const RlsRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    clause: Schema.String,
    dataset: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['clause', 'dataset'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RlsRule' })

export type RlsRule = Schema.Schema.Type<typeof RlsRuleSchema>

export const User2Schema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.Unknown))),
  ),
  first_name: Schema.optionalKey(Schema.String),
  last_name: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'User2' })

export type User2 = Schema.Schema.Type<typeof User2Schema>

export const GuestTokenCreateSchema = Schema.Struct({
  datasets: Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt())))
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Optional allowlist of dataset IDs the guest may access. When omitted all datasets linked to the embedded dashboard are accessible, preserving the default behaviour.',
    }),
  resources: Schema.Array(ResourceSchema),
  rls: Schema.Array(RlsRuleSchema),
  user: Schema.optionalKey(User2Schema),
}).annotate({ identifier: 'GuestTokenCreate' })

export type GuestTokenCreate = Schema.Schema.Type<typeof GuestTokenCreateSchema>

export const LogRestApiGetUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
}).annotate({ identifier: 'LogRestApi.get.User' })

export type LogRestApiGetUser = Schema.Schema.Type<typeof LogRestApiGetUserSchema>

export const LogRestApiGetSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ),
  ),
  canvas_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dashboard_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  duration_ms: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  referrer: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ),
  ),
  slice_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  user: Schema.optionalKey(LogRestApiGetUserSchema),
  user_id: Schema.NullOr(Schema.Unknown).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
}).annotate({ identifier: 'LogRestApi.get' })

export type LogRestApiGet = Schema.Schema.Type<typeof LogRestApiGetSchema>

export const LogRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
}).annotate({ identifier: 'LogRestApi.get_list.User' })

export type LogRestApiGetListUser = Schema.Schema.Type<typeof LogRestApiGetListUserSchema>

export const LogRestApiGetListSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ),
  ),
  canvas_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dashboard_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  duration_ms: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  referrer: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ),
  ),
  slice_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  user: Schema.optionalKey(LogRestApiGetListUserSchema),
  user_id: Schema.NullOr(Schema.Unknown).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
}).annotate({ identifier: 'LogRestApi.get_list' })

export type LogRestApiGetList = Schema.Schema.Type<typeof LogRestApiGetListSchema>

export const LogRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'LogRestApi.post' })

export type LogRestApiPost = Schema.Schema.Type<typeof LogRestApiPostSchema>

export const LogRestApiPutSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ),
  ),
  dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  user: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
}).annotate({ identifier: 'LogRestApi.put' })

export type LogRestApiPut = Schema.Schema.Type<typeof LogRestApiPutSchema>

export const PartitionMappingPreviewSchemaSchema = Schema.Struct({
  is_monotonic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether the owner has declared the transform order-preserving. Range operators only mirror when they have.',
  }),
  mapped_column: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: 'Column whose filters would be mirrored' }),
  operator: Schema.Literals(['<', '<=', '==', '>', '>=', 'IN'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('==')))
    .annotate({
      description:
        'Filter operator being mirrored. Only operators the preview can construct are accepted: TEMPORAL_RANGE is mirrored by the query path as two bounds decomposed from a since/until pair, which this request has no way to express.',
    }),
  partition_column: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Candidate partition column. The editor previews a mapping before it is saved, so this overrides the stored value; omitted, the stored one is used.',
    }),
  sample_values: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(50))
    .annotate({
      description:
        'Values to evaluate the transform at. A comparison operator takes one; IN takes the whole list.',
    }),
  validation_partition_values: Schema.NullOr(
    Schema.Array(Schema.String.check(Schema.isPattern(/^-?[0-9]{1,19}$/))).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(3),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description: 'One to three existing integer partition keys for explicit data validation',
    }),
  value_transform: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({ description: 'SQL expression containing a :value placeholder' }),
}).annotate({ identifier: 'PartitionMappingPreviewSchema' })

export type PartitionMappingPreviewSchema = Schema.Schema.Type<
  typeof PartitionMappingPreviewSchemaSchema
>

export const PasswordRecoveryRequestSchemaSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 320, {
      expected: 'a string of at most 320 characters',
    }),
  ),
}).annotate({ identifier: 'PasswordRecoveryRequestSchema' })

export type PasswordRecoveryRequestSchema = Schema.Schema.Type<
  typeof PasswordRecoveryRequestSchemaSchema
>

export const PasswordRecoveryResetSchemaSchema = Schema.Struct({
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  token: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
}).annotate({ identifier: 'PasswordRecoveryResetSchema' })

export type PasswordRecoveryResetSchema = Schema.Schema.Type<
  typeof PasswordRecoveryResetSchemaSchema
>

export const PermissionApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
}).annotate({ identifier: 'PermissionApi.get' })

export type PermissionApiGet = Schema.Schema.Type<typeof PermissionApiGetSchema>

export const PermissionApiGetListSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
}).annotate({ identifier: 'PermissionApi.get_list' })

export type PermissionApiGetList = Schema.Schema.Type<typeof PermissionApiGetListSchema>

export const PermissionApiPostSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
}).annotate({ identifier: 'PermissionApi.post' })

export type PermissionApiPost = Schema.Schema.Type<typeof PermissionApiPostSchema>

export const PermissionApiPutSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
}).annotate({ identifier: 'PermissionApi.put' })

export type PermissionApiPut = Schema.Schema.Type<typeof PermissionApiPutSchema>

export const QueryResultSchema = Schema.Struct({
  changed_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ctas: Schema.optionalKey(Schema.Boolean),
  db: Schema.optionalKey(Schema.String),
  dbId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  endDttm: Schema.optionalKey(Schema.Number),
  errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
  executedSql: Schema.optionalKey(Schema.String),
  extra: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  limitingFactor: Schema.optionalKey(Schema.String),
  progress: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  queryId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  resultsKey: Schema.optionalKey(Schema.String),
  rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  schema: Schema.optionalKey(Schema.String),
  serverId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sql: Schema.optionalKey(Schema.String),
  sqlEditorId: Schema.optionalKey(Schema.String),
  startDttm: Schema.optionalKey(Schema.Number),
  state: Schema.optionalKey(Schema.String),
  tab: Schema.optionalKey(Schema.String),
  tempSchema: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tempTable: Schema.optionalKey(Schema.NullOr(Schema.String)),
  trackingUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  user: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'QueryResult' })

export type QueryResult = Schema.Schema.Type<typeof QueryResultSchema>

export const QueryExecutionResponseSchemaSchema = Schema.Struct({
  columns: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  expanded_columns: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  query: Schema.optionalKey(QueryResultSchema),
  query_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  selected_columns: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'QueryExecutionResponseSchema' })

export type QueryExecutionResponseSchema = Schema.Schema.Type<
  typeof QueryExecutionResponseSchemaSchema
>

export const QueryRestApiGetDatabaseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'QueryRestApi.get.Database' })

export type QueryRestApiGetDatabase = Schema.Schema.Type<typeof QueryRestApiGetDatabaseSchema>

export const QueryRestApiGetSchema = Schema.Struct({
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  client_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 11, {
      expected: 'a string of at most 11 characters',
    }),
  ),
  database: QueryRestApiGetDatabaseSchema,
  end_result_backend_time: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  end_time: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
  executed_sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  progress: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  results_key: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    ),
  ),
  rows: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  select_as_cta: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  select_as_cta_used: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  select_sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sql_editor_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  start_running_time: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  start_time: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  status: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ),
    ),
  ),
  tab_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  tmp_schema_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  tmp_table_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  tracking_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
}).annotate({ identifier: 'QueryRestApi.get' })

export type QueryRestApiGet = Schema.Schema.Type<typeof QueryRestApiGetSchema>

export const QueryRestApiGetListSchema = Schema.Struct({
  changed_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  database: Schema.optionalKey(Database1Schema),
  end_time: Schema.optionalKey(Schema.Number),
  executed_sql: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  schema: Schema.optionalKey(Schema.String),
  sql: Schema.optionalKey(Schema.String),
  sql_tables: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  start_running_time: Schema.optionalKey(Schema.Number),
  start_time: Schema.optionalKey(Schema.Number),
  status: Schema.optionalKey(Schema.String),
  tab_name: Schema.optionalKey(Schema.String),
  tmp_table_name: Schema.optionalKey(Schema.String),
  tracking_url: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(UserSchema),
}).annotate({ identifier: 'QueryRestApi.get_list' })

export type QueryRestApiGetList = Schema.Schema.Type<typeof QueryRestApiGetListSchema>

export const QueryRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'QueryRestApi.post' })

export type QueryRestApiPost = Schema.Schema.Type<typeof QueryRestApiPostSchema>

export const QueryRestApiPutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'QueryRestApi.put' })

export type QueryRestApiPut = Schema.Schema.Type<typeof QueryRestApiPutSchema>

export const TablesSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  schema: Schema.optionalKey(Schema.String),
  table_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Tables' })

export type Tables = Schema.Schema.Type<typeof TablesSchema>

export const RLSRestApiGetSchema = Schema.Struct({
  clause: Schema.optionalKey(Schema.String.annotate({ description: 'clause_description' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'description_description' }),
  ),
  filter_type: Schema.optionalKey(
    Schema.Literals(['Regular', 'Base']).annotate({ description: 'filter_type_description' }),
  ),
  group_key: Schema.optionalKey(Schema.String.annotate({ description: 'group_key_description' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'id_description' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name_description' })),
  subjects: Schema.optionalKey(Schema.Array(SubjectResponseSchema)),
  tables: Schema.optionalKey(Schema.Array(TablesSchema)),
}).annotate({ identifier: 'RLSRestApi.get' })

export type RLSRestApiGet = Schema.Schema.Type<typeof RLSRestApiGetSchema>

export const RLSRestApiGetListSchema = Schema.Struct({
  changed_by: Schema.optionalKey(UserSchema),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  clause: Schema.optionalKey(Schema.String.annotate({ description: 'clause_description' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'description_description' }),
  ),
  filter_type: Schema.optionalKey(
    Schema.Literals(['Regular', 'Base']).annotate({ description: 'filter_type_description' }),
  ),
  group_key: Schema.optionalKey(Schema.String.annotate({ description: 'group_key_description' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'id_description' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name_description' })),
  subjects: Schema.optionalKey(Schema.Array(SubjectResponseSchema)),
  tables: Schema.optionalKey(Schema.Array(TablesSchema)),
}).annotate({ identifier: 'RLSRestApi.get_list' })

export type RLSRestApiGetList = Schema.Schema.Type<typeof RLSRestApiGetListSchema>

export const RLSRestApiPostSchema = Schema.Struct({
  clause: Schema.String.annotate({ description: 'clause_description' }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'description_description' }),
  ),
  filter_type: Schema.Literals(['Regular', 'Base']).annotate({
    description: 'filter_type_description',
  }),
  group_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'group_key_description' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'name_description' }),
  subjects: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
    }),
  ),
  tables: Schema.Array(Schema.Number.check(Schema.isInt()))
    .check(Schema.isMinLength(1))
    .annotate({ description: 'tables_description' }),
}).annotate({ identifier: 'RLSRestApi.post' })

export type RLSRestApiPost = Schema.Schema.Type<typeof RLSRestApiPostSchema>

export const RLSRestApiPutSchema = Schema.Struct({
  clause: Schema.optionalKey(Schema.String.annotate({ description: 'clause_description' })),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'description_description' }),
  ),
  filter_type: Schema.optionalKey(
    Schema.Literals(['Regular', 'Base']).annotate({ description: 'filter_type_description' }),
  ),
  group_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'group_key_description' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'name_description' }),
  ),
  subjects: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
    }),
  ),
  tables: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt()))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'tables_description' }),
  ),
}).annotate({ identifier: 'RLSRestApi.put' })

export type RLSRestApiPut = Schema.Schema.Type<typeof RLSRestApiPutSchema>

export const RecentActivitySchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({ description: 'Action taken describing type of activity' }),
  ),
  item_title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of item' })),
  item_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of item, e.g. slice or dashboard' }),
  ),
  item_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to item' })),
  time: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time of activity, in epoch milliseconds' }),
  ),
  time_delta_humanized: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable description of how long ago activity took place.',
    }),
  ),
}).annotate({ identifier: 'RecentActivity' })

export type RecentActivity = Schema.Schema.Type<typeof RecentActivitySchema>

export const RecentActivityResponseSchemaSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(RecentActivitySchema).annotate({
      description: 'A list of recent activity objects',
    }),
  ),
}).annotate({ identifier: 'RecentActivityResponseSchema' })

export type RecentActivityResponseSchema = Schema.Schema.Type<
  typeof RecentActivityResponseSchemaSchema
>

export const RecentActivitySchemaSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({ description: 'Action taken describing type of activity' }),
  ),
  item_title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of item' })),
  item_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of item, e.g. slice or dashboard' }),
  ),
  item_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to item' })),
  time: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time of activity, in epoch milliseconds' }),
  ),
  time_delta_humanized: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable description of how long ago activity took place.',
    }),
  ),
}).annotate({ identifier: 'RecentActivitySchema' })

export type RecentActivitySchema = Schema.Schema.Type<typeof RecentActivitySchemaSchema>

export const RelatedResultResponseSchema = Schema.Struct({
  extra: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The extra metadata for related item' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The related item string representation' }),
  ),
  value: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The related item identifier' }),
  ),
}).annotate({ identifier: 'RelatedResultResponse' })

export type RelatedResultResponse = Schema.Schema.Type<typeof RelatedResultResponseSchema>

export const RelatedResponseSchemaSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of related values',
    }),
  ),
  result: Schema.optionalKey(Schema.Array(RelatedResultResponseSchema)),
}).annotate({ identifier: 'RelatedResponseSchema' })

export type RelatedResponseSchema = Schema.Schema.Type<typeof RelatedResponseSchemaSchema>

export const ReportConfigImpactedSchemaSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The offending e-mail address or crontab' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: "Either 'recipient' or 'frequency'" }),
  ),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ReportConfigImpactedSchema' })

export type ReportConfigImpactedSchema = Schema.Schema.Type<typeof ReportConfigImpactedSchemaSchema>

export const ReportConfigurationSchemaSchema = Schema.Struct({
  alert_minimum_interval: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Minimum interval between alert executions, in seconds. Values below 120 do not restrict schedules. Falls back to ALERT_MINIMUM_INTERVAL only before this setting has been saved.',
      jsonSchemaExamples: [3600],
    }),
  ),
  alerts_attach_reports: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether alerts deliver their attachment (screenshot, PDF, CSV or XLSX). When disabled, alerts only send the message and link. Falls back to the FF until a row has first been saved.',
    }),
  ),
  allowed_email_domains: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'E-mail domains accepted as recipients. An empty list allows any domain.',
      jsonSchemaExamples: [['example.com', 'superset.com']],
    }),
  ),
  date_format_in_email_subject: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Render strftime date placeholders in email subjects. Falls back to the DATE_FORMAT_IN_EMAIL_SUBJECT FF until first saved.',
    }),
  ),
  limit_recipients_to_users: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'When enabled, only e-mail addresses of existing active users are accepted as recipients.',
    }),
  ),
  report_minimum_interval: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Minimum interval between report executions, in seconds. Values below 120 do not restrict schedules. Falls back to REPORT_MINIMUM_INTERVAL only before this setting has been saved.',
      jsonSchemaExamples: [3600],
    }),
  ),
}).annotate({ identifier: 'ReportConfigurationSchema' })

export type ReportConfigurationSchema = Schema.Schema.Type<typeof ReportConfigurationSchemaSchema>

export const ReportExecutionLogRestApiGetSchema = Schema.Struct({
  end_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  scheduled_dttm: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  state: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  value: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  value_row_json: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'ReportExecutionLogRestApi.get' })

export type ReportExecutionLogRestApiGet = Schema.Schema.Type<
  typeof ReportExecutionLogRestApiGetSchema
>

export const ReportExecutionLogRestApiGetListSchema = Schema.Struct({
  end_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  scheduled_dttm: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  state: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  value: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  value_row_json: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'ReportExecutionLogRestApi.get_list' })

export type ReportExecutionLogRestApiGetList = Schema.Schema.Type<
  typeof ReportExecutionLogRestApiGetListSchema
>

export const ReportExecutionLogRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ReportExecutionLogRestApi.post' })

export type ReportExecutionLogRestApiPost = Schema.Schema.Type<
  typeof ReportExecutionLogRestApiPostSchema
>

export const ReportExecutionLogRestApiPutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ReportExecutionLogRestApi.put' })

export type ReportExecutionLogRestApiPut = Schema.Schema.Type<
  typeof ReportExecutionLogRestApiPutSchema
>

export const ReportRecipientConfigJSONSchema = Schema.Struct({
  bccTarget: Schema.optionalKey(Schema.String),
  ccTarget: Schema.optionalKey(Schema.String),
  target: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ReportRecipientConfigJSON' })

export type ReportRecipientConfigJSON = Schema.Schema.Type<typeof ReportRecipientConfigJSONSchema>

export const ReportRecipientSchema = Schema.Struct({
  recipient_config_json: Schema.optionalKey(ReportRecipientConfigJSONSchema),
  type: Schema.Literals(['Email', 'Slack', 'SlackV2', 'Webhook', 'Teams']).annotate({
    description: 'The recipient type, check spec for valid options',
  }),
}).annotate({ identifier: 'ReportRecipient' })

export type ReportRecipient = Schema.Schema.Type<typeof ReportRecipientSchema>

export const ReportScheduleRestApiGetSliceSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  slice_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  viz_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'ReportScheduleRestApi.get.Slice' })

export type ReportScheduleRestApiGetSlice = Schema.Schema.Type<
  typeof ReportScheduleRestApiGetSliceSchema
>

export const ReportScheduleRestApiGetDashboardSchema = Schema.Struct({
  dashboard_title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ReportScheduleRestApi.get.Dashboard' })

export type ReportScheduleRestApiGetDashboard = Schema.Schema.Type<
  typeof ReportScheduleRestApiGetDashboardSchema
>

export const ReportScheduleRestApiGetDatabaseSchema = Schema.Struct({
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ReportScheduleRestApi.get.Database' })

export type ReportScheduleRestApiGetDatabase = Schema.Schema.Type<
  typeof ReportScheduleRestApiGetDatabaseSchema
>

export const ReportScheduleRestApiGetSubjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'ReportScheduleRestApi.get.Subject' })

export type ReportScheduleRestApiGetSubject = Schema.Schema.Type<
  typeof ReportScheduleRestApiGetSubjectSchema
>

export const ReportScheduleRestApiGetReportRecipientsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  recipient_config_json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
}).annotate({ identifier: 'ReportScheduleRestApi.get.ReportRecipients' })

export type ReportScheduleRestApiGetReportRecipients = Schema.Schema.Type<
  typeof ReportScheduleRestApiGetReportRecipientsSchema
>

export const ReportScheduleRestApiGetUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'ReportScheduleRestApi.get.User' })

export type ReportScheduleRestApiGetUser = Schema.Schema.Type<
  typeof ReportScheduleRestApiGetUserSchema
>

export const ReportScheduleRestApiGetUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'ReportScheduleRestApi.get.User1' })

export type ReportScheduleRestApiGetUser1 = Schema.Schema.Type<
  typeof ReportScheduleRestApiGetUser1Schema
>

export const ReportScheduleRestApiGetSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  chart: Schema.optionalKey(ReportScheduleRestApiGetSliceSchema),
  context_markdown: Schema.optionalKey(Schema.NullOr(Schema.String)),
  creation_method: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  crontab: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ),
  custom_width: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dashboard: Schema.optionalKey(ReportScheduleRestApiGetDashboardSchema),
  database: Schema.optionalKey(ReportScheduleRestApiGetDatabaseSchema),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  editors: Schema.optionalKey(Schema.Array(ReportScheduleRestApiGetSubjectSchema)),
  email_subject: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  extra: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  force_screenshot: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  grace_period: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  include_cta: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  last_eval_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
  ),
  last_value: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_value_row_json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  log_retention: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  recipients: Schema.Array(ReportScheduleRestApiGetReportRecipientsSchema),
  report_format: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
  ),
  retry_max_attempts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  retry_notify_owners: Schema.optionalKey(Schema.Boolean),
  retry_notify_recipients: Schema.optionalKey(Schema.Boolean),
  retry_on_failure: Schema.optionalKey(Schema.Boolean),
  run_alert_query_as: Schema.optionalKey(ReportScheduleRestApiGetUserSchema),
  run_alert_query_as_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
  ),
  run_as: Schema.optionalKey(ReportScheduleRestApiGetUser1Schema),
  run_as_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
  ),
  send_failed_reports: Schema.optionalKey(Schema.Boolean),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  validator_config_json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  validator_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  working_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'ReportScheduleRestApi.get' })

export type ReportScheduleRestApiGet = Schema.Schema.Type<typeof ReportScheduleRestApiGetSchema>

export const ReportScheduleRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'ReportScheduleRestApi.get_list.User' })

export type ReportScheduleRestApiGetListUser = Schema.Schema.Type<
  typeof ReportScheduleRestApiGetListUserSchema
>

export const ReportScheduleRestApiGetListUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'ReportScheduleRestApi.get_list.User1' })

export type ReportScheduleRestApiGetListUser1 = Schema.Schema.Type<
  typeof ReportScheduleRestApiGetListUser1Schema
>

export const ReportScheduleRestApiGetListSubjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'ReportScheduleRestApi.get_list.Subject' })

export type ReportScheduleRestApiGetListSubject = Schema.Schema.Type<
  typeof ReportScheduleRestApiGetListSubjectSchema
>

export const ReportScheduleRestApiGetListReportRecipientsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
}).annotate({ identifier: 'ReportScheduleRestApi.get_list.ReportRecipients' })

export type ReportScheduleRestApiGetListReportRecipients = Schema.Schema.Type<
  typeof ReportScheduleRestApiGetListReportRecipientsSchema
>

export const ReportScheduleRestApiGetListUser2Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ReportScheduleRestApi.get_list.User2' })

export type ReportScheduleRestApiGetListUser2 = Schema.Schema.Type<
  typeof ReportScheduleRestApiGetListUser2Schema
>

export const ReportScheduleRestApiGetListSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  changed_by: Schema.optionalKey(ReportScheduleRestApiGetListUserSchema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  chart_id: Schema.NullOr(Schema.Unknown).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  created_by: Schema.optionalKey(ReportScheduleRestApiGetListUser1Schema),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  creation_method: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  crontab: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ),
  crontab_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  dashboard_id: Schema.NullOr(Schema.Unknown).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  editors: Schema.optionalKey(Schema.Array(ReportScheduleRestApiGetListSubjectSchema)),
  extra: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_eval_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  recipients: Schema.Array(ReportScheduleRestApiGetListReportRecipientsSchema),
  report_format: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
  ),
  retry_max_attempts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  retry_notify_owners: Schema.optionalKey(Schema.Boolean),
  retry_notify_recipients: Schema.optionalKey(Schema.Boolean),
  retry_on_failure: Schema.optionalKey(Schema.Boolean),
  run_as: Schema.optionalKey(ReportScheduleRestApiGetListUser2Schema),
  run_as_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
  ),
  send_failed_reports: Schema.optionalKey(Schema.Boolean),
  timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
}).annotate({ identifier: 'ReportScheduleRestApi.get_list' })

export type ReportScheduleRestApiGetList = Schema.Schema.Type<
  typeof ReportScheduleRestApiGetListSchema
>

export const ValidatorConfigJSONSchema = Schema.Struct({
  op: Schema.optionalKey(
    Schema.Literals(['<', '<=', '>', '>=', '==', '!=']).annotate({
      description: 'The operation to compare with a threshold to apply to the SQL output\n',
    }),
  ),
  threshold: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'ValidatorConfigJSON' })

export type ValidatorConfigJSON = Schema.Schema.Type<typeof ValidatorConfigJSONSchema>

export const ReportScheduleRestApiPostSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  chart: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  context_markdown: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Markdown description' }),
  ),
  creation_method: Schema.optionalKey(
    Schema.Literals(['charts', 'dashboards', 'alerts_reports']).annotate({
      description:
        'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
    }),
  ),
  crontab: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ).annotate({
    description:
      'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
    jsonSchemaExamples: ['*/5 * * * *'],
  }),
  custom_width: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Custom width of the screenshot in pixels',
      jsonSchemaExamples: [1000],
    }),
  ),
  dashboard: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  database: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Use a nice description to give context to this Alert/Report',
      jsonSchemaExamples: ['Daily sales dashboard to marketing'],
    }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subject ID, not a user ID.' }),
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            type: Schema.Literals(['user', 'role', 'group', 'subject']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type'].includes(key)),
          ),
        ),
      ]).annotate({
        description: 'Subject IDs or explicit principal references that can alter the report.',
      }),
    ),
  ),
  email_subject: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The report schedule subject line',
      jsonSchemaExamples: ['[Report]  Report name: Dashboard or chart name'],
    }),
  ),
  extra: Schema.optionalKey(Schema.Struct({})),
  force_screenshot: Schema.optionalKey(Schema.Boolean),
  grace_period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
      jsonSchemaExamples: [14400],
    }),
  ),
  include_cta: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
    }),
  ),
  log_retention: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'How long to keep the logs around for this report (in days)',
      jsonSchemaExamples: [90],
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ).annotate({
    description: 'The report schedule name.',
    jsonSchemaExamples: ['Daily dashboard email'],
  }),
  recipients: Schema.optionalKey(Schema.Array(ReportRecipientSchema)),
  report_format: Schema.optionalKey(
    Schema.Literals(['PDF', 'PNG', 'CSV', 'XLSX', 'TEXT', 'NONE']).annotate({
      description:
        'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
    }),
  ),
  retry_max_attempts: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(10),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(3)))
    .annotate({ description: 'Maximum number of retry attempts (1–10)', jsonSchemaExamples: [3] }),
  retry_notify_owners: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Notify report owners on each retry attempt' }),
  retry_notify_recipients: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Notify report recipients on each retry attempt' }),
  retry_on_failure: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'Enable automatic retries on report failure' },
  ),
  run_alert_query_as: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
    }),
  ),
  run_alert_query_as_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literal('fixed_user')).annotate({
      description: 'Alert query executor type; null inherits run_as.',
    }),
  ),
  run_as: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
    }),
  ),
  run_as_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literal('fixed_user')).annotate({
      description: 'Explicit executor type; fixed_user requires run_as.',
    }),
  ),
  send_failed_reports: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Send the failed report to all recipients after retries are exhausted',
  }),
  sql: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
      jsonSchemaExamples: ['SELECT value FROM time_series_table'],
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'A timezone string that represents the location of the timezone.' }),
  ),
  type: Schema.Literals(['Alert', 'Report']).annotate({ description: 'The report schedule type' }),
  validator_config_json: Schema.optionalKey(ValidatorConfigJSONSchema),
  validator_type: Schema.optionalKey(
    Schema.Literals(['not null', 'operator']).annotate({
      description:
        'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
    }),
  ),
  working_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "If an alert is staled at a working state, how long until it's state is reset to error",
      jsonSchemaExamples: [3600],
    }),
  ),
}).annotate({ identifier: 'ReportScheduleRestApi.post' })

export type ReportScheduleRestApiPost = Schema.Schema.Type<typeof ReportScheduleRestApiPostSchema>

export const ReportScheduleRestApiPutSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  chart: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  context_markdown: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Markdown description' }),
  ),
  creation_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['charts', 'dashboards', 'alerts_reports'])).annotate({
      description:
        'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
    }),
  ),
  crontab: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({
      description:
        'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
    }),
  ),
  custom_width: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Custom width of the screenshot in pixels',
      jsonSchemaExamples: [1000],
    }),
  ),
  dashboard: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  database: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Use a nice description to give context to this Alert/Report',
      jsonSchemaExamples: ['Daily sales dashboard to marketing'],
    }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subject ID, not a user ID.' }),
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            type: Schema.Literals(['user', 'role', 'group', 'subject']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type'].includes(key)),
          ),
        ),
      ]).annotate({
        description: 'Subject IDs or explicit principal references that can alter the report.',
      }),
    ),
  ),
  email_subject: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The report schedule subject line',
      jsonSchemaExamples: ['[Report]  Report name: Dashboard or chart name'],
    }),
  ),
  extra: Schema.optionalKey(Schema.Struct({})),
  force_screenshot: Schema.optionalKey(Schema.Boolean),
  grace_period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
      jsonSchemaExamples: [14400],
    }),
  ),
  include_cta: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
    }),
  ),
  log_retention: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'How long to keep the logs around for this report (in days)',
      jsonSchemaExamples: [90],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'The report schedule name.' }),
  ),
  recipients: Schema.optionalKey(Schema.Array(ReportRecipientSchema)),
  report_format: Schema.optionalKey(
    Schema.Literals(['PDF', 'PNG', 'CSV', 'XLSX', 'TEXT', 'NONE']).annotate({
      description:
        'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
    }),
  ),
  retry_max_attempts: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({ description: 'Maximum number of retry attempts (1–10)', jsonSchemaExamples: [3] }),
  ),
  retry_notify_owners: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Notify report owners on each retry attempt' }),
  ),
  retry_notify_recipients: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Notify report recipients on each retry attempt' }),
  ),
  retry_on_failure: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable automatic retries on report failure' }),
  ),
  run_alert_query_as: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
    }),
  ),
  run_alert_query_as_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literal('fixed_user')).annotate({
      description: 'Alert query executor type; null inherits run_as.',
    }),
  ),
  run_as: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
    }),
  ),
  run_as_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literal('fixed_user')).annotate({
      description: 'Explicit executor type; fixed_user requires run_as.',
    }),
  ),
  send_failed_reports: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Send the failed report to all recipients after retries are exhausted',
    }),
  ),
  sql: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
      jsonSchemaExamples: ['SELECT value FROM time_series_table'],
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'A timezone string that represents the location of the timezone.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['Alert', 'Report']).annotate({ description: 'The report schedule type' }),
  ),
  validator_config_json: Schema.optionalKey(ValidatorConfigJSONSchema),
  validator_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['not null', 'operator'])).annotate({
      description:
        'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
    }),
  ),
  working_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "If an alert is staled at a working state, how long until it's state is reset to error",
      jsonSchemaExamples: [3600],
    }),
  ),
}).annotate({ identifier: 'ReportScheduleRestApi.put' })

export type ReportScheduleRestApiPut = Schema.Schema.Type<typeof ReportScheduleRestApiPutSchema>

export const RoleGroupPutSchemaSchema = Schema.Struct({
  group_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'List of group ids',
  }),
}).annotate({ identifier: 'RoleGroupPutSchema' })

export type RoleGroupPutSchema = Schema.Schema.Type<typeof RoleGroupPutSchemaSchema>

export const RolePermissionListSchemaSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  permission_name: Schema.optionalKey(Schema.String),
  view_menu_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RolePermissionListSchema' })

export type RolePermissionListSchema = Schema.Schema.Type<typeof RolePermissionListSchemaSchema>

export const RolePermissionPostSchemaSchema = Schema.Struct({
  permission_view_menu_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'List of permission view menu id',
  }),
}).annotate({ identifier: 'RolePermissionPostSchema' })

export type RolePermissionPostSchema = Schema.Schema.Type<typeof RolePermissionPostSchemaSchema>

export const RoleResponseSchemaSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  permission_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  user_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'RoleResponseSchema' })

export type RoleResponseSchema = Schema.Schema.Type<typeof RoleResponseSchemaSchema>

export const RoleUserPutSchemaSchema = Schema.Struct({
  user_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'List of user ids',
  }),
}).annotate({ identifier: 'RoleUserPutSchema' })

export type RoleUserPutSchema = Schema.Schema.Type<typeof RoleUserPutSchemaSchema>

export const RolesResponseSchemaSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  result: Schema.optionalKey(Schema.Array(RoleResponseSchemaSchema)),
}).annotate({ identifier: 'RolesResponseSchema' })

export type RolesResponseSchema = Schema.Schema.Type<typeof RolesResponseSchemaSchema>

export const SQLLabBootstrapDatabaseSchema = Schema.Struct({
  allow_ctas: Schema.optionalKey(Schema.Boolean),
  allow_cvas: Schema.optionalKey(Schema.Boolean),
  allow_dml: Schema.optionalKey(Schema.Boolean),
  allow_file_upload: Schema.optionalKey(Schema.Boolean),
  allow_multi_catalog: Schema.optionalKey(Schema.Boolean),
  allow_run_async: Schema.optionalKey(Schema.Boolean),
  allows_cost_estimate: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allows_subquery: Schema.optionalKey(Schema.Boolean),
  allows_virtual_table_explore: Schema.optionalKey(Schema.Boolean),
  backend: Schema.optionalKey(Schema.String.annotate({ description: 'The database backend' })),
  database_name: Schema.optionalKey(Schema.String.annotate({ description: 'The database name' })),
  disable_data_preview: Schema.optionalKey(Schema.Boolean),
  disable_drill_to_detail: Schema.optionalKey(Schema.Boolean),
  engine_information: Schema.optionalKey(
    EngineInformationSchema.annotate({
      description: 'Dialect capabilities, including identifier_quote',
    }),
  ),
  expose_in_sqllab: Schema.optionalKey(Schema.Boolean),
  force_ctas_schema: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The database id' }),
  ),
}).annotate({ identifier: 'SQLLabBootstrapDatabase' })

export type SQLLabBootstrapDatabase = Schema.Schema.Type<typeof SQLLabBootstrapDatabaseSchema>

export const TableSchema = Schema.Struct({
  database_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  description: Schema.optionalKey(Schema.String),
  expanded: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  schema: Schema.optionalKey(Schema.String),
  tab_state_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  table: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Table' })

export type Table = Schema.Schema.Type<typeof TableSchema>

export const TabStateSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  autorun: Schema.optionalKey(Schema.Boolean),
  database_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  extra_json: Schema.optionalKey(Schema.Struct({})),
  hide_left_bar: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  latest_query: Schema.optionalKey(QueryResultSchema),
  query_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  saved_query: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  schema: Schema.optionalKey(Schema.String),
  sql: Schema.optionalKey(Schema.String),
  table_schemas: Schema.optionalKey(Schema.Array(TableSchema)),
  user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'TabState' })

export type TabState = Schema.Schema.Type<typeof TabStateSchema>

export const SQLLabBootstrapSchemaSchema = Schema.Struct({
  active_tab: Schema.optionalKey(TabStateSchema),
  databases: Schema.optionalKey(Schema.Record(Schema.String, SQLLabBootstrapDatabaseSchema)),
  queries: Schema.optionalKey(Schema.Record(Schema.String, QueryResultSchema)),
  tab_state_ids: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'SQLLabBootstrapSchema' })

export type SQLLabBootstrapSchema = Schema.Schema.Type<typeof SQLLabBootstrapSchemaSchema>

export const SavedQueryRestApiGetUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SavedQueryRestApi.get.User' })

export type SavedQueryRestApiGetUser = Schema.Schema.Type<typeof SavedQueryRestApiGetUserSchema>

export const SavedQueryRestApiGetUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SavedQueryRestApi.get.User1' })

export type SavedQueryRestApiGetUser1 = Schema.Schema.Type<typeof SavedQueryRestApiGetUser1Schema>

export const SavedQueryRestApiGetDatabaseSchema = Schema.Struct({
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SavedQueryRestApi.get.Database' })

export type SavedQueryRestApiGetDatabase = Schema.Schema.Type<
  typeof SavedQueryRestApiGetDatabaseSchema
>

export const SavedQueryRestApiGetSchema = Schema.Struct({
  catalog: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  changed_by: Schema.optionalKey(SavedQueryRestApiGetUserSchema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(SavedQueryRestApiGetUser1Schema),
  database: Schema.optionalKey(SavedQueryRestApiGetDatabaseSchema),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sql_tables: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  template_parameters: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'SavedQueryRestApi.get' })

export type SavedQueryRestApiGet = Schema.Schema.Type<typeof SavedQueryRestApiGetSchema>

export const SavedQueryRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SavedQueryRestApi.get_list.User' })

export type SavedQueryRestApiGetListUser = Schema.Schema.Type<
  typeof SavedQueryRestApiGetListUserSchema
>

export const SavedQueryRestApiGetListUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SavedQueryRestApi.get_list.User1' })

export type SavedQueryRestApiGetListUser1 = Schema.Schema.Type<
  typeof SavedQueryRestApiGetListUser1Schema
>

export const SavedQueryRestApiGetListDatabaseSchema = Schema.Struct({
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SavedQueryRestApi.get_list.Database' })

export type SavedQueryRestApiGetListDatabase = Schema.Schema.Type<
  typeof SavedQueryRestApiGetListDatabaseSchema
>

export const SavedQueryRestApiGetListTagSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(Schema.Literals([1, 2, 3, 4])),
}).annotate({ identifier: 'SavedQueryRestApi.get_list.Tag' })

export type SavedQueryRestApiGetListTag = Schema.Schema.Type<
  typeof SavedQueryRestApiGetListTagSchema
>

export const SavedQueryRestApiGetListSchema = Schema.Struct({
  catalog: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  changed_by: Schema.optionalKey(SavedQueryRestApiGetListUserSchema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(SavedQueryRestApiGetListUser1Schema),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  database: Schema.optionalKey(SavedQueryRestApiGetListDatabaseSchema),
  db_id: Schema.NullOr(Schema.Unknown).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  extra: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  last_run_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  rows: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sql_tables: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  tags: Schema.optionalKey(Schema.Array(SavedQueryRestApiGetListTagSchema)),
}).annotate({ identifier: 'SavedQueryRestApi.get_list' })

export type SavedQueryRestApiGetList = Schema.Schema.Type<typeof SavedQueryRestApiGetListSchema>

export const SavedQueryRestApiPostSchema = Schema.Struct({
  catalog: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  db_id: Schema.NullOr(Schema.Unknown).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  extra_json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  template_parameters: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'SavedQueryRestApi.post' })

export type SavedQueryRestApiPost = Schema.Schema.Type<typeof SavedQueryRestApiPostSchema>

export const SavedQueryRestApiPutSchema = Schema.Struct({
  catalog: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  db_id: Schema.NullOr(Schema.Unknown).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  extra_json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  template_parameters: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'SavedQueryRestApi.put' })

export type SavedQueryRestApiPut = Schema.Schema.Type<typeof SavedQueryRestApiPutSchema>

export const SchemasResponseSchemaSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'A database schema name' })),
  ),
}).annotate({ identifier: 'SchemasResponseSchema' })

export type SchemasResponseSchema = Schema.Schema.Type<typeof SchemasResponseSchemaSchema>

export const SelectStarResponseSchemaSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.String.annotate({ description: 'SQL select star' })),
}).annotate({ identifier: 'SelectStarResponseSchema' })

export type SelectStarResponseSchema = Schema.Schema.Type<typeof SelectStarResponseSchemaSchema>

export const SemanticViewRestApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SemanticViewRestApi.get' })

export type SemanticViewRestApiGet = Schema.Schema.Type<typeof SemanticViewRestApiGetSchema>

export const SemanticViewRestApiGetListSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SemanticViewRestApi.get_list' })

export type SemanticViewRestApiGetList = Schema.Schema.Type<typeof SemanticViewRestApiGetListSchema>

export const SemanticViewRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SemanticViewRestApi.post' })

export type SemanticViewRestApiPost = Schema.Schema.Type<typeof SemanticViewRestApiPostSchema>

export const SemanticViewRestApiPutSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'SemanticViewRestApi.put' })

export type SemanticViewRestApiPut = Schema.Schema.Type<typeof SemanticViewRestApiPutSchema>

export const SqlLabPermalinkSchemaSchema = Schema.Struct({
  autorun: Schema.optionalKey(Schema.Boolean),
  catalog: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The catalog name of the query' }),
  ),
  dbId: Schema.Number.check(Schema.isInt()).annotate({ description: 'The id of the database' }),
  name: Schema.String.annotate({ description: 'The label of the editor tab' }),
  schema: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The schema name of the query' }),
  ),
  sql: Schema.String.annotate({ description: 'SQL query text' }),
  templateParams: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'stringfied JSON string for template parameters',
    }),
  ),
}).annotate({ identifier: 'SqlLabPermalinkSchema' })

export type SqlLabPermalinkSchema = Schema.Schema.Type<typeof SqlLabPermalinkSchemaSchema>

export const StopQuerySchemaSchema = Schema.Struct({ client_id: Schema.String }).annotate({
  identifier: 'StopQuerySchema',
})

export type StopQuerySchema = Schema.Schema.Type<typeof StopQuerySchemaSchema>

export const SubjectRestApiGetUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SubjectRestApi.get.User1' })

export type SubjectRestApiGetUser1 = Schema.Schema.Type<typeof SubjectRestApiGetUser1Schema>

export const SubjectRestApiGetGroupSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
}).annotate({ identifier: 'SubjectRestApi.get.Group' })

export type SubjectRestApiGetGroup = Schema.Schema.Type<typeof SubjectRestApiGetGroupSchema>

export const SubjectRestApiGetRoleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SubjectRestApi.get.Role' })

export type SubjectRestApiGetRole = Schema.Schema.Type<typeof SubjectRestApiGetRoleSchema>

export const SubjectRestApiGetUserSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  email: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 320, {
      expected: 'a string of at most 320 characters',
    }),
  ),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
}).annotate({ identifier: 'SubjectRestApi.get.User' })

export type SubjectRestApiGetUser = Schema.Schema.Type<typeof SubjectRestApiGetUserSchema>

export const SubjectRestApiGetSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  changed_by: Schema.optionalKey(SubjectRestApiGetUser1Schema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  extra_search: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  group: Schema.optionalKey(SubjectRestApiGetGroupSchema),
  group_id: Schema.NullOr(Schema.Unknown).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  img: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  role: Schema.optionalKey(SubjectRestApiGetRoleSchema),
  role_id: Schema.NullOr(Schema.Unknown).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  secondary_label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  type: Schema.Number.check(Schema.isInt()),
  user: Schema.optionalKey(SubjectRestApiGetUserSchema),
  user_id: Schema.NullOr(Schema.Unknown).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
}).annotate({ identifier: 'SubjectRestApi.get' })

export type SubjectRestApiGet = Schema.Schema.Type<typeof SubjectRestApiGetSchema>

export const SubjectRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SubjectRestApi.get_list.User' })

export type SubjectRestApiGetListUser = Schema.Schema.Type<typeof SubjectRestApiGetListUserSchema>

export const SubjectRestApiGetListSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  changed_by: Schema.optionalKey(SubjectRestApiGetListUserSchema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  extra_search: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  group_id: Schema.NullOr(Schema.Unknown).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  img: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  role_id: Schema.NullOr(Schema.Unknown).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  secondary_label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  type: Schema.Number.check(Schema.isInt()),
  user_id: Schema.NullOr(Schema.Unknown).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
}).annotate({ identifier: 'SubjectRestApi.get_list' })

export type SubjectRestApiGetList = Schema.Schema.Type<typeof SubjectRestApiGetListSchema>

export const SubjectRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SubjectRestApi.post' })

export type SubjectRestApiPost = Schema.Schema.Type<typeof SubjectRestApiPostSchema>

export const SubjectRestApiPutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SubjectRestApi.put' })

export type SubjectRestApiPut = Schema.Schema.Type<typeof SubjectRestApiPutSchema>

export const SupersetGroupApiGetRoleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetGroupApi.get.Role' })

export type SupersetGroupApiGetRole = Schema.Schema.Type<typeof SupersetGroupApiGetRoleSchema>

export const SupersetGroupApiGetUserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetGroupApi.get.User' })

export type SupersetGroupApiGetUser = Schema.Schema.Type<typeof SupersetGroupApiGetUserSchema>

export const SupersetGroupApiGetSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  roles: Schema.optionalKey(Schema.Array(SupersetGroupApiGetRoleSchema)),
  users: Schema.optionalKey(Schema.Array(SupersetGroupApiGetUserSchema)),
}).annotate({ identifier: 'SupersetGroupApi.get' })

export type SupersetGroupApiGet = Schema.Schema.Type<typeof SupersetGroupApiGetSchema>

export const SupersetGroupApiGetListRoleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetGroupApi.get_list.Role' })

export type SupersetGroupApiGetListRole = Schema.Schema.Type<
  typeof SupersetGroupApiGetListRoleSchema
>

export const SupersetGroupApiGetListUserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetGroupApi.get_list.User' })

export type SupersetGroupApiGetListUser = Schema.Schema.Type<
  typeof SupersetGroupApiGetListUserSchema
>

export const SupersetGroupApiGetListSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  roles: Schema.optionalKey(Schema.Array(SupersetGroupApiGetListRoleSchema)),
  users: Schema.optionalKey(Schema.Array(SupersetGroupApiGetListUserSchema)),
}).annotate({ identifier: 'SupersetGroupApi.get_list' })

export type SupersetGroupApiGetList = Schema.Schema.Type<typeof SupersetGroupApiGetListSchema>

export const SupersetGroupApiPostSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ).annotate({ description: 'Group description' }),
  ),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ),
    ).annotate({ description: 'Group label' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Group name' }),
  roles: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: 'Group roles' }),
  ),
  users: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: 'Group users' }),
  ),
}).annotate({ identifier: 'SupersetGroupApi.post' })

export type SupersetGroupApiPost = Schema.Schema.Type<typeof SupersetGroupApiPostSchema>

export const SupersetGroupApiPutSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ).annotate({ description: 'Group description' }),
  ),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ),
    ).annotate({ description: 'Group label' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Group name' }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: 'Group roles' }),
  ),
  users: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: 'Group users' }),
  ),
}).annotate({ identifier: 'SupersetGroupApi.put' })

export type SupersetGroupApiPut = Schema.Schema.Type<typeof SupersetGroupApiPutSchema>

export const SupersetPermissionViewMenuApiGetPermissionSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetPermissionViewMenuApi.get.Permission' })

export type SupersetPermissionViewMenuApiGetPermission = Schema.Schema.Type<
  typeof SupersetPermissionViewMenuApiGetPermissionSchema
>

export const SupersetPermissionViewMenuApiGetViewMenuSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetPermissionViewMenuApi.get.ViewMenu' })

export type SupersetPermissionViewMenuApiGetViewMenu = Schema.Schema.Type<
  typeof SupersetPermissionViewMenuApiGetViewMenuSchema
>

export const SupersetPermissionViewMenuApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  permission: SupersetPermissionViewMenuApiGetPermissionSchema,
  view_menu: SupersetPermissionViewMenuApiGetViewMenuSchema,
}).annotate({ identifier: 'SupersetPermissionViewMenuApi.get' })

export type SupersetPermissionViewMenuApiGet = Schema.Schema.Type<
  typeof SupersetPermissionViewMenuApiGetSchema
>

export const SupersetPermissionViewMenuApiGetListPermissionSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetPermissionViewMenuApi.get_list.Permission' })

export type SupersetPermissionViewMenuApiGetListPermission = Schema.Schema.Type<
  typeof SupersetPermissionViewMenuApiGetListPermissionSchema
>

export const SupersetPermissionViewMenuApiGetListViewMenuSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetPermissionViewMenuApi.get_list.ViewMenu' })

export type SupersetPermissionViewMenuApiGetListViewMenu = Schema.Schema.Type<
  typeof SupersetPermissionViewMenuApiGetListViewMenuSchema
>

export const SupersetPermissionViewMenuApiGetListSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  permission: SupersetPermissionViewMenuApiGetListPermissionSchema,
  view_menu: SupersetPermissionViewMenuApiGetListViewMenuSchema,
}).annotate({ identifier: 'SupersetPermissionViewMenuApi.get_list' })

export type SupersetPermissionViewMenuApiGetList = Schema.Schema.Type<
  typeof SupersetPermissionViewMenuApiGetListSchema
>

export const SupersetPermissionViewMenuApiPostSchema = Schema.Struct({
  permission_id: Schema.NullOr(Schema.Unknown).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  view_menu_id: Schema.NullOr(Schema.Unknown).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
}).annotate({ identifier: 'SupersetPermissionViewMenuApi.post' })

export type SupersetPermissionViewMenuApiPost = Schema.Schema.Type<
  typeof SupersetPermissionViewMenuApiPostSchema
>

export const SupersetPermissionViewMenuApiPutSchema = Schema.Struct({
  permission_id: Schema.NullOr(Schema.Unknown).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  view_menu_id: Schema.NullOr(Schema.Unknown).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
}).annotate({ identifier: 'SupersetPermissionViewMenuApi.put' })

export type SupersetPermissionViewMenuApiPut = Schema.Schema.Type<
  typeof SupersetPermissionViewMenuApiPutSchema
>

export const SupersetRoleApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetRoleApi.get' })

export type SupersetRoleApiGet = Schema.Schema.Type<typeof SupersetRoleApiGetSchema>

export const SupersetRoleApiGetListSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetRoleApi.get_list' })

export type SupersetRoleApiGetList = Schema.Schema.Type<typeof SupersetRoleApiGetListSchema>

export const SupersetRoleApiPostSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetRoleApi.post' })

export type SupersetRoleApiPost = Schema.Schema.Type<typeof SupersetRoleApiPostSchema>

export const SupersetRoleApiPutSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetRoleApi.put' })

export type SupersetRoleApiPut = Schema.Schema.Type<typeof SupersetRoleApiPutSchema>

export const SupersetUserApiGetUser1Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SupersetUserApi.get.User1' })

export type SupersetUserApiGetUser1 = Schema.Schema.Type<typeof SupersetUserApiGetUser1Schema>

export const SupersetUserApiGetUserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SupersetUserApi.get.User' })

export type SupersetUserApiGetUser = Schema.Schema.Type<typeof SupersetUserApiGetUserSchema>

export const SupersetUserApiGetGroupSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetUserApi.get.Group' })

export type SupersetUserApiGetGroup = Schema.Schema.Type<typeof SupersetUserApiGetGroupSchema>

export const SupersetUserApiGetRoleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetUserApi.get.Role' })

export type SupersetUserApiGetRole = Schema.Schema.Type<typeof SupersetUserApiGetRoleSchema>

export const SupersetUserApiGetSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  changed_by: Schema.optionalKey(SupersetUserApiGetUser1Schema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_by: Schema.optionalKey(SupersetUserApiGetUserSchema),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  email: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 320, {
      expected: 'a string of at most 320 characters',
    }),
  ),
  fail_login_count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  groups: Schema.optionalKey(Schema.Array(SupersetUserApiGetGroupSchema)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_login: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  login_count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  roles: Schema.optionalKey(Schema.Array(SupersetUserApiGetRoleSchema)),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetUserApi.get' })

export type SupersetUserApiGet = Schema.Schema.Type<typeof SupersetUserApiGetSchema>

export const SupersetUserApiGetListUser1Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SupersetUserApi.get_list.User1' })

export type SupersetUserApiGetListUser1 = Schema.Schema.Type<
  typeof SupersetUserApiGetListUser1Schema
>

export const SupersetUserApiGetListUserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SupersetUserApi.get_list.User' })

export type SupersetUserApiGetListUser = Schema.Schema.Type<typeof SupersetUserApiGetListUserSchema>

export const SupersetUserApiGetListGroupSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetUserApi.get_list.Group' })

export type SupersetUserApiGetListGroup = Schema.Schema.Type<
  typeof SupersetUserApiGetListGroupSchema
>

export const SupersetUserApiGetListRoleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetUserApi.get_list.Role' })

export type SupersetUserApiGetListRole = Schema.Schema.Type<typeof SupersetUserApiGetListRoleSchema>

export const SupersetUserApiGetListSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  changed_by: Schema.optionalKey(SupersetUserApiGetListUser1Schema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_by: Schema.optionalKey(SupersetUserApiGetListUserSchema),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  email: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 320, {
      expected: 'a string of at most 320 characters',
    }),
  ),
  fail_login_count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  groups: Schema.optionalKey(Schema.Array(SupersetUserApiGetListGroupSchema)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_login: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  login_count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  roles: Schema.optionalKey(Schema.Array(SupersetUserApiGetListRoleSchema)),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
}).annotate({ identifier: 'SupersetUserApi.get_list' })

export type SupersetUserApiGetList = Schema.Schema.Type<typeof SupersetUserApiGetListSchema>

export const SupersetUserApiPostSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Is user active?It's not a good policy to remove a user, just make it inactive",
    }),
  ),
  email: Schema.String.annotate({ description: "The user's email" }),
  first_name: Schema.String.annotate({ description: "The user's first name" }),
  groups: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: "The user's roles" }),
  ),
  last_name: Schema.String.annotate({ description: "The user's last name" }),
  password: Schema.String.annotate({ description: "The user's password for authentication" }),
  roles: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: "The user's roles" }),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: "The user's username" }),
}).annotate({ identifier: 'SupersetUserApi.post' })

export type SupersetUserApiPost = Schema.Schema.Type<typeof SupersetUserApiPostSchema>

export const SupersetUserApiPutSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Is user active?It's not a good policy to remove a user, just make it inactive",
    }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: "The user's email" })),
  first_name: Schema.optionalKey(Schema.String.annotate({ description: "The user's first name" })),
  groups: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: "The user's roles" }),
  ),
  last_name: Schema.optionalKey(Schema.String.annotate({ description: "The user's last name" })),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's password for authentication" }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: "The user's roles" }),
  ),
  username: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({ description: "The user's username" }),
  ),
}).annotate({ identifier: 'SupersetUserApi.put' })

export type SupersetUserApiPut = Schema.Schema.Type<typeof SupersetUserApiPutSchema>

type TabType = {
  children?: readonly TabType[]
  parents?: readonly string[]
  title?: string
  value?: string
}

export const TabSchema: Schema.Codec<TabType, unknown> = Schema.Struct({
  children: Schema.optionalKey(Schema.Array(Schema.suspend(() => TabSchema))),
  parents: Schema.optionalKey(Schema.Array(Schema.String)),
  title: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Tab' })

export type Tab = Schema.Schema.Type<typeof TabSchema>

export const TableExtraMetadataResponseSchemaSchema = Schema.Struct({
  clustering: Schema.optionalKey(Schema.Struct({})),
  metadata: Schema.optionalKey(Schema.Struct({})),
  partitions: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'TableExtraMetadataResponseSchema' })

export type TableExtraMetadataResponseSchema = Schema.Schema.Type<
  typeof TableExtraMetadataResponseSchemaSchema
>

export const TableMetadataColumnsResponseSchema = Schema.Struct({
  duplicates_constraint: Schema.optionalKey(Schema.String),
  keys: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
  longType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The actual backend long type for the column' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The column name' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The column type' })),
}).annotate({ identifier: 'TableMetadataColumnsResponse' })

export type TableMetadataColumnsResponse = Schema.Schema.Type<
  typeof TableMetadataColumnsResponseSchema
>

export const TableMetadataOptionsResponseSchema = Schema.Struct({
  deferrable: Schema.optionalKey(Schema.Boolean),
  initially: Schema.optionalKey(Schema.Boolean),
  match: Schema.optionalKey(Schema.Boolean),
  ondelete: Schema.optionalKey(Schema.Boolean),
  onupdate: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'TableMetadataOptionsResponse' })

export type TableMetadataOptionsResponse = Schema.Schema.Type<
  typeof TableMetadataOptionsResponseSchema
>

export const TableMetadataForeignKeysIndexesResponseSchema = Schema.Struct({
  column_names: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'A list of column names that compose the foreign key or  index',
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the foreign key or index' }),
  ),
  options: Schema.optionalKey(TableMetadataOptionsResponseSchema),
  referred_columns: Schema.optionalKey(Schema.Array(Schema.String)),
  referred_schema: Schema.optionalKey(Schema.String),
  referred_table: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TableMetadataForeignKeysIndexesResponse' })

export type TableMetadataForeignKeysIndexesResponse = Schema.Schema.Type<
  typeof TableMetadataForeignKeysIndexesResponseSchema
>

export const TableMetadataPrimaryKeyResponseSchema = Schema.Struct({
  column_names: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'A list of column names that compose the primary key',
      }),
    ),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The primary key index name' })),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TableMetadataPrimaryKeyResponse' })

export type TableMetadataPrimaryKeyResponse = Schema.Schema.Type<
  typeof TableMetadataPrimaryKeyResponseSchema
>

export const TableMetadataResponseSchemaSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(TableMetadataColumnsResponseSchema).annotate({
      description: 'A list of columns and their metadata',
    }),
  ),
  foreignKeys: Schema.optionalKey(
    Schema.Array(TableMetadataForeignKeysIndexesResponseSchema).annotate({
      description: 'A list of foreign keys and their metadata',
    }),
  ),
  indexes: Schema.optionalKey(
    Schema.Array(TableMetadataForeignKeysIndexesResponseSchema).annotate({
      description: 'A list of indexes and their metadata',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the table' })),
  primaryKey: Schema.optionalKey(
    TableMetadataPrimaryKeyResponseSchema.annotate({ description: 'Primary keys metadata' }),
  ),
  selectStar: Schema.optionalKey(Schema.String.annotate({ description: 'SQL select star' })),
}).annotate({ identifier: 'TableMetadataResponseSchema' })

export type TableMetadataResponseSchema = Schema.Schema.Type<
  typeof TableMetadataResponseSchemaSchema
>

export const TabsPayloadSchemaSchema = Schema.Struct({
  all_tabs: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  tab_tree: Schema.optionalKey(Schema.Array(TabSchema)),
}).annotate({ identifier: 'TabsPayloadSchema' })

export type TabsPayloadSchema = Schema.Schema.Type<typeof TabsPayloadSchemaSchema>

export const TagGetResponseSchemaSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TagGetResponseSchema' })

export type TagGetResponseSchema = Schema.Schema.Type<typeof TagGetResponseSchemaSchema>

export const TagObjectSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  objects_to_tag: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'Objects to tag' }),
  ),
}).annotate({ identifier: 'TagObject' })

export type TagObject = Schema.Schema.Type<typeof TagObjectSchema>

export const TagPostBulkResponseObjectSchema = Schema.Struct({
  objects_skipped: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'Objects to tag' }),
  ),
  objects_tagged: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'Objects to tag' }),
  ),
}).annotate({ identifier: 'TagPostBulkResponseObject' })

export type TagPostBulkResponseObject = Schema.Schema.Type<typeof TagPostBulkResponseObjectSchema>

export const TagPostBulkResponseSchemaSchema = Schema.Struct({
  result: Schema.optionalKey(TagPostBulkResponseObjectSchema),
}).annotate({ identifier: 'TagPostBulkResponseSchema' })

export type TagPostBulkResponseSchema = Schema.Schema.Type<typeof TagPostBulkResponseSchemaSchema>

export const TagPostBulkSchemaSchema = Schema.Struct({
  tags: Schema.optionalKey(Schema.Array(TagObjectSchema)),
}).annotate({ identifier: 'TagPostBulkSchema' })

export type TagPostBulkSchema = Schema.Schema.Type<typeof TagPostBulkSchemaSchema>

export const TagRestApiGetUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'TagRestApi.get.User' })

export type TagRestApiGetUser = Schema.Schema.Type<typeof TagRestApiGetUserSchema>

export const TagRestApiGetUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'TagRestApi.get.User1' })

export type TagRestApiGetUser1 = Schema.Schema.Type<typeof TagRestApiGetUser1Schema>

export const TagRestApiGetSchema = Schema.Struct({
  changed_by: Schema.optionalKey(TagRestApiGetUserSchema),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(TagRestApiGetUser1Schema),
  created_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(Schema.Literals([1, 2, 3, 4])),
}).annotate({ identifier: 'TagRestApi.get' })

export type TagRestApiGet = Schema.Schema.Type<typeof TagRestApiGetSchema>

export const TagRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'TagRestApi.get_list.User' })

export type TagRestApiGetListUser = Schema.Schema.Type<typeof TagRestApiGetListUserSchema>

export const TagRestApiGetListUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'TagRestApi.get_list.User1' })

export type TagRestApiGetListUser1 = Schema.Schema.Type<typeof TagRestApiGetListUser1Schema>

export const TagRestApiGetListSchema = Schema.Struct({
  changed_by: Schema.optionalKey(TagRestApiGetListUserSchema),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(TagRestApiGetListUser1Schema),
  created_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(Schema.Literals([1, 2, 3, 4])),
}).annotate({ identifier: 'TagRestApi.get_list' })

export type TagRestApiGetList = Schema.Schema.Type<typeof TagRestApiGetListSchema>

export const TagRestApiPostSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  objects_to_tag: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'Objects to tag' }),
  ),
}).annotate({ identifier: 'TagRestApi.post' })

export type TagRestApiPost = Schema.Schema.Type<typeof TagRestApiPostSchema>

export const TagRestApiPutSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  objects_to_tag: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'Objects to tag' }),
  ),
}).annotate({ identifier: 'TagRestApi.put' })

export type TagRestApiPut = Schema.Schema.Type<typeof TagRestApiPutSchema>

export const TaggedObjectEntityResponseSchemaSchema = Schema.Struct({
  changed_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(UserSchema),
  creator: Schema.optionalKey(Schema.String),
  editors: Schema.optionalKey(Schema.Array(SubjectResponseSchema)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(TagGetResponseSchemaSchema)),
  type: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TaggedObjectEntityResponseSchema' })

export type TaggedObjectEntityResponseSchema = Schema.Schema.Type<
  typeof TaggedObjectEntityResponseSchemaSchema
>

export const TemporaryCachePostSchemaSchema = Schema.Struct({
  value: Schema.String.annotate({ description: 'Any type of JSON supported text.' }),
}).annotate({ identifier: 'TemporaryCachePostSchema' })

export type TemporaryCachePostSchema = Schema.Schema.Type<typeof TemporaryCachePostSchemaSchema>

export const TemporaryCachePutSchemaSchema = Schema.Struct({
  value: Schema.String.annotate({ description: 'Any type of JSON supported text.' }),
}).annotate({ identifier: 'TemporaryCachePutSchema' })

export type TemporaryCachePutSchema = Schema.Schema.Type<typeof TemporaryCachePutSchemaSchema>

export const ThemeRestApiGetUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'ThemeRestApi.get.User' })

export type ThemeRestApiGetUser = Schema.Schema.Type<typeof ThemeRestApiGetUserSchema>

export const ThemeRestApiGetUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'ThemeRestApi.get.User1' })

export type ThemeRestApiGetUser1 = Schema.Schema.Type<typeof ThemeRestApiGetUser1Schema>

export const ThemeRestApiGetSubjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'ThemeRestApi.get.Subject' })

export type ThemeRestApiGetSubject = Schema.Schema.Type<typeof ThemeRestApiGetSubjectSchema>

export const ThemeRestApiGetSchema = Schema.Struct({
  changed_by: Schema.optionalKey(ThemeRestApiGetUserSchema),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(ThemeRestApiGetUser1Schema),
  editors: Schema.optionalKey(Schema.Array(ThemeRestApiGetSubjectSchema)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_system: Schema.optionalKey(Schema.Boolean),
  is_system_dark: Schema.optionalKey(Schema.Boolean),
  is_system_default: Schema.optionalKey(Schema.Boolean),
  json_data: Schema.optionalKey(Schema.NullOr(Schema.String)),
  theme_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
}).annotate({ identifier: 'ThemeRestApi.get' })

export type ThemeRestApiGet = Schema.Schema.Type<typeof ThemeRestApiGetSchema>

export const ThemeRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'ThemeRestApi.get_list.User' })

export type ThemeRestApiGetListUser = Schema.Schema.Type<typeof ThemeRestApiGetListUserSchema>

export const ThemeRestApiGetListUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'ThemeRestApi.get_list.User1' })

export type ThemeRestApiGetListUser1 = Schema.Schema.Type<typeof ThemeRestApiGetListUser1Schema>

export const ThemeRestApiGetListSubjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'ThemeRestApi.get_list.Subject' })

export type ThemeRestApiGetListSubject = Schema.Schema.Type<typeof ThemeRestApiGetListSubjectSchema>

export const ThemeRestApiGetListSchema = Schema.Struct({
  changed_by: Schema.optionalKey(ThemeRestApiGetListUserSchema),
  changed_by_name: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(ThemeRestApiGetListUser1Schema),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  editors: Schema.optionalKey(Schema.Array(ThemeRestApiGetListSubjectSchema)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_system: Schema.optionalKey(Schema.Boolean),
  is_system_dark: Schema.optionalKey(Schema.Boolean),
  is_system_default: Schema.optionalKey(Schema.Boolean),
  json_data: Schema.optionalKey(Schema.NullOr(Schema.String)),
  theme_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
}).annotate({ identifier: 'ThemeRestApi.get_list' })

export type ThemeRestApiGetList = Schema.Schema.Type<typeof ThemeRestApiGetListSchema>

export const ThemeRestApiPostSchema = Schema.Struct({
  editors: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
      }),
    ),
  ),
  json_data: Schema.String,
  theme_name: Schema.String,
}).annotate({ identifier: 'ThemeRestApi.post' })

export type ThemeRestApiPost = Schema.Schema.Type<typeof ThemeRestApiPostSchema>

export const ThemeRestApiPutSchema = Schema.Struct({
  editors: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
      }),
    ),
  ),
  json_data: Schema.String,
  theme_name: Schema.String,
}).annotate({ identifier: 'ThemeRestApi.put' })

export type ThemeRestApiPut = Schema.Schema.Type<typeof ThemeRestApiPutSchema>

export const UploadFileMetadataItemSchema = Schema.Struct({
  column_names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of columns names in the sheet' }),
  ),
  sheet_name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the sheet' })),
}).annotate({ identifier: 'UploadFileMetadataItem' })

export type UploadFileMetadataItem = Schema.Schema.Type<typeof UploadFileMetadataItemSchema>

export const UploadFileMetadataSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(UploadFileMetadataItemSchema)),
}).annotate({ identifier: 'UploadFileMetadata' })

export type UploadFileMetadata = Schema.Schema.Type<typeof UploadFileMetadataSchema>

export const UploadFileMetadataPostSchemaSchema = Schema.Struct({
  delimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
    }),
  ),
  file: Schema.instanceOf(File).annotate({ description: 'The file to upload' }),
  header_row: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Row containing the headers to use as column names(0 is first line of data). Leave empty if there is no header row.',
    }),
  ),
  type: Schema.Literals(['csv', 'excel', 'columnar']).annotate({
    description: 'File type to upload',
  }),
}).annotate({ identifier: 'UploadFileMetadataPostSchema' })

export type UploadFileMetadataPostSchema = Schema.Schema.Type<
  typeof UploadFileMetadataPostSchemaSchema
>

export const UploadPostSchemaSchema = Schema.Struct({
  already_exists: Schema.Literals(['fail', 'replace', 'append'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('fail')))
    .annotate({
      description: 'What to do if the table already exists accepts: fail, replace, append',
    }),
  column_data_types: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[CSV only] A dictionary with column names and their data types if you need to change the defaults. Example: {'user_id':'int'}. Check Python Pandas library for supported data types",
    }),
  ),
  column_dates: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '[CSV and Excel only] A list of column names that should be parsed as dates. Example: date,timestamp',
    }),
  ),
  columns_read: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A List of the column names that should be read',
    }),
  ),
  dataframe_index: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Write dataframe index as a column.' }),
  ),
  day_first: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '[CSV only] DD/MM format dates, international and European format',
    }),
  ),
  decimal_character: Schema.optionalKey(
    Schema.String.annotate({
      description: "[CSV and Excel only] Character to recognize as decimal point. Default is '.'",
    }),
  ),
  delimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[CSV only] The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
    }),
  ),
  file: Schema.String.annotate({ description: 'The file to upload' }),
  header_row: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '[CSV and Excel only] Row containing the headers to use as column names (0 is first line of data). Leave empty if there is no header row.',
    }),
  ),
  index_column: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[CSV and Excel only] Column to use as the row labels of the dataframe. Leave empty if no index column',
    }),
  ),
  index_label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Index label for index column.' }),
  ),
  null_values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "[CSV and Excel only] A list of strings that should be treated as null. Examples: '' for empty strings, 'None', 'N/A', Warning: Hive database supports only a single value",
    }),
  ),
  rows_to_read: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        '[CSV and Excel only] Number of rows to read from the file. If None, reads all rows.',
    }),
  ),
  schema: Schema.optionalKey(
    Schema.String.annotate({ description: 'The schema to upload the data file to.' }),
  ),
  sheet_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '[Excel only]] Strings used for sheet names (default is the first sheet).',
    }),
  ),
  skip_blank_lines: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '[CSV only] Skip blank lines in the CSV file.' }),
  ),
  skip_initial_space: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '[CSV only] Skip spaces after delimiter.' }),
  ),
  skip_rows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '[CSV and Excel only] Number of rows to skip at start of file.',
    }),
  ),
  table_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 10000, {
      expected: 'a string of at most 10000 characters',
    }),
  ).annotate({ description: 'The name of the table to be created/appended' }),
  type: Schema.Literals(['csv', 'excel', 'columnar']).annotate({
    description: 'File type to upload',
  }),
}).annotate({ identifier: 'UploadPostSchema' })

export type UploadPostSchema = Schema.Schema.Type<typeof UploadPostSchemaSchema>

export const UserGroupSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UserGroup' })

export type UserGroup = Schema.Schema.Type<typeof UserGroupSchema>

export const UserRegistrationsRestAPIGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'UserRegistrationsRestAPI.get' })

export type UserRegistrationsRestAPIGet = Schema.Schema.Type<
  typeof UserRegistrationsRestAPIGetSchema
>

export const UserRegistrationsRestAPIGetListSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 320, {
      expected: 'a string of at most 320 characters',
    }),
  ),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  registration_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
}).annotate({ identifier: 'UserRegistrationsRestAPI.get_list' })

export type UserRegistrationsRestAPIGetList = Schema.Schema.Type<
  typeof UserRegistrationsRestAPIGetListSchema
>

export const UserRegistrationsRestAPIPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'UserRegistrationsRestAPI.post' })

export type UserRegistrationsRestAPIPost = Schema.Schema.Type<
  typeof UserRegistrationsRestAPIPostSchema
>

export const UserRegistrationsRestAPIPutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'UserRegistrationsRestAPI.put' })

export type UserRegistrationsRestAPIPut = Schema.Schema.Type<
  typeof UserRegistrationsRestAPIPutSchema
>

export const UserResponseSchemaSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  first_name: Schema.optionalKey(Schema.String),
  groups: Schema.optionalKey(Schema.Array(UserGroupSchema)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_active: Schema.optionalKey(Schema.Boolean),
  is_anonymous: Schema.optionalKey(Schema.Boolean),
  last_name: Schema.optionalKey(Schema.String),
  login_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  username: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UserResponseSchema' })

export type UserResponseSchema = Schema.Schema.Type<typeof UserResponseSchemaSchema>

export const ValidateSQLRequestSchema = Schema.Struct({
  catalog: Schema.optionalKey(Schema.NullOr(Schema.String)),
  schema: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sql: Schema.String.annotate({ description: 'SQL statement to validate' }),
  template_params: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
}).annotate({ identifier: 'ValidateSQLRequest' })

export type ValidateSQLRequest = Schema.Schema.Type<typeof ValidateSQLRequestSchema>

export const ValidateSQLResponseSchema = Schema.Struct({
  end_column: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  line_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  message: Schema.optionalKey(Schema.String),
  start_column: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ValidateSQLResponse' })

export type ValidateSQLResponse = Schema.Schema.Type<typeof ValidateSQLResponseSchema>

export const VersionChangeRecordSchema = Schema.Struct({
  from_value: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Value at path before the save; null when the field did not exist.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Semantic category of the change. First-class values in V1: 'filter', 'metric', 'dimension', 'column', 'chart', 'time_range', 'color_palette'. Falls back to 'field' for generic scalar changes that don't map to a named kind.",
    }),
  ),
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The verb for this change: 'add', 'remove', 'move', 'edit', 'update' (a collapsed-summary record for a field whose per-leaf changes exceeded the cap), or 'announce' (a synthetic headline record). Surfaced explicitly so consumers need not infer the verb from from_value/to_value null-tests — 'move' in particular cannot be derived that way.",
    }),
  ),
  path: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "Array of segments locating the change in the entity's state. Example: ['params', 'adhoc_filters', 'country'].",
    }),
  ),
  to_value: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Value at path after the save; null when the field was removed.',
    }),
  ),
}).annotate({ identifier: 'VersionChangeRecord' })

export type VersionChangeRecord = Schema.Schema.Type<typeof VersionChangeRecordSchema>

export const VersionChangedBySchema = Schema.Struct({
  first_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'VersionChangedBy' })

export type VersionChangedBy = Schema.Schema.Type<typeof VersionChangedBySchema>

export const VersionListItemSchemaSchema = Schema.Struct({
  changed_by: Schema.optionalKey(
    Schema.NullOr(VersionChangedBySchema).annotate({
      description:
        'User who produced the version, or null when the commit had no authenticated Flask user (CLI, Celery, import).',
    }),
  ),
  changes: Schema.optionalKey(
    Schema.Array(VersionChangeRecordSchema).annotate({
      description:
        'Structured diff records describing the atomic field-level changes at this version, ordered by emission sequence. Empty for baseline (op=0) transactions per spec M4.',
    }),
  ),
  issued_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UTC timestamp of the commit that produced the row' }),
  ),
  operation_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "One of 'baseline', 'update', or 'delete', derived from the Continuum integer constant. Restore is not a distinct operation_type: a restore surfaces as 'update' carrying ``action_kind='restore'`` (see ACTIVITY_ACTION_KINDS).",
    }),
  ),
  transaction_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Underlying Continuum transaction id',
    }),
  ),
  version_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0-based position in the history, oldest first',
    }),
  ),
  version_uuid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Deterministic UUIDv5 derived from the entity UUID and the Continuum transaction id — stable across replicas and retention pruning. The handle accepted by the get/restore version endpoints.',
    }),
  ),
}).annotate({ identifier: 'VersionListItemSchema' })

export type VersionListItemSchema = Schema.Schema.Type<typeof VersionListItemSchemaSchema>

export const ViewMenuApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'ViewMenuApi.get' })

export type ViewMenuApiGet = Schema.Schema.Type<typeof ViewMenuApiGetSchema>

export const ViewMenuApiGetListSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'ViewMenuApi.get_list' })

export type ViewMenuApiGetList = Schema.Schema.Type<typeof ViewMenuApiGetListSchema>

export const ViewMenuApiPostSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'ViewMenuApi.post' })

export type ViewMenuApiPost = Schema.Schema.Type<typeof ViewMenuApiPostSchema>

export const ViewMenuApiPutSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'ViewMenuApi.put' })

export type ViewMenuApiPut = Schema.Schema.Type<typeof ViewMenuApiPutSchema>

export const WidgetRestApiGetUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'WidgetRestApi.get.User1' })

export type WidgetRestApiGetUser1 = Schema.Schema.Type<typeof WidgetRestApiGetUser1Schema>

export const WidgetRestApiGetUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'WidgetRestApi.get.User' })

export type WidgetRestApiGetUser = Schema.Schema.Type<typeof WidgetRestApiGetUserSchema>

export const WidgetRestApiGetSubjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'WidgetRestApi.get.Subject' })

export type WidgetRestApiGetSubject = Schema.Schema.Type<typeof WidgetRestApiGetSubjectSchema>

export const WidgetRestApiGetSubject1Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'WidgetRestApi.get.Subject1' })

export type WidgetRestApiGetSubject1 = Schema.Schema.Type<typeof WidgetRestApiGetSubject1Schema>

export const WidgetRestApiGetSchema = Schema.Struct({
  changed_by: Schema.optionalKey(WidgetRestApiGetUser1Schema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(WidgetRestApiGetUserSchema),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  editors: Schema.optionalKey(Schema.Array(WidgetRestApiGetSubjectSchema)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  props: Schema.optionalKey(Schema.Unknown),
  revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  schema_version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  viewers: Schema.optionalKey(Schema.Array(WidgetRestApiGetSubject1Schema)),
  widget_type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'WidgetRestApi.get' })

export type WidgetRestApiGet = Schema.Schema.Type<typeof WidgetRestApiGetSchema>

export const WidgetRestApiGetListUser1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'WidgetRestApi.get_list.User1' })

export type WidgetRestApiGetListUser1 = Schema.Schema.Type<typeof WidgetRestApiGetListUser1Schema>

export const WidgetRestApiGetListUserSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'WidgetRestApi.get_list.User' })

export type WidgetRestApiGetListUser = Schema.Schema.Type<typeof WidgetRestApiGetListUserSchema>

export const WidgetRestApiGetListSubjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'WidgetRestApi.get_list.Subject' })

export type WidgetRestApiGetListSubject = Schema.Schema.Type<
  typeof WidgetRestApiGetListSubjectSchema
>

export const WidgetRestApiGetListSubject1Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  type: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'WidgetRestApi.get_list.Subject1' })

export type WidgetRestApiGetListSubject1 = Schema.Schema.Type<
  typeof WidgetRestApiGetListSubject1Schema
>

export const WidgetRestApiGetListSchema = Schema.Struct({
  changed_by: Schema.optionalKey(WidgetRestApiGetListUser1Schema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(WidgetRestApiGetListUserSchema),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  editors: Schema.optionalKey(Schema.Array(WidgetRestApiGetListSubjectSchema)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  props: Schema.optionalKey(Schema.Unknown),
  revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  schema_version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  viewers: Schema.optionalKey(Schema.Array(WidgetRestApiGetListSubject1Schema)),
  widget_type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'WidgetRestApi.get_list' })

export type WidgetRestApiGetList = Schema.Schema.Type<typeof WidgetRestApiGetListSchema>

export const WidgetRestApiPostSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
    }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'A list of subject IDs (users, roles, or groups) that can alter the widget.',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: 'The display name of the widget.' }),
  props: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The widget's type-specific values, as a JSON object.",
    }),
  ),
  schema_version: Schema.NullOr(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: "The version of the widget's schema that the props conform to." }),
  viewers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'A list of subject IDs (users, roles, or groups) that can view the widget.',
    }),
  ),
  widget_type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: 'The namespaced id of the registered widget this is an instance of.' }),
}).annotate({ identifier: 'WidgetRestApi.post' })

export type WidgetRestApiPost = Schema.Schema.Type<typeof WidgetRestApiPostSchema>

export const WidgetRestApiPutSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
    }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'A list of subject IDs (users, roles, or groups) that can alter the widget.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({ description: 'The display name of the widget.' }),
  ),
  props: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The widget's type-specific values, as a JSON object.",
    }),
  ),
  schema_version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: "The version of the widget's schema that the props conform to.",
    }),
  ),
  viewers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'A list of subject IDs (users, roles, or groups) that can view the widget.',
    }),
  ),
}).annotate({ identifier: 'WidgetRestApi.put' })

export type WidgetRestApiPut = Schema.Schema.Type<typeof WidgetRestApiPutSchema>

export const AdvancedDataTypeConvertSchemaSchema = Schema.Struct({
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('port'))),
  values: Schema.Array(
    Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed('http'))),
  ).check(Schema.isMinLength(1)),
}).annotate({ identifier: 'advanced_data_type_convert_schema' })

export type AdvancedDataTypeConvertSchema = Schema.Schema.Type<
  typeof AdvancedDataTypeConvertSchemaSchema
>

export const ChartGetListSchemaSchema = Schema.Struct({
  columns: Schema.optionalKey(Schema.Array(Schema.String)),
  filters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        col: Schema.String,
        opr: Schema.String,
        value: Schema.Union([
          Schema.Number,
          Schema.String,
          Schema.Boolean,
          Schema.Array(Schema.Union([Schema.Number, Schema.String, Schema.Boolean])),
        ]),
      }),
    ),
  ),
  include_archived_dashboards: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "Append archived dashboards the caller may enumerate to each returned chart's dashboards, marked archived. Ignored unless soft delete is enabled.",
  }),
  keys: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'list_columns',
        'order_columns',
        'label_columns',
        'description_columns',
        'list_title',
        'none',
      ]),
    ),
  ),
  order_column: Schema.optionalKey(Schema.String),
  order_direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  select_columns: Schema.optionalKey(Schema.Array(Schema.String)),
  viz_type_order: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    )
      .check(Schema.isMaxLength(256), Schema.isUnique())
      .annotate({
        description:
          'Visualization type slugs in display-name order. Used only when order_column is viz_type.',
      }),
  ),
}).annotate({ identifier: 'chart_get_list_schema' })

export type ChartGetListSchema = Schema.Schema.Type<typeof ChartGetListSchemaSchema>

export const DatabaseCatalogsQuerySchemaSchema = Schema.Struct({
  force: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'database_catalogs_query_schema' })

export type DatabaseCatalogsQuerySchema = Schema.Schema.Type<
  typeof DatabaseCatalogsQuerySchemaSchema
>

export const DatabaseSchemasQuerySchemaSchema = Schema.Struct({
  catalog: Schema.optionalKey(Schema.String),
  force: Schema.optionalKey(Schema.Boolean),
  upload_allowed: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'database_schemas_query_schema' })

export type DatabaseSchemasQuerySchema = Schema.Schema.Type<typeof DatabaseSchemasQuerySchemaSchema>

export const DatabaseTablesQuerySchemaSchema = Schema.Struct({
  catalog_name: Schema.optionalKey(Schema.String),
  force: Schema.optionalKey(Schema.Boolean),
  schema_name: Schema.String,
}).annotate({ identifier: 'database_tables_query_schema' })

export type DatabaseTablesQuerySchema = Schema.Schema.Type<typeof DatabaseTablesQuerySchemaSchema>

export const DeleteTagsSchemaSchema = Schema.Array(Schema.String).annotate({
  identifier: 'delete_tags_schema',
})

export type DeleteTagsSchema = Schema.Schema.Type<typeof DeleteTagsSchemaSchema>

export const GetDeleteIdsSchemaSchema = Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
  identifier: 'get_delete_ids_schema',
})

export type GetDeleteIdsSchema = Schema.Schema.Type<typeof GetDeleteIdsSchemaSchema>

export const GetExportIdsSchemaSchema = Schema.Array(Schema.Number.check(Schema.isInt()))
  .annotate({ jsonSchemaExamples: [[1, 2, 3]] })
  .annotate({ identifier: 'get_export_ids_schema' })

export type GetExportIdsSchema = Schema.Schema.Type<typeof GetExportIdsSchemaSchema>

export const GetFavStarIdsSchema2Schema = Schema.Array(Schema.Number.check(Schema.isInt()))
  .annotate({ jsonSchemaExamples: [[1, 2, 3]] })
  .annotate({ identifier: 'get_fav_star_ids_schema' })

export type GetFavStarIdsSchema2 = Schema.Schema.Type<typeof GetFavStarIdsSchema2Schema>

export const GetInfoSchemaSchema = Schema.Struct({
  add_columns: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  edit_columns: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  keys: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'add_columns',
        'edit_columns',
        'filters',
        'permissions',
        'add_title',
        'edit_title',
        'none',
      ]),
    ),
  ),
}).annotate({ identifier: 'get_info_schema' })

export type GetInfoSchema = Schema.Schema.Type<typeof GetInfoSchemaSchema>

export const GetItemSchemaSchema = Schema.Struct({
  columns: Schema.optionalKey(Schema.Array(Schema.String)),
  keys: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'show_columns',
        'description_columns',
        'label_columns',
        'show_title',
        'none',
      ]),
    ),
  ),
}).annotate({ identifier: 'get_item_schema' })

export type GetItemSchema = Schema.Schema.Type<typeof GetItemSchemaSchema>

export const GetListSchemaSchema = Schema.Struct({
  columns: Schema.optionalKey(Schema.Array(Schema.String)),
  filters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        col: Schema.String,
        opr: Schema.String,
        value: Schema.Union([
          Schema.Number,
          Schema.String,
          Schema.Boolean,
          Schema.Array(Schema.Union([Schema.Number, Schema.String, Schema.Boolean])),
        ]),
      }),
    ),
  ),
  keys: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'list_columns',
        'order_columns',
        'label_columns',
        'description_columns',
        'list_title',
        'none',
      ]),
    ),
  ),
  order_column: Schema.optionalKey(Schema.String),
  order_direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  select_columns: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'get_list_schema' })

export type GetListSchema = Schema.Schema.Type<typeof GetListSchemaSchema>

export const GetRecentActivitySchemaSchema = Schema.Struct({
  actions: Schema.optionalKey(Schema.Array(Schema.String)),
  distinct: Schema.optionalKey(Schema.Boolean),
  page: Schema.optionalKey(Schema.Number),
  page_size: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'get_recent_activity_schema' })

export type GetRecentActivitySchema = Schema.Schema.Type<typeof GetRecentActivitySchemaSchema>

export const GetRelatedObjectsIdsSchemaSchema = Schema.Array(Schema.Number.check(Schema.isInt()))
  .annotate({ jsonSchemaExamples: [[1, 2, 3]] })
  .annotate({ identifier: 'get_related_objects_ids_schema' })

export type GetRelatedObjectsIdsSchema = Schema.Schema.Type<typeof GetRelatedObjectsIdsSchemaSchema>

export const GetRelatedSchemaSchema = Schema.Struct({
  filter: Schema.optionalKey(Schema.String),
  include_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'get_related_schema' })

export type GetRelatedSchema = Schema.Schema.Type<typeof GetRelatedSchemaSchema>

export const GetSlackChannelsSchemaSchema = Schema.Struct({
  exact_match: Schema.optionalKey(Schema.Boolean),
  force: Schema.optionalKey(Schema.Boolean),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  page_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  search_string: Schema.optionalKey(Schema.String),
  types: Schema.optionalKey(Schema.Array(Schema.Literals(['public_channel', 'private_channel']))),
}).annotate({ identifier: 'get_slack_channels_schema' })

export type GetSlackChannelsSchema = Schema.Schema.Type<typeof GetSlackChannelsSchemaSchema>

export const QueriesGetUpdatedSinceSchemaSchema = Schema.Struct({
  last_updated_ms: Schema.Number,
}).annotate({ identifier: 'queries_get_updated_since_schema' })

export type QueriesGetUpdatedSinceSchema = Schema.Schema.Type<
  typeof QueriesGetUpdatedSinceSchemaSchema
>

export const ScreenshotQuerySchemaSchema = Schema.Struct({
  force: Schema.optionalKey(Schema.Boolean),
  thumb_size: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  window_size: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'screenshot_query_schema' })

export type ScreenshotQuerySchema = Schema.Schema.Type<typeof ScreenshotQuerySchemaSchema>

export const SqlLabGetResultsSchemaSchema = Schema.Struct({ key: Schema.String }).annotate({
  identifier: 'sql_lab_get_results_schema',
})

export type SqlLabGetResultsSchema = Schema.Schema.Type<typeof SqlLabGetResultsSchemaSchema>

export const ThumbnailQuerySchemaSchema = Schema.Struct({
  force: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'thumbnail_query_schema' })

export type ThumbnailQuerySchema = Schema.Schema.Type<typeof ThumbnailQuerySchemaSchema>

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
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
      ),
    },
  },
  description: 'Bad request',
}
export const _401Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
      ),
    },
  },
  description: 'Unauthorized',
}
export const _403Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
      ),
    },
  },
  description: 'Forbidden',
}
export const _404Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
      ),
    },
  },
  description: 'Not found',
}
export const _410Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            errors: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  error_type: Schema.optionalKey(
                    Schema.Literals([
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
                  ),
                  extra: Schema.optionalKey(Schema.Struct({})),
                  level: Schema.optionalKey(Schema.Literals(['info', 'warning', 'error'])),
                  message: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            message: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    },
  },
  description: 'Gone',
}
export const _422Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
      ),
    },
  },
  description: 'Could not process entity',
}
export const _500Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
      ),
    },
  },
  description: 'Fatal error',
}
