import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ActivityChangedBySchema = Type.Object(
  {
    first_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    last_name: Type.Optional(Type.String()),
  },
  { ref: 'ActivityChangedBy' },
)

export type ActivityChangedBy = Static<typeof ActivityChangedBySchema>

export const ActivityImpactChartSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Chart id.' })),
    name: Type.Optional(
      Type.String({
        description:
          "Chart name at the change's transaction — it may differ from the live name if the chart was renamed since.",
      }),
    ),
  },
  { ref: 'ActivityImpactChart' },
)

export type ActivityImpactChart = Static<typeof ActivityImpactChartSchema>

export const ActivityImpactSchema = Type.Object(
  {
    affected_charts: Type.Optional(
      Type.Array(ActivityImpactChartSchema, {
        description:
          "The affected sibling charts (id + name), sorted by name — the detail behind the ``charts`` count, rendered as the rollup entry's hover tooltip. Capped at 50 entries per record; ``charts`` always carries the full count.",
      }),
    ),
    charts: Type.Optional(
      Type.Integer({
        description:
          'Number of sibling charts on the path entity affected by the same related-record change at this transaction.',
      }),
    ),
  },
  { ref: 'ActivityImpact' },
)

export type ActivityImpact = Static<typeof ActivityImpactSchema>

export const ActivityRecordSchema = Type.Object(
  {
    action_kind: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('clone'), Type.Literal('import'), Type.Literal('restore')], {
          description:
            "Transaction-level avenue that produced this record's batch: ``restore`` / ``import`` / ``clone``. ``null`` for ordinary saves. All records sharing a ``transaction_id`` share the same action_kind. The schema's third ``*_kind`` column (entity_kind / kind / action_kind), at transaction scope.",
        }),
        Type.Null(),
      ]),
    ),
    changed_by: Type.Optional(Type.Union([ActivityChangedBySchema, Type.Null()])),
    creation_kind: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('pre_tracking'),
            Type.Literal('created'),
            Type.Literal('imported'),
            Type.Literal('unknown'),
          ],
          {
            description:
              'Set only on the synthetic starting-version record (``kind == "__creation__"``): how the entity came to exist. ``"pre_tracking"`` — a retroactive baseline for an entity that predates versioning; ``"created"`` — a creation with tracking on; ``"imported"`` — an import, attributed to the importing user; ``"unknown"`` — an unstamped starting version whose creation provenance cannot be established. Machine values: display copy is owned by the client.',
          },
        ),
        Type.Null(),
      ]),
    ),
    entity_deleted: Type.Optional(
      Type.Boolean({
        description:
          'True iff the source entity is hard-deleted (no live row by ``entity_id``). False for live and soft-deleted entities.',
      }),
    ),
    entity_deletion_state: Type.Optional(
      Type.Union([
        Type.Literal('soft_deleted', {
          description:
            'Present when the source entity has non-null ``deleted_at`` Absent or ``null`` otherwise.',
        }),
        Type.Null(),
      ]),
    ),
    entity_kind: Type.Optional(
      Type.Union([Type.Literal('dashboard'), Type.Literal('chart'), Type.Literal('dataset')], {
        description:
          'User-facing kind of the source entity: one of ``"dashboard"`` / ``"chart"`` / ``"dataset"``.',
      }),
    ),
    entity_name: Type.Optional(
      Type.String({
        description:
          'Name of the source entity *at the time of the change* — denormalized from the validity-strategy shadow row, or from the capture-time payload for ``__archive__`` records. Preserved across renames; redacted for deleted related entities.',
      }),
    ),
    entity_uuid: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'UUID of the source entity; ``null`` only when ``entity_deleted: true`` (the entity has been hard-deleted since the change was recorded).',
        }),
        Type.Null(),
      ]),
    ),
    first_tracked_save: Type.Optional(
      Type.Boolean({
        description:
          "True when this record's transaction is the entity's FIRST tracked save (first UPDATE after the retroactive baseline). Such transactions can carry dozens of params-normalization records for entities that predate versioning; clients use the marker to collapse them rather than render each delta as a user edit. Matched against the LIVE row's (id, uuid), so it is always false for hard-deleted entities (no live row) and for shadow rows predating the entity's current uuid.",
      }),
    ),
    from_value: Type.Optional(
      Type.Union([Type.Any({ description: "Prior value; ``null`` = didn't exist." }), Type.Null()]),
    ),
    impact: Type.Optional(Type.Union([ActivityImpactSchema, Type.Null()])),
    issued_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC timestamp; primary ordering key (DESC).',
      }),
    ),
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('filter'),
          Type.Literal('metric'),
          Type.Literal('dimension'),
          Type.Literal('column'),
          Type.Literal('chart'),
          Type.Literal('row'),
          Type.Literal('tab'),
          Type.Literal('tabs'),
          Type.Literal('header'),
          Type.Literal('markdown'),
          Type.Literal('divider'),
          Type.Literal('time_range'),
          Type.Literal('color_palette'),
          Type.Literal('field'),
          Type.Literal('__meta__'),
          Type.Literal('__creation__'),
          Type.Literal('__archive__'),
        ],
        {
          description:
            'Content category — what kind of thing changed. ``field`` is the fallback for scalar changes without a more specific category. Per-record. ``__archive__`` announces a chart archive in related dashboard activity only.',
        },
      ),
    ),
    operation: Type.Optional(
      Type.Union(
        [
          Type.Literal('add'),
          Type.Literal('remove'),
          Type.Literal('move'),
          Type.Literal('edit'),
          Type.Literal('update'),
          Type.Literal('announce'),
        ],
        {
          description:
            'Per-record verb: ``add`` / ``remove`` / ``move`` / ``edit``. Explicit instead of inferred from ``from_value`` / ``to_value`` null-tests. ``move`` only fires for layout records.',
        },
      ),
    ),
    path: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            "Pure navigation address — no verb or kind embedded. Examples: ``['slice_name']``, ``['params', 'adhoc_filters', 'country']``, ``['CHART-x']`` for a layout add/remove/move, ``['HEADER-y', 'text']`` for a layout edit leaf. The verb lives in ``operation``, the element type in ``kind``.",
        }),
        Type.Null(),
      ]),
    ),
    source: Type.Optional(
      Type.Union([Type.Literal('self'), Type.Literal('related')], {
        description:
          '``"self"`` if ``(entity_kind, entity_id)`` matches the path entity; else ``"related"``. Drives the frontend\'s no-group-under-save rendering rule.',
      }),
    ),
    summary: Type.Optional(
      Type.String({
        description:
          'Synthesized headline for ``source: "related"`` records — e.g., ``"Dataset updated: Sales Transactions"`` or ``"Chart archived: Sales"``. Empty string for ``source: "self"`` records, except ``__meta__`` self records (e.g. restore announcements), which carry their own headline.',
      }),
    ),
    to_value: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            "New value; ``null`` = removed. For ``__archive__``, an object with the archived chart's ``entity_uuid`` and capture-time ``entity_name``; null when related detail is redacted.",
        }),
        Type.Null(),
      ]),
    ),
    transaction_id: Type.Optional(
      Type.Integer({ description: 'Stable secondary ordering key; never reused.' }),
    ),
    version_uuid: Type.Optional(
      Type.String({
        description:
          'Stable UUIDv5 identifier for the source version (``derive_version_uuid(entity_uuid, transaction_id)``). Identical to what ``/versions/<version_uuid>/`` would return for the same change.',
      }),
    ),
  },
  { ref: 'ActivityRecord' },
)

export type ActivityRecord = Static<typeof ActivityRecordSchema>

export const ActivityResponseSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({
        description:
          'Total record count across all pages (the filtered + denormalized stream), not just the current page. When ``truncated`` is true this is a floor (the count within the fetched window), not the absolute total.',
      }),
    ),
    result: Type.Optional(Type.Array(ActivityRecordSchema)),
    truncated: Type.Optional(
      Type.Boolean({
        description:
          'True when the request hit the per-request fetch ceiling and older records exist beyond the returned window. Narrow the time range (``since``/``until``) to see them.',
      }),
    ),
  },
  { ref: 'ActivityResponse' },
)

export type ActivityResponse = Static<typeof ActivityResponseSchema>

export const AdvancedDataTypeSchemaSchema = Type.Object(
  {
    display_value: Type.Optional(
      Type.String({ description: 'The string representation of the parsed values' }),
    ),
    error_message: Type.Optional(Type.String()),
    valid_filter_operators: Type.Optional(Type.Array(Type.String())),
    values: Type.Optional(
      Type.Array(Type.String({ description: 'parsed value (can be any value)' })),
    ),
  },
  { ref: 'AdvancedDataTypeSchema' },
)

export type AdvancedDataTypeSchema = Static<typeof AdvancedDataTypeSchemaSchema>

export const AnnotationLayerSchema = Type.Object(
  {
    annotationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FORMULA'),
          Type.Literal('INTERVAL'),
          Type.Literal('EVENT'),
          Type.Literal('TIME_SERIES'),
        ],
        { description: 'Type of annotation layer' },
      ),
    ),
    color: Type.Optional(Type.Union([Type.String({ description: 'Layer color' }), Type.Null()])),
    descriptionColumns: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Columns to use as the description. If none are provided, all will be shown.',
      }),
    ),
    hideLine: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Should line be hidden. Only applies to line annotations' }),
        Type.Null(),
      ]),
    ),
    intervalEndColumn: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Column containing end of interval. Only applies to interval layers',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ description: 'Name of layer' }),
    opacity: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal(''),
            Type.Literal('opacityLow'),
            Type.Literal('opacityMedium'),
            Type.Literal('opacityHigh'),
          ],
          { description: 'Opacity of layer' },
        ),
        Type.Null(),
      ]),
    ),
    overrides: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.Any(), Type.Null()]), {
          description: 'which properties should be overridable',
        }),
        Type.Null(),
      ]),
    ),
    show: Type.Boolean({ description: 'Should the layer be shown' }),
    showLabel: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Should the label always be shown' }), Type.Null()]),
    ),
    showMarkers: Type.Boolean({
      description: 'Should markers be shown. Only applies to line annotations.',
    }),
    sourceType: Type.Optional(
      Type.Union(
        [Type.Literal(''), Type.Literal('line'), Type.Literal('NATIVE'), Type.Literal('table')],
        { description: 'Type of source for annotation data' },
      ),
    ),
    style: Type.Optional(
      Type.Union(
        [
          Type.Literal('dashed'),
          Type.Literal('dotted'),
          Type.Literal('solid'),
          Type.Literal('longDashed'),
        ],
        { description: 'Line style. Only applies to time-series annotations' },
      ),
    ),
    timeColumn: Type.Optional(
      Type.Union([
        Type.String({ description: 'Column with event date or interval start date' }),
        Type.Null(),
      ]),
    ),
    titleColumn: Type.Optional(
      Type.Union([Type.String({ description: 'Column with title' }), Type.Null()]),
    ),
    value: Type.Any({
      description:
        'For formula annotations, this contains the formula. For other types, this is the primary key of the source object.',
    }),
    width: Type.Optional(Type.Number({ minimum: 0, description: 'Width of annotation line' })),
  },
  { ref: 'AnnotationLayer' },
)

export type AnnotationLayer = Static<typeof AnnotationLayerSchema>

export const AnnotationLayerRestApiGetSchema = Type.Object(
  {
    descr: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'AnnotationLayerRestApi.get' },
)

export type AnnotationLayerRestApiGet = Static<typeof AnnotationLayerRestApiGetSchema>

export const AnnotationLayerRestApiGetListUser1Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'AnnotationLayerRestApi.get_list.User1' },
)

export type AnnotationLayerRestApiGetListUser1 = Static<
  typeof AnnotationLayerRestApiGetListUser1Schema
>

export const AnnotationLayerRestApiGetListUserSchema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'AnnotationLayerRestApi.get_list.User' },
)

export type AnnotationLayerRestApiGetListUser = Static<
  typeof AnnotationLayerRestApiGetListUserSchema
>

export const AnnotationLayerRestApiGetListSchema = Type.Object(
  {
    changed_by: Type.Optional(AnnotationLayerRestApiGetListUser1Schema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(AnnotationLayerRestApiGetListUserSchema),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    descr: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'AnnotationLayerRestApi.get_list' },
)

export type AnnotationLayerRestApiGetList = Static<typeof AnnotationLayerRestApiGetListSchema>

export const AnnotationLayerRestApiPostSchema = Type.Object(
  {
    descr: Type.Optional(
      Type.Union([
        Type.String({ description: 'Give a description for this annotation layer' }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1, maxLength: 250, description: 'The annotation layer name' }),
  },
  { ref: 'AnnotationLayerRestApi.post' },
)

export type AnnotationLayerRestApiPost = Static<typeof AnnotationLayerRestApiPostSchema>

export const AnnotationLayerRestApiPutSchema = Type.Object(
  {
    descr: Type.Optional(
      Type.String({ description: 'Give a description for this annotation layer' }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 250, description: 'The annotation layer name' }),
    ),
  },
  { ref: 'AnnotationLayerRestApi.put' },
)

export type AnnotationLayerRestApiPut = Static<typeof AnnotationLayerRestApiPutSchema>

export const AnnotationRestApiGetAnnotationLayerSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'AnnotationRestApi.get.AnnotationLayer' },
)

export type AnnotationRestApiGetAnnotationLayer = Static<
  typeof AnnotationRestApiGetAnnotationLayerSchema
>

export const AnnotationRestApiGetSchema = Type.Object(
  {
    end_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    json_metadata: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    layer: AnnotationRestApiGetAnnotationLayerSchema,
    long_descr: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    short_descr: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    start_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'AnnotationRestApi.get' },
)

export type AnnotationRestApiGet = Static<typeof AnnotationRestApiGetSchema>

export const AnnotationRestApiGetListUserSchema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), id: Type.Optional(Type.Integer()) },
  { ref: 'AnnotationRestApi.get_list.User' },
)

export type AnnotationRestApiGetListUser = Static<typeof AnnotationRestApiGetListUserSchema>

export const AnnotationRestApiGetListUser1Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), id: Type.Optional(Type.Integer()) },
  { ref: 'AnnotationRestApi.get_list.User1' },
)

export type AnnotationRestApiGetListUser1 = Static<typeof AnnotationRestApiGetListUser1Schema>

export const AnnotationRestApiGetListSchema = Type.Object(
  {
    changed_by: Type.Optional(AnnotationRestApiGetListUserSchema),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(AnnotationRestApiGetListUser1Schema),
    end_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    long_descr: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    short_descr: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    start_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'AnnotationRestApi.get_list' },
)

export type AnnotationRestApiGetList = Static<typeof AnnotationRestApiGetListSchema>

export const AnnotationRestApiPostSchema = Type.Object(
  {
    end_dttm: Type.String({ format: 'date-time', description: 'The annotation end date time' }),
    json_metadata: Type.Optional(
      Type.Union([Type.String({ description: 'JSON metadata' }), Type.Null()]),
    ),
    long_descr: Type.Optional(
      Type.Union([Type.String({ description: 'A long description' }), Type.Null()]),
    ),
    short_descr: Type.String({ minLength: 1, maxLength: 500, description: 'A short description' }),
    start_dttm: Type.String({ format: 'date-time', description: 'The annotation start date time' }),
  },
  { ref: 'AnnotationRestApi.post' },
)

export type AnnotationRestApiPost = Static<typeof AnnotationRestApiPostSchema>

export const AnnotationRestApiPutSchema = Type.Object(
  {
    end_dttm: Type.Optional(
      Type.String({ format: 'date-time', description: 'The annotation end date time' }),
    ),
    json_metadata: Type.Optional(
      Type.Union([Type.String({ description: 'JSON metadata' }), Type.Null()]),
    ),
    long_descr: Type.Optional(
      Type.Union([Type.String({ description: 'A long description' }), Type.Null()]),
    ),
    short_descr: Type.Optional(
      Type.String({ minLength: 1, maxLength: 500, description: 'A short description' }),
    ),
    start_dttm: Type.Optional(
      Type.String({ format: 'date-time', description: 'The annotation start date time' }),
    ),
  },
  { ref: 'AnnotationRestApi.put' },
)

export type AnnotationRestApiPut = Static<typeof AnnotationRestApiPutSchema>

export const AvailableDomainsSchemaSchema = Type.Object(
  { domains: Type.Optional(Type.Array(Type.String())) },
  { ref: 'AvailableDomainsSchema' },
)

export type AvailableDomainsSchema = Static<typeof AvailableDomainsSchemaSchema>

export const DatasourceSchema = Type.Object(
  {
    catalog: Type.Optional(
      Type.Union([Type.String({ description: 'Datasource catalog' }), Type.Null()]),
    ),
    database_name: Type.Optional(Type.String({ description: 'Datasource name' })),
    datasource_name: Type.Optional(Type.String({ description: 'The datasource name.' })),
    datasource_type: Type.Union(
      [
        Type.Literal('table'),
        Type.Literal('dataset'),
        Type.Literal('query'),
        Type.Literal('saved_query'),
        Type.Literal('view'),
        Type.Literal('semantic_view'),
      ],
      { description: 'The type of dataset/datasource identified on `datasource_id`.' },
    ),
    schema: Type.Optional(Type.String({ description: 'Datasource schema' })),
  },
  { ref: 'Datasource' },
)

export type Datasource = Static<typeof DatasourceSchema>

export const CacheInvalidationRequestSchemaSchema = Type.Object(
  {
    datasource_uids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The uid of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_uid` ',
      }),
    ),
    datasources: Type.Optional(
      Type.Array(DatasourceSchema, { description: 'A list of the data source and database names' }),
    ),
  },
  { ref: 'CacheInvalidationRequestSchema' },
)

export type CacheInvalidationRequestSchema = Static<typeof CacheInvalidationRequestSchemaSchema>

export const CacheRestApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'CacheRestApi.get' },
)

export type CacheRestApiGet = Static<typeof CacheRestApiGetSchema>

export const CacheRestApiGetListSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'CacheRestApi.get_list' },
)

export type CacheRestApiGetList = Static<typeof CacheRestApiGetListSchema>

export const CacheRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'CacheRestApi.post' },
)

export type CacheRestApiPost = Static<typeof CacheRestApiPostSchema>

export const CacheRestApiPutSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'CacheRestApi.put' },
)

export type CacheRestApiPut = Static<typeof CacheRestApiPutSchema>

export const CanvasRestApiGetUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'CanvasRestApi.get.User' },
)

export type CanvasRestApiGetUser = Static<typeof CanvasRestApiGetUserSchema>

export const CanvasRestApiGetUser1Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'CanvasRestApi.get.User1' },
)

export type CanvasRestApiGetUser1 = Static<typeof CanvasRestApiGetUser1Schema>

export const CanvasRestApiGetSubjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'CanvasRestApi.get.Subject' },
)

export type CanvasRestApiGetSubject = Static<typeof CanvasRestApiGetSubjectSchema>

export const CanvasRestApiGetThemeSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    json_data: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    theme_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'CanvasRestApi.get.Theme' },
)

export type CanvasRestApiGetTheme = Static<typeof CanvasRestApiGetThemeSchema>

export const CanvasRestApiGetSubject1Schema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'CanvasRestApi.get.Subject1' },
)

export type CanvasRestApiGetSubject1 = Static<typeof CanvasRestApiGetSubject1Schema>

export const CanvasRestApiGetSchema = Type.Object(
  {
    certification_details: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    certified_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    changed_by: Type.Optional(CanvasRestApiGetUserSchema),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(CanvasRestApiGetUser1Schema),
    css: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    editors: Type.Optional(Type.Array(CanvasRestApiGetSubjectSchema)),
    external_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    is_managed_externally: Type.Optional(Type.Boolean()),
    revision: Type.Optional(Type.Integer()),
    slug: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    theme: Type.Optional(CanvasRestApiGetThemeSchema),
    theme_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
    title: Type.String({ maxLength: 500 }),
    url: Type.Optional(Type.Any({ readOnly: true })),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    viewers: Type.Optional(Type.Array(CanvasRestApiGetSubject1Schema)),
  },
  { ref: 'CanvasRestApi.get' },
)

export type CanvasRestApiGet = Static<typeof CanvasRestApiGetSchema>

export const CanvasRestApiGetListUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'CanvasRestApi.get_list.User' },
)

export type CanvasRestApiGetListUser = Static<typeof CanvasRestApiGetListUserSchema>

export const CanvasRestApiGetListUser1Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'CanvasRestApi.get_list.User1' },
)

export type CanvasRestApiGetListUser1 = Static<typeof CanvasRestApiGetListUser1Schema>

export const CanvasRestApiGetListSubjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'CanvasRestApi.get_list.Subject' },
)

export type CanvasRestApiGetListSubject = Static<typeof CanvasRestApiGetListSubjectSchema>

export const CanvasRestApiGetListSchema = Type.Object(
  {
    certification_details: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    certified_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    changed_by: Type.Optional(CanvasRestApiGetListUserSchema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(CanvasRestApiGetListUser1Schema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    editors: Type.Optional(Type.Array(CanvasRestApiGetListSubjectSchema)),
    id: Type.Optional(Type.Integer()),
    slug: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    title: Type.String({ maxLength: 500 }),
    url: Type.Optional(Type.Any({ readOnly: true })),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'CanvasRestApi.get_list' },
)

export type CanvasRestApiGetList = Static<typeof CanvasRestApiGetListSchema>

export const CanvasRestApiPostSchema = Type.Object(
  {
    certification_details: Type.Optional(
      Type.Union([Type.String({ description: 'Details of the certification.' }), Type.Null()]),
    ),
    certified_by: Type.Optional(
      Type.Union([
        Type.String({ description: 'Person or group that has certified this canvas.' }),
        Type.Null(),
      ]),
    ),
    css: Type.Optional(
      Type.Union([
        Type.String({ description: 'Custom CSS applied to the canvas page.' }),
        Type.Null(),
      ]),
    ),
    definition: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Initial canvas definition. Changed afterwards only through the definition operations endpoint.',
          },
        ),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'What the canvas shows, for readers and agents.' }),
        Type.Null(),
      ]),
    ),
    editors: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
        }),
      ),
    ),
    external_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'Where the canvas is managed when managed externally.' }),
        Type.Null(),
      ]),
    ),
    is_managed_externally: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether the canvas is managed by an external system, e.g. as code.',
        }),
        Type.Null(),
      ]),
    ),
    slug: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^(?!\\d+$)(?!list$)[\\w-]+$',
          minLength: 1,
          maxLength: 255,
          description:
            "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
        }),
        Type.Null(),
      ]),
    ),
    theme_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Theme applied to the canvas; the default theme when unset.' }),
        Type.Null(),
      ]),
    ),
    title: Type.String({ minLength: 1, maxLength: 500, description: "The canvas' title." }),
    viewers: Type.Optional(
      Type.Array(
        Type.Integer({
          description: 'Subject ids (users, roles or groups) that can view the canvas.',
        }),
      ),
    ),
  },
  { ref: 'CanvasRestApi.post' },
)

export type CanvasRestApiPost = Static<typeof CanvasRestApiPostSchema>

export const CanvasRestApiPutSchema = Type.Object(
  {
    certification_details: Type.Optional(
      Type.Union([Type.String({ description: 'Details of the certification.' }), Type.Null()]),
    ),
    certified_by: Type.Optional(
      Type.Union([
        Type.String({ description: 'Person or group that has certified this canvas.' }),
        Type.Null(),
      ]),
    ),
    css: Type.Optional(
      Type.Union([
        Type.String({ description: 'Custom CSS applied to the canvas page.' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'What the canvas shows, for readers and agents.' }),
        Type.Null(),
      ]),
    ),
    editors: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
        }),
      ),
    ),
    external_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'Where the canvas is managed when managed externally.' }),
        Type.Null(),
      ]),
    ),
    is_managed_externally: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    slug: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^(?!\\d+$)(?!list$)[\\w-]+$',
          minLength: 1,
          maxLength: 255,
          description:
            "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
        }),
        Type.Null(),
      ]),
    ),
    theme_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Theme applied to the canvas; the default theme when unset.' }),
        Type.Null(),
      ]),
    ),
    title: Type.Optional(
      Type.String({ minLength: 1, maxLength: 500, description: "The canvas' title." }),
    ),
    viewers: Type.Optional(
      Type.Array(
        Type.Integer({
          description: 'Subject ids (users, roles or groups) that can view the canvas.',
        }),
      ),
    ),
  },
  { ref: 'CanvasRestApi.put' },
)

export type CanvasRestApiPut = Static<typeof CanvasRestApiPutSchema>

export const CatalogsResponseSchemaSchema = Type.Object(
  { result: Type.Optional(Type.Array(Type.String({ description: 'A database catalog name' }))) },
  { ref: 'CatalogsResponseSchema' },
)

export type CatalogsResponseSchema = Static<typeof CatalogsResponseSchemaSchema>

export const ChartCacheScreenshotResponseSchemaSchema = Type.Object(
  {
    cache_key: Type.Optional(Type.String({ description: 'The cache key' })),
    chart_url: Type.Optional(Type.String({ description: 'The url to render the chart' })),
    image_url: Type.Optional(Type.String({ description: 'The url to fetch the screenshot' })),
    task_status: Type.Optional(Type.String({ description: 'The status of the async screenshot' })),
    task_updated_at: Type.Optional(
      Type.String({ description: 'The timestamp of the last change in status' }),
    ),
  },
  { ref: 'ChartCacheScreenshotResponseSchema' },
)

export type ChartCacheScreenshotResponseSchema = Static<
  typeof ChartCacheScreenshotResponseSchemaSchema
>

export const ChartCacheWarmUpRequestSchemaSchema = Type.Object(
  {
    chart_id: Type.Integer({ description: 'The ID of the chart to warm up cache for' }),
    dashboard_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the dashboard to get filters for when warming cache',
      }),
    ),
    extra_filters: Type.Optional(
      Type.String({ description: 'Extra filters to apply when warming up cache' }),
    ),
  },
  { ref: 'ChartCacheWarmUpRequestSchema' },
)

export type ChartCacheWarmUpRequestSchema = Static<typeof ChartCacheWarmUpRequestSchemaSchema>

export const ChartCacheWarmUpResponseSingleSchema = Type.Object(
  {
    chart_id: Type.Optional(
      Type.Integer({ description: 'The ID of the chart the status belongs to' }),
    ),
    viz_error: Type.Optional(
      Type.String({ description: 'Error that occurred when warming cache for chart' }),
    ),
    viz_status: Type.Optional(
      Type.String({ description: 'Status of the underlying query for the viz' }),
    ),
  },
  { ref: 'ChartCacheWarmUpResponseSingle' },
)

export type ChartCacheWarmUpResponseSingle = Static<typeof ChartCacheWarmUpResponseSingleSchema>

export const ChartCacheWarmUpResponseSchemaSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Array(ChartCacheWarmUpResponseSingleSchema, {
        description: "A list of each chart's warmup status and errors if any",
      }),
    ),
  },
  { ref: 'ChartCacheWarmUpResponseSchema' },
)

export type ChartCacheWarmUpResponseSchema = Static<typeof ChartCacheWarmUpResponseSchemaSchema>

export const ChartDataColumnSchema = Type.Object(
  {
    column_name: Type.Optional(
      Type.String({ description: 'The name of the target column', examples: ['mycol'] }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Type of target column', examples: ['BIGINT'] }),
    ),
  },
  { ref: 'ChartDataColumn' },
)

export type ChartDataColumn = Static<typeof ChartDataColumnSchema>

export const ChartDataAdhocMetricSchemaSchema = Type.Object(
  {
    aggregate: Type.Optional(
      Type.Union(
        [
          Type.Literal('AVG'),
          Type.Literal('COUNT'),
          Type.Literal('COUNT_DISTINCT'),
          Type.Literal('MAX'),
          Type.Literal('MIN'),
          Type.Literal('SUM'),
          Type.Literal('MEDIAN'),
          Type.Literal('STDDEV_SAMP'),
          Type.Literal('VAR_SAMP'),
        ],
        { description: 'Aggregation operator.Only required for simple expression types.' },
      ),
    ),
    column: Type.Optional(ChartDataColumnSchema),
    expressionType: Type.Union([Type.Literal('SIMPLE'), Type.Literal('SQL')], {
      description: 'Simple or SQL metric',
      examples: ['SQL'],
    }),
    hasCustomLabel: Type.Optional(
      Type.Boolean({
        description:
          'When false, the label will be automatically generated based on the aggregate expression. When true, a custom label has to be specified.',
        examples: [true],
      }),
    ),
    isExtra: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the filter has been added by a filter component as opposed to being a part of the original query.',
      }),
    ),
    label: Type.Optional(
      Type.String({
        description:
          'Label for the metric. Is automatically generated unlesshasCustomLabel is true, in which case label must be defined.',
        examples: ['Weighted observations'],
      }),
    ),
    optionName: Type.Optional(
      Type.String({
        description:
          'Unique identifier. Can be any string value, as long as all metrics have a unique identifier. If undefined, a random namewill be generated.',
        examples: ['metric_aec60732-fac0-4b17-b736-93f1a5c93e30'],
      }),
    ),
    sqlExpression: Type.Optional(
      Type.String({
        description:
          'The metric as defined by a SQL aggregate expression. Only required for SQL expression type.',
        examples: ['SUM(weight * observations) / SUM(weight)'],
      }),
    ),
    timeGrain: Type.Optional(
      Type.String({ description: 'Optional time grain for temporal filters', examples: ['PT1M'] }),
    ),
  },
  { ref: 'ChartDataAdhocMetricSchema' },
)

export type ChartDataAdhocMetricSchema = Static<typeof ChartDataAdhocMetricSchemaSchema>

export const ChartDataAggregateOptionsSchemaSchema = Type.Object(
  {
    aggregates: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
          examples: [
            { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
          ],
        },
      ),
    ),
    groupby: Type.Array(Type.String({ description: 'Columns by which to group by' })),
  },
  { ref: 'ChartDataAggregateOptionsSchema' },
)

export type ChartDataAggregateOptionsSchema = Static<typeof ChartDataAggregateOptionsSchemaSchema>

export const ChartDataAsyncResponseSchemaSchema = Type.Object(
  {
    cursor: Type.Optional(
      Type.String({
        description:
          "Status-changes recovery cursor captured before any task was created. The client polls `/api/v1/task/status_changes` from it and is guaranteed to observe each task's completion.",
      }),
    ),
    tab_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The per-client (e.g. browser-tab) id echoed back when the caller advertised one, so a later cancel detaches exactly that client. Absent when the caller supplied none.',
        }),
        Type.Null(),
      ]),
    ),
    task_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "UUIDs of the scheduled GTF tasks (one per QueryObject that missed the cache), in query order. The client polls `/api/v1/task/status_changes`, aggregates these tasks' statuses, and re-issues this request once they all succeed.",
      }),
    ),
  },
  { ref: 'ChartDataAsyncResponseSchema' },
)

export type ChartDataAsyncResponseSchema = Static<typeof ChartDataAsyncResponseSchemaSchema>

export const ChartDataBoxplotOptionsSchemaSchema = Type.Object(
  {
    groupby: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ description: 'Columns by which to group the query.' })),
        Type.Null(),
      ]),
    ),
    metrics: Type.Optional(
      Type.Union([
        Type.Array(Type.Any(), {
          description:
            'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics. When metrics is undefined or null, the query is executed without a groupby. However, when metrics is an array (length >= 0), a groupby clause is added to the query.',
        }),
        Type.Null(),
      ]),
    ),
    percentiles: Type.Optional(
      Type.Any({
        description: 'Upper and lower percentiles for percentile whisker type.',
        examples: [[1, 99]],
      }),
    ),
    whisker_type: Type.Union(
      [Type.Literal('tukey'), Type.Literal('min/max'), Type.Literal('percentile')],
      { description: 'Whisker type. Any numpy function will work.', examples: ['tukey'] },
    ),
  },
  { ref: 'ChartDataBoxplotOptionsSchema' },
)

export type ChartDataBoxplotOptionsSchema = Static<typeof ChartDataBoxplotOptionsSchemaSchema>

export const ChartDataContributionOptionsSchemaSchema = Type.Object(
  {
    orientation: Type.Union([Type.Literal('row'), Type.Literal('column')], {
      description: 'Should cell values be calculated across the row or column.',
      examples: ['row'],
    }),
  },
  { ref: 'ChartDataContributionOptionsSchema' },
)

export type ChartDataContributionOptionsSchema = Static<
  typeof ChartDataContributionOptionsSchemaSchema
>

export const ChartDataDatasourceSchema = Type.Object(
  {
    id: Type.Any({ description: 'Datasource id or uuid' }),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('table'),
          Type.Literal('dataset'),
          Type.Literal('query'),
          Type.Literal('saved_query'),
          Type.Literal('view'),
          Type.Literal('semantic_view'),
        ],
        { description: 'Datasource type' },
      ),
    ),
  },
  { ref: 'ChartDataDatasource' },
)

export type ChartDataDatasource = Static<typeof ChartDataDatasourceSchema>

export const ChartDataExtrasSchema = Type.Object(
  {
    column_order: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            "Ordered list of column names for result ordering. Used to preserve user's column reordering (including mixed dimension columns and metrics)",
        }),
        Type.Null(),
      ]),
    ),
    having: Type.Optional(
      Type.String({
        description: 'HAVING clause to be added to aggregate queries using AND operator.',
      }),
    ),
    instant_time_comparison_range: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This is only set using the new time comparison controls that is made available in some plugins behind the experimental feature flag.',
        }),
        Type.Null(),
      ]),
    ),
    relative_end: Type.Optional(
      Type.Union([Type.Literal('today'), Type.Literal('now')], {
        description:
          'End time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
      }),
    ),
    relative_start: Type.Optional(
      Type.Union([Type.Literal('today'), Type.Literal('now')], {
        description:
          'Start time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
      }),
    ),
    semantic_selection_version: Type.Optional(
      Type.Union([
        Type.String({ description: 'Identity encoding used for semantic member selections.' }),
        Type.Null(),
      ]),
    ),
    time_grain_sqla: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'To what level of granularity should the temporal column be aggregated. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
          examples: ['P1D'],
        }),
        Type.Null(),
      ]),
    ),
    transpile_to_dialect: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true, WHERE/HAVING clauses will be transpiled to the target database dialect using SQLGlot.',
        }),
        Type.Null(),
      ]),
    ),
    where: Type.Optional(
      Type.String({ description: 'WHERE clause to be added to queries using AND operator.' }),
    ),
  },
  { ref: 'ChartDataExtras' },
)

export type ChartDataExtras = Static<typeof ChartDataExtrasSchema>

export const ChartDataFilterSchema = Type.Object(
  {
    col: Type.Any({
      description:
        'The column to filter by. Can be either a string (physical or saved expression) or an object (adhoc column)',
      examples: ['country'],
    }),
    grain: Type.Optional(
      Type.String({ description: 'Optional time grain for temporal filters', examples: ['PT1M'] }),
    ),
    isExtra: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the filter has been added by a filter component as opposed to being a part of the original query.',
      }),
    ),
    op: Type.Union(
      [
        Type.Literal('=='),
        Type.Literal('!='),
        Type.Literal('>'),
        Type.Literal('<'),
        Type.Literal('>='),
        Type.Literal('<='),
        Type.Literal('LIKE'),
        Type.Literal('NOT LIKE'),
        Type.Literal('ILIKE'),
        Type.Literal('NOT ILIKE'),
        Type.Literal('IS NULL'),
        Type.Literal('IS NOT NULL'),
        Type.Literal('IN'),
        Type.Literal('NOT IN'),
        Type.Literal('IS TRUE'),
        Type.Literal('IS FALSE'),
        Type.Literal('TEMPORAL_RANGE'),
        Type.Literal('CONTAINS_ANY'),
        Type.Literal('CONTAINS_ALL'),
        Type.Literal('IS_EMPTY'),
        Type.Literal('IS_NOT_EMPTY'),
        Type.Literal('LENGTH_EQUALS'),
        Type.Literal('LENGTH_GREATER_THAN'),
        Type.Literal('LENGTH_LESS_THAN'),
        Type.Literal('LENGTH_GREATER_THAN_OR_EQUALS'),
        Type.Literal('LENGTH_LESS_THAN_OR_EQUALS'),
      ],
      { description: 'The comparison operator.', examples: ['IN'] },
    ),
    val: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'The value or values to compare against. Can be a string, integer, decimal, None or list, depending on the operator.',
          examples: [['China', 'France', 'Japan']],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ChartDataFilter' },
)

export type ChartDataFilter = Static<typeof ChartDataFilterSchema>

export const ChartDataGeodeticParseOptionsSchemaSchema = Type.Object(
  {
    altitude: Type.Optional(
      Type.String({
        description:
          'Name of target column for decoded altitude. If omitted, altitude information in geodetic string is ignored.',
      }),
    ),
    geodetic: Type.String({
      description: 'Name of source column containing geodetic point strings',
    }),
    latitude: Type.String({ description: 'Name of target column for decoded latitude' }),
    longitude: Type.String({ description: 'Name of target column for decoded longitude' }),
  },
  { ref: 'ChartDataGeodeticParseOptionsSchema' },
)

export type ChartDataGeodeticParseOptionsSchema = Static<
  typeof ChartDataGeodeticParseOptionsSchemaSchema
>

export const ChartDataGeohashDecodeOptionsSchemaSchema = Type.Object(
  {
    geohash: Type.String({ description: 'Name of source column containing geohash string' }),
    latitude: Type.String({ description: 'Name of target column for decoded latitude' }),
    longitude: Type.String({ description: 'Name of target column for decoded longitude' }),
  },
  { ref: 'ChartDataGeohashDecodeOptionsSchema' },
)

export type ChartDataGeohashDecodeOptionsSchema = Static<
  typeof ChartDataGeohashDecodeOptionsSchemaSchema
>

export const ChartDataGeohashEncodeOptionsSchemaSchema = Type.Object(
  {
    geohash: Type.String({ description: 'Name of target column for encoded geohash string' }),
    latitude: Type.String({ description: 'Name of source latitude column' }),
    longitude: Type.String({ description: 'Name of source longitude column' }),
  },
  { ref: 'ChartDataGeohashEncodeOptionsSchema' },
)

export type ChartDataGeohashEncodeOptionsSchema = Static<
  typeof ChartDataGeohashEncodeOptionsSchemaSchema
>

export const ChartDataPivotOptionsSchemaSchema = Type.Object(
  {
    aggregates: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
          examples: [
            { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
          ],
        },
      ),
    ),
    column_fill_value: Type.Optional(
      Type.String({ description: 'Value to replace missing pivot columns names with.' }),
    ),
    columns: Type.Optional(
      Type.Array(Type.String(), { description: 'Columns to group by on the table columns' }),
    ),
    drop_missing_columns: Type.Optional(
      Type.Boolean({
        description: 'Do not include columns whose entries are all missing (default: `true`).',
      }),
    ),
    index: Type.Array(Type.String(), {
      minItems: 1,
      description: 'Columns to group by on the table index (=rows)',
    }),
    marginal_distribution_name: Type.Optional(
      Type.String({ description: 'Name of marginal distribution row/column. (default: `All`)' }),
    ),
    marginal_distributions: Type.Optional(
      Type.Boolean({ description: 'Add totals for row/column. (default: `false`)' }),
    ),
    metric_fill_value: Type.Optional(
      Type.Number({
        description: 'Value to replace missing values with in aggregate calculations.',
      }),
    ),
  },
  { ref: 'ChartDataPivotOptionsSchema' },
)

export type ChartDataPivotOptionsSchema = Static<typeof ChartDataPivotOptionsSchemaSchema>

export const ChartDataPostProcessingOperationSchema = Type.Object(
  {
    operation: Type.String({
      description: 'Post processing operation type',
      examples: ['aggregate'],
    }),
    options: Type.Optional(
      Type.Object(
        {},
        {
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
        },
      ),
    ),
  },
  { ref: 'ChartDataPostProcessingOperation' },
)

export type ChartDataPostProcessingOperation = Static<typeof ChartDataPostProcessingOperationSchema>

export const ChartDataProphetOptionsSchemaSchema = Type.Object(
  {
    confidence_interval: Type.Number({
      minimum: 0,
      maximum: 1,
      description: 'Width of predicted confidence interval',
      examples: [0.8],
    }),
    daily_seasonality: Type.Optional(
      Type.Any({
        description:
          'Should daily seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
        examples: [false],
      }),
    ),
    index: Type.Optional(
      Type.String({
        description: 'Name of the column holding the x-axis data. Defaults to `__timestamp`.',
        examples: ['__timestamp'],
      }),
    ),
    periods: Type.Integer({
      description: 'Time periods (in units of `time_grain`) to predict into the future',
      examples: [7],
    }),
    time_grain: Type.Union(
      [
        Type.Literal('PT1S'),
        Type.Literal('PT5S'),
        Type.Literal('PT30S'),
        Type.Literal('PT1M'),
        Type.Literal('PT5M'),
        Type.Literal('PT10M'),
        Type.Literal('PT15M'),
        Type.Literal('PT30M'),
        Type.Literal('PT0.5H'),
        Type.Literal('PT1H'),
        Type.Literal('PT6H'),
        Type.Literal('P1D'),
        Type.Literal('P1W'),
        Type.Literal('P1M'),
        Type.Literal('P3M'),
        Type.Literal('P0.25Y'),
        Type.Literal('P1Y'),
        Type.Literal('1969-12-28T00:00:00Z/P1W'),
        Type.Literal('1969-12-29T00:00:00Z/P1W'),
        Type.Literal('P1W/1970-01-03T00:00:00Z'),
        Type.Literal('P1W/1970-01-04T00:00:00Z'),
      ],
      {
        description:
          'Time grain used to specify time period increments in prediction. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
        examples: ['P1D'],
      },
    ),
    weekly_seasonality: Type.Optional(
      Type.Any({
        description:
          'Should weekly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
        examples: [false],
      }),
    ),
    yearly_seasonality: Type.Optional(
      Type.Any({
        description:
          'Should yearly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
        examples: [false],
      }),
    ),
  },
  { ref: 'ChartDataProphetOptionsSchema' },
)

export type ChartDataProphetOptionsSchema = Static<typeof ChartDataProphetOptionsSchemaSchema>

export const ChartDataQueryObjectSchema = Type.Object(
  {
    annotation_layers: Type.Optional(
      Type.Union([
        Type.Array(AnnotationLayerSchema, { description: 'Annotation layers to apply to chart' }),
        Type.Null(),
      ]),
    ),
    applied_time_extras: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description: 'A mapping of temporal extras that have been applied to the query',
            examples: [{ __time_range: '1 year ago : now' }],
          },
        ),
        Type.Null(),
      ]),
    ),
    apply_fetch_values_predicate: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Add fetch values predicate (where clause) to query if defined in datasource',
        }),
        Type.Null(),
      ]),
    ),
    columns: Type.Optional(
      Type.Union([
        Type.Array(Type.Any(), { description: 'Columns which to select in the query.' }),
        Type.Null(),
      ]),
    ),
    datasource: Type.Optional(Type.Union([ChartDataDatasourceSchema, Type.Null()])),
    extras: Type.Optional(Type.Union([ChartDataExtrasSchema, Type.Null()])),
    filters: Type.Optional(Type.Union([Type.Array(ChartDataFilterSchema), Type.Null()])),
    force_nonce: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Per-query forced-refresh idempotency token: the async task's UUID (as returned in the 202 `task_ids`, in query order). Sent on the synchronous read-back of a forced refresh so it reads the result the task warmed instead of recomputing. Because the token is the task's identity, concurrent refreshes joining the same shared task read back under the same token. Ignored when `force` is false.",
        }),
        Type.Null(),
      ]),
    ),
    granularity: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of temporal column used for time filtering. ' }),
        Type.Null(),
      ]),
    ),
    granularity_sqla: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    group_others_when_limit_reached: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "When true, groups remaining series into an 'Others' category when series limit is reached. Prevents incomplete data.",
          default: false,
        }),
        Type.Null(),
      ]),
    ),
    groupby: Type.Optional(
      Type.Union([
        Type.Array(Type.Any(), {
          description:
            'Columns by which to group the query. This field is deprecated, use `columns` instead.',
        }),
        Type.Null(),
      ]),
    ),
    grouping_sets: Type.Optional(
      Type.Union([
        Type.Array(Type.Array(Type.String()), {
          description:
            'Rollup levels for non-additive totals: each entry is the list of groupby columns to group at that level (e.g. the empty list is the grand total). When set and the engine supports it, the levels are computed in a single GROUPING SETS query.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    having: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'HAVING clause to be added to aggregate queries using AND operator. This field is deprecated and should be passed to `extras`.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    is_rowcount: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Should the rowcount of the actual query be returned' }),
        Type.Null(),
      ]),
    ),
    is_timeseries: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Is the `query_object` a timeseries.' }),
        Type.Null(),
      ]),
    ),
    metrics: Type.Optional(
      Type.Union([
        Type.Array(Type.Any(), {
          description:
            'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
        }),
        Type.Null(),
      ]),
    ),
    order_desc: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Reverse order. Default: `false`' }), Type.Null()]),
    ),
    orderby: Type.Optional(
      Type.Union([
        Type.Array(Type.Any(), {
          description:
            'Expects a list of lists where the first element is the column name which to sort by, and the second element is a boolean.',
          examples: [
            [
              ['my_col_1', false],
              ['my_col_2', true],
            ],
          ],
        }),
        Type.Null(),
      ]),
    ),
    post_processing: Type.Optional(
      Type.Union([
        Type.Array(Type.Union([ChartDataPostProcessingOperationSchema, Type.Null()]), {
          description:
            'Post processing operations to be applied to the result set. Operations are applied to the result set in sequential order.',
        }),
        Type.Null(),
      ]),
    ),
    result_type: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('columns'),
          Type.Literal('full'),
          Type.Literal('query'),
          Type.Literal('results'),
          Type.Literal('samples'),
          Type.Literal('timegrains'),
          Type.Literal('post_processed'),
          Type.Literal('drill_detail'),
        ]),
        Type.Null(),
      ]),
    ),
    row_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Maximum row count (0=disabled). Default: `config["ROW_LIMIT"]`',
        }),
        Type.Null(),
      ]),
    ),
    row_offset: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Number of rows to skip. Default: `0`' }),
        Type.Null(),
      ]),
    ),
    series_columns: Type.Optional(
      Type.Union([
        Type.Array(Type.Any(), {
          description:
            'Columns to use when limiting series count. All columns must be present in the `columns` property. Requires `series_limit` and `series_limit_metric` to be set.',
        }),
        Type.Null(),
      ]),
    ),
    series_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Maximum number of series. Requires `series` and `series_limit_metric` to be set.',
        }),
        Type.Null(),
      ]),
    ),
    series_limit_metric: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'Metric used to limit timeseries queries by. Requires `series` and `series_limit` to be set.',
        }),
        Type.Null(),
      ]),
    ),
    time_compare_full_range: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "When using a time comparison (time_offsets), plot each shifted series across its full time range instead of truncating it to the main series' range. Useful for comparing a partial current period against complete prior periods.",
        }),
        Type.Null(),
      ]),
    ),
    time_offsets: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    time_range: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A time rage, either expressed as a colon separated string `since : until` or human readable freeform. Valid formats for `since` and `until` are: \n- ISO 8601\n- X days/years/hours/day/year/weeks\n- X days/years/hours/day/year/weeks ago\n- X days/years/hours/day/year/weeks from now\n\nAdditionally, the following freeform can be used:\n\n- Last day\n- Last week\n- Last month\n- Last quarter\n- Last year\n- No filter\n- Last X seconds/minutes/hours/days/weeks/months/years\n- Next X seconds/minutes/hours/days/weeks/months/years\n',
          examples: ['Last week'],
        }),
        Type.Null(),
      ]),
    ),
    time_shift: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A human-readable date/time string. Please refer to [parsdatetime](https://github.com/bear/parsedatetime) documentation for details on valid values.',
        }),
        Type.Null(),
      ]),
    ),
    timeseries_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Maximum row count for timeseries queries. This field is deprecated, use `series_limit` instead.Default: `0`',
        }),
        Type.Null(),
      ]),
    ),
    timeseries_limit_metric: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'Metric used to limit timeseries queries by. This field is deprecated, use `series_limit_metric` instead.',
        }),
        Type.Null(),
      ]),
    ),
    url_params: Type.Optional(
      Type.Union([
        Type.Record(
          Type.String(),
          Type.String({ description: 'The value of the query parameter' }),
          { description: 'Optional query parameters passed to a dashboard or Explore  view' },
        ),
        Type.Null(),
      ]),
    ),
    where: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'WHERE clause to be added to queries using AND operator.This field is deprecated and should be passed to `extras`.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ChartDataQueryObject' },
)

export type ChartDataQueryObject = Static<typeof ChartDataQueryObjectSchema>

export const ChartDataQueryContextSchemaSchema = Type.Object(
  {
    async_mode: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Opt this request into asynchronous execution on the Global Task Framework (requires the GLOBAL_ASYNC_QUERIES feature flag). When true the response is HTTP 202 with the query task ids to poll; when absent or false the query runs synchronously (HTTP 200). Default: `false`.',
        }),
        Type.Null(),
      ]),
    ),
    client_id: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 64,
          description:
            "Client-generated id identifying this chart query run. When the database supports query cancellation, it lets the client stop the running query via POST /api/v1/chart/data/stop. Scoped to the requesting user, so it can never address another user's query.",
        }),
        Type.Null(),
      ]),
    ),
    custom_cache_timeout: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Override the default cache timeout' }),
        Type.Null(),
      ]),
    ),
    datasource: Type.Optional(ChartDataDatasourceSchema),
    force: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Should the queries be forced to load from the source. Default: `false`',
        }),
        Type.Null(),
      ]),
    ),
    force_nonce: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Forced-refresh idempotency token for a single-query request: the async task's UUID (as returned in the 202 `task_ids`). Sent on the synchronous read-back of a forced refresh so it reads the result the task warmed instead of recomputing; concurrent refreshes joining the same shared task read back under the same token. Multi-query requests set the per-query `force_nonce` on each query instead. Ignored when `force` is false.",
        }),
        Type.Null(),
      ]),
    ),
    form_data: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    queries: Type.Optional(Type.Array(ChartDataQueryObjectSchema)),
    result_format: Type.Optional(
      Type.Union([
        Type.Literal('csv'),
        Type.Literal('json'),
        Type.Literal('xlsx'),
        Type.Literal('arrow'),
      ]),
    ),
    result_type: Type.Optional(
      Type.Union([
        Type.Literal('columns'),
        Type.Literal('full'),
        Type.Literal('query'),
        Type.Literal('results'),
        Type.Literal('samples'),
        Type.Literal('timegrains'),
        Type.Literal('post_processed'),
        Type.Literal('drill_detail'),
      ]),
    ),
    tab_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Opaque per-browser-tab id (see the frontend `getTabId`). On an async request it ref-counts this tab as a consumer of the shared chart-data task so a cancel/navigate-away from one tab doesn't abort a task another tab still awaits. Read by the API as a request-level routing hint; not part of the query context.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ChartDataQueryContextSchema' },
)

export type ChartDataQueryContextSchema = Static<typeof ChartDataQueryContextSchemaSchema>

export const ChartDataQueryTimingSchema = Type.Object(
  {
    cache_resolution_ms: Type.Union([Type.Number(), Type.Null()]),
    data_acquisition_ms: Type.Union([Type.Number(), Type.Null()]),
    payload_assembly_ms: Type.Union([Type.Number(), Type.Null()]),
    query_planning_ms: Type.Union([Type.Number(), Type.Null()]),
    total_ms: Type.Number(),
  },
  { ref: 'ChartDataQueryTiming' },
)

export type ChartDataQueryTiming = Static<typeof ChartDataQueryTimingSchema>

export const ChartDataTimingSchema = Type.Object(
  { query: ChartDataQueryTimingSchema, version: Type.Literal(1) },
  { ref: 'ChartDataTiming' },
)

export type ChartDataTiming = Static<typeof ChartDataTimingSchema>

export const ChartDataResponseResultSchema = Type.Object(
  {
    annotation_data: Type.Optional(
      Type.Union([
        Type.Array(Type.Record(Type.String(), Type.String()), {
          description: 'All requested annotation data',
        }),
        Type.Null(),
      ]),
    ),
    applied_filters: Type.Optional(
      Type.Array(Type.Object({}), { description: 'A list with applied filters' }),
    ),
    cache_key: Type.Union([
      Type.String({ description: 'Unique cache key for query object' }),
      Type.Null(),
    ]),
    cache_timeout: Type.Union([
      Type.Integer({
        description:
          'Cache timeout in following order: custom timeout, datasource timeout, cache default timeout, config default cache timeout.',
      }),
      Type.Null(),
    ]),
    cached_dttm: Type.Union([Type.String({ description: 'Cache timestamp' }), Type.Null()]),
    colnames: Type.Optional(Type.Array(Type.String(), { description: 'A list of column names' })),
    coltypes: Type.Optional(
      Type.Array(Type.Integer(), { description: 'A list of generic data types of each column' }),
    ),
    data: Type.Optional(Type.Array(Type.Object({}), { description: 'A list with results' })),
    detected_currency: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Detected ISO 4217 currency code when AUTO mode is used. Returns the currency code if all filtered data contains a single currency or null if multiple currencies are present.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    error: Type.Optional(Type.Union([Type.String({ description: 'Error' }), Type.Null()])),
    from_dttm: Type.Optional(
      Type.Union([Type.Integer({ description: 'Start timestamp of time range' }), Type.Null()]),
    ),
    is_cached: Type.Boolean({ description: 'Is the result cached' }),
    queried_dttm: Type.Union([
      Type.String({ description: 'UTC timestamp when the query was executed (ISO 8601 format)' }),
      Type.Null(),
    ]),
    query: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The executed query statement. May be absent when validation errors occur.',
        }),
        Type.Null(),
      ]),
    ),
    rejected_filters: Type.Optional(
      Type.Array(Type.Object({}), { description: 'A list with rejected filters' }),
    ),
    rowcount: Type.Optional(Type.Integer({ description: 'Amount of rows in result set' })),
    semantic_cache_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('HIT'), Type.Literal('MISS'), Type.Literal('MIXED')], {
          description:
            'Semantic containment cache provenance of this query: HIT when every semantic query behind it was served from containment, MISS when none was, MIXED when only some were (for example a time-comparison offset).',
        }),
        Type.Null(),
      ]),
    ),
    stacktrace: Type.Optional(
      Type.Union([Type.String({ description: 'Stacktrace if there was an error' }), Type.Null()]),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('stopped'),
          Type.Literal('failed'),
          Type.Literal('pending'),
          Type.Literal('running'),
          Type.Literal('scheduled'),
          Type.Literal('success'),
          Type.Literal('timed_out'),
        ],
        { description: 'Status of the query' },
      ),
    ),
    timing: Type.Optional(ChartDataTimingSchema),
    to_dttm: Type.Optional(
      Type.Union([Type.Integer({ description: 'End timestamp of time range' }), Type.Null()]),
    ),
    warning: Type.Optional(
      Type.Union([
        Type.String({ description: 'Warning message when results were truncated' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ChartDataResponseResult' },
)

export type ChartDataResponseResult = Static<typeof ChartDataResponseResultSchema>

export const DashboardFilterInfoSchema = Type.Object(
  {
    column: Type.Optional(
      Type.Union([Type.String({ description: 'Target column name for the filter' }), Type.Null()]),
    ),
    id: Type.String({ description: 'The native filter ID' }),
    name: Type.String({ description: 'The native filter name' }),
    status: Type.String({
      description:
        "Filter status: 'applied' (default value was included in the query), 'not_applied' (filter had no default value and was omitted, matching dashboard initial-load behavior), or 'not_applied_uses_default_to_first_item_prequery' (filter uses defaultToFirstItem which requires a pre-query to resolve and cannot be applied server-side)",
    }),
  },
  { ref: 'DashboardFilterInfo' },
)

export type DashboardFilterInfo = Static<typeof DashboardFilterInfoSchema>

export const DashboardFiltersResponseSchemaSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Array(DashboardFilterInfoSchema, {
        description:
          'Metadata about each in-scope dashboard native filter and whether its default value was applied to the query',
      }),
    ),
  },
  { ref: 'DashboardFiltersResponseSchema' },
)

export type DashboardFiltersResponseSchema = Static<typeof DashboardFiltersResponseSchemaSchema>

export const ChartDataResponseSchemaSchema = Type.Object(
  {
    dashboard_filters: Type.Optional(DashboardFiltersResponseSchemaSchema),
    result: Type.Optional(
      Type.Array(ChartDataResponseResultSchema, {
        description: 'A list of results for each corresponding query in the request.',
      }),
    ),
  },
  { ref: 'ChartDataResponseSchema' },
)

export type ChartDataResponseSchema = Static<typeof ChartDataResponseSchemaSchema>

export const ChartDataRestApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'ChartDataRestApi.get' },
)

export type ChartDataRestApiGet = Static<typeof ChartDataRestApiGetSchema>

export const ChartDataRestApiGetListUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'ChartDataRestApi.get_list.User' },
)

export type ChartDataRestApiGetListUser = Static<typeof ChartDataRestApiGetListUserSchema>

export const ChartDataRestApiGetListUser1Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'ChartDataRestApi.get_list.User1' },
)

export type ChartDataRestApiGetListUser1 = Static<typeof ChartDataRestApiGetListUser1Schema>

export const ChartDataRestApiGetListDashboardSchema = Type.Object(
  {
    dashboard_title: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'ChartDataRestApi.get_list.Dashboard' },
)

export type ChartDataRestApiGetListDashboard = Static<typeof ChartDataRestApiGetListDashboardSchema>

export const ChartDataRestApiGetListSubjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'ChartDataRestApi.get_list.Subject' },
)

export type ChartDataRestApiGetListSubject = Static<typeof ChartDataRestApiGetListSubjectSchema>

export const ChartDataRestApiGetListUser2Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'ChartDataRestApi.get_list.User2' },
)

export type ChartDataRestApiGetListUser2 = Static<typeof ChartDataRestApiGetListUser2Schema>

export const ChartDataRestApiGetListSqlaTableSchema = Type.Object(
  {
    default_endpoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    table_name: Type.String({ maxLength: 250 }),
  },
  { ref: 'ChartDataRestApi.get_list.SqlaTable' },
)

export type ChartDataRestApiGetListSqlaTable = Static<typeof ChartDataRestApiGetListSqlaTableSchema>

export const ChartDataRestApiGetListTagSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)]),
    ),
  },
  { ref: 'ChartDataRestApi.get_list.Tag' },
)

export type ChartDataRestApiGetListTag = Static<typeof ChartDataRestApiGetListTagSchema>

export const ChartDataRestApiGetListSubject1Schema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'ChartDataRestApi.get_list.Subject1' },
)

export type ChartDataRestApiGetListSubject1 = Static<typeof ChartDataRestApiGetListSubject1Schema>

export const ChartDataRestApiGetListSchema = Type.Object(
  {
    cache_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    certification_details: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    certified_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    changed_by: Type.Optional(ChartDataRestApiGetListUserSchema),
    changed_by_name: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_dttm: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_utc: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(ChartDataRestApiGetListUser1Schema),
    created_by_name: Type.Optional(Type.Any({ readOnly: true })),
    created_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    dashboards: Type.Optional(Type.Array(ChartDataRestApiGetListDashboardSchema)),
    datasource_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    datasource_name_text: Type.Optional(Type.Any({ readOnly: true })),
    datasource_type: Type.Optional(Type.Union([Type.String({ maxLength: 200 }), Type.Null()])),
    datasource_url: Type.Optional(Type.Any({ readOnly: true })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description_markeddown: Type.Optional(Type.Any({ readOnly: true })),
    edit_url: Type.Optional(Type.Any({ readOnly: true })),
    editors: Type.Optional(Type.Array(ChartDataRestApiGetListSubjectSchema)),
    form_data: Type.Optional(Type.Any({ readOnly: true })),
    id: Type.Optional(Type.Integer()),
    is_managed_externally: Type.Optional(Type.Boolean()),
    last_saved_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    last_saved_by: Type.Optional(ChartDataRestApiGetListUser2Schema),
    localized_name: Type.Optional(Type.Any({ readOnly: true })),
    params: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    slice_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    slice_url: Type.Optional(Type.Any({ readOnly: true })),
    table: Type.Optional(ChartDataRestApiGetListSqlaTableSchema),
    tags: Type.Optional(Type.Array(ChartDataRestApiGetListTagSchema)),
    thumbnail_url: Type.Optional(Type.Any({ readOnly: true })),
    url: Type.Optional(Type.Any({ readOnly: true })),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    viewers: Type.Optional(Type.Array(ChartDataRestApiGetListSubject1Schema)),
    viz_type: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'ChartDataRestApi.get_list' },
)

export type ChartDataRestApiGetList = Static<typeof ChartDataRestApiGetListSchema>

export const ChartDataRestApiPostSchema = Type.Object(
  {
    cache_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
        }),
        Type.Null(),
      ]),
    ),
    certification_details: Type.Optional(
      Type.Union([Type.String({ description: 'Details of the certification' }), Type.Null()]),
    ),
    certified_by: Type.Optional(
      Type.Union([
        Type.String({ description: 'Person or group that has certified this chart' }),
        Type.Null(),
      ]),
    ),
    dashboards: Type.Optional(
      Type.Array(
        Type.Integer({ description: 'A list of dashboards to include this new chart to.' }),
      ),
    ),
    datasource_id: Type.Integer({
      description:
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
    }),
    datasource_name: Type.Optional(
      Type.Union([Type.String({ description: 'The datasource name.' }), Type.Null()]),
    ),
    datasource_type: Type.Union(
      [
        Type.Literal('table'),
        Type.Literal('dataset'),
        Type.Literal('query'),
        Type.Literal('saved_query'),
        Type.Literal('view'),
        Type.Literal('semantic_view'),
      ],
      { description: 'The type of dataset/datasource identified on `datasource_id`.' },
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'A description of the chart propose.' }),
        Type.Null(),
      ]),
    ),
    editors: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Integer({ description: 'Subject ID, not a user ID.' }),
            Type.Object(
              {
                id: Type.Integer({ minimum: 1 }),
                type: Type.Union([
                  Type.Literal('user'),
                  Type.Literal('role'),
                  Type.Literal('group'),
                  Type.Literal('subject'),
                ]),
              },
              { additionalProperties: false },
            ),
          ],
          { description: 'Subject IDs or explicit principal references that can alter the chart.' },
        ),
      ),
    ),
    external_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_managed_externally: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    params: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
        }),
        Type.Null(),
      ]),
    ),
    query_context: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
        }),
        Type.Null(),
      ]),
    ),
    query_context_generation: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
        }),
        Type.Null(),
      ]),
    ),
    slice_name: Type.String({
      minLength: 1,
      maxLength: 250,
      description: 'The name of the chart.',
    }),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    viewers: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Integer({ description: 'Subject ID, not a user ID.' }),
            Type.Object(
              {
                id: Type.Integer({ minimum: 1 }),
                type: Type.Union([
                  Type.Literal('user'),
                  Type.Literal('role'),
                  Type.Literal('group'),
                  Type.Literal('subject'),
                ]),
              },
              { additionalProperties: false },
            ),
          ],
          { description: 'Subject IDs or explicit principal references that can view the chart.' },
        ),
      ),
    ),
    viz_type: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 250,
        description: 'The type of chart visualization used.',
        examples: [['bar', 'area', 'table']],
      }),
    ),
  },
  { ref: 'ChartDataRestApi.post' },
)

export type ChartDataRestApiPost = Static<typeof ChartDataRestApiPostSchema>

export const ChartDataRestApiPutSchema = Type.Object(
  {
    cache_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
        }),
        Type.Null(),
      ]),
    ),
    certification_details: Type.Optional(
      Type.Union([Type.String({ description: 'Details of the certification' }), Type.Null()]),
    ),
    certified_by: Type.Optional(
      Type.Union([
        Type.String({ description: 'Person or group that has certified this chart' }),
        Type.Null(),
      ]),
    ),
    dashboards: Type.Optional(
      Type.Array(
        Type.Integer({ description: 'A list of dashboards to include this new chart to.' }),
      ),
    ),
    datasource_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
        }),
        Type.Null(),
      ]),
    ),
    datasource_type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('table'),
            Type.Literal('dataset'),
            Type.Literal('query'),
            Type.Literal('saved_query'),
            Type.Literal('view'),
            Type.Literal('semantic_view'),
          ],
          { description: 'The type of dataset/datasource identified on `datasource_id`.' },
        ),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'A description of the chart propose.' }),
        Type.Null(),
      ]),
    ),
    editors: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Integer({ description: 'Subject ID, not a user ID.' }),
            Type.Object(
              {
                id: Type.Integer({ minimum: 1 }),
                type: Type.Union([
                  Type.Literal('user'),
                  Type.Literal('role'),
                  Type.Literal('group'),
                  Type.Literal('subject'),
                ]),
              },
              { additionalProperties: false },
            ),
          ],
          { description: 'Subject IDs or explicit principal references that can alter the chart.' },
        ),
      ),
    ),
    external_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_managed_externally: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    normalization_changes: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            control: Type.String({ maxLength: 256 }),
            from_present: Type.Boolean(),
            from_value: Type.Optional(Type.Any()),
            to_present: Type.Boolean(),
            to_value: Type.Optional(Type.Any()),
          }),
          {
            maxItems: 256,
            description:
              'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
            writeOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    params: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
        }),
        Type.Null(),
      ]),
    ),
    query_context: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
        }),
        Type.Null(),
      ]),
    ),
    query_context_generation: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
        }),
        Type.Null(),
      ]),
    ),
    slice_name: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 250, description: 'The name of the chart.' }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Array(Type.Integer({ description: 'Tags to be associated with the chart' })),
    ),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    viewers: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Integer({ description: 'Subject ID, not a user ID.' }),
            Type.Object(
              {
                id: Type.Integer({ minimum: 1 }),
                type: Type.Union([
                  Type.Literal('user'),
                  Type.Literal('role'),
                  Type.Literal('group'),
                  Type.Literal('subject'),
                ]),
              },
              { additionalProperties: false },
            ),
          ],
          { description: 'Subject IDs or explicit principal references that can view the chart.' },
        ),
      ),
    ),
    viz_type: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 250,
          description: 'The type of chart visualization used.',
          examples: [['bar', 'area', 'table']],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ChartDataRestApi.put' },
)

export type ChartDataRestApiPut = Static<typeof ChartDataRestApiPutSchema>

export const ChartDataRollingOptionsSchemaSchema = Type.Object(
  {
    center: Type.Optional(
      Type.Boolean({
        description: 'Should the label be at the center of the window.Default: `false`',
        examples: [false],
      }),
    ),
    columns: Type.Object(
      {},
      {
        description:
          "columns on which to perform rolling, mapping source column to target column. For instance, `{'y': 'y'}` will replace the column `y` with the rolling value in `y`, while `{'y': 'y2'}` will add a column `y2` based on rolling values calculated from `y`, leaving the original column `y` unchanged.",
        examples: [{ sales: 'weekly_rolling_sales' }],
      },
    ),
    min_periods: Type.Optional(
      Type.Integer({
        description:
          'The minimum amount of periods required for a row to be included in the result set.',
        examples: [7],
      }),
    ),
    rolling_type: Type.Union(
      [
        Type.Literal('average'),
        Type.Literal('argmin'),
        Type.Literal('argmax'),
        Type.Literal('cumsum'),
        Type.Literal('cumprod'),
        Type.Literal('max'),
        Type.Literal('mean'),
        Type.Literal('median'),
        Type.Literal('nansum'),
        Type.Literal('nanmin'),
        Type.Literal('nanmax'),
        Type.Literal('nanmean'),
        Type.Literal('nanmedian'),
        Type.Literal('nanpercentile'),
        Type.Literal('min'),
        Type.Literal('percentile'),
        Type.Literal('prod'),
        Type.Literal('product'),
        Type.Literal('std'),
        Type.Literal('sum'),
        Type.Literal('var'),
      ],
      {
        description: 'Type of rolling window. Any numpy function will work.',
        examples: ['percentile'],
      },
    ),
    rolling_type_options: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Optional options to pass to rolling method. Needed for e.g. quantile operation.',
          examples: [{}],
        },
      ),
    ),
    win_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('boxcar'),
          Type.Literal('triang'),
          Type.Literal('blackman'),
          Type.Literal('hamming'),
          Type.Literal('bartlett'),
          Type.Literal('parzen'),
          Type.Literal('bohman'),
          Type.Literal('blackmanharris'),
          Type.Literal('nuttall'),
          Type.Literal('barthann'),
          Type.Literal('kaiser'),
          Type.Literal('gaussian'),
          Type.Literal('general_gaussian'),
          Type.Literal('slepian'),
          Type.Literal('exponential'),
        ],
        {
          description:
            'Type of window function. See [SciPy window functions](https://docs.scipy.org/doc/scipy/reference /signal.windows.html#module-scipy.signal.windows) for more details. Some window functions require passing additional parameters to `rolling_type_options`. For instance, to use `gaussian`, the parameter `std` needs to be provided.',
        },
      ),
    ),
    window: Type.Integer({
      minimum: 1,
      maximum: 10000,
      description: 'Size of the rolling window in days.',
      examples: [7],
    }),
  },
  { ref: 'ChartDataRollingOptionsSchema' },
)

export type ChartDataRollingOptionsSchema = Static<typeof ChartDataRollingOptionsSchemaSchema>

export const ChartDataSelectOptionsSchemaSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Columns which to select from the input data, in the desired order. If columns are renamed, the original column name should be referenced here.',
        examples: [['country', 'gender', 'age']],
      }),
    ),
    exclude: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Columns to exclude from selection.',
        examples: [['my_temp_column']],
      }),
    ),
    rename: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          "columns which to rename, mapping source column to target column. For instance, `{'y': 'y2'}` will rename the column `y` to `y2`.",
        examples: [[{ age: 'average_age' }]],
      }),
    ),
  },
  { ref: 'ChartDataSelectOptionsSchema' },
)

export type ChartDataSelectOptionsSchema = Static<typeof ChartDataSelectOptionsSchemaSchema>

export const ChartDataSortOptionsSchemaSchema = Type.Object(
  {
    ascending: Type.Optional(
      Type.Any({
        description:
          'Sort ascending (the default) or descending. A list of booleans may be given to set the direction per entry in `by`.',
        examples: [true],
      }),
    ),
    by: Type.Optional(
      Type.Any({
        description:
          'Name, or list of names, of the columns to sort by. Ignored when `is_sort_index` is set.',
        examples: ['country'],
      }),
    ),
    is_sort_index: Type.Optional(
      Type.Boolean({
        description: 'Whether to sort by the index rather than by column values.',
        examples: [true],
      }),
    ),
  },
  { ref: 'ChartDataSortOptionsSchema' },
)

export type ChartDataSortOptionsSchema = Static<typeof ChartDataSortOptionsSchemaSchema>

export const ChartDataStopSchemaSchema = Type.Object(
  {
    client_id: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        "The `client_id` sent with the chart-data request whose query should be cancelled. Resolved within the requesting user's own in-flight queries only.",
    }),
  },
  { ref: 'ChartDataStopSchema' },
)

export type ChartDataStopSchema = Static<typeof ChartDataStopSchemaSchema>

export const ChartEntityResponseSchemaSchema = Type.Object(
  {
    cache_timeout: Type.Optional(
      Type.Integer({
        description:
          'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      }),
    ),
    certification_details: Type.Optional(
      Type.String({ description: 'Details of the certification' }),
    ),
    certified_by: Type.Optional(
      Type.String({ description: 'Person or group that has certified this chart' }),
    ),
    changed_on: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The ISO date that the chart was last changed.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A description of the chart propose.' })),
    description_markeddown: Type.Optional(
      Type.String({ description: 'Sanitized HTML version of the chart description.' }),
    ),
    form_data: Type.Optional(
      Type.Object(
        {},
        { description: "Form data from the Explore controls used to form the chart's data query." },
      ),
    ),
    id: Type.Optional(Type.Integer({ description: 'The id of the chart.' })),
    localized_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The chart name resolved for the viewer's locale (read-only). Falls back to slice_name when no translation applies.",
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    slice_name: Type.Optional(Type.String({ description: 'The name of the chart.' })),
    slice_url: Type.Optional(Type.String({ description: 'The URL of the chart.' })),
  },
  { ref: 'ChartEntityResponseSchema' },
)

export type ChartEntityResponseSchema = Static<typeof ChartEntityResponseSchemaSchema>

export const ChartFavStarResponseResultSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The Chart id' })),
    value: Type.Optional(Type.Boolean({ description: 'The FaveStar value' })),
  },
  { ref: 'ChartFavStarResponseResult' },
)

export type ChartFavStarResponseResult = Static<typeof ChartFavStarResponseResultSchema>

export const ChartGetDatasourceObjectDataResponseSchema = Type.Object(
  {
    datasource_id: Type.Optional(Type.Integer({ description: 'The datasource identifier' })),
    datasource_type: Type.Optional(Type.Integer({ description: 'The datasource type' })),
  },
  { ref: 'ChartGetDatasourceObjectDataResponse' },
)

export type ChartGetDatasourceObjectDataResponse = Static<
  typeof ChartGetDatasourceObjectDataResponseSchema
>

export const ChartGetDatasourceObjectResponseSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'The name of the datasource' })),
    value: Type.Optional(ChartGetDatasourceObjectDataResponseSchema),
  },
  { ref: 'ChartGetDatasourceObjectResponse' },
)

export type ChartGetDatasourceObjectResponse = Static<typeof ChartGetDatasourceObjectResponseSchema>

export const ChartGetDatasourceResponseSchemaSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'The total number of datasources' })),
    result: Type.Optional(ChartGetDatasourceObjectResponseSchema),
  },
  { ref: 'ChartGetDatasourceResponseSchema' },
)

export type ChartGetDatasourceResponseSchema = Static<typeof ChartGetDatasourceResponseSchemaSchema>

export const DashboardSchema = Type.Object(
  {
    dashboard_title: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    json_metadata: Type.Optional(Type.String()),
  },
  { ref: 'Dashboard' },
)

export type Dashboard = Static<typeof DashboardSchema>

export const SubjectResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    img: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    secondary_label: Type.Optional(Type.String()),
    type: Type.Optional(Type.Integer()),
  },
  { ref: 'SubjectResponse' },
)

export type SubjectResponse = Static<typeof SubjectResponseSchema>

export const TagSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)]),
    ),
  },
  { ref: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const ChartGetResponseSchemaSchema = Type.Object(
  {
    cache_timeout: Type.Optional(Type.String()),
    certification_details: Type.Optional(Type.String()),
    certified_by: Type.Optional(Type.String()),
    changed_on_delta_humanized: Type.Optional(Type.String()),
    dashboards: Type.Optional(Type.Array(DashboardSchema)),
    datasource_id: Type.Optional(Type.Integer()),
    datasource_name_text: Type.Optional(Type.Any({ readOnly: true })),
    datasource_type: Type.Optional(Type.String()),
    datasource_url: Type.Optional(Type.Any({ readOnly: true })),
    datasource_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    description: Type.Optional(Type.String()),
    editors: Type.Optional(Type.Array(SubjectResponseSchema)),
    id: Type.Optional(Type.Integer({ description: 'The id of the chart.' })),
    is_managed_externally: Type.Optional(Type.Boolean()),
    localized_name: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    params: Type.Optional(Type.String()),
    query_context: Type.Optional(Type.String()),
    slice_name: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(TagSchema)),
    thumbnail_url: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    viewers: Type.Optional(Type.Array(SubjectResponseSchema)),
    viz_type: Type.Optional(Type.String()),
  },
  { ref: 'ChartGetResponseSchema' },
)

export type ChartGetResponseSchema = Static<typeof ChartGetResponseSchemaSchema>

export const ChartRestApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'ChartRestApi.get' },
)

export type ChartRestApiGet = Static<typeof ChartRestApiGetSchema>

export const ChartRestApiGetListUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'ChartRestApi.get_list.User' },
)

export type ChartRestApiGetListUser = Static<typeof ChartRestApiGetListUserSchema>

export const ChartRestApiGetListUser1Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'ChartRestApi.get_list.User1' },
)

export type ChartRestApiGetListUser1 = Static<typeof ChartRestApiGetListUser1Schema>

export const ChartRestApiGetListDashboardSchema = Type.Object(
  {
    dashboard_title: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'ChartRestApi.get_list.Dashboard' },
)

export type ChartRestApiGetListDashboard = Static<typeof ChartRestApiGetListDashboardSchema>

export const ChartRestApiGetListSubjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'ChartRestApi.get_list.Subject' },
)

export type ChartRestApiGetListSubject = Static<typeof ChartRestApiGetListSubjectSchema>

export const ChartRestApiGetListUser2Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'ChartRestApi.get_list.User2' },
)

export type ChartRestApiGetListUser2 = Static<typeof ChartRestApiGetListUser2Schema>

export const ChartRestApiGetListSqlaTableSchema = Type.Object(
  {
    default_endpoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    table_name: Type.String({ maxLength: 250 }),
  },
  { ref: 'ChartRestApi.get_list.SqlaTable' },
)

export type ChartRestApiGetListSqlaTable = Static<typeof ChartRestApiGetListSqlaTableSchema>

export const ChartRestApiGetListTagSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)]),
    ),
  },
  { ref: 'ChartRestApi.get_list.Tag' },
)

export type ChartRestApiGetListTag = Static<typeof ChartRestApiGetListTagSchema>

export const ChartRestApiGetListSubject1Schema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'ChartRestApi.get_list.Subject1' },
)

export type ChartRestApiGetListSubject1 = Static<typeof ChartRestApiGetListSubject1Schema>

export const ChartRestApiGetListSchema = Type.Object(
  {
    cache_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    certification_details: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    certified_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    changed_by: Type.Optional(ChartRestApiGetListUserSchema),
    changed_by_name: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_dttm: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_utc: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(ChartRestApiGetListUser1Schema),
    created_by_name: Type.Optional(Type.Any({ readOnly: true })),
    created_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    dashboards: Type.Optional(Type.Array(ChartRestApiGetListDashboardSchema)),
    datasource_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    datasource_name_text: Type.Optional(Type.Any({ readOnly: true })),
    datasource_type: Type.Optional(Type.Union([Type.String({ maxLength: 200 }), Type.Null()])),
    datasource_url: Type.Optional(Type.Any({ readOnly: true })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description_markeddown: Type.Optional(Type.Any({ readOnly: true })),
    edit_url: Type.Optional(Type.Any({ readOnly: true })),
    editors: Type.Optional(Type.Array(ChartRestApiGetListSubjectSchema)),
    form_data: Type.Optional(Type.Any({ readOnly: true })),
    id: Type.Optional(Type.Integer()),
    is_managed_externally: Type.Optional(Type.Boolean()),
    last_saved_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    last_saved_by: Type.Optional(ChartRestApiGetListUser2Schema),
    localized_name: Type.Optional(Type.Any({ readOnly: true })),
    params: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    slice_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    slice_url: Type.Optional(Type.Any({ readOnly: true })),
    table: Type.Optional(ChartRestApiGetListSqlaTableSchema),
    tags: Type.Optional(Type.Array(ChartRestApiGetListTagSchema)),
    thumbnail_url: Type.Optional(Type.Any({ readOnly: true })),
    url: Type.Optional(Type.Any({ readOnly: true })),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    viewers: Type.Optional(Type.Array(ChartRestApiGetListSubject1Schema)),
    viz_type: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'ChartRestApi.get_list' },
)

export type ChartRestApiGetList = Static<typeof ChartRestApiGetListSchema>

export const ChartRestApiPostSchema = Type.Object(
  {
    cache_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
        }),
        Type.Null(),
      ]),
    ),
    certification_details: Type.Optional(
      Type.Union([Type.String({ description: 'Details of the certification' }), Type.Null()]),
    ),
    certified_by: Type.Optional(
      Type.Union([
        Type.String({ description: 'Person or group that has certified this chart' }),
        Type.Null(),
      ]),
    ),
    dashboards: Type.Optional(
      Type.Array(
        Type.Integer({ description: 'A list of dashboards to include this new chart to.' }),
      ),
    ),
    datasource_id: Type.Integer({
      description:
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
    }),
    datasource_name: Type.Optional(
      Type.Union([Type.String({ description: 'The datasource name.' }), Type.Null()]),
    ),
    datasource_type: Type.Union(
      [
        Type.Literal('table'),
        Type.Literal('dataset'),
        Type.Literal('query'),
        Type.Literal('saved_query'),
        Type.Literal('view'),
        Type.Literal('semantic_view'),
      ],
      { description: 'The type of dataset/datasource identified on `datasource_id`.' },
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'A description of the chart propose.' }),
        Type.Null(),
      ]),
    ),
    editors: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Integer({ description: 'Subject ID, not a user ID.' }),
            Type.Object(
              {
                id: Type.Integer({ minimum: 1 }),
                type: Type.Union([
                  Type.Literal('user'),
                  Type.Literal('role'),
                  Type.Literal('group'),
                  Type.Literal('subject'),
                ]),
              },
              { additionalProperties: false },
            ),
          ],
          { description: 'Subject IDs or explicit principal references that can alter the chart.' },
        ),
      ),
    ),
    external_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_managed_externally: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    params: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
        }),
        Type.Null(),
      ]),
    ),
    query_context: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
        }),
        Type.Null(),
      ]),
    ),
    query_context_generation: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
        }),
        Type.Null(),
      ]),
    ),
    slice_name: Type.String({
      minLength: 1,
      maxLength: 250,
      description: 'The name of the chart.',
    }),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    viewers: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Integer({ description: 'Subject ID, not a user ID.' }),
            Type.Object(
              {
                id: Type.Integer({ minimum: 1 }),
                type: Type.Union([
                  Type.Literal('user'),
                  Type.Literal('role'),
                  Type.Literal('group'),
                  Type.Literal('subject'),
                ]),
              },
              { additionalProperties: false },
            ),
          ],
          { description: 'Subject IDs or explicit principal references that can view the chart.' },
        ),
      ),
    ),
    viz_type: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 250,
        description: 'The type of chart visualization used.',
        examples: [['bar', 'area', 'table']],
      }),
    ),
  },
  { ref: 'ChartRestApi.post' },
)

export type ChartRestApiPost = Static<typeof ChartRestApiPostSchema>

export const ChartRestApiPutSchema = Type.Object(
  {
    cache_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
        }),
        Type.Null(),
      ]),
    ),
    certification_details: Type.Optional(
      Type.Union([Type.String({ description: 'Details of the certification' }), Type.Null()]),
    ),
    certified_by: Type.Optional(
      Type.Union([
        Type.String({ description: 'Person or group that has certified this chart' }),
        Type.Null(),
      ]),
    ),
    dashboards: Type.Optional(
      Type.Array(
        Type.Integer({ description: 'A list of dashboards to include this new chart to.' }),
      ),
    ),
    datasource_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
        }),
        Type.Null(),
      ]),
    ),
    datasource_type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('table'),
            Type.Literal('dataset'),
            Type.Literal('query'),
            Type.Literal('saved_query'),
            Type.Literal('view'),
            Type.Literal('semantic_view'),
          ],
          { description: 'The type of dataset/datasource identified on `datasource_id`.' },
        ),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'A description of the chart propose.' }),
        Type.Null(),
      ]),
    ),
    editors: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Integer({ description: 'Subject ID, not a user ID.' }),
            Type.Object(
              {
                id: Type.Integer({ minimum: 1 }),
                type: Type.Union([
                  Type.Literal('user'),
                  Type.Literal('role'),
                  Type.Literal('group'),
                  Type.Literal('subject'),
                ]),
              },
              { additionalProperties: false },
            ),
          ],
          { description: 'Subject IDs or explicit principal references that can alter the chart.' },
        ),
      ),
    ),
    external_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_managed_externally: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    normalization_changes: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            control: Type.String({ maxLength: 256 }),
            from_present: Type.Boolean(),
            from_value: Type.Optional(Type.Any()),
            to_present: Type.Boolean(),
            to_value: Type.Optional(Type.Any()),
          }),
          {
            maxItems: 256,
            description:
              'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
            writeOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    params: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
        }),
        Type.Null(),
      ]),
    ),
    query_context: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
        }),
        Type.Null(),
      ]),
    ),
    query_context_generation: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
        }),
        Type.Null(),
      ]),
    ),
    slice_name: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 250, description: 'The name of the chart.' }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Array(Type.Integer({ description: 'Tags to be associated with the chart' })),
    ),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    viewers: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Integer({ description: 'Subject ID, not a user ID.' }),
            Type.Object(
              {
                id: Type.Integer({ minimum: 1 }),
                type: Type.Union([
                  Type.Literal('user'),
                  Type.Literal('role'),
                  Type.Literal('group'),
                  Type.Literal('subject'),
                ]),
              },
              { additionalProperties: false },
            ),
          ],
          { description: 'Subject IDs or explicit principal references that can view the chart.' },
        ),
      ),
    ),
    viz_type: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 250,
          description: 'The type of chart visualization used.',
          examples: [['bar', 'area', 'table']],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ChartRestApi.put' },
)

export type ChartRestApiPut = Static<typeof ChartRestApiPutSchema>

export const CssTemplateRestApiGetUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'CssTemplateRestApi.get.User' },
)

export type CssTemplateRestApiGetUser = Static<typeof CssTemplateRestApiGetUserSchema>

export const CssTemplateRestApiGetUser1Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'CssTemplateRestApi.get.User1' },
)

export type CssTemplateRestApiGetUser1 = Static<typeof CssTemplateRestApiGetUser1Schema>

export const CssTemplateRestApiGetSchema = Type.Object(
  {
    changed_by: Type.Optional(CssTemplateRestApiGetUserSchema),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(CssTemplateRestApiGetUser1Schema),
    css: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    template_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'CssTemplateRestApi.get' },
)

export type CssTemplateRestApiGet = Static<typeof CssTemplateRestApiGetSchema>

export const CssTemplateRestApiGetListUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'CssTemplateRestApi.get_list.User' },
)

export type CssTemplateRestApiGetListUser = Static<typeof CssTemplateRestApiGetListUserSchema>

export const CssTemplateRestApiGetListUser1Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'CssTemplateRestApi.get_list.User1' },
)

export type CssTemplateRestApiGetListUser1 = Static<typeof CssTemplateRestApiGetListUser1Schema>

export const CssTemplateRestApiGetListSchema = Type.Object(
  {
    changed_by: Type.Optional(CssTemplateRestApiGetListUserSchema),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(CssTemplateRestApiGetListUser1Schema),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    css: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    template_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'CssTemplateRestApi.get_list' },
)

export type CssTemplateRestApiGetList = Static<typeof CssTemplateRestApiGetListSchema>

export const CssTemplateRestApiPostSchema = Type.Object(
  {
    css: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    template_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'CssTemplateRestApi.post' },
)

export type CssTemplateRestApiPost = Static<typeof CssTemplateRestApiPostSchema>

export const CssTemplateRestApiPutSchema = Type.Object(
  {
    css: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    template_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'CssTemplateRestApi.put' },
)

export type CssTemplateRestApiPut = Static<typeof CssTemplateRestApiPutSchema>

export const CurrentUserPutSchemaSchema = Type.Object(
  {
    current_password: Type.Optional(
      Type.String({
        description: "The current user's existing password; required when the account has one",
        writeOnly: true,
      }),
    ),
    first_name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 64, description: "The current user's first name" }),
    ),
    last_name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 64, description: "The current user's last name" }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          "The current user's new password; requires current_password when the account already has one",
      }),
    ),
  },
  { ref: 'CurrentUserPutSchema' },
)

export type CurrentUserPutSchema = Static<typeof CurrentUserPutSchemaSchema>

export const DashboardCacheScreenshotResponseSchemaSchema = Type.Object(
  {
    cache_key: Type.Optional(Type.String({ description: 'The cache key' })),
    dashboard_url: Type.Optional(Type.String({ description: 'The url to render the dashboard' })),
    image_url: Type.Optional(Type.String({ description: 'The url to fetch the screenshot' })),
    task_status: Type.Optional(Type.String({ description: 'The status of the async screenshot' })),
    task_timeout_seconds: Type.Optional(
      Type.Integer({
        description: 'The client wait budget for the Pending and Computing task states',
      }),
    ),
    task_updated_at: Type.Optional(
      Type.String({ description: 'The timestamp of the last change in status' }),
    ),
  },
  { ref: 'DashboardCacheScreenshotResponseSchema' },
)

export type DashboardCacheScreenshotResponseSchema = Static<
  typeof DashboardCacheScreenshotResponseSchemaSchema
>

export const DashboardChartCustomizationsConfigUpdateSchemaSchema = Type.Object(
  {
    deleted: Type.Optional(Type.Array(Type.String())),
    modified: Type.Optional(Type.Array(Type.Any())),
    reordered: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'DashboardChartCustomizationsConfigUpdateSchema' },
)

export type DashboardChartCustomizationsConfigUpdateSchema = Static<
  typeof DashboardChartCustomizationsConfigUpdateSchemaSchema
>

export const DashboardColorsConfigUpdateSchemaSchema = Type.Object(
  {
    color_namespace: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    color_scheme: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    color_scheme_domain: Type.Optional(Type.Array(Type.String())),
    label_colors: Type.Optional(Type.Object({})),
    map_label_colors: Type.Optional(Type.Object({})),
    shared_label_colors: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'DashboardColorsConfigUpdateSchema' },
)

export type DashboardColorsConfigUpdateSchema = Static<
  typeof DashboardColorsConfigUpdateSchemaSchema
>

export const DashboardCopySchemaSchema = Type.Object(
  {
    css: Type.Optional(Type.String({ description: 'Override CSS for the dashboard.' })),
    dashboard_title: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 500, description: 'A title for the dashboard.' }),
        Type.Null(),
      ]),
    ),
    duplicate_slices: Type.Optional(
      Type.Boolean({ description: 'Whether or not to also copy all charts on the dashboard' }),
    ),
    json_metadata: Type.String({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    }),
    replace_metadata: Type.Optional(
      Type.Boolean({
        description:
          "Use json_metadata as the complete copy settings instead of merging with the source dashboard's settings. Defaults to false. Chart-specific settings are pruned and remapped in both modes.",
        default: false,
      }),
    ),
  },
  { ref: 'DashboardCopySchema' },
)

export type DashboardCopySchema = Static<typeof DashboardCopySchemaSchema>

export const DatabaseSchema = Type.Object(
  {
    allow_multi_catalog: Type.Optional(Type.Boolean()),
    allows_cost_estimate: Type.Optional(Type.Boolean()),
    allows_subquery: Type.Optional(Type.Boolean()),
    allows_virtual_table_explore: Type.Optional(Type.Boolean()),
    backend: Type.Optional(Type.String()),
    disable_data_preview: Type.Optional(Type.Boolean()),
    disable_drill_to_detail: Type.Optional(Type.Boolean()),
    explore_database_id: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Database' },
)

export type Database = Static<typeof DatabaseSchema>

export const DashboardDatasetSchemaSchema = Type.Object(
  {
    always_filter_main_dttm: Type.Optional(Type.Boolean()),
    cache_timeout: Type.Optional(Type.Integer()),
    chart_display_labels: Type.Optional(
      Type.Record(Type.String(), Type.Record(Type.String(), Type.String()), {
        description:
          'Display labels keyed by member chart ID, then by the raw column or metric ID that chart uses. Only charts the caller can access and labels configured for their saved dimensions and metrics are included; omitted for semantic views, when there are none, or when the caller has datasource access and already receives verbose_map.',
      }),
    ),
    column_formats: Type.Optional(Type.Object({})),
    column_names: Type.Optional(Type.Array(Type.String())),
    column_types: Type.Optional(Type.Array(Type.Integer())),
    columns: Type.Optional(Type.Array(Type.Object({}))),
    currency_code_column: Type.Optional(Type.String()),
    database: Type.Optional(DatabaseSchema),
    datasource_name: Type.Optional(Type.String()),
    default_endpoint: Type.Optional(Type.String()),
    edit_url: Type.Optional(Type.String()),
    editors: Type.Optional(Type.Array(SubjectResponseSchema)),
    fetch_values_predicate: Type.Optional(Type.String()),
    filter_select: Type.Optional(Type.Boolean()),
    filter_select_enabled: Type.Optional(Type.Boolean()),
    granularity_sqla: Type.Optional(Type.Array(Type.Array(Type.String()))),
    health_check_message: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    is_sqllab_view: Type.Optional(Type.Boolean()),
    main_dttm_col: Type.Optional(Type.String()),
    metadata_error: Type.Optional(
      Type.String({ description: 'Validation error for this dataset only.' }),
    ),
    metrics: Type.Optional(Type.Array(Type.Object({}))),
    name: Type.Optional(Type.String()),
    normalize_columns: Type.Optional(Type.Boolean()),
    offset: Type.Optional(Type.Integer()),
    order_by_choices: Type.Optional(Type.Array(Type.Array(Type.String()))),
    params: Type.Optional(Type.String()),
    parent: Type.Optional(Type.Object({})),
    partition_column: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    partition_filter_mapping: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    partition_mapped_column: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    perm: Type.Optional(Type.String()),
    schema: Type.Optional(Type.String()),
    select_star: Type.Optional(Type.String()),
    semantic_view_features: Type.Optional(Type.Array(Type.String())),
    sql: Type.Optional(Type.String()),
    supports_drill_to_detail: Type.Optional(Type.Boolean()),
    supports_samples: Type.Optional(Type.Boolean()),
    table_name: Type.Optional(Type.String()),
    template_params: Type.Optional(Type.String()),
    time_grain_sqla: Type.Optional(Type.Array(Type.Array(Type.String()))),
    type: Type.Optional(Type.String()),
    uid: Type.Optional(Type.String()),
    verbose_map: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'DashboardDatasetSchema' },
)

export type DashboardDatasetSchema = Static<typeof DashboardDatasetSchemaSchema>

export const DashboardExportXlsxPostSchemaSchema = Type.Object(
  {
    active_data_mask: Type.Optional(
      Type.Record(Type.String(), Type.Object({}), {
        description:
          'Live dashboard filter state keyed by native filter id, each carrying an extraFormData object.',
      }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('data'), Type.Literal('images')], {
        description:
          "Export mode: 'data' streams each chart's tabular result (default); 'images' embeds non-table charts as rendered images and keeps table charts tabular.",
        default: 'data',
      }),
    ),
  },
  { ref: 'DashboardExportXlsxPostSchema' },
)

export type DashboardExportXlsxPostSchema = Static<typeof DashboardExportXlsxPostSchemaSchema>

export const DashboardExportXlsxResponseSchemaSchema = Type.Object(
  {
    job_id: Type.Optional(Type.String({ description: 'Correlation id for the async export task' })),
  },
  { ref: 'DashboardExportXlsxResponseSchema' },
)

export type DashboardExportXlsxResponseSchema = Static<
  typeof DashboardExportXlsxResponseSchemaSchema
>

export const UserSchema = Type.Object(
  {
    first_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    last_name: Type.Optional(Type.String()),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const Tag1Schema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)]),
    ),
  },
  { ref: 'Tag1' },
)

export type Tag1 = Static<typeof Tag1Schema>

export const ThemeSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    json_data: Type.Optional(Type.String()),
    theme_name: Type.Optional(Type.String()),
  },
  { ref: 'Theme' },
)

export type Theme = Static<typeof ThemeSchema>

export const DashboardGetResponseSchemaSchema = Type.Object(
  {
    certification_details: Type.Optional(
      Type.String({ description: 'Details of the certification' }),
    ),
    certified_by: Type.Optional(
      Type.String({ description: 'Person or group that has certified this dashboard' }),
    ),
    changed_by: Type.Optional(UserSchema),
    changed_by_name: Type.Optional(Type.String()),
    changed_on: Type.Optional(Type.String({ format: 'date-time' })),
    changed_on_delta_humanized: Type.Optional(Type.String()),
    charts: Type.Optional(
      Type.Array(
        Type.String({
          description: "The names of the dashboard's charts. Names are used for legacy reasons.",
        }),
      ),
    ),
    created_by: Type.Optional(UserSchema),
    created_on_delta_humanized: Type.Optional(Type.String()),
    css: Type.Optional(Type.String({ description: 'Override CSS for the dashboard.' })),
    custom_tags: Type.Optional(Type.Array(Tag1Schema)),
    dashboard_title: Type.Optional(Type.String({ description: 'A title for the dashboard.' })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    editors: Type.Optional(Type.Array(SubjectResponseSchema)),
    id: Type.Optional(Type.Integer()),
    is_managed_externally: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    json_metadata: Type.Optional(
      Type.String({
        description:
          'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
      }),
    ),
    localized_title: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The dashboard title resolved for the viewer's locale (read-only). Falls back to dashboard_title when no translation applies.",
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    position_json: Type.Optional(
      Type.String({
        description:
          'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
      }),
    ),
    published: Type.Optional(Type.Boolean()),
    slug: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Tag1Schema)),
    theme: Type.Optional(Type.Union([ThemeSchema, Type.Null()])),
    thumbnail_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.String()),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    viewers: Type.Optional(Type.Array(SubjectResponseSchema)),
  },
  { ref: 'DashboardGetResponseSchema' },
)

export type DashboardGetResponseSchema = Static<typeof DashboardGetResponseSchemaSchema>

export const DashboardNativeFiltersConfigUpdateSchemaSchema = Type.Object(
  {
    deleted: Type.Optional(Type.Array(Type.String())),
    modified: Type.Optional(Type.Array(Type.Any())),
    reordered: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'DashboardNativeFiltersConfigUpdateSchema' },
)

export type DashboardNativeFiltersConfigUpdateSchema = Static<
  typeof DashboardNativeFiltersConfigUpdateSchemaSchema
>

export const DashboardPermalinkStateSchemaSchema = Type.Object(
  {
    activeTabs: Type.Optional(
      Type.Union([
        Type.Array(Type.Union([Type.String(), Type.Null()]), {
          description: 'Current active dashboard tabs',
        }),
        Type.Null(),
      ]),
    ),
    anchor: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional anchor link added to url hash' }),
        Type.Null(),
      ]),
    ),
    chartStates: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description: 'Chart-level state for stateful tables (column order, sorting, filtering)',
          },
        ),
        Type.Null(),
      ]),
    ),
    dataMask: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'Data mask used for native filter state' }),
        Type.Null(),
      ]),
    ),
    urlParams: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([Type.Any({ description: 'URL Parameter key-value pair' }), Type.Null()]),
          { description: 'URL Parameters' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DashboardPermalinkStateSchema' },
)

export type DashboardPermalinkStateSchema = Static<typeof DashboardPermalinkStateSchemaSchema>

export const DashboardRestApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DashboardRestApi.get' },
)

export type DashboardRestApiGet = Static<typeof DashboardRestApiGetSchema>

export const DashboardRestApiGetListUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'DashboardRestApi.get_list.User' },
)

export type DashboardRestApiGetListUser = Static<typeof DashboardRestApiGetListUserSchema>

export const DashboardRestApiGetListUser1Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'DashboardRestApi.get_list.User1' },
)

export type DashboardRestApiGetListUser1 = Static<typeof DashboardRestApiGetListUser1Schema>

export const DashboardRestApiGetListSubjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'DashboardRestApi.get_list.Subject' },
)

export type DashboardRestApiGetListSubject = Static<typeof DashboardRestApiGetListSubjectSchema>

export const DashboardRestApiGetListTagSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)]),
    ),
  },
  { ref: 'DashboardRestApi.get_list.Tag' },
)

export type DashboardRestApiGetListTag = Static<typeof DashboardRestApiGetListTagSchema>

export const DashboardRestApiGetListSubject1Schema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'DashboardRestApi.get_list.Subject1' },
)

export type DashboardRestApiGetListSubject1 = Static<typeof DashboardRestApiGetListSubject1Schema>

export const DashboardRestApiGetListSchema = Type.Object(
  {
    certification_details: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    certified_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    changed_by: Type.Optional(DashboardRestApiGetListUserSchema),
    changed_by_name: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_utc: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(DashboardRestApiGetListUser1Schema),
    created_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    dashboard_title: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    editors: Type.Optional(Type.Array(DashboardRestApiGetListSubjectSchema)),
    id: Type.Optional(Type.Integer()),
    is_managed_externally: Type.Optional(Type.Boolean()),
    localized_title: Type.Optional(Type.Any({ readOnly: true })),
    published: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    slug: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    status: Type.Optional(Type.Any({ readOnly: true })),
    tags: Type.Optional(Type.Array(DashboardRestApiGetListTagSchema)),
    url: Type.Optional(Type.Any({ readOnly: true })),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    viewers: Type.Optional(Type.Array(DashboardRestApiGetListSubject1Schema)),
  },
  { ref: 'DashboardRestApi.get_list' },
)

export type DashboardRestApiGetList = Static<typeof DashboardRestApiGetListSchema>

export const DashboardRestApiPostSchema = Type.Object(
  {
    certification_details: Type.Optional(
      Type.Union([Type.String({ description: 'Details of the certification' }), Type.Null()]),
    ),
    certified_by: Type.Optional(
      Type.Union([
        Type.String({ description: 'Person or group that has certified this dashboard' }),
        Type.Null(),
      ]),
    ),
    css: Type.Optional(Type.String({ description: 'Override CSS for the dashboard.' })),
    dashboard_title: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 500, description: 'A title for the dashboard.' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'A description for the dashboard.' }), Type.Null()]),
    ),
    editors: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Integer({ description: 'Subject ID, not a user ID.' }),
            Type.Object(
              {
                id: Type.Integer({ minimum: 1 }),
                type: Type.Union([
                  Type.Literal('user'),
                  Type.Literal('role'),
                  Type.Literal('group'),
                  Type.Literal('subject'),
                ]),
              },
              { additionalProperties: false },
            ),
          ],
          {
            description:
              'Subject IDs or explicit principal references that can alter the dashboard.',
          },
        ),
      ),
    ),
    external_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_managed_externally: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    json_metadata: Type.Optional(
      Type.String({
        description:
          'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
      }),
    ),
    position_json: Type.Optional(
      Type.String({
        description:
          'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
      }),
    ),
    published: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether or not this dashboard is visible in the list of all dashboards.',
      }),
    ),
    slug: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'Unique identifying part for the web address of the dashboard.',
        }),
        Type.Null(),
      ]),
    ),
    theme_id: Type.Optional(
      Type.Union([Type.Integer({ description: 'Theme ID for the dashboard' }), Type.Null()]),
    ),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    viewers: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Integer({ description: 'Subject ID, not a user ID.' }),
            Type.Object(
              {
                id: Type.Integer({ minimum: 1 }),
                type: Type.Union([
                  Type.Literal('user'),
                  Type.Literal('role'),
                  Type.Literal('group'),
                  Type.Literal('subject'),
                ]),
              },
              { additionalProperties: false },
            ),
          ],
          {
            description:
              'Subject IDs or explicit principal references that can view the dashboard.',
          },
        ),
      ),
    ),
  },
  { ref: 'DashboardRestApi.post' },
)

export type DashboardRestApiPost = Static<typeof DashboardRestApiPostSchema>

export const DashboardRestApiPutSchema = Type.Object(
  {
    certification_details: Type.Optional(
      Type.Union([Type.String({ description: 'Details of the certification' }), Type.Null()]),
    ),
    certified_by: Type.Optional(
      Type.Union([
        Type.String({ description: 'Person or group that has certified this dashboard' }),
        Type.Null(),
      ]),
    ),
    css: Type.Optional(
      Type.Union([Type.String({ description: 'Override CSS for the dashboard.' }), Type.Null()]),
    ),
    dashboard_title: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 500, description: 'A title for the dashboard.' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'A description for the dashboard.' }), Type.Null()]),
    ),
    editors: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Union(
            [
              Type.Integer({ description: 'Subject ID, not a user ID.' }),
              Type.Object(
                {
                  id: Type.Integer({ minimum: 1 }),
                  type: Type.Union([
                    Type.Literal('user'),
                    Type.Literal('role'),
                    Type.Literal('group'),
                    Type.Literal('subject'),
                  ]),
                },
                { additionalProperties: false },
              ),
            ],
            {
              description:
                'Subject IDs or explicit principal references that can alter the dashboard.',
            },
          ),
          Type.Null(),
        ]),
      ),
    ),
    external_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_managed_externally: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    json_metadata: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
        }),
        Type.Null(),
      ]),
    ),
    position_json: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
        }),
        Type.Null(),
      ]),
    ),
    published: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Determines whether or not this dashboard is visible in the list of all dashboards.',
        }),
        Type.Null(),
      ]),
    ),
    slug: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 255,
          description: 'Unique identifying part for the web address of the dashboard.',
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({ description: 'Tags to be associated with the dashboard' }),
          Type.Null(),
        ]),
      ),
    ),
    theme_id: Type.Optional(
      Type.Union([Type.Integer({ description: 'Theme ID for the dashboard' }), Type.Null()]),
    ),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    viewers: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Union(
            [
              Type.Integer({ description: 'Subject ID, not a user ID.' }),
              Type.Object(
                {
                  id: Type.Integer({ minimum: 1 }),
                  type: Type.Union([
                    Type.Literal('user'),
                    Type.Literal('role'),
                    Type.Literal('group'),
                    Type.Literal('subject'),
                  ]),
                },
                { additionalProperties: false },
              ),
            ],
            {
              description:
                'Subject IDs or explicit principal references that can view the dashboard.',
            },
          ),
          Type.Null(),
        ]),
      ),
    ),
  },
  { ref: 'DashboardRestApi.put' },
)

export type DashboardRestApiPut = Static<typeof DashboardRestApiPutSchema>

export const DashboardScreenshotPostSchemaSchema = Type.Object(
  {
    activeTabs: Type.Optional(
      Type.Array(Type.String(), { description: 'A list representing active tabs.' }),
    ),
    anchor: Type.Optional(Type.String({ description: 'A string representing the anchor.' })),
    dataMask: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'An object representing the data mask.',
      }),
    ),
    urlParams: Type.Optional(
      Type.Array(Type.Any(), { description: 'A list of tuples, each containing two strings.' }),
    ),
  },
  { ref: 'DashboardScreenshotPostSchema' },
)

export type DashboardScreenshotPostSchema = Static<typeof DashboardScreenshotPostSchemaSchema>

export const Database1Schema = Type.Object(
  { database_name: Type.Optional(Type.String()) },
  { ref: 'Database1' },
)

export type Database1 = Static<typeof Database1Schema>

export const EncryptedExtraExpirationSchema = Type.Object(
  {
    expired: Type.Optional(Type.Boolean({ description: 'Whether the stored JWT has expired' })),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the stored JWT expires, from its exp claim, in UTC',
      }),
    ),
  },
  { ref: 'EncryptedExtraExpiration' },
)

export type EncryptedExtraExpiration = Static<typeof EncryptedExtraExpirationSchema>

export const IdentifierQuoteSchema = Type.Object(
  {
    end: Type.Optional(Type.String({ description: 'Character that closes a quoted identifier' })),
    escape_by_doubling: Type.Optional(
      Type.Boolean({
        description:
          "Whether an embedded closing-quote character is escaped by doubling it (True) or with a backslash escape (False, e.g. BigQuery's GoogleSQL backtick identifiers)",
      }),
    ),
    start: Type.Optional(Type.String({ description: 'Character that opens a quoted identifier' })),
  },
  { ref: 'IdentifierQuote' },
)

export type IdentifierQuote = Static<typeof IdentifierQuoteSchema>

export const EngineInformationSchema = Type.Object(
  {
    disable_ssh_tunneling: Type.Optional(
      Type.Boolean({ description: 'SSH tunnel is not available to the database' }),
    ),
    encrypted_extra_expirations: Type.Optional(
      Type.Record(Type.String(), EncryptedExtraExpirationSchema, {
        description:
          'On `/connection` only: JSONPath of each stored sensitive encrypted_extra field holding a JWT with an exp claim, and when it expires. The signature is not verified.',
      }),
    ),
    encrypted_extra_sensitive_fields: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "JSONPath of each sensitive encrypted_extra field and its label. On the database GET and on `available`: the engine's declared patterns. On `/connection`: the fields present in the stored encrypted_extra.",
      }),
    ),
    identifier_quote: Type.Optional(IdentifierQuoteSchema),
    oauth2_enabled: Type.Optional(
      Type.Boolean({ description: 'OAuth2 authentication is enabled on this connection' }),
    ),
    partition_value_transform_default: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Default partition value transform the dataset editor offers, or null for none',
        }),
        Type.Null(),
      ]),
    ),
    supports_dynamic_catalog: Type.Optional(
      Type.Boolean({
        description: 'The database supports multiple catalogs in a single connection',
      }),
    ),
    supports_file_upload: Type.Optional(
      Type.Boolean({ description: 'Users can upload files to the database' }),
    ),
    supports_oauth2: Type.Optional(Type.Boolean({ description: 'The database supports OAuth2' })),
    supports_offset: Type.Optional(
      Type.Boolean({
        description:
          'The database supports OFFSET in SQL queries. Engines like Elasticsearch SQL return False.',
      }),
    ),
    supports_partition_filter_mapping: Type.Optional(
      Type.Boolean({
        description:
          "The dataset editor offers partition filter mapping on this database's datasets",
      }),
    ),
    supports_schemas: Type.Optional(
      Type.Boolean({ description: 'The database uses schemas to organize tables' }),
    ),
  },
  { ref: 'EngineInformation' },
)

export type EngineInformation = Static<typeof EngineInformationSchema>

export const DatabaseSSHTunnelSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([Type.Integer({ description: 'SSH Tunnel ID (for updates)' }), Type.Null()]),
    ),
    password: Type.Optional(Type.String({ writeOnly: true })),
    private_key: Type.Optional(Type.String({ writeOnly: true })),
    private_key_password: Type.Optional(Type.String({ writeOnly: true })),
    server_address: Type.Optional(
      Type.String({ pattern: '^[A-Za-z0-9._:\\-\\[\\]]+$', minLength: 1, maxLength: 256 }),
    ),
    server_host_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Expected SSH server host key in authorized-key form (e.g. 'ssh-ed25519 AAAA...'). When set, the server's host key is verified against it before the tunnel is opened.",
        }),
        Type.Null(),
      ]),
    ),
    server_port: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'DatabaseSSHTunnel' },
)

export type DatabaseSSHTunnel = Static<typeof DatabaseSSHTunnelSchema>

export const DatabaseConnectionSchemaSchema = Type.Object(
  {
    allow_ctas: Type.Optional(
      Type.Boolean({ description: 'Allow CREATE TABLE AS option in SQL Lab' }),
    ),
    allow_cvas: Type.Optional(
      Type.Boolean({ description: 'Allow CREATE VIEW AS option in SQL Lab' }),
    ),
    allow_dml: Type.Optional(
      Type.Boolean({
        description:
          'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
      }),
    ),
    allow_file_upload: Type.Optional(
      Type.Boolean({
        description:
          'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
      }),
    ),
    allow_run_async: Type.Optional(
      Type.Boolean({
        description:
          'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
      }),
    ),
    backend: Type.Optional(
      Type.Union([Type.String({ description: 'SQLAlchemy engine to use' }), Type.Null()]),
    ),
    cache_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          description:
            'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
        }),
        Type.Null(),
      ]),
    ),
    configuration_method: Type.Optional(
      Type.String({
        description:
          'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
      }),
    ),
    database_name: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 250,
          description: 'A database name to identify this connection.',
        }),
        Type.Null(),
      ]),
    ),
    driver: Type.Optional(
      Type.Union([Type.String({ description: 'SQLAlchemy driver to use' }), Type.Null()]),
    ),
    engine_information: Type.Optional(EngineInformationSchema),
    expose_in_sqllab: Type.Optional(
      Type.Boolean({ description: 'Expose this database to SQLLab' }),
    ),
    extra: Type.Optional(
      Type.String({
        description:
          '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
      }),
    ),
    force_ctas_schema: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 250,
          description:
            'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.Integer({ description: 'Database ID (for updates)' })),
    impersonate_user: Type.Optional(
      Type.Boolean({
        description:
          'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      }),
    ),
    is_managed_externally: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    masked_encrypted_extra: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
        }),
        Type.Null(),
      ]),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'DB-specific parameters for configuration',
      }),
    ),
    parameters_schema: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'JSONSchema for configuring the database by parameters instead of SQLAlchemy URI',
      }),
    ),
    server_cert: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
        }),
        Type.Null(),
      ]),
    ),
    sqlalchemy_uri: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 1024,
        description:
          '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
      }),
    ),
    ssh_tunnel: Type.Optional(Type.Union([DatabaseSSHTunnelSchema, Type.Null()])),
    uuid: Type.Optional(Type.String()),
  },
  { ref: 'DatabaseConnectionSchema' },
)

export type DatabaseConnectionSchema = Static<typeof DatabaseConnectionSchemaSchema>

export const DatabaseFunctionNamesResponseSchema = Type.Object(
  { function_names: Type.Optional(Type.Array(Type.String())) },
  { ref: 'DatabaseFunctionNamesResponse' },
)

export type DatabaseFunctionNamesResponse = Static<typeof DatabaseFunctionNamesResponseSchema>

export const DatabaseOAuth2TokensDeleteSchemaSchema = Type.Object(
  { token_ids: Type.Array(Type.Integer({ minimum: 1 }), { minItems: 1, maxItems: 100 }) },
  { ref: 'DatabaseOAuth2TokensDeleteSchema' },
)

export type DatabaseOAuth2TokensDeleteSchema = Static<typeof DatabaseOAuth2TokensDeleteSchemaSchema>

export const DatabaseOAuth2TokensRestApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatabaseOAuth2TokensRestApi.get' },
)

export type DatabaseOAuth2TokensRestApiGet = Static<typeof DatabaseOAuth2TokensRestApiGetSchema>

export const DatabaseOAuth2TokensRestApiGetListUserSchema = Type.Object(
  {
    email: Type.String({ maxLength: 320 }),
    first_name: Type.String({ maxLength: 64 }),
    last_name: Type.String({ maxLength: 64 }),
    username: Type.String({ maxLength: 128 }),
  },
  { ref: 'DatabaseOAuth2TokensRestApi.get_list.User' },
)

export type DatabaseOAuth2TokensRestApiGetListUser = Static<
  typeof DatabaseOAuth2TokensRestApiGetListUserSchema
>

export const DatabaseOAuth2TokensRestApiGetListSchema = Type.Object(
  {
    access_token_expiration: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    id: Type.Optional(Type.Integer()),
    user: DatabaseOAuth2TokensRestApiGetListUserSchema,
  },
  { ref: 'DatabaseOAuth2TokensRestApi.get_list' },
)

export type DatabaseOAuth2TokensRestApiGetList = Static<
  typeof DatabaseOAuth2TokensRestApiGetListSchema
>

export const DatabaseOAuth2TokensRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatabaseOAuth2TokensRestApi.post' },
)

export type DatabaseOAuth2TokensRestApiPost = Static<typeof DatabaseOAuth2TokensRestApiPostSchema>

export const DatabaseOAuth2TokensRestApiPutSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatabaseOAuth2TokensRestApi.put' },
)

export type DatabaseOAuth2TokensRestApiPut = Static<typeof DatabaseOAuth2TokensRestApiPutSchema>

export const DatabaseRelatedChartSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    slice_name: Type.Optional(Type.String()),
    viz_type: Type.Optional(Type.String()),
  },
  { ref: 'DatabaseRelatedChart' },
)

export type DatabaseRelatedChart = Static<typeof DatabaseRelatedChartSchema>

export const DatabaseRelatedChartsSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'Chart count' })),
    result: Type.Optional(
      Type.Array(DatabaseRelatedChartSchema, { description: 'A list of dashboards' }),
    ),
  },
  { ref: 'DatabaseRelatedCharts' },
)

export type DatabaseRelatedCharts = Static<typeof DatabaseRelatedChartsSchema>

export const DatabaseRelatedDashboardSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    json_metadata: Type.Optional(Type.Object({})),
    slug: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
  },
  { ref: 'DatabaseRelatedDashboard' },
)

export type DatabaseRelatedDashboard = Static<typeof DatabaseRelatedDashboardSchema>

export const DatabaseRelatedDashboardsSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'Dashboard count' })),
    result: Type.Optional(
      Type.Array(DatabaseRelatedDashboardSchema, { description: 'A list of dashboards' }),
    ),
  },
  { ref: 'DatabaseRelatedDashboards' },
)

export type DatabaseRelatedDashboards = Static<typeof DatabaseRelatedDashboardsSchema>

export const DatabaseRelatedDatasetSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    schema: Type.Optional(Type.String()),
    table_name: Type.Optional(Type.String()),
  },
  { ref: 'DatabaseRelatedDataset' },
)

export type DatabaseRelatedDataset = Static<typeof DatabaseRelatedDatasetSchema>

export const DatabaseRelatedDatasetsSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'Dataset count' })),
    result: Type.Optional(
      Type.Array(DatabaseRelatedDatasetSchema, { description: 'A list of datasets' }),
    ),
  },
  { ref: 'DatabaseRelatedDatasets' },
)

export type DatabaseRelatedDatasets = Static<typeof DatabaseRelatedDatasetsSchema>

export const DatabaseRelatedObjectsResponseSchema = Type.Object(
  {
    charts: Type.Optional(DatabaseRelatedChartsSchema),
    dashboards: Type.Optional(DatabaseRelatedDashboardsSchema),
    datasets: Type.Optional(DatabaseRelatedDatasetsSchema),
  },
  { ref: 'DatabaseRelatedObjectsResponse' },
)

export type DatabaseRelatedObjectsResponse = Static<typeof DatabaseRelatedObjectsResponseSchema>

export const DatabaseRestApiGetSchema = Type.Object(
  {
    allow_ctas: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_cvas: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_dml: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_file_upload: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_run_async: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    backend: Type.Optional(Type.Any({ readOnly: true })),
    cache_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    configuration_method: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    database_name: Type.String({ maxLength: 250 }),
    driver: Type.Optional(Type.Any({ readOnly: true })),
    engine_information: Type.Optional(Type.Any({ readOnly: true })),
    expose_in_sqllab: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    force_ctas_schema: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    impersonate_user: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    is_managed_externally: Type.Optional(Type.Boolean()),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'DatabaseRestApi.get' },
)

export type DatabaseRestApiGet = Static<typeof DatabaseRestApiGetSchema>

export const DatabaseRestApiGetListUserSchema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'DatabaseRestApi.get_list.User' },
)

export type DatabaseRestApiGetListUser = Static<typeof DatabaseRestApiGetListUserSchema>

export const DatabaseRestApiGetListUser1Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'DatabaseRestApi.get_list.User1' },
)

export type DatabaseRestApiGetListUser1 = Static<typeof DatabaseRestApiGetListUser1Schema>

export const DatabaseRestApiGetListSchema = Type.Object(
  {
    allow_ctas: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_cvas: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_dml: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_file_upload: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_multi_catalog: Type.Optional(Type.Any({ readOnly: true })),
    allow_run_async: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allows_cost_estimate: Type.Optional(Type.Any({ readOnly: true })),
    allows_subquery: Type.Optional(Type.Any({ readOnly: true })),
    allows_virtual_table_explore: Type.Optional(Type.Any({ readOnly: true })),
    backend: Type.Optional(Type.Any({ readOnly: true })),
    changed_by: Type.Optional(DatabaseRestApiGetListUserSchema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    configuration_method: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    created_by: Type.Optional(DatabaseRestApiGetListUser1Schema),
    database_name: Type.String({ maxLength: 250 }),
    disable_data_preview: Type.Optional(Type.Any({ readOnly: true })),
    disable_drill_to_detail: Type.Optional(Type.Any({ readOnly: true })),
    engine_information: Type.Optional(Type.Any({ readOnly: true })),
    explore_database_id: Type.Optional(Type.Any({ readOnly: true })),
    expose_in_sqllab: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    force_ctas_schema: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'DatabaseRestApi.get_list' },
)

export type DatabaseRestApiGetList = Static<typeof DatabaseRestApiGetListSchema>

export const DatabaseRestApiPostSchema = Type.Object(
  {
    allow_ctas: Type.Optional(
      Type.Boolean({ description: 'Allow CREATE TABLE AS option in SQL Lab' }),
    ),
    allow_cvas: Type.Optional(
      Type.Boolean({ description: 'Allow CREATE VIEW AS option in SQL Lab' }),
    ),
    allow_dml: Type.Optional(
      Type.Boolean({
        description:
          'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
      }),
    ),
    allow_file_upload: Type.Optional(
      Type.Boolean({
        description:
          'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
      }),
    ),
    allow_run_async: Type.Optional(
      Type.Boolean({
        description:
          'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
      }),
    ),
    cache_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          description:
            'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
        }),
        Type.Null(),
      ]),
    ),
    configuration_method: Type.Optional(
      Type.Union([Type.Literal('sqlalchemy_form'), Type.Literal('dynamic_form')], {
        description:
          'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
        default: 'sqlalchemy_form',
      }),
    ),
    database_name: Type.String({
      minLength: 1,
      maxLength: 250,
      description: 'A database name to identify this connection.',
    }),
    driver: Type.Optional(
      Type.Union([Type.String({ description: 'SQLAlchemy driver to use' }), Type.Null()]),
    ),
    engine: Type.Optional(
      Type.Union([Type.String({ description: 'SQLAlchemy engine to use' }), Type.Null()]),
    ),
    expose_in_sqllab: Type.Optional(
      Type.Boolean({ description: 'Expose this database to SQLLab' }),
    ),
    external_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extra: Type.Optional(
      Type.String({
        description:
          '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
      }),
    ),
    force_ctas_schema: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 250,
          description:
            'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
        }),
        Type.Null(),
      ]),
    ),
    impersonate_user: Type.Optional(
      Type.Boolean({
        description:
          'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      }),
    ),
    is_managed_externally: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    masked_encrypted_extra: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
        }),
        Type.Null(),
      ]),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'DB-specific parameters for configuration',
      }),
    ),
    server_cert: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
        }),
        Type.Null(),
      ]),
    ),
    sqlalchemy_uri: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 1024,
        description:
          '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
      }),
    ),
    ssh_tunnel: Type.Optional(Type.Union([DatabaseSSHTunnelSchema, Type.Null()])),
    uuid: Type.Optional(Type.String()),
  },
  { ref: 'DatabaseRestApi.post' },
)

export type DatabaseRestApiPost = Static<typeof DatabaseRestApiPostSchema>

export const DatabaseRestApiPutSchema = Type.Object(
  {
    allow_ctas: Type.Optional(
      Type.Boolean({ description: 'Allow CREATE TABLE AS option in SQL Lab' }),
    ),
    allow_cvas: Type.Optional(
      Type.Boolean({ description: 'Allow CREATE VIEW AS option in SQL Lab' }),
    ),
    allow_dml: Type.Optional(
      Type.Boolean({
        description:
          'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
      }),
    ),
    allow_file_upload: Type.Optional(
      Type.Boolean({
        description:
          'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
      }),
    ),
    allow_run_async: Type.Optional(
      Type.Boolean({
        description:
          'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
      }),
    ),
    cache_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          description:
            'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
        }),
        Type.Null(),
      ]),
    ),
    configuration_method: Type.Optional(
      Type.Union([Type.Literal('sqlalchemy_form'), Type.Literal('dynamic_form')], {
        description:
          'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
        default: 'sqlalchemy_form',
      }),
    ),
    database_name: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 250,
          description: 'A database name to identify this connection.',
        }),
        Type.Null(),
      ]),
    ),
    driver: Type.Optional(
      Type.Union([Type.String({ description: 'SQLAlchemy driver to use' }), Type.Null()]),
    ),
    engine: Type.Optional(
      Type.Union([Type.String({ description: 'SQLAlchemy engine to use' }), Type.Null()]),
    ),
    expose_in_sqllab: Type.Optional(
      Type.Boolean({ description: 'Expose this database to SQLLab' }),
    ),
    external_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extra: Type.Optional(
      Type.String({
        description:
          '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
      }),
    ),
    force_ctas_schema: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 250,
          description:
            'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
        }),
        Type.Null(),
      ]),
    ),
    impersonate_user: Type.Optional(
      Type.Boolean({
        description:
          'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      }),
    ),
    is_managed_externally: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    masked_encrypted_extra: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
        }),
        Type.Null(),
      ]),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'DB-specific parameters for configuration',
      }),
    ),
    server_cert: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
        }),
        Type.Null(),
      ]),
    ),
    sqlalchemy_uri: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 1024,
        description:
          '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
      }),
    ),
    ssh_tunnel: Type.Optional(Type.Union([DatabaseSSHTunnelSchema, Type.Null()])),
    uuid: Type.Optional(Type.String()),
  },
  { ref: 'DatabaseRestApi.put' },
)

export type DatabaseRestApiPut = Static<typeof DatabaseRestApiPutSchema>

export const DatabaseSSHTunnelValidationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([Type.Integer({ description: 'SSH Tunnel ID (for updates)' }), Type.Null()]),
    ),
    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    private_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    private_key_password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    server_address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    server_host_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    server_port: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DatabaseSSHTunnelValidation' },
)

export type DatabaseSSHTunnelValidation = Static<typeof DatabaseSSHTunnelValidationSchema>

export const DatabaseSchemaAccessForFileUploadResponseSchema = Type.Object(
  {
    schemas: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of schemas allowed for the database to upload information',
      }),
    ),
  },
  { ref: 'DatabaseSchemaAccessForFileUploadResponse' },
)

export type DatabaseSchemaAccessForFileUploadResponse = Static<
  typeof DatabaseSchemaAccessForFileUploadResponseSchema
>

export const DatabaseTablesResponseSchema = Type.Object(
  {
    extra: Type.Optional(
      Type.Object({}, { description: 'Extra data used to specify column metadata' }),
    ),
    type: Type.Optional(Type.String({ description: 'table or view' })),
    value: Type.Optional(Type.String({ description: 'The table or view name' })),
  },
  { ref: 'DatabaseTablesResponse' },
)

export type DatabaseTablesResponse = Static<typeof DatabaseTablesResponseSchema>

export const DatabaseTestConnectionSchemaSchema = Type.Object(
  {
    configuration_method: Type.Optional(
      Type.Union([Type.Literal('sqlalchemy_form'), Type.Literal('dynamic_form')], {
        description:
          'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
        default: 'sqlalchemy_form',
      }),
    ),
    database_name: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 250,
          description: 'A database name to identify this connection.',
        }),
        Type.Null(),
      ]),
    ),
    driver: Type.Optional(
      Type.Union([Type.String({ description: 'SQLAlchemy driver to use' }), Type.Null()]),
    ),
    engine: Type.Optional(
      Type.Union([Type.String({ description: 'SQLAlchemy engine to use' }), Type.Null()]),
    ),
    extra: Type.Optional(
      Type.String({
        description:
          '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
      }),
    ),
    impersonate_user: Type.Optional(
      Type.Boolean({
        description:
          'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      }),
    ),
    masked_encrypted_extra: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
        }),
        Type.Null(),
      ]),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'DB-specific parameters for configuration',
      }),
    ),
    server_cert: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
        }),
        Type.Null(),
      ]),
    ),
    sqlalchemy_uri: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 1024,
        description:
          '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
      }),
    ),
    ssh_tunnel: Type.Optional(Type.Union([DatabaseSSHTunnelSchema, Type.Null()])),
  },
  { ref: 'DatabaseTestConnectionSchema' },
)

export type DatabaseTestConnectionSchema = Static<typeof DatabaseTestConnectionSchemaSchema>

export const DatabaseValidateParametersSchemaSchema = Type.Object(
  {
    catalog: Type.Optional(
      Type.Record(Type.String(), Type.Union([Type.Any(), Type.Null()]), {
        description: 'Gsheets specific column for managing label to sheet urls',
      }),
    ),
    configuration_method: Type.Union(
      [Type.Literal('sqlalchemy_form'), Type.Literal('dynamic_form')],
      {
        description:
          'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
      },
    ),
    database_name: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 250,
          description: 'A database name to identify this connection.',
        }),
        Type.Null(),
      ]),
    ),
    driver: Type.Optional(
      Type.Union([Type.String({ description: 'SQLAlchemy driver to use' }), Type.Null()]),
    ),
    engine: Type.String({ description: 'SQLAlchemy engine to use' }),
    extra: Type.Optional(
      Type.String({
        description:
          '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
      }),
    ),
    id: Type.Optional(
      Type.Union([Type.Integer({ description: 'Database ID (for updates)' }), Type.Null()]),
    ),
    impersonate_user: Type.Optional(
      Type.Boolean({
        description:
          'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      }),
    ),
    masked_encrypted_extra: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
        }),
        Type.Null(),
      ]),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Union([Type.Any(), Type.Null()]), {
        description: 'DB-specific parameters for configuration',
      }),
    ),
    server_cert: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
        }),
        Type.Null(),
      ]),
    ),
    ssh_tunnel: Type.Optional(Type.Union([DatabaseSSHTunnelValidationSchema, Type.Null()])),
  },
  { ref: 'DatabaseValidateParametersSchema' },
)

export type DatabaseValidateParametersSchema = Static<typeof DatabaseValidateParametersSchemaSchema>

export const RlsRoleSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Role ID.' })),
    name: Type.Optional(Type.String({ description: 'Role name.' })),
  },
  { ref: 'RlsRole' },
)

export type RlsRole = Static<typeof RlsRoleSchema>

export const RlsFilterSchema = Type.Object(
  {
    clause: Type.Optional(
      Type.Union([Type.String({ description: 'RLS filter clause.' }), Type.Null()]),
    ),
    filter_type: Type.Optional(
      Type.Union([Type.String({ description: 'RLS filter type.' }), Type.Null()]),
    ),
    group_key: Type.Optional(
      Type.Union([Type.String({ description: 'RLS filter group key.' }), Type.Null()]),
    ),
    id: Type.Optional(Type.Integer({ description: 'RLS filter ID.' })),
    inherited: Type.Optional(
      Type.Boolean({
        description: 'If the filter is inherited from underlying physical tables.',
        default: false,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'RLS filter name.' })),
    roles: Type.Optional(
      Type.Array(RlsRoleSchema, {
        description: 'Roles associated with the RLS filter.',
        default: [],
      }),
    ),
  },
  { ref: 'RlsFilter' },
)

export type RlsFilter = Static<typeof RlsFilterSchema>

export const DatasetSchema = Type.Object(
  {
    cache_timeout: Type.Optional(
      Type.Integer({
        description: 'Duration (in seconds) of the caching timeout for this dataset.',
      }),
    ),
    column_formats: Type.Optional(Type.Object({}, { description: 'Column formats.' })),
    columns: Type.Optional(Type.Array(Type.Object({}), { description: 'Columns metadata.' })),
    database: Type.Optional(
      Type.Object({}, { description: 'Database associated with the dataset.' }),
    ),
    datasource_name: Type.Optional(Type.String({ description: 'Dataset name.' })),
    default_endpoint: Type.Optional(
      Type.String({ description: 'Default endpoint for the dataset.' }),
    ),
    description: Type.Optional(Type.String({ description: 'Dataset description.' })),
    edit_url: Type.Optional(Type.String({ description: 'The URL for editing the dataset.' })),
    editors: Type.Optional(Type.Array(SubjectResponseSchema, { description: 'List of editors' })),
    extra: Type.Optional(
      Type.Object({}, { description: 'JSON string containing extra configuration elements.' }),
    ),
    fetch_values_predicate: Type.Optional(
      Type.String({ description: 'Predicate used when fetching values from the dataset.' }),
    ),
    filter_select: Type.Optional(
      Type.Boolean({ description: 'SELECT filter applied to the dataset.' }),
    ),
    filter_select_enabled: Type.Optional(
      Type.Boolean({ description: 'If the SELECT filter is enabled.' }),
    ),
    granularity_sqla: Type.Optional(
      Type.Array(Type.Array(Type.Object({})), {
        description:
          'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
      }),
    ),
    health_check_message: Type.Optional(Type.String({ description: 'Health check message.' })),
    id: Type.Optional(Type.Integer({ description: 'Dataset ID.' })),
    is_sqllab_view: Type.Optional(
      Type.Boolean({ description: 'If the dataset is a SQL Lab view.' }),
    ),
    main_dttm_col: Type.Optional(Type.String({ description: 'The main temporal column.' })),
    metrics: Type.Optional(Type.Array(Type.Object({}), { description: 'Dataset metrics.' })),
    name: Type.Optional(Type.String({ description: 'Dataset name.' })),
    offset: Type.Optional(Type.Integer({ description: 'Dataset offset.' })),
    order_by_choices: Type.Optional(
      Type.Array(Type.Array(Type.String()), { description: 'List of order by columns.' }),
    ),
    params: Type.Optional(Type.Object({}, { description: 'Extra params for the dataset.' })),
    perm: Type.Optional(Type.String({ description: 'Permission expression.' })),
    rls_filters: Type.Optional(
      Type.Array(RlsFilterSchema, {
        description: 'Row-level security filters applied to this dataset.',
        default: [],
      }),
    ),
    schema: Type.Optional(Type.String({ description: 'Dataset schema.' })),
    select_star: Type.Optional(Type.String({ description: 'Select all clause.' })),
    sql: Type.Optional(Type.String({ description: 'A SQL statement that defines the dataset.' })),
    table_name: Type.Optional(
      Type.String({ description: 'The name of the table associated with the dataset.' }),
    ),
    template_params: Type.Optional(Type.Object({}, { description: 'Table template params.' })),
    time_grain_sqla: Type.Optional(
      Type.Array(Type.Array(Type.String()), {
        description: 'List of temporal granularities supported by the dataset.',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'Dataset type.' })),
    uid: Type.Optional(Type.String({ description: 'Dataset unique identifier.' })),
    verbose_map: Type.Optional(
      Type.Object({}, { description: 'Mapping from raw name to verbose name.' }),
    ),
  },
  { ref: 'Dataset' },
)

export type Dataset = Static<typeof DatasetSchema>

export const DatasetCacheWarmUpRequestSchemaSchema = Type.Object(
  {
    dashboard_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the dashboard to get filters for when warming cache',
      }),
    ),
    db_name: Type.String({ description: 'The name of the database where the table is located' }),
    extra_filters: Type.Optional(
      Type.String({ description: 'Extra filters to apply when warming up cache' }),
    ),
    table_name: Type.String({ description: 'The name of the table to warm up cache for' }),
  },
  { ref: 'DatasetCacheWarmUpRequestSchema' },
)

export type DatasetCacheWarmUpRequestSchema = Static<typeof DatasetCacheWarmUpRequestSchemaSchema>

export const DatasetCacheWarmUpResponseSingleSchema = Type.Object(
  {
    chart_id: Type.Optional(
      Type.Integer({ description: 'The ID of the chart the status belongs to' }),
    ),
    viz_error: Type.Optional(
      Type.String({ description: 'Error that occurred when warming cache for chart' }),
    ),
    viz_status: Type.Optional(
      Type.String({ description: 'Status of the underlying query for the viz' }),
    ),
  },
  { ref: 'DatasetCacheWarmUpResponseSingle' },
)

export type DatasetCacheWarmUpResponseSingle = Static<typeof DatasetCacheWarmUpResponseSingleSchema>

export const DatasetCacheWarmUpResponseSchemaSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Array(DatasetCacheWarmUpResponseSingleSchema, {
        description: "A list of each chart's warmup status and errors if any",
      }),
    ),
  },
  { ref: 'DatasetCacheWarmUpResponseSchema' },
)

export type DatasetCacheWarmUpResponseSchema = Static<typeof DatasetCacheWarmUpResponseSchemaSchema>

export const DatasetColumnsPutSchema = Type.Object(
  {
    advanced_data_type: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 255 }), Type.Null()]),
    ),
    certification_details: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    certified_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    column_name: Type.String({ minLength: 1, maxLength: 255 }),
    datetime_format: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 100 }), Type.Null()]),
    ),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expression: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filterable: Type.Optional(Type.Boolean()),
    groupby: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    is_active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    is_certified: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    is_dttm: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    partition_transform_is_monotonic: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    partition_value_transform: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 1024,
          description:
            "SQL expression containing a :value placeholder. Filters on this column are mirrored onto the dataset's partition column with the value passed through this transform.",
        }),
        Type.Null(),
      ]),
    ),
    python_date_format: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 255 }), Type.Null()]),
    ),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    verbose_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    warning_markdown: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DatasetColumnsPut' },
)

export type DatasetColumnsPut = Static<typeof DatasetColumnsPutSchema>

export const DatasetColumnsRestApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetColumnsRestApi.get' },
)

export type DatasetColumnsRestApiGet = Static<typeof DatasetColumnsRestApiGetSchema>

export const DatasetColumnsRestApiGetListSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetColumnsRestApi.get_list' },
)

export type DatasetColumnsRestApiGetList = Static<typeof DatasetColumnsRestApiGetListSchema>

export const DatasetColumnsRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetColumnsRestApi.post' },
)

export type DatasetColumnsRestApiPost = Static<typeof DatasetColumnsRestApiPostSchema>

export const DatasetColumnsRestApiPutSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetColumnsRestApi.put' },
)

export type DatasetColumnsRestApiPut = Static<typeof DatasetColumnsRestApiPutSchema>

export const DatasetDuplicateSchemaSchema = Type.Object(
  { base_model_id: Type.Integer(), table_name: Type.String({ minLength: 1, maxLength: 250 }) },
  { ref: 'DatasetDuplicateSchema' },
)

export type DatasetDuplicateSchema = Static<typeof DatasetDuplicateSchemaSchema>

export const DatasetMetricCurrencyPutSchema = Type.Object(
  {
    symbol: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    symbolPosition: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
  },
  { ref: 'DatasetMetricCurrencyPut' },
)

export type DatasetMetricCurrencyPut = Static<typeof DatasetMetricCurrencyPutSchema>

export const DatasetMetricRestApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetMetricRestApi.get' },
)

export type DatasetMetricRestApiGet = Static<typeof DatasetMetricRestApiGetSchema>

export const DatasetMetricRestApiGetListSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetMetricRestApi.get_list' },
)

export type DatasetMetricRestApiGetList = Static<typeof DatasetMetricRestApiGetListSchema>

export const DatasetMetricRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetMetricRestApi.post' },
)

export type DatasetMetricRestApiPost = Static<typeof DatasetMetricRestApiPostSchema>

export const DatasetMetricRestApiPutSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetMetricRestApi.put' },
)

export type DatasetMetricRestApiPut = Static<typeof DatasetMetricRestApiPutSchema>

export const DatasetMetricsPutSchema = Type.Object(
  {
    certification_details: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    certified_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    currency: Type.Optional(Type.Union([DatasetMetricCurrencyPutSchema, Type.Null()])),
    d3format: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 128 }), Type.Null()]),
    ),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expression: Type.String(),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    is_certified: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    metric_name: Type.String({ minLength: 1, maxLength: 255 }),
    metric_type: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 32 }), Type.Null()]),
    ),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    verbose_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    warning_markdown: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    warning_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DatasetMetricsPut' },
)

export type DatasetMetricsPut = Static<typeof DatasetMetricsPutSchema>

export const DatasetPurgeImpactObjectSchema = Type.Object(
  {
    archived: Type.Boolean(),
    name: Type.String(),
    url: Type.Union([Type.String(), Type.Null()]),
    uuid: Type.String({ format: 'uuid' }),
  },
  { ref: 'DatasetPurgeImpactObject' },
)

export type DatasetPurgeImpactObject = Static<typeof DatasetPurgeImpactObjectSchema>

export const DatasetPurgeImpactCollectionSchema = Type.Object(
  {
    count: Type.Integer({ minimum: 0 }),
    restricted_count: Type.Integer({ minimum: 0 }),
    result: Type.Array(DatasetPurgeImpactObjectSchema),
  },
  { ref: 'DatasetPurgeImpactCollection' },
)

export type DatasetPurgeImpactCollection = Static<typeof DatasetPurgeImpactCollectionSchema>

export const DatasetPurgeImpactSchemaSchema = Type.Object(
  {
    charts: DatasetPurgeImpactCollectionSchema,
    dashboards: DatasetPurgeImpactCollectionSchema,
    impact_token: Type.String(),
  },
  { ref: 'DatasetPurgeImpactSchema' },
)

export type DatasetPurgeImpactSchema = Static<typeof DatasetPurgeImpactSchemaSchema>

export const DatasetPurgeRequestSchemaSchema = Type.Object(
  { confirmed_impact_token: Type.String({ minLength: 1 }) },
  { ref: 'DatasetPurgeRequestSchema' },
)

export type DatasetPurgeRequestSchema = Static<typeof DatasetPurgeRequestSchemaSchema>

export const DatasetRelatedChartSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    slice_name: Type.Optional(Type.String()),
    viz_type: Type.Optional(Type.String()),
  },
  { ref: 'DatasetRelatedChart' },
)

export type DatasetRelatedChart = Static<typeof DatasetRelatedChartSchema>

export const DatasetRelatedChartsSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'Chart count' })),
    restricted_count: Type.Optional(
      Type.Integer({ description: 'Charts the current user cannot access' }),
    ),
    result: Type.Optional(
      Type.Array(DatasetRelatedChartSchema, { description: 'A list of dashboards' }),
    ),
  },
  { ref: 'DatasetRelatedCharts' },
)

export type DatasetRelatedCharts = Static<typeof DatasetRelatedChartsSchema>

export const DatasetRelatedDashboardSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    json_metadata: Type.Optional(Type.Object({})),
    slug: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
  },
  { ref: 'DatasetRelatedDashboard' },
)

export type DatasetRelatedDashboard = Static<typeof DatasetRelatedDashboardSchema>

export const DatasetRelatedDashboardsSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'Dashboard count' })),
    restricted_count: Type.Optional(
      Type.Integer({ description: 'Dashboards the current user cannot access' }),
    ),
    result: Type.Optional(
      Type.Array(DatasetRelatedDashboardSchema, { description: 'A list of dashboards' }),
    ),
  },
  { ref: 'DatasetRelatedDashboards' },
)

export type DatasetRelatedDashboards = Static<typeof DatasetRelatedDashboardsSchema>

export const DatasetRelatedObjectsResponseSchema = Type.Object(
  {
    charts: Type.Optional(DatasetRelatedChartsSchema),
    dashboards: Type.Optional(DatasetRelatedDashboardsSchema),
  },
  { ref: 'DatasetRelatedObjectsResponse' },
)

export type DatasetRelatedObjectsResponse = Static<typeof DatasetRelatedObjectsResponseSchema>

export const DatasetRestApiGetUser1Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'DatasetRestApi.get.User1' },
)

export type DatasetRestApiGetUser1 = Static<typeof DatasetRestApiGetUser1Schema>

export const DatasetRestApiGetTableColumnSchema = Type.Object(
  {
    advanced_data_type: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    certification_details: Type.Optional(Type.Any({ readOnly: true })),
    certified_by: Type.Optional(Type.Any({ readOnly: true })),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    column_name: Type.String({ maxLength: 255 }),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expression: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filterable: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    groupby: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    is_active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    is_certified: Type.Optional(Type.Any({ readOnly: true })),
    is_dttm: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    partition_transform_is_monotonic: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    partition_value_transform: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    python_date_format: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type_generic: Type.Optional(Type.Any({ readOnly: true })),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    verbose_name: Type.Optional(Type.Union([Type.String({ maxLength: 1024 }), Type.Null()])),
    warning_markdown: Type.Optional(Type.Any({ readOnly: true })),
  },
  { ref: 'DatasetRestApi.get.TableColumn' },
)

export type DatasetRestApiGetTableColumn = Static<typeof DatasetRestApiGetTableColumnSchema>

export const DatasetRestApiGetUserSchema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'DatasetRestApi.get.User' },
)

export type DatasetRestApiGetUser = Static<typeof DatasetRestApiGetUserSchema>

export const DatasetRestApiGetDatabaseSchema = Type.Object(
  {
    allow_multi_catalog: Type.Optional(Type.Any({ readOnly: true })),
    backend: Type.Optional(Type.Any({ readOnly: true })),
    database_name: Type.String({ maxLength: 250 }),
    id: Type.Optional(Type.Integer()),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'DatasetRestApi.get.Database' },
)

export type DatasetRestApiGetDatabase = Static<typeof DatasetRestApiGetDatabaseSchema>

export const DatasetRestApiGetSubjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'DatasetRestApi.get.Subject' },
)

export type DatasetRestApiGetSubject = Static<typeof DatasetRestApiGetSubjectSchema>

export const DatasetRestApiGetSqlMetricSchema = Type.Object(
  {
    certification_details: Type.Optional(Type.Any({ readOnly: true })),
    certified_by: Type.Optional(Type.Any({ readOnly: true })),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    currency: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    d3format: Type.Optional(Type.Union([Type.String({ maxLength: 128 }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expression: Type.String(),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    is_certified: Type.Optional(Type.Any({ readOnly: true })),
    metric_name: Type.String({ maxLength: 255 }),
    metric_type: Type.Optional(Type.Union([Type.String({ maxLength: 32 }), Type.Null()])),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    verbose_name: Type.Optional(Type.Union([Type.String({ maxLength: 1024 }), Type.Null()])),
    warning_markdown: Type.Optional(Type.Any({ readOnly: true })),
    warning_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DatasetRestApi.get.SqlMetric' },
)

export type DatasetRestApiGetSqlMetric = Static<typeof DatasetRestApiGetSqlMetricSchema>

export const DatasetRestApiGetSchema = Type.Object(
  {
    always_filter_main_dttm: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    cache_timeout: Type.Optional(Type.Any({ readOnly: true })),
    catalog: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    changed_by: Type.Optional(DatasetRestApiGetUser1Schema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    changed_on_humanized: Type.Optional(Type.Any({ readOnly: true })),
    column_formats: Type.Optional(Type.Any({ readOnly: true })),
    columns: Type.Array(DatasetRestApiGetTableColumnSchema),
    created_by: Type.Optional(DatasetRestApiGetUserSchema),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    created_on_humanized: Type.Optional(Type.Any({ readOnly: true })),
    currency_code_column: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    database: DatasetRestApiGetDatabaseSchema,
    datasource_name: Type.Optional(Type.Any({ readOnly: true })),
    datasource_type: Type.Optional(Type.Any({ readOnly: true })),
    default_endpoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    editors: Type.Optional(Type.Array(DatasetRestApiGetSubjectSchema)),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fetch_values_predicate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filter_select_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    folders: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    granularity_sqla: Type.Optional(Type.Any({ readOnly: true })),
    id: Type.Optional(Type.Integer()),
    is_managed_externally: Type.Optional(Type.Boolean()),
    is_sqllab_view: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    kind: Type.Optional(Type.Any({ readOnly: true })),
    main_dttm_col: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    metrics: Type.Array(DatasetRestApiGetSqlMetricSchema),
    name: Type.Optional(Type.Any({ readOnly: true })),
    normalize_columns: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    offset: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    order_by_choices: Type.Optional(Type.Any({ readOnly: true })),
    partition_column: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    partition_filter_mapping: Type.Optional(Type.Any({ readOnly: true })),
    partition_mapped_column: Type.Optional(
      Type.Union([Type.String({ maxLength: 250 }), Type.Null()]),
    ),
    partition_value_transform_default: Type.Optional(Type.Any({ readOnly: true })),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    select_star: Type.Optional(Type.Any({ readOnly: true })),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    supports_partition_filter_mapping: Type.Optional(Type.Any({ readOnly: true })),
    table_name: Type.String({ maxLength: 250 }),
    template_params: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    time_grain_sqla: Type.Optional(Type.Any({ readOnly: true })),
    uid: Type.Optional(Type.Any({ readOnly: true })),
    url: Type.Optional(Type.Any({ readOnly: true })),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    verbose_map: Type.Optional(Type.Any({ readOnly: true })),
  },
  { ref: 'DatasetRestApi.get' },
)

export type DatasetRestApiGet = Static<typeof DatasetRestApiGetSchema>

export const DatasetRestApiGetListUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'DatasetRestApi.get_list.User' },
)

export type DatasetRestApiGetListUser = Static<typeof DatasetRestApiGetListUserSchema>

export const DatasetRestApiGetListDatabaseSchema = Type.Object(
  {
    database_name: Type.String({ maxLength: 250 }),
    id: Type.Optional(Type.Integer()),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'DatasetRestApi.get_list.Database' },
)

export type DatasetRestApiGetListDatabase = Static<typeof DatasetRestApiGetListDatabaseSchema>

export const DatasetRestApiGetListSubjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'DatasetRestApi.get_list.Subject' },
)

export type DatasetRestApiGetListSubject = Static<typeof DatasetRestApiGetListSubjectSchema>

export const DatasetRestApiGetListSchema = Type.Object(
  {
    catalog: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    changed_by: Type.Optional(DatasetRestApiGetListUserSchema),
    changed_by_name: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_utc: Type.Optional(Type.Any({ readOnly: true })),
    database: DatasetRestApiGetListDatabaseSchema,
    datasource_type: Type.Optional(Type.Any({ readOnly: true })),
    default_endpoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    editors: Type.Optional(Type.Array(DatasetRestApiGetListSubjectSchema)),
    explore_url: Type.Optional(Type.Any({ readOnly: true })),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    kind: Type.Optional(Type.Any({ readOnly: true })),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    table_name: Type.String({ maxLength: 250 }),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'DatasetRestApi.get_list' },
)

export type DatasetRestApiGetList = Static<typeof DatasetRestApiGetListSchema>

export const DatasetRestApiPostSchema = Type.Object(
  {
    always_filter_main_dttm: Type.Optional(Type.Boolean({ default: false })),
    catalog: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 250 }), Type.Null()]),
    ),
    currency_code_column: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 250 }), Type.Null()]),
    ),
    database: Type.Integer(),
    editors: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({ description: 'Subject ID, not a user ID.' }),
          Type.Object(
            {
              id: Type.Integer({ minimum: 1 }),
              type: Type.Union([
                Type.Literal('user'),
                Type.Literal('role'),
                Type.Literal('group'),
                Type.Literal('subject'),
              ]),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    external_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_managed_externally: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    normalize_columns: Type.Optional(Type.Boolean({ default: false })),
    partition_column: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 250 }), Type.Null()]),
    ),
    partition_mapped_column: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 250 }), Type.Null()]),
    ),
    schema: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 250 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    table_name: Type.String({ minLength: 1, maxLength: 250 }),
    template_params: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'DatasetRestApi.post' },
)

export type DatasetRestApiPost = Static<typeof DatasetRestApiPostSchema>

export const FolderSchema = Type.Cyclic(
  {
    FolderSchema: Type.Object({
      children: Type.Optional(Type.Union([Type.Array(Type.Ref('FolderSchema')), Type.Null()])),
      description: Type.Optional(
        Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()]),
      ),
      name: Type.Optional(Type.String({ minLength: 1, maxLength: 250 })),
      type: Type.Optional(
        Type.Union([Type.Literal('metric'), Type.Literal('column'), Type.Literal('folder')]),
      ),
      uuid: Type.String({ format: 'uuid' }),
    }),
  },
  'FolderSchema',
  { ref: 'Folder' },
)

export type Folder = Static<typeof FolderSchema>

export const DatasetRestApiPutSchema = Type.Object(
  {
    always_filter_main_dttm: Type.Optional(Type.Boolean({ default: false })),
    cache_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    catalog: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 250 }), Type.Null()]),
    ),
    columns: Type.Optional(Type.Array(DatasetColumnsPutSchema)),
    currency_code_column: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 250 }), Type.Null()]),
    ),
    database_id: Type.Optional(Type.Integer()),
    default_endpoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    editors: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({ description: 'Subject ID, not a user ID.' }),
          Type.Object(
            {
              id: Type.Integer({ minimum: 1 }),
              type: Type.Union([
                Type.Literal('user'),
                Type.Literal('role'),
                Type.Literal('group'),
                Type.Literal('subject'),
              ]),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    external_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fetch_values_predicate: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()]),
    ),
    filter_select_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    folders: Type.Optional(Type.Array(FolderSchema)),
    is_managed_externally: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    is_sqllab_view: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    main_dttm_col: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metrics: Type.Optional(Type.Array(DatasetMetricsPutSchema)),
    normalize_columns: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    offset: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    partition_column: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 250 }), Type.Null()]),
    ),
    partition_mapped_column: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 250 }), Type.Null()]),
    ),
    schema: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    table_name: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 250 }), Type.Null()]),
    ),
    template_params: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'DatasetRestApi.put' },
)

export type DatasetRestApiPut = Static<typeof DatasetRestApiPutSchema>

export const DatasourceQueryOrderSchema = Type.Object(
  {
    column: Type.String({ description: 'Metric or dimension name to sort by.' }),
    descending: Type.Optional(
      Type.Boolean({ description: 'Sort this column descending.', default: true }),
    ),
  },
  { ref: 'DatasourceQueryOrder' },
)

export type DatasourceQueryOrder = Static<typeof DatasourceQueryOrderSchema>

export const DatasourceQuerySchemaSchema = Type.Object(
  {
    cache_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          description: 'Seconds to cache for; -1 disables caching.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    dimensions: Type.Optional(
      Type.Array(Type.Any(), { description: 'Dimension/column names to group by.' }),
    ),
    filters: Type.Optional(
      Type.Array(ChartDataFilterSchema, { description: 'Filters to apply, AND-ed together.' }),
    ),
    force: Type.Optional(Type.Boolean({ default: false })),
    limit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 50000,
          description: 'Rows to return. Also clamped server-side by ROW_LIMIT.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    metrics: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'Saved metric names, or ad-hoc metric objects (datasets only). See ChartDataAdhocMetricSchema.',
      }),
    ),
    offset: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Rows to skip, for pagination.', default: 0 }),
    ),
    order: Type.Optional(
      Type.Array(DatasourceQueryOrderSchema, {
        description: 'Ordering terms, applied in sequence. Each carries its own direction.',
      }),
    ),
    result_format: Type.Optional(
      Type.Union(
        [Type.Literal('csv'), Type.Literal('json'), Type.Literal('xlsx'), Type.Literal('arrow')],
        { description: "'json' (default) or 'arrow' for an Arrow IPC stream.", default: 'json' },
      ),
    ),
    semantic_selection_version: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Identity version from datasource metadata, after selecting its current metric and dimension IDs. Never infer legacy IDs.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    time_column: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Temporal column the time range applies to. Inferred from the datasource when omitted.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    time_grain: Type.Optional(
      Type.Union([
        Type.String({ description: "ISO 8601 duration, e.g. 'P1D' or 'PT1H'.", default: null }),
        Type.Null(),
      ]),
    ),
    time_range: Type.Optional(
      Type.Union([
        Type.String({
          description: "e.g. 'Last 30 days' or '2024-01-01 : 2024-12-31'.",
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    use_cache: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'DatasourceQuerySchema' },
)

export type DatasourceQuerySchema = Static<typeof DatasourceQuerySchemaSchema>

export const DistinctResultResponseSchema = Type.Object(
  { text: Type.Optional(Type.String({ description: 'The distinct item' })) },
  { ref: 'DistinctResultResponse' },
)

export type DistinctResultResponse = Static<typeof DistinctResultResponseSchema>

export const DistincResponseSchemaSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'The total number of distinct values' })),
    result: Type.Optional(Type.Array(DistinctResultResponseSchema)),
  },
  { ref: 'DistincResponseSchema' },
)

export type DistincResponseSchema = Static<typeof DistincResponseSchemaSchema>

export const EmbeddedDashboardConfigSchema = Type.Object(
  { allowed_domains: Type.Array(Type.String()) },
  { ref: 'EmbeddedDashboardConfig' },
)

export type EmbeddedDashboardConfig = Static<typeof EmbeddedDashboardConfigSchema>

export const User1Schema = Type.Object(
  {
    first_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    last_name: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'User1' },
)

export type User1 = Static<typeof User1Schema>

export const EmbeddedDashboardResponseSchemaSchema = Type.Object(
  {
    allowed_domains: Type.Optional(Type.Array(Type.String())),
    changed_by: Type.Optional(User1Schema),
    changed_on: Type.Optional(Type.String({ format: 'date-time' })),
    dashboard_id: Type.Optional(Type.String()),
    uuid: Type.Optional(Type.String()),
  },
  { ref: 'EmbeddedDashboardResponseSchema' },
)

export type EmbeddedDashboardResponseSchema = Static<typeof EmbeddedDashboardResponseSchemaSchema>

export const EmbeddedDashboardRestApiGetSchema = Type.Object(
  { uuid: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'EmbeddedDashboardRestApi.get' },
)

export type EmbeddedDashboardRestApiGet = Static<typeof EmbeddedDashboardRestApiGetSchema>

export const EmbeddedDashboardRestApiGetListSchema = Type.Object(
  { uuid: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'EmbeddedDashboardRestApi.get_list' },
)

export type EmbeddedDashboardRestApiGetList = Static<typeof EmbeddedDashboardRestApiGetListSchema>

export const EmbeddedDashboardRestApiPostSchema = Type.Object(
  { uuid: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'EmbeddedDashboardRestApi.post' },
)

export type EmbeddedDashboardRestApiPost = Static<typeof EmbeddedDashboardRestApiPostSchema>

export const EmbeddedDashboardRestApiPutSchema = Type.Object(
  { uuid: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'EmbeddedDashboardRestApi.put' },
)

export type EmbeddedDashboardRestApiPut = Static<typeof EmbeddedDashboardRestApiPutSchema>

export const EncryptedExtraHintSchemaSchema = Type.Object(
  {
    expired: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether the stored JWT has expired; null when expires_at is null',
        }),
        Type.Null(),
      ]),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When the stored JWT expires, from its exp claim, in UTC; null when the value is not a JWT with an exp claim',
        }),
        Type.Null(),
      ]),
    ),
    label: Type.String({ description: 'Human readable name of the masked field' }),
    path: Type.String({ description: 'JSONPath of the masked field' }),
    suffix: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Last characters of the stored value (of the base64 body for a PEM key), null when the value is too short to reveal any',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EncryptedExtraHintSchema' },
)

export type EncryptedExtraHintSchema = Static<typeof EncryptedExtraHintSchemaSchema>

export const EncryptedExtraHintsResponseSchemaSchema = Type.Object(
  { result: Type.Optional(Type.Array(EncryptedExtraHintSchemaSchema)) },
  { ref: 'EncryptedExtraHintsResponseSchema' },
)

export type EncryptedExtraHintsResponseSchema = Static<
  typeof EncryptedExtraHintsResponseSchemaSchema
>

export const EstimateQueryCostSchemaSchema = Type.Object(
  {
    catalog: Type.Optional(
      Type.Union([Type.String({ description: 'The database catalog' }), Type.Null()]),
    ),
    database_id: Type.Integer({ description: 'The database id' }),
    schema: Type.Optional(
      Type.Union([Type.String({ description: 'The database schema' }), Type.Null()]),
    ),
    sql: Type.String({ description: 'The SQL query to estimate' }),
    template_params: Type.Optional(
      Type.Object({}, { description: 'The SQL query template params' }),
    ),
  },
  { ref: 'EstimateQueryCostSchema' },
)

export type EstimateQueryCostSchema = Static<typeof EstimateQueryCostSchemaSchema>

export const ExecutePayloadSchemaSchema = Type.Object(
  {
    catalog: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ctas_method: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    database_id: Type.Integer(),
    expand_data: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    queryLimit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    runAsync: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    select_as_cta: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    sql: Type.String(),
    sql_editor_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tab: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    templateParams: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tmp_table_name: Type.Optional(
      Type.Union([Type.String({ pattern: '^([A-Za-z_][A-Za-z0-9_]*)?\\Z' }), Type.Null()]),
    ),
  },
  { ref: 'ExecutePayloadSchema' },
)

export type ExecutePayloadSchema = Static<typeof ExecutePayloadSchemaSchema>

export const SliceSchema = Type.Object(
  {
    cache_timeout: Type.Optional(
      Type.Integer({ description: 'Duration (in seconds) of the caching timeout for this chart.' }),
    ),
    certification_details: Type.Optional(
      Type.String({ description: 'Details of the certification.' }),
    ),
    certified_by: Type.Optional(
      Type.String({ description: 'Person or group that has certified this dashboard.' }),
    ),
    changed_on: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp of the last modification.' }),
    ),
    changed_on_humanized: Type.Optional(
      Type.String({ description: 'Timestamp of the last modification in human readable form.' }),
    ),
    datasource: Type.Optional(Type.String({ description: 'Datasource identifier.' })),
    description: Type.Optional(Type.String({ description: 'Slice description.' })),
    description_markeddown: Type.Optional(
      Type.String({ description: 'Sanitized HTML version of the chart description.' }),
    ),
    edit_url: Type.Optional(Type.String({ description: 'The URL for editing the slice.' })),
    editors: Type.Optional(Type.Array(SubjectResponseSchema, { description: 'List of editors' })),
    form_data: Type.Optional(
      Type.Object({}, { description: 'Form data associated with the slice.' }),
    ),
    is_managed_externally: Type.Optional(
      Type.Boolean({ description: 'If the chart is managed outside externally.' }),
    ),
    localized_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The slice name resolved for the viewer's locale (read-only). Falls back to slice_name when no translation applies.",
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    modified: Type.Optional(
      Type.String({ description: 'Last modification in human readable form.' }),
    ),
    query_context: Type.Optional(
      Type.Object({}, { description: 'The context associated with the query.' }),
    ),
    slice_id: Type.Optional(Type.Integer({ description: 'The slice ID.' })),
    slice_name: Type.Optional(Type.String({ description: 'The slice name.' })),
    slice_url: Type.Optional(Type.String({ description: 'The slice URL.' })),
  },
  { ref: 'Slice' },
)

export type Slice = Static<typeof SliceSchema>

export const ExploreContextSchemaSchema = Type.Object(
  {
    dataset: Type.Optional(DatasetSchema),
    form_data: Type.Optional(
      Type.Object(
        {},
        { description: "Form data from the Explore controls used to form the chart's data query." },
      ),
    ),
    message: Type.Optional(
      Type.String({ description: 'Any message related to the processed request.' }),
    ),
    slice: Type.Optional(SliceSchema),
  },
  { ref: 'ExploreContextSchema' },
)

export type ExploreContextSchema = Static<typeof ExploreContextSchemaSchema>

export const ExplorePermalinkStateSchemaSchema = Type.Object(
  {
    chartState: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Chart-level state for stateful tables (column filters, sorting, column order)',
          },
        ),
        Type.Null(),
      ]),
    ),
    formData: Type.Object({}, { description: 'Chart form data' }),
    urlParams: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([Type.Any({ description: 'URL Parameter key-value pair' }), Type.Null()]),
          { description: 'URL Parameters' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ExplorePermalinkStateSchema' },
)

export type ExplorePermalinkStateSchema = Static<typeof ExplorePermalinkStateSchemaSchema>

export const FormDataPostSchemaSchema = Type.Object(
  {
    chart_id: Type.Optional(Type.Integer({ description: 'The chart ID' })),
    datasource_id: Type.Integer({ description: 'The datasource ID' }),
    datasource_type: Type.Union(
      [
        Type.Literal('table'),
        Type.Literal('dataset'),
        Type.Literal('query'),
        Type.Literal('saved_query'),
        Type.Literal('view'),
        Type.Literal('semantic_view'),
      ],
      { description: 'The datasource type' },
    ),
    form_data: Type.String({ description: 'Any type of JSON supported text.' }),
  },
  { ref: 'FormDataPostSchema' },
)

export type FormDataPostSchema = Static<typeof FormDataPostSchemaSchema>

export const FormDataPutSchemaSchema = Type.Object(
  {
    chart_id: Type.Optional(Type.Integer({ description: 'The chart ID' })),
    datasource_id: Type.Integer({ description: 'The datasource ID' }),
    datasource_type: Type.Union(
      [
        Type.Literal('table'),
        Type.Literal('dataset'),
        Type.Literal('query'),
        Type.Literal('saved_query'),
        Type.Literal('view'),
        Type.Literal('semantic_view'),
      ],
      { description: 'The datasource type' },
    ),
    form_data: Type.String({ description: 'Any type of JSON supported text.' }),
  },
  { ref: 'FormDataPutSchema' },
)

export type FormDataPutSchema = Static<typeof FormDataPutSchemaSchema>

export const FormatQueryPayloadSchemaSchema = Type.Object(
  {
    database_id: Type.Optional(
      Type.Union([Type.Integer({ description: 'The database id' }), Type.Null()]),
    ),
    engine: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sql: Type.String(),
    template_params: Type.Optional(
      Type.Union([
        Type.String({ description: 'The SQL query template params as JSON string' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FormatQueryPayloadSchema' },
)

export type FormatQueryPayloadSchema = Static<typeof FormatQueryPayloadSchemaSchema>

export const GetFavStarIdsSchemaSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Array(ChartFavStarResponseResultSchema, {
        description: 'A list of results for each corresponding chart in the request',
      }),
    ),
  },
  { ref: 'GetFavStarIdsSchema' },
)

export type GetFavStarIdsSchema = Static<typeof GetFavStarIdsSchemaSchema>

export const GetOrCreateDatasetSchemaSchema = Type.Object(
  {
    always_filter_main_dttm: Type.Optional(Type.Boolean({ default: false })),
    catalog: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 250,
          description: 'The catalog the table belongs to',
        }),
        Type.Null(),
      ]),
    ),
    database_id: Type.Integer({ description: 'ID of database table belongs to' }),
    normalize_columns: Type.Optional(Type.Boolean({ default: false })),
    schema: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 250,
          description: 'The schema the table belongs to',
        }),
        Type.Null(),
      ]),
    ),
    table_name: Type.String({ description: 'Name of table' }),
    template_params: Type.Optional(Type.String({ description: 'Template params for the table' })),
  },
  { ref: 'GetOrCreateDatasetSchema' },
)

export type GetOrCreateDatasetSchema = Static<typeof GetOrCreateDatasetSchemaSchema>

export const GroupPostSchemaSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 512, description: 'Group description' }),
        Type.Null(),
      ]),
    ),
    label: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 150, description: 'Group label' }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100, description: 'Group name' }),
    roles: Type.Optional(Type.Array(Type.Integer(), { description: 'Group roles' })),
    users: Type.Optional(Type.Array(Type.Integer(), { description: 'Group users' })),
  },
  { ref: 'GroupPostSchema' },
)

export type GroupPostSchema = Static<typeof GroupPostSchemaSchema>

export const GroupPutSchemaSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 512, description: 'Group description' }),
        Type.Null(),
      ]),
    ),
    label: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 150, description: 'Group label' }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 100, description: 'Group name' })),
    roles: Type.Optional(Type.Array(Type.Integer(), { description: 'Group roles' })),
    users: Type.Optional(Type.Array(Type.Integer(), { description: 'Group users' })),
  },
  { ref: 'GroupPutSchema' },
)

export type GroupPutSchema = Static<typeof GroupPutSchemaSchema>

export const ResourceSchema = Type.Object(
  { id: Type.String(), type: Type.Literal('dashboard') },
  { ref: 'Resource' },
)

export type Resource = Static<typeof ResourceSchema>

export const RlsRuleSchema = Type.Object(
  { clause: Type.String(), dataset: Type.Optional(Type.Integer({ minimum: 1 })) },
  { ref: 'RlsRule', additionalProperties: false },
)

export type RlsRule = Static<typeof RlsRuleSchema>

export const User2Schema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Union([Type.Any(), Type.Null()])), Type.Null()]),
    ),
    first_name: Type.Optional(Type.String()),
    last_name: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'User2' },
)

export type User2 = Static<typeof User2Schema>

export const GuestTokenCreateSchema = Type.Object(
  {
    datasets: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            'Optional allowlist of dataset IDs the guest may access. When omitted all datasets linked to the embedded dashboard are accessible, preserving the default behaviour.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    resources: Type.Array(ResourceSchema),
    rls: Type.Array(RlsRuleSchema),
    user: Type.Optional(User2Schema),
  },
  { ref: 'GuestTokenCreate' },
)

export type GuestTokenCreate = Static<typeof GuestTokenCreateSchema>

export const LogRestApiGetUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    last_name: Type.String({ maxLength: 64 }),
    username: Type.String({ maxLength: 128 }),
  },
  { ref: 'LogRestApi.get.User' },
)

export type LogRestApiGetUser = Static<typeof LogRestApiGetUserSchema>

export const LogRestApiGetSchema = Type.Object(
  {
    action: Type.Optional(Type.Union([Type.String({ maxLength: 512 }), Type.Null()])),
    canvas_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dashboard_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    duration_ms: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    referrer: Type.Optional(Type.Union([Type.String({ maxLength: 1024 }), Type.Null()])),
    slice_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    user: Type.Optional(LogRestApiGetUserSchema),
    user_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
  },
  { ref: 'LogRestApi.get' },
)

export type LogRestApiGet = Static<typeof LogRestApiGetSchema>

export const LogRestApiGetListUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    last_name: Type.String({ maxLength: 64 }),
    username: Type.String({ maxLength: 128 }),
  },
  { ref: 'LogRestApi.get_list.User' },
)

export type LogRestApiGetListUser = Static<typeof LogRestApiGetListUserSchema>

export const LogRestApiGetListSchema = Type.Object(
  {
    action: Type.Optional(Type.Union([Type.String({ maxLength: 512 }), Type.Null()])),
    canvas_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dashboard_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    duration_ms: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    referrer: Type.Optional(Type.Union([Type.String({ maxLength: 1024 }), Type.Null()])),
    slice_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    user: Type.Optional(LogRestApiGetListUserSchema),
    user_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
  },
  { ref: 'LogRestApi.get_list' },
)

export type LogRestApiGetList = Static<typeof LogRestApiGetListSchema>

export const LogRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'LogRestApi.post' },
)

export type LogRestApiPost = Static<typeof LogRestApiPostSchema>

export const LogRestApiPutSchema = Type.Object(
  {
    action: Type.Optional(Type.Union([Type.String({ maxLength: 512 }), Type.Null()])),
    dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    user: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
  },
  { ref: 'LogRestApi.put' },
)

export type LogRestApiPut = Static<typeof LogRestApiPutSchema>

export const PartitionMappingPreviewSchemaSchema = Type.Object(
  {
    is_monotonic: Type.Optional(
      Type.Boolean({
        description:
          'Whether the owner has declared the transform order-preserving. Range operators only mirror when they have.',
        default: false,
      }),
    ),
    mapped_column: Type.String({
      minLength: 1,
      maxLength: 250,
      description: 'Column whose filters would be mirrored',
    }),
    operator: Type.Optional(
      Type.Union(
        [
          Type.Literal('<'),
          Type.Literal('<='),
          Type.Literal('=='),
          Type.Literal('>'),
          Type.Literal('>='),
          Type.Literal('IN'),
        ],
        {
          description:
            'Filter operator being mirrored. Only operators the preview can construct are accepted: TEMPORAL_RANGE is mirrored by the query path as two bounds decomposed from a since/until pair, which this request has no way to express.',
          default: '==',
        },
      ),
    ),
    partition_column: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 250,
          description:
            'Candidate partition column. The editor previews a mapping before it is saved, so this overrides the stored value; omitted, the stored one is used.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    sample_values: Type.Array(Type.String({ minLength: 1, maxLength: 250 }), {
      minItems: 1,
      maxItems: 50,
      description:
        'Values to evaluate the transform at. A comparison operator takes one; IN takes the whole list.',
    }),
    validation_partition_values: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ pattern: '^-?[0-9]{1,19}$' }), {
          minItems: 1,
          maxItems: 3,
          description: 'One to three existing integer partition keys for explicit data validation',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    value_transform: Type.Union([
      Type.String({
        minLength: 1,
        maxLength: 1024,
        description: 'SQL expression containing a :value placeholder',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'PartitionMappingPreviewSchema' },
)

export type PartitionMappingPreviewSchema = Static<typeof PartitionMappingPreviewSchemaSchema>

export const PasswordRecoveryRequestSchemaSchema = Type.Object(
  { email: Type.String({ format: 'email', minLength: 1, maxLength: 320 }) },
  { ref: 'PasswordRecoveryRequestSchema' },
)

export type PasswordRecoveryRequestSchema = Static<typeof PasswordRecoveryRequestSchemaSchema>

export const PasswordRecoveryResetSchemaSchema = Type.Object(
  { password: Type.String({ minLength: 1 }), token: Type.String({ minLength: 1, maxLength: 256 }) },
  { ref: 'PasswordRecoveryResetSchema' },
)

export type PasswordRecoveryResetSchema = Static<typeof PasswordRecoveryResetSchemaSchema>

export const PermissionApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.String({ maxLength: 100 }) },
  { ref: 'PermissionApi.get' },
)

export type PermissionApiGet = Static<typeof PermissionApiGetSchema>

export const PermissionApiGetListSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.String({ maxLength: 100 }) },
  { ref: 'PermissionApi.get_list' },
)

export type PermissionApiGetList = Static<typeof PermissionApiGetListSchema>

export const PermissionApiPostSchema = Type.Object(
  { name: Type.String({ maxLength: 100 }) },
  { ref: 'PermissionApi.post' },
)

export type PermissionApiPost = Static<typeof PermissionApiPostSchema>

export const PermissionApiPutSchema = Type.Object(
  { name: Type.String({ maxLength: 100 }) },
  { ref: 'PermissionApi.put' },
)

export type PermissionApiPut = Static<typeof PermissionApiPutSchema>

export const QueryResultSchema = Type.Object(
  {
    changed_on: Type.Optional(Type.String({ format: 'date-time' })),
    ctas: Type.Optional(Type.Boolean()),
    db: Type.Optional(Type.String()),
    dbId: Type.Optional(Type.Integer()),
    endDttm: Type.Optional(Type.Number()),
    errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    executedSql: Type.Optional(Type.String()),
    extra: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    limit: Type.Optional(Type.Integer()),
    limitingFactor: Type.Optional(Type.String()),
    progress: Type.Optional(Type.Integer()),
    queryId: Type.Optional(Type.Integer()),
    resultsKey: Type.Optional(Type.String()),
    rows: Type.Optional(Type.Integer()),
    schema: Type.Optional(Type.String()),
    serverId: Type.Optional(Type.Integer()),
    sql: Type.Optional(Type.String()),
    sqlEditorId: Type.Optional(Type.String()),
    startDttm: Type.Optional(Type.Number()),
    state: Type.Optional(Type.String()),
    tab: Type.Optional(Type.String()),
    tempSchema: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tempTable: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    trackingUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    user: Type.Optional(Type.String()),
    userId: Type.Optional(Type.Integer()),
  },
  { ref: 'QueryResult' },
)

export type QueryResult = Static<typeof QueryResultSchema>

export const QueryExecutionResponseSchemaSchema = Type.Object(
  {
    columns: Type.Optional(Type.Array(Type.Object({}))),
    data: Type.Optional(Type.Array(Type.Object({}))),
    expanded_columns: Type.Optional(Type.Array(Type.Object({}))),
    query: Type.Optional(QueryResultSchema),
    query_id: Type.Optional(Type.Integer()),
    selected_columns: Type.Optional(Type.Array(Type.Object({}))),
    status: Type.Optional(Type.String()),
  },
  { ref: 'QueryExecutionResponseSchema' },
)

export type QueryExecutionResponseSchema = Static<typeof QueryExecutionResponseSchemaSchema>

export const QueryRestApiGetDatabaseSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'QueryRestApi.get.Database' },
)

export type QueryRestApiGetDatabase = Static<typeof QueryRestApiGetDatabaseSchema>

export const QueryRestApiGetSchema = Type.Object(
  {
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    client_id: Type.String({ maxLength: 11 }),
    database: QueryRestApiGetDatabaseSchema,
    end_result_backend_time: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    end_time: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    error_message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    executed_sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    progress: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    results_key: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
    rows: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    select_as_cta: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    select_as_cta_used: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    select_sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sql_editor_id: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    start_running_time: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    start_time: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.String({ maxLength: 16 }), Type.Null()])),
    tab_name: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    tmp_schema_name: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    tmp_table_name: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    tracking_url: Type.Optional(Type.Any({ readOnly: true })),
  },
  { ref: 'QueryRestApi.get' },
)

export type QueryRestApiGet = Static<typeof QueryRestApiGetSchema>

export const QueryRestApiGetListSchema = Type.Object(
  {
    changed_on: Type.Optional(Type.String({ format: 'date-time' })),
    database: Type.Optional(Database1Schema),
    end_time: Type.Optional(Type.Number()),
    executed_sql: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    rows: Type.Optional(Type.Integer()),
    schema: Type.Optional(Type.String()),
    sql: Type.Optional(Type.String()),
    sql_tables: Type.Optional(Type.Any({ readOnly: true })),
    start_running_time: Type.Optional(Type.Number()),
    start_time: Type.Optional(Type.Number()),
    status: Type.Optional(Type.String()),
    tab_name: Type.Optional(Type.String()),
    tmp_table_name: Type.Optional(Type.String()),
    tracking_url: Type.Optional(Type.String()),
    user: Type.Optional(UserSchema),
  },
  { ref: 'QueryRestApi.get_list' },
)

export type QueryRestApiGetList = Static<typeof QueryRestApiGetListSchema>

export const QueryRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'QueryRestApi.post' },
)

export type QueryRestApiPost = Static<typeof QueryRestApiPostSchema>

export const QueryRestApiPutSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'QueryRestApi.put' },
)

export type QueryRestApiPut = Static<typeof QueryRestApiPutSchema>

export const TablesSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    schema: Type.Optional(Type.String()),
    table_name: Type.Optional(Type.String()),
  },
  { ref: 'Tables' },
)

export type Tables = Static<typeof TablesSchema>

export const RLSRestApiGetSchema = Type.Object(
  {
    clause: Type.Optional(Type.String({ description: 'clause_description' })),
    description: Type.Optional(Type.String({ description: 'description_description' })),
    filter_type: Type.Optional(
      Type.Union([Type.Literal('Regular'), Type.Literal('Base')], {
        description: 'filter_type_description',
      }),
    ),
    group_key: Type.Optional(Type.String({ description: 'group_key_description' })),
    id: Type.Optional(Type.Integer({ description: 'id_description' })),
    name: Type.Optional(Type.String({ description: 'name_description' })),
    subjects: Type.Optional(Type.Array(SubjectResponseSchema)),
    tables: Type.Optional(Type.Array(TablesSchema)),
  },
  { ref: 'RLSRestApi.get' },
)

export type RLSRestApiGet = Static<typeof RLSRestApiGetSchema>

export const RLSRestApiGetListSchema = Type.Object(
  {
    changed_by: Type.Optional(UserSchema),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    clause: Type.Optional(Type.String({ description: 'clause_description' })),
    description: Type.Optional(Type.String({ description: 'description_description' })),
    filter_type: Type.Optional(
      Type.Union([Type.Literal('Regular'), Type.Literal('Base')], {
        description: 'filter_type_description',
      }),
    ),
    group_key: Type.Optional(Type.String({ description: 'group_key_description' })),
    id: Type.Optional(Type.Integer({ description: 'id_description' })),
    name: Type.Optional(Type.String({ description: 'name_description' })),
    subjects: Type.Optional(Type.Array(SubjectResponseSchema)),
    tables: Type.Optional(Type.Array(TablesSchema)),
  },
  { ref: 'RLSRestApi.get_list' },
)

export type RLSRestApiGetList = Static<typeof RLSRestApiGetListSchema>

export const RLSRestApiPostSchema = Type.Object(
  {
    clause: Type.String({ description: 'clause_description' }),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'description_description' }), Type.Null()]),
    ),
    filter_type: Type.Union([Type.Literal('Regular'), Type.Literal('Base')], {
      description: 'filter_type_description',
    }),
    group_key: Type.Optional(
      Type.Union([Type.String({ description: 'group_key_description' }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 255, description: 'name_description' }),
    subjects: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
      }),
    ),
    tables: Type.Array(Type.Integer(), { minItems: 1, description: 'tables_description' }),
  },
  { ref: 'RLSRestApi.post' },
)

export type RLSRestApiPost = Static<typeof RLSRestApiPostSchema>

export const RLSRestApiPutSchema = Type.Object(
  {
    clause: Type.Optional(Type.String({ description: 'clause_description' })),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'description_description' }), Type.Null()]),
    ),
    filter_type: Type.Optional(
      Type.Union([Type.Literal('Regular'), Type.Literal('Base')], {
        description: 'filter_type_description',
      }),
    ),
    group_key: Type.Optional(
      Type.Union([Type.String({ description: 'group_key_description' }), Type.Null()]),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'name_description' }),
    ),
    subjects: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
      }),
    ),
    tables: Type.Optional(
      Type.Array(Type.Integer(), { minItems: 1, description: 'tables_description' }),
    ),
  },
  { ref: 'RLSRestApi.put' },
)

export type RLSRestApiPut = Static<typeof RLSRestApiPutSchema>

export const RecentActivitySchema = Type.Object(
  {
    action: Type.Optional(Type.String({ description: 'Action taken describing type of activity' })),
    item_title: Type.Optional(Type.String({ description: 'Title of item' })),
    item_type: Type.Optional(Type.String({ description: 'Type of item, e.g. slice or dashboard' })),
    item_url: Type.Optional(Type.String({ description: 'URL to item' })),
    time: Type.Optional(Type.Number({ description: 'Time of activity, in epoch milliseconds' })),
    time_delta_humanized: Type.Optional(
      Type.String({
        description: 'Human-readable description of how long ago activity took place.',
      }),
    ),
  },
  { ref: 'RecentActivity' },
)

export type RecentActivity = Static<typeof RecentActivitySchema>

export const RecentActivityResponseSchemaSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Array(RecentActivitySchema, { description: 'A list of recent activity objects' }),
    ),
  },
  { ref: 'RecentActivityResponseSchema' },
)

export type RecentActivityResponseSchema = Static<typeof RecentActivityResponseSchemaSchema>

export const RecentActivitySchemaSchema = Type.Object(
  {
    action: Type.Optional(Type.String({ description: 'Action taken describing type of activity' })),
    item_title: Type.Optional(Type.String({ description: 'Title of item' })),
    item_type: Type.Optional(Type.String({ description: 'Type of item, e.g. slice or dashboard' })),
    item_url: Type.Optional(Type.String({ description: 'URL to item' })),
    time: Type.Optional(Type.Number({ description: 'Time of activity, in epoch milliseconds' })),
    time_delta_humanized: Type.Optional(
      Type.String({
        description: 'Human-readable description of how long ago activity took place.',
      }),
    ),
  },
  { ref: 'RecentActivitySchema' },
)

export type RecentActivitySchema = Static<typeof RecentActivitySchemaSchema>

export const RelatedResultResponseSchema = Type.Object(
  {
    extra: Type.Optional(Type.Object({}, { description: 'The extra metadata for related item' })),
    text: Type.Optional(Type.String({ description: 'The related item string representation' })),
    value: Type.Optional(Type.Integer({ description: 'The related item identifier' })),
  },
  { ref: 'RelatedResultResponse' },
)

export type RelatedResultResponse = Static<typeof RelatedResultResponseSchema>

export const RelatedResponseSchemaSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'The total number of related values' })),
    result: Type.Optional(Type.Array(RelatedResultResponseSchema)),
  },
  { ref: 'RelatedResponseSchema' },
)

export type RelatedResponseSchema = Static<typeof RelatedResponseSchemaSchema>

export const ReportConfigImpactedSchemaSchema = Type.Object(
  {
    detail: Type.Optional(Type.String({ description: 'The offending e-mail address or crontab' })),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    reason: Type.Optional(Type.String({ description: "Either 'recipient' or 'frequency'" })),
    type: Type.Optional(Type.String()),
  },
  { ref: 'ReportConfigImpactedSchema' },
)

export type ReportConfigImpactedSchema = Static<typeof ReportConfigImpactedSchemaSchema>

export const ReportConfigurationSchemaSchema = Type.Object(
  {
    alert_minimum_interval: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Minimum interval between alert executions, in seconds. Values below 120 do not restrict schedules. Falls back to ALERT_MINIMUM_INTERVAL only before this setting has been saved.',
          examples: [3600],
        }),
        Type.Null(),
      ]),
    ),
    alerts_attach_reports: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether alerts deliver their attachment (screenshot, PDF, CSV or XLSX). When disabled, alerts only send the message and link. Falls back to the FF until a row has first been saved.',
        }),
        Type.Null(),
      ]),
    ),
    allowed_email_domains: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'E-mail domains accepted as recipients. An empty list allows any domain.',
          examples: [['example.com', 'superset.com']],
        }),
        Type.Null(),
      ]),
    ),
    date_format_in_email_subject: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Render strftime date placeholders in email subjects. Falls back to the DATE_FORMAT_IN_EMAIL_SUBJECT FF until first saved.',
        }),
        Type.Null(),
      ]),
    ),
    limit_recipients_to_users: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When enabled, only e-mail addresses of existing active users are accepted as recipients.',
        }),
        Type.Null(),
      ]),
    ),
    report_minimum_interval: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Minimum interval between report executions, in seconds. Values below 120 do not restrict schedules. Falls back to REPORT_MINIMUM_INTERVAL only before this setting has been saved.',
          examples: [3600],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ReportConfigurationSchema' },
)

export type ReportConfigurationSchema = Static<typeof ReportConfigurationSchemaSchema>

export const ReportExecutionLogRestApiGetSchema = Type.Object(
  {
    end_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    error_message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    scheduled_dttm: Type.String({ format: 'date-time' }),
    start_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    state: Type.String({ maxLength: 50 }),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    value_row_json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ReportExecutionLogRestApi.get' },
)

export type ReportExecutionLogRestApiGet = Static<typeof ReportExecutionLogRestApiGetSchema>

export const ReportExecutionLogRestApiGetListSchema = Type.Object(
  {
    end_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    error_message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    scheduled_dttm: Type.String({ format: 'date-time' }),
    start_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    state: Type.String({ maxLength: 50 }),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    value_row_json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ReportExecutionLogRestApi.get_list' },
)

export type ReportExecutionLogRestApiGetList = Static<typeof ReportExecutionLogRestApiGetListSchema>

export const ReportExecutionLogRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'ReportExecutionLogRestApi.post' },
)

export type ReportExecutionLogRestApiPost = Static<typeof ReportExecutionLogRestApiPostSchema>

export const ReportExecutionLogRestApiPutSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'ReportExecutionLogRestApi.put' },
)

export type ReportExecutionLogRestApiPut = Static<typeof ReportExecutionLogRestApiPutSchema>

export const ReportRecipientConfigJSONSchema = Type.Object(
  {
    bccTarget: Type.Optional(Type.String()),
    ccTarget: Type.Optional(Type.String()),
    target: Type.Optional(Type.String()),
  },
  { ref: 'ReportRecipientConfigJSON' },
)

export type ReportRecipientConfigJSON = Static<typeof ReportRecipientConfigJSONSchema>

export const ReportRecipientSchema = Type.Object(
  {
    recipient_config_json: Type.Optional(ReportRecipientConfigJSONSchema),
    type: Type.Union(
      [
        Type.Literal('Email'),
        Type.Literal('Slack'),
        Type.Literal('SlackV2'),
        Type.Literal('Webhook'),
        Type.Literal('Teams'),
      ],
      { description: 'The recipient type, check spec for valid options' },
    ),
  },
  { ref: 'ReportRecipient' },
)

export type ReportRecipient = Static<typeof ReportRecipientSchema>

export const ReportScheduleRestApiGetSliceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    slice_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    viz_type: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'ReportScheduleRestApi.get.Slice' },
)

export type ReportScheduleRestApiGetSlice = Static<typeof ReportScheduleRestApiGetSliceSchema>

export const ReportScheduleRestApiGetDashboardSchema = Type.Object(
  {
    dashboard_title: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'ReportScheduleRestApi.get.Dashboard' },
)

export type ReportScheduleRestApiGetDashboard = Static<
  typeof ReportScheduleRestApiGetDashboardSchema
>

export const ReportScheduleRestApiGetDatabaseSchema = Type.Object(
  { database_name: Type.String({ maxLength: 250 }), id: Type.Optional(Type.Integer()) },
  { ref: 'ReportScheduleRestApi.get.Database' },
)

export type ReportScheduleRestApiGetDatabase = Static<typeof ReportScheduleRestApiGetDatabaseSchema>

export const ReportScheduleRestApiGetSubjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'ReportScheduleRestApi.get.Subject' },
)

export type ReportScheduleRestApiGetSubject = Static<typeof ReportScheduleRestApiGetSubjectSchema>

export const ReportScheduleRestApiGetReportRecipientsSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    recipient_config_json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.String({ maxLength: 50 }),
  },
  { ref: 'ReportScheduleRestApi.get.ReportRecipients' },
)

export type ReportScheduleRestApiGetReportRecipients = Static<
  typeof ReportScheduleRestApiGetReportRecipientsSchema
>

export const ReportScheduleRestApiGetUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'ReportScheduleRestApi.get.User' },
)

export type ReportScheduleRestApiGetUser = Static<typeof ReportScheduleRestApiGetUserSchema>

export const ReportScheduleRestApiGetUser1Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'ReportScheduleRestApi.get.User1' },
)

export type ReportScheduleRestApiGetUser1 = Static<typeof ReportScheduleRestApiGetUser1Schema>

export const ReportScheduleRestApiGetSchema = Type.Object(
  {
    active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    chart: Type.Optional(ReportScheduleRestApiGetSliceSchema),
    context_markdown: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    creation_method: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    crontab: Type.String({ maxLength: 1000 }),
    custom_width: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dashboard: Type.Optional(ReportScheduleRestApiGetDashboardSchema),
    database: Type.Optional(ReportScheduleRestApiGetDatabaseSchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    editors: Type.Optional(Type.Array(ReportScheduleRestApiGetSubjectSchema)),
    email_subject: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    extra: Type.Optional(Type.Any({ readOnly: true })),
    force_screenshot: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    grace_period: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    include_cta: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    last_eval_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    last_state: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
    last_value: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_value_row_json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    log_retention: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({ maxLength: 150 }),
    recipients: Type.Array(ReportScheduleRestApiGetReportRecipientsSchema),
    report_format: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
    retry_max_attempts: Type.Optional(Type.Integer()),
    retry_notify_owners: Type.Optional(Type.Boolean()),
    retry_notify_recipients: Type.Optional(Type.Boolean()),
    retry_on_failure: Type.Optional(Type.Boolean()),
    run_alert_query_as: Type.Optional(ReportScheduleRestApiGetUserSchema),
    run_alert_query_as_type: Type.Optional(
      Type.Union([Type.String({ maxLength: 50 }), Type.Null()]),
    ),
    run_as: Type.Optional(ReportScheduleRestApiGetUser1Schema),
    run_as_type: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
    send_failed_reports: Type.Optional(Type.Boolean()),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezone: Type.Optional(Type.String({ maxLength: 100 })),
    type: Type.String({ maxLength: 50 }),
    validator_config_json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    validator_type: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    working_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ReportScheduleRestApi.get' },
)

export type ReportScheduleRestApiGet = Static<typeof ReportScheduleRestApiGetSchema>

export const ReportScheduleRestApiGetListUserSchema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'ReportScheduleRestApi.get_list.User' },
)

export type ReportScheduleRestApiGetListUser = Static<typeof ReportScheduleRestApiGetListUserSchema>

export const ReportScheduleRestApiGetListUser1Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'ReportScheduleRestApi.get_list.User1' },
)

export type ReportScheduleRestApiGetListUser1 = Static<
  typeof ReportScheduleRestApiGetListUser1Schema
>

export const ReportScheduleRestApiGetListSubjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'ReportScheduleRestApi.get_list.Subject' },
)

export type ReportScheduleRestApiGetListSubject = Static<
  typeof ReportScheduleRestApiGetListSubjectSchema
>

export const ReportScheduleRestApiGetListReportRecipientsSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), type: Type.String({ maxLength: 50 }) },
  { ref: 'ReportScheduleRestApi.get_list.ReportRecipients' },
)

export type ReportScheduleRestApiGetListReportRecipients = Static<
  typeof ReportScheduleRestApiGetListReportRecipientsSchema
>

export const ReportScheduleRestApiGetListUser2Schema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'ReportScheduleRestApi.get_list.User2' },
)

export type ReportScheduleRestApiGetListUser2 = Static<
  typeof ReportScheduleRestApiGetListUser2Schema
>

export const ReportScheduleRestApiGetListSchema = Type.Object(
  {
    active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    changed_by: Type.Optional(ReportScheduleRestApiGetListUserSchema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    chart_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
    created_by: Type.Optional(ReportScheduleRestApiGetListUser1Schema),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    creation_method: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    crontab: Type.String({ maxLength: 1000 }),
    crontab_humanized: Type.Optional(Type.Any({ readOnly: true })),
    dashboard_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    editors: Type.Optional(Type.Array(ReportScheduleRestApiGetListSubjectSchema)),
    extra: Type.Optional(Type.Any({ readOnly: true })),
    id: Type.Optional(Type.Integer()),
    last_eval_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    last_state: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
    name: Type.String({ maxLength: 150 }),
    recipients: Type.Array(ReportScheduleRestApiGetListReportRecipientsSchema),
    report_format: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
    retry_max_attempts: Type.Optional(Type.Integer()),
    retry_notify_owners: Type.Optional(Type.Boolean()),
    retry_notify_recipients: Type.Optional(Type.Boolean()),
    retry_on_failure: Type.Optional(Type.Boolean()),
    run_as: Type.Optional(ReportScheduleRestApiGetListUser2Schema),
    run_as_type: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
    send_failed_reports: Type.Optional(Type.Boolean()),
    timezone: Type.Optional(Type.String({ maxLength: 100 })),
    type: Type.String({ maxLength: 50 }),
  },
  { ref: 'ReportScheduleRestApi.get_list' },
)

export type ReportScheduleRestApiGetList = Static<typeof ReportScheduleRestApiGetListSchema>

export const ValidatorConfigJSONSchema = Type.Object(
  {
    op: Type.Optional(
      Type.Union(
        [
          Type.Literal('<'),
          Type.Literal('<='),
          Type.Literal('>'),
          Type.Literal('>='),
          Type.Literal('=='),
          Type.Literal('!='),
        ],
        { description: 'The operation to compare with a threshold to apply to the SQL output\n' },
      ),
    ),
    threshold: Type.Optional(Type.Number()),
  },
  { ref: 'ValidatorConfigJSON' },
)

export type ValidatorConfigJSON = Static<typeof ValidatorConfigJSONSchema>

export const ReportScheduleRestApiPostSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    chart: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    context_markdown: Type.Optional(
      Type.Union([Type.String({ description: 'Markdown description' }), Type.Null()]),
    ),
    creation_method: Type.Optional(
      Type.Union(
        [Type.Literal('charts'), Type.Literal('dashboards'), Type.Literal('alerts_reports')],
        {
          description:
            'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
        },
      ),
    ),
    crontab: Type.String({
      minLength: 1,
      maxLength: 1000,
      description:
        'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
      examples: ['*/5 * * * *'],
    }),
    custom_width: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Custom width of the screenshot in pixels', examples: [1000] }),
        Type.Null(),
      ]),
    ),
    dashboard: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    database: Type.Optional(Type.Integer()),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Use a nice description to give context to this Alert/Report',
          examples: ['Daily sales dashboard to marketing'],
        }),
        Type.Null(),
      ]),
    ),
    editors: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Integer({ description: 'Subject ID, not a user ID.' }),
            Type.Object(
              {
                id: Type.Integer({ minimum: 1 }),
                type: Type.Union([
                  Type.Literal('user'),
                  Type.Literal('role'),
                  Type.Literal('group'),
                  Type.Literal('subject'),
                ]),
              },
              { additionalProperties: false },
            ),
          ],
          {
            description: 'Subject IDs or explicit principal references that can alter the report.',
          },
        ),
      ),
    ),
    email_subject: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The report schedule subject line',
          examples: ['[Report]  Report name: Dashboard or chart name'],
        }),
        Type.Null(),
      ]),
    ),
    extra: Type.Optional(Type.Object({})),
    force_screenshot: Type.Optional(Type.Boolean()),
    grace_period: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
        examples: [14400],
      }),
    ),
    include_cta: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
        }),
        Type.Null(),
      ]),
    ),
    log_retention: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'How long to keep the logs around for this report (in days)',
        examples: [90],
      }),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 150,
      description: 'The report schedule name.',
      examples: ['Daily dashboard email'],
    }),
    recipients: Type.Optional(Type.Array(ReportRecipientSchema)),
    report_format: Type.Optional(
      Type.Union(
        [
          Type.Literal('PDF'),
          Type.Literal('PNG'),
          Type.Literal('CSV'),
          Type.Literal('XLSX'),
          Type.Literal('TEXT'),
          Type.Literal('NONE'),
        ],
        {
          description:
            'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
        },
      ),
    ),
    retry_max_attempts: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description: 'Maximum number of retry attempts (1–10)',
        examples: [3],
        default: 3,
      }),
    ),
    retry_notify_owners: Type.Optional(
      Type.Boolean({ description: 'Notify report owners on each retry attempt', default: true }),
    ),
    retry_notify_recipients: Type.Optional(
      Type.Boolean({
        description: 'Notify report recipients on each retry attempt',
        default: false,
      }),
    ),
    retry_on_failure: Type.Optional(
      Type.Boolean({ description: 'Enable automatic retries on report failure', default: false }),
    ),
    run_alert_query_as: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
        }),
        Type.Null(),
      ]),
    ),
    run_alert_query_as_type: Type.Optional(
      Type.Union([
        Type.Literal('fixed_user', {
          description: 'Alert query executor type; null inherits run_as.',
        }),
        Type.Null(),
      ]),
    ),
    run_as: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
        }),
        Type.Null(),
      ]),
    ),
    run_as_type: Type.Optional(
      Type.Union([
        Type.Literal('fixed_user', {
          description: 'Explicit executor type; fixed_user requires run_as.',
        }),
        Type.Null(),
      ]),
    ),
    send_failed_reports: Type.Optional(
      Type.Boolean({
        description: 'Send the failed report to all recipients after retries are exhausted',
        default: false,
      }),
    ),
    sql: Type.Optional(
      Type.String({
        description:
          'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
        examples: ['SELECT value FROM time_series_table'],
      }),
    ),
    timezone: Type.Optional(
      Type.Union(
        [
          Type.Literal('Africa/Abidjan'),
          Type.Literal('Africa/Accra'),
          Type.Literal('Africa/Addis_Ababa'),
          Type.Literal('Africa/Algiers'),
          Type.Literal('Africa/Asmara'),
          Type.Literal('Africa/Asmera'),
          Type.Literal('Africa/Bamako'),
          Type.Literal('Africa/Bangui'),
          Type.Literal('Africa/Banjul'),
          Type.Literal('Africa/Bissau'),
          Type.Literal('Africa/Blantyre'),
          Type.Literal('Africa/Brazzaville'),
          Type.Literal('Africa/Bujumbura'),
          Type.Literal('Africa/Cairo'),
          Type.Literal('Africa/Casablanca'),
          Type.Literal('Africa/Ceuta'),
          Type.Literal('Africa/Conakry'),
          Type.Literal('Africa/Dakar'),
          Type.Literal('Africa/Dar_es_Salaam'),
          Type.Literal('Africa/Djibouti'),
          Type.Literal('Africa/Douala'),
          Type.Literal('Africa/El_Aaiun'),
          Type.Literal('Africa/Freetown'),
          Type.Literal('Africa/Gaborone'),
          Type.Literal('Africa/Harare'),
          Type.Literal('Africa/Johannesburg'),
          Type.Literal('Africa/Juba'),
          Type.Literal('Africa/Kampala'),
          Type.Literal('Africa/Khartoum'),
          Type.Literal('Africa/Kigali'),
          Type.Literal('Africa/Kinshasa'),
          Type.Literal('Africa/Lagos'),
          Type.Literal('Africa/Libreville'),
          Type.Literal('Africa/Lome'),
          Type.Literal('Africa/Luanda'),
          Type.Literal('Africa/Lubumbashi'),
          Type.Literal('Africa/Lusaka'),
          Type.Literal('Africa/Malabo'),
          Type.Literal('Africa/Maputo'),
          Type.Literal('Africa/Maseru'),
          Type.Literal('Africa/Mbabane'),
          Type.Literal('Africa/Mogadishu'),
          Type.Literal('Africa/Monrovia'),
          Type.Literal('Africa/Nairobi'),
          Type.Literal('Africa/Ndjamena'),
          Type.Literal('Africa/Niamey'),
          Type.Literal('Africa/Nouakchott'),
          Type.Literal('Africa/Ouagadougou'),
          Type.Literal('Africa/Porto-Novo'),
          Type.Literal('Africa/Sao_Tome'),
          Type.Literal('Africa/Timbuktu'),
          Type.Literal('Africa/Tripoli'),
          Type.Literal('Africa/Tunis'),
          Type.Literal('Africa/Windhoek'),
          Type.Literal('America/Adak'),
          Type.Literal('America/Anchorage'),
          Type.Literal('America/Anguilla'),
          Type.Literal('America/Antigua'),
          Type.Literal('America/Araguaina'),
          Type.Literal('America/Argentina/Buenos_Aires'),
          Type.Literal('America/Argentina/Catamarca'),
          Type.Literal('America/Argentina/ComodRivadavia'),
          Type.Literal('America/Argentina/Cordoba'),
          Type.Literal('America/Argentina/Jujuy'),
          Type.Literal('America/Argentina/La_Rioja'),
          Type.Literal('America/Argentina/Mendoza'),
          Type.Literal('America/Argentina/Rio_Gallegos'),
          Type.Literal('America/Argentina/Salta'),
          Type.Literal('America/Argentina/San_Juan'),
          Type.Literal('America/Argentina/San_Luis'),
          Type.Literal('America/Argentina/Tucuman'),
          Type.Literal('America/Argentina/Ushuaia'),
          Type.Literal('America/Aruba'),
          Type.Literal('America/Asuncion'),
          Type.Literal('America/Atikokan'),
          Type.Literal('America/Atka'),
          Type.Literal('America/Bahia'),
          Type.Literal('America/Bahia_Banderas'),
          Type.Literal('America/Barbados'),
          Type.Literal('America/Belem'),
          Type.Literal('America/Belize'),
          Type.Literal('America/Blanc-Sablon'),
          Type.Literal('America/Boa_Vista'),
          Type.Literal('America/Bogota'),
          Type.Literal('America/Boise'),
          Type.Literal('America/Buenos_Aires'),
          Type.Literal('America/Cambridge_Bay'),
          Type.Literal('America/Campo_Grande'),
          Type.Literal('America/Cancun'),
          Type.Literal('America/Caracas'),
          Type.Literal('America/Catamarca'),
          Type.Literal('America/Cayenne'),
          Type.Literal('America/Cayman'),
          Type.Literal('America/Chicago'),
          Type.Literal('America/Chihuahua'),
          Type.Literal('America/Ciudad_Juarez'),
          Type.Literal('America/Coral_Harbour'),
          Type.Literal('America/Cordoba'),
          Type.Literal('America/Costa_Rica'),
          Type.Literal('America/Coyhaique'),
          Type.Literal('America/Creston'),
          Type.Literal('America/Cuiaba'),
          Type.Literal('America/Curacao'),
          Type.Literal('America/Danmarkshavn'),
          Type.Literal('America/Dawson'),
          Type.Literal('America/Dawson_Creek'),
          Type.Literal('America/Denver'),
          Type.Literal('America/Detroit'),
          Type.Literal('America/Dominica'),
          Type.Literal('America/Edmonton'),
          Type.Literal('America/Eirunepe'),
          Type.Literal('America/El_Salvador'),
          Type.Literal('America/Ensenada'),
          Type.Literal('America/Fort_Nelson'),
          Type.Literal('America/Fort_Wayne'),
          Type.Literal('America/Fortaleza'),
          Type.Literal('America/Glace_Bay'),
          Type.Literal('America/Godthab'),
          Type.Literal('America/Goose_Bay'),
          Type.Literal('America/Grand_Turk'),
          Type.Literal('America/Grenada'),
          Type.Literal('America/Guadeloupe'),
          Type.Literal('America/Guatemala'),
          Type.Literal('America/Guayaquil'),
          Type.Literal('America/Guyana'),
          Type.Literal('America/Halifax'),
          Type.Literal('America/Havana'),
          Type.Literal('America/Hermosillo'),
          Type.Literal('America/Indiana/Indianapolis'),
          Type.Literal('America/Indiana/Knox'),
          Type.Literal('America/Indiana/Marengo'),
          Type.Literal('America/Indiana/Petersburg'),
          Type.Literal('America/Indiana/Tell_City'),
          Type.Literal('America/Indiana/Vevay'),
          Type.Literal('America/Indiana/Vincennes'),
          Type.Literal('America/Indiana/Winamac'),
          Type.Literal('America/Indianapolis'),
          Type.Literal('America/Inuvik'),
          Type.Literal('America/Iqaluit'),
          Type.Literal('America/Jamaica'),
          Type.Literal('America/Jujuy'),
          Type.Literal('America/Juneau'),
          Type.Literal('America/Kentucky/Louisville'),
          Type.Literal('America/Kentucky/Monticello'),
          Type.Literal('America/Knox_IN'),
          Type.Literal('America/Kralendijk'),
          Type.Literal('America/La_Paz'),
          Type.Literal('America/Lima'),
          Type.Literal('America/Los_Angeles'),
          Type.Literal('America/Louisville'),
          Type.Literal('America/Lower_Princes'),
          Type.Literal('America/Maceio'),
          Type.Literal('America/Managua'),
          Type.Literal('America/Manaus'),
          Type.Literal('America/Marigot'),
          Type.Literal('America/Martinique'),
          Type.Literal('America/Matamoros'),
          Type.Literal('America/Mazatlan'),
          Type.Literal('America/Mendoza'),
          Type.Literal('America/Menominee'),
          Type.Literal('America/Merida'),
          Type.Literal('America/Metlakatla'),
          Type.Literal('America/Mexico_City'),
          Type.Literal('America/Miquelon'),
          Type.Literal('America/Moncton'),
          Type.Literal('America/Monterrey'),
          Type.Literal('America/Montevideo'),
          Type.Literal('America/Montreal'),
          Type.Literal('America/Montserrat'),
          Type.Literal('America/Nassau'),
          Type.Literal('America/New_York'),
          Type.Literal('America/Nipigon'),
          Type.Literal('America/Nome'),
          Type.Literal('America/Noronha'),
          Type.Literal('America/North_Dakota/Beulah'),
          Type.Literal('America/North_Dakota/Center'),
          Type.Literal('America/North_Dakota/New_Salem'),
          Type.Literal('America/Nuuk'),
          Type.Literal('America/Ojinaga'),
          Type.Literal('America/Panama'),
          Type.Literal('America/Pangnirtung'),
          Type.Literal('America/Paramaribo'),
          Type.Literal('America/Phoenix'),
          Type.Literal('America/Port-au-Prince'),
          Type.Literal('America/Port_of_Spain'),
          Type.Literal('America/Porto_Acre'),
          Type.Literal('America/Porto_Velho'),
          Type.Literal('America/Puerto_Rico'),
          Type.Literal('America/Punta_Arenas'),
          Type.Literal('America/Rainy_River'),
          Type.Literal('America/Rankin_Inlet'),
          Type.Literal('America/Recife'),
          Type.Literal('America/Regina'),
          Type.Literal('America/Resolute'),
          Type.Literal('America/Rio_Branco'),
          Type.Literal('America/Rosario'),
          Type.Literal('America/Santa_Isabel'),
          Type.Literal('America/Santarem'),
          Type.Literal('America/Santiago'),
          Type.Literal('America/Santo_Domingo'),
          Type.Literal('America/Sao_Paulo'),
          Type.Literal('America/Scoresbysund'),
          Type.Literal('America/Shiprock'),
          Type.Literal('America/Sitka'),
          Type.Literal('America/St_Barthelemy'),
          Type.Literal('America/St_Johns'),
          Type.Literal('America/St_Kitts'),
          Type.Literal('America/St_Lucia'),
          Type.Literal('America/St_Thomas'),
          Type.Literal('America/St_Vincent'),
          Type.Literal('America/Swift_Current'),
          Type.Literal('America/Tegucigalpa'),
          Type.Literal('America/Thule'),
          Type.Literal('America/Thunder_Bay'),
          Type.Literal('America/Tijuana'),
          Type.Literal('America/Toronto'),
          Type.Literal('America/Tortola'),
          Type.Literal('America/Vancouver'),
          Type.Literal('America/Virgin'),
          Type.Literal('America/Whitehorse'),
          Type.Literal('America/Winnipeg'),
          Type.Literal('America/Yakutat'),
          Type.Literal('America/Yellowknife'),
          Type.Literal('Antarctica/Casey'),
          Type.Literal('Antarctica/Davis'),
          Type.Literal('Antarctica/DumontDUrville'),
          Type.Literal('Antarctica/Macquarie'),
          Type.Literal('Antarctica/Mawson'),
          Type.Literal('Antarctica/McMurdo'),
          Type.Literal('Antarctica/Palmer'),
          Type.Literal('Antarctica/Rothera'),
          Type.Literal('Antarctica/South_Pole'),
          Type.Literal('Antarctica/Syowa'),
          Type.Literal('Antarctica/Troll'),
          Type.Literal('Antarctica/Vostok'),
          Type.Literal('Arctic/Longyearbyen'),
          Type.Literal('Asia/Aden'),
          Type.Literal('Asia/Almaty'),
          Type.Literal('Asia/Amman'),
          Type.Literal('Asia/Anadyr'),
          Type.Literal('Asia/Aqtau'),
          Type.Literal('Asia/Aqtobe'),
          Type.Literal('Asia/Ashgabat'),
          Type.Literal('Asia/Ashkhabad'),
          Type.Literal('Asia/Atyrau'),
          Type.Literal('Asia/Baghdad'),
          Type.Literal('Asia/Bahrain'),
          Type.Literal('Asia/Baku'),
          Type.Literal('Asia/Bangkok'),
          Type.Literal('Asia/Barnaul'),
          Type.Literal('Asia/Beirut'),
          Type.Literal('Asia/Bishkek'),
          Type.Literal('Asia/Brunei'),
          Type.Literal('Asia/Calcutta'),
          Type.Literal('Asia/Chita'),
          Type.Literal('Asia/Choibalsan'),
          Type.Literal('Asia/Chongqing'),
          Type.Literal('Asia/Chungking'),
          Type.Literal('Asia/Colombo'),
          Type.Literal('Asia/Dacca'),
          Type.Literal('Asia/Damascus'),
          Type.Literal('Asia/Dhaka'),
          Type.Literal('Asia/Dili'),
          Type.Literal('Asia/Dubai'),
          Type.Literal('Asia/Dushanbe'),
          Type.Literal('Asia/Famagusta'),
          Type.Literal('Asia/Gaza'),
          Type.Literal('Asia/Harbin'),
          Type.Literal('Asia/Hebron'),
          Type.Literal('Asia/Ho_Chi_Minh'),
          Type.Literal('Asia/Hong_Kong'),
          Type.Literal('Asia/Hovd'),
          Type.Literal('Asia/Irkutsk'),
          Type.Literal('Asia/Istanbul'),
          Type.Literal('Asia/Jakarta'),
          Type.Literal('Asia/Jayapura'),
          Type.Literal('Asia/Jerusalem'),
          Type.Literal('Asia/Kabul'),
          Type.Literal('Asia/Kamchatka'),
          Type.Literal('Asia/Karachi'),
          Type.Literal('Asia/Kashgar'),
          Type.Literal('Asia/Kathmandu'),
          Type.Literal('Asia/Katmandu'),
          Type.Literal('Asia/Khandyga'),
          Type.Literal('Asia/Kolkata'),
          Type.Literal('Asia/Krasnoyarsk'),
          Type.Literal('Asia/Kuala_Lumpur'),
          Type.Literal('Asia/Kuching'),
          Type.Literal('Asia/Kuwait'),
          Type.Literal('Asia/Macao'),
          Type.Literal('Asia/Macau'),
          Type.Literal('Asia/Magadan'),
          Type.Literal('Asia/Makassar'),
          Type.Literal('Asia/Manila'),
          Type.Literal('Asia/Muscat'),
          Type.Literal('Asia/Nicosia'),
          Type.Literal('Asia/Novokuznetsk'),
          Type.Literal('Asia/Novosibirsk'),
          Type.Literal('Asia/Omsk'),
          Type.Literal('Asia/Oral'),
          Type.Literal('Asia/Phnom_Penh'),
          Type.Literal('Asia/Pontianak'),
          Type.Literal('Asia/Pyongyang'),
          Type.Literal('Asia/Qatar'),
          Type.Literal('Asia/Qostanay'),
          Type.Literal('Asia/Qyzylorda'),
          Type.Literal('Asia/Rangoon'),
          Type.Literal('Asia/Riyadh'),
          Type.Literal('Asia/Saigon'),
          Type.Literal('Asia/Sakhalin'),
          Type.Literal('Asia/Samarkand'),
          Type.Literal('Asia/Seoul'),
          Type.Literal('Asia/Shanghai'),
          Type.Literal('Asia/Singapore'),
          Type.Literal('Asia/Srednekolymsk'),
          Type.Literal('Asia/Taipei'),
          Type.Literal('Asia/Tashkent'),
          Type.Literal('Asia/Tbilisi'),
          Type.Literal('Asia/Tehran'),
          Type.Literal('Asia/Tel_Aviv'),
          Type.Literal('Asia/Thimbu'),
          Type.Literal('Asia/Thimphu'),
          Type.Literal('Asia/Tokyo'),
          Type.Literal('Asia/Tomsk'),
          Type.Literal('Asia/Ujung_Pandang'),
          Type.Literal('Asia/Ulaanbaatar'),
          Type.Literal('Asia/Ulan_Bator'),
          Type.Literal('Asia/Urumqi'),
          Type.Literal('Asia/Ust-Nera'),
          Type.Literal('Asia/Vientiane'),
          Type.Literal('Asia/Vladivostok'),
          Type.Literal('Asia/Yakutsk'),
          Type.Literal('Asia/Yangon'),
          Type.Literal('Asia/Yekaterinburg'),
          Type.Literal('Asia/Yerevan'),
          Type.Literal('Atlantic/Azores'),
          Type.Literal('Atlantic/Bermuda'),
          Type.Literal('Atlantic/Canary'),
          Type.Literal('Atlantic/Cape_Verde'),
          Type.Literal('Atlantic/Faeroe'),
          Type.Literal('Atlantic/Faroe'),
          Type.Literal('Atlantic/Jan_Mayen'),
          Type.Literal('Atlantic/Madeira'),
          Type.Literal('Atlantic/Reykjavik'),
          Type.Literal('Atlantic/South_Georgia'),
          Type.Literal('Atlantic/St_Helena'),
          Type.Literal('Atlantic/Stanley'),
          Type.Literal('Australia/ACT'),
          Type.Literal('Australia/Adelaide'),
          Type.Literal('Australia/Brisbane'),
          Type.Literal('Australia/Broken_Hill'),
          Type.Literal('Australia/Canberra'),
          Type.Literal('Australia/Currie'),
          Type.Literal('Australia/Darwin'),
          Type.Literal('Australia/Eucla'),
          Type.Literal('Australia/Hobart'),
          Type.Literal('Australia/LHI'),
          Type.Literal('Australia/Lindeman'),
          Type.Literal('Australia/Lord_Howe'),
          Type.Literal('Australia/Melbourne'),
          Type.Literal('Australia/NSW'),
          Type.Literal('Australia/North'),
          Type.Literal('Australia/Perth'),
          Type.Literal('Australia/Queensland'),
          Type.Literal('Australia/South'),
          Type.Literal('Australia/Sydney'),
          Type.Literal('Australia/Tasmania'),
          Type.Literal('Australia/Victoria'),
          Type.Literal('Australia/West'),
          Type.Literal('Australia/Yancowinna'),
          Type.Literal('Brazil/Acre'),
          Type.Literal('Brazil/DeNoronha'),
          Type.Literal('Brazil/East'),
          Type.Literal('Brazil/West'),
          Type.Literal('CET'),
          Type.Literal('CST6CDT'),
          Type.Literal('Canada/Atlantic'),
          Type.Literal('Canada/Central'),
          Type.Literal('Canada/Eastern'),
          Type.Literal('Canada/Mountain'),
          Type.Literal('Canada/Newfoundland'),
          Type.Literal('Canada/Pacific'),
          Type.Literal('Canada/Saskatchewan'),
          Type.Literal('Canada/Yukon'),
          Type.Literal('Chile/Continental'),
          Type.Literal('Chile/EasterIsland'),
          Type.Literal('Cuba'),
          Type.Literal('EET'),
          Type.Literal('EST'),
          Type.Literal('EST5EDT'),
          Type.Literal('Egypt'),
          Type.Literal('Eire'),
          Type.Literal('Etc/GMT'),
          Type.Literal('Etc/GMT+0'),
          Type.Literal('Etc/GMT+1'),
          Type.Literal('Etc/GMT+10'),
          Type.Literal('Etc/GMT+11'),
          Type.Literal('Etc/GMT+12'),
          Type.Literal('Etc/GMT+2'),
          Type.Literal('Etc/GMT+3'),
          Type.Literal('Etc/GMT+4'),
          Type.Literal('Etc/GMT+5'),
          Type.Literal('Etc/GMT+6'),
          Type.Literal('Etc/GMT+7'),
          Type.Literal('Etc/GMT+8'),
          Type.Literal('Etc/GMT+9'),
          Type.Literal('Etc/GMT-0'),
          Type.Literal('Etc/GMT-1'),
          Type.Literal('Etc/GMT-10'),
          Type.Literal('Etc/GMT-11'),
          Type.Literal('Etc/GMT-12'),
          Type.Literal('Etc/GMT-13'),
          Type.Literal('Etc/GMT-14'),
          Type.Literal('Etc/GMT-2'),
          Type.Literal('Etc/GMT-3'),
          Type.Literal('Etc/GMT-4'),
          Type.Literal('Etc/GMT-5'),
          Type.Literal('Etc/GMT-6'),
          Type.Literal('Etc/GMT-7'),
          Type.Literal('Etc/GMT-8'),
          Type.Literal('Etc/GMT-9'),
          Type.Literal('Etc/GMT0'),
          Type.Literal('Etc/Greenwich'),
          Type.Literal('Etc/UCT'),
          Type.Literal('Etc/UTC'),
          Type.Literal('Etc/Universal'),
          Type.Literal('Etc/Zulu'),
          Type.Literal('Europe/Amsterdam'),
          Type.Literal('Europe/Andorra'),
          Type.Literal('Europe/Astrakhan'),
          Type.Literal('Europe/Athens'),
          Type.Literal('Europe/Belfast'),
          Type.Literal('Europe/Belgrade'),
          Type.Literal('Europe/Berlin'),
          Type.Literal('Europe/Bratislava'),
          Type.Literal('Europe/Brussels'),
          Type.Literal('Europe/Bucharest'),
          Type.Literal('Europe/Budapest'),
          Type.Literal('Europe/Busingen'),
          Type.Literal('Europe/Chisinau'),
          Type.Literal('Europe/Copenhagen'),
          Type.Literal('Europe/Dublin'),
          Type.Literal('Europe/Gibraltar'),
          Type.Literal('Europe/Guernsey'),
          Type.Literal('Europe/Helsinki'),
          Type.Literal('Europe/Isle_of_Man'),
          Type.Literal('Europe/Istanbul'),
          Type.Literal('Europe/Jersey'),
          Type.Literal('Europe/Kaliningrad'),
          Type.Literal('Europe/Kiev'),
          Type.Literal('Europe/Kirov'),
          Type.Literal('Europe/Kyiv'),
          Type.Literal('Europe/Lisbon'),
          Type.Literal('Europe/Ljubljana'),
          Type.Literal('Europe/London'),
          Type.Literal('Europe/Luxembourg'),
          Type.Literal('Europe/Madrid'),
          Type.Literal('Europe/Malta'),
          Type.Literal('Europe/Mariehamn'),
          Type.Literal('Europe/Minsk'),
          Type.Literal('Europe/Monaco'),
          Type.Literal('Europe/Moscow'),
          Type.Literal('Europe/Nicosia'),
          Type.Literal('Europe/Oslo'),
          Type.Literal('Europe/Paris'),
          Type.Literal('Europe/Podgorica'),
          Type.Literal('Europe/Prague'),
          Type.Literal('Europe/Riga'),
          Type.Literal('Europe/Rome'),
          Type.Literal('Europe/Samara'),
          Type.Literal('Europe/San_Marino'),
          Type.Literal('Europe/Sarajevo'),
          Type.Literal('Europe/Saratov'),
          Type.Literal('Europe/Simferopol'),
          Type.Literal('Europe/Skopje'),
          Type.Literal('Europe/Sofia'),
          Type.Literal('Europe/Stockholm'),
          Type.Literal('Europe/Tallinn'),
          Type.Literal('Europe/Tirane'),
          Type.Literal('Europe/Tiraspol'),
          Type.Literal('Europe/Ulyanovsk'),
          Type.Literal('Europe/Uzhgorod'),
          Type.Literal('Europe/Vaduz'),
          Type.Literal('Europe/Vatican'),
          Type.Literal('Europe/Vienna'),
          Type.Literal('Europe/Vilnius'),
          Type.Literal('Europe/Volgograd'),
          Type.Literal('Europe/Warsaw'),
          Type.Literal('Europe/Zagreb'),
          Type.Literal('Europe/Zaporozhye'),
          Type.Literal('Europe/Zurich'),
          Type.Literal('GB'),
          Type.Literal('GB-Eire'),
          Type.Literal('GMT'),
          Type.Literal('GMT+0'),
          Type.Literal('GMT-0'),
          Type.Literal('GMT0'),
          Type.Literal('Greenwich'),
          Type.Literal('HST'),
          Type.Literal('Hongkong'),
          Type.Literal('Iceland'),
          Type.Literal('Indian/Antananarivo'),
          Type.Literal('Indian/Chagos'),
          Type.Literal('Indian/Christmas'),
          Type.Literal('Indian/Cocos'),
          Type.Literal('Indian/Comoro'),
          Type.Literal('Indian/Kerguelen'),
          Type.Literal('Indian/Mahe'),
          Type.Literal('Indian/Maldives'),
          Type.Literal('Indian/Mauritius'),
          Type.Literal('Indian/Mayotte'),
          Type.Literal('Indian/Reunion'),
          Type.Literal('Iran'),
          Type.Literal('Israel'),
          Type.Literal('Jamaica'),
          Type.Literal('Japan'),
          Type.Literal('Kwajalein'),
          Type.Literal('Libya'),
          Type.Literal('MET'),
          Type.Literal('MST'),
          Type.Literal('MST7MDT'),
          Type.Literal('Mexico/BajaNorte'),
          Type.Literal('Mexico/BajaSur'),
          Type.Literal('Mexico/General'),
          Type.Literal('NZ'),
          Type.Literal('NZ-CHAT'),
          Type.Literal('Navajo'),
          Type.Literal('PRC'),
          Type.Literal('PST8PDT'),
          Type.Literal('Pacific/Apia'),
          Type.Literal('Pacific/Auckland'),
          Type.Literal('Pacific/Bougainville'),
          Type.Literal('Pacific/Chatham'),
          Type.Literal('Pacific/Chuuk'),
          Type.Literal('Pacific/Easter'),
          Type.Literal('Pacific/Efate'),
          Type.Literal('Pacific/Enderbury'),
          Type.Literal('Pacific/Fakaofo'),
          Type.Literal('Pacific/Fiji'),
          Type.Literal('Pacific/Funafuti'),
          Type.Literal('Pacific/Galapagos'),
          Type.Literal('Pacific/Gambier'),
          Type.Literal('Pacific/Guadalcanal'),
          Type.Literal('Pacific/Guam'),
          Type.Literal('Pacific/Honolulu'),
          Type.Literal('Pacific/Johnston'),
          Type.Literal('Pacific/Kanton'),
          Type.Literal('Pacific/Kiritimati'),
          Type.Literal('Pacific/Kosrae'),
          Type.Literal('Pacific/Kwajalein'),
          Type.Literal('Pacific/Majuro'),
          Type.Literal('Pacific/Marquesas'),
          Type.Literal('Pacific/Midway'),
          Type.Literal('Pacific/Nauru'),
          Type.Literal('Pacific/Niue'),
          Type.Literal('Pacific/Norfolk'),
          Type.Literal('Pacific/Noumea'),
          Type.Literal('Pacific/Pago_Pago'),
          Type.Literal('Pacific/Palau'),
          Type.Literal('Pacific/Pitcairn'),
          Type.Literal('Pacific/Pohnpei'),
          Type.Literal('Pacific/Ponape'),
          Type.Literal('Pacific/Port_Moresby'),
          Type.Literal('Pacific/Rarotonga'),
          Type.Literal('Pacific/Saipan'),
          Type.Literal('Pacific/Samoa'),
          Type.Literal('Pacific/Tahiti'),
          Type.Literal('Pacific/Tarawa'),
          Type.Literal('Pacific/Tongatapu'),
          Type.Literal('Pacific/Truk'),
          Type.Literal('Pacific/Wake'),
          Type.Literal('Pacific/Wallis'),
          Type.Literal('Pacific/Yap'),
          Type.Literal('Poland'),
          Type.Literal('Portugal'),
          Type.Literal('ROC'),
          Type.Literal('ROK'),
          Type.Literal('Singapore'),
          Type.Literal('Turkey'),
          Type.Literal('UCT'),
          Type.Literal('US/Alaska'),
          Type.Literal('US/Aleutian'),
          Type.Literal('US/Arizona'),
          Type.Literal('US/Central'),
          Type.Literal('US/East-Indiana'),
          Type.Literal('US/Eastern'),
          Type.Literal('US/Hawaii'),
          Type.Literal('US/Indiana-Starke'),
          Type.Literal('US/Michigan'),
          Type.Literal('US/Mountain'),
          Type.Literal('US/Pacific'),
          Type.Literal('US/Samoa'),
          Type.Literal('UTC'),
          Type.Literal('Universal'),
          Type.Literal('W-SU'),
          Type.Literal('WET'),
          Type.Literal('Zulu'),
        ],
        { description: 'A timezone string that represents the location of the timezone.' },
      ),
    ),
    type: Type.Union([Type.Literal('Alert'), Type.Literal('Report')], {
      description: 'The report schedule type',
    }),
    validator_config_json: Type.Optional(ValidatorConfigJSONSchema),
    validator_type: Type.Optional(
      Type.Union([Type.Literal('not null'), Type.Literal('operator')], {
        description:
          'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
      }),
    ),
    working_timeout: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          "If an alert is staled at a working state, how long until it's state is reset to error",
        examples: [3600],
      }),
    ),
  },
  { ref: 'ReportScheduleRestApi.post' },
)

export type ReportScheduleRestApiPost = Static<typeof ReportScheduleRestApiPostSchema>

export const ReportScheduleRestApiPutSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    chart: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    context_markdown: Type.Optional(
      Type.Union([Type.String({ description: 'Markdown description' }), Type.Null()]),
    ),
    creation_method: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('charts'), Type.Literal('dashboards'), Type.Literal('alerts_reports')],
          {
            description:
              'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
          },
        ),
        Type.Null(),
      ]),
    ),
    crontab: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 1000,
        description:
          'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
      }),
    ),
    custom_width: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Custom width of the screenshot in pixels', examples: [1000] }),
        Type.Null(),
      ]),
    ),
    dashboard: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    database: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Use a nice description to give context to this Alert/Report',
          examples: ['Daily sales dashboard to marketing'],
        }),
        Type.Null(),
      ]),
    ),
    editors: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Integer({ description: 'Subject ID, not a user ID.' }),
            Type.Object(
              {
                id: Type.Integer({ minimum: 1 }),
                type: Type.Union([
                  Type.Literal('user'),
                  Type.Literal('role'),
                  Type.Literal('group'),
                  Type.Literal('subject'),
                ]),
              },
              { additionalProperties: false },
            ),
          ],
          {
            description: 'Subject IDs or explicit principal references that can alter the report.',
          },
        ),
      ),
    ),
    email_subject: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The report schedule subject line',
          examples: ['[Report]  Report name: Dashboard or chart name'],
        }),
        Type.Null(),
      ]),
    ),
    extra: Type.Optional(Type.Object({})),
    force_screenshot: Type.Optional(Type.Boolean()),
    grace_period: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
        examples: [14400],
      }),
    ),
    include_cta: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
        }),
        Type.Null(),
      ]),
    ),
    log_retention: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'How long to keep the logs around for this report (in days)',
        examples: [90],
      }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 150, description: 'The report schedule name.' }),
    ),
    recipients: Type.Optional(Type.Array(ReportRecipientSchema)),
    report_format: Type.Optional(
      Type.Union(
        [
          Type.Literal('PDF'),
          Type.Literal('PNG'),
          Type.Literal('CSV'),
          Type.Literal('XLSX'),
          Type.Literal('TEXT'),
          Type.Literal('NONE'),
        ],
        {
          description:
            'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
        },
      ),
    ),
    retry_max_attempts: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description: 'Maximum number of retry attempts (1–10)',
        examples: [3],
      }),
    ),
    retry_notify_owners: Type.Optional(
      Type.Boolean({ description: 'Notify report owners on each retry attempt' }),
    ),
    retry_notify_recipients: Type.Optional(
      Type.Boolean({ description: 'Notify report recipients on each retry attempt' }),
    ),
    retry_on_failure: Type.Optional(
      Type.Boolean({ description: 'Enable automatic retries on report failure' }),
    ),
    run_alert_query_as: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
        }),
        Type.Null(),
      ]),
    ),
    run_alert_query_as_type: Type.Optional(
      Type.Union([
        Type.Literal('fixed_user', {
          description: 'Alert query executor type; null inherits run_as.',
        }),
        Type.Null(),
      ]),
    ),
    run_as: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
        }),
        Type.Null(),
      ]),
    ),
    run_as_type: Type.Optional(
      Type.Union([
        Type.Literal('fixed_user', {
          description: 'Explicit executor type; fixed_user requires run_as.',
        }),
        Type.Null(),
      ]),
    ),
    send_failed_reports: Type.Optional(
      Type.Boolean({
        description: 'Send the failed report to all recipients after retries are exhausted',
      }),
    ),
    sql: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
          examples: ['SELECT value FROM time_series_table'],
        }),
        Type.Null(),
      ]),
    ),
    timezone: Type.Optional(
      Type.Union(
        [
          Type.Literal('Africa/Abidjan'),
          Type.Literal('Africa/Accra'),
          Type.Literal('Africa/Addis_Ababa'),
          Type.Literal('Africa/Algiers'),
          Type.Literal('Africa/Asmara'),
          Type.Literal('Africa/Asmera'),
          Type.Literal('Africa/Bamako'),
          Type.Literal('Africa/Bangui'),
          Type.Literal('Africa/Banjul'),
          Type.Literal('Africa/Bissau'),
          Type.Literal('Africa/Blantyre'),
          Type.Literal('Africa/Brazzaville'),
          Type.Literal('Africa/Bujumbura'),
          Type.Literal('Africa/Cairo'),
          Type.Literal('Africa/Casablanca'),
          Type.Literal('Africa/Ceuta'),
          Type.Literal('Africa/Conakry'),
          Type.Literal('Africa/Dakar'),
          Type.Literal('Africa/Dar_es_Salaam'),
          Type.Literal('Africa/Djibouti'),
          Type.Literal('Africa/Douala'),
          Type.Literal('Africa/El_Aaiun'),
          Type.Literal('Africa/Freetown'),
          Type.Literal('Africa/Gaborone'),
          Type.Literal('Africa/Harare'),
          Type.Literal('Africa/Johannesburg'),
          Type.Literal('Africa/Juba'),
          Type.Literal('Africa/Kampala'),
          Type.Literal('Africa/Khartoum'),
          Type.Literal('Africa/Kigali'),
          Type.Literal('Africa/Kinshasa'),
          Type.Literal('Africa/Lagos'),
          Type.Literal('Africa/Libreville'),
          Type.Literal('Africa/Lome'),
          Type.Literal('Africa/Luanda'),
          Type.Literal('Africa/Lubumbashi'),
          Type.Literal('Africa/Lusaka'),
          Type.Literal('Africa/Malabo'),
          Type.Literal('Africa/Maputo'),
          Type.Literal('Africa/Maseru'),
          Type.Literal('Africa/Mbabane'),
          Type.Literal('Africa/Mogadishu'),
          Type.Literal('Africa/Monrovia'),
          Type.Literal('Africa/Nairobi'),
          Type.Literal('Africa/Ndjamena'),
          Type.Literal('Africa/Niamey'),
          Type.Literal('Africa/Nouakchott'),
          Type.Literal('Africa/Ouagadougou'),
          Type.Literal('Africa/Porto-Novo'),
          Type.Literal('Africa/Sao_Tome'),
          Type.Literal('Africa/Timbuktu'),
          Type.Literal('Africa/Tripoli'),
          Type.Literal('Africa/Tunis'),
          Type.Literal('Africa/Windhoek'),
          Type.Literal('America/Adak'),
          Type.Literal('America/Anchorage'),
          Type.Literal('America/Anguilla'),
          Type.Literal('America/Antigua'),
          Type.Literal('America/Araguaina'),
          Type.Literal('America/Argentina/Buenos_Aires'),
          Type.Literal('America/Argentina/Catamarca'),
          Type.Literal('America/Argentina/ComodRivadavia'),
          Type.Literal('America/Argentina/Cordoba'),
          Type.Literal('America/Argentina/Jujuy'),
          Type.Literal('America/Argentina/La_Rioja'),
          Type.Literal('America/Argentina/Mendoza'),
          Type.Literal('America/Argentina/Rio_Gallegos'),
          Type.Literal('America/Argentina/Salta'),
          Type.Literal('America/Argentina/San_Juan'),
          Type.Literal('America/Argentina/San_Luis'),
          Type.Literal('America/Argentina/Tucuman'),
          Type.Literal('America/Argentina/Ushuaia'),
          Type.Literal('America/Aruba'),
          Type.Literal('America/Asuncion'),
          Type.Literal('America/Atikokan'),
          Type.Literal('America/Atka'),
          Type.Literal('America/Bahia'),
          Type.Literal('America/Bahia_Banderas'),
          Type.Literal('America/Barbados'),
          Type.Literal('America/Belem'),
          Type.Literal('America/Belize'),
          Type.Literal('America/Blanc-Sablon'),
          Type.Literal('America/Boa_Vista'),
          Type.Literal('America/Bogota'),
          Type.Literal('America/Boise'),
          Type.Literal('America/Buenos_Aires'),
          Type.Literal('America/Cambridge_Bay'),
          Type.Literal('America/Campo_Grande'),
          Type.Literal('America/Cancun'),
          Type.Literal('America/Caracas'),
          Type.Literal('America/Catamarca'),
          Type.Literal('America/Cayenne'),
          Type.Literal('America/Cayman'),
          Type.Literal('America/Chicago'),
          Type.Literal('America/Chihuahua'),
          Type.Literal('America/Ciudad_Juarez'),
          Type.Literal('America/Coral_Harbour'),
          Type.Literal('America/Cordoba'),
          Type.Literal('America/Costa_Rica'),
          Type.Literal('America/Coyhaique'),
          Type.Literal('America/Creston'),
          Type.Literal('America/Cuiaba'),
          Type.Literal('America/Curacao'),
          Type.Literal('America/Danmarkshavn'),
          Type.Literal('America/Dawson'),
          Type.Literal('America/Dawson_Creek'),
          Type.Literal('America/Denver'),
          Type.Literal('America/Detroit'),
          Type.Literal('America/Dominica'),
          Type.Literal('America/Edmonton'),
          Type.Literal('America/Eirunepe'),
          Type.Literal('America/El_Salvador'),
          Type.Literal('America/Ensenada'),
          Type.Literal('America/Fort_Nelson'),
          Type.Literal('America/Fort_Wayne'),
          Type.Literal('America/Fortaleza'),
          Type.Literal('America/Glace_Bay'),
          Type.Literal('America/Godthab'),
          Type.Literal('America/Goose_Bay'),
          Type.Literal('America/Grand_Turk'),
          Type.Literal('America/Grenada'),
          Type.Literal('America/Guadeloupe'),
          Type.Literal('America/Guatemala'),
          Type.Literal('America/Guayaquil'),
          Type.Literal('America/Guyana'),
          Type.Literal('America/Halifax'),
          Type.Literal('America/Havana'),
          Type.Literal('America/Hermosillo'),
          Type.Literal('America/Indiana/Indianapolis'),
          Type.Literal('America/Indiana/Knox'),
          Type.Literal('America/Indiana/Marengo'),
          Type.Literal('America/Indiana/Petersburg'),
          Type.Literal('America/Indiana/Tell_City'),
          Type.Literal('America/Indiana/Vevay'),
          Type.Literal('America/Indiana/Vincennes'),
          Type.Literal('America/Indiana/Winamac'),
          Type.Literal('America/Indianapolis'),
          Type.Literal('America/Inuvik'),
          Type.Literal('America/Iqaluit'),
          Type.Literal('America/Jamaica'),
          Type.Literal('America/Jujuy'),
          Type.Literal('America/Juneau'),
          Type.Literal('America/Kentucky/Louisville'),
          Type.Literal('America/Kentucky/Monticello'),
          Type.Literal('America/Knox_IN'),
          Type.Literal('America/Kralendijk'),
          Type.Literal('America/La_Paz'),
          Type.Literal('America/Lima'),
          Type.Literal('America/Los_Angeles'),
          Type.Literal('America/Louisville'),
          Type.Literal('America/Lower_Princes'),
          Type.Literal('America/Maceio'),
          Type.Literal('America/Managua'),
          Type.Literal('America/Manaus'),
          Type.Literal('America/Marigot'),
          Type.Literal('America/Martinique'),
          Type.Literal('America/Matamoros'),
          Type.Literal('America/Mazatlan'),
          Type.Literal('America/Mendoza'),
          Type.Literal('America/Menominee'),
          Type.Literal('America/Merida'),
          Type.Literal('America/Metlakatla'),
          Type.Literal('America/Mexico_City'),
          Type.Literal('America/Miquelon'),
          Type.Literal('America/Moncton'),
          Type.Literal('America/Monterrey'),
          Type.Literal('America/Montevideo'),
          Type.Literal('America/Montreal'),
          Type.Literal('America/Montserrat'),
          Type.Literal('America/Nassau'),
          Type.Literal('America/New_York'),
          Type.Literal('America/Nipigon'),
          Type.Literal('America/Nome'),
          Type.Literal('America/Noronha'),
          Type.Literal('America/North_Dakota/Beulah'),
          Type.Literal('America/North_Dakota/Center'),
          Type.Literal('America/North_Dakota/New_Salem'),
          Type.Literal('America/Nuuk'),
          Type.Literal('America/Ojinaga'),
          Type.Literal('America/Panama'),
          Type.Literal('America/Pangnirtung'),
          Type.Literal('America/Paramaribo'),
          Type.Literal('America/Phoenix'),
          Type.Literal('America/Port-au-Prince'),
          Type.Literal('America/Port_of_Spain'),
          Type.Literal('America/Porto_Acre'),
          Type.Literal('America/Porto_Velho'),
          Type.Literal('America/Puerto_Rico'),
          Type.Literal('America/Punta_Arenas'),
          Type.Literal('America/Rainy_River'),
          Type.Literal('America/Rankin_Inlet'),
          Type.Literal('America/Recife'),
          Type.Literal('America/Regina'),
          Type.Literal('America/Resolute'),
          Type.Literal('America/Rio_Branco'),
          Type.Literal('America/Rosario'),
          Type.Literal('America/Santa_Isabel'),
          Type.Literal('America/Santarem'),
          Type.Literal('America/Santiago'),
          Type.Literal('America/Santo_Domingo'),
          Type.Literal('America/Sao_Paulo'),
          Type.Literal('America/Scoresbysund'),
          Type.Literal('America/Shiprock'),
          Type.Literal('America/Sitka'),
          Type.Literal('America/St_Barthelemy'),
          Type.Literal('America/St_Johns'),
          Type.Literal('America/St_Kitts'),
          Type.Literal('America/St_Lucia'),
          Type.Literal('America/St_Thomas'),
          Type.Literal('America/St_Vincent'),
          Type.Literal('America/Swift_Current'),
          Type.Literal('America/Tegucigalpa'),
          Type.Literal('America/Thule'),
          Type.Literal('America/Thunder_Bay'),
          Type.Literal('America/Tijuana'),
          Type.Literal('America/Toronto'),
          Type.Literal('America/Tortola'),
          Type.Literal('America/Vancouver'),
          Type.Literal('America/Virgin'),
          Type.Literal('America/Whitehorse'),
          Type.Literal('America/Winnipeg'),
          Type.Literal('America/Yakutat'),
          Type.Literal('America/Yellowknife'),
          Type.Literal('Antarctica/Casey'),
          Type.Literal('Antarctica/Davis'),
          Type.Literal('Antarctica/DumontDUrville'),
          Type.Literal('Antarctica/Macquarie'),
          Type.Literal('Antarctica/Mawson'),
          Type.Literal('Antarctica/McMurdo'),
          Type.Literal('Antarctica/Palmer'),
          Type.Literal('Antarctica/Rothera'),
          Type.Literal('Antarctica/South_Pole'),
          Type.Literal('Antarctica/Syowa'),
          Type.Literal('Antarctica/Troll'),
          Type.Literal('Antarctica/Vostok'),
          Type.Literal('Arctic/Longyearbyen'),
          Type.Literal('Asia/Aden'),
          Type.Literal('Asia/Almaty'),
          Type.Literal('Asia/Amman'),
          Type.Literal('Asia/Anadyr'),
          Type.Literal('Asia/Aqtau'),
          Type.Literal('Asia/Aqtobe'),
          Type.Literal('Asia/Ashgabat'),
          Type.Literal('Asia/Ashkhabad'),
          Type.Literal('Asia/Atyrau'),
          Type.Literal('Asia/Baghdad'),
          Type.Literal('Asia/Bahrain'),
          Type.Literal('Asia/Baku'),
          Type.Literal('Asia/Bangkok'),
          Type.Literal('Asia/Barnaul'),
          Type.Literal('Asia/Beirut'),
          Type.Literal('Asia/Bishkek'),
          Type.Literal('Asia/Brunei'),
          Type.Literal('Asia/Calcutta'),
          Type.Literal('Asia/Chita'),
          Type.Literal('Asia/Choibalsan'),
          Type.Literal('Asia/Chongqing'),
          Type.Literal('Asia/Chungking'),
          Type.Literal('Asia/Colombo'),
          Type.Literal('Asia/Dacca'),
          Type.Literal('Asia/Damascus'),
          Type.Literal('Asia/Dhaka'),
          Type.Literal('Asia/Dili'),
          Type.Literal('Asia/Dubai'),
          Type.Literal('Asia/Dushanbe'),
          Type.Literal('Asia/Famagusta'),
          Type.Literal('Asia/Gaza'),
          Type.Literal('Asia/Harbin'),
          Type.Literal('Asia/Hebron'),
          Type.Literal('Asia/Ho_Chi_Minh'),
          Type.Literal('Asia/Hong_Kong'),
          Type.Literal('Asia/Hovd'),
          Type.Literal('Asia/Irkutsk'),
          Type.Literal('Asia/Istanbul'),
          Type.Literal('Asia/Jakarta'),
          Type.Literal('Asia/Jayapura'),
          Type.Literal('Asia/Jerusalem'),
          Type.Literal('Asia/Kabul'),
          Type.Literal('Asia/Kamchatka'),
          Type.Literal('Asia/Karachi'),
          Type.Literal('Asia/Kashgar'),
          Type.Literal('Asia/Kathmandu'),
          Type.Literal('Asia/Katmandu'),
          Type.Literal('Asia/Khandyga'),
          Type.Literal('Asia/Kolkata'),
          Type.Literal('Asia/Krasnoyarsk'),
          Type.Literal('Asia/Kuala_Lumpur'),
          Type.Literal('Asia/Kuching'),
          Type.Literal('Asia/Kuwait'),
          Type.Literal('Asia/Macao'),
          Type.Literal('Asia/Macau'),
          Type.Literal('Asia/Magadan'),
          Type.Literal('Asia/Makassar'),
          Type.Literal('Asia/Manila'),
          Type.Literal('Asia/Muscat'),
          Type.Literal('Asia/Nicosia'),
          Type.Literal('Asia/Novokuznetsk'),
          Type.Literal('Asia/Novosibirsk'),
          Type.Literal('Asia/Omsk'),
          Type.Literal('Asia/Oral'),
          Type.Literal('Asia/Phnom_Penh'),
          Type.Literal('Asia/Pontianak'),
          Type.Literal('Asia/Pyongyang'),
          Type.Literal('Asia/Qatar'),
          Type.Literal('Asia/Qostanay'),
          Type.Literal('Asia/Qyzylorda'),
          Type.Literal('Asia/Rangoon'),
          Type.Literal('Asia/Riyadh'),
          Type.Literal('Asia/Saigon'),
          Type.Literal('Asia/Sakhalin'),
          Type.Literal('Asia/Samarkand'),
          Type.Literal('Asia/Seoul'),
          Type.Literal('Asia/Shanghai'),
          Type.Literal('Asia/Singapore'),
          Type.Literal('Asia/Srednekolymsk'),
          Type.Literal('Asia/Taipei'),
          Type.Literal('Asia/Tashkent'),
          Type.Literal('Asia/Tbilisi'),
          Type.Literal('Asia/Tehran'),
          Type.Literal('Asia/Tel_Aviv'),
          Type.Literal('Asia/Thimbu'),
          Type.Literal('Asia/Thimphu'),
          Type.Literal('Asia/Tokyo'),
          Type.Literal('Asia/Tomsk'),
          Type.Literal('Asia/Ujung_Pandang'),
          Type.Literal('Asia/Ulaanbaatar'),
          Type.Literal('Asia/Ulan_Bator'),
          Type.Literal('Asia/Urumqi'),
          Type.Literal('Asia/Ust-Nera'),
          Type.Literal('Asia/Vientiane'),
          Type.Literal('Asia/Vladivostok'),
          Type.Literal('Asia/Yakutsk'),
          Type.Literal('Asia/Yangon'),
          Type.Literal('Asia/Yekaterinburg'),
          Type.Literal('Asia/Yerevan'),
          Type.Literal('Atlantic/Azores'),
          Type.Literal('Atlantic/Bermuda'),
          Type.Literal('Atlantic/Canary'),
          Type.Literal('Atlantic/Cape_Verde'),
          Type.Literal('Atlantic/Faeroe'),
          Type.Literal('Atlantic/Faroe'),
          Type.Literal('Atlantic/Jan_Mayen'),
          Type.Literal('Atlantic/Madeira'),
          Type.Literal('Atlantic/Reykjavik'),
          Type.Literal('Atlantic/South_Georgia'),
          Type.Literal('Atlantic/St_Helena'),
          Type.Literal('Atlantic/Stanley'),
          Type.Literal('Australia/ACT'),
          Type.Literal('Australia/Adelaide'),
          Type.Literal('Australia/Brisbane'),
          Type.Literal('Australia/Broken_Hill'),
          Type.Literal('Australia/Canberra'),
          Type.Literal('Australia/Currie'),
          Type.Literal('Australia/Darwin'),
          Type.Literal('Australia/Eucla'),
          Type.Literal('Australia/Hobart'),
          Type.Literal('Australia/LHI'),
          Type.Literal('Australia/Lindeman'),
          Type.Literal('Australia/Lord_Howe'),
          Type.Literal('Australia/Melbourne'),
          Type.Literal('Australia/NSW'),
          Type.Literal('Australia/North'),
          Type.Literal('Australia/Perth'),
          Type.Literal('Australia/Queensland'),
          Type.Literal('Australia/South'),
          Type.Literal('Australia/Sydney'),
          Type.Literal('Australia/Tasmania'),
          Type.Literal('Australia/Victoria'),
          Type.Literal('Australia/West'),
          Type.Literal('Australia/Yancowinna'),
          Type.Literal('Brazil/Acre'),
          Type.Literal('Brazil/DeNoronha'),
          Type.Literal('Brazil/East'),
          Type.Literal('Brazil/West'),
          Type.Literal('CET'),
          Type.Literal('CST6CDT'),
          Type.Literal('Canada/Atlantic'),
          Type.Literal('Canada/Central'),
          Type.Literal('Canada/Eastern'),
          Type.Literal('Canada/Mountain'),
          Type.Literal('Canada/Newfoundland'),
          Type.Literal('Canada/Pacific'),
          Type.Literal('Canada/Saskatchewan'),
          Type.Literal('Canada/Yukon'),
          Type.Literal('Chile/Continental'),
          Type.Literal('Chile/EasterIsland'),
          Type.Literal('Cuba'),
          Type.Literal('EET'),
          Type.Literal('EST'),
          Type.Literal('EST5EDT'),
          Type.Literal('Egypt'),
          Type.Literal('Eire'),
          Type.Literal('Etc/GMT'),
          Type.Literal('Etc/GMT+0'),
          Type.Literal('Etc/GMT+1'),
          Type.Literal('Etc/GMT+10'),
          Type.Literal('Etc/GMT+11'),
          Type.Literal('Etc/GMT+12'),
          Type.Literal('Etc/GMT+2'),
          Type.Literal('Etc/GMT+3'),
          Type.Literal('Etc/GMT+4'),
          Type.Literal('Etc/GMT+5'),
          Type.Literal('Etc/GMT+6'),
          Type.Literal('Etc/GMT+7'),
          Type.Literal('Etc/GMT+8'),
          Type.Literal('Etc/GMT+9'),
          Type.Literal('Etc/GMT-0'),
          Type.Literal('Etc/GMT-1'),
          Type.Literal('Etc/GMT-10'),
          Type.Literal('Etc/GMT-11'),
          Type.Literal('Etc/GMT-12'),
          Type.Literal('Etc/GMT-13'),
          Type.Literal('Etc/GMT-14'),
          Type.Literal('Etc/GMT-2'),
          Type.Literal('Etc/GMT-3'),
          Type.Literal('Etc/GMT-4'),
          Type.Literal('Etc/GMT-5'),
          Type.Literal('Etc/GMT-6'),
          Type.Literal('Etc/GMT-7'),
          Type.Literal('Etc/GMT-8'),
          Type.Literal('Etc/GMT-9'),
          Type.Literal('Etc/GMT0'),
          Type.Literal('Etc/Greenwich'),
          Type.Literal('Etc/UCT'),
          Type.Literal('Etc/UTC'),
          Type.Literal('Etc/Universal'),
          Type.Literal('Etc/Zulu'),
          Type.Literal('Europe/Amsterdam'),
          Type.Literal('Europe/Andorra'),
          Type.Literal('Europe/Astrakhan'),
          Type.Literal('Europe/Athens'),
          Type.Literal('Europe/Belfast'),
          Type.Literal('Europe/Belgrade'),
          Type.Literal('Europe/Berlin'),
          Type.Literal('Europe/Bratislava'),
          Type.Literal('Europe/Brussels'),
          Type.Literal('Europe/Bucharest'),
          Type.Literal('Europe/Budapest'),
          Type.Literal('Europe/Busingen'),
          Type.Literal('Europe/Chisinau'),
          Type.Literal('Europe/Copenhagen'),
          Type.Literal('Europe/Dublin'),
          Type.Literal('Europe/Gibraltar'),
          Type.Literal('Europe/Guernsey'),
          Type.Literal('Europe/Helsinki'),
          Type.Literal('Europe/Isle_of_Man'),
          Type.Literal('Europe/Istanbul'),
          Type.Literal('Europe/Jersey'),
          Type.Literal('Europe/Kaliningrad'),
          Type.Literal('Europe/Kiev'),
          Type.Literal('Europe/Kirov'),
          Type.Literal('Europe/Kyiv'),
          Type.Literal('Europe/Lisbon'),
          Type.Literal('Europe/Ljubljana'),
          Type.Literal('Europe/London'),
          Type.Literal('Europe/Luxembourg'),
          Type.Literal('Europe/Madrid'),
          Type.Literal('Europe/Malta'),
          Type.Literal('Europe/Mariehamn'),
          Type.Literal('Europe/Minsk'),
          Type.Literal('Europe/Monaco'),
          Type.Literal('Europe/Moscow'),
          Type.Literal('Europe/Nicosia'),
          Type.Literal('Europe/Oslo'),
          Type.Literal('Europe/Paris'),
          Type.Literal('Europe/Podgorica'),
          Type.Literal('Europe/Prague'),
          Type.Literal('Europe/Riga'),
          Type.Literal('Europe/Rome'),
          Type.Literal('Europe/Samara'),
          Type.Literal('Europe/San_Marino'),
          Type.Literal('Europe/Sarajevo'),
          Type.Literal('Europe/Saratov'),
          Type.Literal('Europe/Simferopol'),
          Type.Literal('Europe/Skopje'),
          Type.Literal('Europe/Sofia'),
          Type.Literal('Europe/Stockholm'),
          Type.Literal('Europe/Tallinn'),
          Type.Literal('Europe/Tirane'),
          Type.Literal('Europe/Tiraspol'),
          Type.Literal('Europe/Ulyanovsk'),
          Type.Literal('Europe/Uzhgorod'),
          Type.Literal('Europe/Vaduz'),
          Type.Literal('Europe/Vatican'),
          Type.Literal('Europe/Vienna'),
          Type.Literal('Europe/Vilnius'),
          Type.Literal('Europe/Volgograd'),
          Type.Literal('Europe/Warsaw'),
          Type.Literal('Europe/Zagreb'),
          Type.Literal('Europe/Zaporozhye'),
          Type.Literal('Europe/Zurich'),
          Type.Literal('GB'),
          Type.Literal('GB-Eire'),
          Type.Literal('GMT'),
          Type.Literal('GMT+0'),
          Type.Literal('GMT-0'),
          Type.Literal('GMT0'),
          Type.Literal('Greenwich'),
          Type.Literal('HST'),
          Type.Literal('Hongkong'),
          Type.Literal('Iceland'),
          Type.Literal('Indian/Antananarivo'),
          Type.Literal('Indian/Chagos'),
          Type.Literal('Indian/Christmas'),
          Type.Literal('Indian/Cocos'),
          Type.Literal('Indian/Comoro'),
          Type.Literal('Indian/Kerguelen'),
          Type.Literal('Indian/Mahe'),
          Type.Literal('Indian/Maldives'),
          Type.Literal('Indian/Mauritius'),
          Type.Literal('Indian/Mayotte'),
          Type.Literal('Indian/Reunion'),
          Type.Literal('Iran'),
          Type.Literal('Israel'),
          Type.Literal('Jamaica'),
          Type.Literal('Japan'),
          Type.Literal('Kwajalein'),
          Type.Literal('Libya'),
          Type.Literal('MET'),
          Type.Literal('MST'),
          Type.Literal('MST7MDT'),
          Type.Literal('Mexico/BajaNorte'),
          Type.Literal('Mexico/BajaSur'),
          Type.Literal('Mexico/General'),
          Type.Literal('NZ'),
          Type.Literal('NZ-CHAT'),
          Type.Literal('Navajo'),
          Type.Literal('PRC'),
          Type.Literal('PST8PDT'),
          Type.Literal('Pacific/Apia'),
          Type.Literal('Pacific/Auckland'),
          Type.Literal('Pacific/Bougainville'),
          Type.Literal('Pacific/Chatham'),
          Type.Literal('Pacific/Chuuk'),
          Type.Literal('Pacific/Easter'),
          Type.Literal('Pacific/Efate'),
          Type.Literal('Pacific/Enderbury'),
          Type.Literal('Pacific/Fakaofo'),
          Type.Literal('Pacific/Fiji'),
          Type.Literal('Pacific/Funafuti'),
          Type.Literal('Pacific/Galapagos'),
          Type.Literal('Pacific/Gambier'),
          Type.Literal('Pacific/Guadalcanal'),
          Type.Literal('Pacific/Guam'),
          Type.Literal('Pacific/Honolulu'),
          Type.Literal('Pacific/Johnston'),
          Type.Literal('Pacific/Kanton'),
          Type.Literal('Pacific/Kiritimati'),
          Type.Literal('Pacific/Kosrae'),
          Type.Literal('Pacific/Kwajalein'),
          Type.Literal('Pacific/Majuro'),
          Type.Literal('Pacific/Marquesas'),
          Type.Literal('Pacific/Midway'),
          Type.Literal('Pacific/Nauru'),
          Type.Literal('Pacific/Niue'),
          Type.Literal('Pacific/Norfolk'),
          Type.Literal('Pacific/Noumea'),
          Type.Literal('Pacific/Pago_Pago'),
          Type.Literal('Pacific/Palau'),
          Type.Literal('Pacific/Pitcairn'),
          Type.Literal('Pacific/Pohnpei'),
          Type.Literal('Pacific/Ponape'),
          Type.Literal('Pacific/Port_Moresby'),
          Type.Literal('Pacific/Rarotonga'),
          Type.Literal('Pacific/Saipan'),
          Type.Literal('Pacific/Samoa'),
          Type.Literal('Pacific/Tahiti'),
          Type.Literal('Pacific/Tarawa'),
          Type.Literal('Pacific/Tongatapu'),
          Type.Literal('Pacific/Truk'),
          Type.Literal('Pacific/Wake'),
          Type.Literal('Pacific/Wallis'),
          Type.Literal('Pacific/Yap'),
          Type.Literal('Poland'),
          Type.Literal('Portugal'),
          Type.Literal('ROC'),
          Type.Literal('ROK'),
          Type.Literal('Singapore'),
          Type.Literal('Turkey'),
          Type.Literal('UCT'),
          Type.Literal('US/Alaska'),
          Type.Literal('US/Aleutian'),
          Type.Literal('US/Arizona'),
          Type.Literal('US/Central'),
          Type.Literal('US/East-Indiana'),
          Type.Literal('US/Eastern'),
          Type.Literal('US/Hawaii'),
          Type.Literal('US/Indiana-Starke'),
          Type.Literal('US/Michigan'),
          Type.Literal('US/Mountain'),
          Type.Literal('US/Pacific'),
          Type.Literal('US/Samoa'),
          Type.Literal('UTC'),
          Type.Literal('Universal'),
          Type.Literal('W-SU'),
          Type.Literal('WET'),
          Type.Literal('Zulu'),
        ],
        { description: 'A timezone string that represents the location of the timezone.' },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('Alert'), Type.Literal('Report')], {
        description: 'The report schedule type',
      }),
    ),
    validator_config_json: Type.Optional(ValidatorConfigJSONSchema),
    validator_type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('not null'), Type.Literal('operator')], {
          description:
            'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
        }),
        Type.Null(),
      ]),
    ),
    working_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            "If an alert is staled at a working state, how long until it's state is reset to error",
          examples: [3600],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ReportScheduleRestApi.put' },
)

export type ReportScheduleRestApiPut = Static<typeof ReportScheduleRestApiPutSchema>

export const RoleGroupPutSchemaSchema = Type.Object(
  { group_ids: Type.Array(Type.Integer(), { description: 'List of group ids' }) },
  { ref: 'RoleGroupPutSchema' },
)

export type RoleGroupPutSchema = Static<typeof RoleGroupPutSchemaSchema>

export const RolePermissionListSchemaSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    permission_name: Type.Optional(Type.String()),
    view_menu_name: Type.Optional(Type.String()),
  },
  { ref: 'RolePermissionListSchema' },
)

export type RolePermissionListSchema = Static<typeof RolePermissionListSchemaSchema>

export const RolePermissionPostSchemaSchema = Type.Object(
  {
    permission_view_menu_ids: Type.Array(Type.Integer(), {
      description: 'List of permission view menu id',
    }),
  },
  { ref: 'RolePermissionPostSchema' },
)

export type RolePermissionPostSchema = Static<typeof RolePermissionPostSchemaSchema>

export const RoleResponseSchemaSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    permission_ids: Type.Optional(Type.Array(Type.Integer())),
    user_ids: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'RoleResponseSchema' },
)

export type RoleResponseSchema = Static<typeof RoleResponseSchemaSchema>

export const RoleUserPutSchemaSchema = Type.Object(
  { user_ids: Type.Array(Type.Integer(), { description: 'List of user ids' }) },
  { ref: 'RoleUserPutSchema' },
)

export type RoleUserPutSchema = Static<typeof RoleUserPutSchemaSchema>

export const RolesResponseSchemaSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    ids: Type.Optional(Type.Array(Type.Integer())),
    result: Type.Optional(Type.Array(RoleResponseSchemaSchema)),
  },
  { ref: 'RolesResponseSchema' },
)

export type RolesResponseSchema = Static<typeof RolesResponseSchemaSchema>

export const SQLLabBootstrapDatabaseSchema = Type.Object(
  {
    allow_ctas: Type.Optional(Type.Boolean()),
    allow_cvas: Type.Optional(Type.Boolean()),
    allow_dml: Type.Optional(Type.Boolean()),
    allow_file_upload: Type.Optional(Type.Boolean()),
    allow_multi_catalog: Type.Optional(Type.Boolean()),
    allow_run_async: Type.Optional(Type.Boolean()),
    allows_cost_estimate: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allows_subquery: Type.Optional(Type.Boolean()),
    allows_virtual_table_explore: Type.Optional(Type.Boolean()),
    backend: Type.Optional(Type.String({ description: 'The database backend' })),
    database_name: Type.Optional(Type.String({ description: 'The database name' })),
    disable_data_preview: Type.Optional(Type.Boolean()),
    disable_drill_to_detail: Type.Optional(Type.Boolean()),
    engine_information: Type.Optional(EngineInformationSchema),
    expose_in_sqllab: Type.Optional(Type.Boolean()),
    force_ctas_schema: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer({ description: 'The database id' })),
  },
  { ref: 'SQLLabBootstrapDatabase' },
)

export type SQLLabBootstrapDatabase = Static<typeof SQLLabBootstrapDatabaseSchema>

export const TableSchema = Type.Object(
  {
    database_id: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    expanded: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    schema: Type.Optional(Type.String()),
    tab_state_id: Type.Optional(Type.Integer()),
    table: Type.Optional(Type.String()),
  },
  { ref: 'Table' },
)

export type Table = Static<typeof TableSchema>

export const TabStateSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    autorun: Type.Optional(Type.Boolean()),
    database_id: Type.Optional(Type.Integer()),
    extra_json: Type.Optional(Type.Object({})),
    hide_left_bar: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    latest_query: Type.Optional(QueryResultSchema),
    query_limit: Type.Optional(Type.Integer()),
    saved_query: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    schema: Type.Optional(Type.String()),
    sql: Type.Optional(Type.String()),
    table_schemas: Type.Optional(Type.Array(TableSchema)),
    user_id: Type.Optional(Type.Integer()),
  },
  { ref: 'TabState' },
)

export type TabState = Static<typeof TabStateSchema>

export const SQLLabBootstrapSchemaSchema = Type.Object(
  {
    active_tab: Type.Optional(TabStateSchema),
    databases: Type.Optional(Type.Record(Type.String(), SQLLabBootstrapDatabaseSchema)),
    queries: Type.Optional(Type.Record(Type.String(), QueryResultSchema)),
    tab_state_ids: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'SQLLabBootstrapSchema' },
)

export type SQLLabBootstrapSchema = Static<typeof SQLLabBootstrapSchemaSchema>

export const SavedQueryRestApiGetUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'SavedQueryRestApi.get.User' },
)

export type SavedQueryRestApiGetUser = Static<typeof SavedQueryRestApiGetUserSchema>

export const SavedQueryRestApiGetUser1Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'SavedQueryRestApi.get.User1' },
)

export type SavedQueryRestApiGetUser1 = Static<typeof SavedQueryRestApiGetUser1Schema>

export const SavedQueryRestApiGetDatabaseSchema = Type.Object(
  { database_name: Type.String({ maxLength: 250 }), id: Type.Optional(Type.Integer()) },
  { ref: 'SavedQueryRestApi.get.Database' },
)

export type SavedQueryRestApiGetDatabase = Static<typeof SavedQueryRestApiGetDatabaseSchema>

export const SavedQueryRestApiGetSchema = Type.Object(
  {
    catalog: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    changed_by: Type.Optional(SavedQueryRestApiGetUserSchema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(SavedQueryRestApiGetUser1Schema),
    database: Type.Optional(SavedQueryRestApiGetDatabaseSchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 128 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sql_tables: Type.Optional(Type.Any({ readOnly: true })),
    template_parameters: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SavedQueryRestApi.get' },
)

export type SavedQueryRestApiGet = Static<typeof SavedQueryRestApiGetSchema>

export const SavedQueryRestApiGetListUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'SavedQueryRestApi.get_list.User' },
)

export type SavedQueryRestApiGetListUser = Static<typeof SavedQueryRestApiGetListUserSchema>

export const SavedQueryRestApiGetListUser1Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'SavedQueryRestApi.get_list.User1' },
)

export type SavedQueryRestApiGetListUser1 = Static<typeof SavedQueryRestApiGetListUser1Schema>

export const SavedQueryRestApiGetListDatabaseSchema = Type.Object(
  { database_name: Type.String({ maxLength: 250 }), id: Type.Optional(Type.Integer()) },
  { ref: 'SavedQueryRestApi.get_list.Database' },
)

export type SavedQueryRestApiGetListDatabase = Static<typeof SavedQueryRestApiGetListDatabaseSchema>

export const SavedQueryRestApiGetListTagSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)]),
    ),
  },
  { ref: 'SavedQueryRestApi.get_list.Tag' },
)

export type SavedQueryRestApiGetListTag = Static<typeof SavedQueryRestApiGetListTagSchema>

export const SavedQueryRestApiGetListSchema = Type.Object(
  {
    catalog: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    changed_by: Type.Optional(SavedQueryRestApiGetListUserSchema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(SavedQueryRestApiGetListUser1Schema),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    database: Type.Optional(SavedQueryRestApiGetListDatabaseSchema),
    db_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extra: Type.Optional(Type.Any({ readOnly: true })),
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    last_run_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    rows: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 128 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sql_tables: Type.Optional(Type.Any({ readOnly: true })),
    tags: Type.Optional(Type.Array(SavedQueryRestApiGetListTagSchema)),
  },
  { ref: 'SavedQueryRestApi.get_list' },
)

export type SavedQueryRestApiGetList = Static<typeof SavedQueryRestApiGetListSchema>

export const SavedQueryRestApiPostSchema = Type.Object(
  {
    catalog: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    db_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extra_json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 128 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    template_parameters: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SavedQueryRestApi.post' },
)

export type SavedQueryRestApiPost = Static<typeof SavedQueryRestApiPostSchema>

export const SavedQueryRestApiPutSchema = Type.Object(
  {
    catalog: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    db_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extra_json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 128 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    template_parameters: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SavedQueryRestApi.put' },
)

export type SavedQueryRestApiPut = Static<typeof SavedQueryRestApiPutSchema>

export const SchemasResponseSchemaSchema = Type.Object(
  { result: Type.Optional(Type.Array(Type.String({ description: 'A database schema name' }))) },
  { ref: 'SchemasResponseSchema' },
)

export type SchemasResponseSchema = Static<typeof SchemasResponseSchemaSchema>

export const SelectStarResponseSchemaSchema = Type.Object(
  { result: Type.Optional(Type.String({ description: 'SQL select star' })) },
  { ref: 'SelectStarResponseSchema' },
)

export type SelectStarResponseSchema = Static<typeof SelectStarResponseSchemaSchema>

export const SemanticViewRestApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'SemanticViewRestApi.get' },
)

export type SemanticViewRestApiGet = Static<typeof SemanticViewRestApiGetSchema>

export const SemanticViewRestApiGetListSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'SemanticViewRestApi.get_list' },
)

export type SemanticViewRestApiGetList = Static<typeof SemanticViewRestApiGetListSchema>

export const SemanticViewRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'SemanticViewRestApi.post' },
)

export type SemanticViewRestApiPost = Static<typeof SemanticViewRestApiPostSchema>

export const SemanticViewRestApiPutSchema = Type.Object(
  {
    cache_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SemanticViewRestApi.put' },
)

export type SemanticViewRestApiPut = Static<typeof SemanticViewRestApiPutSchema>

export const SqlLabPermalinkSchemaSchema = Type.Object(
  {
    autorun: Type.Optional(Type.Boolean()),
    catalog: Type.Optional(
      Type.Union([Type.String({ description: 'The catalog name of the query' }), Type.Null()]),
    ),
    dbId: Type.Integer({ description: 'The id of the database' }),
    name: Type.String({ description: 'The label of the editor tab' }),
    schema: Type.Optional(
      Type.Union([Type.String({ description: 'The schema name of the query' }), Type.Null()]),
    ),
    sql: Type.String({ description: 'SQL query text' }),
    templateParams: Type.Optional(
      Type.Union([
        Type.String({ description: 'stringfied JSON string for template parameters' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SqlLabPermalinkSchema' },
)

export type SqlLabPermalinkSchema = Static<typeof SqlLabPermalinkSchemaSchema>

export const StopQuerySchemaSchema = Type.Object(
  { client_id: Type.String() },
  { ref: 'StopQuerySchema' },
)

export type StopQuerySchema = Static<typeof StopQuerySchemaSchema>

export const SubjectRestApiGetUser1Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'SubjectRestApi.get.User1' },
)

export type SubjectRestApiGetUser1 = Static<typeof SubjectRestApiGetUser1Schema>

export const SubjectRestApiGetGroupSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String({ maxLength: 512 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String({ maxLength: 150 }), Type.Null()])),
    name: Type.String({ maxLength: 100 }),
  },
  { ref: 'SubjectRestApi.get.Group' },
)

export type SubjectRestApiGetGroup = Static<typeof SubjectRestApiGetGroupSchema>

export const SubjectRestApiGetRoleSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.String({ maxLength: 64 }) },
  { ref: 'SubjectRestApi.get.Role' },
)

export type SubjectRestApiGetRole = Static<typeof SubjectRestApiGetRoleSchema>

export const SubjectRestApiGetUserSchema = Type.Object(
  {
    active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    email: Type.String({ maxLength: 320 }),
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
    username: Type.String({ maxLength: 128 }),
  },
  { ref: 'SubjectRestApi.get.User' },
)

export type SubjectRestApiGetUser = Static<typeof SubjectRestApiGetUserSchema>

export const SubjectRestApiGetSchema = Type.Object(
  {
    active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    changed_by: Type.Optional(SubjectRestApiGetUser1Schema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    extra_search: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    group: Type.Optional(SubjectRestApiGetGroupSchema),
    group_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    img: Type.Optional(Type.Any({ readOnly: true })),
    label: Type.String({ maxLength: 255 }),
    role: Type.Optional(SubjectRestApiGetRoleSchema),
    role_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
    secondary_label: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    type: Type.Integer(),
    user: Type.Optional(SubjectRestApiGetUserSchema),
    user_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'SubjectRestApi.get' },
)

export type SubjectRestApiGet = Static<typeof SubjectRestApiGetSchema>

export const SubjectRestApiGetListUserSchema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'SubjectRestApi.get_list.User' },
)

export type SubjectRestApiGetListUser = Static<typeof SubjectRestApiGetListUserSchema>

export const SubjectRestApiGetListSchema = Type.Object(
  {
    active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    changed_by: Type.Optional(SubjectRestApiGetListUserSchema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    extra_search: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    group_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    img: Type.Optional(Type.Any({ readOnly: true })),
    label: Type.String({ maxLength: 255 }),
    role_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
    secondary_label: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    type: Type.Integer(),
    user_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'SubjectRestApi.get_list' },
)

export type SubjectRestApiGetList = Static<typeof SubjectRestApiGetListSchema>

export const SubjectRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'SubjectRestApi.post' },
)

export type SubjectRestApiPost = Static<typeof SubjectRestApiPostSchema>

export const SubjectRestApiPutSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'SubjectRestApi.put' },
)

export type SubjectRestApiPut = Static<typeof SubjectRestApiPutSchema>

export const SupersetGroupApiGetRoleSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.String({ maxLength: 64 }) },
  { ref: 'SupersetGroupApi.get.Role' },
)

export type SupersetGroupApiGetRole = Static<typeof SupersetGroupApiGetRoleSchema>

export const SupersetGroupApiGetUserSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), username: Type.String({ maxLength: 128 }) },
  { ref: 'SupersetGroupApi.get.User' },
)

export type SupersetGroupApiGetUser = Static<typeof SupersetGroupApiGetUserSchema>

export const SupersetGroupApiGetSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String({ maxLength: 512 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String({ maxLength: 150 }), Type.Null()])),
    name: Type.String({ maxLength: 100 }),
    roles: Type.Optional(Type.Array(SupersetGroupApiGetRoleSchema)),
    users: Type.Optional(Type.Array(SupersetGroupApiGetUserSchema)),
  },
  { ref: 'SupersetGroupApi.get' },
)

export type SupersetGroupApiGet = Static<typeof SupersetGroupApiGetSchema>

export const SupersetGroupApiGetListRoleSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.String({ maxLength: 64 }) },
  { ref: 'SupersetGroupApi.get_list.Role' },
)

export type SupersetGroupApiGetListRole = Static<typeof SupersetGroupApiGetListRoleSchema>

export const SupersetGroupApiGetListUserSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), username: Type.String({ maxLength: 128 }) },
  { ref: 'SupersetGroupApi.get_list.User' },
)

export type SupersetGroupApiGetListUser = Static<typeof SupersetGroupApiGetListUserSchema>

export const SupersetGroupApiGetListSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String({ maxLength: 512 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String({ maxLength: 150 }), Type.Null()])),
    name: Type.String({ maxLength: 100 }),
    roles: Type.Optional(Type.Array(SupersetGroupApiGetListRoleSchema)),
    users: Type.Optional(Type.Array(SupersetGroupApiGetListUserSchema)),
  },
  { ref: 'SupersetGroupApi.get_list' },
)

export type SupersetGroupApiGetList = Static<typeof SupersetGroupApiGetListSchema>

export const SupersetGroupApiPostSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 512, description: 'Group description' }),
        Type.Null(),
      ]),
    ),
    label: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 150, description: 'Group label' }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100, description: 'Group name' }),
    roles: Type.Optional(Type.Array(Type.Integer(), { description: 'Group roles' })),
    users: Type.Optional(Type.Array(Type.Integer(), { description: 'Group users' })),
  },
  { ref: 'SupersetGroupApi.post' },
)

export type SupersetGroupApiPost = Static<typeof SupersetGroupApiPostSchema>

export const SupersetGroupApiPutSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 512, description: 'Group description' }),
        Type.Null(),
      ]),
    ),
    label: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 150, description: 'Group label' }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 100, description: 'Group name' })),
    roles: Type.Optional(Type.Array(Type.Integer(), { description: 'Group roles' })),
    users: Type.Optional(Type.Array(Type.Integer(), { description: 'Group users' })),
  },
  { ref: 'SupersetGroupApi.put' },
)

export type SupersetGroupApiPut = Static<typeof SupersetGroupApiPutSchema>

export const SupersetPermissionViewMenuApiGetPermissionSchema = Type.Object(
  { name: Type.String({ maxLength: 100 }) },
  { ref: 'SupersetPermissionViewMenuApi.get.Permission' },
)

export type SupersetPermissionViewMenuApiGetPermission = Static<
  typeof SupersetPermissionViewMenuApiGetPermissionSchema
>

export const SupersetPermissionViewMenuApiGetViewMenuSchema = Type.Object(
  { name: Type.String({ maxLength: 250 }) },
  { ref: 'SupersetPermissionViewMenuApi.get.ViewMenu' },
)

export type SupersetPermissionViewMenuApiGetViewMenu = Static<
  typeof SupersetPermissionViewMenuApiGetViewMenuSchema
>

export const SupersetPermissionViewMenuApiGetSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    permission: SupersetPermissionViewMenuApiGetPermissionSchema,
    view_menu: SupersetPermissionViewMenuApiGetViewMenuSchema,
  },
  { ref: 'SupersetPermissionViewMenuApi.get' },
)

export type SupersetPermissionViewMenuApiGet = Static<typeof SupersetPermissionViewMenuApiGetSchema>

export const SupersetPermissionViewMenuApiGetListPermissionSchema = Type.Object(
  { name: Type.String({ maxLength: 100 }) },
  { ref: 'SupersetPermissionViewMenuApi.get_list.Permission' },
)

export type SupersetPermissionViewMenuApiGetListPermission = Static<
  typeof SupersetPermissionViewMenuApiGetListPermissionSchema
>

export const SupersetPermissionViewMenuApiGetListViewMenuSchema = Type.Object(
  { name: Type.String({ maxLength: 250 }) },
  { ref: 'SupersetPermissionViewMenuApi.get_list.ViewMenu' },
)

export type SupersetPermissionViewMenuApiGetListViewMenu = Static<
  typeof SupersetPermissionViewMenuApiGetListViewMenuSchema
>

export const SupersetPermissionViewMenuApiGetListSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    permission: SupersetPermissionViewMenuApiGetListPermissionSchema,
    view_menu: SupersetPermissionViewMenuApiGetListViewMenuSchema,
  },
  { ref: 'SupersetPermissionViewMenuApi.get_list' },
)

export type SupersetPermissionViewMenuApiGetList = Static<
  typeof SupersetPermissionViewMenuApiGetListSchema
>

export const SupersetPermissionViewMenuApiPostSchema = Type.Object(
  {
    permission_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
    view_menu_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
  },
  { ref: 'SupersetPermissionViewMenuApi.post' },
)

export type SupersetPermissionViewMenuApiPost = Static<
  typeof SupersetPermissionViewMenuApiPostSchema
>

export const SupersetPermissionViewMenuApiPutSchema = Type.Object(
  {
    permission_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
    view_menu_id: Type.Optional(Type.Union([Type.Any({ default: null }), Type.Null()])),
  },
  { ref: 'SupersetPermissionViewMenuApi.put' },
)

export type SupersetPermissionViewMenuApiPut = Static<typeof SupersetPermissionViewMenuApiPutSchema>

export const SupersetRoleApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.String({ maxLength: 64 }) },
  { ref: 'SupersetRoleApi.get' },
)

export type SupersetRoleApiGet = Static<typeof SupersetRoleApiGetSchema>

export const SupersetRoleApiGetListSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.String({ maxLength: 64 }) },
  { ref: 'SupersetRoleApi.get_list' },
)

export type SupersetRoleApiGetList = Static<typeof SupersetRoleApiGetListSchema>

export const SupersetRoleApiPostSchema = Type.Object(
  { name: Type.String({ maxLength: 64 }) },
  { ref: 'SupersetRoleApi.post' },
)

export type SupersetRoleApiPost = Static<typeof SupersetRoleApiPostSchema>

export const SupersetRoleApiPutSchema = Type.Object(
  { name: Type.String({ maxLength: 64 }) },
  { ref: 'SupersetRoleApi.put' },
)

export type SupersetRoleApiPut = Static<typeof SupersetRoleApiPutSchema>

export const SupersetUserApiGetUser1Schema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'SupersetUserApi.get.User1' },
)

export type SupersetUserApiGetUser1 = Static<typeof SupersetUserApiGetUser1Schema>

export const SupersetUserApiGetUserSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'SupersetUserApi.get.User' },
)

export type SupersetUserApiGetUser = Static<typeof SupersetUserApiGetUserSchema>

export const SupersetUserApiGetGroupSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String({ maxLength: 512 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String({ maxLength: 150 }), Type.Null()])),
    name: Type.String({ maxLength: 100 }),
  },
  { ref: 'SupersetUserApi.get.Group' },
)

export type SupersetUserApiGetGroup = Static<typeof SupersetUserApiGetGroupSchema>

export const SupersetUserApiGetRoleSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.String({ maxLength: 64 }) },
  { ref: 'SupersetUserApi.get.Role' },
)

export type SupersetUserApiGetRole = Static<typeof SupersetUserApiGetRoleSchema>

export const SupersetUserApiGetSchema = Type.Object(
  {
    active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    changed_by: Type.Optional(SupersetUserApiGetUser1Schema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    created_by: Type.Optional(SupersetUserApiGetUserSchema),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    email: Type.String({ maxLength: 320 }),
    fail_login_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    first_name: Type.String({ maxLength: 64 }),
    groups: Type.Optional(Type.Array(SupersetUserApiGetGroupSchema)),
    id: Type.Optional(Type.Integer()),
    last_login: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    last_name: Type.String({ maxLength: 64 }),
    login_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    roles: Type.Optional(Type.Array(SupersetUserApiGetRoleSchema)),
    username: Type.String({ maxLength: 128 }),
  },
  { ref: 'SupersetUserApi.get' },
)

export type SupersetUserApiGet = Static<typeof SupersetUserApiGetSchema>

export const SupersetUserApiGetListUser1Schema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'SupersetUserApi.get_list.User1' },
)

export type SupersetUserApiGetListUser1 = Static<typeof SupersetUserApiGetListUser1Schema>

export const SupersetUserApiGetListUserSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'SupersetUserApi.get_list.User' },
)

export type SupersetUserApiGetListUser = Static<typeof SupersetUserApiGetListUserSchema>

export const SupersetUserApiGetListGroupSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String({ maxLength: 512 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String({ maxLength: 150 }), Type.Null()])),
    name: Type.String({ maxLength: 100 }),
  },
  { ref: 'SupersetUserApi.get_list.Group' },
)

export type SupersetUserApiGetListGroup = Static<typeof SupersetUserApiGetListGroupSchema>

export const SupersetUserApiGetListRoleSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.String({ maxLength: 64 }) },
  { ref: 'SupersetUserApi.get_list.Role' },
)

export type SupersetUserApiGetListRole = Static<typeof SupersetUserApiGetListRoleSchema>

export const SupersetUserApiGetListSchema = Type.Object(
  {
    active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    changed_by: Type.Optional(SupersetUserApiGetListUser1Schema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    created_by: Type.Optional(SupersetUserApiGetListUserSchema),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    email: Type.String({ maxLength: 320 }),
    fail_login_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    first_name: Type.String({ maxLength: 64 }),
    groups: Type.Optional(Type.Array(SupersetUserApiGetListGroupSchema)),
    id: Type.Optional(Type.Integer()),
    last_login: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    last_name: Type.String({ maxLength: 64 }),
    login_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    roles: Type.Optional(Type.Array(SupersetUserApiGetListRoleSchema)),
    username: Type.String({ maxLength: 128 }),
  },
  { ref: 'SupersetUserApi.get_list' },
)

export type SupersetUserApiGetList = Static<typeof SupersetUserApiGetListSchema>

export const SupersetUserApiPostSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          "Is user active?It's not a good policy to remove a user, just make it inactive",
      }),
    ),
    email: Type.String({ description: "The user's email" }),
    first_name: Type.String({ description: "The user's first name" }),
    groups: Type.Optional(Type.Array(Type.Integer(), { description: "The user's roles" })),
    last_name: Type.String({ description: "The user's last name" }),
    password: Type.String({ description: "The user's password for authentication" }),
    roles: Type.Optional(Type.Array(Type.Integer(), { description: "The user's roles" })),
    username: Type.String({ minLength: 1, maxLength: 250, description: "The user's username" }),
  },
  { ref: 'SupersetUserApi.post' },
)

export type SupersetUserApiPost = Static<typeof SupersetUserApiPostSchema>

export const SupersetUserApiPutSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          "Is user active?It's not a good policy to remove a user, just make it inactive",
      }),
    ),
    email: Type.Optional(Type.String({ description: "The user's email" })),
    first_name: Type.Optional(Type.String({ description: "The user's first name" })),
    groups: Type.Optional(Type.Array(Type.Integer(), { description: "The user's roles" })),
    last_name: Type.Optional(Type.String({ description: "The user's last name" })),
    password: Type.Optional(Type.String({ description: "The user's password for authentication" })),
    roles: Type.Optional(Type.Array(Type.Integer(), { description: "The user's roles" })),
    username: Type.Optional(
      Type.String({ minLength: 1, maxLength: 250, description: "The user's username" }),
    ),
  },
  { ref: 'SupersetUserApi.put' },
)

export type SupersetUserApiPut = Static<typeof SupersetUserApiPutSchema>

export const TabSchema = Type.Cyclic(
  {
    TabSchema: Type.Object({
      children: Type.Optional(Type.Array(Type.Ref('TabSchema'))),
      parents: Type.Optional(Type.Array(Type.String())),
      title: Type.Optional(Type.String()),
      value: Type.Optional(Type.String()),
    }),
  },
  'TabSchema',
  { ref: 'Tab' },
)

export type Tab = Static<typeof TabSchema>

export const TableExtraMetadataResponseSchemaSchema = Type.Object(
  {
    clustering: Type.Optional(Type.Object({})),
    metadata: Type.Optional(Type.Object({})),
    partitions: Type.Optional(Type.Object({})),
  },
  { ref: 'TableExtraMetadataResponseSchema' },
)

export type TableExtraMetadataResponseSchema = Static<typeof TableExtraMetadataResponseSchemaSchema>

export const TableMetadataColumnsResponseSchema = Type.Object(
  {
    duplicates_constraint: Type.Optional(Type.String()),
    keys: Type.Optional(Type.Array(Type.String(), { description: '' })),
    longType: Type.Optional(
      Type.String({ description: 'The actual backend long type for the column' }),
    ),
    name: Type.Optional(Type.String({ description: 'The column name' })),
    type: Type.Optional(Type.String({ description: 'The column type' })),
  },
  { ref: 'TableMetadataColumnsResponse' },
)

export type TableMetadataColumnsResponse = Static<typeof TableMetadataColumnsResponseSchema>

export const TableMetadataOptionsResponseSchema = Type.Object(
  {
    deferrable: Type.Optional(Type.Boolean()),
    initially: Type.Optional(Type.Boolean()),
    match: Type.Optional(Type.Boolean()),
    ondelete: Type.Optional(Type.Boolean()),
    onupdate: Type.Optional(Type.Boolean()),
  },
  { ref: 'TableMetadataOptionsResponse' },
)

export type TableMetadataOptionsResponse = Static<typeof TableMetadataOptionsResponseSchema>

export const TableMetadataForeignKeysIndexesResponseSchema = Type.Object(
  {
    column_names: Type.Optional(
      Type.Array(
        Type.String({
          description: 'A list of column names that compose the foreign key or  index',
        }),
      ),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the foreign key or index' })),
    options: Type.Optional(TableMetadataOptionsResponseSchema),
    referred_columns: Type.Optional(Type.Array(Type.String())),
    referred_schema: Type.Optional(Type.String()),
    referred_table: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'TableMetadataForeignKeysIndexesResponse' },
)

export type TableMetadataForeignKeysIndexesResponse = Static<
  typeof TableMetadataForeignKeysIndexesResponseSchema
>

export const TableMetadataPrimaryKeyResponseSchema = Type.Object(
  {
    column_names: Type.Optional(
      Type.Array(
        Type.String({ description: 'A list of column names that compose the primary key' }),
      ),
    ),
    name: Type.Optional(Type.String({ description: 'The primary key index name' })),
    type: Type.Optional(Type.String()),
  },
  { ref: 'TableMetadataPrimaryKeyResponse' },
)

export type TableMetadataPrimaryKeyResponse = Static<typeof TableMetadataPrimaryKeyResponseSchema>

export const TableMetadataResponseSchemaSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(TableMetadataColumnsResponseSchema, {
        description: 'A list of columns and their metadata',
      }),
    ),
    foreignKeys: Type.Optional(
      Type.Array(TableMetadataForeignKeysIndexesResponseSchema, {
        description: 'A list of foreign keys and their metadata',
      }),
    ),
    indexes: Type.Optional(
      Type.Array(TableMetadataForeignKeysIndexesResponseSchema, {
        description: 'A list of indexes and their metadata',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the table' })),
    primaryKey: Type.Optional(TableMetadataPrimaryKeyResponseSchema),
    selectStar: Type.Optional(Type.String({ description: 'SQL select star' })),
  },
  { ref: 'TableMetadataResponseSchema' },
)

export type TableMetadataResponseSchema = Static<typeof TableMetadataResponseSchemaSchema>

export const TabsPayloadSchemaSchema = Type.Object(
  {
    all_tabs: Type.Optional(Type.Record(Type.String(), Type.String())),
    tab_tree: Type.Optional(Type.Array(TabSchema)),
  },
  { ref: 'TabsPayloadSchema' },
)

export type TabsPayloadSchema = Static<typeof TabsPayloadSchemaSchema>

export const TagGetResponseSchemaSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'TagGetResponseSchema' },
)

export type TagGetResponseSchema = Static<typeof TagGetResponseSchemaSchema>

export const TagObjectSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.String({ minLength: 1 })),
    objects_to_tag: Type.Optional(Type.Array(Type.Any(), { description: 'Objects to tag' })),
  },
  { ref: 'TagObject' },
)

export type TagObject = Static<typeof TagObjectSchema>

export const TagPostBulkResponseObjectSchema = Type.Object(
  {
    objects_skipped: Type.Optional(Type.Array(Type.Any(), { description: 'Objects to tag' })),
    objects_tagged: Type.Optional(Type.Array(Type.Any(), { description: 'Objects to tag' })),
  },
  { ref: 'TagPostBulkResponseObject' },
)

export type TagPostBulkResponseObject = Static<typeof TagPostBulkResponseObjectSchema>

export const TagPostBulkResponseSchemaSchema = Type.Object(
  { result: Type.Optional(TagPostBulkResponseObjectSchema) },
  { ref: 'TagPostBulkResponseSchema' },
)

export type TagPostBulkResponseSchema = Static<typeof TagPostBulkResponseSchemaSchema>

export const TagPostBulkSchemaSchema = Type.Object(
  { tags: Type.Optional(Type.Array(TagObjectSchema)) },
  { ref: 'TagPostBulkSchema' },
)

export type TagPostBulkSchema = Static<typeof TagPostBulkSchemaSchema>

export const TagRestApiGetUserSchema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'TagRestApi.get.User' },
)

export type TagRestApiGetUser = Static<typeof TagRestApiGetUserSchema>

export const TagRestApiGetUser1Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'TagRestApi.get.User1' },
)

export type TagRestApiGetUser1 = Static<typeof TagRestApiGetUser1Schema>

export const TagRestApiGetSchema = Type.Object(
  {
    changed_by: Type.Optional(TagRestApiGetUserSchema),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(TagRestApiGetUser1Schema),
    created_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)]),
    ),
  },
  { ref: 'TagRestApi.get' },
)

export type TagRestApiGet = Static<typeof TagRestApiGetSchema>

export const TagRestApiGetListUserSchema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'TagRestApi.get_list.User' },
)

export type TagRestApiGetListUser = Static<typeof TagRestApiGetListUserSchema>

export const TagRestApiGetListUser1Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'TagRestApi.get_list.User1' },
)

export type TagRestApiGetListUser1 = Static<typeof TagRestApiGetListUser1Schema>

export const TagRestApiGetListSchema = Type.Object(
  {
    changed_by: Type.Optional(TagRestApiGetListUserSchema),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(TagRestApiGetListUser1Schema),
    created_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)]),
    ),
  },
  { ref: 'TagRestApi.get_list' },
)

export type TagRestApiGetList = Static<typeof TagRestApiGetListSchema>

export const TagRestApiPostSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.String({ minLength: 1 })),
    objects_to_tag: Type.Optional(Type.Array(Type.Any(), { description: 'Objects to tag' })),
  },
  { ref: 'TagRestApi.post' },
)

export type TagRestApiPost = Static<typeof TagRestApiPostSchema>

export const TagRestApiPutSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.String({ minLength: 1 })),
    objects_to_tag: Type.Optional(Type.Array(Type.Any(), { description: 'Objects to tag' })),
  },
  { ref: 'TagRestApi.put' },
)

export type TagRestApiPut = Static<typeof TagRestApiPutSchema>

export const TaggedObjectEntityResponseSchemaSchema = Type.Object(
  {
    changed_on: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(UserSchema),
    creator: Type.Optional(Type.String()),
    editors: Type.Optional(Type.Array(SubjectResponseSchema)),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(TagGetResponseSchemaSchema)),
    type: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'TaggedObjectEntityResponseSchema' },
)

export type TaggedObjectEntityResponseSchema = Static<typeof TaggedObjectEntityResponseSchemaSchema>

export const TemporaryCachePostSchemaSchema = Type.Object(
  { value: Type.String({ description: 'Any type of JSON supported text.' }) },
  { ref: 'TemporaryCachePostSchema' },
)

export type TemporaryCachePostSchema = Static<typeof TemporaryCachePostSchemaSchema>

export const TemporaryCachePutSchemaSchema = Type.Object(
  { value: Type.String({ description: 'Any type of JSON supported text.' }) },
  { ref: 'TemporaryCachePutSchema' },
)

export type TemporaryCachePutSchema = Static<typeof TemporaryCachePutSchemaSchema>

export const ThemeRestApiGetUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'ThemeRestApi.get.User' },
)

export type ThemeRestApiGetUser = Static<typeof ThemeRestApiGetUserSchema>

export const ThemeRestApiGetUser1Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'ThemeRestApi.get.User1' },
)

export type ThemeRestApiGetUser1 = Static<typeof ThemeRestApiGetUser1Schema>

export const ThemeRestApiGetSubjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'ThemeRestApi.get.Subject' },
)

export type ThemeRestApiGetSubject = Static<typeof ThemeRestApiGetSubjectSchema>

export const ThemeRestApiGetSchema = Type.Object(
  {
    changed_by: Type.Optional(ThemeRestApiGetUserSchema),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(ThemeRestApiGetUser1Schema),
    editors: Type.Optional(Type.Array(ThemeRestApiGetSubjectSchema)),
    id: Type.Optional(Type.Integer()),
    is_system: Type.Optional(Type.Boolean()),
    is_system_dark: Type.Optional(Type.Boolean()),
    is_system_default: Type.Optional(Type.Boolean()),
    json_data: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    theme_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'ThemeRestApi.get' },
)

export type ThemeRestApiGet = Static<typeof ThemeRestApiGetSchema>

export const ThemeRestApiGetListUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'ThemeRestApi.get_list.User' },
)

export type ThemeRestApiGetListUser = Static<typeof ThemeRestApiGetListUserSchema>

export const ThemeRestApiGetListUser1Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'ThemeRestApi.get_list.User1' },
)

export type ThemeRestApiGetListUser1 = Static<typeof ThemeRestApiGetListUser1Schema>

export const ThemeRestApiGetListSubjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'ThemeRestApi.get_list.Subject' },
)

export type ThemeRestApiGetListSubject = Static<typeof ThemeRestApiGetListSubjectSchema>

export const ThemeRestApiGetListSchema = Type.Object(
  {
    changed_by: Type.Optional(ThemeRestApiGetListUserSchema),
    changed_by_name: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(ThemeRestApiGetListUser1Schema),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    editors: Type.Optional(Type.Array(ThemeRestApiGetListSubjectSchema)),
    id: Type.Optional(Type.Integer()),
    is_system: Type.Optional(Type.Boolean()),
    is_system_dark: Type.Optional(Type.Boolean()),
    is_system_default: Type.Optional(Type.Boolean()),
    json_data: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    theme_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'ThemeRestApi.get_list' },
)

export type ThemeRestApiGetList = Static<typeof ThemeRestApiGetListSchema>

export const ThemeRestApiPostSchema = Type.Object(
  {
    editors: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
        }),
      ),
    ),
    json_data: Type.String(),
    theme_name: Type.String(),
  },
  { ref: 'ThemeRestApi.post' },
)

export type ThemeRestApiPost = Static<typeof ThemeRestApiPostSchema>

export const ThemeRestApiPutSchema = Type.Object(
  {
    editors: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
        }),
      ),
    ),
    json_data: Type.String(),
    theme_name: Type.String(),
  },
  { ref: 'ThemeRestApi.put' },
)

export type ThemeRestApiPut = Static<typeof ThemeRestApiPutSchema>

export const UploadFileMetadataItemSchema = Type.Object(
  {
    column_names: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of columns names in the sheet' }),
    ),
    sheet_name: Type.Optional(Type.String({ description: 'The name of the sheet' })),
  },
  { ref: 'UploadFileMetadataItem' },
)

export type UploadFileMetadataItem = Static<typeof UploadFileMetadataItemSchema>

export const UploadFileMetadataSchema = Type.Object(
  { items: Type.Optional(Type.Array(UploadFileMetadataItemSchema)) },
  { ref: 'UploadFileMetadata' },
)

export type UploadFileMetadata = Static<typeof UploadFileMetadataSchema>

export const UploadFileMetadataPostSchemaSchema = Type.Object(
  {
    delimiter: Type.Optional(
      Type.String({
        description:
          'The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
      }),
    ),
    file: Type.String({ description: 'The file to upload' }),
    header_row: Type.Optional(
      Type.Integer({
        description:
          'Row containing the headers to use as column names(0 is first line of data). Leave empty if there is no header row.',
      }),
    ),
    type: Type.Union([Type.Literal('csv'), Type.Literal('excel'), Type.Literal('columnar')], {
      description: 'File type to upload',
    }),
  },
  { ref: 'UploadFileMetadataPostSchema' },
)

export type UploadFileMetadataPostSchema = Static<typeof UploadFileMetadataPostSchemaSchema>

export const UploadPostSchemaSchema = Type.Object(
  {
    already_exists: Type.Optional(
      Type.Union([Type.Literal('fail'), Type.Literal('replace'), Type.Literal('append')], {
        description: 'What to do if the table already exists accepts: fail, replace, append',
        default: 'fail',
      }),
    ),
    column_data_types: Type.Optional(
      Type.String({
        description:
          "[CSV only] A dictionary with column names and their data types if you need to change the defaults. Example: {'user_id':'int'}. Check Python Pandas library for supported data types",
      }),
    ),
    column_dates: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '[CSV and Excel only] A list of column names that should be parsed as dates. Example: date,timestamp',
      }),
    ),
    columns_read: Type.Optional(
      Type.Array(Type.String(), { description: 'A List of the column names that should be read' }),
    ),
    dataframe_index: Type.Optional(
      Type.Boolean({ description: 'Write dataframe index as a column.' }),
    ),
    day_first: Type.Optional(
      Type.Boolean({
        description: '[CSV only] DD/MM format dates, international and European format',
      }),
    ),
    decimal_character: Type.Optional(
      Type.String({
        description: "[CSV and Excel only] Character to recognize as decimal point. Default is '.'",
      }),
    ),
    delimiter: Type.Optional(
      Type.String({
        description:
          '[CSV only] The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
      }),
    ),
    file: Type.String({ description: 'The file to upload' }),
    header_row: Type.Optional(
      Type.Integer({
        description:
          '[CSV and Excel only] Row containing the headers to use as column names (0 is first line of data). Leave empty if there is no header row.',
      }),
    ),
    index_column: Type.Optional(
      Type.String({
        description:
          '[CSV and Excel only] Column to use as the row labels of the dataframe. Leave empty if no index column',
      }),
    ),
    index_label: Type.Optional(Type.String({ description: 'Index label for index column.' })),
    null_values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "[CSV and Excel only] A list of strings that should be treated as null. Examples: '' for empty strings, 'None', 'N/A', Warning: Hive database supports only a single value",
      }),
    ),
    rows_to_read: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '[CSV and Excel only] Number of rows to read from the file. If None, reads all rows.',
        }),
        Type.Null(),
      ]),
    ),
    schema: Type.Optional(Type.String({ description: 'The schema to upload the data file to.' })),
    sheet_name: Type.Optional(
      Type.String({
        description: '[Excel only]] Strings used for sheet names (default is the first sheet).',
      }),
    ),
    skip_blank_lines: Type.Optional(
      Type.Boolean({ description: '[CSV only] Skip blank lines in the CSV file.' }),
    ),
    skip_initial_space: Type.Optional(
      Type.Boolean({ description: '[CSV only] Skip spaces after delimiter.' }),
    ),
    skip_rows: Type.Optional(
      Type.Integer({
        description: '[CSV and Excel only] Number of rows to skip at start of file.',
      }),
    ),
    table_name: Type.String({
      minLength: 1,
      maxLength: 10000,
      description: 'The name of the table to be created/appended',
    }),
    type: Type.Union([Type.Literal('csv'), Type.Literal('excel'), Type.Literal('columnar')], {
      description: 'File type to upload',
    }),
  },
  { ref: 'UploadPostSchema' },
)

export type UploadPostSchema = Static<typeof UploadPostSchemaSchema>

export const UserGroupSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  { ref: 'UserGroup' },
)

export type UserGroup = Static<typeof UserGroupSchema>

export const UserRegistrationsRestAPIGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'UserRegistrationsRestAPI.get' },
)

export type UserRegistrationsRestAPIGet = Static<typeof UserRegistrationsRestAPIGetSchema>

export const UserRegistrationsRestAPIGetListSchema = Type.Object(
  {
    email: Type.String({ maxLength: 320 }),
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
    registration_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    username: Type.String({ maxLength: 128 }),
  },
  { ref: 'UserRegistrationsRestAPI.get_list' },
)

export type UserRegistrationsRestAPIGetList = Static<typeof UserRegistrationsRestAPIGetListSchema>

export const UserRegistrationsRestAPIPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'UserRegistrationsRestAPI.post' },
)

export type UserRegistrationsRestAPIPost = Static<typeof UserRegistrationsRestAPIPostSchema>

export const UserRegistrationsRestAPIPutSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'UserRegistrationsRestAPI.put' },
)

export type UserRegistrationsRestAPIPut = Static<typeof UserRegistrationsRestAPIPutSchema>

export const UserResponseSchemaSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    first_name: Type.Optional(Type.String()),
    groups: Type.Optional(Type.Array(UserGroupSchema)),
    id: Type.Optional(Type.Integer()),
    is_active: Type.Optional(Type.Boolean()),
    is_anonymous: Type.Optional(Type.Boolean()),
    last_name: Type.Optional(Type.String()),
    login_count: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'UserResponseSchema' },
)

export type UserResponseSchema = Static<typeof UserResponseSchemaSchema>

export const ValidateSQLRequestSchema = Type.Object(
  {
    catalog: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sql: Type.String({ description: 'SQL statement to validate' }),
    template_params: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
  },
  { ref: 'ValidateSQLRequest' },
)

export type ValidateSQLRequest = Static<typeof ValidateSQLRequestSchema>

export const ValidateSQLResponseSchema = Type.Object(
  {
    end_column: Type.Optional(Type.Integer()),
    line_number: Type.Optional(Type.Integer()),
    message: Type.Optional(Type.String()),
    start_column: Type.Optional(Type.Integer()),
  },
  { ref: 'ValidateSQLResponse' },
)

export type ValidateSQLResponse = Static<typeof ValidateSQLResponseSchema>

export const VersionChangeRecordSchema = Type.Object(
  {
    from_value: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'Value at path before the save; null when the field did not exist.',
        }),
        Type.Null(),
      ]),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          "Semantic category of the change. First-class values in V1: 'filter', 'metric', 'dimension', 'column', 'chart', 'time_range', 'color_palette'. Falls back to 'field' for generic scalar changes that don't map to a named kind.",
      }),
    ),
    operation: Type.Optional(
      Type.String({
        description:
          "The verb for this change: 'add', 'remove', 'move', 'edit', 'update' (a collapsed-summary record for a field whose per-leaf changes exceeded the cap), or 'announce' (a synthetic headline record). Surfaced explicitly so consumers need not infer the verb from from_value/to_value null-tests — 'move' in particular cannot be derived that way.",
      }),
    ),
    path: Type.Optional(
      Type.Any({
        description:
          "Array of segments locating the change in the entity's state. Example: ['params', 'adhoc_filters', 'country'].",
      }),
    ),
    to_value: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Value at path after the save; null when the field was removed.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'VersionChangeRecord' },
)

export type VersionChangeRecord = Static<typeof VersionChangeRecordSchema>

export const VersionChangedBySchema = Type.Object(
  {
    first_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    last_name: Type.Optional(Type.String()),
  },
  { ref: 'VersionChangedBy' },
)

export type VersionChangedBy = Static<typeof VersionChangedBySchema>

export const VersionListItemSchemaSchema = Type.Object(
  {
    changed_by: Type.Optional(Type.Union([VersionChangedBySchema, Type.Null()])),
    changes: Type.Optional(
      Type.Array(VersionChangeRecordSchema, {
        description:
          'Structured diff records describing the atomic field-level changes at this version, ordered by emission sequence. Empty for baseline (op=0) transactions per spec M4.',
      }),
    ),
    issued_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC timestamp of the commit that produced the row',
      }),
    ),
    operation_type: Type.Optional(
      Type.String({
        description:
          "One of 'baseline', 'update', or 'delete', derived from the Continuum integer constant. Restore is not a distinct operation_type: a restore surfaces as 'update' carrying ``action_kind='restore'`` (see ACTIVITY_ACTION_KINDS).",
      }),
    ),
    transaction_id: Type.Optional(
      Type.Integer({ description: 'Underlying Continuum transaction id' }),
    ),
    version_number: Type.Optional(
      Type.Integer({ description: '0-based position in the history, oldest first' }),
    ),
    version_uuid: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Deterministic UUIDv5 derived from the entity UUID and the Continuum transaction id — stable across replicas and retention pruning. The handle accepted by the get/restore version endpoints.',
      }),
    ),
  },
  { ref: 'VersionListItemSchema' },
)

export type VersionListItemSchema = Static<typeof VersionListItemSchemaSchema>

export const ViewMenuApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.String({ maxLength: 250 }) },
  { ref: 'ViewMenuApi.get' },
)

export type ViewMenuApiGet = Static<typeof ViewMenuApiGetSchema>

export const ViewMenuApiGetListSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.String({ maxLength: 250 }) },
  { ref: 'ViewMenuApi.get_list' },
)

export type ViewMenuApiGetList = Static<typeof ViewMenuApiGetListSchema>

export const ViewMenuApiPostSchema = Type.Object(
  { name: Type.String({ maxLength: 250 }) },
  { ref: 'ViewMenuApi.post' },
)

export type ViewMenuApiPost = Static<typeof ViewMenuApiPostSchema>

export const ViewMenuApiPutSchema = Type.Object(
  { name: Type.String({ maxLength: 250 }) },
  { ref: 'ViewMenuApi.put' },
)

export type ViewMenuApiPut = Static<typeof ViewMenuApiPutSchema>

export const WidgetRestApiGetUser1Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'WidgetRestApi.get.User1' },
)

export type WidgetRestApiGetUser1 = Static<typeof WidgetRestApiGetUser1Schema>

export const WidgetRestApiGetUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'WidgetRestApi.get.User' },
)

export type WidgetRestApiGetUser = Static<typeof WidgetRestApiGetUserSchema>

export const WidgetRestApiGetSubjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'WidgetRestApi.get.Subject' },
)

export type WidgetRestApiGetSubject = Static<typeof WidgetRestApiGetSubjectSchema>

export const WidgetRestApiGetSubject1Schema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'WidgetRestApi.get.Subject1' },
)

export type WidgetRestApiGetSubject1 = Static<typeof WidgetRestApiGetSubject1Schema>

export const WidgetRestApiGetSchema = Type.Object(
  {
    changed_by: Type.Optional(WidgetRestApiGetUser1Schema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(WidgetRestApiGetUserSchema),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    created_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    editors: Type.Optional(Type.Array(WidgetRestApiGetSubjectSchema)),
    id: Type.Optional(Type.Integer()),
    name: Type.String({ maxLength: 250 }),
    props: Type.Optional(Type.Any()),
    revision: Type.Optional(Type.Integer()),
    schema_version: Type.Optional(Type.Integer()),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    viewers: Type.Optional(Type.Array(WidgetRestApiGetSubject1Schema)),
    widget_type: Type.String({ maxLength: 250 }),
  },
  { ref: 'WidgetRestApi.get' },
)

export type WidgetRestApiGet = Static<typeof WidgetRestApiGetSchema>

export const WidgetRestApiGetListUser1Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'WidgetRestApi.get_list.User1' },
)

export type WidgetRestApiGetListUser1 = Static<typeof WidgetRestApiGetListUser1Schema>

export const WidgetRestApiGetListUserSchema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'WidgetRestApi.get_list.User' },
)

export type WidgetRestApiGetListUser = Static<typeof WidgetRestApiGetListUserSchema>

export const WidgetRestApiGetListSubjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'WidgetRestApi.get_list.Subject' },
)

export type WidgetRestApiGetListSubject = Static<typeof WidgetRestApiGetListSubjectSchema>

export const WidgetRestApiGetListSubject1Schema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.String({ maxLength: 255 }),
    type: Type.Integer(),
  },
  { ref: 'WidgetRestApi.get_list.Subject1' },
)

export type WidgetRestApiGetListSubject1 = Static<typeof WidgetRestApiGetListSubject1Schema>

export const WidgetRestApiGetListSchema = Type.Object(
  {
    changed_by: Type.Optional(WidgetRestApiGetListUser1Schema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(WidgetRestApiGetListUserSchema),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    created_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    editors: Type.Optional(Type.Array(WidgetRestApiGetListSubjectSchema)),
    id: Type.Optional(Type.Integer()),
    name: Type.String({ maxLength: 250 }),
    props: Type.Optional(Type.Any()),
    revision: Type.Optional(Type.Integer()),
    schema_version: Type.Optional(Type.Integer()),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    viewers: Type.Optional(Type.Array(WidgetRestApiGetListSubject1Schema)),
    widget_type: Type.String({ maxLength: 250 }),
  },
  { ref: 'WidgetRestApi.get_list' },
)

export type WidgetRestApiGetList = Static<typeof WidgetRestApiGetListSchema>

export const WidgetRestApiPostSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
        }),
        Type.Null(),
      ]),
    ),
    editors: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'A list of subject IDs (users, roles, or groups) that can alter the widget.',
      }),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 250,
      description: 'The display name of the widget.',
    }),
    props: Type.Optional(
      Type.Object({}, { description: "The widget's type-specific values, as a JSON object." }),
    ),
    schema_version: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: "The version of the widget's schema that the props conform to.",
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    viewers: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'A list of subject IDs (users, roles, or groups) that can view the widget.',
      }),
    ),
    widget_type: Type.String({
      minLength: 1,
      maxLength: 250,
      description: 'The namespaced id of the registered widget this is an instance of.',
    }),
  },
  { ref: 'WidgetRestApi.post' },
)

export type WidgetRestApiPost = Static<typeof WidgetRestApiPostSchema>

export const WidgetRestApiPutSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
        }),
        Type.Null(),
      ]),
    ),
    editors: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'A list of subject IDs (users, roles, or groups) that can alter the widget.',
      }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 250, description: 'The display name of the widget.' }),
    ),
    props: Type.Optional(
      Type.Object({}, { description: "The widget's type-specific values, as a JSON object." }),
    ),
    schema_version: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: "The version of the widget's schema that the props conform to.",
      }),
    ),
    viewers: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'A list of subject IDs (users, roles, or groups) that can view the widget.',
      }),
    ),
  },
  { ref: 'WidgetRestApi.put' },
)

export type WidgetRestApiPut = Static<typeof WidgetRestApiPutSchema>

export const AdvancedDataTypeConvertSchemaSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ default: 'port' })),
    values: Type.Array(Type.Optional(Type.Any({ default: 'http' })), { minItems: 1 }),
  },
  { ref: 'advanced_data_type_convert_schema' },
)

export type AdvancedDataTypeConvertSchema = Static<typeof AdvancedDataTypeConvertSchemaSchema>

export const ChartGetListSchemaSchema = Type.Object(
  {
    columns: Type.Optional(Type.Array(Type.String())),
    filters: Type.Optional(
      Type.Array(
        Type.Object({
          col: Type.String(),
          opr: Type.String(),
          value: Type.Union([
            Type.Number(),
            Type.String(),
            Type.Boolean(),
            Type.Array(Type.Union([Type.Number(), Type.String(), Type.Boolean()])),
          ]),
        }),
      ),
    ),
    include_archived_dashboards: Type.Optional(
      Type.Boolean({
        description:
          "Append archived dashboards the caller may enumerate to each returned chart's dashboards, marked archived. Ignored unless soft delete is enabled.",
        default: false,
      }),
    ),
    keys: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('list_columns'),
          Type.Literal('order_columns'),
          Type.Literal('label_columns'),
          Type.Literal('description_columns'),
          Type.Literal('list_title'),
          Type.Literal('none'),
        ]),
      ),
    ),
    order_column: Type.Optional(Type.String()),
    order_direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
    page: Type.Optional(Type.Integer()),
    page_size: Type.Optional(Type.Integer()),
    select_columns: Type.Optional(Type.Array(Type.String())),
    viz_type_order: Type.Optional(
      Type.Array(Type.String({ maxLength: 250 }), {
        maxItems: 256,
        uniqueItems: true,
        description:
          'Visualization type slugs in display-name order. Used only when order_column is viz_type.',
      }),
    ),
  },
  { ref: 'chart_get_list_schema' },
)

export type ChartGetListSchema = Static<typeof ChartGetListSchemaSchema>

export const DatabaseCatalogsQuerySchemaSchema = Type.Object(
  { force: Type.Optional(Type.Boolean()) },
  { ref: 'database_catalogs_query_schema' },
)

export type DatabaseCatalogsQuerySchema = Static<typeof DatabaseCatalogsQuerySchemaSchema>

export const DatabaseSchemasQuerySchemaSchema = Type.Object(
  {
    catalog: Type.Optional(Type.String()),
    force: Type.Optional(Type.Boolean()),
    upload_allowed: Type.Optional(Type.Boolean()),
  },
  { ref: 'database_schemas_query_schema' },
)

export type DatabaseSchemasQuerySchema = Static<typeof DatabaseSchemasQuerySchemaSchema>

export const DatabaseTablesQuerySchemaSchema = Type.Object(
  {
    catalog_name: Type.Optional(Type.String()),
    force: Type.Optional(Type.Boolean()),
    schema_name: Type.String(),
  },
  { ref: 'database_tables_query_schema' },
)

export type DatabaseTablesQuerySchema = Static<typeof DatabaseTablesQuerySchemaSchema>

export const DeleteTagsSchemaSchema = Type.Array(Type.String(), { ref: 'delete_tags_schema' })

export type DeleteTagsSchema = Static<typeof DeleteTagsSchemaSchema>

export const GetDeleteIdsSchemaSchema = Type.Array(Type.Integer(), { ref: 'get_delete_ids_schema' })

export type GetDeleteIdsSchema = Static<typeof GetDeleteIdsSchemaSchema>

export const GetExportIdsSchemaSchema = Type.Array(Type.Integer(), {
  ref: 'get_export_ids_schema',
  examples: [[1, 2, 3]],
})

export type GetExportIdsSchema = Static<typeof GetExportIdsSchemaSchema>

export const GetFavStarIdsSchema2Schema = Type.Array(Type.Integer(), {
  ref: 'get_fav_star_ids_schema',
  examples: [[1, 2, 3]],
})

export type GetFavStarIdsSchema2 = Static<typeof GetFavStarIdsSchema2Schema>

export const GetInfoSchemaSchema = Type.Object(
  {
    add_columns: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          page: Type.Optional(Type.Integer()),
          page_size: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    edit_columns: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          page: Type.Optional(Type.Integer()),
          page_size: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    keys: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('add_columns'),
          Type.Literal('edit_columns'),
          Type.Literal('filters'),
          Type.Literal('permissions'),
          Type.Literal('add_title'),
          Type.Literal('edit_title'),
          Type.Literal('none'),
        ]),
      ),
    ),
  },
  { ref: 'get_info_schema' },
)

export type GetInfoSchema = Static<typeof GetInfoSchemaSchema>

export const GetItemSchemaSchema = Type.Object(
  {
    columns: Type.Optional(Type.Array(Type.String())),
    keys: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('show_columns'),
          Type.Literal('description_columns'),
          Type.Literal('label_columns'),
          Type.Literal('show_title'),
          Type.Literal('none'),
        ]),
      ),
    ),
  },
  { ref: 'get_item_schema' },
)

export type GetItemSchema = Static<typeof GetItemSchemaSchema>

export const GetListSchemaSchema = Type.Object(
  {
    columns: Type.Optional(Type.Array(Type.String())),
    filters: Type.Optional(
      Type.Array(
        Type.Object({
          col: Type.String(),
          opr: Type.String(),
          value: Type.Union([
            Type.Number(),
            Type.String(),
            Type.Boolean(),
            Type.Array(Type.Union([Type.Number(), Type.String(), Type.Boolean()])),
          ]),
        }),
      ),
    ),
    keys: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('list_columns'),
          Type.Literal('order_columns'),
          Type.Literal('label_columns'),
          Type.Literal('description_columns'),
          Type.Literal('list_title'),
          Type.Literal('none'),
        ]),
      ),
    ),
    order_column: Type.Optional(Type.String()),
    order_direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
    page: Type.Optional(Type.Integer()),
    page_size: Type.Optional(Type.Integer()),
    select_columns: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'get_list_schema' },
)

export type GetListSchema = Static<typeof GetListSchemaSchema>

export const GetRecentActivitySchemaSchema = Type.Object(
  {
    actions: Type.Optional(Type.Array(Type.String())),
    distinct: Type.Optional(Type.Boolean()),
    page: Type.Optional(Type.Number()),
    page_size: Type.Optional(Type.Number()),
  },
  { ref: 'get_recent_activity_schema' },
)

export type GetRecentActivitySchema = Static<typeof GetRecentActivitySchemaSchema>

export const GetRelatedObjectsIdsSchemaSchema = Type.Array(Type.Integer(), {
  ref: 'get_related_objects_ids_schema',
  examples: [[1, 2, 3]],
})

export type GetRelatedObjectsIdsSchema = Static<typeof GetRelatedObjectsIdsSchemaSchema>

export const GetRelatedSchemaSchema = Type.Object(
  {
    filter: Type.Optional(Type.String()),
    include_ids: Type.Optional(Type.Array(Type.Integer())),
    page: Type.Optional(Type.Integer()),
    page_size: Type.Optional(Type.Integer()),
  },
  { ref: 'get_related_schema' },
)

export type GetRelatedSchema = Static<typeof GetRelatedSchemaSchema>

export const GetSlackChannelsSchemaSchema = Type.Object(
  {
    exact_match: Type.Optional(Type.Boolean()),
    force: Type.Optional(Type.Boolean()),
    page: Type.Optional(Type.Integer({ minimum: 0 })),
    page_size: Type.Optional(Type.Integer({ minimum: 1 })),
    search_string: Type.Optional(Type.String()),
    types: Type.Optional(
      Type.Array(Type.Union([Type.Literal('public_channel'), Type.Literal('private_channel')])),
    ),
  },
  { ref: 'get_slack_channels_schema' },
)

export type GetSlackChannelsSchema = Static<typeof GetSlackChannelsSchemaSchema>

export const QueriesGetUpdatedSinceSchemaSchema = Type.Object(
  { last_updated_ms: Type.Number() },
  { ref: 'queries_get_updated_since_schema' },
)

export type QueriesGetUpdatedSinceSchema = Static<typeof QueriesGetUpdatedSinceSchemaSchema>

export const ScreenshotQuerySchemaSchema = Type.Object(
  {
    force: Type.Optional(Type.Boolean()),
    thumb_size: Type.Optional(Type.Array(Type.Integer())),
    window_size: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'screenshot_query_schema' },
)

export type ScreenshotQuerySchema = Static<typeof ScreenshotQuerySchemaSchema>

export const SqlLabGetResultsSchemaSchema = Type.Object(
  { key: Type.String() },
  { ref: 'sql_lab_get_results_schema' },
)

export type SqlLabGetResultsSchema = Static<typeof SqlLabGetResultsSchemaSchema>

export const ThumbnailQuerySchemaSchema = Type.Object(
  { force: Type.Optional(Type.Boolean()) },
  { ref: 'thumbnail_query_schema' },
)

export type ThumbnailQuerySchema = Static<typeof ThumbnailQuerySchemaSchema>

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
      schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) }))),
    },
  },
  description: 'Bad request',
}
export const _401Response = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) }))),
    },
  },
  description: 'Unauthorized',
}
export const _403Response = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) }))),
    },
  },
  description: 'Forbidden',
}
export const _404Response = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) }))),
    },
  },
  description: 'Not found',
}
export const _410Response = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            errors: Type.Optional(
              Type.Array(
                Type.Object({
                  error_type: Type.Optional(
                    Type.Union([
                      Type.Literal('FRONTEND_CSRF_ERROR'),
                      Type.Literal('FRONTEND_NETWORK_ERROR'),
                      Type.Literal('FRONTEND_TIMEOUT_ERROR'),
                      Type.Literal('GENERIC_DB_ENGINE_ERROR'),
                      Type.Literal('COLUMN_DOES_NOT_EXIST_ERROR'),
                      Type.Literal('TABLE_DOES_NOT_EXIST_ERROR'),
                      Type.Literal('SCHEMA_DOES_NOT_EXIST_ERROR'),
                      Type.Literal('CONNECTION_INVALID_USERNAME_ERROR'),
                      Type.Literal('CONNECTION_INVALID_PASSWORD_ERROR'),
                      Type.Literal('CONNECTION_INVALID_HOSTNAME_ERROR'),
                      Type.Literal('CONNECTION_PORT_CLOSED_ERROR'),
                      Type.Literal('CONNECTION_INVALID_PORT_ERROR'),
                      Type.Literal('CONNECTION_HOST_DOWN_ERROR'),
                      Type.Literal('CONNECTION_ACCESS_DENIED_ERROR'),
                      Type.Literal('CONNECTION_UNKNOWN_DATABASE_ERROR'),
                      Type.Literal('CONNECTION_DATABASE_PERMISSIONS_ERROR'),
                      Type.Literal('CONNECTION_MISSING_PARAMETERS_ERROR'),
                      Type.Literal('OBJECT_DOES_NOT_EXIST_ERROR'),
                      Type.Literal('SYNTAX_ERROR'),
                      Type.Literal('CONNECTION_DATABASE_TIMEOUT'),
                      Type.Literal('VIZ_GET_DF_ERROR'),
                      Type.Literal('UNKNOWN_DATASOURCE_TYPE_ERROR'),
                      Type.Literal('FAILED_FETCHING_DATASOURCE_INFO_ERROR'),
                      Type.Literal('TABLE_SECURITY_ACCESS_ERROR'),
                      Type.Literal('SEMANTIC_EXECUTION_REFUSED_ERROR'),
                      Type.Literal('DATASOURCE_SECURITY_ACCESS_ERROR'),
                      Type.Literal('DATABASE_SECURITY_ACCESS_ERROR'),
                      Type.Literal('QUERY_SECURITY_ACCESS_ERROR'),
                      Type.Literal('MISSING_OWNERSHIP_ERROR'),
                      Type.Literal('USER_ACTIVITY_SECURITY_ACCESS_ERROR'),
                      Type.Literal('DASHBOARD_SECURITY_ACCESS_ERROR'),
                      Type.Literal('CHART_SECURITY_ACCESS_ERROR'),
                      Type.Literal('OAUTH2_REDIRECT'),
                      Type.Literal('OAUTH2_REDIRECT_ERROR'),
                      Type.Literal('BACKEND_TIMEOUT_ERROR'),
                      Type.Literal('DATABASE_NOT_FOUND_ERROR'),
                      Type.Literal('TABLE_NOT_FOUND_ERROR'),
                      Type.Literal('MISSING_TEMPLATE_PARAMS_ERROR'),
                      Type.Literal('INVALID_TEMPLATE_PARAMS_ERROR'),
                      Type.Literal('RESULTS_BACKEND_NOT_CONFIGURED_ERROR'),
                      Type.Literal('DML_NOT_ALLOWED_ERROR'),
                      Type.Literal('INVALID_CTAS_QUERY_ERROR'),
                      Type.Literal('INVALID_CVAS_QUERY_ERROR'),
                      Type.Literal('SQLLAB_TIMEOUT_ERROR'),
                      Type.Literal('RESULTS_BACKEND_ERROR'),
                      Type.Literal('ASYNC_WORKERS_ERROR'),
                      Type.Literal('ADHOC_SUBQUERY_NOT_ALLOWED_ERROR'),
                      Type.Literal('INVALID_SQL_ERROR'),
                      Type.Literal('RESULT_TOO_LARGE_ERROR'),
                      Type.Literal('GENERIC_COMMAND_ERROR'),
                      Type.Literal('GENERIC_BACKEND_ERROR'),
                      Type.Literal('INVALID_PAYLOAD_FORMAT_ERROR'),
                      Type.Literal('INVALID_PAYLOAD_SCHEMA_ERROR'),
                      Type.Literal('MARSHMALLOW_ERROR'),
                      Type.Literal('CSRF_ERROR'),
                      Type.Literal('REPORT_NOTIFICATION_ERROR'),
                    ]),
                  ),
                  extra: Type.Optional(Type.Object({})),
                  level: Type.Optional(
                    Type.Union([
                      Type.Literal('info'),
                      Type.Literal('warning'),
                      Type.Literal('error'),
                    ]),
                  ),
                  message: Type.Optional(Type.String()),
                }),
              ),
            ),
            message: Type.Optional(Type.String()),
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
      schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) }))),
    },
  },
  description: 'Could not process entity',
}
export const _500Response = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) }))),
    },
  },
  description: 'Fatal error',
}
