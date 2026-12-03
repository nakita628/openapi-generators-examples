import { t } from 'elysia'

export const ActivityChangedBySchema = t.Object({
  first_name: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.Optional(t.String()),
})

export const ActivityImpactChartSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Chart id.' })),
  name: t.Optional(
    t.String({
      description:
        "Chart name at the change's transaction — it may differ from the live name if the chart was renamed since.",
    }),
  ),
})

export const ActivityImpactSchema = t.Object({
  affected_charts: t.Optional(
    t.Array(ActivityImpactChartSchema, {
      description:
        "The affected sibling charts (id + name), sorted by name — the detail behind the ``charts`` count, rendered as the rollup entry's hover tooltip. Capped at 50 entries per record; ``charts`` always carries the full count.",
    }),
  ),
  charts: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of sibling charts on the path entity affected by the same related-record change at this transaction.',
    }),
  ),
})

export const ActivityRecordSchema = t.Object({
  action_kind: t.Optional(
    t.Union([
      t.Union([t.Literal('clone'), t.Literal('import'), t.Literal('restore'), t.Null()], {
        description:
          "Transaction-level avenue that produced this record's batch: ``restore`` / ``import`` / ``clone``. ``null`` for ordinary saves. All records sharing a ``transaction_id`` share the same action_kind. The schema's third ``*_kind`` column (entity_kind / kind / action_kind), at transaction scope.",
      }),
      t.Null(),
    ]),
  ),
  changed_by: t.Optional(t.Union([ActivityChangedBySchema, t.Null()])),
  creation_kind: t.Optional(
    t.Union([
      t.Union(
        [
          t.Literal('pre_tracking'),
          t.Literal('created'),
          t.Literal('imported'),
          t.Literal('unknown'),
          t.Null(),
        ],
        {
          description:
            'Set only on the synthetic starting-version record (``kind == "__creation__"``): how the entity came to exist. ``"pre_tracking"`` — a retroactive baseline for an entity that predates versioning; ``"created"`` — a creation with tracking on; ``"imported"`` — an import, attributed to the importing user; ``"unknown"`` — an unstamped starting version whose creation provenance cannot be established. Machine values: display copy is owned by the client.',
        },
      ),
      t.Null(),
    ]),
  ),
  entity_deleted: t.Optional(
    t.Boolean({
      description:
        'True iff the source entity is hard-deleted (no live row by ``entity_id``). False for live and soft-deleted entities.',
    }),
  ),
  entity_deletion_state: t.Optional(
    t.Union([
      t.Union([t.Literal('soft_deleted'), t.Null()], {
        description:
          'Present when the source entity has non-null ``deleted_at`` Absent or ``null`` otherwise.',
      }),
      t.Null(),
    ]),
  ),
  entity_kind: t.Optional(
    t.UnionEnum(['dashboard', 'chart', 'dataset'], {
      description:
        'User-facing kind of the source entity: one of ``"dashboard"`` / ``"chart"`` / ``"dataset"``.',
      default: undefined,
    }),
  ),
  entity_name: t.Optional(
    t.String({
      description:
        'Name of the source entity *at the time of the change* — denormalized from the validity-strategy shadow row, or from the capture-time payload for ``__archive__`` records. Preserved across renames; redacted for deleted related entities.',
    }),
  ),
  entity_uuid: t.Optional(
    t.Union([
      t.String({
        description:
          'UUID of the source entity; ``null`` only when ``entity_deleted: true`` (the entity has been hard-deleted since the change was recorded).',
      }),
      t.Null(),
    ]),
  ),
  first_tracked_save: t.Optional(
    t.Boolean({
      description:
        "True when this record's transaction is the entity's FIRST tracked save (first UPDATE after the retroactive baseline). Such transactions can carry dozens of params-normalization records for entities that predate versioning; clients use the marker to collapse them rather than render each delta as a user edit. Matched against the LIVE row's (id, uuid), so it is always false for hard-deleted entities (no live row) and for shadow rows predating the entity's current uuid.",
    }),
  ),
  from_value: t.Optional(t.Unknown()),
  impact: t.Optional(t.Union([ActivityImpactSchema, t.Null()])),
  issued_at: t.Optional(t.Date({ description: 'UTC timestamp; primary ordering key (DESC).' })),
  kind: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        description:
          'Content category — what kind of thing changed. ``field`` is the fallback for scalar changes without a more specific category. Per-record. ``__archive__`` announces a chart archive in related dashboard activity only.',
        default: undefined,
      },
    ),
  ),
  operation: t.Optional(
    t.UnionEnum(['add', 'remove', 'move', 'edit', 'update', 'announce'], {
      description:
        'Per-record verb: ``add`` / ``remove`` / ``move`` / ``edit``. Explicit instead of inferred from ``from_value`` / ``to_value`` null-tests. ``move`` only fires for layout records.',
      default: undefined,
    }),
  ),
  path: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          "Pure navigation address — no verb or kind embedded. Examples: ``['slice_name']``, ``['params', 'adhoc_filters', 'country']``, ``['CHART-x']`` for a layout add/remove/move, ``['HEADER-y', 'text']`` for a layout edit leaf. The verb lives in ``operation``, the element type in ``kind``.",
      }),
      t.Null(),
    ]),
  ),
  source: t.Optional(
    t.UnionEnum(['self', 'related'], {
      description:
        '``"self"`` if ``(entity_kind, entity_id)`` matches the path entity; else ``"related"``. Drives the frontend\'s no-group-under-save rendering rule.',
      default: undefined,
    }),
  ),
  summary: t.Optional(
    t.String({
      description:
        'Synthesized headline for ``source: "related"`` records — e.g., ``"Dataset updated: Sales Transactions"`` or ``"Chart archived: Sales"``. Empty string for ``source: "self"`` records, except ``__meta__`` self records (e.g. restore announcements), which carry their own headline.',
    }),
  ),
  to_value: t.Optional(t.Unknown()),
  transaction_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Stable secondary ordering key; never reused.',
    }),
  ),
  version_uuid: t.Optional(
    t.String({
      description:
        'Stable UUIDv5 identifier for the source version (``derive_version_uuid(entity_uuid, transaction_id)``). Identical to what ``/versions/<version_uuid>/`` would return for the same change.',
    }),
  ),
})

export const ActivityResponseSchema = t.Object({
  count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Total record count across all pages (the filtered + denormalized stream), not just the current page. When ``truncated`` is true this is a floor (the count within the fetched window), not the absolute total.',
    }),
  ),
  result: t.Optional(t.Array(ActivityRecordSchema)),
  truncated: t.Optional(
    t.Boolean({
      description:
        'True when the request hit the per-request fetch ceiling and older records exist beyond the returned window. Narrow the time range (``since``/``until``) to see them.',
    }),
  ),
})

export const AdvancedDataTypeSchemaSchema = t.Object({
  display_value: t.Optional(
    t.String({ description: 'The string representation of the parsed values' }),
  ),
  error_message: t.Optional(t.String()),
  valid_filter_operators: t.Optional(t.Array(t.String())),
  values: t.Optional(t.Array(t.String({ description: 'parsed value (can be any value)' }))),
})

export const AnnotationLayerSchema = t.Object({
  annotationType: t.Optional(
    t.UnionEnum(['FORMULA', 'INTERVAL', 'EVENT', 'TIME_SERIES'], {
      description: 'Type of annotation layer',
      default: undefined,
    }),
  ),
  color: t.Optional(t.Union([t.String({ description: 'Layer color' }), t.Null()])),
  descriptionColumns: t.Optional(
    t.Array(t.String(), {
      description: 'Columns to use as the description. If none are provided, all will be shown.',
    }),
  ),
  hideLine: t.Optional(
    t.Union([
      t.Boolean({ description: 'Should line be hidden. Only applies to line annotations' }),
      t.Null(),
    ]),
  ),
  intervalEndColumn: t.Optional(
    t.Union([
      t.String({
        description: 'Column containing end of interval. Only applies to interval layers',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({ description: 'Name of layer' }),
  opacity: t.Optional(
    t.Union([
      t.Union(
        [
          t.Literal(''),
          t.Literal('opacityLow'),
          t.Literal('opacityMedium'),
          t.Literal('opacityHigh'),
          t.Null(),
        ],
        { description: 'Opacity of layer' },
      ),
      t.Null(),
    ]),
  ),
  overrides: t.Optional(
    t.Union([
      t.Record(t.String(), t.Unknown(), { description: 'which properties should be overridable' }),
      t.Null(),
    ]),
  ),
  show: t.Boolean({ description: 'Should the layer be shown' }),
  showLabel: t.Optional(
    t.Union([t.Boolean({ description: 'Should the label always be shown' }), t.Null()]),
  ),
  showMarkers: t.Boolean({
    description: 'Should markers be shown. Only applies to line annotations.',
  }),
  sourceType: t.Optional(
    t.UnionEnum(['', 'line', 'NATIVE', 'table'], {
      description: 'Type of source for annotation data',
      default: undefined,
    }),
  ),
  style: t.Optional(
    t.UnionEnum(['dashed', 'dotted', 'solid', 'longDashed'], {
      description: 'Line style. Only applies to time-series annotations',
      default: undefined,
    }),
  ),
  timeColumn: t.Optional(
    t.Union([t.String({ description: 'Column with event date or interval start date' }), t.Null()]),
  ),
  titleColumn: t.Optional(t.Union([t.String({ description: 'Column with title' }), t.Null()])),
  value: t.Unknown(),
  width: t.Optional(t.Number({ minimum: 0, description: 'Width of annotation line' })),
})

export const AnnotationLayerRestApiGetSchema = t.Object({
  descr: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const AnnotationLayerRestApiGetListUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const AnnotationLayerRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const AnnotationLayerRestApiGetListSchema = t.Object({
  changed_by: t.Optional(AnnotationLayerRestApiGetListUser1Schema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(AnnotationLayerRestApiGetListUserSchema),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  descr: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const AnnotationLayerRestApiPostSchema = t.Object({
  descr: t.Optional(
    t.Union([t.String({ description: 'Give a description for this annotation layer' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 250, description: 'The annotation layer name' }),
})

export const AnnotationLayerRestApiPutSchema = t.Object({
  descr: t.Optional(t.String({ description: 'Give a description for this annotation layer' })),
  name: t.Optional(
    t.String({ minLength: 1, maxLength: 250, description: 'The annotation layer name' }),
  ),
})

export const AnnotationRestApiGetAnnotationLayerSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const AnnotationRestApiGetSchema = t.Object({
  end_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  json_metadata: t.Optional(t.Union([t.String(), t.Null()])),
  layer: AnnotationRestApiGetAnnotationLayerSchema,
  long_descr: t.Optional(t.Union([t.String(), t.Null()])),
  short_descr: t.Optional(t.Union([t.String({ maxLength: 500 }), t.Null()])),
  start_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const AnnotationRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AnnotationRestApiGetListUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AnnotationRestApiGetListSchema = t.Object({
  changed_by: t.Optional(AnnotationRestApiGetListUserSchema),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(AnnotationRestApiGetListUser1Schema),
  end_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  long_descr: t.Optional(t.Union([t.String(), t.Null()])),
  short_descr: t.Optional(t.Union([t.String({ maxLength: 500 }), t.Null()])),
  start_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const AnnotationRestApiPostSchema = t.Object({
  end_dttm: t.Date({ description: 'The annotation end date time' }),
  json_metadata: t.Optional(t.Union([t.String({ description: 'JSON metadata' }), t.Null()])),
  long_descr: t.Optional(t.Union([t.String({ description: 'A long description' }), t.Null()])),
  short_descr: t.String({ minLength: 1, maxLength: 500, description: 'A short description' }),
  start_dttm: t.Date({ description: 'The annotation start date time' }),
})

export const AnnotationRestApiPutSchema = t.Object({
  end_dttm: t.Optional(t.Date({ description: 'The annotation end date time' })),
  json_metadata: t.Optional(t.Union([t.String({ description: 'JSON metadata' }), t.Null()])),
  long_descr: t.Optional(t.Union([t.String({ description: 'A long description' }), t.Null()])),
  short_descr: t.Optional(
    t.String({ minLength: 1, maxLength: 500, description: 'A short description' }),
  ),
  start_dttm: t.Optional(t.Date({ description: 'The annotation start date time' })),
})

export const AvailableDomainsSchemaSchema = t.Object({ domains: t.Optional(t.Array(t.String())) })

export const DatasourceSchema = t.Object({
  catalog: t.Optional(t.Union([t.String({ description: 'Datasource catalog' }), t.Null()])),
  database_name: t.Optional(t.String({ description: 'Datasource name' })),
  datasource_name: t.Optional(t.String({ description: 'The datasource name.' })),
  datasource_type: t.UnionEnum(
    ['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'],
    {
      description: 'The type of dataset/datasource identified on `datasource_id`.',
      default: undefined,
    },
  ),
  schema: t.Optional(t.String({ description: 'Datasource schema' })),
})

export const CacheInvalidationRequestSchemaSchema = t.Object({
  datasource_uids: t.Optional(
    t.Array(t.String(), {
      description:
        'The uid of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_uid` ',
    }),
  ),
  datasources: t.Optional(
    t.Array(DatasourceSchema, { description: 'A list of the data source and database names' }),
  ),
})

export const CacheRestApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const CacheRestApiGetListSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const CacheRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const CacheRestApiPutSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const CanvasRestApiGetUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const CanvasRestApiGetUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const CanvasRestApiGetSubjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const CanvasRestApiGetThemeSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  json_data: t.Optional(t.Union([t.String(), t.Null()])),
  theme_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const CanvasRestApiGetSubject1Schema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const CanvasRestApiGetSchema = t.Object({
  certification_details: t.Optional(t.Union([t.String(), t.Null()])),
  certified_by: t.Optional(t.Union([t.String(), t.Null()])),
  changed_by: t.Optional(CanvasRestApiGetUserSchema),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(CanvasRestApiGetUser1Schema),
  css: t.Optional(t.Union([t.String(), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  editors: t.Optional(t.Array(CanvasRestApiGetSubjectSchema)),
  external_url: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_managed_externally: t.Optional(t.Boolean()),
  revision: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  slug: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  theme: t.Optional(CanvasRestApiGetThemeSchema),
  theme_id: t.Optional(t.Unknown()),
  title: t.String({ maxLength: 500 }),
  url: t.ReadonlyOptional(t.Unknown()),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  viewers: t.Optional(t.Array(CanvasRestApiGetSubject1Schema)),
})

export const CanvasRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const CanvasRestApiGetListUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const CanvasRestApiGetListSubjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const CanvasRestApiGetListSchema = t.Object({
  certification_details: t.Optional(t.Union([t.String(), t.Null()])),
  certified_by: t.Optional(t.Union([t.String(), t.Null()])),
  changed_by: t.Optional(CanvasRestApiGetListUserSchema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(CanvasRestApiGetListUser1Schema),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  editors: t.Optional(t.Array(CanvasRestApiGetListSubjectSchema)),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  slug: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  title: t.String({ maxLength: 500 }),
  url: t.ReadonlyOptional(t.Unknown()),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const CanvasRestApiPostSchema = t.Object({
  certification_details: t.Optional(
    t.Union([t.String({ description: 'Details of the certification.' }), t.Null()]),
  ),
  certified_by: t.Optional(
    t.Union([
      t.String({ description: 'Person or group that has certified this canvas.' }),
      t.Null(),
    ]),
  ),
  css: t.Optional(
    t.Union([t.String({ description: 'Custom CSS applied to the canvas page.' }), t.Null()]),
  ),
  definition: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'Initial canvas definition. Changed afterwards only through the definition operations endpoint.',
        },
      ),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([
      t.String({ description: 'What the canvas shows, for readers and agents.' }),
      t.Null(),
    ]),
  ),
  editors: t.Optional(
    t.Array(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
      }),
    ),
  ),
  external_url: t.Optional(
    t.Union([
      t.String({ description: 'Where the canvas is managed when managed externally.' }),
      t.Null(),
    ]),
  ),
  is_managed_externally: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Whether the canvas is managed by an external system, e.g. as code.',
      }),
      t.Null(),
    ]),
  ),
  slug: t.Optional(
    t.Union([
      t.String({
        pattern: '^(?!\\d+$)(?!list$)[\\w-]+$',
        minLength: 1,
        maxLength: 255,
        description:
          "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
      }),
      t.Null(),
    ]),
  ),
  theme_id: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Theme applied to the canvas; the default theme when unset.',
      }),
      t.Null(),
    ]),
  ),
  title: t.String({ minLength: 1, maxLength: 500, description: "The canvas' title." }),
  viewers: t.Optional(
    t.Array(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Subject ids (users, roles or groups) that can view the canvas.',
      }),
    ),
  ),
})

export const CanvasRestApiPutSchema = t.Object({
  certification_details: t.Optional(
    t.Union([t.String({ description: 'Details of the certification.' }), t.Null()]),
  ),
  certified_by: t.Optional(
    t.Union([
      t.String({ description: 'Person or group that has certified this canvas.' }),
      t.Null(),
    ]),
  ),
  css: t.Optional(
    t.Union([t.String({ description: 'Custom CSS applied to the canvas page.' }), t.Null()]),
  ),
  description: t.Optional(
    t.Union([
      t.String({ description: 'What the canvas shows, for readers and agents.' }),
      t.Null(),
    ]),
  ),
  editors: t.Optional(
    t.Array(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
      }),
    ),
  ),
  external_url: t.Optional(
    t.Union([
      t.String({ description: 'Where the canvas is managed when managed externally.' }),
      t.Null(),
    ]),
  ),
  is_managed_externally: t.Optional(t.Union([t.Boolean(), t.Null()])),
  slug: t.Optional(
    t.Union([
      t.String({
        pattern: '^(?!\\d+$)(?!list$)[\\w-]+$',
        minLength: 1,
        maxLength: 255,
        description:
          "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
      }),
      t.Null(),
    ]),
  ),
  theme_id: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Theme applied to the canvas; the default theme when unset.',
      }),
      t.Null(),
    ]),
  ),
  title: t.Optional(t.String({ minLength: 1, maxLength: 500, description: "The canvas' title." })),
  viewers: t.Optional(
    t.Array(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Subject ids (users, roles or groups) that can view the canvas.',
      }),
    ),
  ),
})

export const CatalogsResponseSchemaSchema = t.Object({
  result: t.Optional(t.Array(t.String({ description: 'A database catalog name' }))),
})

export const ChartCacheScreenshotResponseSchemaSchema = t.Object({
  cache_key: t.Optional(t.String({ description: 'The cache key' })),
  chart_url: t.Optional(t.String({ description: 'The url to render the chart' })),
  image_url: t.Optional(t.String({ description: 'The url to fetch the screenshot' })),
  task_status: t.Optional(t.String({ description: 'The status of the async screenshot' })),
  task_updated_at: t.Optional(
    t.String({ description: 'The timestamp of the last change in status' }),
  ),
})

export const ChartCacheWarmUpRequestSchemaSchema = t.Object({
  chart_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The ID of the chart to warm up cache for',
  }),
  dashboard_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the dashboard to get filters for when warming cache',
    }),
  ),
  extra_filters: t.Optional(
    t.String({ description: 'Extra filters to apply when warming up cache' }),
  ),
})

export const ChartCacheWarmUpResponseSingleSchema = t.Object({
  chart_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the chart the status belongs to',
    }),
  ),
  viz_error: t.Optional(
    t.String({ description: 'Error that occurred when warming cache for chart' }),
  ),
  viz_status: t.Optional(t.String({ description: 'Status of the underlying query for the viz' })),
})

export const ChartCacheWarmUpResponseSchemaSchema = t.Object({
  result: t.Optional(
    t.Array(ChartCacheWarmUpResponseSingleSchema, {
      description: "A list of each chart's warmup status and errors if any",
    }),
  ),
})

export const ChartDataColumnSchema = t.Object({
  column_name: t.Optional(
    t.String({ example: 'mycol', description: 'The name of the target column' }),
  ),
  type: t.Optional(t.String({ example: 'BIGINT', description: 'Type of target column' })),
})

export const ChartDataAdhocMetricSchemaSchema = t.Object({
  aggregate: t.Optional(
    t.UnionEnum(
      ['AVG', 'COUNT', 'COUNT_DISTINCT', 'MAX', 'MIN', 'SUM', 'MEDIAN', 'STDDEV_SAMP', 'VAR_SAMP'],
      {
        description: 'Aggregation operator.Only required for simple expression types.',
        default: undefined,
      },
    ),
  ),
  column: t.Optional(ChartDataColumnSchema),
  expressionType: t.UnionEnum(['SIMPLE', 'SQL'], {
    example: 'SQL',
    description: 'Simple or SQL metric',
    default: undefined,
  }),
  hasCustomLabel: t.Optional(
    t.Boolean({
      example: true,
      description:
        'When false, the label will be automatically generated based on the aggregate expression. When true, a custom label has to be specified.',
    }),
  ),
  isExtra: t.Optional(
    t.Boolean({
      description:
        'Indicates if the filter has been added by a filter component as opposed to being a part of the original query.',
    }),
  ),
  label: t.Optional(
    t.String({
      example: 'Weighted observations',
      description:
        'Label for the metric. Is automatically generated unlesshasCustomLabel is true, in which case label must be defined.',
    }),
  ),
  optionName: t.Optional(
    t.String({
      example: 'metric_aec60732-fac0-4b17-b736-93f1a5c93e30',
      description:
        'Unique identifier. Can be any string value, as long as all metrics have a unique identifier. If undefined, a random namewill be generated.',
    }),
  ),
  sqlExpression: t.Optional(
    t.String({
      example: 'SUM(weight * observations) / SUM(weight)',
      description:
        'The metric as defined by a SQL aggregate expression. Only required for SQL expression type.',
    }),
  ),
  timeGrain: t.Optional(
    t.String({ example: 'PT1M', description: 'Optional time grain for temporal filters' }),
  ),
})

export const ChartDataAggregateOptionsSchemaSchema = t.Object({
  aggregates: t.Optional(
    t.Object(
      {},
      {
        example: {
          first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } },
        },
        description:
          'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      },
    ),
  ),
  groupby: t.Array(t.String({ description: 'Columns by which to group by' })),
})

export const ChartDataAsyncResponseSchemaSchema = t.Object({
  cursor: t.Optional(
    t.String({
      description:
        "Status-changes recovery cursor captured before any task was created. The client polls `/api/v1/task/status_changes` from it and is guaranteed to observe each task's completion.",
    }),
  ),
  tab_id: t.Optional(
    t.Union([
      t.String({
        description:
          'The per-client (e.g. browser-tab) id echoed back when the caller advertised one, so a later cancel detaches exactly that client. Absent when the caller supplied none.',
      }),
      t.Null(),
    ]),
  ),
  task_ids: t.Optional(
    t.Array(t.String(), {
      description:
        "UUIDs of the scheduled GTF tasks (one per QueryObject that missed the cache), in query order. The client polls `/api/v1/task/status_changes`, aggregates these tasks' statuses, and re-issues this request once they all succeed.",
    }),
  ),
})

export const ChartDataBoxplotOptionsSchemaSchema = t.Object({
  groupby: t.Optional(
    t.Union([t.Array(t.String({ description: 'Columns by which to group the query.' })), t.Null()]),
  ),
  metrics: t.Optional(
    t.Union([
      t.Array(t.Unknown(), {
        description:
          'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics. When metrics is undefined or null, the query is executed without a groupby. However, when metrics is an array (length >= 0), a groupby clause is added to the query.',
      }),
      t.Null(),
    ]),
  ),
  percentiles: t.Optional(t.Unknown()),
  whisker_type: t.UnionEnum(['tukey', 'min/max', 'percentile'], {
    example: 'tukey',
    description: 'Whisker type. Any numpy function will work.',
    default: undefined,
  }),
})

export const ChartDataContributionOptionsSchemaSchema = t.Object({
  orientation: t.UnionEnum(['row', 'column'], {
    example: 'row',
    description: 'Should cell values be calculated across the row or column.',
    default: undefined,
  }),
})

export const ChartDataDatasourceSchema = t.Object({
  id: t.Unknown(),
  type: t.Optional(
    t.UnionEnum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'], {
      description: 'Datasource type',
      default: undefined,
    }),
  ),
})

export const ChartDataExtrasSchema = t.Object({
  column_order: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          "Ordered list of column names for result ordering. Used to preserve user's column reordering (including mixed dimension columns and metrics)",
      }),
      t.Null(),
    ]),
  ),
  having: t.Optional(
    t.String({ description: 'HAVING clause to be added to aggregate queries using AND operator.' }),
  ),
  instant_time_comparison_range: t.Optional(
    t.Union([
      t.String({
        description:
          'This is only set using the new time comparison controls that is made available in some plugins behind the experimental feature flag.',
      }),
      t.Null(),
    ]),
  ),
  relative_end: t.Optional(
    t.UnionEnum(['today', 'now'], {
      description:
        'End time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
      default: undefined,
    }),
  ),
  relative_start: t.Optional(
    t.UnionEnum(['today', 'now'], {
      description:
        'Start time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
      default: undefined,
    }),
  ),
  semantic_selection_version: t.Optional(
    t.Union([
      t.String({ description: 'Identity encoding used for semantic member selections.' }),
      t.Null(),
    ]),
  ),
  time_grain_sqla: t.Optional(
    t.Union([
      t.String({
        example: 'P1D',
        description:
          'To what level of granularity should the temporal column be aggregated. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
      }),
      t.Null(),
    ]),
  ),
  transpile_to_dialect: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If true, WHERE/HAVING clauses will be transpiled to the target database dialect using SQLGlot.',
      }),
      t.Null(),
    ]),
  ),
  where: t.Optional(
    t.String({ description: 'WHERE clause to be added to queries using AND operator.' }),
  ),
})

export const ChartDataFilterSchema = t.Object({
  col: t.Unknown(),
  grain: t.Optional(
    t.String({ example: 'PT1M', description: 'Optional time grain for temporal filters' }),
  ),
  isExtra: t.Optional(
    t.Boolean({
      description:
        'Indicates if the filter has been added by a filter component as opposed to being a part of the original query.',
    }),
  ),
  op: t.UnionEnum(
    [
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
    ],
    { example: 'IN', description: 'The comparison operator.', default: undefined },
  ),
  val: t.Optional(t.Unknown()),
})

export const ChartDataGeodeticParseOptionsSchemaSchema = t.Object({
  altitude: t.Optional(
    t.String({
      description:
        'Name of target column for decoded altitude. If omitted, altitude information in geodetic string is ignored.',
    }),
  ),
  geodetic: t.String({ description: 'Name of source column containing geodetic point strings' }),
  latitude: t.String({ description: 'Name of target column for decoded latitude' }),
  longitude: t.String({ description: 'Name of target column for decoded longitude' }),
})

export const ChartDataGeohashDecodeOptionsSchemaSchema = t.Object({
  geohash: t.String({ description: 'Name of source column containing geohash string' }),
  latitude: t.String({ description: 'Name of target column for decoded latitude' }),
  longitude: t.String({ description: 'Name of target column for decoded longitude' }),
})

export const ChartDataGeohashEncodeOptionsSchemaSchema = t.Object({
  geohash: t.String({ description: 'Name of target column for encoded geohash string' }),
  latitude: t.String({ description: 'Name of source latitude column' }),
  longitude: t.String({ description: 'Name of source longitude column' }),
})

export const ChartDataPivotOptionsSchemaSchema = t.Object({
  aggregates: t.Optional(
    t.Object(
      {},
      {
        example: {
          first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } },
        },
        description:
          'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      },
    ),
  ),
  column_fill_value: t.Optional(
    t.String({ description: 'Value to replace missing pivot columns names with.' }),
  ),
  columns: t.Optional(
    t.Array(t.String(), { description: 'Columns to group by on the table columns' }),
  ),
  drop_missing_columns: t.Optional(
    t.Boolean({
      description: 'Do not include columns whose entries are all missing (default: `true`).',
    }),
  ),
  index: t.Array(t.String(), {
    minItems: 1,
    description: 'Columns to group by on the table index (=rows)',
  }),
  marginal_distribution_name: t.Optional(
    t.String({ description: 'Name of marginal distribution row/column. (default: `All`)' }),
  ),
  marginal_distributions: t.Optional(
    t.Boolean({ description: 'Add totals for row/column. (default: `false`)' }),
  ),
  metric_fill_value: t.Optional(
    t.Number({ description: 'Value to replace missing values with in aggregate calculations.' }),
  ),
})

export const ChartDataPostProcessingOperationSchema = t.Object({
  operation: t.String({ example: 'aggregate', description: 'Post processing operation type' }),
  options: t.Optional(
    t.Object(
      {},
      {
        example: {
          aggregates: {
            age_mean: { column: 'age', operator: 'mean' },
            age_q1: { column: 'age', operator: 'percentile', options: { q: 0.25 } },
          },
          groupby: ['country', 'gender'],
        },
        description:
          'Options specifying how to perform the operation. Please refer to the respective post processing operation option schemas. For example, `ChartDataPostProcessingOperationOptions` specifies the required options for the pivot operation.',
      },
    ),
  ),
})

export const ChartDataProphetOptionsSchemaSchema = t.Object({
  confidence_interval: t.Number({
    minimum: 0,
    maximum: 1,
    example: 0.8,
    description: 'Width of predicted confidence interval',
  }),
  daily_seasonality: t.Optional(t.Unknown()),
  index: t.Optional(
    t.String({
      example: '__timestamp',
      description: 'Name of the column holding the x-axis data. Defaults to `__timestamp`.',
    }),
  ),
  periods: t.Integer({
    maximum: 9007199254740991,
    example: 7,
    description: 'Time periods (in units of `time_grain`) to predict into the future',
  }),
  time_grain: t.UnionEnum(
    [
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
    ],
    {
      example: 'P1D',
      description:
        'Time grain used to specify time period increments in prediction. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
      default: undefined,
    },
  ),
  weekly_seasonality: t.Optional(t.Unknown()),
  yearly_seasonality: t.Optional(t.Unknown()),
})

export const ChartDataQueryObjectSchema = t.Object({
  annotation_layers: t.Optional(
    t.Union([
      t.Array(AnnotationLayerSchema, { description: 'Annotation layers to apply to chart' }),
      t.Null(),
    ]),
  ),
  applied_time_extras: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          example: { __time_range: '1 year ago : now' },
          description: 'A mapping of temporal extras that have been applied to the query',
        },
      ),
      t.Null(),
    ]),
  ),
  apply_fetch_values_predicate: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Add fetch values predicate (where clause) to query if defined in datasource',
      }),
      t.Null(),
    ]),
  ),
  columns: t.Optional(
    t.Union([
      t.Array(t.Unknown(), { description: 'Columns which to select in the query.' }),
      t.Null(),
    ]),
  ),
  datasource: t.Optional(t.Union([ChartDataDatasourceSchema, t.Null()])),
  extras: t.Optional(t.Union([ChartDataExtrasSchema, t.Null()])),
  filters: t.Optional(t.Union([t.Array(ChartDataFilterSchema), t.Null()])),
  force_nonce: t.Optional(
    t.Union([
      t.String({
        description:
          "Per-query forced-refresh idempotency token: the async task's UUID (as returned in the 202 `task_ids`, in query order). Sent on the synchronous read-back of a forced refresh so it reads the result the task warmed instead of recomputing. Because the token is the task's identity, concurrent refreshes joining the same shared task read back under the same token. Ignored when `force` is false.",
      }),
      t.Null(),
    ]),
  ),
  granularity: t.Optional(
    t.Union([
      t.String({ description: 'Name of temporal column used for time filtering. ' }),
      t.Null(),
    ]),
  ),
  granularity_sqla: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  group_others_when_limit_reached: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "When true, groups remaining series into an 'Others' category when series limit is reached. Prevents incomplete data.",
        default: false,
      }),
      t.Null(),
    ]),
  ),
  groupby: t.Optional(
    t.Union([
      t.Array(t.Unknown(), {
        description:
          'Columns by which to group the query. This field is deprecated, use `columns` instead.',
      }),
      t.Null(),
    ]),
  ),
  grouping_sets: t.Optional(
    t.Union([
      t.Array(t.Array(t.String()), {
        description:
          'Rollup levels for non-additive totals: each entry is the list of groupby columns to group at that level (e.g. the empty list is the grand total). When set and the engine supports it, the levels are computed in a single GROUPING SETS query.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  having: t.Optional(
    t.Union([
      t.String({
        description:
          'HAVING clause to be added to aggregate queries using AND operator. This field is deprecated and should be passed to `extras`.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  is_rowcount: t.Optional(
    t.Union([
      t.Boolean({ description: 'Should the rowcount of the actual query be returned' }),
      t.Null(),
    ]),
  ),
  is_timeseries: t.Optional(
    t.Union([t.Boolean({ description: 'Is the `query_object` a timeseries.' }), t.Null()]),
  ),
  metrics: t.Optional(
    t.Union([
      t.Array(t.Unknown(), {
        description:
          'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
      }),
      t.Null(),
    ]),
  ),
  order_desc: t.Optional(
    t.Union([t.Boolean({ description: 'Reverse order. Default: `false`' }), t.Null()]),
  ),
  orderby: t.Optional(
    t.Union([
      t.Array(t.Unknown(), {
        example: [
          ['my_col_1', false],
          ['my_col_2', true],
        ],
        description:
          'Expects a list of lists where the first element is the column name which to sort by, and the second element is a boolean.',
      }),
      t.Null(),
    ]),
  ),
  post_processing: t.Optional(
    t.Union([
      t.Array(t.Union([ChartDataPostProcessingOperationSchema, t.Null()]), {
        description:
          'Post processing operations to be applied to the result set. Operations are applied to the result set in sequential order.',
      }),
      t.Null(),
    ]),
  ),
  result_type: t.Optional(
    t.Union([
      t.Union([
        t.Literal('columns'),
        t.Literal('full'),
        t.Literal('query'),
        t.Literal('results'),
        t.Literal('samples'),
        t.Literal('timegrains'),
        t.Literal('post_processed'),
        t.Literal('drill_detail'),
        t.Null(),
      ]),
      t.Null(),
    ]),
  ),
  row_limit: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Maximum row count (0=disabled). Default: `config["ROW_LIMIT"]`',
      }),
      t.Null(),
    ]),
  ),
  row_offset: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Number of rows to skip. Default: `0`',
      }),
      t.Null(),
    ]),
  ),
  series_columns: t.Optional(
    t.Union([
      t.Array(t.Unknown(), {
        description:
          'Columns to use when limiting series count. All columns must be present in the `columns` property. Requires `series_limit` and `series_limit_metric` to be set.',
      }),
      t.Null(),
    ]),
  ),
  series_limit: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Maximum number of series. Requires `series` and `series_limit_metric` to be set.',
      }),
      t.Null(),
    ]),
  ),
  series_limit_metric: t.Optional(t.Unknown()),
  time_compare_full_range: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "When using a time comparison (time_offsets), plot each shifted series across its full time range instead of truncating it to the main series' range. Useful for comparing a partial current period against complete prior periods.",
      }),
      t.Null(),
    ]),
  ),
  time_offsets: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  time_range: t.Optional(
    t.Union([
      t.String({
        example: 'Last week',
        description:
          'A time rage, either expressed as a colon separated string `since : until` or human readable freeform. Valid formats for `since` and `until` are: \n- ISO 8601\n- X days/years/hours/day/year/weeks\n- X days/years/hours/day/year/weeks ago\n- X days/years/hours/day/year/weeks from now\n\nAdditionally, the following freeform can be used:\n\n- Last day\n- Last week\n- Last month\n- Last quarter\n- Last year\n- No filter\n- Last X seconds/minutes/hours/days/weeks/months/years\n- Next X seconds/minutes/hours/days/weeks/months/years\n',
      }),
      t.Null(),
    ]),
  ),
  time_shift: t.Optional(
    t.Union([
      t.String({
        description:
          'A human-readable date/time string. Please refer to [parsdatetime](https://github.com/bear/parsedatetime) documentation for details on valid values.',
      }),
      t.Null(),
    ]),
  ),
  timeseries_limit: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Maximum row count for timeseries queries. This field is deprecated, use `series_limit` instead.Default: `0`',
      }),
      t.Null(),
    ]),
  ),
  timeseries_limit_metric: t.Optional(t.Unknown()),
  url_params: t.Optional(
    t.Union([
      t.Record(t.String(), t.String({ description: 'The value of the query parameter' }), {
        description: 'Optional query parameters passed to a dashboard or Explore  view',
      }),
      t.Null(),
    ]),
  ),
  where: t.Optional(
    t.Union([
      t.String({
        description:
          'WHERE clause to be added to queries using AND operator.This field is deprecated and should be passed to `extras`.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
})

export const ChartDataQueryContextSchemaSchema = t.Object({
  async_mode: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Opt this request into asynchronous execution on the Global Task Framework (requires the GLOBAL_ASYNC_QUERIES feature flag). When true the response is HTTP 202 with the query task ids to poll; when absent or false the query runs synchronously (HTTP 200). Default: `false`.',
      }),
      t.Null(),
    ]),
  ),
  client_id: t.Optional(
    t.Union([
      t.String({
        maxLength: 64,
        description:
          "Client-generated id identifying this chart query run. When the database supports query cancellation, it lets the client stop the running query via POST /api/v1/chart/data/stop. Scoped to the requesting user, so it can never address another user's query.",
      }),
      t.Null(),
    ]),
  ),
  custom_cache_timeout: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Override the default cache timeout' }),
      t.Null(),
    ]),
  ),
  datasource: t.Optional(ChartDataDatasourceSchema),
  force: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Should the queries be forced to load from the source. Default: `false`',
      }),
      t.Null(),
    ]),
  ),
  force_nonce: t.Optional(
    t.Union([
      t.String({
        description:
          "Forced-refresh idempotency token for a single-query request: the async task's UUID (as returned in the 202 `task_ids`). Sent on the synchronous read-back of a forced refresh so it reads the result the task warmed instead of recomputing; concurrent refreshes joining the same shared task read back under the same token. Multi-query requests set the per-query `force_nonce` on each query instead. Ignored when `force` is false.",
      }),
      t.Null(),
    ]),
  ),
  form_data: t.Optional(t.Unknown()),
  queries: t.Optional(t.Array(ChartDataQueryObjectSchema)),
  result_format: t.Optional(t.UnionEnum(['csv', 'json', 'xlsx', 'arrow'], { default: undefined })),
  result_type: t.Optional(
    t.UnionEnum(
      [
        'columns',
        'full',
        'query',
        'results',
        'samples',
        'timegrains',
        'post_processed',
        'drill_detail',
      ],
      { default: undefined },
    ),
  ),
  tab_id: t.Optional(
    t.Union([
      t.String({
        description:
          "Opaque per-browser-tab id (see the frontend `getTabId`). On an async request it ref-counts this tab as a consumer of the shared chart-data task so a cancel/navigate-away from one tab doesn't abort a task another tab still awaits. Read by the API as a request-level routing hint; not part of the query context.",
      }),
      t.Null(),
    ]),
  ),
})

export const ChartDataQueryTimingSchema = t.Object({
  cache_resolution_ms: t.Union([t.Number(), t.Null()]),
  data_acquisition_ms: t.Union([t.Number(), t.Null()]),
  payload_assembly_ms: t.Union([t.Number(), t.Null()]),
  query_planning_ms: t.Union([t.Number(), t.Null()]),
  total_ms: t.Number(),
})

export const ChartDataTimingSchema = t.Object({
  query: ChartDataQueryTimingSchema,
  version: t.Literal(1),
})

export const ChartDataResponseResultSchema = t.Object({
  annotation_data: t.Optional(
    t.Union([
      t.Array(t.Record(t.String(), t.String()), { description: 'All requested annotation data' }),
      t.Null(),
    ]),
  ),
  applied_filters: t.Optional(
    t.Array(t.Object({}), { description: 'A list with applied filters' }),
  ),
  cache_key: t.Union([t.String({ description: 'Unique cache key for query object' }), t.Null()]),
  cache_timeout: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Cache timeout in following order: custom timeout, datasource timeout, cache default timeout, config default cache timeout.',
    }),
    t.Null(),
  ]),
  cached_dttm: t.Union([t.String({ description: 'Cache timestamp' }), t.Null()]),
  colnames: t.Optional(t.Array(t.String(), { description: 'A list of column names' })),
  coltypes: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'A list of generic data types of each column',
    }),
  ),
  data: t.Optional(t.Array(t.Object({}), { description: 'A list with results' })),
  detected_currency: t.Optional(
    t.Union([
      t.String({
        description:
          'Detected ISO 4217 currency code when AUTO mode is used. Returns the currency code if all filtered data contains a single currency or null if multiple currencies are present.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  error: t.Optional(t.Union([t.String({ description: 'Error' }), t.Null()])),
  from_dttm: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Start timestamp of time range' }),
      t.Null(),
    ]),
  ),
  is_cached: t.Boolean({ description: 'Is the result cached' }),
  queried_dttm: t.Union([
    t.String({ description: 'UTC timestamp when the query was executed (ISO 8601 format)' }),
    t.Null(),
  ]),
  query: t.Optional(
    t.Union([
      t.String({
        description: 'The executed query statement. May be absent when validation errors occur.',
      }),
      t.Null(),
    ]),
  ),
  rejected_filters: t.Optional(
    t.Array(t.Object({}), { description: 'A list with rejected filters' }),
  ),
  rowcount: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Amount of rows in result set' }),
  ),
  semantic_cache_status: t.Optional(
    t.Union([
      t.Union([t.Literal('HIT'), t.Literal('MISS'), t.Literal('MIXED'), t.Null()], {
        description:
          'Semantic containment cache provenance of this query: HIT when every semantic query behind it was served from containment, MISS when none was, MIXED when only some were (for example a time-comparison offset).',
      }),
      t.Null(),
    ]),
  ),
  stacktrace: t.Optional(
    t.Union([t.String({ description: 'Stacktrace if there was an error' }), t.Null()]),
  ),
  status: t.Optional(
    t.UnionEnum(['stopped', 'failed', 'pending', 'running', 'scheduled', 'success', 'timed_out'], {
      description: 'Status of the query',
      default: undefined,
    }),
  ),
  timing: t.Optional(ChartDataTimingSchema),
  to_dttm: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'End timestamp of time range' }),
      t.Null(),
    ]),
  ),
  warning: t.Optional(
    t.Union([t.String({ description: 'Warning message when results were truncated' }), t.Null()]),
  ),
})

export const DashboardFilterInfoSchema = t.Object({
  column: t.Optional(
    t.Union([t.String({ description: 'Target column name for the filter' }), t.Null()]),
  ),
  id: t.String({ description: 'The native filter ID' }),
  name: t.String({ description: 'The native filter name' }),
  status: t.String({
    description:
      "Filter status: 'applied' (default value was included in the query), 'not_applied' (filter had no default value and was omitted, matching dashboard initial-load behavior), or 'not_applied_uses_default_to_first_item_prequery' (filter uses defaultToFirstItem which requires a pre-query to resolve and cannot be applied server-side)",
  }),
})

export const DashboardFiltersResponseSchemaSchema = t.Object({
  filters: t.Optional(
    t.Array(DashboardFilterInfoSchema, {
      description:
        'Metadata about each in-scope dashboard native filter and whether its default value was applied to the query',
    }),
  ),
})

export const ChartDataResponseSchemaSchema = t.Object({
  dashboard_filters: t.Optional(DashboardFiltersResponseSchemaSchema),
  result: t.Optional(
    t.Array(ChartDataResponseResultSchema, {
      description: 'A list of results for each corresponding query in the request.',
    }),
  ),
})

export const ChartDataRestApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ChartDataRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const ChartDataRestApiGetListUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const ChartDataRestApiGetListDashboardSchema = t.Object({
  dashboard_title: t.Optional(t.Union([t.String({ maxLength: 500 }), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ChartDataRestApiGetListSubjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const ChartDataRestApiGetListUser2Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const ChartDataRestApiGetListSqlaTableSchema = t.Object({
  default_endpoint: t.Optional(t.Union([t.String(), t.Null()])),
  table_name: t.String({ maxLength: 250 }),
})

export const ChartDataRestApiGetListTagSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  type: t.Optional(t.UnionEnum([1, 2, 3, 4], { default: undefined })),
})

export const ChartDataRestApiGetListSubject1Schema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const ChartDataRestApiGetListSchema = t.Object({
  cache_timeout: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  certification_details: t.Optional(t.Union([t.String(), t.Null()])),
  certified_by: t.Optional(t.Union([t.String(), t.Null()])),
  changed_by: t.Optional(ChartDataRestApiGetListUserSchema),
  changed_by_name: t.ReadonlyOptional(t.Unknown()),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  changed_on_dttm: t.ReadonlyOptional(t.Unknown()),
  changed_on_utc: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(ChartDataRestApiGetListUser1Schema),
  created_by_name: t.ReadonlyOptional(t.Unknown()),
  created_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  dashboards: t.Optional(t.Array(ChartDataRestApiGetListDashboardSchema)),
  datasource_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  datasource_name_text: t.ReadonlyOptional(t.Unknown()),
  datasource_type: t.Optional(t.Union([t.String({ maxLength: 200 }), t.Null()])),
  datasource_url: t.ReadonlyOptional(t.Unknown()),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  description_markeddown: t.ReadonlyOptional(t.Unknown()),
  edit_url: t.ReadonlyOptional(t.Unknown()),
  editors: t.Optional(t.Array(ChartDataRestApiGetListSubjectSchema)),
  form_data: t.ReadonlyOptional(t.Unknown()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_managed_externally: t.Optional(t.Boolean()),
  last_saved_at: t.Optional(t.Union([t.Date(), t.Null()])),
  last_saved_by: t.Optional(ChartDataRestApiGetListUser2Schema),
  localized_name: t.ReadonlyOptional(t.Unknown()),
  params: t.Optional(t.Union([t.String(), t.Null()])),
  slice_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  slice_url: t.ReadonlyOptional(t.Unknown()),
  table: t.Optional(ChartDataRestApiGetListSqlaTableSchema),
  tags: t.Optional(t.Array(ChartDataRestApiGetListTagSchema)),
  thumbnail_url: t.ReadonlyOptional(t.Unknown()),
  url: t.ReadonlyOptional(t.Unknown()),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  viewers: t.Optional(t.Array(ChartDataRestApiGetListSubject1Schema)),
  viz_type: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const ChartDataRestApiPostSchema = t.Object({
  cache_timeout: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      }),
      t.Null(),
    ]),
  ),
  certification_details: t.Optional(
    t.Union([t.String({ description: 'Details of the certification' }), t.Null()]),
  ),
  certified_by: t.Optional(
    t.Union([t.String({ description: 'Person or group that has certified this chart' }), t.Null()]),
  ),
  dashboards: t.Optional(
    t.Array(
      t.Integer({
        maximum: 9007199254740991,
        description: 'A list of dashboards to include this new chart to.',
      }),
    ),
  ),
  datasource_id: t.Integer({
    maximum: 9007199254740991,
    description:
      'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
  }),
  datasource_name: t.Optional(
    t.Union([t.String({ description: 'The datasource name.' }), t.Null()]),
  ),
  datasource_type: t.UnionEnum(
    ['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'],
    {
      description: 'The type of dataset/datasource identified on `datasource_id`.',
      default: undefined,
    },
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'A description of the chart propose.' }), t.Null()]),
  ),
  editors: t.Optional(
    t.Array(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
          t.Object(
            {
              id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
              type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
            },
            { additionalProperties: false },
          ),
        ],
        { description: 'Subject IDs or explicit principal references that can alter the chart.' },
      ),
    ),
  ),
  external_url: t.Optional(t.Union([t.String(), t.Null()])),
  is_managed_externally: t.Optional(t.Union([t.Boolean(), t.Null()])),
  params: t.Optional(
    t.Union([
      t.String({
        description:
          'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
      }),
      t.Null(),
    ]),
  ),
  query_context: t.Optional(
    t.Union([
      t.String({
        description:
          'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
      }),
      t.Null(),
    ]),
  ),
  query_context_generation: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
      }),
      t.Null(),
    ]),
  ),
  slice_name: t.String({ minLength: 1, maxLength: 250, description: 'The name of the chart.' }),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  viewers: t.Optional(
    t.Array(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
          t.Object(
            {
              id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
              type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
            },
            { additionalProperties: false },
          ),
        ],
        { description: 'Subject IDs or explicit principal references that can view the chart.' },
      ),
    ),
  ),
  viz_type: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 250,
      example: ['bar', 'area', 'table'],
      description: 'The type of chart visualization used.',
    }),
  ),
})

export const ChartDataRestApiPutSchema = t.Object({
  cache_timeout: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      }),
      t.Null(),
    ]),
  ),
  certification_details: t.Optional(
    t.Union([t.String({ description: 'Details of the certification' }), t.Null()]),
  ),
  certified_by: t.Optional(
    t.Union([t.String({ description: 'Person or group that has certified this chart' }), t.Null()]),
  ),
  dashboards: t.Optional(
    t.Array(
      t.Integer({
        maximum: 9007199254740991,
        description: 'A list of dashboards to include this new chart to.',
      }),
    ),
  ),
  datasource_id: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
      }),
      t.Null(),
    ]),
  ),
  datasource_type: t.Optional(
    t.Union([
      t.Union(
        [
          t.Literal('table'),
          t.Literal('dataset'),
          t.Literal('query'),
          t.Literal('saved_query'),
          t.Literal('view'),
          t.Literal('semantic_view'),
          t.Null(),
        ],
        { description: 'The type of dataset/datasource identified on `datasource_id`.' },
      ),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'A description of the chart propose.' }), t.Null()]),
  ),
  editors: t.Optional(
    t.Array(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
          t.Object(
            {
              id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
              type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
            },
            { additionalProperties: false },
          ),
        ],
        { description: 'Subject IDs or explicit principal references that can alter the chart.' },
      ),
    ),
  ),
  external_url: t.Optional(t.Union([t.String(), t.Null()])),
  is_managed_externally: t.Optional(t.Union([t.Boolean(), t.Null()])),
  normalization_changes: t.Optional(
    t.Union([
      t.Array(
        t.Object({
          control: t.String({ maxLength: 256 }),
          from_present: t.Boolean(),
          from_value: t.Optional(t.Unknown()),
          to_present: t.Boolean(),
          to_value: t.Optional(t.Unknown()),
        }),
        {
          maxItems: 256,
          description:
            'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
          writeOnly: true,
        },
      ),
      t.Null(),
    ]),
  ),
  params: t.Optional(
    t.Union([
      t.String({
        description:
          'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
      }),
      t.Null(),
    ]),
  ),
  query_context: t.Optional(
    t.Union([
      t.String({
        description:
          'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
      }),
      t.Null(),
    ]),
  ),
  query_context_generation: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
      }),
      t.Null(),
    ]),
  ),
  slice_name: t.Optional(
    t.Union([
      t.String({ minLength: 0, maxLength: 250, description: 'The name of the chart.' }),
      t.Null(),
    ]),
  ),
  tags: t.Optional(
    t.Array(
      t.Integer({ maximum: 9007199254740991, description: 'Tags to be associated with the chart' }),
    ),
  ),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  viewers: t.Optional(
    t.Array(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
          t.Object(
            {
              id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
              type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
            },
            { additionalProperties: false },
          ),
        ],
        { description: 'Subject IDs or explicit principal references that can view the chart.' },
      ),
    ),
  ),
  viz_type: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 250,
        example: ['bar', 'area', 'table'],
        description: 'The type of chart visualization used.',
      }),
      t.Null(),
    ]),
  ),
})

export const ChartDataRollingOptionsSchemaSchema = t.Object({
  center: t.Optional(
    t.Boolean({
      example: false,
      description: 'Should the label be at the center of the window.Default: `false`',
    }),
  ),
  columns: t.Object(
    {},
    {
      example: { sales: 'weekly_rolling_sales' },
      description:
        "columns on which to perform rolling, mapping source column to target column. For instance, `{'y': 'y'}` will replace the column `y` with the rolling value in `y`, while `{'y': 'y2'}` will add a column `y2` based on rolling values calculated from `y`, leaving the original column `y` unchanged.",
    },
  ),
  min_periods: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 7,
      description:
        'The minimum amount of periods required for a row to be included in the result set.',
    }),
  ),
  rolling_type: t.UnionEnum(
    [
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
    ],
    {
      example: 'percentile',
      description: 'Type of rolling window. Any numpy function will work.',
      default: undefined,
    },
  ),
  rolling_type_options: t.Optional(
    t.Object(
      {},
      {
        example: {},
        description:
          'Optional options to pass to rolling method. Needed for e.g. quantile operation.',
      },
    ),
  ),
  win_type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        description:
          'Type of window function. See [SciPy window functions](https://docs.scipy.org/doc/scipy/reference /signal.windows.html#module-scipy.signal.windows) for more details. Some window functions require passing additional parameters to `rolling_type_options`. For instance, to use `gaussian`, the parameter `std` needs to be provided.',
        default: undefined,
      },
    ),
  ),
  window: t.Integer({
    minimum: 1,
    maximum: 10000,
    example: 7,
    description: 'Size of the rolling window in days.',
  }),
})

export const ChartDataSelectOptionsSchemaSchema = t.Object({
  columns: t.Optional(
    t.Array(t.String(), {
      example: ['country', 'gender', 'age'],
      description:
        'Columns which to select from the input data, in the desired order. If columns are renamed, the original column name should be referenced here.',
    }),
  ),
  exclude: t.Optional(
    t.Array(t.String(), {
      example: ['my_temp_column'],
      description: 'Columns to exclude from selection.',
    }),
  ),
  rename: t.Optional(
    t.Array(t.Object({}), {
      example: [{ age: 'average_age' }],
      description:
        "columns which to rename, mapping source column to target column. For instance, `{'y': 'y2'}` will rename the column `y` to `y2`.",
    }),
  ),
})

export const ChartDataSortOptionsSchemaSchema = t.Object({
  ascending: t.Optional(t.Unknown()),
  by: t.Optional(t.Unknown()),
  is_sort_index: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether to sort by the index rather than by column values.',
    }),
  ),
})

export const ChartDataStopSchemaSchema = t.Object({
  client_id: t.String({
    minLength: 1,
    maxLength: 64,
    description:
      "The `client_id` sent with the chart-data request whose query should be cancelled. Resolved within the requesting user's own in-flight queries only.",
  }),
})

export const ChartEntityResponseSchemaSchema = t.Object({
  cache_timeout: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    }),
  ),
  certification_details: t.Optional(t.String({ description: 'Details of the certification' })),
  certified_by: t.Optional(
    t.String({ description: 'Person or group that has certified this chart' }),
  ),
  changed_on: t.Optional(t.Date({ description: 'The ISO date that the chart was last changed.' })),
  description: t.Optional(t.String({ description: 'A description of the chart propose.' })),
  description_markeddown: t.Optional(
    t.String({ description: 'Sanitized HTML version of the chart description.' }),
  ),
  form_data: t.Optional(
    t.Object(
      {},
      { description: "Form data from the Explore controls used to form the chart's data query." },
    ),
  ),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The id of the chart.' })),
  localized_name: t.ReadonlyOptional(
    t.Union([
      t.String({
        description:
          "The chart name resolved for the viewer's locale (read-only). Falls back to slice_name when no translation applies.",
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  slice_name: t.Optional(t.String({ description: 'The name of the chart.' })),
  slice_url: t.Optional(t.String({ description: 'The URL of the chart.' })),
})

export const ChartFavStarResponseResultSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The Chart id' })),
  value: t.Optional(t.Boolean({ description: 'The FaveStar value' })),
})

export const ChartGetDatasourceObjectDataResponseSchema = t.Object({
  datasource_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The datasource identifier' }),
  ),
  datasource_type: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The datasource type' }),
  ),
})

export const ChartGetDatasourceObjectResponseSchema = t.Object({
  label: t.Optional(t.String({ description: 'The name of the datasource' })),
  value: t.Optional(ChartGetDatasourceObjectDataResponseSchema),
})

export const ChartGetDatasourceResponseSchemaSchema = t.Object({
  count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The total number of datasources' }),
  ),
  result: t.Optional(ChartGetDatasourceObjectResponseSchema),
})

export const DashboardSchema = t.Object({
  dashboard_title: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  json_metadata: t.Optional(t.String()),
})

export const SubjectResponseSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  img: t.Optional(t.String()),
  label: t.Optional(t.String()),
  secondary_label: t.Optional(t.String()),
  type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TagSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum([1, 2, 3, 4], { default: undefined })),
})

export const ChartGetResponseSchemaSchema = t.Object({
  cache_timeout: t.Optional(t.String()),
  certification_details: t.Optional(t.String()),
  certified_by: t.Optional(t.String()),
  changed_on_delta_humanized: t.Optional(t.String()),
  dashboards: t.Optional(t.Array(DashboardSchema)),
  datasource_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  datasource_name_text: t.ReadonlyOptional(t.Unknown()),
  datasource_type: t.Optional(t.String()),
  datasource_url: t.ReadonlyOptional(t.Unknown()),
  datasource_uuid: t.Optional(t.String({ format: 'uuid' })),
  description: t.Optional(t.String()),
  editors: t.Optional(t.Array(SubjectResponseSchema)),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The id of the chart.' })),
  is_managed_externally: t.Optional(t.Boolean()),
  localized_name: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  params: t.Optional(t.String()),
  query_context: t.Optional(t.String()),
  slice_name: t.Optional(t.String()),
  tags: t.Optional(t.Array(TagSchema)),
  thumbnail_url: t.Optional(t.String()),
  url: t.Optional(t.String()),
  uuid: t.Optional(t.String({ format: 'uuid' })),
  viewers: t.Optional(t.Array(SubjectResponseSchema)),
  viz_type: t.Optional(t.String()),
})

export const ChartRestApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ChartRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const ChartRestApiGetListUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const ChartRestApiGetListDashboardSchema = t.Object({
  dashboard_title: t.Optional(t.Union([t.String({ maxLength: 500 }), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ChartRestApiGetListSubjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const ChartRestApiGetListUser2Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const ChartRestApiGetListSqlaTableSchema = t.Object({
  default_endpoint: t.Optional(t.Union([t.String(), t.Null()])),
  table_name: t.String({ maxLength: 250 }),
})

export const ChartRestApiGetListTagSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  type: t.Optional(t.UnionEnum([1, 2, 3, 4], { default: undefined })),
})

export const ChartRestApiGetListSubject1Schema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const ChartRestApiGetListSchema = t.Object({
  cache_timeout: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  certification_details: t.Optional(t.Union([t.String(), t.Null()])),
  certified_by: t.Optional(t.Union([t.String(), t.Null()])),
  changed_by: t.Optional(ChartRestApiGetListUserSchema),
  changed_by_name: t.ReadonlyOptional(t.Unknown()),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  changed_on_dttm: t.ReadonlyOptional(t.Unknown()),
  changed_on_utc: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(ChartRestApiGetListUser1Schema),
  created_by_name: t.ReadonlyOptional(t.Unknown()),
  created_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  dashboards: t.Optional(t.Array(ChartRestApiGetListDashboardSchema)),
  datasource_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  datasource_name_text: t.ReadonlyOptional(t.Unknown()),
  datasource_type: t.Optional(t.Union([t.String({ maxLength: 200 }), t.Null()])),
  datasource_url: t.ReadonlyOptional(t.Unknown()),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  description_markeddown: t.ReadonlyOptional(t.Unknown()),
  edit_url: t.ReadonlyOptional(t.Unknown()),
  editors: t.Optional(t.Array(ChartRestApiGetListSubjectSchema)),
  form_data: t.ReadonlyOptional(t.Unknown()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_managed_externally: t.Optional(t.Boolean()),
  last_saved_at: t.Optional(t.Union([t.Date(), t.Null()])),
  last_saved_by: t.Optional(ChartRestApiGetListUser2Schema),
  localized_name: t.ReadonlyOptional(t.Unknown()),
  params: t.Optional(t.Union([t.String(), t.Null()])),
  slice_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  slice_url: t.ReadonlyOptional(t.Unknown()),
  table: t.Optional(ChartRestApiGetListSqlaTableSchema),
  tags: t.Optional(t.Array(ChartRestApiGetListTagSchema)),
  thumbnail_url: t.ReadonlyOptional(t.Unknown()),
  url: t.ReadonlyOptional(t.Unknown()),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  viewers: t.Optional(t.Array(ChartRestApiGetListSubject1Schema)),
  viz_type: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const ChartRestApiPostSchema = t.Object({
  cache_timeout: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      }),
      t.Null(),
    ]),
  ),
  certification_details: t.Optional(
    t.Union([t.String({ description: 'Details of the certification' }), t.Null()]),
  ),
  certified_by: t.Optional(
    t.Union([t.String({ description: 'Person or group that has certified this chart' }), t.Null()]),
  ),
  dashboards: t.Optional(
    t.Array(
      t.Integer({
        maximum: 9007199254740991,
        description: 'A list of dashboards to include this new chart to.',
      }),
    ),
  ),
  datasource_id: t.Integer({
    maximum: 9007199254740991,
    description:
      'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
  }),
  datasource_name: t.Optional(
    t.Union([t.String({ description: 'The datasource name.' }), t.Null()]),
  ),
  datasource_type: t.UnionEnum(
    ['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'],
    {
      description: 'The type of dataset/datasource identified on `datasource_id`.',
      default: undefined,
    },
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'A description of the chart propose.' }), t.Null()]),
  ),
  editors: t.Optional(
    t.Array(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
          t.Object(
            {
              id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
              type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
            },
            { additionalProperties: false },
          ),
        ],
        { description: 'Subject IDs or explicit principal references that can alter the chart.' },
      ),
    ),
  ),
  external_url: t.Optional(t.Union([t.String(), t.Null()])),
  is_managed_externally: t.Optional(t.Union([t.Boolean(), t.Null()])),
  params: t.Optional(
    t.Union([
      t.String({
        description:
          'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
      }),
      t.Null(),
    ]),
  ),
  query_context: t.Optional(
    t.Union([
      t.String({
        description:
          'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
      }),
      t.Null(),
    ]),
  ),
  query_context_generation: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
      }),
      t.Null(),
    ]),
  ),
  slice_name: t.String({ minLength: 1, maxLength: 250, description: 'The name of the chart.' }),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  viewers: t.Optional(
    t.Array(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
          t.Object(
            {
              id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
              type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
            },
            { additionalProperties: false },
          ),
        ],
        { description: 'Subject IDs or explicit principal references that can view the chart.' },
      ),
    ),
  ),
  viz_type: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 250,
      example: ['bar', 'area', 'table'],
      description: 'The type of chart visualization used.',
    }),
  ),
})

export const ChartRestApiPutSchema = t.Object({
  cache_timeout: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      }),
      t.Null(),
    ]),
  ),
  certification_details: t.Optional(
    t.Union([t.String({ description: 'Details of the certification' }), t.Null()]),
  ),
  certified_by: t.Optional(
    t.Union([t.String({ description: 'Person or group that has certified this chart' }), t.Null()]),
  ),
  dashboards: t.Optional(
    t.Array(
      t.Integer({
        maximum: 9007199254740991,
        description: 'A list of dashboards to include this new chart to.',
      }),
    ),
  ),
  datasource_id: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
      }),
      t.Null(),
    ]),
  ),
  datasource_type: t.Optional(
    t.Union([
      t.Union(
        [
          t.Literal('table'),
          t.Literal('dataset'),
          t.Literal('query'),
          t.Literal('saved_query'),
          t.Literal('view'),
          t.Literal('semantic_view'),
          t.Null(),
        ],
        { description: 'The type of dataset/datasource identified on `datasource_id`.' },
      ),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'A description of the chart propose.' }), t.Null()]),
  ),
  editors: t.Optional(
    t.Array(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
          t.Object(
            {
              id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
              type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
            },
            { additionalProperties: false },
          ),
        ],
        { description: 'Subject IDs or explicit principal references that can alter the chart.' },
      ),
    ),
  ),
  external_url: t.Optional(t.Union([t.String(), t.Null()])),
  is_managed_externally: t.Optional(t.Union([t.Boolean(), t.Null()])),
  normalization_changes: t.Optional(
    t.Union([
      t.Array(
        t.Object({
          control: t.String({ maxLength: 256 }),
          from_present: t.Boolean(),
          from_value: t.Optional(t.Unknown()),
          to_present: t.Boolean(),
          to_value: t.Optional(t.Unknown()),
        }),
        {
          maxItems: 256,
          description:
            'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
          writeOnly: true,
        },
      ),
      t.Null(),
    ]),
  ),
  params: t.Optional(
    t.Union([
      t.String({
        description:
          'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
      }),
      t.Null(),
    ]),
  ),
  query_context: t.Optional(
    t.Union([
      t.String({
        description:
          'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
      }),
      t.Null(),
    ]),
  ),
  query_context_generation: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
      }),
      t.Null(),
    ]),
  ),
  slice_name: t.Optional(
    t.Union([
      t.String({ minLength: 0, maxLength: 250, description: 'The name of the chart.' }),
      t.Null(),
    ]),
  ),
  tags: t.Optional(
    t.Array(
      t.Integer({ maximum: 9007199254740991, description: 'Tags to be associated with the chart' }),
    ),
  ),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  viewers: t.Optional(
    t.Array(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
          t.Object(
            {
              id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
              type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
            },
            { additionalProperties: false },
          ),
        ],
        { description: 'Subject IDs or explicit principal references that can view the chart.' },
      ),
    ),
  ),
  viz_type: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 250,
        example: ['bar', 'area', 'table'],
        description: 'The type of chart visualization used.',
      }),
      t.Null(),
    ]),
  ),
})

export const CssTemplateRestApiGetUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const CssTemplateRestApiGetUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const CssTemplateRestApiGetSchema = t.Object({
  changed_by: t.Optional(CssTemplateRestApiGetUserSchema),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(CssTemplateRestApiGetUser1Schema),
  css: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  template_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const CssTemplateRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const CssTemplateRestApiGetListUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const CssTemplateRestApiGetListSchema = t.Object({
  changed_by: t.Optional(CssTemplateRestApiGetListUserSchema),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(CssTemplateRestApiGetListUser1Schema),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  css: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  template_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const CssTemplateRestApiPostSchema = t.Object({
  css: t.Optional(t.Union([t.String(), t.Null()])),
  template_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const CssTemplateRestApiPutSchema = t.Object({
  css: t.Optional(t.Union([t.String(), t.Null()])),
  template_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const CurrentUserPutSchemaSchema = t.Object({
  current_password: t.Optional(
    t.String({
      description: "The current user's existing password; required when the account has one",
      writeOnly: true,
    }),
  ),
  first_name: t.Optional(
    t.String({ minLength: 1, maxLength: 64, description: "The current user's first name" }),
  ),
  last_name: t.Optional(
    t.String({ minLength: 1, maxLength: 64, description: "The current user's last name" }),
  ),
  password: t.Optional(
    t.String({
      description:
        "The current user's new password; requires current_password when the account already has one",
    }),
  ),
})

export const DashboardCacheScreenshotResponseSchemaSchema = t.Object({
  cache_key: t.Optional(t.String({ description: 'The cache key' })),
  dashboard_url: t.Optional(t.String({ description: 'The url to render the dashboard' })),
  image_url: t.Optional(t.String({ description: 'The url to fetch the screenshot' })),
  task_status: t.Optional(t.String({ description: 'The status of the async screenshot' })),
  task_timeout_seconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The client wait budget for the Pending and Computing task states',
    }),
  ),
  task_updated_at: t.Optional(
    t.String({ description: 'The timestamp of the last change in status' }),
  ),
})

export const DashboardChartCustomizationsConfigUpdateSchemaSchema = t.Object({
  deleted: t.Optional(t.Array(t.String())),
  modified: t.Optional(t.Array(t.Unknown())),
  reordered: t.Optional(t.Array(t.String())),
})

export const DashboardColorsConfigUpdateSchemaSchema = t.Object({
  color_namespace: t.Optional(t.Union([t.String(), t.Null()])),
  color_scheme: t.Optional(t.Union([t.String(), t.Null()])),
  color_scheme_domain: t.Optional(t.Array(t.String())),
  label_colors: t.Optional(t.Object({})),
  map_label_colors: t.Optional(t.Object({})),
  shared_label_colors: t.Optional(t.Array(t.String())),
})

export const DashboardCopySchemaSchema = t.Object({
  css: t.Optional(t.String({ description: 'Override CSS for the dashboard.' })),
  dashboard_title: t.Optional(
    t.Union([
      t.String({ minLength: 0, maxLength: 500, description: 'A title for the dashboard.' }),
      t.Null(),
    ]),
  ),
  duplicate_slices: t.Optional(
    t.Boolean({ description: 'Whether or not to also copy all charts on the dashboard' }),
  ),
  json_metadata: t.String({
    description:
      'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
  }),
  replace_metadata: t.Optional(
    t.Boolean({
      description:
        "Use json_metadata as the complete copy settings instead of merging with the source dashboard's settings. Defaults to false. Chart-specific settings are pruned and remapped in both modes.",
      default: false,
    }),
  ),
})

export const DatabaseSchema = t.Object({
  allow_multi_catalog: t.Optional(t.Boolean()),
  allows_cost_estimate: t.Optional(t.Boolean()),
  allows_subquery: t.Optional(t.Boolean()),
  allows_virtual_table_explore: t.Optional(t.Boolean()),
  backend: t.Optional(t.String()),
  disable_data_preview: t.Optional(t.Boolean()),
  disable_drill_to_detail: t.Optional(t.Boolean()),
  explore_database_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const DashboardDatasetSchemaSchema = t.Object({
  always_filter_main_dttm: t.Optional(t.Boolean()),
  cache_timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  chart_display_labels: t.Optional(
    t.Record(t.String(), t.Record(t.String(), t.String()), {
      description:
        'Display labels keyed by member chart ID, then by the raw column or metric ID that chart uses. Only charts the caller can access and labels configured for their saved dimensions and metrics are included; omitted for semantic views, when there are none, or when the caller has datasource access and already receives verbose_map.',
    }),
  ),
  column_formats: t.Optional(t.Object({})),
  column_names: t.Optional(t.Array(t.String())),
  column_types: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  columns: t.Optional(t.Array(t.Object({}))),
  currency_code_column: t.Optional(t.String()),
  database: t.Optional(DatabaseSchema),
  datasource_name: t.Optional(t.String()),
  default_endpoint: t.Optional(t.String()),
  edit_url: t.Optional(t.String()),
  editors: t.Optional(t.Array(SubjectResponseSchema)),
  fetch_values_predicate: t.Optional(t.String()),
  filter_select: t.Optional(t.Boolean()),
  filter_select_enabled: t.Optional(t.Boolean()),
  granularity_sqla: t.Optional(t.Array(t.Array(t.String()))),
  health_check_message: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_sqllab_view: t.Optional(t.Boolean()),
  main_dttm_col: t.Optional(t.String()),
  metadata_error: t.Optional(t.String({ description: 'Validation error for this dataset only.' })),
  metrics: t.Optional(t.Array(t.Object({}))),
  name: t.Optional(t.String()),
  normalize_columns: t.Optional(t.Boolean()),
  offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  order_by_choices: t.Optional(t.Array(t.Array(t.String()))),
  params: t.Optional(t.String()),
  parent: t.Optional(t.Object({})),
  partition_column: t.Optional(t.Union([t.String(), t.Null()])),
  partition_filter_mapping: t.Optional(t.Union([t.Object({}), t.Null()])),
  partition_mapped_column: t.Optional(t.Union([t.String(), t.Null()])),
  perm: t.Optional(t.String()),
  schema: t.Optional(t.String()),
  select_star: t.Optional(t.String()),
  semantic_view_features: t.Optional(t.Array(t.String())),
  sql: t.Optional(t.String()),
  supports_drill_to_detail: t.Optional(t.Boolean()),
  supports_samples: t.Optional(t.Boolean()),
  table_name: t.Optional(t.String()),
  template_params: t.Optional(t.String()),
  time_grain_sqla: t.Optional(t.Array(t.Array(t.String()))),
  type: t.Optional(t.String()),
  uid: t.Optional(t.String()),
  verbose_map: t.Optional(t.Record(t.String(), t.String())),
})

export const DashboardExportXlsxPostSchemaSchema = t.Object({
  active_data_mask: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description:
        'Live dashboard filter state keyed by native filter id, each carrying an extraFormData object.',
    }),
  ),
  mode: t.Optional(
    t.UnionEnum(['data', 'images'], {
      description:
        "Export mode: 'data' streams each chart's tabular result (default); 'images' embeds non-table charts as rendered images and keeps table charts tabular.",
      default: 'data',
    }),
  ),
})

export const DashboardExportXlsxResponseSchemaSchema = t.Object({
  job_id: t.Optional(t.String({ description: 'Correlation id for the async export task' })),
})

export const UserSchema = t.Object({
  first_name: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.Optional(t.String()),
})

export const Tag1Schema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum([1, 2, 3, 4], { default: undefined })),
})

export const ThemeSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  json_data: t.Optional(t.String()),
  theme_name: t.Optional(t.String()),
})

export const DashboardGetResponseSchemaSchema = t.Object({
  certification_details: t.Optional(t.String({ description: 'Details of the certification' })),
  certified_by: t.Optional(
    t.String({ description: 'Person or group that has certified this dashboard' }),
  ),
  changed_by: t.Optional(UserSchema),
  changed_by_name: t.Optional(t.String()),
  changed_on: t.Optional(t.Date()),
  changed_on_delta_humanized: t.Optional(t.String()),
  charts: t.Optional(
    t.Array(
      t.String({
        description: "The names of the dashboard's charts. Names are used for legacy reasons.",
      }),
    ),
  ),
  created_by: t.Optional(UserSchema),
  created_on_delta_humanized: t.Optional(t.String()),
  css: t.Optional(t.String({ description: 'Override CSS for the dashboard.' })),
  custom_tags: t.Optional(t.Array(Tag1Schema)),
  dashboard_title: t.Optional(t.String({ description: 'A title for the dashboard.' })),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  editors: t.Optional(t.Array(SubjectResponseSchema)),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_managed_externally: t.Optional(t.Union([t.Boolean(), t.Null()])),
  json_metadata: t.Optional(
    t.String({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    }),
  ),
  localized_title: t.ReadonlyOptional(
    t.Union([
      t.String({
        description:
          "The dashboard title resolved for the viewer's locale (read-only). Falls back to dashboard_title when no translation applies.",
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  position_json: t.Optional(
    t.String({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    }),
  ),
  published: t.Optional(t.Boolean()),
  slug: t.Optional(t.String()),
  tags: t.Optional(t.Array(Tag1Schema)),
  theme: t.Optional(t.Union([ThemeSchema, t.Null()])),
  thumbnail_url: t.Optional(t.Union([t.String(), t.Null()])),
  url: t.Optional(t.String()),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  viewers: t.Optional(t.Array(SubjectResponseSchema)),
})

export const DashboardNativeFiltersConfigUpdateSchemaSchema = t.Object({
  deleted: t.Optional(t.Array(t.String())),
  modified: t.Optional(t.Array(t.Unknown())),
  reordered: t.Optional(t.Array(t.String())),
})

export const DashboardPermalinkStateSchemaSchema = t.Object({
  activeTabs: t.Optional(
    t.Union([
      t.Array(t.Union([t.String(), t.Null()]), { description: 'Current active dashboard tabs' }),
      t.Null(),
    ]),
  ),
  anchor: t.Optional(
    t.Union([t.String({ description: 'Optional anchor link added to url hash' }), t.Null()]),
  ),
  chartStates: t.Optional(
    t.Union([
      t.Object(
        {},
        { description: 'Chart-level state for stateful tables (column order, sorting, filtering)' },
      ),
      t.Null(),
    ]),
  ),
  dataMask: t.Optional(
    t.Union([t.Object({}, { description: 'Data mask used for native filter state' }), t.Null()]),
  ),
  urlParams: t.Optional(
    t.Union([t.Array(t.Unknown(), { description: 'URL Parameters' }), t.Null()]),
  ),
})

export const DashboardRestApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DashboardRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const DashboardRestApiGetListUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const DashboardRestApiGetListSubjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const DashboardRestApiGetListTagSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  type: t.Optional(t.UnionEnum([1, 2, 3, 4], { default: undefined })),
})

export const DashboardRestApiGetListSubject1Schema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const DashboardRestApiGetListSchema = t.Object({
  certification_details: t.Optional(t.Union([t.String(), t.Null()])),
  certified_by: t.Optional(t.Union([t.String(), t.Null()])),
  changed_by: t.Optional(DashboardRestApiGetListUserSchema),
  changed_by_name: t.ReadonlyOptional(t.Unknown()),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  changed_on_utc: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(DashboardRestApiGetListUser1Schema),
  created_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  dashboard_title: t.Optional(t.Union([t.String({ maxLength: 500 }), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  editors: t.Optional(t.Array(DashboardRestApiGetListSubjectSchema)),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_managed_externally: t.Optional(t.Boolean()),
  localized_title: t.ReadonlyOptional(t.Unknown()),
  published: t.Optional(t.Union([t.Boolean(), t.Null()])),
  slug: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  status: t.ReadonlyOptional(t.Unknown()),
  tags: t.Optional(t.Array(DashboardRestApiGetListTagSchema)),
  url: t.ReadonlyOptional(t.Unknown()),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  viewers: t.Optional(t.Array(DashboardRestApiGetListSubject1Schema)),
})

export const DashboardRestApiPostSchema = t.Object({
  certification_details: t.Optional(
    t.Union([t.String({ description: 'Details of the certification' }), t.Null()]),
  ),
  certified_by: t.Optional(
    t.Union([
      t.String({ description: 'Person or group that has certified this dashboard' }),
      t.Null(),
    ]),
  ),
  css: t.Optional(t.String({ description: 'Override CSS for the dashboard.' })),
  dashboard_title: t.Optional(
    t.Union([
      t.String({ minLength: 0, maxLength: 500, description: 'A title for the dashboard.' }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'A description for the dashboard.' }), t.Null()]),
  ),
  editors: t.Optional(
    t.Array(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
          t.Object(
            {
              id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
              type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
            },
            { additionalProperties: false },
          ),
        ],
        {
          description: 'Subject IDs or explicit principal references that can alter the dashboard.',
        },
      ),
    ),
  ),
  external_url: t.Optional(t.Union([t.String(), t.Null()])),
  is_managed_externally: t.Optional(t.Union([t.Boolean(), t.Null()])),
  json_metadata: t.Optional(
    t.String({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    }),
  ),
  position_json: t.Optional(
    t.String({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    }),
  ),
  published: t.Optional(
    t.Boolean({
      description:
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
    }),
  ),
  slug: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'Unique identifying part for the web address of the dashboard.',
      }),
      t.Null(),
    ]),
  ),
  theme_id: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Theme ID for the dashboard' }),
      t.Null(),
    ]),
  ),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  viewers: t.Optional(
    t.Array(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
          t.Object(
            {
              id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
              type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
            },
            { additionalProperties: false },
          ),
        ],
        {
          description: 'Subject IDs or explicit principal references that can view the dashboard.',
        },
      ),
    ),
  ),
})

export const DashboardRestApiPutSchema = t.Object({
  certification_details: t.Optional(
    t.Union([t.String({ description: 'Details of the certification' }), t.Null()]),
  ),
  certified_by: t.Optional(
    t.Union([
      t.String({ description: 'Person or group that has certified this dashboard' }),
      t.Null(),
    ]),
  ),
  css: t.Optional(
    t.Union([t.String({ description: 'Override CSS for the dashboard.' }), t.Null()]),
  ),
  dashboard_title: t.Optional(
    t.Union([
      t.String({ minLength: 0, maxLength: 500, description: 'A title for the dashboard.' }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'A description for the dashboard.' }), t.Null()]),
  ),
  editors: t.Optional(
    t.Array(
      t.Union([
        t.Union(
          [
            t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
            t.Object(
              {
                id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
              },
              { additionalProperties: false },
            ),
          ],
          {
            description:
              'Subject IDs or explicit principal references that can alter the dashboard.',
          },
        ),
        t.Null(),
      ]),
    ),
  ),
  external_url: t.Optional(t.Union([t.String(), t.Null()])),
  is_managed_externally: t.Optional(t.Union([t.Boolean(), t.Null()])),
  json_metadata: t.Optional(
    t.Union([
      t.String({
        description:
          'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
      }),
      t.Null(),
    ]),
  ),
  position_json: t.Optional(
    t.Union([
      t.String({
        description:
          'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
      }),
      t.Null(),
    ]),
  ),
  published: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Determines whether or not this dashboard is visible in the list of all dashboards.',
      }),
      t.Null(),
    ]),
  ),
  slug: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 255,
        description: 'Unique identifying part for the web address of the dashboard.',
      }),
      t.Null(),
    ]),
  ),
  tags: t.Optional(
    t.Array(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Tags to be associated with the dashboard',
        }),
        t.Null(),
      ]),
    ),
  ),
  theme_id: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Theme ID for the dashboard' }),
      t.Null(),
    ]),
  ),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  viewers: t.Optional(
    t.Array(
      t.Union([
        t.Union(
          [
            t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
            t.Object(
              {
                id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
              },
              { additionalProperties: false },
            ),
          ],
          {
            description:
              'Subject IDs or explicit principal references that can view the dashboard.',
          },
        ),
        t.Null(),
      ]),
    ),
  ),
})

export const DashboardScreenshotPostSchemaSchema = t.Object({
  activeTabs: t.Optional(t.Array(t.String(), { description: 'A list representing active tabs.' })),
  anchor: t.Optional(t.String({ description: 'A string representing the anchor.' })),
  dataMask: t.Optional(
    t.Record(t.String(), t.Unknown(), { description: 'An object representing the data mask.' }),
  ),
  urlParams: t.Optional(
    t.Array(t.Unknown(), { description: 'A list of tuples, each containing two strings.' }),
  ),
})

export const Database1Schema = t.Object({ database_name: t.Optional(t.String()) })

export const EncryptedExtraExpirationSchema = t.Object({
  expired: t.Optional(t.Boolean({ description: 'Whether the stored JWT has expired' })),
  expires_at: t.Optional(
    t.Date({ description: 'When the stored JWT expires, from its exp claim, in UTC' }),
  ),
})

export const IdentifierQuoteSchema = t.Object({
  end: t.Optional(t.String({ description: 'Character that closes a quoted identifier' })),
  escape_by_doubling: t.Optional(
    t.Boolean({
      description:
        "Whether an embedded closing-quote character is escaped by doubling it (True) or with a backslash escape (False, e.g. BigQuery's GoogleSQL backtick identifiers)",
    }),
  ),
  start: t.Optional(t.String({ description: 'Character that opens a quoted identifier' })),
})

export const EngineInformationSchema = t.Object({
  disable_ssh_tunneling: t.Optional(
    t.Boolean({ description: 'SSH tunnel is not available to the database' }),
  ),
  encrypted_extra_expirations: t.Optional(
    t.Record(t.String(), EncryptedExtraExpirationSchema, {
      description:
        'On `/connection` only: JSONPath of each stored sensitive encrypted_extra field holding a JWT with an exp claim, and when it expires. The signature is not verified.',
    }),
  ),
  encrypted_extra_sensitive_fields: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        "JSONPath of each sensitive encrypted_extra field and its label. On the database GET and on `available`: the engine's declared patterns. On `/connection`: the fields present in the stored encrypted_extra.",
    }),
  ),
  identifier_quote: t.Optional(IdentifierQuoteSchema),
  oauth2_enabled: t.Optional(
    t.Boolean({ description: 'OAuth2 authentication is enabled on this connection' }),
  ),
  partition_value_transform_default: t.Optional(
    t.Union([
      t.String({
        description:
          'Default partition value transform the dataset editor offers, or null for none',
      }),
      t.Null(),
    ]),
  ),
  supports_dynamic_catalog: t.Optional(
    t.Boolean({ description: 'The database supports multiple catalogs in a single connection' }),
  ),
  supports_file_upload: t.Optional(
    t.Boolean({ description: 'Users can upload files to the database' }),
  ),
  supports_oauth2: t.Optional(t.Boolean({ description: 'The database supports OAuth2' })),
  supports_offset: t.Optional(
    t.Boolean({
      description:
        'The database supports OFFSET in SQL queries. Engines like Elasticsearch SQL return False.',
    }),
  ),
  supports_partition_filter_mapping: t.Optional(
    t.Boolean({
      description: "The dataset editor offers partition filter mapping on this database's datasets",
    }),
  ),
  supports_schemas: t.Optional(
    t.Boolean({ description: 'The database uses schemas to organize tables' }),
  ),
})

export const DatabaseSSHTunnelSchema = t.Object({
  id: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'SSH Tunnel ID (for updates)' }),
      t.Null(),
    ]),
  ),
  password: t.Optional(t.String({ writeOnly: true })),
  private_key: t.Optional(t.String({ writeOnly: true })),
  private_key_password: t.Optional(t.String({ writeOnly: true })),
  server_address: t.Optional(
    t.String({ pattern: '^[A-Za-z0-9._:\\-\\[\\]]+$', minLength: 1, maxLength: 256 }),
  ),
  server_host_key: t.Optional(
    t.Union([
      t.String({
        description:
          "Expected SSH server host key in authorized-key form (e.g. 'ssh-ed25519 AAAA...'). When set, the server's host key is verified against it before the tunnel is opened.",
      }),
      t.Null(),
    ]),
  ),
  server_port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  username: t.Optional(t.String()),
})

export const DatabaseConnectionSchemaSchema = t.Object({
  allow_ctas: t.Optional(t.Boolean({ description: 'Allow CREATE TABLE AS option in SQL Lab' })),
  allow_cvas: t.Optional(t.Boolean({ description: 'Allow CREATE VIEW AS option in SQL Lab' })),
  allow_dml: t.Optional(
    t.Boolean({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    }),
  ),
  allow_file_upload: t.Optional(
    t.Boolean({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    }),
  ),
  allow_run_async: t.Optional(
    t.Boolean({
      description:
        'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    }),
  ),
  backend: t.Optional(t.Union([t.String({ description: 'SQLAlchemy engine to use' }), t.Null()])),
  cache_timeout: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 9007199254740991,
        description:
          'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
      }),
      t.Null(),
    ]),
  ),
  configuration_method: t.Optional(
    t.String({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    }),
  ),
  database_name: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 250,
        description: 'A database name to identify this connection.',
      }),
      t.Null(),
    ]),
  ),
  driver: t.Optional(t.Union([t.String({ description: 'SQLAlchemy driver to use' }), t.Null()])),
  engine_information: t.Optional(EngineInformationSchema),
  expose_in_sqllab: t.Optional(t.Boolean({ description: 'Expose this database to SQLLab' })),
  extra: t.Optional(
    t.String({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    }),
  ),
  force_ctas_schema: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 250,
        description:
          'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
      }),
      t.Null(),
    ]),
  ),
  id: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Database ID (for updates)' }),
  ),
  impersonate_user: t.Optional(
    t.Boolean({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  is_managed_externally: t.Optional(t.Union([t.Boolean(), t.Null()])),
  masked_encrypted_extra: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      }),
      t.Null(),
    ]),
  ),
  parameters: t.Optional(
    t.Record(t.String(), t.Unknown(), { description: 'DB-specific parameters for configuration' }),
  ),
  parameters_schema: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        'JSONSchema for configuring the database by parameters instead of SQLAlchemy URI',
    }),
  ),
  server_cert: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      }),
      t.Null(),
    ]),
  ),
  sqlalchemy_uri: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 1024,
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    }),
  ),
  ssh_tunnel: t.Optional(t.Union([DatabaseSSHTunnelSchema, t.Null()])),
  uuid: t.Optional(t.String()),
})

export const DatabaseFunctionNamesResponseSchema = t.Object({
  function_names: t.Optional(t.Array(t.String())),
})

export const DatabaseOAuth2TokensDeleteSchemaSchema = t.Object({
  token_ids: t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
    minItems: 1,
    maxItems: 100,
  }),
})

export const DatabaseOAuth2TokensRestApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DatabaseOAuth2TokensRestApiGetListUserSchema = t.Object({
  email: t.String({ maxLength: 320 }),
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
  username: t.String({ maxLength: 128 }),
})

export const DatabaseOAuth2TokensRestApiGetListSchema = t.Object({
  access_token_expiration: t.Optional(t.Union([t.Date(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  user: DatabaseOAuth2TokensRestApiGetListUserSchema,
})

export const DatabaseOAuth2TokensRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DatabaseOAuth2TokensRestApiPutSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DatabaseRelatedChartSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  slice_name: t.Optional(t.String()),
  viz_type: t.Optional(t.String()),
})

export const DatabaseRelatedChartsSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Chart count' })),
  result: t.Optional(t.Array(DatabaseRelatedChartSchema, { description: 'A list of dashboards' })),
})

export const DatabaseRelatedDashboardSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  json_metadata: t.Optional(t.Object({})),
  slug: t.Optional(t.String()),
  title: t.Optional(t.String()),
})

export const DatabaseRelatedDashboardsSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Dashboard count' })),
  result: t.Optional(
    t.Array(DatabaseRelatedDashboardSchema, { description: 'A list of dashboards' }),
  ),
})

export const DatabaseRelatedDatasetSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  schema: t.Optional(t.String()),
  table_name: t.Optional(t.String()),
})

export const DatabaseRelatedDatasetsSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Dataset count' })),
  result: t.Optional(t.Array(DatabaseRelatedDatasetSchema, { description: 'A list of datasets' })),
})

export const DatabaseRelatedObjectsResponseSchema = t.Object({
  charts: t.Optional(DatabaseRelatedChartsSchema),
  dashboards: t.Optional(DatabaseRelatedDashboardsSchema),
  datasets: t.Optional(DatabaseRelatedDatasetsSchema),
})

export const DatabaseRestApiGetSchema = t.Object({
  allow_ctas: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_cvas: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_dml: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_file_upload: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_run_async: t.Optional(t.Union([t.Boolean(), t.Null()])),
  backend: t.ReadonlyOptional(t.Unknown()),
  cache_timeout: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  configuration_method: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  database_name: t.String({ maxLength: 250 }),
  driver: t.ReadonlyOptional(t.Unknown()),
  engine_information: t.ReadonlyOptional(t.Unknown()),
  expose_in_sqllab: t.Optional(t.Union([t.Boolean(), t.Null()])),
  force_ctas_schema: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  impersonate_user: t.Optional(t.Union([t.Boolean(), t.Null()])),
  is_managed_externally: t.Optional(t.Boolean()),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const DatabaseRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const DatabaseRestApiGetListUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const DatabaseRestApiGetListSchema = t.Object({
  allow_ctas: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_cvas: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_dml: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_file_upload: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_multi_catalog: t.ReadonlyOptional(t.Unknown()),
  allow_run_async: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allows_cost_estimate: t.ReadonlyOptional(t.Unknown()),
  allows_subquery: t.ReadonlyOptional(t.Unknown()),
  allows_virtual_table_explore: t.ReadonlyOptional(t.Unknown()),
  backend: t.ReadonlyOptional(t.Unknown()),
  changed_by: t.Optional(DatabaseRestApiGetListUserSchema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  configuration_method: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  created_by: t.Optional(DatabaseRestApiGetListUser1Schema),
  database_name: t.String({ maxLength: 250 }),
  disable_data_preview: t.ReadonlyOptional(t.Unknown()),
  disable_drill_to_detail: t.ReadonlyOptional(t.Unknown()),
  engine_information: t.ReadonlyOptional(t.Unknown()),
  explore_database_id: t.ReadonlyOptional(t.Unknown()),
  expose_in_sqllab: t.Optional(t.Union([t.Boolean(), t.Null()])),
  extra: t.Optional(t.Union([t.String(), t.Null()])),
  force_ctas_schema: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const DatabaseRestApiPostSchema = t.Object({
  allow_ctas: t.Optional(t.Boolean({ description: 'Allow CREATE TABLE AS option in SQL Lab' })),
  allow_cvas: t.Optional(t.Boolean({ description: 'Allow CREATE VIEW AS option in SQL Lab' })),
  allow_dml: t.Optional(
    t.Boolean({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    }),
  ),
  allow_file_upload: t.Optional(
    t.Boolean({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    }),
  ),
  allow_run_async: t.Optional(
    t.Boolean({
      description:
        'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    }),
  ),
  cache_timeout: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 9007199254740991,
        description:
          'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
      }),
      t.Null(),
    ]),
  ),
  configuration_method: t.Optional(
    t.UnionEnum(['sqlalchemy_form', 'dynamic_form'], {
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
      default: 'sqlalchemy_form',
    }),
  ),
  database_name: t.String({
    minLength: 1,
    maxLength: 250,
    description: 'A database name to identify this connection.',
  }),
  driver: t.Optional(t.Union([t.String({ description: 'SQLAlchemy driver to use' }), t.Null()])),
  engine: t.Optional(t.Union([t.String({ description: 'SQLAlchemy engine to use' }), t.Null()])),
  expose_in_sqllab: t.Optional(t.Boolean({ description: 'Expose this database to SQLLab' })),
  external_url: t.Optional(t.Union([t.String(), t.Null()])),
  extra: t.Optional(
    t.String({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    }),
  ),
  force_ctas_schema: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 250,
        description:
          'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
      }),
      t.Null(),
    ]),
  ),
  impersonate_user: t.Optional(
    t.Boolean({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  is_managed_externally: t.Optional(t.Union([t.Boolean(), t.Null()])),
  masked_encrypted_extra: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      }),
      t.Null(),
    ]),
  ),
  parameters: t.Optional(
    t.Record(t.String(), t.Unknown(), { description: 'DB-specific parameters for configuration' }),
  ),
  server_cert: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      }),
      t.Null(),
    ]),
  ),
  sqlalchemy_uri: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 1024,
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    }),
  ),
  ssh_tunnel: t.Optional(t.Union([DatabaseSSHTunnelSchema, t.Null()])),
  uuid: t.Optional(t.String()),
})

export const DatabaseRestApiPutSchema = t.Object({
  allow_ctas: t.Optional(t.Boolean({ description: 'Allow CREATE TABLE AS option in SQL Lab' })),
  allow_cvas: t.Optional(t.Boolean({ description: 'Allow CREATE VIEW AS option in SQL Lab' })),
  allow_dml: t.Optional(
    t.Boolean({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    }),
  ),
  allow_file_upload: t.Optional(
    t.Boolean({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    }),
  ),
  allow_run_async: t.Optional(
    t.Boolean({
      description:
        'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    }),
  ),
  cache_timeout: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 9007199254740991,
        description:
          'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
      }),
      t.Null(),
    ]),
  ),
  configuration_method: t.Optional(
    t.UnionEnum(['sqlalchemy_form', 'dynamic_form'], {
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
      default: 'sqlalchemy_form',
    }),
  ),
  database_name: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 250,
        description: 'A database name to identify this connection.',
      }),
      t.Null(),
    ]),
  ),
  driver: t.Optional(t.Union([t.String({ description: 'SQLAlchemy driver to use' }), t.Null()])),
  engine: t.Optional(t.Union([t.String({ description: 'SQLAlchemy engine to use' }), t.Null()])),
  expose_in_sqllab: t.Optional(t.Boolean({ description: 'Expose this database to SQLLab' })),
  external_url: t.Optional(t.Union([t.String(), t.Null()])),
  extra: t.Optional(
    t.String({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    }),
  ),
  force_ctas_schema: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 250,
        description:
          'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
      }),
      t.Null(),
    ]),
  ),
  impersonate_user: t.Optional(
    t.Boolean({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  is_managed_externally: t.Optional(t.Union([t.Boolean(), t.Null()])),
  masked_encrypted_extra: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      }),
      t.Null(),
    ]),
  ),
  parameters: t.Optional(
    t.Record(t.String(), t.Unknown(), { description: 'DB-specific parameters for configuration' }),
  ),
  server_cert: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      }),
      t.Null(),
    ]),
  ),
  sqlalchemy_uri: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 1024,
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    }),
  ),
  ssh_tunnel: t.Optional(t.Union([DatabaseSSHTunnelSchema, t.Null()])),
  uuid: t.Optional(t.String()),
})

export const DatabaseSSHTunnelValidationSchema = t.Object({
  id: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'SSH Tunnel ID (for updates)' }),
      t.Null(),
    ]),
  ),
  password: t.Optional(t.Union([t.String(), t.Null()])),
  private_key: t.Optional(t.Union([t.String(), t.Null()])),
  private_key_password: t.Optional(t.Union([t.String(), t.Null()])),
  server_address: t.Optional(t.Union([t.String(), t.Null()])),
  server_host_key: t.Optional(t.Union([t.String(), t.Null()])),
  server_port: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  username: t.Optional(t.Union([t.String(), t.Null()])),
})

export const DatabaseSchemaAccessForFileUploadResponseSchema = t.Object({
  schemas: t.Optional(
    t.Array(t.String(), {
      description: 'The list of schemas allowed for the database to upload information',
    }),
  ),
})

export const DatabaseTablesResponseSchema = t.Object({
  extra: t.Optional(t.Object({}, { description: 'Extra data used to specify column metadata' })),
  type: t.Optional(t.String({ description: 'table or view' })),
  value: t.Optional(t.String({ description: 'The table or view name' })),
})

export const DatabaseTestConnectionSchemaSchema = t.Object({
  configuration_method: t.Optional(
    t.UnionEnum(['sqlalchemy_form', 'dynamic_form'], {
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
      default: 'sqlalchemy_form',
    }),
  ),
  database_name: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 250,
        description: 'A database name to identify this connection.',
      }),
      t.Null(),
    ]),
  ),
  driver: t.Optional(t.Union([t.String({ description: 'SQLAlchemy driver to use' }), t.Null()])),
  engine: t.Optional(t.Union([t.String({ description: 'SQLAlchemy engine to use' }), t.Null()])),
  extra: t.Optional(
    t.String({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    }),
  ),
  impersonate_user: t.Optional(
    t.Boolean({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  masked_encrypted_extra: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      }),
      t.Null(),
    ]),
  ),
  parameters: t.Optional(
    t.Record(t.String(), t.Unknown(), { description: 'DB-specific parameters for configuration' }),
  ),
  server_cert: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      }),
      t.Null(),
    ]),
  ),
  sqlalchemy_uri: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 1024,
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    }),
  ),
  ssh_tunnel: t.Optional(t.Union([DatabaseSSHTunnelSchema, t.Null()])),
})

export const DatabaseValidateParametersSchemaSchema = t.Object({
  catalog: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description: 'Gsheets specific column for managing label to sheet urls',
    }),
  ),
  configuration_method: t.UnionEnum(['sqlalchemy_form', 'dynamic_form'], {
    description:
      'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    default: undefined,
  }),
  database_name: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 250,
        description: 'A database name to identify this connection.',
      }),
      t.Null(),
    ]),
  ),
  driver: t.Optional(t.Union([t.String({ description: 'SQLAlchemy driver to use' }), t.Null()])),
  engine: t.String({ description: 'SQLAlchemy engine to use' }),
  extra: t.Optional(
    t.String({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
    }),
  ),
  id: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Database ID (for updates)' }),
      t.Null(),
    ]),
  ),
  impersonate_user: t.Optional(
    t.Boolean({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  masked_encrypted_extra: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      }),
      t.Null(),
    ]),
  ),
  parameters: t.Optional(
    t.Record(t.String(), t.Unknown(), { description: 'DB-specific parameters for configuration' }),
  ),
  server_cert: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      }),
      t.Null(),
    ]),
  ),
  ssh_tunnel: t.Optional(t.Union([DatabaseSSHTunnelValidationSchema, t.Null()])),
})

export const RlsRoleSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Role ID.' })),
  name: t.Optional(t.String({ description: 'Role name.' })),
})

export const RlsFilterSchema = t.Object({
  clause: t.Optional(t.Union([t.String({ description: 'RLS filter clause.' }), t.Null()])),
  filter_type: t.Optional(t.Union([t.String({ description: 'RLS filter type.' }), t.Null()])),
  group_key: t.Optional(t.Union([t.String({ description: 'RLS filter group key.' }), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'RLS filter ID.' })),
  inherited: t.Optional(
    t.Boolean({
      description: 'If the filter is inherited from underlying physical tables.',
      default: false,
    }),
  ),
  name: t.Optional(t.String({ description: 'RLS filter name.' })),
  roles: t.Optional(
    t.Array(RlsRoleSchema, { description: 'Roles associated with the RLS filter.', default: [] }),
  ),
})

export const DatasetSchema = t.Object({
  cache_timeout: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Duration (in seconds) of the caching timeout for this dataset.',
    }),
  ),
  column_formats: t.Optional(t.Object({}, { description: 'Column formats.' })),
  columns: t.Optional(t.Array(t.Object({}), { description: 'Columns metadata.' })),
  database: t.Optional(t.Object({}, { description: 'Database associated with the dataset.' })),
  datasource_name: t.Optional(t.String({ description: 'Dataset name.' })),
  default_endpoint: t.Optional(t.String({ description: 'Default endpoint for the dataset.' })),
  description: t.Optional(t.String({ description: 'Dataset description.' })),
  edit_url: t.Optional(t.String({ description: 'The URL for editing the dataset.' })),
  editors: t.Optional(t.Array(SubjectResponseSchema, { description: 'List of editors' })),
  extra: t.Optional(
    t.Object({}, { description: 'JSON string containing extra configuration elements.' }),
  ),
  fetch_values_predicate: t.Optional(
    t.String({ description: 'Predicate used when fetching values from the dataset.' }),
  ),
  filter_select: t.Optional(t.Boolean({ description: 'SELECT filter applied to the dataset.' })),
  filter_select_enabled: t.Optional(t.Boolean({ description: 'If the SELECT filter is enabled.' })),
  granularity_sqla: t.Optional(
    t.Array(t.Array(t.Object({})), {
      description:
        'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
    }),
  ),
  health_check_message: t.Optional(t.String({ description: 'Health check message.' })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Dataset ID.' })),
  is_sqllab_view: t.Optional(t.Boolean({ description: 'If the dataset is a SQL Lab view.' })),
  main_dttm_col: t.Optional(t.String({ description: 'The main temporal column.' })),
  metrics: t.Optional(t.Array(t.Object({}), { description: 'Dataset metrics.' })),
  name: t.Optional(t.String({ description: 'Dataset name.' })),
  offset: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Dataset offset.' })),
  order_by_choices: t.Optional(
    t.Array(t.Array(t.String()), { description: 'List of order by columns.' }),
  ),
  params: t.Optional(t.Object({}, { description: 'Extra params for the dataset.' })),
  perm: t.Optional(t.String({ description: 'Permission expression.' })),
  rls_filters: t.Optional(
    t.Array(RlsFilterSchema, {
      description: 'Row-level security filters applied to this dataset.',
      default: [],
    }),
  ),
  schema: t.Optional(t.String({ description: 'Dataset schema.' })),
  select_star: t.Optional(t.String({ description: 'Select all clause.' })),
  sql: t.Optional(t.String({ description: 'A SQL statement that defines the dataset.' })),
  table_name: t.Optional(
    t.String({ description: 'The name of the table associated with the dataset.' }),
  ),
  template_params: t.Optional(t.Object({}, { description: 'Table template params.' })),
  time_grain_sqla: t.Optional(
    t.Array(t.Array(t.String()), {
      description: 'List of temporal granularities supported by the dataset.',
    }),
  ),
  type: t.Optional(t.String({ description: 'Dataset type.' })),
  uid: t.Optional(t.String({ description: 'Dataset unique identifier.' })),
  verbose_map: t.Optional(t.Object({}, { description: 'Mapping from raw name to verbose name.' })),
})

export const DatasetCacheWarmUpRequestSchemaSchema = t.Object({
  dashboard_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the dashboard to get filters for when warming cache',
    }),
  ),
  db_name: t.String({ description: 'The name of the database where the table is located' }),
  extra_filters: t.Optional(
    t.String({ description: 'Extra filters to apply when warming up cache' }),
  ),
  table_name: t.String({ description: 'The name of the table to warm up cache for' }),
})

export const DatasetCacheWarmUpResponseSingleSchema = t.Object({
  chart_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the chart the status belongs to',
    }),
  ),
  viz_error: t.Optional(
    t.String({ description: 'Error that occurred when warming cache for chart' }),
  ),
  viz_status: t.Optional(t.String({ description: 'Status of the underlying query for the viz' })),
})

export const DatasetCacheWarmUpResponseSchemaSchema = t.Object({
  result: t.Optional(
    t.Array(DatasetCacheWarmUpResponseSingleSchema, {
      description: "A list of each chart's warmup status and errors if any",
    }),
  ),
})

export const DatasetColumnsPutSchema = t.Object({
  advanced_data_type: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 255 }), t.Null()])),
  certification_details: t.Optional(t.Union([t.String(), t.Null()])),
  certified_by: t.Optional(t.Union([t.String(), t.Null()])),
  column_name: t.String({ minLength: 1, maxLength: 255 }),
  datetime_format: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 100 }), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  expression: t.Optional(t.Union([t.String(), t.Null()])),
  extra: t.Optional(t.Union([t.String(), t.Null()])),
  filterable: t.Optional(t.Boolean()),
  groupby: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_active: t.Optional(t.Union([t.Boolean(), t.Null()])),
  is_certified: t.Optional(t.Union([t.Boolean(), t.Null()])),
  is_dttm: t.Optional(t.Union([t.Boolean(), t.Null()])),
  partition_transform_is_monotonic: t.Optional(t.Union([t.Boolean(), t.Null()])),
  partition_value_transform: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 1024,
        description:
          "SQL expression containing a :value placeholder. Filters on this column are mirrored onto the dataset's partition column with the value passed through this transform.",
      }),
      t.Null(),
    ]),
  ),
  python_date_format: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 255 }), t.Null()])),
  type: t.Optional(t.Union([t.String(), t.Null()])),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  verbose_name: t.Optional(t.Union([t.String(), t.Null()])),
  warning_markdown: t.Optional(t.Union([t.String(), t.Null()])),
})

export const DatasetColumnsRestApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DatasetColumnsRestApiGetListSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DatasetColumnsRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DatasetColumnsRestApiPutSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DatasetDuplicateSchemaSchema = t.Object({
  base_model_id: t.Integer({ maximum: 9007199254740991 }),
  table_name: t.String({ minLength: 1, maxLength: 250 }),
})

export const DatasetMetricCurrencyPutSchema = t.Object({
  symbol: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  symbolPosition: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
})

export const DatasetMetricRestApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DatasetMetricRestApiGetListSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DatasetMetricRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DatasetMetricRestApiPutSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DatasetMetricsPutSchema = t.Object({
  certification_details: t.Optional(t.Union([t.String(), t.Null()])),
  certified_by: t.Optional(t.Union([t.String(), t.Null()])),
  currency: t.Optional(t.Union([DatasetMetricCurrencyPutSchema, t.Null()])),
  d3format: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 128 }), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  expression: t.String(),
  extra: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_certified: t.Optional(t.Union([t.Boolean(), t.Null()])),
  metric_name: t.String({ minLength: 1, maxLength: 255 }),
  metric_type: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 32 }), t.Null()])),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  verbose_name: t.Optional(t.Union([t.String(), t.Null()])),
  warning_markdown: t.Optional(t.Union([t.String(), t.Null()])),
  warning_text: t.Optional(t.Union([t.String(), t.Null()])),
})

export const DatasetPurgeImpactObjectSchema = t.Object({
  archived: t.Boolean(),
  name: t.String(),
  url: t.Union([t.String(), t.Null()]),
  uuid: t.String({ format: 'uuid' }),
})

export const DatasetPurgeImpactCollectionSchema = t.Object({
  count: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  restricted_count: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  result: t.Array(DatasetPurgeImpactObjectSchema),
})

export const DatasetPurgeImpactSchemaSchema = t.Object({
  charts: DatasetPurgeImpactCollectionSchema,
  dashboards: DatasetPurgeImpactCollectionSchema,
  impact_token: t.String(),
})

export const DatasetPurgeRequestSchemaSchema = t.Object({
  confirmed_impact_token: t.String({ minLength: 1 }),
})

export const DatasetRelatedChartSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  slice_name: t.Optional(t.String()),
  viz_type: t.Optional(t.String()),
})

export const DatasetRelatedChartsSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Chart count' })),
  restricted_count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Charts the current user cannot access' }),
  ),
  result: t.Optional(t.Array(DatasetRelatedChartSchema, { description: 'A list of dashboards' })),
})

export const DatasetRelatedDashboardSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  json_metadata: t.Optional(t.Object({})),
  slug: t.Optional(t.String()),
  title: t.Optional(t.String()),
})

export const DatasetRelatedDashboardsSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Dashboard count' })),
  restricted_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Dashboards the current user cannot access',
    }),
  ),
  result: t.Optional(
    t.Array(DatasetRelatedDashboardSchema, { description: 'A list of dashboards' }),
  ),
})

export const DatasetRelatedObjectsResponseSchema = t.Object({
  charts: t.Optional(DatasetRelatedChartsSchema),
  dashboards: t.Optional(DatasetRelatedDashboardsSchema),
})

export const DatasetRestApiGetUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const DatasetRestApiGetTableColumnSchema = t.Object({
  advanced_data_type: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  certification_details: t.ReadonlyOptional(t.Unknown()),
  certified_by: t.ReadonlyOptional(t.Unknown()),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  column_name: t.String({ maxLength: 255 }),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  expression: t.Optional(t.Union([t.String(), t.Null()])),
  extra: t.Optional(t.Union([t.String(), t.Null()])),
  filterable: t.Optional(t.Union([t.Boolean(), t.Null()])),
  groupby: t.Optional(t.Union([t.Boolean(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_active: t.Optional(t.Union([t.Boolean(), t.Null()])),
  is_certified: t.ReadonlyOptional(t.Unknown()),
  is_dttm: t.Optional(t.Union([t.Boolean(), t.Null()])),
  partition_transform_is_monotonic: t.Optional(t.Union([t.Boolean(), t.Null()])),
  partition_value_transform: t.Optional(t.Union([t.String(), t.Null()])),
  python_date_format: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  type: t.Optional(t.Union([t.String(), t.Null()])),
  type_generic: t.ReadonlyOptional(t.Unknown()),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  verbose_name: t.Optional(t.Union([t.String({ maxLength: 1024 }), t.Null()])),
  warning_markdown: t.ReadonlyOptional(t.Unknown()),
})

export const DatasetRestApiGetUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const DatasetRestApiGetDatabaseSchema = t.Object({
  allow_multi_catalog: t.ReadonlyOptional(t.Unknown()),
  backend: t.ReadonlyOptional(t.Unknown()),
  database_name: t.String({ maxLength: 250 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const DatasetRestApiGetSubjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const DatasetRestApiGetSqlMetricSchema = t.Object({
  certification_details: t.ReadonlyOptional(t.Unknown()),
  certified_by: t.ReadonlyOptional(t.Unknown()),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  currency: t.Optional(t.Unknown()),
  d3format: t.Optional(t.Union([t.String({ maxLength: 128 }), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  expression: t.String(),
  extra: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_certified: t.ReadonlyOptional(t.Unknown()),
  metric_name: t.String({ maxLength: 255 }),
  metric_type: t.Optional(t.Union([t.String({ maxLength: 32 }), t.Null()])),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  verbose_name: t.Optional(t.Union([t.String({ maxLength: 1024 }), t.Null()])),
  warning_markdown: t.ReadonlyOptional(t.Unknown()),
  warning_text: t.Optional(t.Union([t.String(), t.Null()])),
})

export const DatasetRestApiGetSchema = t.Object({
  always_filter_main_dttm: t.Optional(t.Union([t.Boolean(), t.Null()])),
  cache_timeout: t.ReadonlyOptional(t.Unknown()),
  catalog: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  changed_by: t.Optional(DatasetRestApiGetUser1Schema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  changed_on_humanized: t.ReadonlyOptional(t.Unknown()),
  column_formats: t.ReadonlyOptional(t.Unknown()),
  columns: t.Array(DatasetRestApiGetTableColumnSchema),
  created_by: t.Optional(DatasetRestApiGetUserSchema),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  created_on_humanized: t.ReadonlyOptional(t.Unknown()),
  currency_code_column: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  database: DatasetRestApiGetDatabaseSchema,
  datasource_name: t.ReadonlyOptional(t.Unknown()),
  datasource_type: t.ReadonlyOptional(t.Unknown()),
  default_endpoint: t.Optional(t.Union([t.String(), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  editors: t.Optional(t.Array(DatasetRestApiGetSubjectSchema)),
  extra: t.Optional(t.Union([t.String(), t.Null()])),
  fetch_values_predicate: t.Optional(t.Union([t.String(), t.Null()])),
  filter_select_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
  folders: t.Optional(t.Unknown()),
  granularity_sqla: t.ReadonlyOptional(t.Unknown()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_managed_externally: t.Optional(t.Boolean()),
  is_sqllab_view: t.Optional(t.Union([t.Boolean(), t.Null()])),
  kind: t.ReadonlyOptional(t.Unknown()),
  main_dttm_col: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  metrics: t.Array(DatasetRestApiGetSqlMetricSchema),
  name: t.ReadonlyOptional(t.Unknown()),
  normalize_columns: t.Optional(t.Union([t.Boolean(), t.Null()])),
  offset: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  order_by_choices: t.ReadonlyOptional(t.Unknown()),
  partition_column: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  partition_filter_mapping: t.ReadonlyOptional(t.Unknown()),
  partition_mapped_column: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  partition_value_transform_default: t.ReadonlyOptional(t.Unknown()),
  schema: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  select_star: t.ReadonlyOptional(t.Unknown()),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  supports_partition_filter_mapping: t.ReadonlyOptional(t.Unknown()),
  table_name: t.String({ maxLength: 250 }),
  template_params: t.Optional(t.Union([t.String(), t.Null()])),
  time_grain_sqla: t.ReadonlyOptional(t.Unknown()),
  uid: t.ReadonlyOptional(t.Unknown()),
  url: t.ReadonlyOptional(t.Unknown()),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  verbose_map: t.ReadonlyOptional(t.Unknown()),
})

export const DatasetRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const DatasetRestApiGetListDatabaseSchema = t.Object({
  database_name: t.String({ maxLength: 250 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const DatasetRestApiGetListSubjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const DatasetRestApiGetListSchema = t.Object({
  catalog: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  changed_by: t.Optional(DatasetRestApiGetListUserSchema),
  changed_by_name: t.ReadonlyOptional(t.Unknown()),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  changed_on_utc: t.ReadonlyOptional(t.Unknown()),
  database: DatasetRestApiGetListDatabaseSchema,
  datasource_type: t.ReadonlyOptional(t.Unknown()),
  default_endpoint: t.Optional(t.Union([t.String(), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  editors: t.Optional(t.Array(DatasetRestApiGetListSubjectSchema)),
  explore_url: t.ReadonlyOptional(t.Unknown()),
  extra: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  kind: t.ReadonlyOptional(t.Unknown()),
  schema: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  table_name: t.String({ maxLength: 250 }),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const DatasetRestApiPostSchema = t.Object({
  always_filter_main_dttm: t.Optional(t.Boolean({ default: false })),
  catalog: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 250 }), t.Null()])),
  currency_code_column: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 250 }), t.Null()])),
  database: t.Integer({ maximum: 9007199254740991 }),
  editors: t.Optional(
    t.Array(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
        t.Object(
          {
            id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
            type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
  ),
  external_url: t.Optional(t.Union([t.String(), t.Null()])),
  is_managed_externally: t.Optional(t.Union([t.Boolean(), t.Null()])),
  normalize_columns: t.Optional(t.Boolean({ default: false })),
  partition_column: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 250 }), t.Null()])),
  partition_mapped_column: t.Optional(
    t.Union([t.String({ minLength: 0, maxLength: 250 }), t.Null()]),
  ),
  schema: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 250 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  table_name: t.String({ minLength: 1, maxLength: 250 }),
  template_params: t.Optional(t.Union([t.String(), t.Null()])),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const FolderSchema = t.Recursive((Self) =>
  t.Object({
    children: t.Optional(t.Union([t.Array(Self), t.Null()])),
    description: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()])),
    name: t.Optional(t.String({ minLength: 1, maxLength: 250 })),
    type: t.Optional(t.UnionEnum(['metric', 'column', 'folder'], { default: undefined })),
    uuid: t.String({ format: 'uuid' }),
  }),
)

export const DatasetRestApiPutSchema = t.Object({
  always_filter_main_dttm: t.Optional(t.Boolean({ default: false })),
  cache_timeout: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  catalog: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 250 }), t.Null()])),
  columns: t.Optional(t.Array(DatasetColumnsPutSchema)),
  currency_code_column: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 250 }), t.Null()])),
  database_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  default_endpoint: t.Optional(t.Union([t.String(), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  editors: t.Optional(
    t.Array(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
        t.Object(
          {
            id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
            type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
  ),
  external_url: t.Optional(t.Union([t.String(), t.Null()])),
  extra: t.Optional(t.Union([t.String(), t.Null()])),
  fetch_values_predicate: t.Optional(
    t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()]),
  ),
  filter_select_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
  folders: t.Optional(t.Array(FolderSchema)),
  is_managed_externally: t.Optional(t.Union([t.Boolean(), t.Null()])),
  is_sqllab_view: t.Optional(t.Union([t.Boolean(), t.Null()])),
  main_dttm_col: t.Optional(t.Union([t.String(), t.Null()])),
  metrics: t.Optional(t.Array(DatasetMetricsPutSchema)),
  normalize_columns: t.Optional(t.Union([t.Boolean(), t.Null()])),
  offset: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  partition_column: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 250 }), t.Null()])),
  partition_mapped_column: t.Optional(
    t.Union([t.String({ minLength: 0, maxLength: 250 }), t.Null()]),
  ),
  schema: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  table_name: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 250 }), t.Null()])),
  template_params: t.Optional(t.Union([t.String(), t.Null()])),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const DatasourceQueryOrderSchema = t.Object({
  column: t.String({ description: 'Metric or dimension name to sort by.' }),
  descending: t.Optional(t.Boolean({ description: 'Sort this column descending.', default: true })),
})

export const DatasourceQuerySchemaSchema = t.Object({
  cache_timeout: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 9007199254740991,
        description: 'Seconds to cache for; -1 disables caching.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  dimensions: t.Optional(
    t.Array(t.Unknown(), { description: 'Dimension/column names to group by.' }),
  ),
  filters: t.Optional(
    t.Array(ChartDataFilterSchema, { description: 'Filters to apply, AND-ed together.' }),
  ),
  force: t.Optional(t.Boolean({ default: false })),
  limit: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 50000,
        description: 'Rows to return. Also clamped server-side by ROW_LIMIT.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  metrics: t.Optional(
    t.Array(t.Unknown(), {
      description:
        'Saved metric names, or ad-hoc metric objects (datasets only). See ChartDataAdhocMetricSchema.',
    }),
  ),
  offset: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Rows to skip, for pagination.',
      default: 0,
    }),
  ),
  order: t.Optional(
    t.Array(DatasourceQueryOrderSchema, {
      description: 'Ordering terms, applied in sequence. Each carries its own direction.',
    }),
  ),
  result_format: t.Optional(
    t.UnionEnum(['csv', 'json', 'xlsx', 'arrow'], {
      description: "'json' (default) or 'arrow' for an Arrow IPC stream.",
      default: 'json',
    }),
  ),
  semantic_selection_version: t.Optional(
    t.Union([
      t.String({
        description:
          'Identity version from datasource metadata, after selecting its current metric and dimension IDs. Never infer legacy IDs.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  time_column: t.Optional(
    t.Union([
      t.String({
        description:
          'Temporal column the time range applies to. Inferred from the datasource when omitted.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  time_grain: t.Optional(
    t.Union([
      t.String({ description: "ISO 8601 duration, e.g. 'P1D' or 'PT1H'.", default: null }),
      t.Null(),
    ]),
  ),
  time_range: t.Optional(
    t.Union([
      t.String({ description: "e.g. 'Last 30 days' or '2024-01-01 : 2024-12-31'.", default: null }),
      t.Null(),
    ]),
  ),
  use_cache: t.Optional(t.Boolean({ default: true })),
})

export const DistinctResultResponseSchema = t.Object({
  text: t.Optional(t.String({ description: 'The distinct item' })),
})

export const DistincResponseSchemaSchema = t.Object({
  count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The total number of distinct values' }),
  ),
  result: t.Optional(t.Array(DistinctResultResponseSchema)),
})

export const EmbeddedDashboardConfigSchema = t.Object({ allowed_domains: t.Array(t.String()) })

export const User1Schema = t.Object({
  first_name: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.Optional(t.String()),
  username: t.Optional(t.String()),
})

export const EmbeddedDashboardResponseSchemaSchema = t.Object({
  allowed_domains: t.Optional(t.Array(t.String())),
  changed_by: t.Optional(User1Schema),
  changed_on: t.Optional(t.Date()),
  dashboard_id: t.Optional(t.String()),
  uuid: t.Optional(t.String()),
})

export const EmbeddedDashboardRestApiGetSchema = t.Object({
  uuid: t.Optional(t.String({ format: 'uuid' })),
})

export const EmbeddedDashboardRestApiGetListSchema = t.Object({
  uuid: t.Optional(t.String({ format: 'uuid' })),
})

export const EmbeddedDashboardRestApiPostSchema = t.Object({
  uuid: t.Optional(t.String({ format: 'uuid' })),
})

export const EmbeddedDashboardRestApiPutSchema = t.Object({
  uuid: t.Optional(t.String({ format: 'uuid' })),
})

export const EncryptedExtraHintSchemaSchema = t.Object({
  expired: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Whether the stored JWT has expired; null when expires_at is null',
      }),
      t.Null(),
    ]),
  ),
  expires_at: t.Optional(
    t.Union([
      t.Date({
        description:
          'When the stored JWT expires, from its exp claim, in UTC; null when the value is not a JWT with an exp claim',
      }),
      t.Null(),
    ]),
  ),
  label: t.String({ description: 'Human readable name of the masked field' }),
  path: t.String({ description: 'JSONPath of the masked field' }),
  suffix: t.Optional(
    t.Union([
      t.String({
        description:
          'Last characters of the stored value (of the base64 body for a PEM key), null when the value is too short to reveal any',
      }),
      t.Null(),
    ]),
  ),
})

export const EncryptedExtraHintsResponseSchemaSchema = t.Object({
  result: t.Optional(t.Array(EncryptedExtraHintSchemaSchema)),
})

export const EstimateQueryCostSchemaSchema = t.Object({
  catalog: t.Optional(t.Union([t.String({ description: 'The database catalog' }), t.Null()])),
  database_id: t.Integer({ maximum: 9007199254740991, description: 'The database id' }),
  schema: t.Optional(t.Union([t.String({ description: 'The database schema' }), t.Null()])),
  sql: t.String({ description: 'The SQL query to estimate' }),
  template_params: t.Optional(t.Object({}, { description: 'The SQL query template params' })),
})

export const ExecutePayloadSchemaSchema = t.Object({
  catalog: t.Optional(t.Union([t.String(), t.Null()])),
  client_id: t.Optional(t.Union([t.String(), t.Null()])),
  ctas_method: t.Optional(t.Union([t.String(), t.Null()])),
  database_id: t.Integer({ maximum: 9007199254740991 }),
  expand_data: t.Optional(t.Union([t.Boolean(), t.Null()])),
  queryLimit: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  runAsync: t.Optional(t.Union([t.Boolean(), t.Null()])),
  schema: t.Optional(t.Union([t.String(), t.Null()])),
  select_as_cta: t.Optional(t.Union([t.Boolean(), t.Null()])),
  sql: t.String(),
  sql_editor_id: t.Optional(t.Union([t.String(), t.Null()])),
  tab: t.Optional(t.Union([t.String(), t.Null()])),
  templateParams: t.Optional(t.Union([t.String(), t.Null()])),
  tmp_table_name: t.Optional(
    t.Union([t.String({ pattern: '^([A-Za-z_][A-Za-z0-9_]*)?\\Z' }), t.Null()]),
  ),
})

export const SliceSchema = t.Object({
  cache_timeout: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Duration (in seconds) of the caching timeout for this chart.',
    }),
  ),
  certification_details: t.Optional(t.String({ description: 'Details of the certification.' })),
  certified_by: t.Optional(
    t.String({ description: 'Person or group that has certified this dashboard.' }),
  ),
  changed_on: t.Optional(t.Date({ description: 'Timestamp of the last modification.' })),
  changed_on_humanized: t.Optional(
    t.String({ description: 'Timestamp of the last modification in human readable form.' }),
  ),
  datasource: t.Optional(t.String({ description: 'Datasource identifier.' })),
  description: t.Optional(t.String({ description: 'Slice description.' })),
  description_markeddown: t.Optional(
    t.String({ description: 'Sanitized HTML version of the chart description.' }),
  ),
  edit_url: t.Optional(t.String({ description: 'The URL for editing the slice.' })),
  editors: t.Optional(t.Array(SubjectResponseSchema, { description: 'List of editors' })),
  form_data: t.Optional(t.Object({}, { description: 'Form data associated with the slice.' })),
  is_managed_externally: t.Optional(
    t.Boolean({ description: 'If the chart is managed outside externally.' }),
  ),
  localized_name: t.ReadonlyOptional(
    t.Union([
      t.String({
        description:
          "The slice name resolved for the viewer's locale (read-only). Falls back to slice_name when no translation applies.",
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  modified: t.Optional(t.String({ description: 'Last modification in human readable form.' })),
  query_context: t.Optional(
    t.Object({}, { description: 'The context associated with the query.' }),
  ),
  slice_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The slice ID.' })),
  slice_name: t.Optional(t.String({ description: 'The slice name.' })),
  slice_url: t.Optional(t.String({ description: 'The slice URL.' })),
})

export const ExploreContextSchemaSchema = t.Object({
  dataset: t.Optional(DatasetSchema),
  form_data: t.Optional(
    t.Object(
      {},
      { description: "Form data from the Explore controls used to form the chart's data query." },
    ),
  ),
  message: t.Optional(t.String({ description: 'Any message related to the processed request.' })),
  slice: t.Optional(SliceSchema),
})

export const ExplorePermalinkStateSchemaSchema = t.Object({
  chartState: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'Chart-level state for stateful tables (column filters, sorting, column order)',
        },
      ),
      t.Null(),
    ]),
  ),
  formData: t.Object({}, { description: 'Chart form data' }),
  urlParams: t.Optional(
    t.Union([t.Array(t.Unknown(), { description: 'URL Parameters' }), t.Null()]),
  ),
})

export const FormDataPostSchemaSchema = t.Object({
  chart_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The chart ID' })),
  datasource_id: t.Integer({ maximum: 9007199254740991, description: 'The datasource ID' }),
  datasource_type: t.UnionEnum(
    ['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'],
    { description: 'The datasource type', default: undefined },
  ),
  form_data: t.String({ description: 'Any type of JSON supported text.' }),
})

export const FormDataPutSchemaSchema = t.Object({
  chart_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The chart ID' })),
  datasource_id: t.Integer({ maximum: 9007199254740991, description: 'The datasource ID' }),
  datasource_type: t.UnionEnum(
    ['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'],
    { description: 'The datasource type', default: undefined },
  ),
  form_data: t.String({ description: 'Any type of JSON supported text.' }),
})

export const FormatQueryPayloadSchemaSchema = t.Object({
  database_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, description: 'The database id' }), t.Null()]),
  ),
  engine: t.Optional(t.Union([t.String(), t.Null()])),
  sql: t.String(),
  template_params: t.Optional(
    t.Union([t.String({ description: 'The SQL query template params as JSON string' }), t.Null()]),
  ),
})

export const GetFavStarIdsSchemaSchema = t.Object({
  result: t.Optional(
    t.Array(ChartFavStarResponseResultSchema, {
      description: 'A list of results for each corresponding chart in the request',
    }),
  ),
})

export const GetOrCreateDatasetSchemaSchema = t.Object({
  always_filter_main_dttm: t.Optional(t.Boolean({ default: false })),
  catalog: t.Optional(
    t.Union([
      t.String({ minLength: 0, maxLength: 250, description: 'The catalog the table belongs to' }),
      t.Null(),
    ]),
  ),
  database_id: t.Integer({
    maximum: 9007199254740991,
    description: 'ID of database table belongs to',
  }),
  normalize_columns: t.Optional(t.Boolean({ default: false })),
  schema: t.Optional(
    t.Union([
      t.String({ minLength: 0, maxLength: 250, description: 'The schema the table belongs to' }),
      t.Null(),
    ]),
  ),
  table_name: t.String({ description: 'Name of table' }),
  template_params: t.Optional(t.String({ description: 'Template params for the table' })),
})

export const GroupPostSchemaSchema = t.Object({
  description: t.Optional(
    t.Union([
      t.String({ minLength: 0, maxLength: 512, description: 'Group description' }),
      t.Null(),
    ]),
  ),
  label: t.Optional(
    t.Union([t.String({ minLength: 0, maxLength: 150, description: 'Group label' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, description: 'Group name' }),
  roles: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'Group roles' }),
  ),
  users: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'Group users' }),
  ),
})

export const GroupPutSchemaSchema = t.Object({
  description: t.Optional(
    t.Union([
      t.String({ minLength: 0, maxLength: 512, description: 'Group description' }),
      t.Null(),
    ]),
  ),
  label: t.Optional(
    t.Union([t.String({ minLength: 0, maxLength: 150, description: 'Group label' }), t.Null()]),
  ),
  name: t.Optional(t.String({ minLength: 1, maxLength: 100, description: 'Group name' })),
  roles: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'Group roles' }),
  ),
  users: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'Group users' }),
  ),
})

export const ResourceSchema = t.Object({ id: t.String(), type: t.Literal('dashboard') })

export const RlsRuleSchema = t.Object(
  { clause: t.String(), dataset: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })) },
  { additionalProperties: false },
)

export const User2Schema = t.Object({
  attributes: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  first_name: t.Optional(t.String()),
  last_name: t.Optional(t.String()),
  username: t.Optional(t.String()),
})

export const GuestTokenCreateSchema = t.Object({
  datasets: t.Optional(
    t.Union([
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'Optional allowlist of dataset IDs the guest may access. When omitted all datasets linked to the embedded dashboard are accessible, preserving the default behaviour.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  resources: t.Array(ResourceSchema),
  rls: t.Array(RlsRuleSchema),
  user: t.Optional(User2Schema),
})

export const LogRestApiGetUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
  username: t.String({ maxLength: 128 }),
})

export const LogRestApiGetSchema = t.Object({
  action: t.Optional(t.Union([t.String({ maxLength: 512 }), t.Null()])),
  canvas_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  dashboard_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  duration_ms: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  json: t.Optional(t.Union([t.String(), t.Null()])),
  referrer: t.Optional(t.Union([t.String({ maxLength: 1024 }), t.Null()])),
  slice_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  user: t.Optional(LogRestApiGetUserSchema),
  user_id: t.Optional(t.Unknown()),
})

export const LogRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
  username: t.String({ maxLength: 128 }),
})

export const LogRestApiGetListSchema = t.Object({
  action: t.Optional(t.Union([t.String({ maxLength: 512 }), t.Null()])),
  canvas_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  dashboard_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  duration_ms: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  json: t.Optional(t.Union([t.String(), t.Null()])),
  referrer: t.Optional(t.Union([t.String({ maxLength: 1024 }), t.Null()])),
  slice_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  user: t.Optional(LogRestApiGetListUserSchema),
  user_id: t.Optional(t.Unknown()),
})

export const LogRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const LogRestApiPutSchema = t.Object({
  action: t.Optional(t.Union([t.String({ maxLength: 512 }), t.Null()])),
  dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  json: t.Optional(t.Union([t.String(), t.Null()])),
  user: t.Optional(t.Unknown()),
})

export const PartitionMappingPreviewSchemaSchema = t.Object({
  is_monotonic: t.Optional(
    t.Boolean({
      description:
        'Whether the owner has declared the transform order-preserving. Range operators only mirror when they have.',
      default: false,
    }),
  ),
  mapped_column: t.String({
    minLength: 1,
    maxLength: 250,
    description: 'Column whose filters would be mirrored',
  }),
  operator: t.Optional(
    t.UnionEnum(['<', '<=', '==', '>', '>=', 'IN'], {
      description:
        'Filter operator being mirrored. Only operators the preview can construct are accepted: TEMPORAL_RANGE is mirrored by the query path as two bounds decomposed from a since/until pair, which this request has no way to express.',
      default: '==',
    }),
  ),
  partition_column: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 250,
        description:
          'Candidate partition column. The editor previews a mapping before it is saved, so this overrides the stored value; omitted, the stored one is used.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  sample_values: t.Array(t.String({ minLength: 1, maxLength: 250 }), {
    minItems: 1,
    maxItems: 50,
    description:
      'Values to evaluate the transform at. A comparison operator takes one; IN takes the whole list.',
  }),
  validation_partition_values: t.Optional(
    t.Union([
      t.Array(t.String({ pattern: '^-?[0-9]{1,19}$' }), {
        minItems: 1,
        maxItems: 3,
        description: 'One to three existing integer partition keys for explicit data validation',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  value_transform: t.Union([
    t.String({
      minLength: 1,
      maxLength: 1024,
      description: 'SQL expression containing a :value placeholder',
    }),
    t.Null(),
  ]),
})

export const PasswordRecoveryRequestSchemaSchema = t.Object({
  email: t.String({ format: 'email', minLength: 1, maxLength: 320 }),
})

export const PasswordRecoveryResetSchemaSchema = t.Object({
  password: t.String({ minLength: 1 }),
  token: t.String({ minLength: 1, maxLength: 256 }),
})

export const PermissionApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 100 }),
})

export const PermissionApiGetListSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 100 }),
})

export const PermissionApiPostSchema = t.Object({ name: t.String({ maxLength: 100 }) })

export const PermissionApiPutSchema = t.Object({ name: t.String({ maxLength: 100 }) })

export const QueryResultSchema = t.Object({
  changed_on: t.Optional(t.Date()),
  ctas: t.Optional(t.Boolean()),
  db: t.Optional(t.String()),
  dbId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  endDttm: t.Optional(t.Number()),
  errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
  executedSql: t.Optional(t.String()),
  extra: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  limitingFactor: t.Optional(t.String()),
  progress: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  queryId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  resultsKey: t.Optional(t.String()),
  rows: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  schema: t.Optional(t.String()),
  serverId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sql: t.Optional(t.String()),
  sqlEditorId: t.Optional(t.String()),
  startDttm: t.Optional(t.Number()),
  state: t.Optional(t.String()),
  tab: t.Optional(t.String()),
  tempSchema: t.Optional(t.Union([t.String(), t.Null()])),
  tempTable: t.Optional(t.Union([t.String(), t.Null()])),
  trackingUrl: t.Optional(t.Union([t.String(), t.Null()])),
  user: t.Optional(t.String()),
  userId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const QueryExecutionResponseSchemaSchema = t.Object({
  columns: t.Optional(t.Array(t.Object({}))),
  data: t.Optional(t.Array(t.Object({}))),
  expanded_columns: t.Optional(t.Array(t.Object({}))),
  query: t.Optional(QueryResultSchema),
  query_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  selected_columns: t.Optional(t.Array(t.Object({}))),
  status: t.Optional(t.String()),
})

export const QueryRestApiGetDatabaseSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const QueryRestApiGetSchema = t.Object({
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  client_id: t.String({ maxLength: 11 }),
  database: QueryRestApiGetDatabaseSchema,
  end_result_backend_time: t.Optional(t.Union([t.Number(), t.Null()])),
  end_time: t.Optional(t.Union([t.Number(), t.Null()])),
  error_message: t.Optional(t.Union([t.String(), t.Null()])),
  executed_sql: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  limit: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  progress: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  results_key: t.Optional(t.Union([t.String({ maxLength: 64 }), t.Null()])),
  rows: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  schema: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  select_as_cta: t.Optional(t.Union([t.Boolean(), t.Null()])),
  select_as_cta_used: t.Optional(t.Union([t.Boolean(), t.Null()])),
  select_sql: t.Optional(t.Union([t.String(), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  sql_editor_id: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  start_running_time: t.Optional(t.Union([t.Number(), t.Null()])),
  start_time: t.Optional(t.Union([t.Number(), t.Null()])),
  status: t.Optional(t.Union([t.String({ maxLength: 16 }), t.Null()])),
  tab_name: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  tmp_schema_name: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  tmp_table_name: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  tracking_url: t.ReadonlyOptional(t.Unknown()),
})

export const QueryRestApiGetListSchema = t.Object({
  changed_on: t.Optional(t.Date()),
  database: t.Optional(Database1Schema),
  end_time: t.Optional(t.Number()),
  executed_sql: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rows: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  schema: t.Optional(t.String()),
  sql: t.Optional(t.String()),
  sql_tables: t.ReadonlyOptional(t.Unknown()),
  start_running_time: t.Optional(t.Number()),
  start_time: t.Optional(t.Number()),
  status: t.Optional(t.String()),
  tab_name: t.Optional(t.String()),
  tmp_table_name: t.Optional(t.String()),
  tracking_url: t.Optional(t.String()),
  user: t.Optional(UserSchema),
})

export const QueryRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const QueryRestApiPutSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TablesSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  schema: t.Optional(t.String()),
  table_name: t.Optional(t.String()),
})

export const RLSRestApiGetSchema = t.Object({
  clause: t.Optional(t.String({ description: 'clause_description' })),
  description: t.Optional(t.String({ description: 'description_description' })),
  filter_type: t.Optional(
    t.UnionEnum(['Regular', 'Base'], {
      description: 'filter_type_description',
      default: undefined,
    }),
  ),
  group_key: t.Optional(t.String({ description: 'group_key_description' })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'id_description' })),
  name: t.Optional(t.String({ description: 'name_description' })),
  subjects: t.Optional(t.Array(SubjectResponseSchema)),
  tables: t.Optional(t.Array(TablesSchema)),
})

export const RLSRestApiGetListSchema = t.Object({
  changed_by: t.Optional(UserSchema),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  clause: t.Optional(t.String({ description: 'clause_description' })),
  description: t.Optional(t.String({ description: 'description_description' })),
  filter_type: t.Optional(
    t.UnionEnum(['Regular', 'Base'], {
      description: 'filter_type_description',
      default: undefined,
    }),
  ),
  group_key: t.Optional(t.String({ description: 'group_key_description' })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'id_description' })),
  name: t.Optional(t.String({ description: 'name_description' })),
  subjects: t.Optional(t.Array(SubjectResponseSchema)),
  tables: t.Optional(t.Array(TablesSchema)),
})

export const RLSRestApiPostSchema = t.Object({
  clause: t.String({ description: 'clause_description' }),
  description: t.Optional(
    t.Union([t.String({ description: 'description_description' }), t.Null()]),
  ),
  filter_type: t.UnionEnum(['Regular', 'Base'], {
    description: 'filter_type_description',
    default: undefined,
  }),
  group_key: t.Optional(t.Union([t.String({ description: 'group_key_description' }), t.Null()])),
  name: t.String({ minLength: 1, maxLength: 255, description: 'name_description' }),
  subjects: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description:
        'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
    }),
  ),
  tables: t.Array(t.Integer({ maximum: 9007199254740991 }), {
    minItems: 1,
    description: 'tables_description',
  }),
})

export const RLSRestApiPutSchema = t.Object({
  clause: t.Optional(t.String({ description: 'clause_description' })),
  description: t.Optional(
    t.Union([t.String({ description: 'description_description' }), t.Null()]),
  ),
  filter_type: t.Optional(
    t.UnionEnum(['Regular', 'Base'], {
      description: 'filter_type_description',
      default: undefined,
    }),
  ),
  group_key: t.Optional(t.Union([t.String({ description: 'group_key_description' }), t.Null()])),
  name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'name_description' })),
  subjects: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description:
        'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
    }),
  ),
  tables: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      minItems: 1,
      description: 'tables_description',
    }),
  ),
})

export const RecentActivitySchema = t.Object({
  action: t.Optional(t.String({ description: 'Action taken describing type of activity' })),
  item_title: t.Optional(t.String({ description: 'Title of item' })),
  item_type: t.Optional(t.String({ description: 'Type of item, e.g. slice or dashboard' })),
  item_url: t.Optional(t.String({ description: 'URL to item' })),
  time: t.Optional(t.Number({ description: 'Time of activity, in epoch milliseconds' })),
  time_delta_humanized: t.Optional(
    t.String({ description: 'Human-readable description of how long ago activity took place.' }),
  ),
})

export const RecentActivityResponseSchemaSchema = t.Object({
  result: t.Optional(
    t.Array(RecentActivitySchema, { description: 'A list of recent activity objects' }),
  ),
})

export const RecentActivitySchemaSchema = t.Object({
  action: t.Optional(t.String({ description: 'Action taken describing type of activity' })),
  item_title: t.Optional(t.String({ description: 'Title of item' })),
  item_type: t.Optional(t.String({ description: 'Type of item, e.g. slice or dashboard' })),
  item_url: t.Optional(t.String({ description: 'URL to item' })),
  time: t.Optional(t.Number({ description: 'Time of activity, in epoch milliseconds' })),
  time_delta_humanized: t.Optional(
    t.String({ description: 'Human-readable description of how long ago activity took place.' }),
  ),
})

export const RelatedResultResponseSchema = t.Object({
  extra: t.Optional(t.Object({}, { description: 'The extra metadata for related item' })),
  text: t.Optional(t.String({ description: 'The related item string representation' })),
  value: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The related item identifier' }),
  ),
})

export const RelatedResponseSchemaSchema = t.Object({
  count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The total number of related values' }),
  ),
  result: t.Optional(t.Array(RelatedResultResponseSchema)),
})

export const ReportConfigImpactedSchemaSchema = t.Object({
  detail: t.Optional(t.String({ description: 'The offending e-mail address or crontab' })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  reason: t.Optional(t.String({ description: "Either 'recipient' or 'frequency'" })),
  type: t.Optional(t.String()),
})

export const ReportConfigurationSchemaSchema = t.Object({
  alert_minimum_interval: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 3600,
        description:
          'Minimum interval between alert executions, in seconds. Values below 120 do not restrict schedules. Falls back to ALERT_MINIMUM_INTERVAL only before this setting has been saved.',
      }),
      t.Null(),
    ]),
  ),
  alerts_attach_reports: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Whether alerts deliver their attachment (screenshot, PDF, CSV or XLSX). When disabled, alerts only send the message and link. Falls back to the FF until a row has first been saved.',
      }),
      t.Null(),
    ]),
  ),
  allowed_email_domains: t.Optional(
    t.Union([
      t.Array(t.String(), {
        example: ['example.com', 'superset.com'],
        description: 'E-mail domains accepted as recipients. An empty list allows any domain.',
      }),
      t.Null(),
    ]),
  ),
  date_format_in_email_subject: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Render strftime date placeholders in email subjects. Falls back to the DATE_FORMAT_IN_EMAIL_SUBJECT FF until first saved.',
      }),
      t.Null(),
    ]),
  ),
  limit_recipients_to_users: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'When enabled, only e-mail addresses of existing active users are accepted as recipients.',
      }),
      t.Null(),
    ]),
  ),
  report_minimum_interval: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 3600,
        description:
          'Minimum interval between report executions, in seconds. Values below 120 do not restrict schedules. Falls back to REPORT_MINIMUM_INTERVAL only before this setting has been saved.',
      }),
      t.Null(),
    ]),
  ),
})

export const ReportExecutionLogRestApiGetSchema = t.Object({
  end_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  error_message: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  scheduled_dttm: t.Date(),
  start_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  state: t.String({ maxLength: 50 }),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  value: t.Optional(t.Union([t.Number(), t.Null()])),
  value_row_json: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ReportExecutionLogRestApiGetListSchema = t.Object({
  end_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  error_message: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  scheduled_dttm: t.Date(),
  start_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  state: t.String({ maxLength: 50 }),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  value: t.Optional(t.Union([t.Number(), t.Null()])),
  value_row_json: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ReportExecutionLogRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ReportExecutionLogRestApiPutSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ReportRecipientConfigJSONSchema = t.Object({
  bccTarget: t.Optional(t.String()),
  ccTarget: t.Optional(t.String()),
  target: t.Optional(t.String()),
})

export const ReportRecipientSchema = t.Object({
  recipient_config_json: t.Optional(ReportRecipientConfigJSONSchema),
  type: t.UnionEnum(['Email', 'Slack', 'SlackV2', 'Webhook', 'Teams'], {
    description: 'The recipient type, check spec for valid options',
    default: undefined,
  }),
})

export const ReportScheduleRestApiGetSliceSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  slice_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  viz_type: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const ReportScheduleRestApiGetDashboardSchema = t.Object({
  dashboard_title: t.Optional(t.Union([t.String({ maxLength: 500 }), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ReportScheduleRestApiGetDatabaseSchema = t.Object({
  database_name: t.String({ maxLength: 250 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ReportScheduleRestApiGetSubjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const ReportScheduleRestApiGetReportRecipientsSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  recipient_config_json: t.Optional(t.Union([t.String(), t.Null()])),
  type: t.String({ maxLength: 50 }),
})

export const ReportScheduleRestApiGetUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const ReportScheduleRestApiGetUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const ReportScheduleRestApiGetSchema = t.Object({
  active: t.Optional(t.Union([t.Boolean(), t.Null()])),
  chart: t.Optional(ReportScheduleRestApiGetSliceSchema),
  context_markdown: t.Optional(t.Union([t.String(), t.Null()])),
  creation_method: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  crontab: t.String({ maxLength: 1000 }),
  custom_width: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  dashboard: t.Optional(ReportScheduleRestApiGetDashboardSchema),
  database: t.Optional(ReportScheduleRestApiGetDatabaseSchema),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  editors: t.Optional(t.Array(ReportScheduleRestApiGetSubjectSchema)),
  email_subject: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  extra: t.ReadonlyOptional(t.Unknown()),
  force_screenshot: t.Optional(t.Union([t.Boolean(), t.Null()])),
  grace_period: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  include_cta: t.Optional(t.Union([t.Boolean(), t.Null()])),
  last_eval_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  last_state: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()])),
  last_value: t.Optional(t.Union([t.Number(), t.Null()])),
  last_value_row_json: t.Optional(t.Union([t.String(), t.Null()])),
  log_retention: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  name: t.String({ maxLength: 150 }),
  recipients: t.Array(ReportScheduleRestApiGetReportRecipientsSchema),
  report_format: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()])),
  retry_max_attempts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  retry_notify_owners: t.Optional(t.Boolean()),
  retry_notify_recipients: t.Optional(t.Boolean()),
  retry_on_failure: t.Optional(t.Boolean()),
  run_alert_query_as: t.Optional(ReportScheduleRestApiGetUserSchema),
  run_alert_query_as_type: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()])),
  run_as: t.Optional(ReportScheduleRestApiGetUser1Schema),
  run_as_type: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()])),
  send_failed_reports: t.Optional(t.Boolean()),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  timezone: t.Optional(t.String({ maxLength: 100 })),
  type: t.String({ maxLength: 50 }),
  validator_config_json: t.Optional(t.Union([t.String(), t.Null()])),
  validator_type: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  working_timeout: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const ReportScheduleRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const ReportScheduleRestApiGetListUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const ReportScheduleRestApiGetListSubjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const ReportScheduleRestApiGetListReportRecipientsSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  type: t.String({ maxLength: 50 }),
})

export const ReportScheduleRestApiGetListUser2Schema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ReportScheduleRestApiGetListSchema = t.Object({
  active: t.Optional(t.Union([t.Boolean(), t.Null()])),
  changed_by: t.Optional(ReportScheduleRestApiGetListUserSchema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  chart_id: t.Optional(t.Unknown()),
  created_by: t.Optional(ReportScheduleRestApiGetListUser1Schema),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  creation_method: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  crontab: t.String({ maxLength: 1000 }),
  crontab_humanized: t.ReadonlyOptional(t.Unknown()),
  dashboard_id: t.Optional(t.Unknown()),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  editors: t.Optional(t.Array(ReportScheduleRestApiGetListSubjectSchema)),
  extra: t.ReadonlyOptional(t.Unknown()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_eval_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  last_state: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()])),
  name: t.String({ maxLength: 150 }),
  recipients: t.Array(ReportScheduleRestApiGetListReportRecipientsSchema),
  report_format: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()])),
  retry_max_attempts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  retry_notify_owners: t.Optional(t.Boolean()),
  retry_notify_recipients: t.Optional(t.Boolean()),
  retry_on_failure: t.Optional(t.Boolean()),
  run_as: t.Optional(ReportScheduleRestApiGetListUser2Schema),
  run_as_type: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()])),
  send_failed_reports: t.Optional(t.Boolean()),
  timezone: t.Optional(t.String({ maxLength: 100 })),
  type: t.String({ maxLength: 50 }),
})

export const ValidatorConfigJSONSchema = t.Object({
  op: t.Optional(
    t.UnionEnum(['<', '<=', '>', '>=', '==', '!='], {
      description: 'The operation to compare with a threshold to apply to the SQL output\n',
      default: undefined,
    }),
  ),
  threshold: t.Optional(t.Number()),
})

export const ReportScheduleRestApiPostSchema = t.Object({
  active: t.Optional(t.Boolean()),
  chart: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  context_markdown: t.Optional(
    t.Union([t.String({ description: 'Markdown description' }), t.Null()]),
  ),
  creation_method: t.Optional(
    t.UnionEnum(['charts', 'dashboards', 'alerts_reports'], {
      description:
        'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
      default: undefined,
    }),
  ),
  crontab: t.String({
    minLength: 1,
    maxLength: 1000,
    example: '*/5 * * * *',
    description:
      'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
  }),
  custom_width: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description: 'Custom width of the screenshot in pixels',
      }),
      t.Null(),
    ]),
  ),
  dashboard: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  database: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  description: t.Optional(
    t.Union([
      t.String({
        example: 'Daily sales dashboard to marketing',
        description: 'Use a nice description to give context to this Alert/Report',
      }),
      t.Null(),
    ]),
  ),
  editors: t.Optional(
    t.Array(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
          t.Object(
            {
              id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
              type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
            },
            { additionalProperties: false },
          ),
        ],
        { description: 'Subject IDs or explicit principal references that can alter the report.' },
      ),
    ),
  ),
  email_subject: t.Optional(
    t.Union([
      t.String({
        example: '[Report]  Report name: Dashboard or chart name',
        description: 'The report schedule subject line',
      }),
      t.Null(),
    ]),
  ),
  extra: t.Optional(t.Object({})),
  force_screenshot: t.Optional(t.Boolean()),
  grace_period: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 14400,
      description:
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
    }),
  ),
  include_cta: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
      }),
      t.Null(),
    ]),
  ),
  log_retention: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 90,
      description: 'How long to keep the logs around for this report (in days)',
    }),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 150,
    example: 'Daily dashboard email',
    description: 'The report schedule name.',
  }),
  recipients: t.Optional(t.Array(ReportRecipientSchema)),
  report_format: t.Optional(
    t.UnionEnum(['PDF', 'PNG', 'CSV', 'XLSX', 'TEXT', 'NONE'], {
      description:
        'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
      default: undefined,
    }),
  ),
  retry_max_attempts: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 10,
      example: 3,
      description: 'Maximum number of retry attempts (1–10)',
      default: 3,
    }),
  ),
  retry_notify_owners: t.Optional(
    t.Boolean({ description: 'Notify report owners on each retry attempt', default: true }),
  ),
  retry_notify_recipients: t.Optional(
    t.Boolean({ description: 'Notify report recipients on each retry attempt', default: false }),
  ),
  retry_on_failure: t.Optional(
    t.Boolean({ description: 'Enable automatic retries on report failure', default: false }),
  ),
  run_alert_query_as: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
      }),
      t.Null(),
    ]),
  ),
  run_alert_query_as_type: t.Optional(
    t.Union([
      t.Union([t.Literal('fixed_user'), t.Null()], {
        description: 'Alert query executor type; null inherits run_as.',
      }),
      t.Null(),
    ]),
  ),
  run_as: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
      }),
      t.Null(),
    ]),
  ),
  run_as_type: t.Optional(
    t.Union([
      t.Union([t.Literal('fixed_user'), t.Null()], {
        description: 'Explicit executor type; fixed_user requires run_as.',
      }),
      t.Null(),
    ]),
  ),
  send_failed_reports: t.Optional(
    t.Boolean({
      description: 'Send the failed report to all recipients after retries are exhausted',
      default: false,
    }),
  ),
  sql: t.Optional(
    t.String({
      example: 'SELECT value FROM time_series_table',
      description:
        'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
    }),
  ),
  timezone: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        description: 'A timezone string that represents the location of the timezone.',
        default: undefined,
      },
    ),
  ),
  type: t.UnionEnum(['Alert', 'Report'], {
    description: 'The report schedule type',
    default: undefined,
  }),
  validator_config_json: t.Optional(ValidatorConfigJSONSchema),
  validator_type: t.Optional(
    t.UnionEnum(['not null', 'operator'], {
      description:
        'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
      default: undefined,
    }),
  ),
  working_timeout: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 3600,
      description:
        "If an alert is staled at a working state, how long until it's state is reset to error",
    }),
  ),
})

export const ReportScheduleRestApiPutSchema = t.Object({
  active: t.Optional(t.Boolean()),
  chart: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  context_markdown: t.Optional(
    t.Union([t.String({ description: 'Markdown description' }), t.Null()]),
  ),
  creation_method: t.Optional(
    t.Union([
      t.Union(
        [t.Literal('charts'), t.Literal('dashboards'), t.Literal('alerts_reports'), t.Null()],
        {
          description:
            'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
        },
      ),
      t.Null(),
    ]),
  ),
  crontab: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 1000,
      description:
        'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
    }),
  ),
  custom_width: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description: 'Custom width of the screenshot in pixels',
      }),
      t.Null(),
    ]),
  ),
  dashboard: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  database: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  description: t.Optional(
    t.Union([
      t.String({
        example: 'Daily sales dashboard to marketing',
        description: 'Use a nice description to give context to this Alert/Report',
      }),
      t.Null(),
    ]),
  ),
  editors: t.Optional(
    t.Array(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991, description: 'Subject ID, not a user ID.' }),
          t.Object(
            {
              id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
              type: t.UnionEnum(['user', 'role', 'group', 'subject'], { default: undefined }),
            },
            { additionalProperties: false },
          ),
        ],
        { description: 'Subject IDs or explicit principal references that can alter the report.' },
      ),
    ),
  ),
  email_subject: t.Optional(
    t.Union([
      t.String({
        example: '[Report]  Report name: Dashboard or chart name',
        description: 'The report schedule subject line',
      }),
      t.Null(),
    ]),
  ),
  extra: t.Optional(t.Object({})),
  force_screenshot: t.Optional(t.Boolean()),
  grace_period: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 14400,
      description:
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
    }),
  ),
  include_cta: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
      }),
      t.Null(),
    ]),
  ),
  log_retention: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 90,
      description: 'How long to keep the logs around for this report (in days)',
    }),
  ),
  name: t.Optional(
    t.String({ minLength: 1, maxLength: 150, description: 'The report schedule name.' }),
  ),
  recipients: t.Optional(t.Array(ReportRecipientSchema)),
  report_format: t.Optional(
    t.UnionEnum(['PDF', 'PNG', 'CSV', 'XLSX', 'TEXT', 'NONE'], {
      description:
        'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
      default: undefined,
    }),
  ),
  retry_max_attempts: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 10,
      example: 3,
      description: 'Maximum number of retry attempts (1–10)',
    }),
  ),
  retry_notify_owners: t.Optional(
    t.Boolean({ description: 'Notify report owners on each retry attempt' }),
  ),
  retry_notify_recipients: t.Optional(
    t.Boolean({ description: 'Notify report recipients on each retry attempt' }),
  ),
  retry_on_failure: t.Optional(
    t.Boolean({ description: 'Enable automatic retries on report failure' }),
  ),
  run_alert_query_as: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
      }),
      t.Null(),
    ]),
  ),
  run_alert_query_as_type: t.Optional(
    t.Union([
      t.Union([t.Literal('fixed_user'), t.Null()], {
        description: 'Alert query executor type; null inherits run_as.',
      }),
      t.Null(),
    ]),
  ),
  run_as: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
      }),
      t.Null(),
    ]),
  ),
  run_as_type: t.Optional(
    t.Union([
      t.Union([t.Literal('fixed_user'), t.Null()], {
        description: 'Explicit executor type; fixed_user requires run_as.',
      }),
      t.Null(),
    ]),
  ),
  send_failed_reports: t.Optional(
    t.Boolean({
      description: 'Send the failed report to all recipients after retries are exhausted',
    }),
  ),
  sql: t.Optional(
    t.Union([
      t.String({
        example: 'SELECT value FROM time_series_table',
        description:
          'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
      }),
      t.Null(),
    ]),
  ),
  timezone: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        description: 'A timezone string that represents the location of the timezone.',
        default: undefined,
      },
    ),
  ),
  type: t.Optional(
    t.UnionEnum(['Alert', 'Report'], {
      description: 'The report schedule type',
      default: undefined,
    }),
  ),
  validator_config_json: t.Optional(ValidatorConfigJSONSchema),
  validator_type: t.Optional(
    t.Union([
      t.Union([t.Literal('not null'), t.Literal('operator'), t.Null()], {
        description:
          'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
      }),
      t.Null(),
    ]),
  ),
  working_timeout: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 3600,
        description:
          "If an alert is staled at a working state, how long until it's state is reset to error",
      }),
      t.Null(),
    ]),
  ),
})

export const RoleGroupPutSchemaSchema = t.Object({
  group_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
    description: 'List of group ids',
  }),
})

export const RolePermissionListSchemaSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  permission_name: t.Optional(t.String()),
  view_menu_name: t.Optional(t.String()),
})

export const RolePermissionPostSchemaSchema = t.Object({
  permission_view_menu_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
    description: 'List of permission view menu id',
  }),
})

export const RoleResponseSchemaSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  permission_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  user_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const RoleUserPutSchemaSchema = t.Object({
  user_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'List of user ids' }),
})

export const RolesResponseSchemaSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  result: t.Optional(t.Array(RoleResponseSchemaSchema)),
})

export const SQLLabBootstrapDatabaseSchema = t.Object({
  allow_ctas: t.Optional(t.Boolean()),
  allow_cvas: t.Optional(t.Boolean()),
  allow_dml: t.Optional(t.Boolean()),
  allow_file_upload: t.Optional(t.Boolean()),
  allow_multi_catalog: t.Optional(t.Boolean()),
  allow_run_async: t.Optional(t.Boolean()),
  allows_cost_estimate: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allows_subquery: t.Optional(t.Boolean()),
  allows_virtual_table_explore: t.Optional(t.Boolean()),
  backend: t.Optional(t.String({ description: 'The database backend' })),
  database_name: t.Optional(t.String({ description: 'The database name' })),
  disable_data_preview: t.Optional(t.Boolean()),
  disable_drill_to_detail: t.Optional(t.Boolean()),
  engine_information: t.Optional(EngineInformationSchema),
  expose_in_sqllab: t.Optional(t.Boolean()),
  force_ctas_schema: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The database id' })),
})

export const TableSchema = t.Object({
  database_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  expanded: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  schema: t.Optional(t.String()),
  tab_state_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  table: t.Optional(t.String()),
})

export const TabStateSchema = t.Object({
  active: t.Optional(t.Boolean()),
  autorun: t.Optional(t.Boolean()),
  database_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  extra_json: t.Optional(t.Object({})),
  hide_left_bar: t.Optional(t.Boolean()),
  id: t.Optional(t.String()),
  label: t.Optional(t.String()),
  latest_query: t.Optional(QueryResultSchema),
  query_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  saved_query: t.Optional(t.Union([t.Object({}), t.Null()])),
  schema: t.Optional(t.String()),
  sql: t.Optional(t.String()),
  table_schemas: t.Optional(t.Array(TableSchema)),
  user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SQLLabBootstrapSchemaSchema = t.Object({
  active_tab: t.Optional(TabStateSchema),
  databases: t.Optional(t.Record(t.String(), SQLLabBootstrapDatabaseSchema)),
  queries: t.Optional(t.Record(t.String(), QueryResultSchema)),
  tab_state_ids: t.Optional(t.Array(t.String())),
})

export const SavedQueryRestApiGetUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const SavedQueryRestApiGetUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const SavedQueryRestApiGetDatabaseSchema = t.Object({
  database_name: t.String({ maxLength: 250 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SavedQueryRestApiGetSchema = t.Object({
  catalog: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  changed_by: t.Optional(SavedQueryRestApiGetUserSchema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(SavedQueryRestApiGetUser1Schema),
  database: t.Optional(SavedQueryRestApiGetDatabaseSchema),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  schema: t.Optional(t.Union([t.String({ maxLength: 128 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  sql_tables: t.ReadonlyOptional(t.Unknown()),
  template_parameters: t.Optional(t.Union([t.String(), t.Null()])),
})

export const SavedQueryRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const SavedQueryRestApiGetListUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const SavedQueryRestApiGetListDatabaseSchema = t.Object({
  database_name: t.String({ maxLength: 250 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SavedQueryRestApiGetListTagSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  type: t.Optional(t.UnionEnum([1, 2, 3, 4], { default: undefined })),
})

export const SavedQueryRestApiGetListSchema = t.Object({
  catalog: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  changed_by: t.Optional(SavedQueryRestApiGetListUserSchema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(SavedQueryRestApiGetListUser1Schema),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  database: t.Optional(SavedQueryRestApiGetListDatabaseSchema),
  db_id: t.Optional(t.Unknown()),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  extra: t.ReadonlyOptional(t.Unknown()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  last_run_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  rows: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  schema: t.Optional(t.Union([t.String({ maxLength: 128 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  sql_tables: t.ReadonlyOptional(t.Unknown()),
  tags: t.Optional(t.Array(SavedQueryRestApiGetListTagSchema)),
})

export const SavedQueryRestApiPostSchema = t.Object({
  catalog: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  db_id: t.Optional(t.Unknown()),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  extra_json: t.Optional(t.Union([t.String(), t.Null()])),
  label: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  schema: t.Optional(t.Union([t.String({ maxLength: 128 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  template_parameters: t.Optional(t.Union([t.String(), t.Null()])),
})

export const SavedQueryRestApiPutSchema = t.Object({
  catalog: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  db_id: t.Optional(t.Unknown()),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  extra_json: t.Optional(t.Union([t.String(), t.Null()])),
  label: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  schema: t.Optional(t.Union([t.String({ maxLength: 128 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  template_parameters: t.Optional(t.Union([t.String(), t.Null()])),
})

export const SchemasResponseSchemaSchema = t.Object({
  result: t.Optional(t.Array(t.String({ description: 'A database schema name' }))),
})

export const SelectStarResponseSchemaSchema = t.Object({
  result: t.Optional(t.String({ description: 'SQL select star' })),
})

export const SemanticViewRestApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SemanticViewRestApiGetListSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SemanticViewRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SemanticViewRestApiPutSchema = t.Object({
  cache_timeout: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
})

export const SqlLabPermalinkSchemaSchema = t.Object({
  autorun: t.Optional(t.Boolean()),
  catalog: t.Optional(
    t.Union([t.String({ description: 'The catalog name of the query' }), t.Null()]),
  ),
  dbId: t.Integer({ maximum: 9007199254740991, description: 'The id of the database' }),
  name: t.String({ description: 'The label of the editor tab' }),
  schema: t.Optional(
    t.Union([t.String({ description: 'The schema name of the query' }), t.Null()]),
  ),
  sql: t.String({ description: 'SQL query text' }),
  templateParams: t.Optional(
    t.Union([
      t.String({ description: 'stringfied JSON string for template parameters' }),
      t.Null(),
    ]),
  ),
})

export const StopQuerySchemaSchema = t.Object({ client_id: t.String() })

export const SubjectRestApiGetUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const SubjectRestApiGetGroupSchema = t.Object({
  description: t.Optional(t.Union([t.String({ maxLength: 512 }), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.Optional(t.Union([t.String({ maxLength: 150 }), t.Null()])),
  name: t.String({ maxLength: 100 }),
})

export const SubjectRestApiGetRoleSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 64 }),
})

export const SubjectRestApiGetUserSchema = t.Object({
  active: t.Optional(t.Union([t.Boolean(), t.Null()])),
  email: t.String({ maxLength: 320 }),
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
  username: t.String({ maxLength: 128 }),
})

export const SubjectRestApiGetSchema = t.Object({
  active: t.Optional(t.Union([t.Boolean(), t.Null()])),
  changed_by: t.Optional(SubjectRestApiGetUser1Schema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  extra_search: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  group: t.Optional(SubjectRestApiGetGroupSchema),
  group_id: t.Optional(t.Unknown()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  img: t.ReadonlyOptional(t.Unknown()),
  label: t.String({ maxLength: 255 }),
  role: t.Optional(SubjectRestApiGetRoleSchema),
  role_id: t.Optional(t.Unknown()),
  secondary_label: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  type: t.Integer({ maximum: 9007199254740991 }),
  user: t.Optional(SubjectRestApiGetUserSchema),
  user_id: t.Optional(t.Unknown()),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const SubjectRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const SubjectRestApiGetListSchema = t.Object({
  active: t.Optional(t.Union([t.Boolean(), t.Null()])),
  changed_by: t.Optional(SubjectRestApiGetListUserSchema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  extra_search: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  group_id: t.Optional(t.Unknown()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  img: t.ReadonlyOptional(t.Unknown()),
  label: t.String({ maxLength: 255 }),
  role_id: t.Optional(t.Unknown()),
  secondary_label: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  type: t.Integer({ maximum: 9007199254740991 }),
  user_id: t.Optional(t.Unknown()),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const SubjectRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SubjectRestApiPutSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SupersetGroupApiGetRoleSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 64 }),
})

export const SupersetGroupApiGetUserSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  username: t.String({ maxLength: 128 }),
})

export const SupersetGroupApiGetSchema = t.Object({
  description: t.Optional(t.Union([t.String({ maxLength: 512 }), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.Optional(t.Union([t.String({ maxLength: 150 }), t.Null()])),
  name: t.String({ maxLength: 100 }),
  roles: t.Optional(t.Array(SupersetGroupApiGetRoleSchema)),
  users: t.Optional(t.Array(SupersetGroupApiGetUserSchema)),
})

export const SupersetGroupApiGetListRoleSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 64 }),
})

export const SupersetGroupApiGetListUserSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  username: t.String({ maxLength: 128 }),
})

export const SupersetGroupApiGetListSchema = t.Object({
  description: t.Optional(t.Union([t.String({ maxLength: 512 }), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.Optional(t.Union([t.String({ maxLength: 150 }), t.Null()])),
  name: t.String({ maxLength: 100 }),
  roles: t.Optional(t.Array(SupersetGroupApiGetListRoleSchema)),
  users: t.Optional(t.Array(SupersetGroupApiGetListUserSchema)),
})

export const SupersetGroupApiPostSchema = t.Object({
  description: t.Optional(
    t.Union([
      t.String({ minLength: 0, maxLength: 512, description: 'Group description' }),
      t.Null(),
    ]),
  ),
  label: t.Optional(
    t.Union([t.String({ minLength: 0, maxLength: 150, description: 'Group label' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, description: 'Group name' }),
  roles: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'Group roles' }),
  ),
  users: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'Group users' }),
  ),
})

export const SupersetGroupApiPutSchema = t.Object({
  description: t.Optional(
    t.Union([
      t.String({ minLength: 0, maxLength: 512, description: 'Group description' }),
      t.Null(),
    ]),
  ),
  label: t.Optional(
    t.Union([t.String({ minLength: 0, maxLength: 150, description: 'Group label' }), t.Null()]),
  ),
  name: t.Optional(t.String({ minLength: 1, maxLength: 100, description: 'Group name' })),
  roles: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'Group roles' }),
  ),
  users: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'Group users' }),
  ),
})

export const SupersetPermissionViewMenuApiGetPermissionSchema = t.Object({
  name: t.String({ maxLength: 100 }),
})

export const SupersetPermissionViewMenuApiGetViewMenuSchema = t.Object({
  name: t.String({ maxLength: 250 }),
})

export const SupersetPermissionViewMenuApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  permission: SupersetPermissionViewMenuApiGetPermissionSchema,
  view_menu: SupersetPermissionViewMenuApiGetViewMenuSchema,
})

export const SupersetPermissionViewMenuApiGetListPermissionSchema = t.Object({
  name: t.String({ maxLength: 100 }),
})

export const SupersetPermissionViewMenuApiGetListViewMenuSchema = t.Object({
  name: t.String({ maxLength: 250 }),
})

export const SupersetPermissionViewMenuApiGetListSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  permission: SupersetPermissionViewMenuApiGetListPermissionSchema,
  view_menu: SupersetPermissionViewMenuApiGetListViewMenuSchema,
})

export const SupersetPermissionViewMenuApiPostSchema = t.Object({
  permission_id: t.Optional(t.Unknown()),
  view_menu_id: t.Optional(t.Unknown()),
})

export const SupersetPermissionViewMenuApiPutSchema = t.Object({
  permission_id: t.Optional(t.Unknown()),
  view_menu_id: t.Optional(t.Unknown()),
})

export const SupersetRoleApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 64 }),
})

export const SupersetRoleApiGetListSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 64 }),
})

export const SupersetRoleApiPostSchema = t.Object({ name: t.String({ maxLength: 64 }) })

export const SupersetRoleApiPutSchema = t.Object({ name: t.String({ maxLength: 64 }) })

export const SupersetUserApiGetUser1Schema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SupersetUserApiGetUserSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SupersetUserApiGetGroupSchema = t.Object({
  description: t.Optional(t.Union([t.String({ maxLength: 512 }), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.Optional(t.Union([t.String({ maxLength: 150 }), t.Null()])),
  name: t.String({ maxLength: 100 }),
})

export const SupersetUserApiGetRoleSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 64 }),
})

export const SupersetUserApiGetSchema = t.Object({
  active: t.Optional(t.Union([t.Boolean(), t.Null()])),
  changed_by: t.Optional(SupersetUserApiGetUser1Schema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  created_by: t.Optional(SupersetUserApiGetUserSchema),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  email: t.String({ maxLength: 320 }),
  fail_login_count: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  first_name: t.String({ maxLength: 64 }),
  groups: t.Optional(t.Array(SupersetUserApiGetGroupSchema)),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_login: t.Optional(t.Union([t.Date(), t.Null()])),
  last_name: t.String({ maxLength: 64 }),
  login_count: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  roles: t.Optional(t.Array(SupersetUserApiGetRoleSchema)),
  username: t.String({ maxLength: 128 }),
})

export const SupersetUserApiGetListUser1Schema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SupersetUserApiGetListUserSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SupersetUserApiGetListGroupSchema = t.Object({
  description: t.Optional(t.Union([t.String({ maxLength: 512 }), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.Optional(t.Union([t.String({ maxLength: 150 }), t.Null()])),
  name: t.String({ maxLength: 100 }),
})

export const SupersetUserApiGetListRoleSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 64 }),
})

export const SupersetUserApiGetListSchema = t.Object({
  active: t.Optional(t.Union([t.Boolean(), t.Null()])),
  changed_by: t.Optional(SupersetUserApiGetListUser1Schema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  created_by: t.Optional(SupersetUserApiGetListUserSchema),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  email: t.String({ maxLength: 320 }),
  fail_login_count: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  first_name: t.String({ maxLength: 64 }),
  groups: t.Optional(t.Array(SupersetUserApiGetListGroupSchema)),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_login: t.Optional(t.Union([t.Date(), t.Null()])),
  last_name: t.String({ maxLength: 64 }),
  login_count: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  roles: t.Optional(t.Array(SupersetUserApiGetListRoleSchema)),
  username: t.String({ maxLength: 128 }),
})

export const SupersetUserApiPostSchema = t.Object({
  active: t.Optional(
    t.Boolean({
      description: "Is user active?It's not a good policy to remove a user, just make it inactive",
    }),
  ),
  email: t.String({ description: "The user's email" }),
  first_name: t.String({ description: "The user's first name" }),
  groups: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { description: "The user's roles" }),
  ),
  last_name: t.String({ description: "The user's last name" }),
  password: t.String({ description: "The user's password for authentication" }),
  roles: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { description: "The user's roles" }),
  ),
  username: t.String({ minLength: 1, maxLength: 250, description: "The user's username" }),
})

export const SupersetUserApiPutSchema = t.Object({
  active: t.Optional(
    t.Boolean({
      description: "Is user active?It's not a good policy to remove a user, just make it inactive",
    }),
  ),
  email: t.Optional(t.String({ description: "The user's email" })),
  first_name: t.Optional(t.String({ description: "The user's first name" })),
  groups: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { description: "The user's roles" }),
  ),
  last_name: t.Optional(t.String({ description: "The user's last name" })),
  password: t.Optional(t.String({ description: "The user's password for authentication" })),
  roles: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { description: "The user's roles" }),
  ),
  username: t.Optional(
    t.String({ minLength: 1, maxLength: 250, description: "The user's username" }),
  ),
})

export const TabSchema = t.Recursive((Self) =>
  t.Object({
    children: t.Optional(t.Array(Self)),
    parents: t.Optional(t.Array(t.String())),
    title: t.Optional(t.String()),
    value: t.Optional(t.String()),
  }),
)

export const TableExtraMetadataResponseSchemaSchema = t.Object({
  clustering: t.Optional(t.Object({})),
  metadata: t.Optional(t.Object({})),
  partitions: t.Optional(t.Object({})),
})

export const TableMetadataColumnsResponseSchema = t.Object({
  duplicates_constraint: t.Optional(t.String()),
  keys: t.Optional(t.Array(t.String(), { description: '' })),
  longType: t.Optional(t.String({ description: 'The actual backend long type for the column' })),
  name: t.Optional(t.String({ description: 'The column name' })),
  type: t.Optional(t.String({ description: 'The column type' })),
})

export const TableMetadataOptionsResponseSchema = t.Object({
  deferrable: t.Optional(t.Boolean()),
  initially: t.Optional(t.Boolean()),
  match: t.Optional(t.Boolean()),
  ondelete: t.Optional(t.Boolean()),
  onupdate: t.Optional(t.Boolean()),
})

export const TableMetadataForeignKeysIndexesResponseSchema = t.Object({
  column_names: t.Optional(
    t.Array(
      t.String({ description: 'A list of column names that compose the foreign key or  index' }),
    ),
  ),
  name: t.Optional(t.String({ description: 'The name of the foreign key or index' })),
  options: t.Optional(TableMetadataOptionsResponseSchema),
  referred_columns: t.Optional(t.Array(t.String())),
  referred_schema: t.Optional(t.String()),
  referred_table: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const TableMetadataPrimaryKeyResponseSchema = t.Object({
  column_names: t.Optional(
    t.Array(t.String({ description: 'A list of column names that compose the primary key' })),
  ),
  name: t.Optional(t.String({ description: 'The primary key index name' })),
  type: t.Optional(t.String()),
})

export const TableMetadataResponseSchemaSchema = t.Object({
  columns: t.Optional(
    t.Array(TableMetadataColumnsResponseSchema, {
      description: 'A list of columns and their metadata',
    }),
  ),
  foreignKeys: t.Optional(
    t.Array(TableMetadataForeignKeysIndexesResponseSchema, {
      description: 'A list of foreign keys and their metadata',
    }),
  ),
  indexes: t.Optional(
    t.Array(TableMetadataForeignKeysIndexesResponseSchema, {
      description: 'A list of indexes and their metadata',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the table' })),
  primaryKey: t.Optional(TableMetadataPrimaryKeyResponseSchema),
  selectStar: t.Optional(t.String({ description: 'SQL select star' })),
})

export const TabsPayloadSchemaSchema = t.Object({
  all_tabs: t.Optional(t.Record(t.String(), t.String())),
  tab_tree: t.Optional(t.Array(TabSchema)),
})

export const TagGetResponseSchemaSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const TagObjectSchema = t.Object({
  description: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.String({ minLength: 1 })),
  objects_to_tag: t.Optional(t.Array(t.Unknown(), { description: 'Objects to tag' })),
})

export const TagPostBulkResponseObjectSchema = t.Object({
  objects_skipped: t.Optional(t.Array(t.Unknown(), { description: 'Objects to tag' })),
  objects_tagged: t.Optional(t.Array(t.Unknown(), { description: 'Objects to tag' })),
})

export const TagPostBulkResponseSchemaSchema = t.Object({
  result: t.Optional(TagPostBulkResponseObjectSchema),
})

export const TagPostBulkSchemaSchema = t.Object({ tags: t.Optional(t.Array(TagObjectSchema)) })

export const TagRestApiGetUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const TagRestApiGetUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const TagRestApiGetSchema = t.Object({
  changed_by: t.Optional(TagRestApiGetUserSchema),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(TagRestApiGetUser1Schema),
  created_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  type: t.Optional(t.UnionEnum([1, 2, 3, 4], { default: undefined })),
})

export const TagRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const TagRestApiGetListUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const TagRestApiGetListSchema = t.Object({
  changed_by: t.Optional(TagRestApiGetListUserSchema),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(TagRestApiGetListUser1Schema),
  created_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  type: t.Optional(t.UnionEnum([1, 2, 3, 4], { default: undefined })),
})

export const TagRestApiPostSchema = t.Object({
  description: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.String({ minLength: 1 })),
  objects_to_tag: t.Optional(t.Array(t.Unknown(), { description: 'Objects to tag' })),
})

export const TagRestApiPutSchema = t.Object({
  description: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.String({ minLength: 1 })),
  objects_to_tag: t.Optional(t.Array(t.Unknown(), { description: 'Objects to tag' })),
})

export const TaggedObjectEntityResponseSchemaSchema = t.Object({
  changed_on: t.Optional(t.Date()),
  created_by: t.Optional(UserSchema),
  creator: t.Optional(t.String()),
  editors: t.Optional(t.Array(SubjectResponseSchema)),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  tags: t.Optional(t.Array(TagGetResponseSchemaSchema)),
  type: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const TemporaryCachePostSchemaSchema = t.Object({
  value: t.String({ description: 'Any type of JSON supported text.' }),
})

export const TemporaryCachePutSchemaSchema = t.Object({
  value: t.String({ description: 'Any type of JSON supported text.' }),
})

export const ThemeRestApiGetUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const ThemeRestApiGetUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const ThemeRestApiGetSubjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const ThemeRestApiGetSchema = t.Object({
  changed_by: t.Optional(ThemeRestApiGetUserSchema),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(ThemeRestApiGetUser1Schema),
  editors: t.Optional(t.Array(ThemeRestApiGetSubjectSchema)),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_system: t.Optional(t.Boolean()),
  is_system_dark: t.Optional(t.Boolean()),
  is_system_default: t.Optional(t.Boolean()),
  json_data: t.Optional(t.Union([t.String(), t.Null()])),
  theme_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const ThemeRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const ThemeRestApiGetListUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const ThemeRestApiGetListSubjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const ThemeRestApiGetListSchema = t.Object({
  changed_by: t.Optional(ThemeRestApiGetListUserSchema),
  changed_by_name: t.ReadonlyOptional(t.Unknown()),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(ThemeRestApiGetListUser1Schema),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  editors: t.Optional(t.Array(ThemeRestApiGetListSubjectSchema)),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_system: t.Optional(t.Boolean()),
  is_system_dark: t.Optional(t.Boolean()),
  is_system_default: t.Optional(t.Boolean()),
  json_data: t.Optional(t.Union([t.String(), t.Null()])),
  theme_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const ThemeRestApiPostSchema = t.Object({
  editors: t.Optional(
    t.Array(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
      }),
    ),
  ),
  json_data: t.String(),
  theme_name: t.String(),
})

export const ThemeRestApiPutSchema = t.Object({
  editors: t.Optional(
    t.Array(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
      }),
    ),
  ),
  json_data: t.String(),
  theme_name: t.String(),
})

export const UploadFileMetadataItemSchema = t.Object({
  column_names: t.Optional(
    t.Array(t.String(), { description: 'A list of columns names in the sheet' }),
  ),
  sheet_name: t.Optional(t.String({ description: 'The name of the sheet' })),
})

export const UploadFileMetadataSchema = t.Object({
  items: t.Optional(t.Array(UploadFileMetadataItemSchema)),
})

export const UploadFileMetadataPostSchemaSchema = t.Object({
  delimiter: t.Optional(
    t.String({
      description:
        'The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
    }),
  ),
  file: t.File({ description: 'The file to upload' }),
  header_row: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Row containing the headers to use as column names(0 is first line of data). Leave empty if there is no header row.',
    }),
  ),
  type: t.UnionEnum(['csv', 'excel', 'columnar'], {
    description: 'File type to upload',
    default: undefined,
  }),
})

export const UploadPostSchemaSchema = t.Object({
  already_exists: t.Optional(
    t.UnionEnum(['fail', 'replace', 'append'], {
      description: 'What to do if the table already exists accepts: fail, replace, append',
      default: 'fail',
    }),
  ),
  column_data_types: t.Optional(
    t.String({
      description:
        "[CSV only] A dictionary with column names and their data types if you need to change the defaults. Example: {'user_id':'int'}. Check Python Pandas library for supported data types",
    }),
  ),
  column_dates: t.Optional(
    t.Array(t.String(), {
      description:
        '[CSV and Excel only] A list of column names that should be parsed as dates. Example: date,timestamp',
    }),
  ),
  columns_read: t.Optional(
    t.Array(t.String(), { description: 'A List of the column names that should be read' }),
  ),
  dataframe_index: t.Optional(t.Boolean({ description: 'Write dataframe index as a column.' })),
  day_first: t.Optional(
    t.Boolean({ description: '[CSV only] DD/MM format dates, international and European format' }),
  ),
  decimal_character: t.Optional(
    t.String({
      description: "[CSV and Excel only] Character to recognize as decimal point. Default is '.'",
    }),
  ),
  delimiter: t.Optional(
    t.String({
      description:
        '[CSV only] The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
    }),
  ),
  file: t.String({ description: 'The file to upload' }),
  header_row: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        '[CSV and Excel only] Row containing the headers to use as column names (0 is first line of data). Leave empty if there is no header row.',
    }),
  ),
  index_column: t.Optional(
    t.String({
      description:
        '[CSV and Excel only] Column to use as the row labels of the dataframe. Leave empty if no index column',
    }),
  ),
  index_label: t.Optional(t.String({ description: 'Index label for index column.' })),
  null_values: t.Optional(
    t.Array(t.String(), {
      description:
        "[CSV and Excel only] A list of strings that should be treated as null. Examples: '' for empty strings, 'None', 'N/A', Warning: Hive database supports only a single value",
    }),
  ),
  rows_to_read: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          '[CSV and Excel only] Number of rows to read from the file. If None, reads all rows.',
      }),
      t.Null(),
    ]),
  ),
  schema: t.Optional(t.String({ description: 'The schema to upload the data file to.' })),
  sheet_name: t.Optional(
    t.String({
      description: '[Excel only]] Strings used for sheet names (default is the first sheet).',
    }),
  ),
  skip_blank_lines: t.Optional(
    t.Boolean({ description: '[CSV only] Skip blank lines in the CSV file.' }),
  ),
  skip_initial_space: t.Optional(
    t.Boolean({ description: '[CSV only] Skip spaces after delimiter.' }),
  ),
  skip_rows: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: '[CSV and Excel only] Number of rows to skip at start of file.',
    }),
  ),
  table_name: t.String({
    minLength: 1,
    maxLength: 10000,
    description: 'The name of the table to be created/appended',
  }),
  type: t.UnionEnum(['csv', 'excel', 'columnar'], {
    description: 'File type to upload',
    default: undefined,
  }),
})

export const UserGroupSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const UserRegistrationsRestAPIGetSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const UserRegistrationsRestAPIGetListSchema = t.Object({
  email: t.String({ maxLength: 320 }),
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
  registration_date: t.Optional(t.Union([t.Date(), t.Null()])),
  username: t.String({ maxLength: 128 }),
})

export const UserRegistrationsRestAPIPostSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const UserRegistrationsRestAPIPutSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const UserResponseSchemaSchema = t.Object({
  email: t.Optional(t.String()),
  first_name: t.Optional(t.String()),
  groups: t.Optional(t.Array(UserGroupSchema)),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_active: t.Optional(t.Boolean()),
  is_anonymous: t.Optional(t.Boolean()),
  last_name: t.Optional(t.String()),
  login_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  username: t.Optional(t.String()),
})

export const ValidateSQLRequestSchema = t.Object({
  catalog: t.Optional(t.Union([t.String(), t.Null()])),
  schema: t.Optional(t.Union([t.String(), t.Null()])),
  sql: t.String({ description: 'SQL statement to validate' }),
  template_params: t.Optional(t.Union([t.Object({}), t.Null()])),
})

export const ValidateSQLResponseSchema = t.Object({
  end_column: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  line_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  message: t.Optional(t.String()),
  start_column: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const VersionChangeRecordSchema = t.Object({
  from_value: t.Optional(t.Unknown()),
  kind: t.Optional(
    t.String({
      description:
        "Semantic category of the change. First-class values in V1: 'filter', 'metric', 'dimension', 'column', 'chart', 'time_range', 'color_palette'. Falls back to 'field' for generic scalar changes that don't map to a named kind.",
    }),
  ),
  operation: t.Optional(
    t.String({
      description:
        "The verb for this change: 'add', 'remove', 'move', 'edit', 'update' (a collapsed-summary record for a field whose per-leaf changes exceeded the cap), or 'announce' (a synthetic headline record). Surfaced explicitly so consumers need not infer the verb from from_value/to_value null-tests — 'move' in particular cannot be derived that way.",
    }),
  ),
  path: t.Optional(t.Unknown()),
  to_value: t.Optional(t.Unknown()),
})

export const VersionChangedBySchema = t.Object({
  first_name: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.Optional(t.String()),
})

export const VersionListItemSchemaSchema = t.Object({
  changed_by: t.Optional(t.Union([VersionChangedBySchema, t.Null()])),
  changes: t.Optional(
    t.Array(VersionChangeRecordSchema, {
      description:
        'Structured diff records describing the atomic field-level changes at this version, ordered by emission sequence. Empty for baseline (op=0) transactions per spec M4.',
    }),
  ),
  issued_at: t.Optional(
    t.Date({ description: 'UTC timestamp of the commit that produced the row' }),
  ),
  operation_type: t.Optional(
    t.String({
      description:
        "One of 'baseline', 'update', or 'delete', derived from the Continuum integer constant. Restore is not a distinct operation_type: a restore surfaces as 'update' carrying ``action_kind='restore'`` (see ACTIVITY_ACTION_KINDS).",
    }),
  ),
  transaction_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Underlying Continuum transaction id' }),
  ),
  version_number: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: '0-based position in the history, oldest first',
    }),
  ),
  version_uuid: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Deterministic UUIDv5 derived from the entity UUID and the Continuum transaction id — stable across replicas and retention pruning. The handle accepted by the get/restore version endpoints.',
    }),
  ),
})

export const ViewMenuApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 250 }),
})

export const ViewMenuApiGetListSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 250 }),
})

export const ViewMenuApiPostSchema = t.Object({ name: t.String({ maxLength: 250 }) })

export const ViewMenuApiPutSchema = t.Object({ name: t.String({ maxLength: 250 }) })

export const WidgetRestApiGetUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const WidgetRestApiGetUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const WidgetRestApiGetSubjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const WidgetRestApiGetSubject1Schema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const WidgetRestApiGetSchema = t.Object({
  changed_by: t.Optional(WidgetRestApiGetUser1Schema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(WidgetRestApiGetUserSchema),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  created_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  editors: t.Optional(t.Array(WidgetRestApiGetSubjectSchema)),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 250 }),
  props: t.Optional(t.Unknown()),
  revision: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  schema_version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  viewers: t.Optional(t.Array(WidgetRestApiGetSubject1Schema)),
  widget_type: t.String({ maxLength: 250 }),
})

export const WidgetRestApiGetListUser1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const WidgetRestApiGetListUserSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.String({ maxLength: 64 }),
})

export const WidgetRestApiGetListSubjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const WidgetRestApiGetListSubject1Schema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.String({ maxLength: 255 }),
  type: t.Integer({ maximum: 9007199254740991 }),
})

export const WidgetRestApiGetListSchema = t.Object({
  changed_by: t.Optional(WidgetRestApiGetListUser1Schema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(WidgetRestApiGetListUserSchema),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  created_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  editors: t.Optional(t.Array(WidgetRestApiGetListSubjectSchema)),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 250 }),
  props: t.Optional(t.Unknown()),
  revision: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  schema_version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  viewers: t.Optional(t.Array(WidgetRestApiGetListSubject1Schema)),
  widget_type: t.String({ maxLength: 250 }),
})

export const WidgetRestApiPostSchema = t.Object({
  description: t.Optional(
    t.Union([
      t.String({
        description:
          'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
      }),
      t.Null(),
    ]),
  ),
  editors: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'A list of subject IDs (users, roles, or groups) that can alter the widget.',
    }),
  ),
  name: t.String({ minLength: 1, maxLength: 250, description: 'The display name of the widget.' }),
  props: t.Optional(
    t.Object({}, { description: "The widget's type-specific values, as a JSON object." }),
  ),
  schema_version: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: "The version of the widget's schema that the props conform to.",
        default: null,
      }),
      t.Null(),
    ]),
  ),
  viewers: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'A list of subject IDs (users, roles, or groups) that can view the widget.',
    }),
  ),
  widget_type: t.String({
    minLength: 1,
    maxLength: 250,
    description: 'The namespaced id of the registered widget this is an instance of.',
  }),
})

export const WidgetRestApiPutSchema = t.Object({
  description: t.Optional(
    t.Union([
      t.String({
        description:
          'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
      }),
      t.Null(),
    ]),
  ),
  editors: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'A list of subject IDs (users, roles, or groups) that can alter the widget.',
    }),
  ),
  name: t.Optional(
    t.String({ minLength: 1, maxLength: 250, description: 'The display name of the widget.' }),
  ),
  props: t.Optional(
    t.Object({}, { description: "The widget's type-specific values, as a JSON object." }),
  ),
  schema_version: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: "The version of the widget's schema that the props conform to.",
    }),
  ),
  viewers: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'A list of subject IDs (users, roles, or groups) that can view the widget.',
    }),
  ),
})

export const AdvancedDataTypeConvertSchemaSchema = t.Object({
  type: t.String({ default: 'port' }),
  values: t.Array(t.Unknown(), { minItems: 1 }),
})

export const ChartGetListSchemaSchema = t.Object({
  columns: t.Optional(t.Array(t.String())),
  filters: t.Optional(
    t.Array(
      t.Object({
        col: t.String(),
        opr: t.String(),
        value: t.Union([
          t.Number(),
          t.String(),
          t.Boolean(),
          t.Array(t.Union([t.Number(), t.String(), t.Boolean()])),
        ]),
      }),
    ),
  ),
  include_archived_dashboards: t.Optional(
    t.Boolean({
      description:
        "Append archived dashboards the caller may enumerate to each returned chart's dashboards, marked archived. Ignored unless soft delete is enabled.",
      default: false,
    }),
  ),
  keys: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'list_columns',
          'order_columns',
          'label_columns',
          'description_columns',
          'list_title',
          'none',
        ],
        { default: undefined },
      ),
    ),
  ),
  order_column: t.Optional(t.String()),
  order_direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  select_columns: t.Optional(t.Array(t.String())),
  viz_type_order: t.Optional(
    t.Array(t.String({ maxLength: 250 }), {
      maxItems: 256,
      uniqueItems: true,
      description:
        'Visualization type slugs in display-name order. Used only when order_column is viz_type.',
    }),
  ),
})

export const DatabaseCatalogsQuerySchemaSchema = t.Object({ force: t.Optional(t.Boolean()) })

export const DatabaseSchemasQuerySchemaSchema = t.Object({
  catalog: t.Optional(t.String()),
  force: t.Optional(t.Boolean()),
  upload_allowed: t.Optional(t.Boolean()),
})

export const DatabaseTablesQuerySchemaSchema = t.Object({
  catalog_name: t.Optional(t.String()),
  force: t.Optional(t.Boolean()),
  schema_name: t.String(),
})

export const DeleteTagsSchemaSchema = t.Array(t.String())

export const GetDeleteIdsSchemaSchema = t.Array(t.Integer({ maximum: 9007199254740991 }))

export const GetExportIdsSchemaSchema = t.Array(t.Integer({ maximum: 9007199254740991 }), {
  example: [1, 2, 3],
})

export const GetFavStarIdsSchema2Schema = t.Array(t.Integer({ maximum: 9007199254740991 }), {
  example: [1, 2, 3],
})

export const GetInfoSchemaSchema = t.Object({
  add_columns: t.Optional(
    t.Record(
      t.String(),
      t.Object({
        page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
  edit_columns: t.Optional(
    t.Record(
      t.String(),
      t.Object({
        page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
  keys: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'add_columns',
          'edit_columns',
          'filters',
          'permissions',
          'add_title',
          'edit_title',
          'none',
        ],
        { default: undefined },
      ),
    ),
  ),
})

export const GetItemSchemaSchema = t.Object({
  columns: t.Optional(t.Array(t.String())),
  keys: t.Optional(
    t.Array(
      t.UnionEnum(['show_columns', 'description_columns', 'label_columns', 'show_title', 'none'], {
        default: undefined,
      }),
    ),
  ),
})

export const GetListSchemaSchema = t.Object({
  columns: t.Optional(t.Array(t.String())),
  filters: t.Optional(
    t.Array(
      t.Object({
        col: t.String(),
        opr: t.String(),
        value: t.Union([
          t.Number(),
          t.String(),
          t.Boolean(),
          t.Array(t.Union([t.Number(), t.String(), t.Boolean()])),
        ]),
      }),
    ),
  ),
  keys: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'list_columns',
          'order_columns',
          'label_columns',
          'description_columns',
          'list_title',
          'none',
        ],
        { default: undefined },
      ),
    ),
  ),
  order_column: t.Optional(t.String()),
  order_direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  select_columns: t.Optional(t.Array(t.String())),
})

export const GetRecentActivitySchemaSchema = t.Object({
  actions: t.Optional(t.Array(t.String())),
  distinct: t.Optional(t.Boolean()),
  page: t.Optional(t.Number()),
  page_size: t.Optional(t.Number()),
})

export const GetRelatedObjectsIdsSchemaSchema = t.Array(t.Integer({ maximum: 9007199254740991 }), {
  example: [1, 2, 3],
})

export const GetRelatedSchemaSchema = t.Object({
  filter: t.Optional(t.String()),
  include_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const GetSlackChannelsSchemaSchema = t.Object({
  exact_match: t.Optional(t.Boolean()),
  force: t.Optional(t.Boolean()),
  page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  page_size: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  search_string: t.Optional(t.String()),
  types: t.Optional(
    t.Array(t.UnionEnum(['public_channel', 'private_channel'], { default: undefined })),
  ),
})

export const QueriesGetUpdatedSinceSchemaSchema = t.Object({ last_updated_ms: t.Number() })

export const ScreenshotQuerySchemaSchema = t.Object({
  force: t.Optional(t.Boolean()),
  thumb_size: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  window_size: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const SqlLabGetResultsSchemaSchema = t.Object({ key: t.String() })

export const ThumbnailQuerySchemaSchema = t.Object({ force: t.Optional(t.Boolean()) })
