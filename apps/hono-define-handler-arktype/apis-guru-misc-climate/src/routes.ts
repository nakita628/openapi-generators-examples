import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApplicationActivitySummarySchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the application activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
  endTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  fieldIds: type('string[]').describe('Array of field ids associated the application activity.'),
  id: type('string.uuid').describe('The id of an application activity.'),
  length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size in bytes of the raw application activity file.'),
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the application activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
})

export type ApplicationActivitySummary = typeof ApplicationActivitySummarySchema.infer

export const ApplicationActivitiesSchema = type({
  results: type(ApplicationActivitySummarySchema).array(),
}).describe('A batch of application activities')

export type ApplicationActivities = typeof ApplicationActivitiesSchema.infer

export const BinaryDataSchema = type('File').describe('Binary contents')

export type BinaryData = typeof BinaryDataSchema.infer

export const ApplicationActivityContentsSchema = type({ body: BinaryDataSchema })

export type ApplicationActivityContents = typeof ApplicationActivityContentsSchema.infer

export const AreaSchema = type({
  q: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  u: 'string',
}).describe('Area with units. Units are always "hectare".')

export type Area = typeof AreaSchema.infer

export const BinarySchema = type('File')

export type Binary = typeof BinarySchema.infer

export const GeometrySchema = type({
  coordinates: 'string[]',
  type: "'Point' | 'Polygon' | 'MultiPolygon'",
}).describe('GeoJSON')

export type Geometry = typeof GeometrySchema.infer

export const PointSchema = type({
  coordinates: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).array(),
  type: 'string',
})

export type Point = typeof PointSchema.infer

export const BoundaryPropertiesSchema = type({ area: AreaSchema, centroid: PointSchema }).describe(
  'Properties map.',
)

export type BoundaryProperties = typeof BoundaryPropertiesSchema.infer

export const BoundarySchema = type({
  geometry: GeometrySchema,
  id: 'string.uuid',
  properties: BoundaryPropertiesSchema,
  type: "'Feature'",
}).describe('Arbitrary boundary.  GeoJSON Feature.')

export type Boundary = typeof BoundarySchema.infer

export const BoundariesSchema = type({
  features: type(BoundarySchema).array(),
  type: "'FeatureCollection'",
}).describe('A batch of boundary results')

export type Boundaries = typeof BoundariesSchema.infer

export const BoundariesQuerySchema = type({
  ids: type(type('string.uuid').describe('Unique identifier for the boundary.')).array(),
})

export type BoundariesQuery = typeof BoundariesQuerySchema.infer

export const BoundaryUploadSchema = type({ geometry: GeometrySchema }).describe(
  'Arbitrary boundary in a geometry map',
)

export type BoundaryUpload = typeof BoundaryUploadSchema.infer

export const CreatedExportSchema = type({
  id: type('string.uuid').describe('Unique identifier for the export.'),
})

export type CreatedExport = typeof CreatedExportSchema.infer

export const CreatedUploadSchema = type('string.uuid').describe(
  'Successfully created upload request',
)

export type CreatedUpload = typeof CreatedUploadSchema.infer

export const EmptySchema = type({})

export type Empty = typeof EmptySchema.infer

export const ErrorSchema = type({
  'error?': type({
    code: 'string',
    id: 'string.uuid',
    message: type('string').describe('Description of the error encountered.'),
  }),
})

export type Error = typeof ErrorSchema.infer

export const ExportSchema = type({
  contentType: type(
    "'application/vnd.climate.acrsi.geojson' | 'application/vnd.climate.harvest.geojson'",
  ).describe(
    'Content type representing data being exported (e.g. application/vnd.climate.acrsi.geojson).',
  ),
  'definition?': type({}).describe(
    "Additional specifications for a client's data export request, dependent on the content type.",
  ),
}).describe('Client request to export data from a user.')

export type Export = typeof ExportSchema.infer

export const ExportContentsSchema = type({ body: BinaryDataSchema })

export type ExportContents = typeof ExportContentsSchema.infer

export const ExportStatusSchema = type({
  'checksum?': type('string').describe("Base64 encoded MD5 hash of the export's contents."),
  'error?': type('string').describe('Message indicating reason for validation failure.'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Size of the export's contents in bytes."),
  status: type("'PROCESSING' | 'INVALID' | 'EXPIRED' | 'COMPLETED' | 'NO_DATA'").describe(
    'Current status of the export request:\n  * `PROCESSING` - Export request has been received by Climate and is being processed.\n  * `INVALID` - Export request has failed validity check.\n  * `EXPIRED` - Export contents have expired, and are no longer available for retrieval.\n  * `COMPLETED` - The export request has been successfully processed, and its contents are available for retrieval.\n  * `NO_DATA` - The export request completed successfully but generated no data.\n',
  ),
  'xNextToken?': type('string').describe(
    "Token which may be used when executing an identical export in\nthe future, but which only wants export data which was not\npreviously exported.\nAssume a given field export request matches 12 fields today. And\ntomorrow it matches 15 fields. By passing the xNextToken in the\ndefinition section of tomorrow's field export request, only the\n3 additional fields would be exported. Note, all other parameters\npassed in the definition section must be identical to the original\nrequest.\n",
  ),
})

export type ExportStatus = typeof ExportStatusSchema.infer

export const FarmOrganizationSchema = type({
  id: type('string.uuid').describe('Unique identifier for a farm organization.'),
  name: type('string').describe('Name of the farm organization.'),
  type: type("'farm'").describe('Type of the farm organization.'),
}).describe('Logical representation of a farm organization with a name and type.')

export type FarmOrganization = typeof FarmOrganizationSchema.infer

export const ParentSchema = type({
  id: type('string.uuid').describe('Unique identifier for the parent of a farm organization.'),
  type: type("'farm'").describe('Type of the parent of a farm organization.'),
}).describe('A minimal set of attributes regarding the parent of a farm organization.')

export type Parent = typeof ParentSchema.infer

export const FieldSchema = type({
  boundaryId: type('string.uuid').describe("Unique identifier for the current Field's Boundary."),
  id: type('string.uuid').describe('Unique identifier for a Field.'),
  name: type('string').describe('Name of the Field.'),
  parent: ParentSchema,
  resourceOwnerId: type('string.uuid').describe(
    'Unique identifier of the resource owner that owns the Field.',
  ),
}).describe(
  'Logical representation of a Field with a name.  Spatial attributes of the Field are provided in the Boundary.',
)

export type Field = typeof FieldSchema.infer

export const FieldsSchema = type({ results: type(FieldSchema).array() }).describe(
  'A batch of field results',
)

export type Fields = typeof FieldsSchema.infer

export const HarvestActivitySummarySchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the harvest activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
  endTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  fieldIds: type('string[]').describe('Array of field ids associated the harvest activity.'),
  id: type('string.uuid').describe('The id of a harvest activity.'),
  length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size in bytes of the raw harvest activity file.'),
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the harvest activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
})

export type HarvestActivitySummary = typeof HarvestActivitySummarySchema.infer

export const HarvestActivitiesSchema = type({
  results: type(HarvestActivitySummarySchema).array(),
}).describe('A batch of harvest activities')

export type HarvestActivities = typeof HarvestActivitiesSchema.infer

export const HarvestActivityContentsSchema = type({ body: BinaryDataSchema })

export type HarvestActivityContents = typeof HarvestActivityContentsSchema.infer

export const MetadataSchema = type('unknown')

export type Metadata = typeof MetadataSchema.infer

export const OperationSchema = type({
  id: type('string.uuid').describe('Unique identifier for the operation.'),
  name: type('string').describe('Name of the operation.'),
  resourceOwnerId: type('string.uuid').describe(
    'Unique identifier of the resource owner that owns the Operation.',
  ),
}).describe('Logical representation of an operation with a name and resource owner.')

export type Operation = typeof OperationSchema.infer

export const OperationsSchema = type({ results: type(OperationSchema).array() }).describe(
  'A batch of operation results.',
)

export type Operations = typeof OperationsSchema.infer

export const PlantingActivitySummarySchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the planting activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
  endTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  fieldIds: type('string[]').describe('Array of field ids associated the planting activity.'),
  id: type('string.uuid').describe('The id of a planting activity.'),
  length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size in bytes of the raw planting activity file.'),
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the planting activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
})

export type PlantingActivitySummary = typeof PlantingActivitySummarySchema.infer

export const PlantingActivitiesSchema = type({
  results: type(PlantingActivitySummarySchema).array(),
}).describe('A batch of planting activities')

export type PlantingActivities = typeof PlantingActivitiesSchema.infer

export const PlantingActivityContentsSchema = type({ body: BinaryDataSchema })

export type PlantingActivityContents = typeof PlantingActivityContentsSchema.infer

export const ResourceOwnerSchema = type({ email: 'string', id: 'string.uuid', name: 'string' })

export type ResourceOwner = typeof ResourceOwnerSchema.infer

export const ScoutingTagSchema = type({ code: 'string' })

export type ScoutingTag = typeof ScoutingTagSchema.infer

export const ScoutingObservationSchema = type({
  endTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  fieldIds: type('string[]').describe('Array of field ids associated with this observation.'),
  id: type('string.uuid').describe('The id of a scouting observation.'),
  location: GeometrySchema.describe('Where the scouting observation occurred.  GeoJson in WGS84.'),
  locationDisplayColor: type(
    "'#307af7' | '#38d753' | '#b037e4' | '#ef3e3e' | '#f7ec41' | '#ff8439' | '#808080'",
  ).describe(
    'Color of scouting pin assigned in the Climate FieldView app.\nLimited in the Ux to a set of RGB values.\n* #307af7\n* #38d753\n* #b037e4\n* #ef3e3e\n* #f7ec41\n* #ff8439\n* #808080\n',
  ),
  note: type('string').describe(
    'The text of the scouting observation. Maximum of 4000 characters.',
  ),
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  status: type("'ACTIVE' | 'DELETED'").describe(
    'The status of the scouting observation For example : ACTIVE, DELETED',
  ),
  tags: type(ScoutingTagSchema)
    .array()
    .describe(
      'For example, ROCK_STONE, PONDING_WET, HAIL Maximum 20 tags allowed, 40 characters per tag.',
    ),
  timespan: type("'PERMANENT' | 'SEASONAL'").describe('Permanent or seasonal'),
  title: type('string').describe(
    'The title or summary of the scouting observation. 40 Characters long, no emojis, and leading and trailing whitespace will be trimmed.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
})

export type ScoutingObservation = typeof ScoutingObservationSchema.infer

export const ScoutingObservationAttachmentSchema = type({
  contentType: type('string').describe('The content type of the attachment, e.g. image/png.'),
  id: type('string.uuid').describe('id of the attachment'),
  length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of bytes in the attachment.'),
  status: type("'ACTIVE' | 'DELETED'").describe(
    'The status of the attachment. For example : ACTIVE, DELETED',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the attachment was last updated.\nTime in ISO 8601 format with UTC timezone, 3 fractional seconds.\n(https://tools.ietf.org/html/rfc3339)\n',
  ),
})

export type ScoutingObservationAttachment = typeof ScoutingObservationAttachmentSchema.infer

export const ScoutingObservationAttachmentContentsSchema = type({ body: BinaryDataSchema })

export type ScoutingObservationAttachmentContents =
  typeof ScoutingObservationAttachmentContentsSchema.infer

export const ScoutingObservationAttachmentsSchema = type({
  results: type(ScoutingObservationAttachmentSchema).array(),
}).describe('A batch of scouting attachments')

export type ScoutingObservationAttachments = typeof ScoutingObservationAttachmentsSchema.infer

export const ScoutingObservationSummarySchema = type({
  endTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  id: type('string.uuid').describe('The id of a scouting observation.'),
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
})

export type ScoutingObservationSummary = typeof ScoutingObservationSummarySchema.infer

export const ScoutingObservationsSchema = type({
  results: type(ScoutingObservationSummarySchema).array(),
}).describe('A batch of scouting observations')

export type ScoutingObservations = typeof ScoutingObservationsSchema.infer

export const UploadSchema = type({
  contentType: type
    .enumerated(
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
    )
    .describe('Content type representing data being uploaded (e.g. image/vnd.climate.rgb.geotiff)'),
  length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Content size in bytes'),
  md5: type('string').describe('Base64 encoded md5 hash of the content'),
  'metadata?': MetadataSchema,
}).describe('Client request to upload data for a user.')

export type Upload = typeof UploadSchema.infer

export const UploadStatusSchema = type({
  id: type('string.uuid').describe('Unique identifier for the upload.'),
  status: type(
    "'UPLOADING' | 'INVALID' | 'PENDING' | 'INBOX' | 'DECLINED' | 'IMPORTING' | 'SUCCESS'",
  ).describe(
    'Current status of the upload:\n  * `UPLOADING` - Uploading has started, parts are still coming in.\n  * `INVALID` - Upload has failed validity check.\n  * `PENDING` - Upload has been received by Climate and is being processed.\n  * `INBOX` - The upload is awaiting user acceptance in their Data Inbox.\n  * `DECLINED` - The user has declined the upload in their Data Inbox.\n  * `IMPORTING` - The user has accepted the upload and it is being imported into their account.\n  * `SUCCESS` - The upload has been successfully imported.\n',
  ),
})

export type UploadStatus = typeof UploadStatusSchema.infer

export const UploadStatusQuerySchema = type({
  ids: type(type('string.uuid').describe('Unique identifier for the upload.')).array(),
})

export type UploadStatusQuery = typeof UploadStatusQuerySchema.infer

export const UploadStatusesSchema = type({ results: type(UploadStatusSchema).array() })

export type UploadStatuses = typeof UploadStatusesSchema.infer

export const UploadedBoundaryIdSchema = type({ id: 'string.uuid' }).describe(
  'Unique identifier of a successfully uploaded boundary',
)

export type UploadedBoundaryId = typeof UploadedBoundaryIdSchema.infer

export const AcceptParamsSchema = type('string')
export const ApplicationActivityIdParamsSchema = type('string.uuid')
export const BinaryContentTypeParamsSchema = type('string')
export const BoundaryIdParamsSchema = type('string.uuid')
export const ContentRangeParamsSchema = type('string')
export const ExportIdParamsSchema = type('string.uuid')
export const FarmOrganizationIdParamsSchema = type('string.uuid')
export const FarmOrganizationTypeParamsSchema = type("'farm'")
export const FieldIdParamsSchema = type('string.uuid')
export const HarvestActivityIdParamsSchema = type('string.uuid')
export const OccurredAfterParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const OccurredBeforeParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const OptionalFieldNamePrefixParamsSchema = type('string')
export const OptionalResourceOwnerIdParamsSchema = type('string.uuid')
export const OptionalResourceOwnerIdListParamsSchema = type('string')
export const PlantingActivityIdParamsSchema = type('string.uuid')
export const RangeParamsSchema = type('string')
export const ResourceOwnerIdParamsSchema = type('string.uuid')
export const ScoutingObservationAttachmentIdParamsSchema = type('string.uuid')
export const ScoutingObservationIdParamsSchema = type('string.uuid')
export const UpdatedAfterParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const UploadIdParamsSchema = type('string.uuid')
export const XLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  )
export const XNextTokenParamsSchema = type('string')
export const XRecipientEmailParamsSchema = type('string')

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
      schema: type('string'),
    },
  },
}
export const _204Response = {
  description: 'No Content',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const _304Response = {
  content: { 'application/json': { schema: EmptySchema } },
  description: 'Not Modified',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
    'X-Next-Token': {
      description: 'A token which may be used to poll for updates.',
      schema: type('string'),
    },
  },
}
export const _400Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Bad Input',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const _401Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Unauthorized',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const _403Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Forbidden',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const _404Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Not Found',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const _409Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Conflict',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const _410Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Gone',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const _416Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Range Not Satisfiable',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const _429Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Too Many Requests',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const _500Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Internal Server Error',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const _503Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Server Busy',
  headers: {
    'Retry-After': {
      description: 'Number of seconds to wait before retrying the request.',
      schema: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const FetchApplicationActivitiesOkResponse = {
  content: { 'application/json': { schema: ApplicationActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: type('string') },
  },
}
export const FetchApplicationActivitiesPartialResponse = {
  content: { 'application/json': { schema: ApplicationActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: type('string'),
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
      schema: type('string'),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: type('string'),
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
      schema: type('string'),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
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
      schema: type('string'),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const FetchExportStatusByIdOkResponse = {
  content: { 'application/json': { schema: ExportStatusSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const FetchFarmOrganizationByTypeAndIdOkResponse = {
  content: { 'application/json': { schema: FarmOrganizationSchema } },
  description: 'Returns the requested farm organization.',
  headers: { 'X-Http-Request-Id': { schema: type('string') } },
}
export const FetchFieldByIdOkResponse = {
  content: { 'application/json': { schema: FieldSchema } },
  description: 'Returns the requested Field.',
  headers: { 'X-Http-Request-Id': { schema: type('string') } },
}
export const FetchFieldsOkResponse = {
  content: { 'application/json': { schema: FieldsSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: type('string') },
  },
}
export const FetchFieldsPartialResponse = {
  content: { 'application/json': { schema: FieldsSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: type('string'),
    },
  },
}
export const FetchHarvestActivitiesOkResponse = {
  content: { 'application/json': { schema: HarvestActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: type('string') },
  },
}
export const FetchHarvestActivitiesPartialResponse = {
  content: { 'application/json': { schema: HarvestActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: type('string'),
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
      schema: type('string'),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: type('string'),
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
      schema: type('string'),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const FetchOperationsOkResponse = {
  content: { 'application/json': { schema: OperationsSchema } },
  description: 'Returns the requested operations.',
  headers: { 'X-Http-Request-Id': { schema: type('string') } },
}
export const FetchPlantingActivitiesOkResponse = {
  content: { 'application/json': { schema: PlantingActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: type('string') },
  },
}
export const FetchPlantingActivitiesPartialResponse = {
  content: { 'application/json': { schema: PlantingActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: type('string'),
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
      schema: type('string'),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: type('string'),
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
      schema: type('string'),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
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
      schema: type('string'),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: type('string'),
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
      schema: type('string'),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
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
      schema: type('string'),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: type('string'),
    },
  },
}
export const FetchScoutingObservationByIdOkResponse = {
  content: { 'application/json': { schema: ScoutingObservationSchema } },
  description: 'Returns the requested scouting observation.',
  headers: { 'X-Http-Request-Id': { schema: type('string') } },
}
export const FetchScoutingObservationsOkResponse = {
  content: { 'application/json': { schema: ScoutingObservationsSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: type('string') },
  },
}
export const FetchScoutingObservationsPartialResponse = {
  content: { 'application/json': { schema: ScoutingObservationsSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: type('string'),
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
      schema: type('string'),
    },
  },
}
export const PostUploadOkResponse = {
  content: { 'application/json': { schema: CreatedUploadSchema } },
  description: 'Returns a new upload with ID used to PUT file contents.',
  headers: { 'X-Http-Request-Id': { schema: type('string') } },
}
export const ReportConflictResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Conflict (Report generation is still in progress)',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const ReportGoneResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Gone (Report is expired)',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: type('string'),
    },
  },
}
export const UploadBoundaryOkResponse = {
  content: { 'application/json': { schema: UploadedBoundaryIdSchema } },
  description: 'OK',
}

export const postV4BoundariesHandler = defineHandler({
  json: { '~standard': BoundaryUploadSchema['~standard'] },
  response: { '~standard': UploadedBoundaryIdSchema['~standard'] },
})

export const postV4BoundariesQueryHandler = defineHandler({
  json: { '~standard': BoundariesQuerySchema['~standard'] },
  response: { '~standard': BoundariesSchema['~standard'] },
})

export const getV4BoundariesBoundaryIdHandler = defineHandler({
  param: { '~standard': type({ boundaryId: 'string.uuid' })['~standard'] },
  response: { '~standard': BoundarySchema['~standard'] },
})

export const postV4ExportsHandler = defineHandler({
  json: { '~standard': ExportSchema['~standard'] },
  response: { '~standard': CreatedExportSchema['~standard'] },
})

export const getV4ExportsExportIdContentsHandler = defineHandler({
  param: { '~standard': type({ exportId: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ accept: 'string', range: 'string' })['~standard'] },
})

export const getV4ExportsExportIdStatusHandler = defineHandler({
  param: { '~standard': type({ exportId: 'string.uuid' })['~standard'] },
  response: { '~standard': ExportStatusSchema['~standard'] },
})

export const getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdHandler = defineHandler({
  param: {
    '~standard': type({ farmOrganizationType: "'farm'", farmOrganizationId: 'string.uuid' })[
      '~standard'
    ],
  },
  response: { '~standard': FarmOrganizationSchema['~standard'] },
})

export const getV4FieldsHandler = defineHandler({
  query: { '~standard': type({ 'fieldName?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-next-token?': 'string',
      'x-limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': FieldsSchema['~standard'] },
})

export const getV4FieldsAllHandler = defineHandler({
  query: { '~standard': type({ 'fieldName?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-next-token?': 'string',
      'x-limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': FieldsSchema['~standard'] },
})

export const getV4FieldsFieldIdHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string.uuid' })['~standard'] },
  response: { '~standard': FieldSchema['~standard'] },
})

export const getV4LayersAsAppliedHandler = defineHandler({
  query: {
    '~standard': type({
      'resourceOwnerId?': 'string.uuid',
      'occurredAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'occurredBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      accept: 'string',
      'x-next-token?': 'string',
      'x-limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': ApplicationActivitiesSchema['~standard'] },
})

export const getV4LayersAsAppliedActivityIdContentsHandler = defineHandler({
  param: { '~standard': type({ activityId: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ accept: 'string', range: 'string' })['~standard'] },
})

export const getV4LayersAsHarvestedHandler = defineHandler({
  query: {
    '~standard': type({
      'resourceOwnerId?': 'string.uuid',
      'occurredAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'occurredBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      accept: 'string',
      'x-next-token?': 'string',
      'x-limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': HarvestActivitiesSchema['~standard'] },
})

export const getV4LayersAsHarvestedActivityIdContentsHandler = defineHandler({
  param: { '~standard': type({ activityId: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ accept: 'string', range: 'string' })['~standard'] },
})

export const getV4LayersAsPlantedHandler = defineHandler({
  query: {
    '~standard': type({
      'resourceOwnerId?': 'string.uuid',
      'occurredAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'occurredBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      accept: 'string',
      'x-next-token?': 'string',
      'x-limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': PlantingActivitiesSchema['~standard'] },
})

export const getV4LayersAsPlantedActivityIdContentsHandler = defineHandler({
  param: { '~standard': type({ activityId: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ accept: 'string', range: 'string' })['~standard'] },
})

export const getV4LayersScoutingObservationsHandler = defineHandler({
  query: {
    '~standard': type({
      'occurredAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'occurredBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-next-token?': 'string',
      'x-limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': ScoutingObservationsSchema['~standard'] },
})

export const getV4LayersScoutingObservationsScoutingObservationIdHandler = defineHandler({
  param: { '~standard': type({ scoutingObservationId: 'string.uuid' })['~standard'] },
  response: { '~standard': ScoutingObservationSchema['~standard'] },
})

export const getV4LayersScoutingObservationsScoutingObservationIdAttachmentsHandler = defineHandler(
  {
    param: { '~standard': type({ scoutingObservationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        'x-next-token?': 'string',
        'x-limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      })['~standard'],
    },
    response: { '~standard': ScoutingObservationAttachmentsSchema['~standard'] },
  },
)

export const getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsHandler =
  defineHandler({
    param: {
      '~standard': type({ scoutingObservationId: 'string.uuid', attachmentId: 'string.uuid' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ accept: 'string', range: 'string' })['~standard'] },
  })

export const getV4OperationsAllHandler = defineHandler({
  query: { '~standard': type({ 'resourceOwnerId?': 'string' })['~standard'] },
  response: { '~standard': OperationsSchema['~standard'] },
})

export const getV4ResourceOwnersResourceOwnerIdHandler = defineHandler({
  param: { '~standard': type({ resourceOwnerId: 'string.uuid' })['~standard'] },
  response: { '~standard': ResourceOwnerSchema['~standard'] },
})

export const postV4UploadsHandler = defineHandler({
  header: { '~standard': type({ 'x-recipient-email?': 'string' })['~standard'] },
  json: { '~standard': UploadSchema['~standard'] },
  response: { '~standard': CreatedUploadSchema['~standard'] },
})

export const postV4UploadsStatusQueryHandler = defineHandler({
  json: { '~standard': UploadStatusQuerySchema['~standard'] },
  response: { '~standard': UploadStatusesSchema['~standard'] },
})

export const putV4UploadsUploadIdHandler = defineHandler({
  param: { '~standard': type({ uploadId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'content-range': 'string', 'content-type': 'string' })['~standard'],
  },
})

export const getV4UploadsUploadIdStatusHandler = defineHandler({
  param: { '~standard': type({ uploadId: 'string.uuid' })['~standard'] },
  response: { '~standard': UploadStatusSchema['~standard'] },
})
