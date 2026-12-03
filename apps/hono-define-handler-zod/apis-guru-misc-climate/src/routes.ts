import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApplicationActivitySummarySchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the application activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
  endTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  fieldIds: z
    .array(z.string())
    .meta({ description: 'Array of field ids associated the application activity.' }),
  id: z.uuid().meta({ description: 'The id of an application activity.' }),
  length: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The size in bytes of the raw application activity file.' }),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the application activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
})

export type ApplicationActivitySummary = z.infer<typeof ApplicationActivitySummarySchema>

export const ApplicationActivitiesSchema = z
  .object({ results: z.array(ApplicationActivitySummarySchema) })
  .meta({ description: 'A batch of application activities' })

export type ApplicationActivities = z.infer<typeof ApplicationActivitiesSchema>

export const BinaryDataSchema = z.file().meta({ description: 'Binary contents' })

export type BinaryData = z.infer<typeof BinaryDataSchema>

export const ApplicationActivityContentsSchema = z.object({ body: BinaryDataSchema })

export type ApplicationActivityContents = z.infer<typeof ApplicationActivityContentsSchema>

export const AreaSchema = z
  .object({ q: z.float32(), u: z.string() })
  .meta({
    description: 'Area with units. Units are always "hectare".',
    examples: [{ q: 1, u: 'hectare' }],
  })

export type Area = z.infer<typeof AreaSchema>

export const BinarySchema = z.file()

export type Binary = z.infer<typeof BinarySchema>

export const GeometrySchema = z
  .object({ coordinates: z.array(z.string()), type: z.enum(['Point', 'Polygon', 'MultiPolygon']) })
  .meta({ description: 'GeoJSON', examples: [{ coordinates: [0, 0], type: 'Point' }] })

export type Geometry = z.infer<typeof GeometrySchema>

export const PointSchema = z
  .object({ coordinates: z.array(z.float32()), type: z.string() })
  .meta({ examples: [{ coordinates: [-122.2, 38.1], type: 'Point' }] })

export type Point = z.infer<typeof PointSchema>

export const BoundaryPropertiesSchema = z
  .object({ area: AreaSchema, centroid: PointSchema })
  .meta({ description: 'Properties map.' })

export type BoundaryProperties = z.infer<typeof BoundaryPropertiesSchema>

export const BoundarySchema = z
  .object({
    geometry: GeometrySchema,
    id: z.uuid(),
    properties: BoundaryPropertiesSchema,
    type: z.literal('Feature'),
  })
  .meta({ description: 'Arbitrary boundary.  GeoJSON Feature.' })

export type Boundary = z.infer<typeof BoundarySchema>

export const BoundariesSchema = z
  .object({ features: z.array(BoundarySchema), type: z.literal('FeatureCollection') })
  .meta({ description: 'A batch of boundary results' })

export type Boundaries = z.infer<typeof BoundariesSchema>

export const BoundariesQuerySchema = z.object({
  ids: z.array(z.uuid().meta({ description: 'Unique identifier for the boundary.' })),
})

export type BoundariesQuery = z.infer<typeof BoundariesQuerySchema>

export const BoundaryUploadSchema = z
  .object({ geometry: GeometrySchema })
  .meta({ description: 'Arbitrary boundary in a geometry map' })

export type BoundaryUpload = z.infer<typeof BoundaryUploadSchema>

export const CreatedExportSchema = z.object({
  id: z.uuid().meta({ description: 'Unique identifier for the export.' }),
})

export type CreatedExport = z.infer<typeof CreatedExportSchema>

export const CreatedUploadSchema = z
  .uuid()
  .meta({ description: 'Successfully created upload request' })

export type CreatedUpload = z.infer<typeof CreatedUploadSchema>

export const EmptySchema = z.object({})

export type Empty = z.infer<typeof EmptySchema>

export const ErrorSchema = z.object({
  error: z
    .object({
      code: z.string(),
      id: z.uuid(),
      message: z.string().meta({ description: 'Description of the error encountered.' }),
    })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ExportSchema = z
  .object({
    contentType: z
      .enum(['application/vnd.climate.acrsi.geojson', 'application/vnd.climate.harvest.geojson'])
      .meta({
        description:
          'Content type representing data being exported (e.g. application/vnd.climate.acrsi.geojson).',
      }),
    definition: z
      .object({})
      .meta({
        description:
          "Additional specifications for a client's data export request, dependent on the content type.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Client request to export data from a user.' })

export type Export = z.infer<typeof ExportSchema>

export const ExportContentsSchema = z.object({ body: BinaryDataSchema })

export type ExportContents = z.infer<typeof ExportContentsSchema>

export const ExportStatusSchema = z.object({
  checksum: z
    .string()
    .meta({ description: "Base64 encoded MD5 hash of the export's contents." })
    .exactOptional(),
  error: z
    .string()
    .meta({ description: 'Message indicating reason for validation failure.' })
    .exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: "Size of the export's contents in bytes." })
    .exactOptional(),
  status: z
    .enum(['PROCESSING', 'INVALID', 'EXPIRED', 'COMPLETED', 'NO_DATA'])
    .meta({
      description:
        'Current status of the export request:\n  * `PROCESSING` - Export request has been received by Climate and is being processed.\n  * `INVALID` - Export request has failed validity check.\n  * `EXPIRED` - Export contents have expired, and are no longer available for retrieval.\n  * `COMPLETED` - The export request has been successfully processed, and its contents are available for retrieval.\n  * `NO_DATA` - The export request completed successfully but generated no data.\n',
    }),
  xNextToken: z
    .string()
    .meta({
      description:
        "Token which may be used when executing an identical export in\nthe future, but which only wants export data which was not\npreviously exported.\nAssume a given field export request matches 12 fields today. And\ntomorrow it matches 15 fields. By passing the xNextToken in the\ndefinition section of tomorrow's field export request, only the\n3 additional fields would be exported. Note, all other parameters\npassed in the definition section must be identical to the original\nrequest.\n",
    })
    .exactOptional(),
})

export type ExportStatus = z.infer<typeof ExportStatusSchema>

export const FarmOrganizationSchema = z
  .object({
    id: z.uuid().meta({ description: 'Unique identifier for a farm organization.' }),
    name: z.string().meta({ description: 'Name of the farm organization.' }),
    type: z.literal('farm').meta({ description: 'Type of the farm organization.' }),
  })
  .meta({
    description: 'Logical representation of a farm organization with a name and type.',
    examples: [{ id: '00000000-0000-0000-0000-000000000000', name: 'Back Forty', type: 'farm' }],
  })

export type FarmOrganization = z.infer<typeof FarmOrganizationSchema>

export const ParentSchema = z
  .object({
    id: z.uuid().meta({ description: 'Unique identifier for the parent of a farm organization.' }),
    type: z.literal('farm').meta({ description: 'Type of the parent of a farm organization.' }),
  })
  .meta({ description: 'A minimal set of attributes regarding the parent of a farm organization.' })

export type Parent = z.infer<typeof ParentSchema>

export const FieldSchema = z
  .object({
    boundaryId: z
      .uuid()
      .meta({ description: "Unique identifier for the current Field's Boundary." }),
    id: z.uuid().meta({ description: 'Unique identifier for a Field.' }),
    name: z.string().meta({ description: 'Name of the Field.' }),
    parent: ParentSchema,
    resourceOwnerId: z
      .uuid()
      .meta({ description: 'Unique identifier of the resource owner that owns the Field.' }),
  })
  .meta({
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
  })

export type Field = z.infer<typeof FieldSchema>

export const FieldsSchema = z
  .object({ results: z.array(FieldSchema) })
  .meta({ description: 'A batch of field results' })

export type Fields = z.infer<typeof FieldsSchema>

export const HarvestActivitySummarySchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the harvest activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
  endTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  fieldIds: z
    .array(z.string())
    .meta({ description: 'Array of field ids associated the harvest activity.' }),
  id: z.uuid().meta({ description: 'The id of a harvest activity.' }),
  length: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The size in bytes of the raw harvest activity file.' }),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the harvest activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
})

export type HarvestActivitySummary = z.infer<typeof HarvestActivitySummarySchema>

export const HarvestActivitiesSchema = z
  .object({ results: z.array(HarvestActivitySummarySchema) })
  .meta({ description: 'A batch of harvest activities' })

export type HarvestActivities = z.infer<typeof HarvestActivitiesSchema>

export const HarvestActivityContentsSchema = z.object({ body: BinaryDataSchema })

export type HarvestActivityContents = z.infer<typeof HarvestActivityContentsSchema>

export const MetadataSchema = z.any()

export type Metadata = z.infer<typeof MetadataSchema>

export const OperationSchema = z
  .object({
    id: z.uuid().meta({ description: 'Unique identifier for the operation.' }),
    name: z.string().meta({ description: 'Name of the operation.' }),
    resourceOwnerId: z
      .uuid()
      .meta({ description: 'Unique identifier of the resource owner that owns the Operation.' }),
  })
  .meta({
    description: 'Logical representation of an operation with a name and resource owner.',
    examples: [
      {
        id: '00000000-0000-0000-0000-000000000000',
        name: 'Back Forty',
        resourceOwnerId: '00000000-0000-0000-0000-000000000000',
      },
    ],
  })

export type Operation = z.infer<typeof OperationSchema>

export const OperationsSchema = z
  .object({ results: z.array(OperationSchema) })
  .meta({ description: 'A batch of operation results.' })

export type Operations = z.infer<typeof OperationsSchema>

export const PlantingActivitySummarySchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the planting activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
  endTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  fieldIds: z
    .array(z.string())
    .meta({ description: 'Array of field ids associated the planting activity.' }),
  id: z.uuid().meta({ description: 'The id of a planting activity.' }),
  length: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The size in bytes of the raw planting activity file.' }),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the planting activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
})

export type PlantingActivitySummary = z.infer<typeof PlantingActivitySummarySchema>

export const PlantingActivitiesSchema = z
  .object({ results: z.array(PlantingActivitySummarySchema) })
  .meta({ description: 'A batch of planting activities' })

export type PlantingActivities = z.infer<typeof PlantingActivitiesSchema>

export const PlantingActivityContentsSchema = z.object({ body: BinaryDataSchema })

export type PlantingActivityContents = z.infer<typeof PlantingActivityContentsSchema>

export const ResourceOwnerSchema = z.object({ email: z.string(), id: z.uuid(), name: z.string() })

export type ResourceOwner = z.infer<typeof ResourceOwnerSchema>

export const ScoutingTagSchema = z.object({ code: z.string() })

export type ScoutingTag = z.infer<typeof ScoutingTagSchema>

export const ScoutingObservationSchema = z.object({
  endTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  fieldIds: z
    .array(z.string())
    .meta({ description: 'Array of field ids associated with this observation.' }),
  id: z.uuid().meta({ description: 'The id of a scouting observation.' }),
  location: GeometrySchema.meta({
    description: 'Where the scouting observation occurred.  GeoJson in WGS84.',
  }),
  locationDisplayColor: z
    .enum(['#307af7', '#38d753', '#b037e4', '#ef3e3e', '#f7ec41', '#ff8439', '#808080'])
    .meta({
      description:
        'Color of scouting pin assigned in the Climate FieldView app.\nLimited in the Ux to a set of RGB values.\n* #307af7\n* #38d753\n* #b037e4\n* #ef3e3e\n* #f7ec41\n* #ff8439\n* #808080\n',
    }),
  note: z
    .string()
    .meta({ description: 'The text of the scouting observation. Maximum of 4000 characters.' }),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  status: z
    .enum(['ACTIVE', 'DELETED'])
    .meta({ description: 'The status of the scouting observation For example : ACTIVE, DELETED' }),
  tags: z
    .array(ScoutingTagSchema)
    .meta({
      description:
        'For example, ROCK_STONE, PONDING_WET, HAIL Maximum 20 tags allowed, 40 characters per tag.',
    }),
  timespan: z.enum(['PERMANENT', 'SEASONAL']).meta({ description: 'Permanent or seasonal' }),
  title: z
    .string()
    .meta({
      description:
        'The title or summary of the scouting observation. 40 Characters long, no emojis, and leading and trailing whitespace will be trimmed.',
    }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
})

export type ScoutingObservation = z.infer<typeof ScoutingObservationSchema>

export const ScoutingObservationAttachmentSchema = z.object({
  contentType: z
    .string()
    .meta({ description: 'The content type of the attachment, e.g. image/png.' }),
  id: z.uuid().meta({ description: 'id of the attachment' }),
  length: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of bytes in the attachment.' }),
  status: z
    .enum(['ACTIVE', 'DELETED'])
    .meta({ description: 'The status of the attachment. For example : ACTIVE, DELETED' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the attachment was last updated.\nTime in ISO 8601 format with UTC timezone, 3 fractional seconds.\n(https://tools.ietf.org/html/rfc3339)\n',
    }),
})

export type ScoutingObservationAttachment = z.infer<typeof ScoutingObservationAttachmentSchema>

export const ScoutingObservationAttachmentContentsSchema = z.object({ body: BinaryDataSchema })

export type ScoutingObservationAttachmentContents = z.infer<
  typeof ScoutingObservationAttachmentContentsSchema
>

export const ScoutingObservationAttachmentsSchema = z
  .object({ results: z.array(ScoutingObservationAttachmentSchema) })
  .meta({ description: 'A batch of scouting attachments' })

export type ScoutingObservationAttachments = z.infer<typeof ScoutingObservationAttachmentsSchema>

export const ScoutingObservationSummarySchema = z.object({
  endTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  id: z.uuid().meta({ description: 'The id of a scouting observation.' }),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
})

export type ScoutingObservationSummary = z.infer<typeof ScoutingObservationSummarySchema>

export const ScoutingObservationsSchema = z
  .object({ results: z.array(ScoutingObservationSummarySchema) })
  .meta({ description: 'A batch of scouting observations' })

export type ScoutingObservations = z.infer<typeof ScoutingObservationsSchema>

export const UploadSchema = z
  .object({
    contentType: z
      .enum([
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
      ])
      .meta({
        description:
          'Content type representing data being uploaded (e.g. image/vnd.climate.rgb.geotiff)',
      }),
    length: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Content size in bytes' }),
    md5: z.string().meta({ description: 'Base64 encoded md5 hash of the content' }),
    metadata: MetadataSchema.exactOptional(),
  })
  .meta({ description: 'Client request to upload data for a user.' })

export type Upload = z.infer<typeof UploadSchema>

export const UploadStatusSchema = z.object({
  id: z.uuid().meta({ description: 'Unique identifier for the upload.' }),
  status: z
    .enum(['UPLOADING', 'INVALID', 'PENDING', 'INBOX', 'DECLINED', 'IMPORTING', 'SUCCESS'])
    .meta({
      description:
        'Current status of the upload:\n  * `UPLOADING` - Uploading has started, parts are still coming in.\n  * `INVALID` - Upload has failed validity check.\n  * `PENDING` - Upload has been received by Climate and is being processed.\n  * `INBOX` - The upload is awaiting user acceptance in their Data Inbox.\n  * `DECLINED` - The user has declined the upload in their Data Inbox.\n  * `IMPORTING` - The user has accepted the upload and it is being imported into their account.\n  * `SUCCESS` - The upload has been successfully imported.\n',
    }),
})

export type UploadStatus = z.infer<typeof UploadStatusSchema>

export const UploadStatusQuerySchema = z.object({
  ids: z.array(z.uuid().meta({ description: 'Unique identifier for the upload.' })),
})

export type UploadStatusQuery = z.infer<typeof UploadStatusQuerySchema>

export const UploadStatusesSchema = z.object({ results: z.array(UploadStatusSchema) })

export type UploadStatuses = z.infer<typeof UploadStatusesSchema>

export const UploadedBoundaryIdSchema = z
  .object({ id: z.uuid() })
  .meta({ description: 'Unique identifier of a successfully uploaded boundary' })

export type UploadedBoundaryId = z.infer<typeof UploadedBoundaryIdSchema>

export const AcceptParamsSchema = z.string()
export const ApplicationActivityIdParamsSchema = z.uuid()
export const BinaryContentTypeParamsSchema = z.string()
export const BoundaryIdParamsSchema = z.uuid()
export const ContentRangeParamsSchema = z.string()
export const ExportIdParamsSchema = z.uuid()
export const FarmOrganizationIdParamsSchema = z.uuid()
export const FarmOrganizationTypeParamsSchema = z.literal('farm')
export const FieldIdParamsSchema = z.uuid()
export const HarvestActivityIdParamsSchema = z.uuid()
export const OccurredAfterParamsSchema = z.iso.datetime({ offset: true })
export const OccurredBeforeParamsSchema = z.iso.datetime({ offset: true })
export const OptionalFieldNamePrefixParamsSchema = z.string()
export const OptionalResourceOwnerIdParamsSchema = z.uuid()
export const OptionalResourceOwnerIdListParamsSchema = z.string()
export const PlantingActivityIdParamsSchema = z.uuid()
export const RangeParamsSchema = z.string()
export const ResourceOwnerIdParamsSchema = z.uuid()
export const ScoutingObservationAttachmentIdParamsSchema = z.uuid()
export const ScoutingObservationIdParamsSchema = z.uuid()
export const UpdatedAfterParamsSchema = z.iso.datetime({ offset: true })
export const UploadIdParamsSchema = z.uuid()
export const XLimitParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32().min(1).max(100),
)
export const XNextTokenParamsSchema = z.string()
export const XRecipientEmailParamsSchema = z.string()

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
      schema: z.string(),
    },
  },
}
export const _204Response = {
  description: 'No Content',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const _304Response = {
  content: { 'application/json': { schema: EmptySchema } },
  description: 'Not Modified',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
    'X-Next-Token': {
      description: 'A token which may be used to poll for updates.',
      schema: z.string(),
    },
  },
}
export const _400Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Bad Input',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const _401Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Unauthorized',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const _403Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Forbidden',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const _404Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Not Found',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const _409Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Conflict',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const _410Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Gone',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const _416Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Range Not Satisfiable',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const _429Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Too Many Requests',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const _500Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Internal Server Error',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const _503Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Server Busy',
  headers: {
    'Retry-After': {
      description: 'Number of seconds to wait before retrying the request.',
      schema: z.int32(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const FetchApplicationActivitiesOkResponse = {
  content: { 'application/json': { schema: ApplicationActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: z.string() },
  },
}
export const FetchApplicationActivitiesPartialResponse = {
  content: { 'application/json': { schema: ApplicationActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: z.string(),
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
      schema: z.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: z.string(),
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
      schema: z.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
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
      schema: z.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const FetchExportStatusByIdOkResponse = {
  content: { 'application/json': { schema: ExportStatusSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const FetchFarmOrganizationByTypeAndIdOkResponse = {
  content: { 'application/json': { schema: FarmOrganizationSchema } },
  description: 'Returns the requested farm organization.',
  headers: { 'X-Http-Request-Id': { schema: z.string() } },
}
export const FetchFieldByIdOkResponse = {
  content: { 'application/json': { schema: FieldSchema } },
  description: 'Returns the requested Field.',
  headers: { 'X-Http-Request-Id': { schema: z.string() } },
}
export const FetchFieldsOkResponse = {
  content: { 'application/json': { schema: FieldsSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: z.string() },
  },
}
export const FetchFieldsPartialResponse = {
  content: { 'application/json': { schema: FieldsSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: z.string(),
    },
  },
}
export const FetchHarvestActivitiesOkResponse = {
  content: { 'application/json': { schema: HarvestActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: z.string() },
  },
}
export const FetchHarvestActivitiesPartialResponse = {
  content: { 'application/json': { schema: HarvestActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: z.string(),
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
      schema: z.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: z.string(),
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
      schema: z.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const FetchOperationsOkResponse = {
  content: { 'application/json': { schema: OperationsSchema } },
  description: 'Returns the requested operations.',
  headers: { 'X-Http-Request-Id': { schema: z.string() } },
}
export const FetchPlantingActivitiesOkResponse = {
  content: { 'application/json': { schema: PlantingActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: z.string() },
  },
}
export const FetchPlantingActivitiesPartialResponse = {
  content: { 'application/json': { schema: PlantingActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: z.string(),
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
      schema: z.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: z.string(),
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
      schema: z.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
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
      schema: z.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: z.string(),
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
      schema: z.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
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
      schema: z.string(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: z.string(),
    },
  },
}
export const FetchScoutingObservationByIdOkResponse = {
  content: { 'application/json': { schema: ScoutingObservationSchema } },
  description: 'Returns the requested scouting observation.',
  headers: { 'X-Http-Request-Id': { schema: z.string() } },
}
export const FetchScoutingObservationsOkResponse = {
  content: { 'application/json': { schema: ScoutingObservationsSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: z.string() },
  },
}
export const FetchScoutingObservationsPartialResponse = {
  content: { 'application/json': { schema: ScoutingObservationsSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: z.string(),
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
      schema: z.string(),
    },
  },
}
export const PostUploadOkResponse = {
  content: { 'application/json': { schema: CreatedUploadSchema } },
  description: 'Returns a new upload with ID used to PUT file contents.',
  headers: { 'X-Http-Request-Id': { schema: z.string() } },
}
export const ReportConflictResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Conflict (Report generation is still in progress)',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const ReportGoneResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Gone (Report is expired)',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: z.string(),
    },
  },
}
export const UploadBoundaryOkResponse = {
  content: { 'application/json': { schema: UploadedBoundaryIdSchema } },
  description: 'OK',
}

export const postV4BoundariesHandler = defineHandler({
  json: BoundaryUploadSchema,
  response: UploadedBoundaryIdSchema,
})

export const postV4BoundariesQueryHandler = defineHandler({
  json: BoundariesQuerySchema,
  response: BoundariesSchema,
})

export const getV4BoundariesBoundaryIdHandler = defineHandler({
  param: z.object({ boundaryId: z.uuid() }),
  response: BoundarySchema,
})

export const postV4ExportsHandler = defineHandler({
  json: ExportSchema,
  response: CreatedExportSchema,
})

export const getV4ExportsExportIdContentsHandler = defineHandler({
  param: z.object({ exportId: z.uuid() }),
  header: z.object({ accept: z.string(), range: z.string() }),
})

export const getV4ExportsExportIdStatusHandler = defineHandler({
  param: z.object({ exportId: z.uuid() }),
  response: ExportStatusSchema,
})

export const getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdHandler = defineHandler({
  param: z.object({ farmOrganizationType: z.literal('farm'), farmOrganizationId: z.uuid() }),
  response: FarmOrganizationSchema,
})

export const getV4FieldsHandler = defineHandler({
  query: z.object({ fieldName: z.string().exactOptional() }),
  header: z.object({
    'x-next-token': z.string().exactOptional(),
    'x-limit': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
  }),
  response: FieldsSchema,
})

export const getV4FieldsAllHandler = defineHandler({
  query: z.object({ fieldName: z.string().exactOptional() }),
  header: z.object({
    'x-next-token': z.string().exactOptional(),
    'x-limit': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
  }),
  response: FieldsSchema,
})

export const getV4FieldsFieldIdHandler = defineHandler({
  param: z.object({ fieldId: z.uuid() }),
  response: FieldSchema,
})

export const getV4LayersAsAppliedHandler = defineHandler({
  query: z.object({
    resourceOwnerId: z.uuid().exactOptional(),
    occurredAfter: z.iso.datetime({ offset: true }).exactOptional(),
    occurredBefore: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  header: z.object({
    accept: z.string(),
    'x-next-token': z.string().exactOptional(),
    'x-limit': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
  }),
  response: ApplicationActivitiesSchema,
})

export const getV4LayersAsAppliedActivityIdContentsHandler = defineHandler({
  param: z.object({ activityId: z.uuid() }),
  header: z.object({ accept: z.string(), range: z.string() }),
})

export const getV4LayersAsHarvestedHandler = defineHandler({
  query: z.object({
    resourceOwnerId: z.uuid().exactOptional(),
    occurredAfter: z.iso.datetime({ offset: true }).exactOptional(),
    occurredBefore: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  header: z.object({
    accept: z.string(),
    'x-next-token': z.string().exactOptional(),
    'x-limit': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
  }),
  response: HarvestActivitiesSchema,
})

export const getV4LayersAsHarvestedActivityIdContentsHandler = defineHandler({
  param: z.object({ activityId: z.uuid() }),
  header: z.object({ accept: z.string(), range: z.string() }),
})

export const getV4LayersAsPlantedHandler = defineHandler({
  query: z.object({
    resourceOwnerId: z.uuid().exactOptional(),
    occurredAfter: z.iso.datetime({ offset: true }).exactOptional(),
    occurredBefore: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  header: z.object({
    accept: z.string(),
    'x-next-token': z.string().exactOptional(),
    'x-limit': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
  }),
  response: PlantingActivitiesSchema,
})

export const getV4LayersAsPlantedActivityIdContentsHandler = defineHandler({
  param: z.object({ activityId: z.uuid() }),
  header: z.object({ accept: z.string(), range: z.string() }),
})

export const getV4LayersScoutingObservationsHandler = defineHandler({
  query: z.object({
    occurredAfter: z.iso.datetime({ offset: true }).exactOptional(),
    occurredBefore: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  header: z.object({
    'x-next-token': z.string().exactOptional(),
    'x-limit': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
  }),
  response: ScoutingObservationsSchema,
})

export const getV4LayersScoutingObservationsScoutingObservationIdHandler = defineHandler({
  param: z.object({ scoutingObservationId: z.uuid() }),
  response: ScoutingObservationSchema,
})

export const getV4LayersScoutingObservationsScoutingObservationIdAttachmentsHandler = defineHandler(
  {
    param: z.object({ scoutingObservationId: z.uuid() }),
    header: z.object({
      'x-next-token': z.string().exactOptional(),
      'x-limit': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .exactOptional(),
    }),
    response: ScoutingObservationAttachmentsSchema,
  },
)

export const getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsHandler =
  defineHandler({
    param: z.object({ scoutingObservationId: z.uuid(), attachmentId: z.uuid() }),
    header: z.object({ accept: z.string(), range: z.string() }),
  })

export const getV4OperationsAllHandler = defineHandler({
  query: z.object({ resourceOwnerId: z.string().exactOptional() }),
  response: OperationsSchema,
})

export const getV4ResourceOwnersResourceOwnerIdHandler = defineHandler({
  param: z.object({ resourceOwnerId: z.uuid() }),
  response: ResourceOwnerSchema,
})

export const postV4UploadsHandler = defineHandler({
  header: z.object({ 'x-recipient-email': z.string().exactOptional() }),
  json: UploadSchema,
  response: CreatedUploadSchema,
})

export const postV4UploadsStatusQueryHandler = defineHandler({
  json: UploadStatusQuerySchema,
  response: UploadStatusesSchema,
})

export const putV4UploadsUploadIdHandler = defineHandler({
  param: z.object({ uploadId: z.uuid() }),
  header: z.object({ 'content-range': z.string(), 'content-type': z.string() }),
})

export const getV4UploadsUploadIdStatusHandler = defineHandler({
  param: z.object({ uploadId: z.uuid() }),
  response: UploadStatusSchema,
})
