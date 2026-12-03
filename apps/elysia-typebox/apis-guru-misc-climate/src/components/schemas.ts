import { t } from 'elysia'

export const ApplicationActivitySummarySchema = t.Object({
  createdAt: t.Date({
    description:
      'The time the application activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
  endTime: t.Date({
    description:
      'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  fieldIds: t.Array(t.String(), {
    description: 'Array of field ids associated the application activity.',
  }),
  id: t.String({ format: 'uuid', description: 'The id of an application activity.' }),
  length: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The size in bytes of the raw application activity file.',
  }),
  startTime: t.Date({
    description:
      'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  updatedAt: t.Date({
    description:
      'The time the application activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export const ApplicationActivitiesSchema = t.Object(
  { results: t.Array(ApplicationActivitySummarySchema) },
  { description: 'A batch of application activities' },
)

export const BinaryDataSchema = t.File({ description: 'Binary contents' })

export const ApplicationActivityContentsSchema = t.Object({ body: BinaryDataSchema })

export const AreaSchema = t.Object(
  { q: t.Number({ format: 'float' }), u: t.String() },
  { example: { q: 1, u: 'hectare' }, description: 'Area with units. Units are always "hectare".' },
)

export const BinarySchema = t.File()

export const GeometrySchema = t.Object(
  {
    coordinates: t.Array(t.String()),
    type: t.UnionEnum(['Point', 'Polygon', 'MultiPolygon'], { default: undefined }),
  },
  { example: { coordinates: [0, 0], type: 'Point' }, description: 'GeoJSON' },
)

export const PointSchema = t.Object(
  { coordinates: t.Array(t.Number({ format: 'float' })), type: t.String() },
  { example: { coordinates: [-122.2, 38.1], type: 'Point' } },
)

export const BoundaryPropertiesSchema = t.Object(
  { area: AreaSchema, centroid: PointSchema },
  { description: 'Properties map.' },
)

export const BoundarySchema = t.Object(
  {
    geometry: GeometrySchema,
    id: t.String({ format: 'uuid' }),
    properties: BoundaryPropertiesSchema,
    type: t.Literal('Feature'),
  },
  { description: 'Arbitrary boundary.  GeoJSON Feature.' },
)

export const BoundariesSchema = t.Object(
  { features: t.Array(BoundarySchema), type: t.Literal('FeatureCollection') },
  { description: 'A batch of boundary results' },
)

export const BoundariesQuerySchema = t.Object({
  ids: t.Array(t.String({ format: 'uuid', description: 'Unique identifier for the boundary.' })),
})

export const BoundaryUploadSchema = t.Object(
  { geometry: GeometrySchema },
  { description: 'Arbitrary boundary in a geometry map' },
)

export const CreatedExportSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'Unique identifier for the export.' }),
})

export const CreatedUploadSchema = t.String({
  format: 'uuid',
  description: 'Successfully created upload request',
})

export const EmptySchema = t.Object({})

export const ErrorSchema = t.Object({
  error: t.Optional(
    t.Object({
      code: t.String(),
      id: t.String({ format: 'uuid' }),
      message: t.String({ description: 'Description of the error encountered.' }),
    }),
  ),
})

export const ExportSchema = t.Object(
  {
    contentType: t.UnionEnum(
      ['application/vnd.climate.acrsi.geojson', 'application/vnd.climate.harvest.geojson'],
      {
        description:
          'Content type representing data being exported (e.g. application/vnd.climate.acrsi.geojson).',
        default: undefined,
      },
    ),
    definition: t.Optional(
      t.Object(
        {},
        {
          description:
            "Additional specifications for a client's data export request, dependent on the content type.",
        },
      ),
    ),
  },
  { description: 'Client request to export data from a user.' },
)

export const ExportContentsSchema = t.Object({ body: BinaryDataSchema })

export const ExportStatusSchema = t.Object({
  checksum: t.Optional(
    t.String({ description: "Base64 encoded MD5 hash of the export's contents." }),
  ),
  error: t.Optional(t.String({ description: 'Message indicating reason for validation failure.' })),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: "Size of the export's contents in bytes.",
    }),
  ),
  status: t.UnionEnum(['PROCESSING', 'INVALID', 'EXPIRED', 'COMPLETED', 'NO_DATA'], {
    description:
      'Current status of the export request:\n  * `PROCESSING` - Export request has been received by Climate and is being processed.\n  * `INVALID` - Export request has failed validity check.\n  * `EXPIRED` - Export contents have expired, and are no longer available for retrieval.\n  * `COMPLETED` - The export request has been successfully processed, and its contents are available for retrieval.\n  * `NO_DATA` - The export request completed successfully but generated no data.\n',
    default: undefined,
  }),
  xNextToken: t.Optional(
    t.String({
      description:
        "Token which may be used when executing an identical export in\nthe future, but which only wants export data which was not\npreviously exported.\nAssume a given field export request matches 12 fields today. And\ntomorrow it matches 15 fields. By passing the xNextToken in the\ndefinition section of tomorrow's field export request, only the\n3 additional fields would be exported. Note, all other parameters\npassed in the definition section must be identical to the original\nrequest.\n",
    }),
  ),
})

export const FarmOrganizationSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'Unique identifier for a farm organization.' }),
    name: t.String({ description: 'Name of the farm organization.' }),
    type: t.Literal('farm', { description: 'Type of the farm organization.' }),
  },
  {
    example: { id: '00000000-0000-0000-0000-000000000000', name: 'Back Forty', type: 'farm' },
    description: 'Logical representation of a farm organization with a name and type.',
  },
)

export const ParentSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      description: 'Unique identifier for the parent of a farm organization.',
    }),
    type: t.Literal('farm', { description: 'Type of the parent of a farm organization.' }),
  },
  { description: 'A minimal set of attributes regarding the parent of a farm organization.' },
)

export const FieldSchema = t.Object(
  {
    boundaryId: t.String({
      format: 'uuid',
      description: "Unique identifier for the current Field's Boundary.",
    }),
    id: t.String({ format: 'uuid', description: 'Unique identifier for a Field.' }),
    name: t.String({ description: 'Name of the Field.' }),
    parent: ParentSchema,
    resourceOwnerId: t.String({
      format: 'uuid',
      description: 'Unique identifier of the resource owner that owns the Field.',
    }),
  },
  {
    example: {
      boundaryId: '00000000-0000-0000-0000-000000000000',
      id: '00000000-0000-0000-0000-000000000000',
      name: 'Back Forty',
      parent: { id: '00000000-0000-0000-0000-000000000000', type: 'farm' },
      resourceOwnerId: '00000000-0000-0000-0000-000000000000',
    },
    description:
      'Logical representation of a Field with a name.  Spatial attributes of the Field are provided in the Boundary.',
  },
)

export const FieldsSchema = t.Object(
  { results: t.Array(FieldSchema) },
  { description: 'A batch of field results' },
)

export const HarvestActivitySummarySchema = t.Object({
  createdAt: t.Date({
    description:
      'The time the harvest activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
  endTime: t.Date({
    description:
      'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  fieldIds: t.Array(t.String(), {
    description: 'Array of field ids associated the harvest activity.',
  }),
  id: t.String({ format: 'uuid', description: 'The id of a harvest activity.' }),
  length: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The size in bytes of the raw harvest activity file.',
  }),
  startTime: t.Date({
    description:
      'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  updatedAt: t.Date({
    description:
      'The time the harvest activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export const HarvestActivitiesSchema = t.Object(
  { results: t.Array(HarvestActivitySummarySchema) },
  { description: 'A batch of harvest activities' },
)

export const HarvestActivityContentsSchema = t.Object({ body: BinaryDataSchema })

export const MetadataSchema = t.Object({})

export const OperationSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'Unique identifier for the operation.' }),
    name: t.String({ description: 'Name of the operation.' }),
    resourceOwnerId: t.String({
      format: 'uuid',
      description: 'Unique identifier of the resource owner that owns the Operation.',
    }),
  },
  {
    example: {
      id: '00000000-0000-0000-0000-000000000000',
      name: 'Back Forty',
      resourceOwnerId: '00000000-0000-0000-0000-000000000000',
    },
    description: 'Logical representation of an operation with a name and resource owner.',
  },
)

export const OperationsSchema = t.Object(
  { results: t.Array(OperationSchema) },
  { description: 'A batch of operation results.' },
)

export const PlantingActivitySummarySchema = t.Object({
  createdAt: t.Date({
    description:
      'The time the planting activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
  endTime: t.Date({
    description:
      'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  fieldIds: t.Array(t.String(), {
    description: 'Array of field ids associated the planting activity.',
  }),
  id: t.String({ format: 'uuid', description: 'The id of a planting activity.' }),
  length: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The size in bytes of the raw planting activity file.',
  }),
  startTime: t.Date({
    description:
      'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  updatedAt: t.Date({
    description:
      'The time the planting activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export const PlantingActivitiesSchema = t.Object(
  { results: t.Array(PlantingActivitySummarySchema) },
  { description: 'A batch of planting activities' },
)

export const PlantingActivityContentsSchema = t.Object({ body: BinaryDataSchema })

export const ResourceOwnerSchema = t.Object({
  email: t.String(),
  id: t.String({ format: 'uuid' }),
  name: t.String(),
})

export const ScoutingTagSchema = t.Object({ code: t.String() })

export const ScoutingObservationSchema = t.Object({
  endTime: t.Date({
    description:
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  fieldIds: t.Array(t.String(), {
    description: 'Array of field ids associated with this observation.',
  }),
  id: t.String({ format: 'uuid', description: 'The id of a scouting observation.' }),
  location: GeometrySchema,
  locationDisplayColor: t.UnionEnum(
    ['#307af7', '#38d753', '#b037e4', '#ef3e3e', '#f7ec41', '#ff8439', '#808080'],
    {
      description:
        'Color of scouting pin assigned in the Climate FieldView app.\nLimited in the Ux to a set of RGB values.\n* #307af7\n* #38d753\n* #b037e4\n* #ef3e3e\n* #f7ec41\n* #ff8439\n* #808080\n',
      default: undefined,
    },
  ),
  note: t.String({
    description: 'The text of the scouting observation. Maximum of 4000 characters.',
  }),
  startTime: t.Date({
    description:
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  status: t.UnionEnum(['ACTIVE', 'DELETED'], {
    description: 'The status of the scouting observation For example : ACTIVE, DELETED',
    default: undefined,
  }),
  tags: t.Array(ScoutingTagSchema, {
    description:
      'For example, ROCK_STONE, PONDING_WET, HAIL Maximum 20 tags allowed, 40 characters per tag.',
  }),
  timespan: t.UnionEnum(['PERMANENT', 'SEASONAL'], {
    description: 'Permanent or seasonal',
    default: undefined,
  }),
  title: t.String({
    description:
      'The title or summary of the scouting observation. 40 Characters long, no emojis, and leading and trailing whitespace will be trimmed.',
  }),
  updatedAt: t.Date({
    description:
      'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export const ScoutingObservationAttachmentSchema = t.Object({
  contentType: t.String({ description: 'The content type of the attachment, e.g. image/png.' }),
  id: t.String({ format: 'uuid', description: 'id of the attachment' }),
  length: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The number of bytes in the attachment.',
  }),
  status: t.UnionEnum(['ACTIVE', 'DELETED'], {
    description: 'The status of the attachment. For example : ACTIVE, DELETED',
    default: undefined,
  }),
  updatedAt: t.Date({
    description:
      'The time the attachment was last updated.\nTime in ISO 8601 format with UTC timezone, 3 fractional seconds.\n(https://tools.ietf.org/html/rfc3339)\n',
  }),
})

export const ScoutingObservationAttachmentContentsSchema = t.Object({ body: BinaryDataSchema })

export const ScoutingObservationAttachmentsSchema = t.Object(
  { results: t.Array(ScoutingObservationAttachmentSchema) },
  { description: 'A batch of scouting attachments' },
)

export const ScoutingObservationSummarySchema = t.Object({
  endTime: t.Date({
    description:
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  id: t.String({ format: 'uuid', description: 'The id of a scouting observation.' }),
  startTime: t.Date({
    description:
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  updatedAt: t.Date({
    description:
      'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export const ScoutingObservationsSchema = t.Object(
  { results: t.Array(ScoutingObservationSummarySchema) },
  { description: 'A batch of scouting observations' },
)

export const UploadSchema = t.Object(
  {
    contentType: t.UnionEnum(
      [
        'image/vnd.climate.thermal.geotiff',
        'image/vnd.climate.ndvi.geotiff',
        'image/vnd.climate.rgb.geotiff',
        'image/vnd.climate.rgb-nir.geotiff',
        'image/vnd.climate.rgb-cir.geotiff',
        'image/vnd.climate.waterstress.geotiff',
        'image/vnd.climate.elevation.geotiff',
        'image/vnd.climate.raw.geotiff',
        'application/vnd.climate.field.geojson',
        'application/vnd.climate.rx.planting.shp',
        'application/vnd.climate.prescription.zones.shp',
        'application/vnd.climate.modus.xml',
        'application/vnd.climate.stand-count.geojson',
        'application/vnd.climate.weed-count.geojson',
        'application/vnd.climate.as-applied.zip',
        'application/vnd.climate.as-planted.zip',
        'application/vnd.climate.as-harvested.zip',
      ],
      {
        description:
          'Content type representing data being uploaded (e.g. image/vnd.climate.rgb.geotiff)',
        default: undefined,
      },
    ),
    length: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Content size in bytes',
    }),
    md5: t.String({ description: 'Base64 encoded md5 hash of the content' }),
    metadata: t.Optional(MetadataSchema),
  },
  { description: 'Client request to upload data for a user.' },
)

export const UploadStatusSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'Unique identifier for the upload.' }),
  status: t.UnionEnum(
    ['UPLOADING', 'INVALID', 'PENDING', 'INBOX', 'DECLINED', 'IMPORTING', 'SUCCESS'],
    {
      description:
        'Current status of the upload:\n  * `UPLOADING` - Uploading has started, parts are still coming in.\n  * `INVALID` - Upload has failed validity check.\n  * `PENDING` - Upload has been received by Climate and is being processed.\n  * `INBOX` - The upload is awaiting user acceptance in their Data Inbox.\n  * `DECLINED` - The user has declined the upload in their Data Inbox.\n  * `IMPORTING` - The user has accepted the upload and it is being imported into their account.\n  * `SUCCESS` - The upload has been successfully imported.\n',
      default: undefined,
    },
  ),
})

export const UploadStatusQuerySchema = t.Object({
  ids: t.Array(t.String({ format: 'uuid', description: 'Unique identifier for the upload.' })),
})

export const UploadStatusesSchema = t.Object({ results: t.Array(UploadStatusSchema) })

export const UploadedBoundaryIdSchema = t.Object(
  { id: t.String({ format: 'uuid' }) },
  { description: 'Unique identifier of a successfully uploaded boundary' },
)
