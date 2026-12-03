import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ApplicationActivitySummarySchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time the application activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
  endTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  fieldIds: Schema.Array(Schema.String).annotate({
    description: 'Array of field ids associated the application activity.',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of an application activity.',
  }),
  length: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The size in bytes of the raw application activity file.' }),
  startTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time the application activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export type ApplicationActivitySummary = Schema.Schema.Type<typeof ApplicationActivitySummarySchema>

export const ApplicationActivitiesSchema = Schema.Struct({
  results: Schema.Array(ApplicationActivitySummarySchema),
}).annotate({ description: 'A batch of application activities' })

export type ApplicationActivities = Schema.Schema.Type<typeof ApplicationActivitiesSchema>

export const BinaryDataSchema = Schema.instanceOf(File).annotate({ description: 'Binary contents' })

export type BinaryData = Schema.Schema.Type<typeof BinaryDataSchema>

export const ApplicationActivityContentsSchema = Schema.Struct({ body: BinaryDataSchema })

export type ApplicationActivityContents = Schema.Schema.Type<
  typeof ApplicationActivityContentsSchema
>

export const AreaSchema = Schema.Struct({
  q: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  u: Schema.String,
}).annotate({
  description: 'Area with units. Units are always "hectare".',
  jsonSchemaExamples: [{ q: 1, u: 'hectare' }],
})

export type Area = Schema.Schema.Type<typeof AreaSchema>

export const BinarySchema = Schema.instanceOf(File)

export type Binary = Schema.Schema.Type<typeof BinarySchema>

export const GeometrySchema = Schema.Struct({
  coordinates: Schema.Array(Schema.String),
  type: Schema.Literals(['Point', 'Polygon', 'MultiPolygon']),
}).annotate({
  description: 'GeoJSON',
  jsonSchemaExamples: [{ coordinates: [0, 0], type: 'Point' }],
})

export type Geometry = Schema.Schema.Type<typeof GeometrySchema>

export const PointSchema = Schema.Struct({
  coordinates: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  type: Schema.String,
}).annotate({ jsonSchemaExamples: [{ coordinates: [-122.2, 38.1], type: 'Point' }] })

export type Point = Schema.Schema.Type<typeof PointSchema>

export const BoundaryPropertiesSchema = Schema.Struct({
  area: AreaSchema,
  centroid: PointSchema,
}).annotate({ description: 'Properties map.' })

export type BoundaryProperties = Schema.Schema.Type<typeof BoundaryPropertiesSchema>

export const BoundarySchema = Schema.Struct({
  geometry: GeometrySchema,
  id: Schema.String.check(Schema.isUUID()),
  properties: BoundaryPropertiesSchema,
  type: Schema.Literal('Feature'),
}).annotate({ description: 'Arbitrary boundary.  GeoJSON Feature.' })

export type Boundary = Schema.Schema.Type<typeof BoundarySchema>

export const BoundariesSchema = Schema.Struct({
  features: Schema.Array(BoundarySchema),
  type: Schema.Literal('FeatureCollection'),
}).annotate({ description: 'A batch of boundary results' })

export type Boundaries = Schema.Schema.Type<typeof BoundariesSchema>

export const BoundariesQuerySchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the boundary.',
    }),
  ),
})

export type BoundariesQuery = Schema.Schema.Type<typeof BoundariesQuerySchema>

export const BoundaryUploadSchema = Schema.Struct({ geometry: GeometrySchema }).annotate({
  description: 'Arbitrary boundary in a geometry map',
})

export type BoundaryUpload = Schema.Schema.Type<typeof BoundaryUploadSchema>

export const CreatedExportSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for the export.',
  }),
})

export type CreatedExport = Schema.Schema.Type<typeof CreatedExportSchema>

export const CreatedUploadSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Successfully created upload request',
})

export type CreatedUpload = Schema.Schema.Type<typeof CreatedUploadSchema>

export const EmptySchema = Schema.Struct({})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.String,
      id: Schema.String.check(Schema.isUUID()),
      message: Schema.String.annotate({ description: 'Description of the error encountered.' }),
    }),
  ),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ExportSchema = Schema.Struct({
  contentType: Schema.Literals([
    'application/vnd.climate.acrsi.geojson',
    'application/vnd.climate.harvest.geojson',
  ]).annotate({
    description:
      'Content type representing data being exported (e.g. application/vnd.climate.acrsi.geojson).',
  }),
  definition: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "Additional specifications for a client's data export request, dependent on the content type.",
    }),
  ),
}).annotate({ description: 'Client request to export data from a user.' })

export type Export = Schema.Schema.Type<typeof ExportSchema>

export const ExportContentsSchema = Schema.Struct({ body: BinaryDataSchema })

export type ExportContents = Schema.Schema.Type<typeof ExportContentsSchema>

export const ExportStatusSchema = Schema.Struct({
  checksum: Schema.optionalKey(
    Schema.String.annotate({ description: "Base64 encoded MD5 hash of the export's contents." }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message indicating reason for validation failure.' }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: "Size of the export's contents in bytes." }),
  ),
  status: Schema.Literals(['PROCESSING', 'INVALID', 'EXPIRED', 'COMPLETED', 'NO_DATA']).annotate({
    description:
      'Current status of the export request:\n  * `PROCESSING` - Export request has been received by Climate and is being processed.\n  * `INVALID` - Export request has failed validity check.\n  * `EXPIRED` - Export contents have expired, and are no longer available for retrieval.\n  * `COMPLETED` - The export request has been successfully processed, and its contents are available for retrieval.\n  * `NO_DATA` - The export request completed successfully but generated no data.\n',
  }),
  xNextToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Token which may be used when executing an identical export in\nthe future, but which only wants export data which was not\npreviously exported.\nAssume a given field export request matches 12 fields today. And\ntomorrow it matches 15 fields. By passing the xNextToken in the\ndefinition section of tomorrow's field export request, only the\n3 additional fields would be exported. Note, all other parameters\npassed in the definition section must be identical to the original\nrequest.\n",
    }),
  ),
})

export type ExportStatus = Schema.Schema.Type<typeof ExportStatusSchema>

export const FarmOrganizationSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for a farm organization.',
  }),
  name: Schema.String.annotate({ description: 'Name of the farm organization.' }),
  type: Schema.Literal('farm').annotate({ description: 'Type of the farm organization.' }),
}).annotate({
  description: 'Logical representation of a farm organization with a name and type.',
  jsonSchemaExamples: [
    { id: '00000000-0000-0000-0000-000000000000', name: 'Back Forty', type: 'farm' },
  ],
})

export type FarmOrganization = Schema.Schema.Type<typeof FarmOrganizationSchema>

export const ParentSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for the parent of a farm organization.',
  }),
  type: Schema.Literal('farm').annotate({
    description: 'Type of the parent of a farm organization.',
  }),
}).annotate({
  description: 'A minimal set of attributes regarding the parent of a farm organization.',
})

export type Parent = Schema.Schema.Type<typeof ParentSchema>

export const FieldSchema = Schema.Struct({
  boundaryId: Schema.String.check(Schema.isUUID()).annotate({
    description: "Unique identifier for the current Field's Boundary.",
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for a Field.',
  }),
  name: Schema.String.annotate({ description: 'Name of the Field.' }),
  parent: ParentSchema,
  resourceOwnerId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the resource owner that owns the Field.',
  }),
}).annotate({
  description:
    'Logical representation of a Field with a name.  Spatial attributes of the Field are provided in the Boundary.',
  jsonSchemaExamples: [
    {
      boundaryId: '00000000-0000-0000-0000-000000000000',
      id: '00000000-0000-0000-0000-000000000000',
      name: 'Back Forty',
      parent: { id: '00000000-0000-0000-0000-000000000000', type: 'farm' },
      resourceOwnerId: '00000000-0000-0000-0000-000000000000',
    },
  ],
})

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const FieldsSchema = Schema.Struct({ results: Schema.Array(FieldSchema) }).annotate({
  description: 'A batch of field results',
})

export type Fields = Schema.Schema.Type<typeof FieldsSchema>

export const HarvestActivitySummarySchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time the harvest activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
  endTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  fieldIds: Schema.Array(Schema.String).annotate({
    description: 'Array of field ids associated the harvest activity.',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of a harvest activity.',
  }),
  length: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The size in bytes of the raw harvest activity file.' }),
  startTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time the harvest activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export type HarvestActivitySummary = Schema.Schema.Type<typeof HarvestActivitySummarySchema>

export const HarvestActivitiesSchema = Schema.Struct({
  results: Schema.Array(HarvestActivitySummarySchema),
}).annotate({ description: 'A batch of harvest activities' })

export type HarvestActivities = Schema.Schema.Type<typeof HarvestActivitiesSchema>

export const HarvestActivityContentsSchema = Schema.Struct({ body: BinaryDataSchema })

export type HarvestActivityContents = Schema.Schema.Type<typeof HarvestActivityContentsSchema>

export const MetadataSchema = Schema.Unknown

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const OperationSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for the operation.',
  }),
  name: Schema.String.annotate({ description: 'Name of the operation.' }),
  resourceOwnerId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the resource owner that owns the Operation.',
  }),
}).annotate({
  description: 'Logical representation of an operation with a name and resource owner.',
  jsonSchemaExamples: [
    {
      id: '00000000-0000-0000-0000-000000000000',
      name: 'Back Forty',
      resourceOwnerId: '00000000-0000-0000-0000-000000000000',
    },
  ],
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const OperationsSchema = Schema.Struct({ results: Schema.Array(OperationSchema) }).annotate({
  description: 'A batch of operation results.',
})

export type Operations = Schema.Schema.Type<typeof OperationsSchema>

export const PlantingActivitySummarySchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time the planting activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
  endTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  fieldIds: Schema.Array(Schema.String).annotate({
    description: 'Array of field ids associated the planting activity.',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of a planting activity.',
  }),
  length: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The size in bytes of the raw planting activity file.' }),
  startTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time the planting activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export type PlantingActivitySummary = Schema.Schema.Type<typeof PlantingActivitySummarySchema>

export const PlantingActivitiesSchema = Schema.Struct({
  results: Schema.Array(PlantingActivitySummarySchema),
}).annotate({ description: 'A batch of planting activities' })

export type PlantingActivities = Schema.Schema.Type<typeof PlantingActivitiesSchema>

export const PlantingActivityContentsSchema = Schema.Struct({ body: BinaryDataSchema })

export type PlantingActivityContents = Schema.Schema.Type<typeof PlantingActivityContentsSchema>

export const ResourceOwnerSchema = Schema.Struct({
  email: Schema.String,
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
})

export type ResourceOwner = Schema.Schema.Type<typeof ResourceOwnerSchema>

export const ScoutingTagSchema = Schema.Struct({ code: Schema.String })

export type ScoutingTag = Schema.Schema.Type<typeof ScoutingTagSchema>

export const ScoutingObservationSchema = Schema.Struct({
  endTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  fieldIds: Schema.Array(Schema.String).annotate({
    description: 'Array of field ids associated with this observation.',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of a scouting observation.',
  }),
  location: GeometrySchema.annotate({
    description: 'Where the scouting observation occurred.  GeoJson in WGS84.',
  }),
  locationDisplayColor: Schema.Literals([
    '#307af7',
    '#38d753',
    '#b037e4',
    '#ef3e3e',
    '#f7ec41',
    '#ff8439',
    '#808080',
  ]).annotate({
    description:
      'Color of scouting pin assigned in the Climate FieldView app.\nLimited in the Ux to a set of RGB values.\n* #307af7\n* #38d753\n* #b037e4\n* #ef3e3e\n* #f7ec41\n* #ff8439\n* #808080\n',
  }),
  note: Schema.String.annotate({
    description: 'The text of the scouting observation. Maximum of 4000 characters.',
  }),
  startTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  status: Schema.Literals(['ACTIVE', 'DELETED']).annotate({
    description: 'The status of the scouting observation For example : ACTIVE, DELETED',
  }),
  tags: Schema.Array(ScoutingTagSchema).annotate({
    description:
      'For example, ROCK_STONE, PONDING_WET, HAIL Maximum 20 tags allowed, 40 characters per tag.',
  }),
  timespan: Schema.Literals(['PERMANENT', 'SEASONAL']).annotate({
    description: 'Permanent or seasonal',
  }),
  title: Schema.String.annotate({
    description:
      'The title or summary of the scouting observation. 40 Characters long, no emojis, and leading and trailing whitespace will be trimmed.',
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export type ScoutingObservation = Schema.Schema.Type<typeof ScoutingObservationSchema>

export const ScoutingObservationAttachmentSchema = Schema.Struct({
  contentType: Schema.String.annotate({
    description: 'The content type of the attachment, e.g. image/png.',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'id of the attachment' }),
  length: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The number of bytes in the attachment.' }),
  status: Schema.Literals(['ACTIVE', 'DELETED']).annotate({
    description: 'The status of the attachment. For example : ACTIVE, DELETED',
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time the attachment was last updated.\nTime in ISO 8601 format with UTC timezone, 3 fractional seconds.\n(https://tools.ietf.org/html/rfc3339)\n',
  }),
})

export type ScoutingObservationAttachment = Schema.Schema.Type<
  typeof ScoutingObservationAttachmentSchema
>

export const ScoutingObservationAttachmentContentsSchema = Schema.Struct({ body: BinaryDataSchema })

export type ScoutingObservationAttachmentContents = Schema.Schema.Type<
  typeof ScoutingObservationAttachmentContentsSchema
>

export const ScoutingObservationAttachmentsSchema = Schema.Struct({
  results: Schema.Array(ScoutingObservationAttachmentSchema),
}).annotate({ description: 'A batch of scouting attachments' })

export type ScoutingObservationAttachments = Schema.Schema.Type<
  typeof ScoutingObservationAttachmentsSchema
>

export const ScoutingObservationSummarySchema = Schema.Struct({
  endTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of a scouting observation.',
  }),
  startTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  }),
})

export type ScoutingObservationSummary = Schema.Schema.Type<typeof ScoutingObservationSummarySchema>

export const ScoutingObservationsSchema = Schema.Struct({
  results: Schema.Array(ScoutingObservationSummarySchema),
}).annotate({ description: 'A batch of scouting observations' })

export type ScoutingObservations = Schema.Schema.Type<typeof ScoutingObservationsSchema>

export const UploadSchema = Schema.Struct({
  contentType: Schema.Literals([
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
  ]).annotate({
    description:
      'Content type representing data being uploaded (e.g. image/vnd.climate.rgb.geotiff)',
  }),
  length: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Content size in bytes' }),
  md5: Schema.String.annotate({ description: 'Base64 encoded md5 hash of the content' }),
  metadata: Schema.optionalKey(MetadataSchema),
}).annotate({ description: 'Client request to upload data for a user.' })

export type Upload = Schema.Schema.Type<typeof UploadSchema>

export const UploadStatusSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for the upload.',
  }),
  status: Schema.Literals([
    'UPLOADING',
    'INVALID',
    'PENDING',
    'INBOX',
    'DECLINED',
    'IMPORTING',
    'SUCCESS',
  ]).annotate({
    description:
      'Current status of the upload:\n  * `UPLOADING` - Uploading has started, parts are still coming in.\n  * `INVALID` - Upload has failed validity check.\n  * `PENDING` - Upload has been received by Climate and is being processed.\n  * `INBOX` - The upload is awaiting user acceptance in their Data Inbox.\n  * `DECLINED` - The user has declined the upload in their Data Inbox.\n  * `IMPORTING` - The user has accepted the upload and it is being imported into their account.\n  * `SUCCESS` - The upload has been successfully imported.\n',
  }),
})

export type UploadStatus = Schema.Schema.Type<typeof UploadStatusSchema>

export const UploadStatusQuerySchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the upload.',
    }),
  ),
})

export type UploadStatusQuery = Schema.Schema.Type<typeof UploadStatusQuerySchema>

export const UploadStatusesSchema = Schema.Struct({ results: Schema.Array(UploadStatusSchema) })

export type UploadStatuses = Schema.Schema.Type<typeof UploadStatusesSchema>

export const UploadedBoundaryIdSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
}).annotate({ description: 'Unique identifier of a successfully uploaded boundary' })

export type UploadedBoundaryId = Schema.Schema.Type<typeof UploadedBoundaryIdSchema>

export const AcceptParamsSchema = Schema.String
export const ApplicationActivityIdParamsSchema = Schema.String.check(Schema.isUUID())
export const BinaryContentTypeParamsSchema = Schema.String
export const BoundaryIdParamsSchema = Schema.String.check(Schema.isUUID())
export const ContentRangeParamsSchema = Schema.String
export const ExportIdParamsSchema = Schema.String.check(Schema.isUUID())
export const FarmOrganizationIdParamsSchema = Schema.String.check(Schema.isUUID())
export const FarmOrganizationTypeParamsSchema = Schema.Literal('farm')
export const FieldIdParamsSchema = Schema.String.check(Schema.isUUID())
export const HarvestActivityIdParamsSchema = Schema.String.check(Schema.isUUID())
export const OccurredAfterParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const OccurredBeforeParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const OptionalFieldNamePrefixParamsSchema = Schema.String
export const OptionalResourceOwnerIdParamsSchema = Schema.String.check(Schema.isUUID())
export const OptionalResourceOwnerIdListParamsSchema = Schema.String
export const PlantingActivityIdParamsSchema = Schema.String.check(Schema.isUUID())
export const RangeParamsSchema = Schema.String
export const ResourceOwnerIdParamsSchema = Schema.String.check(Schema.isUUID())
export const ScoutingObservationAttachmentIdParamsSchema = Schema.String.check(Schema.isUUID())
export const ScoutingObservationIdParamsSchema = Schema.String.check(Schema.isUUID())
export const UpdatedAfterParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const UploadIdParamsSchema = Schema.String.check(Schema.isUUID())
export const XLimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
export const XNextTokenParamsSchema = Schema.String
export const XRecipientEmailParamsSchema = Schema.String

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
      schema: Schema.String,
    },
  },
}
export const _204Response = {
  description: 'No Content',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const _304Response = {
  content: { 'application/json': { schema: EmptySchema } },
  description: 'Not Modified',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
    'X-Next-Token': {
      description: 'A token which may be used to poll for updates.',
      schema: Schema.String,
    },
  },
}
export const _400Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Bad Input',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const _401Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Unauthorized',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const _403Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Forbidden',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const _404Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Not Found',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const _409Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Conflict',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const _410Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Gone',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const _416Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Range Not Satisfiable',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const _429Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Too Many Requests',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const _500Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Internal Server Error',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const _503Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Server Busy',
  headers: {
    'Retry-After': {
      description: 'Number of seconds to wait before retrying the request.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const FetchApplicationActivitiesOkResponse = {
  content: { 'application/json': { schema: ApplicationActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: Schema.String },
  },
}
export const FetchApplicationActivitiesPartialResponse = {
  content: { 'application/json': { schema: ApplicationActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: Schema.String,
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
      schema: Schema.String,
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: Schema.String,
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
      schema: Schema.String,
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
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
      schema: Schema.String,
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const FetchExportStatusByIdOkResponse = {
  content: { 'application/json': { schema: ExportStatusSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const FetchFarmOrganizationByTypeAndIdOkResponse = {
  content: { 'application/json': { schema: FarmOrganizationSchema } },
  description: 'Returns the requested farm organization.',
  headers: { 'X-Http-Request-Id': { schema: Schema.String } },
}
export const FetchFieldByIdOkResponse = {
  content: { 'application/json': { schema: FieldSchema } },
  description: 'Returns the requested Field.',
  headers: { 'X-Http-Request-Id': { schema: Schema.String } },
}
export const FetchFieldsOkResponse = {
  content: { 'application/json': { schema: FieldsSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: Schema.String },
  },
}
export const FetchFieldsPartialResponse = {
  content: { 'application/json': { schema: FieldsSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: Schema.String,
    },
  },
}
export const FetchHarvestActivitiesOkResponse = {
  content: { 'application/json': { schema: HarvestActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: Schema.String },
  },
}
export const FetchHarvestActivitiesPartialResponse = {
  content: { 'application/json': { schema: HarvestActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: Schema.String,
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
      schema: Schema.String,
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: Schema.String,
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
      schema: Schema.String,
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const FetchOperationsOkResponse = {
  content: { 'application/json': { schema: OperationsSchema } },
  description: 'Returns the requested operations.',
  headers: { 'X-Http-Request-Id': { schema: Schema.String } },
}
export const FetchPlantingActivitiesOkResponse = {
  content: { 'application/json': { schema: PlantingActivitiesSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: Schema.String },
  },
}
export const FetchPlantingActivitiesPartialResponse = {
  content: { 'application/json': { schema: PlantingActivitiesSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: Schema.String,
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
      schema: Schema.String,
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: Schema.String,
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
      schema: Schema.String,
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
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
      schema: Schema.String,
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request',
      schema: Schema.String,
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
      schema: Schema.String,
    },
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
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
      schema: Schema.String,
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: Schema.String,
    },
  },
}
export const FetchScoutingObservationByIdOkResponse = {
  content: { 'application/json': { schema: ScoutingObservationSchema } },
  description: 'Returns the requested scouting observation.',
  headers: { 'X-Http-Request-Id': { schema: Schema.String } },
}
export const FetchScoutingObservationsOkResponse = {
  content: { 'application/json': { schema: ScoutingObservationsSchema } },
  description: 'OK',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
    'X-Next-Token': { description: 'Token used to poll for updates.', schema: Schema.String },
  },
}
export const FetchScoutingObservationsPartialResponse = {
  content: { 'application/json': { schema: ScoutingObservationsSchema } },
  description: 'Partial Result',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
    'X-Next-Token': {
      description: 'Token used to fetch next batch of results.',
      schema: Schema.String,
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
      schema: Schema.String,
    },
  },
}
export const PostUploadOkResponse = {
  content: { 'application/json': { schema: CreatedUploadSchema } },
  description: 'Returns a new upload with ID used to PUT file contents.',
  headers: { 'X-Http-Request-Id': { schema: Schema.String } },
}
export const ReportConflictResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Conflict (Report generation is still in progress)',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const ReportGoneResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Gone (Report is expired)',
  headers: {
    'X-Http-Request-Id': {
      description: 'Unique identifier assigned to the request.',
      schema: Schema.String,
    },
  },
}
export const UploadBoundaryOkResponse = {
  content: { 'application/json': { schema: UploadedBoundaryIdSchema } },
  description: 'OK',
}

export const postV4BoundariesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BoundaryUploadSchema),
  response: Schema.toStandardSchemaV1(UploadedBoundaryIdSchema),
})

export const postV4BoundariesQueryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BoundariesQuerySchema),
  response: Schema.toStandardSchemaV1(BoundariesSchema),
})

export const getV4BoundariesBoundaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ boundaryId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(BoundarySchema),
})

export const postV4ExportsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExportSchema),
  response: Schema.toStandardSchemaV1(CreatedExportSchema),
})

export const getV4ExportsExportIdContentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ exportId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String, range: Schema.String })),
})

export const getV4ExportsExportIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ exportId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(ExportStatusSchema),
})

export const getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      farmOrganizationType: Schema.Literal('farm'),
      farmOrganizationId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(FarmOrganizationSchema),
})

export const getV4FieldsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ fieldName: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-next-token': Schema.optionalKey(Schema.String),
      'x-limit': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FieldsSchema),
})

export const getV4FieldsAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ fieldName: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-next-token': Schema.optionalKey(Schema.String),
      'x-limit': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FieldsSchema),
})

export const getV4FieldsFieldIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fieldId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(FieldSchema),
})

export const getV4LayersAsAppliedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resourceOwnerId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      occurredAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      occurredBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String,
      'x-next-token': Schema.optionalKey(Schema.String),
      'x-limit': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApplicationActivitiesSchema),
})

export const getV4LayersAsAppliedActivityIdContentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ activityId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String, range: Schema.String })),
})

export const getV4LayersAsHarvestedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resourceOwnerId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      occurredAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      occurredBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String,
      'x-next-token': Schema.optionalKey(Schema.String),
      'x-limit': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HarvestActivitiesSchema),
})

export const getV4LayersAsHarvestedActivityIdContentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ activityId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String, range: Schema.String })),
})

export const getV4LayersAsPlantedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resourceOwnerId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      occurredAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      occurredBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String,
      'x-next-token': Schema.optionalKey(Schema.String),
      'x-limit': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlantingActivitiesSchema),
})

export const getV4LayersAsPlantedActivityIdContentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ activityId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String, range: Schema.String })),
})

export const getV4LayersScoutingObservationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      occurredAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      occurredBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-next-token': Schema.optionalKey(Schema.String),
      'x-limit': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ScoutingObservationsSchema),
})

export const getV4LayersScoutingObservationsScoutingObservationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ scoutingObservationId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(ScoutingObservationSchema),
})

export const getV4LayersScoutingObservationsScoutingObservationIdAttachmentsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ scoutingObservationId: Schema.String.check(Schema.isUUID()) }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-next-token': Schema.optionalKey(Schema.String),
        'x-limit': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(ScoutingObservationAttachmentsSchema),
  },
)

export const getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        scoutingObservationId: Schema.String.check(Schema.isUUID()),
        attachmentId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ accept: Schema.String, range: Schema.String }),
    ),
  })

export const getV4OperationsAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ resourceOwnerId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OperationsSchema),
})

export const getV4ResourceOwnersResourceOwnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ resourceOwnerId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(ResourceOwnerSchema),
})

export const postV4UploadsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-recipient-email': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UploadSchema),
  response: Schema.toStandardSchemaV1(CreatedUploadSchema),
})

export const postV4UploadsStatusQueryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UploadStatusQuerySchema),
  response: Schema.toStandardSchemaV1(UploadStatusesSchema),
})

export const putV4UploadsUploadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ uploadId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'content-range': Schema.String, 'content-type': Schema.String }),
  ),
})

export const getV4UploadsUploadIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ uploadId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(UploadStatusSchema),
})
