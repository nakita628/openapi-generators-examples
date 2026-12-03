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

export type ApplicationActivitySummarySchema = Schema.Schema.Type<
  typeof ApplicationActivitySummarySchema
>

export const ApplicationActivitiesSchema = Schema.Struct({
  results: Schema.Array(ApplicationActivitySummarySchema),
}).annotate({ description: 'A batch of application activities' })

export type ApplicationActivitiesSchema = Schema.Schema.Type<typeof ApplicationActivitiesSchema>

export const BinaryDataSchema = Schema.instanceOf(File).annotate({ description: 'Binary contents' })

export type BinaryDataSchema = Schema.Schema.Type<typeof BinaryDataSchema>

export const ApplicationActivityContentsSchema = Schema.Struct({ body: BinaryDataSchema })

export type ApplicationActivityContentsSchema = Schema.Schema.Type<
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

export type AreaSchema = Schema.Schema.Type<typeof AreaSchema>

export const BinarySchema = Schema.instanceOf(File)

export type BinarySchema = Schema.Schema.Type<typeof BinarySchema>

export const GeometrySchema = Schema.Struct({
  coordinates: Schema.Array(Schema.String),
  type: Schema.Literals(['Point', 'Polygon', 'MultiPolygon']),
}).annotate({
  description: 'GeoJSON',
  jsonSchemaExamples: [{ coordinates: [0, 0], type: 'Point' }],
})

export type GeometrySchema = Schema.Schema.Type<typeof GeometrySchema>

export const PointSchema = Schema.Struct({
  coordinates: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  type: Schema.String,
}).annotate({ jsonSchemaExamples: [{ coordinates: [-122.2, 38.1], type: 'Point' }] })

export type PointSchema = Schema.Schema.Type<typeof PointSchema>

export const BoundaryPropertiesSchema = Schema.Struct({
  area: AreaSchema,
  centroid: PointSchema,
}).annotate({ description: 'Properties map.' })

export type BoundaryPropertiesSchema = Schema.Schema.Type<typeof BoundaryPropertiesSchema>

export const BoundarySchema = Schema.Struct({
  geometry: GeometrySchema,
  id: Schema.String.check(Schema.isUUID()),
  properties: BoundaryPropertiesSchema,
  type: Schema.Literal('Feature'),
}).annotate({ description: 'Arbitrary boundary.  GeoJSON Feature.' })

export type BoundarySchema = Schema.Schema.Type<typeof BoundarySchema>

export const BoundariesSchema = Schema.Struct({
  features: Schema.Array(BoundarySchema),
  type: Schema.Literal('FeatureCollection'),
}).annotate({ description: 'A batch of boundary results' })

export type BoundariesSchema = Schema.Schema.Type<typeof BoundariesSchema>

export const BoundariesQuerySchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the boundary.',
    }),
  ),
})

export type BoundariesQuerySchema = Schema.Schema.Type<typeof BoundariesQuerySchema>

export const BoundaryUploadSchema = Schema.Struct({ geometry: GeometrySchema }).annotate({
  description: 'Arbitrary boundary in a geometry map',
})

export type BoundaryUploadSchema = Schema.Schema.Type<typeof BoundaryUploadSchema>

export const CreatedExportSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for the export.',
  }),
})

export type CreatedExportSchema = Schema.Schema.Type<typeof CreatedExportSchema>

export const CreatedUploadSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Successfully created upload request',
})

export type CreatedUploadSchema = Schema.Schema.Type<typeof CreatedUploadSchema>

export const EmptySchema = Schema.Struct({})

export type EmptySchema = Schema.Schema.Type<typeof EmptySchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.String,
      id: Schema.String.check(Schema.isUUID()),
      message: Schema.String.annotate({ description: 'Description of the error encountered.' }),
    }),
  ),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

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

export type ExportSchema = Schema.Schema.Type<typeof ExportSchema>

export const ExportContentsSchema = Schema.Struct({ body: BinaryDataSchema })

export type ExportContentsSchema = Schema.Schema.Type<typeof ExportContentsSchema>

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

export type ExportStatusSchema = Schema.Schema.Type<typeof ExportStatusSchema>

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

export type FarmOrganizationSchema = Schema.Schema.Type<typeof FarmOrganizationSchema>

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

export type ParentSchema = Schema.Schema.Type<typeof ParentSchema>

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

export type FieldSchema = Schema.Schema.Type<typeof FieldSchema>

export const FieldsSchema = Schema.Struct({ results: Schema.Array(FieldSchema) }).annotate({
  description: 'A batch of field results',
})

export type FieldsSchema = Schema.Schema.Type<typeof FieldsSchema>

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

export type HarvestActivitySummarySchema = Schema.Schema.Type<typeof HarvestActivitySummarySchema>

export const HarvestActivitiesSchema = Schema.Struct({
  results: Schema.Array(HarvestActivitySummarySchema),
}).annotate({ description: 'A batch of harvest activities' })

export type HarvestActivitiesSchema = Schema.Schema.Type<typeof HarvestActivitiesSchema>

export const HarvestActivityContentsSchema = Schema.Struct({ body: BinaryDataSchema })

export type HarvestActivityContentsSchema = Schema.Schema.Type<typeof HarvestActivityContentsSchema>

export const MetadataSchema = Schema.Unknown

export type MetadataSchema = Schema.Schema.Type<typeof MetadataSchema>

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

export type OperationSchema = Schema.Schema.Type<typeof OperationSchema>

export const OperationsSchema = Schema.Struct({ results: Schema.Array(OperationSchema) }).annotate({
  description: 'A batch of operation results.',
})

export type OperationsSchema = Schema.Schema.Type<typeof OperationsSchema>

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

export type PlantingActivitySummarySchema = Schema.Schema.Type<typeof PlantingActivitySummarySchema>

export const PlantingActivitiesSchema = Schema.Struct({
  results: Schema.Array(PlantingActivitySummarySchema),
}).annotate({ description: 'A batch of planting activities' })

export type PlantingActivitiesSchema = Schema.Schema.Type<typeof PlantingActivitiesSchema>

export const PlantingActivityContentsSchema = Schema.Struct({ body: BinaryDataSchema })

export type PlantingActivityContentsSchema = Schema.Schema.Type<
  typeof PlantingActivityContentsSchema
>

export const ResourceOwnerSchema = Schema.Struct({
  email: Schema.String,
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
})

export type ResourceOwnerSchema = Schema.Schema.Type<typeof ResourceOwnerSchema>

export const ScoutingTagSchema = Schema.Struct({ code: Schema.String })

export type ScoutingTagSchema = Schema.Schema.Type<typeof ScoutingTagSchema>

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

export type ScoutingObservationSchema = Schema.Schema.Type<typeof ScoutingObservationSchema>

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

export type ScoutingObservationAttachmentSchema = Schema.Schema.Type<
  typeof ScoutingObservationAttachmentSchema
>

export const ScoutingObservationAttachmentContentsSchema = Schema.Struct({ body: BinaryDataSchema })

export type ScoutingObservationAttachmentContentsSchema = Schema.Schema.Type<
  typeof ScoutingObservationAttachmentContentsSchema
>

export const ScoutingObservationAttachmentsSchema = Schema.Struct({
  results: Schema.Array(ScoutingObservationAttachmentSchema),
}).annotate({ description: 'A batch of scouting attachments' })

export type ScoutingObservationAttachmentsSchema = Schema.Schema.Type<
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

export type ScoutingObservationSummarySchema = Schema.Schema.Type<
  typeof ScoutingObservationSummarySchema
>

export const ScoutingObservationsSchema = Schema.Struct({
  results: Schema.Array(ScoutingObservationSummarySchema),
}).annotate({ description: 'A batch of scouting observations' })

export type ScoutingObservationsSchema = Schema.Schema.Type<typeof ScoutingObservationsSchema>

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

export type UploadSchema = Schema.Schema.Type<typeof UploadSchema>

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

export type UploadStatusSchema = Schema.Schema.Type<typeof UploadStatusSchema>

export const UploadStatusQuerySchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the upload.',
    }),
  ),
})

export type UploadStatusQuerySchema = Schema.Schema.Type<typeof UploadStatusQuerySchema>

export const UploadStatusesSchema = Schema.Struct({ results: Schema.Array(UploadStatusSchema) })

export type UploadStatusesSchema = Schema.Schema.Type<typeof UploadStatusesSchema>

export const UploadedBoundaryIdSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
}).annotate({ description: 'Unique identifier of a successfully uploaded boundary' })

export type UploadedBoundaryIdSchema = Schema.Schema.Type<typeof UploadedBoundaryIdSchema>
