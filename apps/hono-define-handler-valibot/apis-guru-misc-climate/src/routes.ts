import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApplicationActivitySummarySchema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the application activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  endTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  fieldIds: v.pipe(
    v.array(v.string()),
    v.description('Array of field ids associated the application activity.'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The id of an application activity.'),
  ),
  length: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The size in bytes of the raw application activity file.'),
  ),
  startTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the application activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
})

export type ApplicationActivitySummary = v.InferOutput<typeof ApplicationActivitySummarySchema>

export const ApplicationActivitiesSchema = v.pipe(
  v.object({ results: v.array(ApplicationActivitySummarySchema) }),
  v.description('A batch of application activities'),
)

export type ApplicationActivities = v.InferOutput<typeof ApplicationActivitiesSchema>

export const BinaryDataSchema = v.pipe(v.file(), v.description('Binary contents'))

export type BinaryData = v.InferOutput<typeof BinaryDataSchema>

export const ApplicationActivityContentsSchema = v.object({ body: BinaryDataSchema })

export type ApplicationActivityContents = v.InferOutput<typeof ApplicationActivityContentsSchema>

export const AreaSchema = v.pipe(
  v.object({
    q: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    u: v.string(),
  }),
  v.description('Area with units. Units are always "hectare".'),
  v.metadata({ examples: [{ q: 1, u: 'hectare' }] }),
)

export type Area = v.InferOutput<typeof AreaSchema>

export const BinarySchema = v.file()

export type Binary = v.InferOutput<typeof BinarySchema>

export const GeometrySchema = v.pipe(
  v.object({
    coordinates: v.array(v.string()),
    type: v.picklist(['Point', 'Polygon', 'MultiPolygon']),
  }),
  v.description('GeoJSON'),
  v.metadata({ examples: [{ coordinates: [0, 0], type: 'Point' }] }),
)

export type Geometry = v.InferOutput<typeof GeometrySchema>

export const PointSchema = v.pipe(
  v.object({
    coordinates: v.array(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    type: v.string(),
  }),
  v.metadata({ examples: [{ coordinates: [-122.2, 38.1], type: 'Point' }] }),
)

export type Point = v.InferOutput<typeof PointSchema>

export const BoundaryPropertiesSchema = v.pipe(
  v.object({ area: AreaSchema, centroid: PointSchema }),
  v.description('Properties map.'),
)

export type BoundaryProperties = v.InferOutput<typeof BoundaryPropertiesSchema>

export const BoundarySchema = v.pipe(
  v.object({
    geometry: GeometrySchema,
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    properties: BoundaryPropertiesSchema,
    type: v.literal('Feature'),
  }),
  v.description('Arbitrary boundary.  GeoJSON Feature.'),
)

export type Boundary = v.InferOutput<typeof BoundarySchema>

export const BoundariesSchema = v.pipe(
  v.object({ features: v.array(BoundarySchema), type: v.literal('FeatureCollection') }),
  v.description('A batch of boundary results'),
)

export type Boundaries = v.InferOutput<typeof BoundariesSchema>

export const BoundariesQuerySchema = v.object({
  ids: v.array(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the boundary.'),
    ),
  ),
})

export type BoundariesQuery = v.InferOutput<typeof BoundariesQuerySchema>

export const BoundaryUploadSchema = v.pipe(
  v.object({ geometry: GeometrySchema }),
  v.description('Arbitrary boundary in a geometry map'),
)

export type BoundaryUpload = v.InferOutput<typeof BoundaryUploadSchema>

export const CreatedExportSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier for the export.'),
  ),
})

export type CreatedExport = v.InferOutput<typeof CreatedExportSchema>

export const CreatedUploadSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('Successfully created upload request'),
)

export type CreatedUpload = v.InferOutput<typeof CreatedUploadSchema>

export const EmptySchema = v.object({})

export type Empty = v.InferOutput<typeof EmptySchema>

export const ErrorSchema = v.partial(
  v.object({
    error: v.object({
      code: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      message: v.pipe(v.string(), v.description('Description of the error encountered.')),
    }),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ExportSchema = v.pipe(
  v.object({
    contentType: v.pipe(
      v.picklist([
        'application/vnd.climate.acrsi.geojson',
        'application/vnd.climate.harvest.geojson',
      ]),
      v.description(
        'Content type representing data being exported (e.g. application/vnd.climate.acrsi.geojson).',
      ),
    ),
    definition: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          "Additional specifications for a client's data export request, dependent on the content type.",
        ),
      ),
    ),
  }),
  v.description('Client request to export data from a user.'),
)

export type Export = v.InferOutput<typeof ExportSchema>

export const ExportContentsSchema = v.object({ body: BinaryDataSchema })

export type ExportContents = v.InferOutput<typeof ExportContentsSchema>

export const ExportStatusSchema = v.object({
  checksum: v.optional(
    v.pipe(v.string(), v.description("Base64 encoded MD5 hash of the export's contents.")),
  ),
  error: v.optional(
    v.pipe(v.string(), v.description('Message indicating reason for validation failure.')),
  ),
  size: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description("Size of the export's contents in bytes."),
    ),
  ),
  status: v.pipe(
    v.picklist(['PROCESSING', 'INVALID', 'EXPIRED', 'COMPLETED', 'NO_DATA']),
    v.description(
      'Current status of the export request:\n  * `PROCESSING` - Export request has been received by Climate and is being processed.\n  * `INVALID` - Export request has failed validity check.\n  * `EXPIRED` - Export contents have expired, and are no longer available for retrieval.\n  * `COMPLETED` - The export request has been successfully processed, and its contents are available for retrieval.\n  * `NO_DATA` - The export request completed successfully but generated no data.\n',
    ),
  ),
  xNextToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Token which may be used when executing an identical export in\nthe future, but which only wants export data which was not\npreviously exported.\nAssume a given field export request matches 12 fields today. And\ntomorrow it matches 15 fields. By passing the xNextToken in the\ndefinition section of tomorrow's field export request, only the\n3 additional fields would be exported. Note, all other parameters\npassed in the definition section must be identical to the original\nrequest.\n",
      ),
    ),
  ),
})

export type ExportStatus = v.InferOutput<typeof ExportStatusSchema>

export const FarmOrganizationSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for a farm organization.'),
    ),
    name: v.pipe(v.string(), v.description('Name of the farm organization.')),
    type: v.pipe(v.literal('farm'), v.description('Type of the farm organization.')),
  }),
  v.description('Logical representation of a farm organization with a name and type.'),
  v.metadata({
    examples: [{ id: '00000000-0000-0000-0000-000000000000', name: 'Back Forty', type: 'farm' }],
  }),
)

export type FarmOrganization = v.InferOutput<typeof FarmOrganizationSchema>

export const ParentSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the parent of a farm organization.'),
    ),
    type: v.pipe(v.literal('farm'), v.description('Type of the parent of a farm organization.')),
  }),
  v.description('A minimal set of attributes regarding the parent of a farm organization.'),
)

export type Parent = v.InferOutput<typeof ParentSchema>

export const FieldSchema = v.pipe(
  v.object({
    boundaryId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("Unique identifier for the current Field's Boundary."),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for a Field.'),
    ),
    name: v.pipe(v.string(), v.description('Name of the Field.')),
    parent: ParentSchema,
    resourceOwnerId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the resource owner that owns the Field.'),
    ),
  }),
  v.description(
    'Logical representation of a Field with a name.  Spatial attributes of the Field are provided in the Boundary.',
  ),
  v.metadata({
    examples: [
      {
        boundaryId: '00000000-0000-0000-0000-000000000000',
        id: '00000000-0000-0000-0000-000000000000',
        name: 'Back Forty',
        parent: { id: '00000000-0000-0000-0000-000000000000', type: 'farm' },
        resourceOwnerId: '00000000-0000-0000-0000-000000000000',
      },
    ],
  }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const FieldsSchema = v.pipe(
  v.object({ results: v.array(FieldSchema) }),
  v.description('A batch of field results'),
)

export type Fields = v.InferOutput<typeof FieldsSchema>

export const HarvestActivitySummarySchema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the harvest activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  endTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  fieldIds: v.pipe(
    v.array(v.string()),
    v.description('Array of field ids associated the harvest activity.'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The id of a harvest activity.'),
  ),
  length: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The size in bytes of the raw harvest activity file.'),
  ),
  startTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the harvest activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
})

export type HarvestActivitySummary = v.InferOutput<typeof HarvestActivitySummarySchema>

export const HarvestActivitiesSchema = v.pipe(
  v.object({ results: v.array(HarvestActivitySummarySchema) }),
  v.description('A batch of harvest activities'),
)

export type HarvestActivities = v.InferOutput<typeof HarvestActivitiesSchema>

export const HarvestActivityContentsSchema = v.object({ body: BinaryDataSchema })

export type HarvestActivityContents = v.InferOutput<typeof HarvestActivityContentsSchema>

export const MetadataSchema = v.any()

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const OperationSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the operation.'),
    ),
    name: v.pipe(v.string(), v.description('Name of the operation.')),
    resourceOwnerId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the resource owner that owns the Operation.'),
    ),
  }),
  v.description('Logical representation of an operation with a name and resource owner.'),
  v.metadata({
    examples: [
      {
        id: '00000000-0000-0000-0000-000000000000',
        name: 'Back Forty',
        resourceOwnerId: '00000000-0000-0000-0000-000000000000',
      },
    ],
  }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const OperationsSchema = v.pipe(
  v.object({ results: v.array(OperationSchema) }),
  v.description('A batch of operation results.'),
)

export type Operations = v.InferOutput<typeof OperationsSchema>

export const PlantingActivitySummarySchema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the planting activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  endTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  fieldIds: v.pipe(
    v.array(v.string()),
    v.description('Array of field ids associated the planting activity.'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The id of a planting activity.'),
  ),
  length: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The size in bytes of the raw planting activity file.'),
  ),
  startTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the planting activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
})

export type PlantingActivitySummary = v.InferOutput<typeof PlantingActivitySummarySchema>

export const PlantingActivitiesSchema = v.pipe(
  v.object({ results: v.array(PlantingActivitySummarySchema) }),
  v.description('A batch of planting activities'),
)

export type PlantingActivities = v.InferOutput<typeof PlantingActivitiesSchema>

export const PlantingActivityContentsSchema = v.object({ body: BinaryDataSchema })

export type PlantingActivityContents = v.InferOutput<typeof PlantingActivityContentsSchema>

export const ResourceOwnerSchema = v.object({
  email: v.string(),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
})

export type ResourceOwner = v.InferOutput<typeof ResourceOwnerSchema>

export const ScoutingTagSchema = v.object({ code: v.string() })

export type ScoutingTag = v.InferOutput<typeof ScoutingTagSchema>

export const ScoutingObservationSchema = v.object({
  endTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  fieldIds: v.pipe(
    v.array(v.string()),
    v.description('Array of field ids associated with this observation.'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The id of a scouting observation.'),
  ),
  location: v.pipe(
    GeometrySchema,
    v.description('Where the scouting observation occurred.  GeoJson in WGS84.'),
  ),
  locationDisplayColor: v.pipe(
    v.picklist(['#307af7', '#38d753', '#b037e4', '#ef3e3e', '#f7ec41', '#ff8439', '#808080']),
    v.description(
      'Color of scouting pin assigned in the Climate FieldView app.\nLimited in the Ux to a set of RGB values.\n* #307af7\n* #38d753\n* #b037e4\n* #ef3e3e\n* #f7ec41\n* #ff8439\n* #808080\n',
    ),
  ),
  note: v.pipe(
    v.string(),
    v.description('The text of the scouting observation. Maximum of 4000 characters.'),
  ),
  startTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  status: v.pipe(
    v.picklist(['ACTIVE', 'DELETED']),
    v.description('The status of the scouting observation For example : ACTIVE, DELETED'),
  ),
  tags: v.pipe(
    v.array(ScoutingTagSchema),
    v.description(
      'For example, ROCK_STONE, PONDING_WET, HAIL Maximum 20 tags allowed, 40 characters per tag.',
    ),
  ),
  timespan: v.pipe(v.picklist(['PERMANENT', 'SEASONAL']), v.description('Permanent or seasonal')),
  title: v.pipe(
    v.string(),
    v.description(
      'The title or summary of the scouting observation. 40 Characters long, no emojis, and leading and trailing whitespace will be trimmed.',
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
})

export type ScoutingObservation = v.InferOutput<typeof ScoutingObservationSchema>

export const ScoutingObservationAttachmentSchema = v.object({
  contentType: v.pipe(
    v.string(),
    v.description('The content type of the attachment, e.g. image/png.'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('id of the attachment'),
  ),
  length: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The number of bytes in the attachment.'),
  ),
  status: v.pipe(
    v.picklist(['ACTIVE', 'DELETED']),
    v.description('The status of the attachment. For example : ACTIVE, DELETED'),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the attachment was last updated.\nTime in ISO 8601 format with UTC timezone, 3 fractional seconds.\n(https://tools.ietf.org/html/rfc3339)\n',
    ),
  ),
})

export type ScoutingObservationAttachment = v.InferOutput<
  typeof ScoutingObservationAttachmentSchema
>

export const ScoutingObservationAttachmentContentsSchema = v.object({ body: BinaryDataSchema })

export type ScoutingObservationAttachmentContents = v.InferOutput<
  typeof ScoutingObservationAttachmentContentsSchema
>

export const ScoutingObservationAttachmentsSchema = v.pipe(
  v.object({ results: v.array(ScoutingObservationAttachmentSchema) }),
  v.description('A batch of scouting attachments'),
)

export type ScoutingObservationAttachments = v.InferOutput<
  typeof ScoutingObservationAttachmentsSchema
>

export const ScoutingObservationSummarySchema = v.object({
  endTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The id of a scouting observation.'),
  ),
  startTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
})

export type ScoutingObservationSummary = v.InferOutput<typeof ScoutingObservationSummarySchema>

export const ScoutingObservationsSchema = v.pipe(
  v.object({ results: v.array(ScoutingObservationSummarySchema) }),
  v.description('A batch of scouting observations'),
)

export type ScoutingObservations = v.InferOutput<typeof ScoutingObservationsSchema>

export const UploadSchema = v.pipe(
  v.object({
    contentType: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'Content type representing data being uploaded (e.g. image/vnd.climate.rgb.geotiff)',
      ),
    ),
    length: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Content size in bytes'),
    ),
    md5: v.pipe(v.string(), v.description('Base64 encoded md5 hash of the content')),
    metadata: v.optional(MetadataSchema),
  }),
  v.description('Client request to upload data for a user.'),
)

export type Upload = v.InferOutput<typeof UploadSchema>

export const UploadStatusSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier for the upload.'),
  ),
  status: v.pipe(
    v.picklist(['UPLOADING', 'INVALID', 'PENDING', 'INBOX', 'DECLINED', 'IMPORTING', 'SUCCESS']),
    v.description(
      'Current status of the upload:\n  * `UPLOADING` - Uploading has started, parts are still coming in.\n  * `INVALID` - Upload has failed validity check.\n  * `PENDING` - Upload has been received by Climate and is being processed.\n  * `INBOX` - The upload is awaiting user acceptance in their Data Inbox.\n  * `DECLINED` - The user has declined the upload in their Data Inbox.\n  * `IMPORTING` - The user has accepted the upload and it is being imported into their account.\n  * `SUCCESS` - The upload has been successfully imported.\n',
    ),
  ),
})

export type UploadStatus = v.InferOutput<typeof UploadStatusSchema>

export const UploadStatusQuerySchema = v.object({
  ids: v.array(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the upload.'),
    ),
  ),
})

export type UploadStatusQuery = v.InferOutput<typeof UploadStatusQuerySchema>

export const UploadStatusesSchema = v.object({ results: v.array(UploadStatusSchema) })

export type UploadStatuses = v.InferOutput<typeof UploadStatusesSchema>

export const UploadedBoundaryIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description('Unique identifier of a successfully uploaded boundary'),
)

export type UploadedBoundaryId = v.InferOutput<typeof UploadedBoundaryIdSchema>

export const AcceptParamsSchema = v.string()
export const ApplicationActivityIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const BinaryContentTypeParamsSchema = v.string()
export const BoundaryIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ContentRangeParamsSchema = v.string()
export const ExportIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const FarmOrganizationIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const FarmOrganizationTypeParamsSchema = v.literal('farm')
export const FieldIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const HarvestActivityIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const OccurredAfterParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const OccurredBeforeParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const OptionalFieldNamePrefixParamsSchema = v.string()
export const OptionalResourceOwnerIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const OptionalResourceOwnerIdListParamsSchema = v.string()
export const PlantingActivityIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const RangeParamsSchema = v.string()
export const ResourceOwnerIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ScoutingObservationAttachmentIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ScoutingObservationIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const UpdatedAfterParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const UploadIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const XLimitParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
  v.minValue(1),
  v.maxValue(100),
)
export const XNextTokenParamsSchema = v.string()
export const XRecipientEmailParamsSchema = v.string()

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
      schema: v.string(),
    },
  },
}
export const _204Response = {
  description: 'No Content',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const _304Response = {
  content: { 'application/json': { schema: EmptySchema } },
  description: 'Not Modified',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
    'X-Next-Token': {
      description: 'A token which may be used to poll for updates.',
      schema: v.string(),
    },
  },
}
export const _400Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Bad Input',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const _401Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Unauthorized',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const _403Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Forbidden',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const _404Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Not Found',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const _409Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Conflict',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const _410Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Gone',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const _416Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Range Not Satisfiable',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const _429Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Too Many Requests',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const _500Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Internal Server Error',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const _503Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Server Busy',
  headers: {
    'Retry-After': {
      description: 'Number of seconds to wait before retrying the request.',
      schema: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const FetchApplicationActivitiesOkResponse = {
  content: { 'application/json': { schema: ApplicationActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: v.string() },
  },
}
export const FetchApplicationActivitiesPartialResponse = {
  content: { 'application/json': { schema: ApplicationActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: v.string(),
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
      schema: v.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: v.string(),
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
      schema: v.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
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
      schema: v.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const FetchExportStatusByIdOkResponse = {
  content: { 'application/json': { schema: ExportStatusSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const FetchFarmOrganizationByTypeAndIdOkResponse = {
  content: { 'application/json': { schema: FarmOrganizationSchema } },
  description: 'Returns the requested farm organization.',
  headers: { 'X-Http-Request-Id': { schema: v.string() } },
}
export const FetchFieldByIdOkResponse = {
  content: { 'application/json': { schema: FieldSchema } },
  description: 'Returns the requested Field.',
  headers: { 'X-Http-Request-Id': { schema: v.string() } },
}
export const FetchFieldsOkResponse = {
  content: { 'application/json': { schema: FieldsSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: v.string() },
  },
}
export const FetchFieldsPartialResponse = {
  content: { 'application/json': { schema: FieldsSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: v.string(),
    },
  },
}
export const FetchHarvestActivitiesOkResponse = {
  content: { 'application/json': { schema: HarvestActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: v.string() },
  },
}
export const FetchHarvestActivitiesPartialResponse = {
  content: { 'application/json': { schema: HarvestActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: v.string(),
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
      schema: v.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: v.string(),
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
      schema: v.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const FetchOperationsOkResponse = {
  content: { 'application/json': { schema: OperationsSchema } },
  description: 'Returns the requested operations.',
  headers: { 'X-Http-Request-Id': { schema: v.string() } },
}
export const FetchPlantingActivitiesOkResponse = {
  content: { 'application/json': { schema: PlantingActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: v.string() },
  },
}
export const FetchPlantingActivitiesPartialResponse = {
  content: { 'application/json': { schema: PlantingActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: v.string(),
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
      schema: v.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: v.string(),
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
      schema: v.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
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
      schema: v.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: v.string(),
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
      schema: v.string(),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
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
      schema: v.string(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: v.string(),
    },
  },
}
export const FetchScoutingObservationByIdOkResponse = {
  content: { 'application/json': { schema: ScoutingObservationSchema } },
  description: 'Returns the requested scouting observation.',
  headers: { 'X-Http-Request-Id': { schema: v.string() } },
}
export const FetchScoutingObservationsOkResponse = {
  content: { 'application/json': { schema: ScoutingObservationsSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: v.string() },
  },
}
export const FetchScoutingObservationsPartialResponse = {
  content: { 'application/json': { schema: ScoutingObservationsSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: v.string(),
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
      schema: v.string(),
    },
  },
}
export const PostUploadOkResponse = {
  content: { 'application/json': { schema: CreatedUploadSchema } },
  description: 'Returns a new upload with ID used to PUT file contents.',
  headers: { 'X-Http-Request-Id': { schema: v.string() } },
}
export const ReportConflictResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Conflict (Report generation is still in progress)',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
    },
  },
}
export const ReportGoneResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Gone (Report is expired)',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: v.string(),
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
  param: v.object({
    boundaryId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: BoundarySchema,
})

export const postV4ExportsHandler = defineHandler({
  json: ExportSchema,
  response: CreatedExportSchema,
})

export const getV4ExportsExportIdContentsHandler = defineHandler({
  param: v.object({
    exportId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ accept: v.string(), range: v.string() }),
})

export const getV4ExportsExportIdStatusHandler = defineHandler({
  param: v.object({
    exportId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ExportStatusSchema,
})

export const getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdHandler = defineHandler({
  param: v.object({
    farmOrganizationType: v.literal('farm'),
    farmOrganizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FarmOrganizationSchema,
})

export const getV4FieldsHandler = defineHandler({
  query: v.partial(v.object({ fieldName: v.string() })),
  header: v.partial(
    v.object({
      'x-next-token': v.string(),
      'x-limit': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
  response: FieldsSchema,
})

export const getV4FieldsAllHandler = defineHandler({
  query: v.partial(v.object({ fieldName: v.string() })),
  header: v.partial(
    v.object({
      'x-next-token': v.string(),
      'x-limit': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
  response: FieldsSchema,
})

export const getV4FieldsFieldIdHandler = defineHandler({
  param: v.object({
    fieldId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FieldSchema,
})

export const getV4LayersAsAppliedHandler = defineHandler({
  query: v.partial(
    v.object({
      resourceOwnerId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      occurredAfter: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      occurredBefore: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAfter: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  header: v.object({
    accept: v.string(),
    'x-next-token': v.optional(v.string()),
    'x-limit': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
  }),
  response: ApplicationActivitiesSchema,
})

export const getV4LayersAsAppliedActivityIdContentsHandler = defineHandler({
  param: v.object({
    activityId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ accept: v.string(), range: v.string() }),
})

export const getV4LayersAsHarvestedHandler = defineHandler({
  query: v.partial(
    v.object({
      resourceOwnerId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      occurredAfter: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      occurredBefore: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAfter: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  header: v.object({
    accept: v.string(),
    'x-next-token': v.optional(v.string()),
    'x-limit': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
  }),
  response: HarvestActivitiesSchema,
})

export const getV4LayersAsHarvestedActivityIdContentsHandler = defineHandler({
  param: v.object({
    activityId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ accept: v.string(), range: v.string() }),
})

export const getV4LayersAsPlantedHandler = defineHandler({
  query: v.partial(
    v.object({
      resourceOwnerId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      occurredAfter: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      occurredBefore: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAfter: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  header: v.object({
    accept: v.string(),
    'x-next-token': v.optional(v.string()),
    'x-limit': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
  }),
  response: PlantingActivitiesSchema,
})

export const getV4LayersAsPlantedActivityIdContentsHandler = defineHandler({
  param: v.object({
    activityId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ accept: v.string(), range: v.string() }),
})

export const getV4LayersScoutingObservationsHandler = defineHandler({
  query: v.partial(
    v.object({
      occurredAfter: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      occurredBefore: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-next-token': v.string(),
      'x-limit': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
  response: ScoutingObservationsSchema,
})

export const getV4LayersScoutingObservationsScoutingObservationIdHandler = defineHandler({
  param: v.object({
    scoutingObservationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ScoutingObservationSchema,
})

export const getV4LayersScoutingObservationsScoutingObservationIdAttachmentsHandler = defineHandler(
  {
    param: v.object({
      scoutingObservationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    header: v.partial(
      v.object({
        'x-next-token': v.string(),
        'x-limit': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
      }),
    ),
    response: ScoutingObservationAttachmentsSchema,
  },
)

export const getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsHandler =
  defineHandler({
    param: v.object({
      scoutingObservationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      attachmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    header: v.object({ accept: v.string(), range: v.string() }),
  })

export const getV4OperationsAllHandler = defineHandler({
  query: v.partial(v.object({ resourceOwnerId: v.string() })),
  response: OperationsSchema,
})

export const getV4ResourceOwnersResourceOwnerIdHandler = defineHandler({
  param: v.object({
    resourceOwnerId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ResourceOwnerSchema,
})

export const postV4UploadsHandler = defineHandler({
  header: v.partial(v.object({ 'x-recipient-email': v.string() })),
  json: UploadSchema,
  response: CreatedUploadSchema,
})

export const postV4UploadsStatusQueryHandler = defineHandler({
  json: UploadStatusQuerySchema,
  response: UploadStatusesSchema,
})

export const putV4UploadsUploadIdHandler = defineHandler({
  param: v.object({
    uploadId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'content-range': v.string(), 'content-type': v.string() }),
})

export const getV4UploadsUploadIdStatusHandler = defineHandler({
  param: v.object({
    uploadId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: UploadStatusSchema,
})
