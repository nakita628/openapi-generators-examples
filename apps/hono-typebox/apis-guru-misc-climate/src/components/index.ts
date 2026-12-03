import { Type, Codec, type Static } from 'typebox'

export const ApplicationActivitySummarySchema = Type.Object({
  createdAt: Type.String({
    format: 'date-time',
    description:
      'The time the application activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
  endTime: Type.String({
    format: 'date-time',
    description:
      'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  fieldIds: Type.Array(Type.String(), {
    description: 'Array of field ids associated the application activity.',
  }),
  id: Type.String({ format: 'uuid', description: 'The id of an application activity.' }),
  length: Type.Integer({ description: 'The size in bytes of the raw application activity file.' }),
  startTime: Type.String({
    format: 'date-time',
    description:
      'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  updatedAt: Type.String({
    format: 'date-time',
    description:
      'The time the application activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export type ApplicationActivitySummary = Static<typeof ApplicationActivitySummarySchema>

export const ApplicationActivitiesSchema = Type.Object(
  { results: Type.Array(ApplicationActivitySummarySchema) },
  { description: 'A batch of application activities' },
)

export type ApplicationActivities = Static<typeof ApplicationActivitiesSchema>

export const BinaryDataSchema = Type.String({ description: 'Binary contents' })

export type BinaryData = Static<typeof BinaryDataSchema>

export const ApplicationActivityContentsSchema = Type.Object({ body: BinaryDataSchema })

export type ApplicationActivityContents = Static<typeof ApplicationActivityContentsSchema>

export const AreaSchema = Type.Object(
  { q: Type.Number(), u: Type.String() },
  {
    description: 'Area with units. Units are always "hectare".',
    examples: [{ q: 1, u: 'hectare' }],
  },
)

export type Area = Static<typeof AreaSchema>

export const BinarySchema = Type.String()

export type Binary = Static<typeof BinarySchema>

export const GeometrySchema = Type.Object(
  {
    coordinates: Type.Array(Type.String()),
    type: Type.Union([
      Type.Literal('Point'),
      Type.Literal('Polygon'),
      Type.Literal('MultiPolygon'),
    ]),
  },
  { description: 'GeoJSON', examples: [{ coordinates: [0, 0], type: 'Point' }] },
)

export type Geometry = Static<typeof GeometrySchema>

export const PointSchema = Type.Object(
  { coordinates: Type.Array(Type.Number()), type: Type.String() },
  { examples: [{ coordinates: [-122.2, 38.1], type: 'Point' }] },
)

export type Point = Static<typeof PointSchema>

export const BoundaryPropertiesSchema = Type.Object(
  { area: AreaSchema, centroid: PointSchema },
  { description: 'Properties map.' },
)

export type BoundaryProperties = Static<typeof BoundaryPropertiesSchema>

export const BoundarySchema = Type.Object(
  {
    geometry: GeometrySchema,
    id: Type.String({ format: 'uuid' }),
    properties: BoundaryPropertiesSchema,
    type: Type.Literal('Feature'),
  },
  { description: 'Arbitrary boundary.  GeoJSON Feature.' },
)

export type Boundary = Static<typeof BoundarySchema>

export const BoundariesSchema = Type.Object(
  { features: Type.Array(BoundarySchema), type: Type.Literal('FeatureCollection') },
  { description: 'A batch of boundary results' },
)

export type Boundaries = Static<typeof BoundariesSchema>

export const BoundariesQuerySchema = Type.Object({
  ids: Type.Array(
    Type.String({ format: 'uuid', description: 'Unique identifier for the boundary.' }),
  ),
})

export type BoundariesQuery = Static<typeof BoundariesQuerySchema>

export const BoundaryUploadSchema = Type.Object(
  { geometry: GeometrySchema },
  { description: 'Arbitrary boundary in a geometry map' },
)

export type BoundaryUpload = Static<typeof BoundaryUploadSchema>

export const CreatedExportSchema = Type.Object({
  id: Type.String({ format: 'uuid', description: 'Unique identifier for the export.' }),
})

export type CreatedExport = Static<typeof CreatedExportSchema>

export const CreatedUploadSchema = Type.String({
  format: 'uuid',
  description: 'Successfully created upload request',
})

export type CreatedUpload = Static<typeof CreatedUploadSchema>

export const EmptySchema = Type.Object({})

export type Empty = Static<typeof EmptySchema>

export const ErrorSchema = Type.Object({
  error: Type.Optional(
    Type.Object({
      code: Type.String(),
      id: Type.String({ format: 'uuid' }),
      message: Type.String({ description: 'Description of the error encountered.' }),
    }),
  ),
})

export type Error = Static<typeof ErrorSchema>

export const ExportSchema = Type.Object(
  {
    contentType: Type.Union(
      [
        Type.Literal('application/vnd.climate.acrsi.geojson'),
        Type.Literal('application/vnd.climate.harvest.geojson'),
      ],
      {
        description:
          'Content type representing data being exported (e.g. application/vnd.climate.acrsi.geojson).',
      },
    ),
    definition: Type.Optional(
      Type.Object(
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

export type Export = Static<typeof ExportSchema>

export const ExportContentsSchema = Type.Object({ body: BinaryDataSchema })

export type ExportContents = Static<typeof ExportContentsSchema>

export const ExportStatusSchema = Type.Object({
  checksum: Type.Optional(
    Type.String({ description: "Base64 encoded MD5 hash of the export's contents." }),
  ),
  error: Type.Optional(
    Type.String({ description: 'Message indicating reason for validation failure.' }),
  ),
  size: Type.Optional(Type.Integer({ description: "Size of the export's contents in bytes." })),
  status: Type.Union(
    [
      Type.Literal('PROCESSING'),
      Type.Literal('INVALID'),
      Type.Literal('EXPIRED'),
      Type.Literal('COMPLETED'),
      Type.Literal('NO_DATA'),
    ],
    {
      description:
        'Current status of the export request:\n  * `PROCESSING` - Export request has been received by Climate and is being processed.\n  * `INVALID` - Export request has failed validity check.\n  * `EXPIRED` - Export contents have expired, and are no longer available for retrieval.\n  * `COMPLETED` - The export request has been successfully processed, and its contents are available for retrieval.\n  * `NO_DATA` - The export request completed successfully but generated no data.\n',
    },
  ),
  xNextToken: Type.Optional(
    Type.String({
      description:
        "Token which may be used when executing an identical export in\nthe future, but which only wants export data which was not\npreviously exported.\nAssume a given field export request matches 12 fields today. And\ntomorrow it matches 15 fields. By passing the xNextToken in the\ndefinition section of tomorrow's field export request, only the\n3 additional fields would be exported. Note, all other parameters\npassed in the definition section must be identical to the original\nrequest.\n",
    }),
  ),
})

export type ExportStatus = Static<typeof ExportStatusSchema>

export const FarmOrganizationSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Unique identifier for a farm organization.' }),
    name: Type.String({ description: 'Name of the farm organization.' }),
    type: Type.Literal('farm', { description: 'Type of the farm organization.' }),
  },
  {
    description: 'Logical representation of a farm organization with a name and type.',
    examples: [{ id: '00000000-0000-0000-0000-000000000000', name: 'Back Forty', type: 'farm' }],
  },
)

export type FarmOrganization = Static<typeof FarmOrganizationSchema>

export const ParentSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'Unique identifier for the parent of a farm organization.',
    }),
    type: Type.Literal('farm', { description: 'Type of the parent of a farm organization.' }),
  },
  { description: 'A minimal set of attributes regarding the parent of a farm organization.' },
)

export type Parent = Static<typeof ParentSchema>

export const FieldSchema = Type.Object(
  {
    boundaryId: Type.String({
      format: 'uuid',
      description: "Unique identifier for the current Field's Boundary.",
    }),
    id: Type.String({ format: 'uuid', description: 'Unique identifier for a Field.' }),
    name: Type.String({ description: 'Name of the Field.' }),
    parent: ParentSchema,
    resourceOwnerId: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the resource owner that owns the Field.',
    }),
  },
  {
    description:
      'Logical representation of a Field with a name.  Spatial attributes of the Field are provided in the Boundary.',
    examples: [
      {
        boundaryId: '00000000-0000-0000-0000-000000000000',
        id: '00000000-0000-0000-0000-000000000000',
        name: 'Back Forty',
        parent: { id: '00000000-0000-0000-0000-000000000000', type: 'farm' },
        resourceOwnerId: '00000000-0000-0000-0000-000000000000',
      },
    ],
  },
)

export type Field = Static<typeof FieldSchema>

export const FieldsSchema = Type.Object(
  { results: Type.Array(FieldSchema) },
  { description: 'A batch of field results' },
)

export type Fields = Static<typeof FieldsSchema>

export const HarvestActivitySummarySchema = Type.Object({
  createdAt: Type.String({
    format: 'date-time',
    description:
      'The time the harvest activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
  endTime: Type.String({
    format: 'date-time',
    description:
      'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  fieldIds: Type.Array(Type.String(), {
    description: 'Array of field ids associated the harvest activity.',
  }),
  id: Type.String({ format: 'uuid', description: 'The id of a harvest activity.' }),
  length: Type.Integer({ description: 'The size in bytes of the raw harvest activity file.' }),
  startTime: Type.String({
    format: 'date-time',
    description:
      'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  updatedAt: Type.String({
    format: 'date-time',
    description:
      'The time the harvest activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export type HarvestActivitySummary = Static<typeof HarvestActivitySummarySchema>

export const HarvestActivitiesSchema = Type.Object(
  { results: Type.Array(HarvestActivitySummarySchema) },
  { description: 'A batch of harvest activities' },
)

export type HarvestActivities = Static<typeof HarvestActivitiesSchema>

export const HarvestActivityContentsSchema = Type.Object({ body: BinaryDataSchema })

export type HarvestActivityContents = Static<typeof HarvestActivityContentsSchema>

export const MetadataSchema = Type.Any()

export type Metadata = Static<typeof MetadataSchema>

export const OperationSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Unique identifier for the operation.' }),
    name: Type.String({ description: 'Name of the operation.' }),
    resourceOwnerId: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the resource owner that owns the Operation.',
    }),
  },
  {
    description: 'Logical representation of an operation with a name and resource owner.',
    examples: [
      {
        id: '00000000-0000-0000-0000-000000000000',
        name: 'Back Forty',
        resourceOwnerId: '00000000-0000-0000-0000-000000000000',
      },
    ],
  },
)

export type Operation = Static<typeof OperationSchema>

export const OperationsSchema = Type.Object(
  { results: Type.Array(OperationSchema) },
  { description: 'A batch of operation results.' },
)

export type Operations = Static<typeof OperationsSchema>

export const PlantingActivitySummarySchema = Type.Object({
  createdAt: Type.String({
    format: 'date-time',
    description:
      'The time the planting activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
  endTime: Type.String({
    format: 'date-time',
    description:
      'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  fieldIds: Type.Array(Type.String(), {
    description: 'Array of field ids associated the planting activity.',
  }),
  id: Type.String({ format: 'uuid', description: 'The id of a planting activity.' }),
  length: Type.Integer({ description: 'The size in bytes of the raw planting activity file.' }),
  startTime: Type.String({
    format: 'date-time',
    description:
      'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  updatedAt: Type.String({
    format: 'date-time',
    description:
      'The time the planting activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export type PlantingActivitySummary = Static<typeof PlantingActivitySummarySchema>

export const PlantingActivitiesSchema = Type.Object(
  { results: Type.Array(PlantingActivitySummarySchema) },
  { description: 'A batch of planting activities' },
)

export type PlantingActivities = Static<typeof PlantingActivitiesSchema>

export const PlantingActivityContentsSchema = Type.Object({ body: BinaryDataSchema })

export type PlantingActivityContents = Static<typeof PlantingActivityContentsSchema>

export const ResourceOwnerSchema = Type.Object({
  email: Type.String(),
  id: Type.String({ format: 'uuid' }),
  name: Type.String(),
})

export type ResourceOwner = Static<typeof ResourceOwnerSchema>

export const ScoutingTagSchema = Type.Object({ code: Type.String() })

export type ScoutingTag = Static<typeof ScoutingTagSchema>

export const ScoutingObservationSchema = Type.Object({
  endTime: Type.String({
    format: 'date-time',
    description:
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  fieldIds: Type.Array(Type.String(), {
    description: 'Array of field ids associated with this observation.',
  }),
  id: Type.String({ format: 'uuid', description: 'The id of a scouting observation.' }),
  location: GeometrySchema,
  locationDisplayColor: Type.Union(
    [
      Type.Literal('#307af7'),
      Type.Literal('#38d753'),
      Type.Literal('#b037e4'),
      Type.Literal('#ef3e3e'),
      Type.Literal('#f7ec41'),
      Type.Literal('#ff8439'),
      Type.Literal('#808080'),
    ],
    {
      description:
        'Color of scouting pin assigned in the Climate FieldView app.\nLimited in the Ux to a set of RGB values.\n* #307af7\n* #38d753\n* #b037e4\n* #ef3e3e\n* #f7ec41\n* #ff8439\n* #808080\n',
    },
  ),
  note: Type.String({
    description: 'The text of the scouting observation. Maximum of 4000 characters.',
  }),
  startTime: Type.String({
    format: 'date-time',
    description:
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('DELETED')], {
    description: 'The status of the scouting observation For example : ACTIVE, DELETED',
  }),
  tags: Type.Array(ScoutingTagSchema, {
    description:
      'For example, ROCK_STONE, PONDING_WET, HAIL Maximum 20 tags allowed, 40 characters per tag.',
  }),
  timespan: Type.Union([Type.Literal('PERMANENT'), Type.Literal('SEASONAL')], {
    description: 'Permanent or seasonal',
  }),
  title: Type.String({
    description:
      'The title or summary of the scouting observation. 40 Characters long, no emojis, and leading and trailing whitespace will be trimmed.',
  }),
  updatedAt: Type.String({
    format: 'date-time',
    description:
      'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export type ScoutingObservation = Static<typeof ScoutingObservationSchema>

export const ScoutingObservationAttachmentSchema = Type.Object({
  contentType: Type.String({ description: 'The content type of the attachment, e.g. image/png.' }),
  id: Type.String({ format: 'uuid', description: 'id of the attachment' }),
  length: Type.Integer({ description: 'The number of bytes in the attachment.' }),
  status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('DELETED')], {
    description: 'The status of the attachment. For example : ACTIVE, DELETED',
  }),
  updatedAt: Type.String({
    format: 'date-time',
    description:
      'The time the attachment was last updated.\nTime in ISO 8601 format with UTC timezone, 3 fractional seconds.\n(https://tools.ietf.org/html/rfc3339)\n',
  }),
})

export type ScoutingObservationAttachment = Static<typeof ScoutingObservationAttachmentSchema>

export const ScoutingObservationAttachmentContentsSchema = Type.Object({ body: BinaryDataSchema })

export type ScoutingObservationAttachmentContents = Static<
  typeof ScoutingObservationAttachmentContentsSchema
>

export const ScoutingObservationAttachmentsSchema = Type.Object(
  { results: Type.Array(ScoutingObservationAttachmentSchema) },
  { description: 'A batch of scouting attachments' },
)

export type ScoutingObservationAttachments = Static<typeof ScoutingObservationAttachmentsSchema>

export const ScoutingObservationSummarySchema = Type.Object({
  endTime: Type.String({
    format: 'date-time',
    description:
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  id: Type.String({ format: 'uuid', description: 'The id of a scouting observation.' }),
  startTime: Type.String({
    format: 'date-time',
    description:
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  updatedAt: Type.String({
    format: 'date-time',
    description:
      'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export type ScoutingObservationSummary = Static<typeof ScoutingObservationSummarySchema>

export const ScoutingObservationsSchema = Type.Object(
  { results: Type.Array(ScoutingObservationSummarySchema) },
  { description: 'A batch of scouting observations' },
)

export type ScoutingObservations = Static<typeof ScoutingObservationsSchema>

export const UploadSchema = Type.Object(
  {
    contentType: Type.Union(
      [
        Type.Literal('image/vnd.climate.thermal.geotiff'),
        Type.Literal('image/vnd.climate.ndvi.geotiff'),
        Type.Literal('image/vnd.climate.rgb.geotiff'),
        Type.Literal('image/vnd.climate.rgb-nir.geotiff'),
        Type.Literal('image/vnd.climate.rgb-cir.geotiff'),
        Type.Literal('image/vnd.climate.waterstress.geotiff'),
        Type.Literal('image/vnd.climate.elevation.geotiff'),
        Type.Literal('image/vnd.climate.raw.geotiff'),
        Type.Literal('application/vnd.climate.field.geojson'),
        Type.Literal('application/vnd.climate.rx.planting.shp'),
        Type.Literal('application/vnd.climate.prescription.zones.shp'),
        Type.Literal('application/vnd.climate.modus.xml'),
        Type.Literal('application/vnd.climate.stand-count.geojson'),
        Type.Literal('application/vnd.climate.weed-count.geojson'),
        Type.Literal('application/vnd.climate.as-applied.zip'),
        Type.Literal('application/vnd.climate.as-planted.zip'),
        Type.Literal('application/vnd.climate.as-harvested.zip'),
      ],
      {
        description:
          'Content type representing data being uploaded (e.g. image/vnd.climate.rgb.geotiff)',
      },
    ),
    length: Type.Integer({ description: 'Content size in bytes' }),
    md5: Type.String({ description: 'Base64 encoded md5 hash of the content' }),
    metadata: Type.Optional(MetadataSchema),
  },
  { description: 'Client request to upload data for a user.' },
)

export type Upload = Static<typeof UploadSchema>

export const UploadStatusSchema = Type.Object({
  id: Type.String({ format: 'uuid', description: 'Unique identifier for the upload.' }),
  status: Type.Union(
    [
      Type.Literal('UPLOADING'),
      Type.Literal('INVALID'),
      Type.Literal('PENDING'),
      Type.Literal('INBOX'),
      Type.Literal('DECLINED'),
      Type.Literal('IMPORTING'),
      Type.Literal('SUCCESS'),
    ],
    {
      description:
        'Current status of the upload:\n  * `UPLOADING` - Uploading has started, parts are still coming in.\n  * `INVALID` - Upload has failed validity check.\n  * `PENDING` - Upload has been received by Climate and is being processed.\n  * `INBOX` - The upload is awaiting user acceptance in their Data Inbox.\n  * `DECLINED` - The user has declined the upload in their Data Inbox.\n  * `IMPORTING` - The user has accepted the upload and it is being imported into their account.\n  * `SUCCESS` - The upload has been successfully imported.\n',
    },
  ),
})

export type UploadStatus = Static<typeof UploadStatusSchema>

export const UploadStatusQuerySchema = Type.Object({
  ids: Type.Array(
    Type.String({ format: 'uuid', description: 'Unique identifier for the upload.' }),
  ),
})

export type UploadStatusQuery = Static<typeof UploadStatusQuerySchema>

export const UploadStatusesSchema = Type.Object({ results: Type.Array(UploadStatusSchema) })

export type UploadStatuses = Static<typeof UploadStatusesSchema>

export const UploadedBoundaryIdSchema = Type.Object(
  { id: Type.String({ format: 'uuid' }) },
  { description: 'Unique identifier of a successfully uploaded boundary' },
)

export type UploadedBoundaryId = Static<typeof UploadedBoundaryIdSchema>

export const AcceptParamsSchema = Type.String()
export const ApplicationActivityIdParamsSchema = Type.String({ format: 'uuid' })
export const BinaryContentTypeParamsSchema = Type.String()
export const BoundaryIdParamsSchema = Type.String({ format: 'uuid' })
export const ContentRangeParamsSchema = Type.String()
export const ExportIdParamsSchema = Type.String({ format: 'uuid' })
export const FarmOrganizationIdParamsSchema = Type.String({ format: 'uuid' })
export const FarmOrganizationTypeParamsSchema = Type.Literal('farm')
export const FieldIdParamsSchema = Type.String({ format: 'uuid' })
export const HarvestActivityIdParamsSchema = Type.String({ format: 'uuid' })
export const OccurredAfterParamsSchema = Type.String({ format: 'date-time' })
export const OccurredBeforeParamsSchema = Type.String({ format: 'date-time' })
export const OptionalFieldNamePrefixParamsSchema = Type.String()
export const OptionalResourceOwnerIdParamsSchema = Type.String({ format: 'uuid' })
export const OptionalResourceOwnerIdListParamsSchema = Type.String()
export const PlantingActivityIdParamsSchema = Type.String({ format: 'uuid' })
export const RangeParamsSchema = Type.String()
export const ResourceOwnerIdParamsSchema = Type.String({ format: 'uuid' })
export const ScoutingObservationAttachmentIdParamsSchema = Type.String({ format: 'uuid' })
export const ScoutingObservationIdParamsSchema = Type.String({ format: 'uuid' })
export const UpdatedAfterParamsSchema = Type.String({ format: 'date-time' })
export const UploadIdParamsSchema = Type.String({ format: 'uuid' })
export const XLimitParamsSchema = Codec(
  Type.Refine(
    Type.Refine(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
      (value) => Number(value) >= 1,
      () => 'must be >= 1',
    ),
    (value) => Number(value) <= 100,
    () => 'must be <= 100',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const XNextTokenParamsSchema = Type.String()
export const XRecipientEmailParamsSchema = Type.String()

export const ApiKeySecurityScheme = {
  description:
    'API access key used to control throttling (429 responses).  This key is typically formatted:\n`partner-{name}-{uuid}`',
  in: 'header',
  name: 'X-Api-Key',
  type: 'apiKey',
}
export const Oauth2AuthorizationCodeSecurityScheme = {
  description:
    'Log in with FieldView OAuth2 provider (Authorization Code Grant). Used to authorize the client (partner) and\nuser. The *access_token* is required to be provided in the `Authorization` header on all calls to the FieldView\nAPIs with the following format `Bearer $access_token`.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://climate.com/static/app-login/',
      scopes: {
        'asApplied:read': 'Required for retrieving as applied data',
        'asApplied:write': 'Required for uploading application data',
        'asHarvested:read': 'Required for retrieving harvest data',
        'asHarvested:write': 'Required for uploading harvest data',
        'asPlanted:read': 'Required for retrieving planting data',
        'asPlanted:write': 'Required for uploading planting data',
        'avroAgronomicData:read': 'Required for retrieving agronomic data',
        'boundaries:write': '*Originally missing*',
        'customerInsights:read': 'Required for retrieving customer insights metrics data',
        'diagnostics:read': 'Required for retrieving CNH machine diagnostic data',
        'exports:read': 'Required for requesting or retrieving exports',
        'farmOrganizations:read': 'Required for retrieving farm organization information',
        'fields:read': 'Required for retrieving field and boundary information',
        'fields:write': 'Required for uploading field boundaries',
        'imagery:write': 'Required for uploading imagery',
        'operations:read': 'Required for retrieving operation information',
        'plantingActivitySummary:read': 'Required for retrieving planting activity summary data',
        platform: '(DEPRECATED) Legacy scope used for some Platform APIs',
        'resourceOwners:read': 'Required for retrieving resource owner information',
        'rx:write': 'Required for uploading prescriptions',
        'scouting:read': "Required for retrieving user\\'s scouting information",
        'soil:write': 'Required for uploading soil sample results',
        'standCount:write': '*Originally missing*',
        'weedCount:write': '*Originally missing*',
      },
      tokenUrl: 'https://api.climate.com/api/oauth/token',
    },
  },
  type: 'oauth2',
}

export const _200Response = {
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const _204Response = {
  description: 'No Content',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const _304Response = {
  content: { 'application/json': { schema: EmptySchema } },
  description: 'Not Modified',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
    'X-Next-Token': {
      description: 'A token which may be used to poll for updates.',
      schema: Type.String(),
    },
  },
}
export const _400Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Bad Input',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const _401Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Unauthorized',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const _403Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Forbidden',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const _404Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Not Found',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const _409Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Conflict',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const _410Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Gone',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const _416Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Range Not Satisfiable',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const _429Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Too Many Requests',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const _500Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Internal Server Error',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const _503Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Server Busy',
  headers: {
    'Retry-After': {
      description: 'Number of seconds to wait before retrying the request.',
      schema: Type.Integer(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const FetchApplicationActivitiesOkResponse = {
  content: { 'application/json': { schema: ApplicationActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: Type.String() },
  },
}
export const FetchApplicationActivitiesPartialResponse = {
  content: { 'application/json': { schema: ApplicationActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: Type.String(),
    },
  },
}
export const FetchApplicationActivityOkResponse = {
  content: { 'application/octet-stream': { schema: ApplicationActivityContentsSchema } },
  description: 'OK',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: Type.String(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: Type.String(),
    },
  },
}
export const FetchApplicationActivityPartialResponse = {
  content: { 'application/octet-stream': { schema: ApplicationActivityContentsSchema } },
  description: 'Partial Result',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: Type.String(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const FetchBoundariesOkResponse = {
  content: { 'application/json': { schema: BoundariesSchema } },
  description: 'OK',
}
export const FetchBoundaryByIdOkResponse = {
  content: { 'application/json': { schema: BoundarySchema } },
  description: 'OK',
}
export const FetchExportContentsByIdPartialResponse = {
  content: { 'application/octet-stream': { schema: ExportContentsSchema } },
  description: 'Partial Result',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242879/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: Type.String(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const FetchExportStatusByIdOkResponse = {
  content: { 'application/json': { schema: ExportStatusSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const FetchFarmOrganizationByTypeAndIdOkResponse = {
  content: { 'application/json': { schema: FarmOrganizationSchema } },
  description: 'Returns the requested farm organization.',
  headers: { 'X-Http-Request-Id': { schema: Type.String() } },
}
export const FetchFieldByIdOkResponse = {
  content: { 'application/json': { schema: FieldSchema } },
  description: 'Returns the requested Field.',
  headers: { 'X-Http-Request-Id': { schema: Type.String() } },
}
export const FetchFieldsOkResponse = {
  content: { 'application/json': { schema: FieldsSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: Type.String() },
  },
}
export const FetchFieldsPartialResponse = {
  content: { 'application/json': { schema: FieldsSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: Type.String(),
    },
  },
}
export const FetchHarvestActivitiesOkResponse = {
  content: { 'application/json': { schema: HarvestActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: Type.String() },
  },
}
export const FetchHarvestActivitiesPartialResponse = {
  content: { 'application/json': { schema: HarvestActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: Type.String(),
    },
  },
}
export const FetchHarvestActivityOkResponse = {
  content: { 'application/octet-stream': { schema: HarvestActivityContentsSchema } },
  description: 'OK',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: Type.String(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: Type.String(),
    },
  },
}
export const FetchHarvestActivityPartialResponse = {
  content: { 'application/octet-stream': { schema: HarvestActivityContentsSchema } },
  description: 'Partial Result',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: Type.String(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const FetchOperationsOkResponse = {
  content: { 'application/json': { schema: OperationsSchema } },
  description: 'Returns the requested operations.',
  headers: { 'X-Http-Request-Id': { schema: Type.String() } },
}
export const FetchPlantingActivitiesOkResponse = {
  content: { 'application/json': { schema: PlantingActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: Type.String() },
  },
}
export const FetchPlantingActivitiesPartialResponse = {
  content: { 'application/json': { schema: PlantingActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: Type.String(),
    },
  },
}
export const FetchPlantingActivityOkResponse = {
  content: { 'application/octet-stream': { schema: PlantingActivityContentsSchema } },
  description: 'OK',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: Type.String(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: Type.String(),
    },
  },
}
export const FetchPlantingActivityPartialResponse = {
  content: { 'application/octet-stream': { schema: PlantingActivityContentsSchema } },
  description: 'Partial Result',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: Type.String(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const FetchResourceOwnerOkResponse = {
  content: { 'application/json': { schema: ResourceOwnerSchema } },
  description: 'OK',
}
export const FetchScoutingObservationAttachmentContentsOkResponse = {
  content: {
    'image/jpeg': { schema: ScoutingObservationAttachmentContentsSchema },
    'image/png': { schema: ScoutingObservationAttachmentContentsSchema },
  },
  description: 'OK',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: Type.String(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: Type.String(),
    },
  },
}
export const FetchScoutingObservationAttachmentContentsPartialResponse = {
  content: { 'image/jpeg': { schema: ScoutingObservationAttachmentContentsSchema } },
  description: 'Partial Result',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: Type.String(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const FetchScoutingObservationAttachmentsOkResponse = {
  content: { 'application/json': { schema: ScoutingObservationAttachmentsSchema } },
  description: 'OK',
}
export const FetchScoutingObservationAttachmentsPartialResponse = {
  content: { 'application/json': { schema: ScoutingObservationAttachmentsSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: Type.String(),
    },
  },
}
export const FetchScoutingObservationByIdOkResponse = {
  content: { 'application/json': { schema: ScoutingObservationSchema } },
  description: 'Returns the requested scouting observation.',
  headers: { 'X-Http-Request-Id': { schema: Type.String() } },
}
export const FetchScoutingObservationsOkResponse = {
  content: { 'application/json': { schema: ScoutingObservationsSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: Type.String() },
  },
}
export const FetchScoutingObservationsPartialResponse = {
  content: { 'application/json': { schema: ScoutingObservationsSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: Type.String(),
    },
  },
}
export const FetchUploadStatusByIdOkResponse = {
  content: { 'application/json': { schema: UploadStatusSchema } },
  description: 'OK',
}
export const FetchUploadStatusesOkResponse = {
  content: { 'application/json': { schema: UploadStatusesSchema } },
  description: 'OK',
}
export const HealthzOkResponse = {
  content: { 'application/json': { schema: EmptySchema } },
  description: '200 response',
}
export const PostExportOkResponse = {
  content: { 'application/json': { schema: CreatedExportSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const PostUploadOkResponse = {
  content: { 'application/json': { schema: CreatedUploadSchema } },
  description: 'Returns a new upload with ID used to PUT file contents.',
  headers: { 'X-Http-Request-Id': { schema: Type.String() } },
}
export const ReportConflictResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Conflict (Report generation is still in progress)',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const ReportGoneResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Gone (Report is expired)',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Type.String(),
    },
  },
}
export const UploadBoundaryOkResponse = {
  content: { 'application/json': { schema: UploadedBoundaryIdSchema } },
  description: 'OK',
}
