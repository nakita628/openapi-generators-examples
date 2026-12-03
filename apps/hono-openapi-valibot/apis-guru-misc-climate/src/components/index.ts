import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApplicationActivitySummarySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ApplicationActivitySummary' }),
)

export type ApplicationActivitySummary = v.InferOutput<typeof ApplicationActivitySummarySchema>

export const ApplicationActivitiesSchema = v.pipe(
  v.pipe(
    v.object({ results: v.array(ApplicationActivitySummarySchema) }),
    v.description('A batch of application activities'),
  ),
  v.metadata({ ref: 'ApplicationActivities' }),
)

export type ApplicationActivities = v.InferOutput<typeof ApplicationActivitiesSchema>

export const BinaryDataSchema = v.pipe(
  v.pipe(v.file(), v.description('Binary contents')),
  v.metadata({ ref: 'BinaryData' }),
)

export type BinaryData = v.InferOutput<typeof BinaryDataSchema>

export const ApplicationActivityContentsSchema = v.pipe(
  v.object({ body: BinaryDataSchema }),
  v.metadata({ ref: 'ApplicationActivityContents' }),
)

export type ApplicationActivityContents = v.InferOutput<typeof ApplicationActivityContentsSchema>

export const AreaSchema = v.pipe(
  v.pipe(
    v.object({
      q: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      u: v.string(),
    }),
    v.description('Area with units. Units are always "hectare".'),
    v.metadata({ examples: [{ q: 1, u: 'hectare' }] }),
  ),
  v.metadata({ ref: 'Area' }),
)

export type Area = v.InferOutput<typeof AreaSchema>

export const BinarySchema = v.pipe(v.file(), v.metadata({ ref: 'Binary' }))

export type Binary = v.InferOutput<typeof BinarySchema>

export const GeometrySchema = v.pipe(
  v.pipe(
    v.object({
      coordinates: v.array(v.string()),
      type: v.picklist(['Point', 'Polygon', 'MultiPolygon']),
    }),
    v.description('GeoJSON'),
    v.metadata({ examples: [{ coordinates: [0, 0], type: 'Point' }] }),
  ),
  v.metadata({ ref: 'Geometry' }),
)

export type Geometry = v.InferOutput<typeof GeometrySchema>

export const PointSchema = v.pipe(
  v.pipe(
    v.object({
      coordinates: v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      type: v.string(),
    }),
    v.metadata({ examples: [{ coordinates: [-122.2, 38.1], type: 'Point' }] }),
  ),
  v.metadata({ ref: 'Point' }),
)

export type Point = v.InferOutput<typeof PointSchema>

export const BoundaryPropertiesSchema = v.pipe(
  v.pipe(v.object({ area: AreaSchema, centroid: PointSchema }), v.description('Properties map.')),
  v.metadata({ ref: 'BoundaryProperties' }),
)

export type BoundaryProperties = v.InferOutput<typeof BoundaryPropertiesSchema>

export const BoundarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Boundary' }),
)

export type Boundary = v.InferOutput<typeof BoundarySchema>

export const BoundariesSchema = v.pipe(
  v.pipe(
    v.object({ features: v.array(BoundarySchema), type: v.literal('FeatureCollection') }),
    v.description('A batch of boundary results'),
  ),
  v.metadata({ ref: 'Boundaries' }),
)

export type Boundaries = v.InferOutput<typeof BoundariesSchema>

export const BoundariesQuerySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BoundariesQuery' }),
)

export type BoundariesQuery = v.InferOutput<typeof BoundariesQuerySchema>

export const BoundaryUploadSchema = v.pipe(
  v.pipe(
    v.object({ geometry: GeometrySchema }),
    v.description('Arbitrary boundary in a geometry map'),
  ),
  v.metadata({ ref: 'BoundaryUpload' }),
)

export type BoundaryUpload = v.InferOutput<typeof BoundaryUploadSchema>

export const CreatedExportSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the export.'),
    ),
  }),
  v.metadata({ ref: 'CreatedExport' }),
)

export type CreatedExport = v.InferOutput<typeof CreatedExportSchema>

export const CreatedUploadSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Successfully created upload request'),
  ),
  v.metadata({ ref: 'CreatedUpload' }),
)

export type CreatedUpload = v.InferOutput<typeof CreatedUploadSchema>

export const EmptySchema = v.pipe(v.object({}), v.metadata({ ref: 'Empty' }))

export type Empty = v.InferOutput<typeof EmptySchema>

export const ErrorSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ExportSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Export' }),
)

export type Export = v.InferOutput<typeof ExportSchema>

export const ExportContentsSchema = v.pipe(
  v.object({ body: BinaryDataSchema }),
  v.metadata({ ref: 'ExportContents' }),
)

export type ExportContents = v.InferOutput<typeof ExportContentsSchema>

export const ExportStatusSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ExportStatus' }),
)

export type ExportStatus = v.InferOutput<typeof ExportStatusSchema>

export const FarmOrganizationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FarmOrganization' }),
)

export type FarmOrganization = v.InferOutput<typeof FarmOrganizationSchema>

export const ParentSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Parent' }),
)

export type Parent = v.InferOutput<typeof ParentSchema>

export const FieldSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Field' }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const FieldsSchema = v.pipe(
  v.pipe(v.object({ results: v.array(FieldSchema) }), v.description('A batch of field results')),
  v.metadata({ ref: 'Fields' }),
)

export type Fields = v.InferOutput<typeof FieldsSchema>

export const HarvestActivitySummarySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HarvestActivitySummary' }),
)

export type HarvestActivitySummary = v.InferOutput<typeof HarvestActivitySummarySchema>

export const HarvestActivitiesSchema = v.pipe(
  v.pipe(
    v.object({ results: v.array(HarvestActivitySummarySchema) }),
    v.description('A batch of harvest activities'),
  ),
  v.metadata({ ref: 'HarvestActivities' }),
)

export type HarvestActivities = v.InferOutput<typeof HarvestActivitiesSchema>

export const HarvestActivityContentsSchema = v.pipe(
  v.object({ body: BinaryDataSchema }),
  v.metadata({ ref: 'HarvestActivityContents' }),
)

export type HarvestActivityContents = v.InferOutput<typeof HarvestActivityContentsSchema>

export const MetadataSchema = v.pipe(v.any(), v.metadata({ ref: 'Metadata' }))

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const OperationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Operation' }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const OperationsSchema = v.pipe(
  v.pipe(
    v.object({ results: v.array(OperationSchema) }),
    v.description('A batch of operation results.'),
  ),
  v.metadata({ ref: 'Operations' }),
)

export type Operations = v.InferOutput<typeof OperationsSchema>

export const PlantingActivitySummarySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PlantingActivitySummary' }),
)

export type PlantingActivitySummary = v.InferOutput<typeof PlantingActivitySummarySchema>

export const PlantingActivitiesSchema = v.pipe(
  v.pipe(
    v.object({ results: v.array(PlantingActivitySummarySchema) }),
    v.description('A batch of planting activities'),
  ),
  v.metadata({ ref: 'PlantingActivities' }),
)

export type PlantingActivities = v.InferOutput<typeof PlantingActivitiesSchema>

export const PlantingActivityContentsSchema = v.pipe(
  v.object({ body: BinaryDataSchema }),
  v.metadata({ ref: 'PlantingActivityContents' }),
)

export type PlantingActivityContents = v.InferOutput<typeof PlantingActivityContentsSchema>

export const ResourceOwnerSchema = v.pipe(
  v.object({
    email: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
  }),
  v.metadata({ ref: 'ResourceOwner' }),
)

export type ResourceOwner = v.InferOutput<typeof ResourceOwnerSchema>

export const ScoutingTagSchema = v.pipe(
  v.object({ code: v.string() }),
  v.metadata({ ref: 'ScoutingTag' }),
)

export type ScoutingTag = v.InferOutput<typeof ScoutingTagSchema>

export const ScoutingObservationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ScoutingObservation' }),
)

export type ScoutingObservation = v.InferOutput<typeof ScoutingObservationSchema>

export const ScoutingObservationAttachmentSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ScoutingObservationAttachment' }),
)

export type ScoutingObservationAttachment = v.InferOutput<
  typeof ScoutingObservationAttachmentSchema
>

export const ScoutingObservationAttachmentContentsSchema = v.pipe(
  v.object({ body: BinaryDataSchema }),
  v.metadata({ ref: 'ScoutingObservationAttachmentContents' }),
)

export type ScoutingObservationAttachmentContents = v.InferOutput<
  typeof ScoutingObservationAttachmentContentsSchema
>

export const ScoutingObservationAttachmentsSchema = v.pipe(
  v.pipe(
    v.object({ results: v.array(ScoutingObservationAttachmentSchema) }),
    v.description('A batch of scouting attachments'),
  ),
  v.metadata({ ref: 'ScoutingObservationAttachments' }),
)

export type ScoutingObservationAttachments = v.InferOutput<
  typeof ScoutingObservationAttachmentsSchema
>

export const ScoutingObservationSummarySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ScoutingObservationSummary' }),
)

export type ScoutingObservationSummary = v.InferOutput<typeof ScoutingObservationSummarySchema>

export const ScoutingObservationsSchema = v.pipe(
  v.pipe(
    v.object({ results: v.array(ScoutingObservationSummarySchema) }),
    v.description('A batch of scouting observations'),
  ),
  v.metadata({ ref: 'ScoutingObservations' }),
)

export type ScoutingObservations = v.InferOutput<typeof ScoutingObservationsSchema>

export const UploadSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Upload' }),
)

export type Upload = v.InferOutput<typeof UploadSchema>

export const UploadStatusSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UploadStatus' }),
)

export type UploadStatus = v.InferOutput<typeof UploadStatusSchema>

export const UploadStatusQuerySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UploadStatusQuery' }),
)

export type UploadStatusQuery = v.InferOutput<typeof UploadStatusQuerySchema>

export const UploadStatusesSchema = v.pipe(
  v.object({ results: v.array(UploadStatusSchema) }),
  v.metadata({ ref: 'UploadStatuses' }),
)

export type UploadStatuses = v.InferOutput<typeof UploadStatusesSchema>

export const UploadedBoundaryIdSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    v.description('Unique identifier of a successfully uploaded boundary'),
  ),
  v.metadata({ ref: 'UploadedBoundaryId' }),
)

export type UploadedBoundaryId = v.InferOutput<typeof UploadedBoundaryIdSchema>

export const AcceptParamsSchema = resolver(v.string())
export const ApplicationActivityIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const BinaryContentTypeParamsSchema = resolver(v.string())
export const BoundaryIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const ContentRangeParamsSchema = resolver(v.string())
export const ExportIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const FarmOrganizationIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const FarmOrganizationTypeParamsSchema = resolver(v.literal('farm'))
export const FieldIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const HarvestActivityIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const OccurredAfterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const OccurredBeforeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const OptionalFieldNamePrefixParamsSchema = resolver(v.string())
export const OptionalResourceOwnerIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const OptionalResourceOwnerIdListParamsSchema = resolver(v.string())
export const PlantingActivityIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const RangeParamsSchema = resolver(v.string())
export const ResourceOwnerIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const ScoutingObservationAttachmentIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const ScoutingObservationIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const UpdatedAfterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const UploadIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const XLimitParamsSchema = resolver(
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
)
export const XNextTokenParamsSchema = resolver(v.string())
export const XRecipientEmailParamsSchema = resolver(v.string())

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
      schema: resolver(v.string()),
    },
  },
}
export const _204Response = {
  description: 'No Content',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const _304Response = {
  content: { 'application/json': { schema: resolver(EmptySchema) } },
  description: 'Not Modified',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
    'X-Next-Token': {
      description: 'A token which may be used to poll for updates.',
      schema: resolver(v.string()),
    },
  },
}
export const _400Response = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Bad Input',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const _401Response = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Unauthorized',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const _403Response = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Forbidden',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const _404Response = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Not Found',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const _409Response = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Conflict',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const _410Response = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Gone',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const _416Response = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Range Not Satisfiable',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const _429Response = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Too Many Requests',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const _500Response = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Internal Server Error',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const _503Response = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Server Busy',
  headers: {
    'Retry-After': {
      description: 'Number of seconds to wait before retrying the request.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchApplicationActivitiesOkResponse = {
  content: { 'application/json': { schema: resolver(ApplicationActivitiesSchema) } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
    'X-Next-Token': {
      description: 'Token used to poll for updates.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchApplicationActivitiesPartialResponse = {
  content: { 'application/json': { schema: resolver(ApplicationActivitiesSchema) } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchApplicationActivityOkResponse = {
  content: { 'application/octet-stream': { schema: resolver(ApplicationActivityContentsSchema) } },
  description: 'OK',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: resolver(v.string()),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: resolver(v.string()),
    },
  },
}
export const FetchApplicationActivityPartialResponse = {
  content: { 'application/octet-stream': { schema: resolver(ApplicationActivityContentsSchema) } },
  description: 'Partial Result',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: resolver(v.string()),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchBoundariesOkResponse = {
  content: { 'application/json': { schema: resolver(BoundariesSchema) } },
  description: 'OK',
}
export const FetchBoundaryByIdOkResponse = {
  content: { 'application/json': { schema: resolver(BoundarySchema) } },
  description: 'OK',
}
export const FetchExportContentsByIdPartialResponse = {
  content: { 'application/octet-stream': { schema: resolver(ExportContentsSchema) } },
  description: 'Partial Result',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242879/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: resolver(v.string()),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchExportStatusByIdOkResponse = {
  content: { 'application/json': { schema: resolver(ExportStatusSchema) } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchFarmOrganizationByTypeAndIdOkResponse = {
  content: { 'application/json': { schema: resolver(FarmOrganizationSchema) } },
  description: 'Returns the requested farm organization.',
  headers: { 'X-Http-Request-Id': { schema: resolver(v.string()) } },
}
export const FetchFieldByIdOkResponse = {
  content: { 'application/json': { schema: resolver(FieldSchema) } },
  description: 'Returns the requested Field.',
  headers: { 'X-Http-Request-Id': { schema: resolver(v.string()) } },
}
export const FetchFieldsOkResponse = {
  content: { 'application/json': { schema: resolver(FieldsSchema) } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
    'X-Next-Token': {
      description: 'Token used to poll for updates.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchFieldsPartialResponse = {
  content: { 'application/json': { schema: resolver(FieldsSchema) } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchHarvestActivitiesOkResponse = {
  content: { 'application/json': { schema: resolver(HarvestActivitiesSchema) } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
    'X-Next-Token': {
      description: 'Token used to poll for updates.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchHarvestActivitiesPartialResponse = {
  content: { 'application/json': { schema: resolver(HarvestActivitiesSchema) } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchHarvestActivityOkResponse = {
  content: { 'application/octet-stream': { schema: resolver(HarvestActivityContentsSchema) } },
  description: 'OK',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: resolver(v.string()),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: resolver(v.string()),
    },
  },
}
export const FetchHarvestActivityPartialResponse = {
  content: { 'application/octet-stream': { schema: resolver(HarvestActivityContentsSchema) } },
  description: 'Partial Result',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: resolver(v.string()),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchOperationsOkResponse = {
  content: { 'application/json': { schema: resolver(OperationsSchema) } },
  description: 'Returns the requested operations.',
  headers: { 'X-Http-Request-Id': { schema: resolver(v.string()) } },
}
export const FetchPlantingActivitiesOkResponse = {
  content: { 'application/json': { schema: resolver(PlantingActivitiesSchema) } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
    'X-Next-Token': {
      description: 'Token used to poll for updates.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchPlantingActivitiesPartialResponse = {
  content: { 'application/json': { schema: resolver(PlantingActivitiesSchema) } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchPlantingActivityOkResponse = {
  content: { 'application/octet-stream': { schema: resolver(PlantingActivityContentsSchema) } },
  description: 'OK',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: resolver(v.string()),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: resolver(v.string()),
    },
  },
}
export const FetchPlantingActivityPartialResponse = {
  content: { 'application/octet-stream': { schema: resolver(PlantingActivityContentsSchema) } },
  description: 'Partial Result',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: resolver(v.string()),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchResourceOwnerOkResponse = {
  content: { 'application/json': { schema: resolver(ResourceOwnerSchema) } },
  description: 'OK',
}
export const FetchScoutingObservationAttachmentContentsOkResponse = {
  content: {
    'image/jpeg': { schema: resolver(ScoutingObservationAttachmentContentsSchema) },
    'image/png': { schema: resolver(ScoutingObservationAttachmentContentsSchema) },
  },
  description: 'OK',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: resolver(v.string()),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: resolver(v.string()),
    },
  },
}
export const FetchScoutingObservationAttachmentContentsPartialResponse = {
  content: { 'image/jpeg': { schema: resolver(ScoutingObservationAttachmentContentsSchema) } },
  description: 'Partial Result',
  headers: {
    'Content-Range': {
      description:
        'Byte range `bytes start-end/total` (https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.16). e.g. bytes 0-5242880/10242880. Downloads larger than 5MiB (5242880 bytes) in size must be downloaded in chunks no larger than 5MiB (5242880 bytes) and no smaller than 1MiB (1048576 bytes). The last chunk could be less than 1MiB (1048576 bytes).',
      schema: resolver(v.string()),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchScoutingObservationAttachmentsOkResponse = {
  content: { 'application/json': { schema: resolver(ScoutingObservationAttachmentsSchema) } },
  description: 'OK',
}
export const FetchScoutingObservationAttachmentsPartialResponse = {
  content: { 'application/json': { schema: resolver(ScoutingObservationAttachmentsSchema) } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchScoutingObservationByIdOkResponse = {
  content: { 'application/json': { schema: resolver(ScoutingObservationSchema) } },
  description: 'Returns the requested scouting observation.',
  headers: { 'X-Http-Request-Id': { schema: resolver(v.string()) } },
}
export const FetchScoutingObservationsOkResponse = {
  content: { 'application/json': { schema: resolver(ScoutingObservationsSchema) } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
    'X-Next-Token': {
      description: 'Token used to poll for updates.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchScoutingObservationsPartialResponse = {
  content: { 'application/json': { schema: resolver(ScoutingObservationsSchema) } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: resolver(v.string()),
    },
  },
}
export const FetchUploadStatusByIdOkResponse = {
  content: { 'application/json': { schema: resolver(UploadStatusSchema) } },
  description: 'OK',
}
export const FetchUploadStatusesOkResponse = {
  content: { 'application/json': { schema: resolver(UploadStatusesSchema) } },
  description: 'OK',
}
export const HealthzOkResponse = {
  content: { 'application/json': { schema: resolver(EmptySchema) } },
  description: '200 response',
}
export const PostExportOkResponse = {
  content: { 'application/json': { schema: resolver(CreatedExportSchema) } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const PostUploadOkResponse = {
  content: { 'application/json': { schema: resolver(CreatedUploadSchema) } },
  description: 'Returns a new upload with ID used to PUT file contents.',
  headers: { 'X-Http-Request-Id': { schema: resolver(v.string()) } },
}
export const ReportConflictResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Conflict (Report generation is still in progress)',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const ReportGoneResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Gone (Report is expired)',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: resolver(v.string()),
    },
  },
}
export const UploadBoundaryOkResponse = {
  content: { 'application/json': { schema: resolver(UploadedBoundaryIdSchema) } },
  description: 'OK',
}
