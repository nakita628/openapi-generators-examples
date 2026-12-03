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

export const AssociateTrackerConsumerResponseSchema = Type.Object(
  {},
  { ref: 'AssociateTrackerConsumerResponse' },
)

export type AssociateTrackerConsumerResponse = Static<typeof AssociateTrackerConsumerResponseSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const IdSchema = Type.String({
  ref: 'Id',
  pattern: '^[-._\\p{L}\\p{N}]+$',
  minLength: 1,
  maxLength: 100,
})

export type Id = Static<typeof IdSchema>

export const BatchItemErrorCodeSchema = Type.Union(
  [
    Type.Literal('AccessDeniedError'),
    Type.Literal('ConflictError'),
    Type.Literal('InternalServerError'),
    Type.Literal('ResourceNotFoundError'),
    Type.Literal('ThrottlingError'),
    Type.Literal('ValidationError'),
  ],
  { ref: 'BatchItemErrorCode' },
)

export type BatchItemErrorCode = Static<typeof BatchItemErrorCodeSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const BatchItemErrorSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        BatchItemErrorCodeSchema,
        Type.Any({ description: 'The error code associated with the batch request error.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A message with the reason for the batch request error.' }),
      ]),
    ),
  },
  {
    ref: 'BatchItemError',
    description: 'Contains the batch request error details associated with the request.',
  },
)

export type BatchItemError = Static<typeof BatchItemErrorSchema>

export const BatchDeleteDevicePositionHistoryErrorSchema = Type.Object(
  {
    DeviceId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The ID of the device for this position.' }),
    ]),
    Error: BatchItemErrorSchema,
  },
  {
    ref: 'BatchDeleteDevicePositionHistoryError',
    description: 'Contains the tracker resource details.',
  },
)

export type BatchDeleteDevicePositionHistoryError = Static<
  typeof BatchDeleteDevicePositionHistoryErrorSchema
>

export const BatchDeleteDevicePositionHistoryErrorListSchema = Type.Array(
  BatchDeleteDevicePositionHistoryErrorSchema,
  { ref: 'BatchDeleteDevicePositionHistoryErrorList' },
)

export type BatchDeleteDevicePositionHistoryErrorList = Static<
  typeof BatchDeleteDevicePositionHistoryErrorListSchema
>

export const BatchDeleteDevicePositionHistoryResponseSchema = Type.Object(
  {
    Errors: Type.Intersect([
      BatchDeleteDevicePositionHistoryErrorListSchema,
      Type.Any({
        description: 'Contains error details for each device history that failed to delete.',
      }),
    ]),
  },
  { ref: 'BatchDeleteDevicePositionHistoryResponse' },
)

export type BatchDeleteDevicePositionHistoryResponse = Static<
  typeof BatchDeleteDevicePositionHistoryResponseSchema
>

export const BatchDeleteGeofenceErrorSchema = Type.Object(
  {
    Error: Type.Intersect([
      BatchItemErrorSchema,
      Type.Any({ description: 'Contains details associated to the batch error.' }),
    ]),
    GeofenceId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The geofence associated with the error message.' }),
    ]),
  },
  {
    ref: 'BatchDeleteGeofenceError',
    description:
      'Contains error details for each geofence that failed to delete from the geofence collection.',
  },
)

export type BatchDeleteGeofenceError = Static<typeof BatchDeleteGeofenceErrorSchema>

export const BatchDeleteGeofenceErrorListSchema = Type.Array(BatchDeleteGeofenceErrorSchema, {
  ref: 'BatchDeleteGeofenceErrorList',
})

export type BatchDeleteGeofenceErrorList = Static<typeof BatchDeleteGeofenceErrorListSchema>

export const BatchDeleteGeofenceResponseSchema = Type.Object(
  {
    Errors: Type.Intersect([
      BatchDeleteGeofenceErrorListSchema,
      Type.Any({ description: 'Contains error details for each geofence that failed to delete.' }),
    ]),
  },
  { ref: 'BatchDeleteGeofenceResponse' },
)

export type BatchDeleteGeofenceResponse = Static<typeof BatchDeleteGeofenceResponseSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const BatchEvaluateGeofencesErrorSchema = Type.Object(
  {
    DeviceId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The device associated with the position evaluation error.' }),
    ]),
    Error: Type.Intersect([
      BatchItemErrorSchema,
      Type.Any({ description: 'Contains details associated to the batch error.' }),
    ]),
    SampleTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'Specifies a timestamp for when the error occurred in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
  },
  {
    ref: 'BatchEvaluateGeofencesError',
    description:
      'Contains error details for each device that failed to evaluate its position against the geofences in a given geofence collection.',
  },
)

export type BatchEvaluateGeofencesError = Static<typeof BatchEvaluateGeofencesErrorSchema>

export const BatchEvaluateGeofencesErrorListSchema = Type.Array(BatchEvaluateGeofencesErrorSchema, {
  ref: 'BatchEvaluateGeofencesErrorList',
})

export type BatchEvaluateGeofencesErrorList = Static<typeof BatchEvaluateGeofencesErrorListSchema>

export const BatchEvaluateGeofencesResponseSchema = Type.Object(
  {
    Errors: Type.Intersect([
      BatchEvaluateGeofencesErrorListSchema,
      Type.Any({
        description:
          'Contains error details for each device that failed to evaluate its position against the given geofence collection.',
      }),
    ]),
  },
  { ref: 'BatchEvaluateGeofencesResponse' },
)

export type BatchEvaluateGeofencesResponse = Static<typeof BatchEvaluateGeofencesResponseSchema>

export const PositionalAccuracyHorizontalDoubleSchema = Type.Number({
  ref: 'PositionalAccuracyHorizontalDouble',
  minimum: 0,
  maximum: 10000,
})

export type PositionalAccuracyHorizontalDouble = Static<
  typeof PositionalAccuracyHorizontalDoubleSchema
>

export const PositionalAccuracySchema = Type.Object(
  {
    Horizontal: Type.Intersect([
      PositionalAccuracyHorizontalDoubleSchema,
      Type.Any({
        description:
          "Estimated maximum distance, in meters, between the measured position and the true position of a device, along the Earth's surface.",
      }),
    ]),
  },
  { ref: 'PositionalAccuracy', description: 'Defines the level of certainty of the position.' },
)

export type PositionalAccuracy = Static<typeof PositionalAccuracySchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const PositionSchema = Type.Array(DoubleSchema, {
  ref: 'Position',
  minItems: 2,
  maxItems: 2,
})

export type Position = Static<typeof PositionSchema>

export const PropertyMapValueStringSchema = Type.String({
  ref: 'PropertyMapValueString',
  minLength: 1,
  maxLength: 40,
})

export type PropertyMapValueString = Static<typeof PropertyMapValueStringSchema>

export const PropertyMapSchema = Type.Record(Type.String(), PropertyMapValueStringSchema, {
  ref: 'PropertyMap',
  minProperties: 0,
  maxProperties: 3,
})

export type PropertyMap = Static<typeof PropertyMapSchema>

export const DevicePositionUpdateSchema = Type.Object(
  {
    Accuracy: Type.Optional(
      Type.Intersect([
        PositionalAccuracySchema,
        Type.Any({ description: 'The accuracy of the device position.' }),
      ]),
    ),
    DeviceId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The device associated to the position update.' }),
    ]),
    Position: Type.Intersect([
      PositionSchema,
      Type.Any({
        description:
          'The latest device position defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">WGS 84</a> format: <code>[X or longitude, Y or latitude]</code>.',
      }),
    ]),
    PositionProperties: Type.Optional(
      Type.Intersect([
        PropertyMapSchema,
        Type.Any({
          description:
            '<p>Associates one of more properties with the position update. A property is a key-value pair stored with the position update and added to any geofence event the update may trigger.</p> <p>Format: <code>"key" : "value"</code> </p>',
        }),
      ]),
    ),
    SampleTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
  },
  {
    ref: 'DevicePositionUpdate',
    description: 'Contains the position update details for a device.',
  },
)

export type DevicePositionUpdate = Static<typeof DevicePositionUpdateSchema>

export const DevicePositionSchema = Type.Object(
  {
    Accuracy: Type.Optional(
      Type.Intersect([
        PositionalAccuracySchema,
        Type.Any({ description: 'The accuracy of the device position.' }),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The device whose position you retrieved.' }),
      ]),
    ),
    Position: Type.Intersect([
      PositionSchema,
      Type.Any({ description: 'The last known device position.' }),
    ]),
    PositionProperties: Type.Optional(
      Type.Intersect([
        PropertyMapSchema,
        Type.Any({ description: 'The properties associated with the position.' }),
      ]),
    ),
    ReceivedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the tracker resource received the device position in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
    SampleTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
  },
  { ref: 'DevicePosition', description: 'Contains the device position details.' },
)

export type DevicePosition = Static<typeof DevicePositionSchema>

export const DevicePositionListSchema = Type.Array(DevicePositionSchema, {
  ref: 'DevicePositionList',
})

export type DevicePositionList = Static<typeof DevicePositionListSchema>

export const BatchGetDevicePositionErrorSchema = Type.Object(
  {
    DeviceId: Type.Intersect([
      IdSchema,
      Type.Any({ description: "The ID of the device that didn't return a position." }),
    ]),
    Error: Type.Intersect([
      BatchItemErrorSchema,
      Type.Any({ description: 'Contains details related to the error code.' }),
    ]),
  },
  {
    ref: 'BatchGetDevicePositionError',
    description: "Contains error details for each device that didn't return a position.",
  },
)

export type BatchGetDevicePositionError = Static<typeof BatchGetDevicePositionErrorSchema>

export const BatchGetDevicePositionErrorListSchema = Type.Array(BatchGetDevicePositionErrorSchema, {
  ref: 'BatchGetDevicePositionErrorList',
})

export type BatchGetDevicePositionErrorList = Static<typeof BatchGetDevicePositionErrorListSchema>

export const BatchGetDevicePositionResponseSchema = Type.Object(
  {
    DevicePositions: Type.Intersect([
      DevicePositionListSchema,
      Type.Any({
        description:
          'Contains device position details such as the device ID, position, and timestamps for when the position was received and sampled.',
      }),
    ]),
    Errors: Type.Intersect([
      BatchGetDevicePositionErrorListSchema,
      Type.Any({
        description:
          'Contains error details for each device that failed to send its position to the tracker resource.',
      }),
    ]),
  },
  { ref: 'BatchGetDevicePositionResponse' },
)

export type BatchGetDevicePositionResponse = Static<typeof BatchGetDevicePositionResponseSchema>

export const BatchPutGeofenceErrorSchema = Type.Object(
  {
    Error: Type.Intersect([
      BatchItemErrorSchema,
      Type.Any({ description: 'Contains details associated to the batch error.' }),
    ]),
    GeofenceId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The geofence associated with the error message.' }),
    ]),
  },
  {
    ref: 'BatchPutGeofenceError',
    description:
      'Contains error details for each geofence that failed to be stored in a given geofence collection.',
  },
)

export type BatchPutGeofenceError = Static<typeof BatchPutGeofenceErrorSchema>

export const BatchPutGeofenceErrorListSchema = Type.Array(BatchPutGeofenceErrorSchema, {
  ref: 'BatchPutGeofenceErrorList',
})

export type BatchPutGeofenceErrorList = Static<typeof BatchPutGeofenceErrorListSchema>

export const BatchPutGeofenceSuccessSchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the geofence was stored in a geofence collection in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
    GeofenceId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The geofence successfully stored in a geofence collection.' }),
    ]),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the geofence was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
  },
  {
    ref: 'BatchPutGeofenceSuccess',
    description:
      'Contains a summary of each geofence that was successfully stored in a given geofence collection.',
  },
)

export type BatchPutGeofenceSuccess = Static<typeof BatchPutGeofenceSuccessSchema>

export const BatchPutGeofenceSuccessListSchema = Type.Array(BatchPutGeofenceSuccessSchema, {
  ref: 'BatchPutGeofenceSuccessList',
})

export type BatchPutGeofenceSuccessList = Static<typeof BatchPutGeofenceSuccessListSchema>

export const BatchPutGeofenceResponseSchema = Type.Object(
  {
    Errors: Type.Intersect([
      BatchPutGeofenceErrorListSchema,
      Type.Any({
        description:
          'Contains additional error details for each geofence that failed to be stored in a geofence collection.',
      }),
    ]),
    Successes: Type.Intersect([
      BatchPutGeofenceSuccessListSchema,
      Type.Any({
        description:
          'Contains each geofence that was successfully stored in a geofence collection.',
      }),
    ]),
  },
  { ref: 'BatchPutGeofenceResponse' },
)

export type BatchPutGeofenceResponse = Static<typeof BatchPutGeofenceResponseSchema>

export const CircleSchema = Type.Object(
  {
    Center: Type.Intersect([
      PositionSchema,
      Type.Any({
        description:
          'A single point geometry, specifying the center of the circle, using <a href="https://gisgeography.com/wgs84-world-geodetic-system/">WGS 84</a> coordinates, in the form <code>[longitude, latitude]</code>.',
      }),
    ]),
    Radius: Type.Intersect([
      DoubleSchema,
      Type.Any({
        description:
          'The radius of the circle in meters. Must be greater than zero and no larger than 100,000 (100 kilometers).',
      }),
    ]),
  },
  {
    ref: 'Circle',
    description: 'A circle on the earth, as defined by a center point and a radius.',
  },
)

export type Circle = Static<typeof CircleSchema>

export const LinearRingSchema = Type.Array(PositionSchema, { ref: 'LinearRing', minItems: 4 })

export type LinearRing = Static<typeof LinearRingSchema>

export const LinearRingsSchema = Type.Array(LinearRingSchema, { ref: 'LinearRings', minItems: 1 })

export type LinearRings = Static<typeof LinearRingsSchema>

export const GeofenceGeometrySchema = Type.Object(
  {
    Circle: Type.Optional(
      Type.Intersect([
        CircleSchema,
        Type.Any({
          description: 'A circle on the earth, as defined by a center point and a radius.',
        }),
      ]),
    ),
    Polygon: Type.Optional(
      Type.Intersect([
        LinearRingsSchema,
        Type.Any({
          description:
            '<p>A polygon is a list of linear rings which are each made up of a list of vertices.</p> <p>Each vertex is a 2-dimensional point of the form: <code>[longitude, latitude]</code>. This is represented as an array of doubles of length 2 (so <code>[double, double]</code>).</p> <p>An array of 4 or more vertices, where the first and last vertex are the same (to form a closed boundary), is called a linear ring. The linear ring vertices must be listed in counter-clockwise order around the ring’s interior. The linear ring is represented as an array of vertices, or an array of arrays of doubles (<code>[[double, double], ...]</code>).</p> <p>A geofence consists of a single linear ring. To allow for future expansion, the Polygon parameter takes an array of linear rings, which is represented as an array of arrays of arrays of doubles (<code>[[[double, double], ...], ...]</code>).</p> <p>A linear ring for use in geofences can consist of between 4 and 1,000 vertices.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'GeofenceGeometry',
    description:
      "<p>Contains the geofence geometry details.</p> <p>A geofence geometry is made up of either a polygon or a circle. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Amazon Location doesn't currently support polygons with holes, multipolygons, polygons that are wound clockwise, or that cross the antimeridian. </p> </note>",
  },
)

export type GeofenceGeometry = Static<typeof GeofenceGeometrySchema>

export const BatchPutGeofenceRequestEntrySchema = Type.Object(
  {
    GeofenceId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The identifier for the geofence to be stored in a given geofence collection.',
      }),
    ]),
    Geometry: Type.Intersect([
      GeofenceGeometrySchema,
      Type.Any({
        description:
          '<p>Contains the details of the position of the geofence. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Each <a href="https://docs.aws.amazon.com/location-geofences/latest/APIReference/API_GeofenceGeometry.html"> geofence polygon</a> can have a maximum of 1,000 vertices.</p> </note>',
      }),
    ]),
  },
  { ref: 'BatchPutGeofenceRequestEntry', description: 'Contains geofence geometry details. ' },
)

export type BatchPutGeofenceRequestEntry = Static<typeof BatchPutGeofenceRequestEntrySchema>

export const BatchUpdateDevicePositionErrorSchema = Type.Object(
  {
    DeviceId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The device associated with the failed location update.' }),
    ]),
    Error: Type.Intersect([
      BatchItemErrorSchema,
      Type.Any({
        description:
          'Contains details related to the error code such as the error code and error message.',
      }),
    ]),
    SampleTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp at which the device position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
  },
  {
    ref: 'BatchUpdateDevicePositionError',
    description: 'Contains error details for each device that failed to update its position.',
  },
)

export type BatchUpdateDevicePositionError = Static<typeof BatchUpdateDevicePositionErrorSchema>

export const BatchUpdateDevicePositionErrorListSchema = Type.Array(
  BatchUpdateDevicePositionErrorSchema,
  { ref: 'BatchUpdateDevicePositionErrorList' },
)

export type BatchUpdateDevicePositionErrorList = Static<
  typeof BatchUpdateDevicePositionErrorListSchema
>

export const BatchUpdateDevicePositionResponseSchema = Type.Object(
  {
    Errors: Type.Intersect([
      BatchUpdateDevicePositionErrorListSchema,
      Type.Any({
        description: 'Contains error details for each device that failed to update its position.',
      }),
    ]),
  },
  { ref: 'BatchUpdateDevicePositionResponse' },
)

export type BatchUpdateDevicePositionResponse = Static<
  typeof BatchUpdateDevicePositionResponseSchema
>

export const LegDistanceDoubleSchema = Type.Number({ ref: 'LegDistanceDouble', minimum: 0 })

export type LegDistanceDouble = Static<typeof LegDistanceDoubleSchema>

export const LegDurationSecondsDoubleSchema = Type.Number({
  ref: 'LegDurationSecondsDouble',
  minimum: 0,
})

export type LegDurationSecondsDouble = Static<typeof LegDurationSecondsDoubleSchema>

export const LineStringSchema = Type.Array(PositionSchema, { ref: 'LineString', minItems: 2 })

export type LineString = Static<typeof LineStringSchema>

export const LegGeometrySchema = Type.Object(
  {
    LineString: Type.Optional(
      Type.Intersect([
        LineStringSchema,
        Type.Any({
          description:
            '<p>An ordered list of positions used to plot a route on a map. </p> <p>The first position is closest to the start position for the leg, and the last position is the closest to the end position for the leg.</p> <ul> <li> <p>For example, <code>[[-123.117, 49.284],[-123.115, 49.285],[-123.115, 49.285]]</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'LegGeometry',
    description:
      'Contains the geometry details for each path between a pair of positions. Used in plotting a route leg on a map.',
  },
)

export type LegGeometry = Static<typeof LegGeometrySchema>

export const StepDistanceDoubleSchema = Type.Number({ ref: 'StepDistanceDouble', minimum: 0 })

export type StepDistanceDouble = Static<typeof StepDistanceDoubleSchema>

export const StepDurationSecondsDoubleSchema = Type.Number({
  ref: 'StepDurationSecondsDouble',
  minimum: 0,
})

export type StepDurationSecondsDouble = Static<typeof StepDurationSecondsDoubleSchema>

export const StepGeometryOffsetIntegerSchema = Type.Integer({
  ref: 'StepGeometryOffsetInteger',
  minimum: 0,
})

export type StepGeometryOffsetInteger = Static<typeof StepGeometryOffsetIntegerSchema>

export const StepSchema = Type.Object(
  {
    Distance: Type.Intersect([
      StepDistanceDoubleSchema,
      Type.Any({
        description:
          "The travel distance between the step's <code>StartPosition</code> and <code>EndPosition</code>.",
      }),
    ]),
    DurationSeconds: Type.Intersect([
      StepDurationSecondsDoubleSchema,
      Type.Any({
        description:
          "The estimated travel time, in seconds, from the step's <code>StartPosition</code> to the <code>EndPosition</code>. . The travel mode and departure time that you specify in the request determines the calculated time.",
      }),
    ]),
    EndPosition: Type.Intersect([
      PositionSchema,
      Type.Any({
        description:
          'The end position of a step. If the position the last step in the leg, this position is the same as the end position of the leg.',
      }),
    ]),
    GeometryOffset: Type.Optional(
      Type.Intersect([
        StepGeometryOffsetIntegerSchema,
        Type.Any({
          description:
            "<p>Represents the start position, or index, in a sequence of steps within the leg's line string geometry. For example, the index of the first step in a leg geometry is <code>0</code>. </p> <p>Included in the response for queries that set <code>IncludeLegGeometry</code> to <code>True</code>. </p>",
        }),
      ]),
    ),
    StartPosition: Type.Intersect([
      PositionSchema,
      Type.Any({
        description:
          'The starting position of a step. If the position is the first step in the leg, this position is the same as the start position of the leg.',
      }),
    ]),
  },
  {
    ref: 'Step',
    description:
      ' Represents an element of a leg within a route. A step contains instructions for how to move to the next step in the leg. ',
  },
)

export type Step = Static<typeof StepSchema>

export const StepListSchema = Type.Array(StepSchema, { ref: 'StepList' })

export type StepList = Static<typeof StepListSchema>

export const LegSchema = Type.Object(
  {
    Distance: Type.Intersect([
      LegDistanceDoubleSchema,
      Type.Any({
        description:
          "<p>The distance between the leg's <code>StartPosition</code> and <code>EndPosition</code> along a calculated route. </p> <ul> <li> <p>The default measurement is <code>Kilometers</code> unless the request specifies a <code>DistanceUnit</code> of <code>Miles</code>.</p> </li> </ul>",
      }),
    ]),
    DurationSeconds: Type.Intersect([
      LegDurationSecondsDoubleSchema,
      Type.Any({
        description:
          "The estimated travel time between the leg's <code>StartPosition</code> and <code>EndPosition</code>. The travel mode and departure time that you specify in the request determines the calculated time.",
      }),
    ]),
    EndPosition: Type.Intersect([
      PositionSchema,
      Type.Any({
        description:
          '<p>The terminating position of the leg. Follows the format <code>[longitude,latitude]</code>.</p> <note> <p>If the <code>EndPosition</code> isn\'t located on a road, it\'s <a href="https://docs.aws.amazon.com/location/latest/developerguide/nap-to-nearby-road.html">snapped to a nearby road</a>. </p> </note>',
      }),
    ]),
    Geometry: Type.Optional(
      Type.Intersect([
        LegGeometrySchema,
        Type.Any({ description: "Contains the calculated route's path as a linestring geometry." }),
      ]),
    ),
    StartPosition: Type.Intersect([
      PositionSchema,
      Type.Any({
        description:
          '<p>The starting position of the leg. Follows the format <code>[longitude,latitude]</code>.</p> <note> <p>If the <code>StartPosition</code> isn\'t located on a road, it\'s <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">snapped to a nearby road</a>. </p> </note>',
      }),
    ]),
    Steps: Type.Intersect([
      StepListSchema,
      Type.Any({
        description:
          "Contains a list of steps, which represent subsections of a leg. Each step provides instructions for how to move to the next step in the leg such as the step's start position, end position, travel distance, travel duration, and geometry offset.",
      }),
    ]),
  },
  {
    ref: 'Leg',
    description:
      '<p>Contains the calculated route\'s details for each path between a pair of positions. The number of legs returned corresponds to one fewer than the total number of positions in the request. </p> <p>For example, a route with a departure position and destination position returns one leg with the positions <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">snapped to a nearby road</a>:</p> <ul> <li> <p>The <code>StartPosition</code> is the departure position.</p> </li> <li> <p>The <code>EndPosition</code> is the destination position.</p> </li> </ul> <p>A route with a waypoint between the departure and destination position returns two legs with the positions snapped to a nearby road:</p> <ul> <li> <p>Leg 1: The <code>StartPosition</code> is the departure position . The <code>EndPosition</code> is the waypoint positon.</p> </li> <li> <p>Leg 2: The <code>StartPosition</code> is the waypoint position. The <code>EndPosition</code> is the destination position.</p> </li> </ul>',
  },
)

export type Leg = Static<typeof LegSchema>

export const LegListSchema = Type.Array(LegSchema, { ref: 'LegList' })

export type LegList = Static<typeof LegListSchema>

export const CalculateRouteSummaryDistanceDoubleSchema = Type.Number({
  ref: 'CalculateRouteSummaryDistanceDouble',
  minimum: 0,
})

export type CalculateRouteSummaryDistanceDouble = Static<
  typeof CalculateRouteSummaryDistanceDoubleSchema
>

export const DistanceUnitSchema = Type.Union([Type.Literal('Kilometers'), Type.Literal('Miles')], {
  ref: 'DistanceUnit',
})

export type DistanceUnit = Static<typeof DistanceUnitSchema>

export const CalculateRouteSummaryDurationSecondsDoubleSchema = Type.Number({
  ref: 'CalculateRouteSummaryDurationSecondsDouble',
  minimum: 0,
})

export type CalculateRouteSummaryDurationSecondsDouble = Static<
  typeof CalculateRouteSummaryDurationSecondsDoubleSchema
>

export const BoundingBoxSchema = Type.Array(DoubleSchema, {
  ref: 'BoundingBox',
  minItems: 4,
  maxItems: 4,
})

export type BoundingBox = Static<typeof BoundingBoxSchema>

export const CalculateRouteSummarySchema = Type.Object(
  {
    DataSource: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The data provider of traffic and road network data used to calculate the route. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
      }),
    ]),
    Distance: Type.Intersect([
      CalculateRouteSummaryDistanceDoubleSchema,
      Type.Any({
        description:
          '<p>The total distance covered by the route. The sum of the distance travelled between every stop on the route.</p> <note> <p>If Esri is the data source for the route calculator, the route distance can’t be greater than 400 km. If the route exceeds 400 km, the response is a <code>400 RoutesValidationException</code> error.</p> </note>',
      }),
    ]),
    DistanceUnit: Type.Intersect([
      DistanceUnitSchema,
      Type.Any({ description: 'The unit of measurement for route distances.' }),
    ]),
    DurationSeconds: Type.Intersect([
      CalculateRouteSummaryDurationSecondsDoubleSchema,
      Type.Any({
        description:
          'The total travel time for the route measured in seconds. The sum of the travel time between every stop on the route.',
      }),
    ]),
    RouteBBox: Type.Intersect([
      BoundingBoxSchema,
      Type.Any({
        description:
          '<p>Specifies a geographical box surrounding a route. Used to zoom into a route when displaying it in a map. For example, <code>[min x, min y, max x, max y]</code>.</p> <p>The first 2 <code>bbox</code> parameters describe the lower southwest corner: </p> <ul> <li> <p>The first <code>bbox</code> position is the X coordinate or longitude of the lower southwest corner. </p> </li> <li> <p>The second <code>bbox</code> position is the Y coordinate or latitude of the lower southwest corner. </p> </li> </ul> <p>The next 2 <code>bbox</code> parameters describe the upper northeast corner: </p> <ul> <li> <p>The third <code>bbox</code> position is the X coordinate, or longitude of the upper northeast corner. </p> </li> <li> <p>The fourth <code>bbox</code> position is the Y coordinate, or latitude of the upper northeast corner. </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'CalculateRouteSummary', description: 'A summary of the calculated route.' },
)

export type CalculateRouteSummary = Static<typeof CalculateRouteSummarySchema>

export const CalculateRouteResponseSchema = Type.Object(
  {
    Legs: Type.Intersect([
      LegListSchema,
      Type.Any({
        description:
          '<p>Contains details about each path between a pair of positions included along a route such as: <code>StartPosition</code>, <code>EndPosition</code>, <code>Distance</code>, <code>DurationSeconds</code>, <code>Geometry</code>, and <code>Steps</code>. The number of legs returned corresponds to one fewer than the total number of positions in the request. </p> <p>For example, a route with a departure position and destination position returns one leg with the positions <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">snapped to a nearby road</a>:</p> <ul> <li> <p>The <code>StartPosition</code> is the departure position.</p> </li> <li> <p>The <code>EndPosition</code> is the destination position.</p> </li> </ul> <p>A route with a waypoint between the departure and destination position returns two legs with the positions snapped to a nearby road:</p> <ul> <li> <p>Leg 1: The <code>StartPosition</code> is the departure position . The <code>EndPosition</code> is the waypoint positon.</p> </li> <li> <p>Leg 2: The <code>StartPosition</code> is the waypoint position. The <code>EndPosition</code> is the destination position.</p> </li> </ul>',
      }),
    ]),
    Summary: Type.Intersect([
      CalculateRouteSummarySchema,
      Type.Any({
        description:
          'Contains information about the whole route, such as: <code>RouteBBox</code>, <code>DataSource</code>, <code>Distance</code>, <code>DistanceUnit</code>, and <code>DurationSeconds</code>.',
      }),
    ]),
  },
  {
    ref: 'CalculateRouteResponse',
    description:
      'Returns the result of the route calculation. Metadata includes legs and route summary.',
  },
)

export type CalculateRouteResponse = Static<typeof CalculateRouteResponseSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const TruckDimensionsHeightDoubleSchema = Type.Number({
  ref: 'TruckDimensionsHeightDouble',
  minimum: 0,
})

export type TruckDimensionsHeightDouble = Static<typeof TruckDimensionsHeightDoubleSchema>

export const TruckDimensionsLengthDoubleSchema = Type.Number({
  ref: 'TruckDimensionsLengthDouble',
  minimum: 0,
})

export type TruckDimensionsLengthDouble = Static<typeof TruckDimensionsLengthDoubleSchema>

export const DimensionUnitSchema = Type.Union([Type.Literal('Meters'), Type.Literal('Feet')], {
  ref: 'DimensionUnit',
})

export type DimensionUnit = Static<typeof DimensionUnitSchema>

export const TruckDimensionsWidthDoubleSchema = Type.Number({
  ref: 'TruckDimensionsWidthDouble',
  minimum: 0,
})

export type TruckDimensionsWidthDouble = Static<typeof TruckDimensionsWidthDoubleSchema>

export const TruckDimensionsSchema = Type.Object(
  {
    Height: Type.Optional(
      Type.Intersect([
        TruckDimensionsHeightDoubleSchema,
        Type.Any({
          description:
            '<p>The height of the truck.</p> <ul> <li> <p>For example, <code>4.5</code>.</p> </li> </ul> <note> <p> For routes calculated with a HERE resource, this value must be between 0 and 50 meters. </p> </note>',
        }),
      ]),
    ),
    Length: Type.Optional(
      Type.Intersect([
        TruckDimensionsLengthDoubleSchema,
        Type.Any({
          description:
            '<p>The length of the truck.</p> <ul> <li> <p>For example, <code>15.5</code>.</p> </li> </ul> <note> <p> For routes calculated with a HERE resource, this value must be between 0 and 300 meters. </p> </note>',
        }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        DimensionUnitSchema,
        Type.Any({
          description:
            '<p> Specifies the unit of measurement for the truck dimensions.</p> <p>Default Value: <code>Meters</code> </p>',
        }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        TruckDimensionsWidthDoubleSchema,
        Type.Any({
          description:
            '<p>The width of the truck.</p> <ul> <li> <p>For example, <code>4.5</code>.</p> </li> </ul> <note> <p> For routes calculated with a HERE resource, this value must be between 0 and 50 meters. </p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'TruckDimensions',
    description:
      "Contains details about the truck dimensions in the unit of measurement that you specify. Used to filter out roads that can't support or allow the specified dimensions for requests that specify <code>TravelMode</code> as <code>Truck</code>.",
  },
)

export type TruckDimensions = Static<typeof TruckDimensionsSchema>

export const TruckWeightTotalDoubleSchema = Type.Number({
  ref: 'TruckWeightTotalDouble',
  minimum: 0,
})

export type TruckWeightTotalDouble = Static<typeof TruckWeightTotalDoubleSchema>

export const VehicleWeightUnitSchema = Type.Union(
  [Type.Literal('Kilograms'), Type.Literal('Pounds')],
  { ref: 'VehicleWeightUnit' },
)

export type VehicleWeightUnit = Static<typeof VehicleWeightUnitSchema>

export const TruckWeightSchema = Type.Object(
  {
    Total: Type.Optional(
      Type.Intersect([
        TruckWeightTotalDoubleSchema,
        Type.Any({
          description:
            '<p>The total weight of the truck. </p> <ul> <li> <p>For example, <code>3500</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        VehicleWeightUnitSchema,
        Type.Any({
          description:
            '<p>The unit of measurement to use for the truck weight.</p> <p>Default Value: <code>Kilograms</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'TruckWeight',
    description:
      "Contains details about the truck's weight specifications. Used to avoid roads that can't support or allow the total weight for requests that specify <code>TravelMode</code> as <code>Truck</code>.",
  },
)

export type TruckWeight = Static<typeof TruckWeightSchema>

export const RouteMatrixEntryDistanceDoubleSchema = Type.Number({
  ref: 'RouteMatrixEntryDistanceDouble',
  minimum: 0,
})

export type RouteMatrixEntryDistanceDouble = Static<typeof RouteMatrixEntryDistanceDoubleSchema>

export const RouteMatrixEntryDurationSecondsDoubleSchema = Type.Number({
  ref: 'RouteMatrixEntryDurationSecondsDouble',
  minimum: 0,
})

export type RouteMatrixEntryDurationSecondsDouble = Static<
  typeof RouteMatrixEntryDurationSecondsDoubleSchema
>

export const RouteMatrixErrorCodeSchema = Type.Union(
  [
    Type.Literal('RouteNotFound'),
    Type.Literal('RouteTooLong'),
    Type.Literal('PositionsNotFound'),
    Type.Literal('DestinationPositionNotFound'),
    Type.Literal('DeparturePositionNotFound'),
    Type.Literal('OtherValidationError'),
  ],
  { ref: 'RouteMatrixErrorCode' },
)

export type RouteMatrixErrorCode = Static<typeof RouteMatrixErrorCodeSchema>

export const RouteMatrixEntryErrorSchema = Type.Object(
  {
    Code: Type.Intersect([
      RouteMatrixErrorCodeSchema,
      Type.Any({ description: 'The type of error which occurred for the route calculation.' }),
    ]),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A message about the error that occurred for the route calculation.',
        }),
      ]),
    ),
  },
  {
    ref: 'RouteMatrixEntryError',
    description:
      '<p>An error corresponding to the calculation of a route between the <code>DeparturePosition</code> and <code>DestinationPosition</code>.</p> <p>The error code can be one of the following:</p> <ul> <li> <p> <code>RouteNotFound</code> - Unable to find a valid route with the given parameters.</p> </li> </ul> <ul> <li> <p> <code>RouteTooLong</code> - Route calculation went beyond the maximum size of a route and was terminated before completion.</p> </li> </ul> <ul> <li> <p> <code>PositionsNotFound</code> - One or more of the input positions were not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>DestinationPositionNotFound</code> - The destination position was not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>DeparturePositionNotFound</code> - The departure position was not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>OtherValidationError</code> - The given inputs were not valid or a route was not found. More information is given in the error <code>Message</code> </p> </li> </ul>',
  },
)

export type RouteMatrixEntryError = Static<typeof RouteMatrixEntryErrorSchema>

export const RouteMatrixEntrySchema = Type.Object(
  {
    Distance: Type.Optional(
      Type.Intersect([
        RouteMatrixEntryDistanceDoubleSchema,
        Type.Any({ description: 'The total distance of travel for the route.' }),
      ]),
    ),
    DurationSeconds: Type.Optional(
      Type.Intersect([
        RouteMatrixEntryDurationSecondsDoubleSchema,
        Type.Any({ description: 'The expected duration of travel for the route.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        RouteMatrixEntryErrorSchema,
        Type.Any({
          description:
            'An error corresponding to the calculation of a route between the <code>DeparturePosition</code> and <code>DestinationPosition</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RouteMatrixEntry',
    description:
      'The result for the calculated route of one <code>DeparturePosition</code> <code>DestinationPosition</code> pair.',
  },
)

export type RouteMatrixEntry = Static<typeof RouteMatrixEntrySchema>

export const RouteMatrixRowSchema = Type.Array(RouteMatrixEntrySchema, { ref: 'RouteMatrixRow' })

export type RouteMatrixRow = Static<typeof RouteMatrixRowSchema>

export const RouteMatrixSchema = Type.Array(RouteMatrixRowSchema, { ref: 'RouteMatrix' })

export type RouteMatrix = Static<typeof RouteMatrixSchema>

export const CalculateRouteMatrixResponseSnappedDeparturePositionsListSchema = Type.Array(
  PositionSchema,
  { ref: 'CalculateRouteMatrixResponseSnappedDeparturePositionsList', minItems: 1, maxItems: 350 },
)

export type CalculateRouteMatrixResponseSnappedDeparturePositionsList = Static<
  typeof CalculateRouteMatrixResponseSnappedDeparturePositionsListSchema
>

export const CalculateRouteMatrixResponseSnappedDestinationPositionsListSchema = Type.Array(
  PositionSchema,
  {
    ref: 'CalculateRouteMatrixResponseSnappedDestinationPositionsList',
    minItems: 1,
    maxItems: 350,
  },
)

export type CalculateRouteMatrixResponseSnappedDestinationPositionsList = Static<
  typeof CalculateRouteMatrixResponseSnappedDestinationPositionsListSchema
>

export const CalculateRouteMatrixSummaryErrorCountIntegerSchema = Type.Integer({
  ref: 'CalculateRouteMatrixSummaryErrorCountInteger',
  minimum: 1,
  maximum: 160000,
})

export type CalculateRouteMatrixSummaryErrorCountInteger = Static<
  typeof CalculateRouteMatrixSummaryErrorCountIntegerSchema
>

export const CalculateRouteMatrixSummaryRouteCountIntegerSchema = Type.Integer({
  ref: 'CalculateRouteMatrixSummaryRouteCountInteger',
  minimum: 1,
  maximum: 160000,
})

export type CalculateRouteMatrixSummaryRouteCountInteger = Static<
  typeof CalculateRouteMatrixSummaryRouteCountIntegerSchema
>

export const CalculateRouteMatrixSummarySchema = Type.Object(
  {
    DataSource: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The data provider of traffic and road network data used to calculate the routes. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
      }),
    ]),
    DistanceUnit: Type.Intersect([
      DistanceUnitSchema,
      Type.Any({ description: 'The unit of measurement for route distances.' }),
    ]),
    ErrorCount: Type.Intersect([
      CalculateRouteMatrixSummaryErrorCountIntegerSchema,
      Type.Any({
        description:
          'The count of error results in the route matrix. If this number is 0, all routes were calculated successfully.',
      }),
    ]),
    RouteCount: Type.Intersect([
      CalculateRouteMatrixSummaryRouteCountIntegerSchema,
      Type.Any({
        description:
          'The count of cells in the route matrix. Equal to the number of <code>DeparturePositions</code> multiplied by the number of <code>DestinationPositions</code>.',
      }),
    ]),
  },
  { ref: 'CalculateRouteMatrixSummary', description: 'A summary of the calculated route matrix.' },
)

export type CalculateRouteMatrixSummary = Static<typeof CalculateRouteMatrixSummarySchema>

export const CalculateRouteMatrixResponseSchema = Type.Object(
  {
    RouteMatrix: Type.Intersect([
      RouteMatrixSchema,
      Type.Any({
        description:
          'The calculated route matrix containing the results for all pairs of <code>DeparturePositions</code> to <code>DestinationPositions</code>. Each row corresponds to one entry in <code>DeparturePositions</code>. Each entry in the row corresponds to the route from that entry in <code>DeparturePositions</code> to an entry in <code>DestinationPositions</code>. ',
      }),
    ]),
    SnappedDeparturePositions: Type.Optional(
      Type.Intersect([
        CalculateRouteMatrixResponseSnappedDeparturePositionsListSchema,
        Type.Any({
          description:
            'For routes calculated using an Esri route calculator resource, departure positions are snapped to the closest road. For Esri route calculator resources, this returns the list of departure/origin positions used for calculation of the <code>RouteMatrix</code>.',
        }),
      ]),
    ),
    SnappedDestinationPositions: Type.Optional(
      Type.Intersect([
        CalculateRouteMatrixResponseSnappedDestinationPositionsListSchema,
        Type.Any({
          description:
            'The list of destination positions for the route matrix used for calculation of the <code>RouteMatrix</code>.',
        }),
      ]),
    ),
    Summary: Type.Intersect([
      CalculateRouteMatrixSummarySchema,
      Type.Any({
        description:
          'Contains information about the route matrix, <code>DataSource</code>, <code>DistanceUnit</code>, <code>RouteCount</code> and <code>ErrorCount</code>.',
      }),
    ]),
  },
  {
    ref: 'CalculateRouteMatrixResponse',
    description: 'Returns the result of the route matrix calculation.',
  },
)

export type CalculateRouteMatrixResponse = Static<typeof CalculateRouteMatrixResponseSchema>

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern: '^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^/].*)?$',
  minLength: 0,
  maxLength: 1600,
})

export type Arn = Static<typeof ArnSchema>

export const ResourceNameSchema = Type.String({
  ref: 'ResourceName',
  pattern: '^[-._\\w]+$',
  minLength: 1,
  maxLength: 100,
})

export type ResourceName = Static<typeof ResourceNameSchema>

export const CreateGeofenceCollectionResponseSchema = Type.Object(
  {
    CollectionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the geofence collection resource. Used when you need to specify a resource across all Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollection</code> </p> </li> </ul>',
      }),
    ]),
    CollectionName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name for the geofence collection.' }),
    ]),
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the geofence collection was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
  },
  { ref: 'CreateGeofenceCollectionResponse' },
)

export type CreateGeofenceCollectionResponse = Static<typeof CreateGeofenceCollectionResponseSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^[A-Za-z0-9 _=@:.+-/]*$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const ApiKeySchema = Type.String({ ref: 'ApiKey', minLength: 0, maxLength: 1000 })

export type ApiKey = Static<typeof ApiKeySchema>

export const CreateKeyResponseSchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the API key resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
    Key: Type.Intersect([
      ApiKeySchema,
      Type.Any({
        description:
          'The key value/string of an API key. This value is used when making API calls to authorize the call. For example, see <a href="https://docs.aws.amazon.com/location/latest/APIReference/API_GetMapGlyphs.html">GetMapGlyphs</a>.',
      }),
    ]),
    KeyArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the API key resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:key/ExampleKey</code> </p> </li> </ul>',
      }),
    ]),
    KeyName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the API key resource.' }),
    ]),
  },
  { ref: 'CreateKeyResponse' },
)

export type CreateKeyResponse = Static<typeof CreateKeyResponseSchema>

export const ApiKeyActionSchema = Type.String({ ref: 'ApiKeyAction', pattern: '^geo:GetMap\\*$' })

export type ApiKeyAction = Static<typeof ApiKeyActionSchema>

export const ApiKeyRestrictionsAllowActionsListSchema = Type.Array(ApiKeyActionSchema, {
  ref: 'ApiKeyRestrictionsAllowActionsList',
  minItems: 1,
  maxItems: 1,
})

export type ApiKeyRestrictionsAllowActionsList = Static<
  typeof ApiKeyRestrictionsAllowActionsListSchema
>

export const RefererPatternSchema = Type.String({
  ref: 'RefererPattern',
  pattern: '^([$\\-._+!*\\u0060(),;/?:@=&\\w]|%([0-9a-fA-F?]{2}|[0-9a-fA-F?]?[*]))+$',
  minLength: 0,
  maxLength: 253,
})

export type RefererPattern = Static<typeof RefererPatternSchema>

export const ApiKeyRestrictionsAllowReferersListSchema = Type.Array(RefererPatternSchema, {
  ref: 'ApiKeyRestrictionsAllowReferersList',
  minItems: 1,
  maxItems: 5,
})

export type ApiKeyRestrictionsAllowReferersList = Static<
  typeof ApiKeyRestrictionsAllowReferersListSchema
>

export const GeoArnSchema = Type.String({
  ref: 'GeoArn',
  pattern:
    '^arn(:[a-z0-9]+([.-][a-z0-9]+)*):geo(:([a-z0-9]+([.-][a-z0-9]+)*))(:[0-9]+):((\\*)|([-a-z]+[/][*-._\\w]+))$',
  minLength: 0,
  maxLength: 1600,
})

export type GeoArn = Static<typeof GeoArnSchema>

export const ApiKeyRestrictionsAllowResourcesListSchema = Type.Array(GeoArnSchema, {
  ref: 'ApiKeyRestrictionsAllowResourcesList',
  minItems: 1,
  maxItems: 5,
})

export type ApiKeyRestrictionsAllowResourcesList = Static<
  typeof ApiKeyRestrictionsAllowResourcesListSchema
>

export const CreateMapResponseSchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the map resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      }),
    ]),
    MapArn: Type.Intersect([
      GeoArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the map resource. Used to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:map/ExampleMap</code> </p> </li> </ul>',
      }),
    ]),
    MapName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the map resource.' }),
    ]),
  },
  { ref: 'CreateMapResponse' },
)

export type CreateMapResponse = Static<typeof CreateMapResponseSchema>

export const MapStyleSchema = Type.String({
  ref: 'MapStyle',
  pattern: '^[-._\\w]+$',
  minLength: 1,
  maxLength: 100,
})

export type MapStyle = Static<typeof MapStyleSchema>

export const CreatePlaceIndexResponseSchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the place index resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
    IndexArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the place index resource. Used to specify a resource across Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:place-index/ExamplePlaceIndex</code> </p> </li> </ul>',
      }),
    ]),
    IndexName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name for the place index resource.' }),
    ]),
  },
  { ref: 'CreatePlaceIndexResponse' },
)

export type CreatePlaceIndexResponse = Static<typeof CreatePlaceIndexResponseSchema>

export const IntendedUseSchema = Type.Union([Type.Literal('SingleUse'), Type.Literal('Storage')], {
  ref: 'IntendedUse',
})

export type IntendedUse = Static<typeof IntendedUseSchema>

export const CreateRouteCalculatorResponseSchema = Type.Object(
  {
    CalculatorArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the route calculator resource. Use the ARN when you specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:route-calculator/ExampleCalculator</code> </p> </li> </ul>',
      }),
    ]),
    CalculatorName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name of the route calculator resource. </p> <ul> <li> <p>For example, <code>ExampleRouteCalculator</code>.</p> </li> </ul>',
      }),
    ]),
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>The timestamp when the route calculator resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'CreateRouteCalculatorResponse' },
)

export type CreateRouteCalculatorResponse = Static<typeof CreateRouteCalculatorResponseSchema>

export const CreateTrackerResponseSchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the tracker resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
    TrackerArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:tracker/ExampleTracker</code> </p> </li> </ul>',
      }),
    ]),
    TrackerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the tracker resource.' }),
    ]),
  },
  { ref: 'CreateTrackerResponse' },
)

export type CreateTrackerResponse = Static<typeof CreateTrackerResponseSchema>

export const DeleteGeofenceCollectionResponseSchema = Type.Object(
  {},
  { ref: 'DeleteGeofenceCollectionResponse' },
)

export type DeleteGeofenceCollectionResponse = Static<typeof DeleteGeofenceCollectionResponseSchema>

export const DeleteKeyResponseSchema = Type.Object({}, { ref: 'DeleteKeyResponse' })

export type DeleteKeyResponse = Static<typeof DeleteKeyResponseSchema>

export const DeleteMapResponseSchema = Type.Object({}, { ref: 'DeleteMapResponse' })

export type DeleteMapResponse = Static<typeof DeleteMapResponseSchema>

export const DeletePlaceIndexResponseSchema = Type.Object({}, { ref: 'DeletePlaceIndexResponse' })

export type DeletePlaceIndexResponse = Static<typeof DeletePlaceIndexResponseSchema>

export const DeleteRouteCalculatorResponseSchema = Type.Object(
  {},
  { ref: 'DeleteRouteCalculatorResponse' },
)

export type DeleteRouteCalculatorResponse = Static<typeof DeleteRouteCalculatorResponseSchema>

export const DeleteTrackerResponseSchema = Type.Object({}, { ref: 'DeleteTrackerResponse' })

export type DeleteTrackerResponse = Static<typeof DeleteTrackerResponseSchema>

export const ResourceDescriptionSchema = Type.String({
  ref: 'ResourceDescription',
  minLength: 0,
  maxLength: 1000,
})

export type ResourceDescription = Static<typeof ResourceDescriptionSchema>

export const KmsKeyIdSchema = Type.String({ ref: 'KmsKeyId', minLength: 1, maxLength: 2048 })

export type KmsKeyId = Static<typeof KmsKeyIdSchema>

export const PricingPlanSchema = Type.Union(
  [
    Type.Literal('RequestBasedUsage'),
    Type.Literal('MobileAssetTracking'),
    Type.Literal('MobileAssetManagement'),
  ],
  { ref: 'PricingPlan' },
)

export type PricingPlan = Static<typeof PricingPlanSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 0,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const DescribeGeofenceCollectionResponseSchema = Type.Object(
  {
    CollectionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the geofence collection resource. Used when you need to specify a resource across all Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollection</code> </p> </li> </ul>',
      }),
    ]),
    CollectionName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the geofence collection.' }),
    ]),
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the geofence resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
    Description: Type.Intersect([
      ResourceDescriptionSchema,
      Type.Any({ description: 'The optional description for the geofence collection.' }),
    ]),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a> assigned to the Amazon Location resource',
        }),
      ]),
    ),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    PricingPlanDataSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'No longer used. Always returns an empty string.Deprecated. Unused.',
          deprecated: true,
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'Displays the key, value pairs of tags associated with this resource.',
        }),
      ]),
    ),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the geofence collection was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
  },
  { ref: 'DescribeGeofenceCollectionResponse' },
)

export type DescribeGeofenceCollectionResponse = Static<
  typeof DescribeGeofenceCollectionResponseSchema
>

export const ApiKeyRestrictionsSchema = Type.Object(
  {
    AllowActions: Type.Intersect([
      ApiKeyRestrictionsAllowActionsListSchema,
      Type.Any({
        description:
          '<p>A list of allowed actions that an API key resource grants permissions to perform</p> <note> <p>Currently, the only valid action is <code>geo:GetMap*</code> as an input to the list. For example, <code>["geo:GetMap*"]</code> is valid but <code>["geo:GetMapTile"]</code> is not.</p> </note>',
      }),
    ]),
    AllowReferers: Type.Optional(
      Type.Intersect([
        ApiKeyRestrictionsAllowReferersListSchema,
        Type.Any({
          description:
            '<p>An optional list of allowed HTTP referers for which requests must originate from. Requests using this API key from other domains will not be allowed.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9) or any symbols in this list <code>$\\-._+!*`(),;/?:@=&amp;</code> </p> </li> <li> <p>May contain a percent (%) if followed by 2 hexadecimal digits (A-F, a-f, 0-9); this is used for URL encoding purposes.</p> </li> <li> <p>May contain wildcard characters question mark (?) and asterisk (*).</p> <p>Question mark (?) will replace any single character (including hexadecimal digits).</p> <p>Asterisk (*) will replace any multiple characters (including multiple hexadecimal digits).</p> </li> <li> <p>No spaces allowed. For example, <code>https://example.com</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    AllowResources: Type.Intersect([
      ApiKeyRestrictionsAllowResourcesListSchema,
      Type.Any({
        description:
          '<p>A list of allowed resource ARNs that a API key bearer can perform actions on</p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p> <note> <p>In this preview, you can allow only map resources.</p> </note> <p>Requirements:</p> <ul> <li> <p>Must be prefixed with <code>arn</code>.</p> </li> <li> <p> <code>partition</code> and <code>service</code> must not be empty and should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>region</code> and <code>account-id</code> can be empty or should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>resource-id</code> can begin with any character except for forward slash (/) and contain any characters after, including forward slashes to form a path.</p> <p> <code>resource-id</code> can also include wildcard characters, denoted by an asterisk (*).</p> </li> <li> <p> <code>arn</code>, <code>partition</code>, <code>service</code>, <code>region</code>, <code>account-id</code> and <code>resource-id</code> must be delimited by a colon (:).</p> </li> <li> <p>No spaces allowed. For example, <code>arn:aws:geo:region:<i>account-id</i>:map/ExampleMap*</code>.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'ApiKeyRestrictions',
    description:
      'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
  },
)

export type ApiKeyRestrictions = Static<typeof ApiKeyRestrictionsSchema>

export const DescribeKeyResponseSchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the API key resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'The optional description for the API key resource.' }),
      ]),
    ),
    ExpireTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
    Key: Type.Intersect([
      ApiKeySchema,
      Type.Any({ description: 'The key value/string of an API key.' }),
    ]),
    KeyArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the API key resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:key/ExampleKey</code> </p> </li> </ul>',
      }),
    ]),
    KeyName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the API key resource.' }),
    ]),
    Restrictions: ApiKeyRestrictionsSchema,
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Tags associated with the API key resource.' }),
      ]),
    ),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the API key resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
  },
  { ref: 'DescribeKeyResponse' },
)

export type DescribeKeyResponse = Static<typeof DescribeKeyResponseSchema>

export const MapConfigurationSchema = Type.Object(
  {
    Style: Type.Intersect([
      MapStyleSchema,
      Type.Any({
        description:
          '<p>Specifies the map style selected from an available data provider.</p> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri map styles</a>:</p> <ul> <li> <p> <code>VectorEsriDarkGrayCanvas</code> – The Esri Dark Gray Canvas map style. A vector basemap with a dark gray, neutral background with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>RasterEsriImagery</code> – The Esri Imagery map style. A raster basemap that provides one meter or better satellite and aerial imagery in many parts of the world and lower resolution satellite imagery worldwide. </p> </li> <li> <p> <code>VectorEsriLightGrayCanvas</code> – The Esri Light Gray Canvas map style, which provides a detailed vector basemap with a light gray, neutral background style with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>VectorEsriTopographic</code> – The Esri Light map style, which provides a detailed vector basemap with a classic Esri map style.</p> </li> <li> <p> <code>VectorEsriStreets</code> – The Esri World Streets map style, which provides a detailed vector basemap for the world symbolized with a classic Esri street map style. The vector tile layer is similar in content and style to the World Street Map raster map.</p> </li> <li> <p> <code>VectorEsriNavigation</code> – The Esri World Navigation map style, which provides a detailed basemap for the world symbolized with a custom navigation map style that\'s designed for use during the day in mobile devices.</p> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies map styles</a>:</p> <ul> <li> <p> <code>VectorHereContrast</code> – The HERE Contrast (Berlin) map style is a high contrast detailed base map of the world that blends 3D and 2D rendering.</p> <note> <p>The <code>VectorHereContrast</code> style has been renamed from <code>VectorHereBerlin</code>. <code>VectorHereBerlin</code> has been deprecated, but will continue to work in applications that use it.</p> </note> </li> <li> <p> <code>VectorHereExplore</code> – A default HERE map style containing a neutral, global map and its features including roads, buildings, landmarks, and water features. It also now includes a fully designed map of Japan.</p> </li> <li> <p> <code>VectorHereExploreTruck</code> – A global map containing truck restrictions and attributes (e.g. width / height / HAZMAT) symbolized with highlighted segments and icons on top of HERE Explore to support use cases within transport and logistics.</p> </li> <li> <p> <code>RasterHereExploreSatellite</code> – A global map containing high resolution satellite imagery.</p> </li> <li> <p> <code>HybridHereExploreSatellite</code> – A global map displaying the road network, street names, and city labels over satellite imagery. This style will automatically retrieve both raster and vector tiles, and your charges will be based on total tiles retrieved.</p> <note> <p>Hybrid styles use both vector and raster tiles when rendering the map that you see. This means that more tiles are retrieved than when using either vector or raster tiles alone. Your charges will include all tiles retrieved.</p> </note> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps map styles</a>:</p> <ul> <li> <p> <code>VectorGrabStandardLight</code> – The Grab Standard Light map style provides a basemap with detailed land use coloring, area names, roads, landmarks, and points of interest covering Southeast Asia.</p> </li> <li> <p> <code>VectorGrabStandardDark</code> – The Grab Standard Dark map style provides a dark variation of the standard basemap covering Southeast Asia.</p> </li> </ul> <note> <p>Grab provides maps only for countries in Southeast Asia, and is only available in the Asia Pacific (Singapore) Region (<code>ap-southeast-1</code>). For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and area covered</a>.</p> </note> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/open-data.html">Open Data map styles</a>:</p> <ul> <li> <p> <code>VectorOpenDataStandardLight</code> – The Open Data Standard Light map style provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataStandardDark</code> – Open Data Standard Dark is a dark-themed map style that provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataVisualizationLight</code> – The Open Data Visualization Light map style is a light-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> <li> <p> <code>VectorOpenDataVisualizationDark</code> – The Open Data Visualization Dark map style is a dark-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'MapConfiguration',
    description: 'Specifies the map tile style selected from an available provider.',
  },
)

export type MapConfiguration = Static<typeof MapConfigurationSchema>

export const DescribeMapResponseSchema = Type.Object(
  {
    Configuration: Type.Intersect([
      MapConfigurationSchema,
      Type.Any({
        description: 'Specifies the map tile style selected from a partner data provider.',
      }),
    ]),
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the map resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      }),
    ]),
    DataSource: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Specifies the data provider for the associated map tiles.' }),
    ]),
    Description: Type.Intersect([
      ResourceDescriptionSchema,
      Type.Any({ description: 'The optional description for the map resource.' }),
    ]),
    MapArn: Type.Intersect([
      GeoArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the map resource. Used to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:map/ExampleMap</code> </p> </li> </ul>',
      }),
    ]),
    MapName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The map style selected from an available provider.' }),
    ]),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Tags associated with the map resource.' }),
      ]),
    ),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the map resource was last update in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      }),
    ]),
  },
  { ref: 'DescribeMapResponse' },
)

export type DescribeMapResponse = Static<typeof DescribeMapResponseSchema>

export const DataSourceConfigurationSchema = Type.Object(
  {
    IntendedUse: Type.Optional(
      Type.Intersect([
        IntendedUseSchema,
        Type.Any({
          description:
            "<p>Specifies how the results of an operation will be stored by the caller. </p> <p>Valid values include:</p> <ul> <li> <p> <code>SingleUse</code> specifies that the results won't be stored. </p> </li> <li> <p> <code>Storage</code> specifies that the result can be cached or stored in a database.</p> </li> </ul> <p>Default value: <code>SingleUse</code> </p>",
        }),
      ]),
    ),
  },
  {
    ref: 'DataSourceConfiguration',
    description:
      '<p>Specifies the data storage option chosen for requesting Places.</p> <important> <p>When using Amazon Location Places:</p> <ul> <li> <p>If using HERE Technologies as a data provider, you can\'t store results for locations in Japan by setting <code>IntendedUse</code> to <code>Storage</code>. parameter.</p> </li> <li> <p>Under the <code>MobileAssetTracking</code> or <code>MobilAssetManagement</code> pricing plan, you can\'t store results from your place index resources by setting <code>IntendedUse</code> to <code>Storage</code>. This returns a validation exception error.</p> </li> </ul> <p>For more information, see the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a> for Amazon Location Service.</p> </important>',
  },
)

export type DataSourceConfiguration = Static<typeof DataSourceConfigurationSchema>

export const DescribePlaceIndexResponseSchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the place index resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
    DataSource: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The data provider of geospatial data. Values can be one of the following:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
      }),
    ]),
    DataSourceConfiguration: Type.Intersect([
      DataSourceConfigurationSchema,
      Type.Any({ description: 'The specified data storage option for requesting Places.' }),
    ]),
    Description: Type.Intersect([
      ResourceDescriptionSchema,
      Type.Any({ description: 'The optional description for the place index resource.' }),
    ]),
    IndexArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the place index resource. Used to specify a resource across Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:place-index/ExamplePlaceIndex</code> </p> </li> </ul>',
      }),
    ]),
    IndexName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the place index resource being described.' }),
    ]),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Tags associated with place index resource.' }),
      ]),
    ),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the place index resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
  },
  { ref: 'DescribePlaceIndexResponse' },
)

export type DescribePlaceIndexResponse = Static<typeof DescribePlaceIndexResponseSchema>

export const DescribeRouteCalculatorResponseSchema = Type.Object(
  {
    CalculatorArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the Route calculator resource. Use the ARN when you specify a resource across Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:route-calculator/ExampleCalculator</code> </p> </li> </ul>',
      }),
    ]),
    CalculatorName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the route calculator resource being described.' }),
    ]),
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>The timestamp when the route calculator resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      }),
    ]),
    DataSource: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The data provider of traffic and road network data. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
      }),
    ]),
    Description: Type.Intersect([
      ResourceDescriptionSchema,
      Type.Any({ description: 'The optional description of the route calculator resource.' }),
    ]),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Tags associated with route calculator resource.' }),
      ]),
    ),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>The timestamp when the route calculator resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'DescribeRouteCalculatorResponse' },
)

export type DescribeRouteCalculatorResponse = Static<typeof DescribeRouteCalculatorResponseSchema>

export const PositionFilteringSchema = Type.Union(
  [Type.Literal('TimeBased'), Type.Literal('DistanceBased'), Type.Literal('AccuracyBased')],
  { ref: 'PositionFiltering' },
)

export type PositionFiltering = Static<typeof PositionFilteringSchema>

export const DescribeTrackerResponseSchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the tracker resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
    Description: Type.Intersect([
      ResourceDescriptionSchema,
      Type.Any({ description: 'The optional description for the tracker resource.' }),
    ]),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a> assigned to the Amazon Location resource.',
        }),
      ]),
    ),
    PositionFiltering: Type.Optional(
      Type.Intersect([
        PositionFilteringSchema,
        Type.Any({ description: 'The position filtering method of the tracker resource.' }),
      ]),
    ),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    PricingPlanDataSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'No longer used. Always returns an empty string.Deprecated. Unused.',
          deprecated: true,
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags associated with the tracker resource.' }),
      ]),
    ),
    TrackerArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:tracker/ExampleTracker</code> </p> </li> </ul>',
      }),
    ]),
    TrackerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the tracker resource.' }),
    ]),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the tracker resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
  },
  { ref: 'DescribeTrackerResponse' },
)

export type DescribeTrackerResponse = Static<typeof DescribeTrackerResponseSchema>

export const DisassociateTrackerConsumerResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateTrackerConsumerResponse' },
)

export type DisassociateTrackerConsumerResponse = Static<
  typeof DisassociateTrackerConsumerResponseSchema
>

export const GetDevicePositionResponseSchema = Type.Object(
  {
    Accuracy: Type.Optional(
      Type.Intersect([
        PositionalAccuracySchema,
        Type.Any({ description: 'The accuracy of the device position.' }),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The device whose position you retrieved.' }),
      ]),
    ),
    Position: Type.Intersect([
      PositionSchema,
      Type.Any({ description: 'The last known device position.' }),
    ]),
    PositionProperties: Type.Optional(
      Type.Intersect([
        PropertyMapSchema,
        Type.Any({ description: 'The properties associated with the position.' }),
      ]),
    ),
    ReceivedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the tracker resource received the device position in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601 </a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
    SampleTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601 </a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
  },
  { ref: 'GetDevicePositionResponse' },
)

export type GetDevicePositionResponse = Static<typeof GetDevicePositionResponseSchema>

export const TokenSchema = Type.String({ ref: 'Token', minLength: 1, maxLength: 2000 })

export type Token = Static<typeof TokenSchema>

export const GetDevicePositionHistoryResponseSchema = Type.Object(
  {
    DevicePositions: Type.Intersect([
      DevicePositionListSchema,
      Type.Any({ description: 'Contains the position history details for the requested device.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetDevicePositionHistoryResponse' },
)

export type GetDevicePositionHistoryResponse = Static<typeof GetDevicePositionHistoryResponseSchema>

export const GetGeofenceResponseSchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the geofence collection was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
    GeofenceId: Type.Intersect([IdSchema, Type.Any({ description: 'The geofence identifier.' })]),
    Geometry: Type.Intersect([
      GeofenceGeometrySchema,
      Type.Any({
        description: 'Contains the geofence geometry details describing a polygon or a circle.',
      }),
    ]),
    Status: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Identifies the state of the geofence. A geofence will hold one of the following states:</p> <ul> <li> <p> <code>ACTIVE</code> — The geofence has been indexed by the system. </p> </li> <li> <p> <code>PENDING</code> — The geofence is being processed by the system.</p> </li> <li> <p> <code>FAILED</code> — The geofence failed to be indexed by the system.</p> </li> <li> <p> <code>DELETED</code> — The geofence has been deleted from the system index.</p> </li> <li> <p> <code>DELETING</code> — The geofence is being deleted from the system index.</p> </li> </ul>',
      }),
    ]),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the geofence collection was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
  },
  { ref: 'GetGeofenceResponse' },
)

export type GetGeofenceResponse = Static<typeof GetGeofenceResponseSchema>

export const BlobSchema = Type.String({ ref: 'Blob' })

export type Blob = Static<typeof BlobSchema>

export const GetMapGlyphsResponseSchema = Type.Object(
  {
    Blob: Type.Optional(
      Type.Intersect([BlobSchema, Type.Any({ description: 'The glyph, as binary blob.' })]),
    ),
  },
  { ref: 'GetMapGlyphsResponse' },
)

export type GetMapGlyphsResponse = Static<typeof GetMapGlyphsResponseSchema>

export const GetMapSpritesResponseSchema = Type.Object(
  {
    Blob: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({ description: 'Contains the body of the sprite sheet or JSON offset ﬁle.' }),
      ]),
    ),
  },
  { ref: 'GetMapSpritesResponse' },
)

export type GetMapSpritesResponse = Static<typeof GetMapSpritesResponseSchema>

export const GetMapStyleDescriptorResponseSchema = Type.Object(
  {
    Blob: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({ description: 'Contains the body of the style descriptor.' }),
      ]),
    ),
  },
  { ref: 'GetMapStyleDescriptorResponse' },
)

export type GetMapStyleDescriptorResponse = Static<typeof GetMapStyleDescriptorResponseSchema>

export const GetMapTileResponseSchema = Type.Object(
  {
    Blob: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({ description: 'Contains Mapbox Vector Tile (MVT) data.' }),
      ]),
    ),
  },
  { ref: 'GetMapTileResponse' },
)

export type GetMapTileResponse = Static<typeof GetMapTileResponseSchema>

export const PlaceGeometrySchema = Type.Object(
  {
    Point: Type.Optional(
      Type.Intersect([
        PositionSchema,
        Type.Any({
          description:
            '<p>A single point geometry specifies a location for a Place using <a href="https://gisgeography.com/wgs84-world-geodetic-system/">WGS 84</a> coordinates:</p> <ul> <li> <p> <i>x</i> — Specifies the x coordinate or longitude. </p> </li> <li> <p> <i>y</i> — Specifies the y coordinate or latitude. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'PlaceGeometry',
    description: 'Places uses a point geometry to specify a location or a Place.',
  },
)

export type PlaceGeometry = Static<typeof PlaceGeometrySchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const TimeZoneSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the time zone, following the <a href="https://www.iana.org/time-zones"> IANA time zone standard</a>. For example, <code>America/Los_Angeles</code>.',
      }),
    ]),
    Offset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: "The time zone's offset, in seconds, from UTC." }),
      ]),
    ),
  },
  {
    ref: 'TimeZone',
    description:
      'Information about a time zone. Includes the name of the time zone and the offset from UTC in seconds.',
  },
)

export type TimeZone = Static<typeof TimeZoneSchema>

export const PlaceSchema = Type.Object(
  {
    AddressNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The numerical portion of an address, such as a building number. ',
        }),
      ]),
    ),
    Country: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A country/region specified using <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country/region code. For example, <code>CAN</code>.',
        }),
      ]),
    ),
    Geometry: PlaceGeometrySchema,
    Interpolated: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p> <code>True</code> if the result is interpolated from other known places.</p> <p> <code>False</code> if the Place is a known place.</p> <p>Not returned when the partner does not provide the information.</p> <p>For example, returns <code>False</code> for an address location that is found in the partner data, but returns <code>True</code> if an address does not exist in the partner data and its location is calculated by interpolating between other known addresses. </p>',
        }),
      ]),
    ),
    Label: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The full name and address of the point of interest such as a city, region, or country. For example, <code>123 Any Street, Any Town, USA</code>.',
        }),
      ]),
    ),
    Municipality: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A name for a local area, such as a city or town name. For example, <code>Toronto</code>.',
        }),
      ]),
    ),
    Neighborhood: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of a community district. For example, <code>Downtown</code>.',
        }),
      ]),
    ),
    PostalCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A group of numbers and letters in a country-specific format, which accompanies the address for the purpose of identifying a location. ',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A name for an area or geographical division, such as a province or state name. For example, <code>British Columbia</code>.',
        }),
      ]),
    ),
    Street: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name for a street or a road to identify a location. For example, <code>Main Street</code>.',
        }),
      ]),
    ),
    SubRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A county, or an area that's part of a larger region. For example, <code>Metro Vancouver</code>.",
        }),
      ]),
    ),
    TimeZone: Type.Optional(
      Type.Intersect([
        TimeZoneSchema,
        Type.Any({
          description:
            'The time zone in which the <code>Place</code> is located. Returned only when using HERE as the selected partner.',
        }),
      ]),
    ),
    UnitNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>For addresses with multiple units, the unit identifier. Can include numbers and letters, for example <code>3B</code> or <code>Unit 123</code>.</p> <note> <p>Returned only for a place index that uses Esri as a data provider. Is not returned for <code>SearchPlaceIndexForPosition</code>.</p> </note>',
        }),
      ]),
    ),
    UnitType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'For addresses with a <code>UnitNumber</code>, the type of unit. For example, <code>Apartment</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Place',
    description:
      '<p>Contains details about addresses or points of interest that match the search criteria.</p> <p>Not all details are included with all responses. Some details may only be returned by specific data partners.</p>',
  },
)

export type Place = Static<typeof PlaceSchema>

export const GetPlaceResponseSchema = Type.Object(
  {
    Place: Type.Intersect([
      PlaceSchema,
      Type.Any({ description: 'Details about the result, such as its address and position.' }),
    ]),
  },
  { ref: 'GetPlaceResponse' },
)

export type GetPlaceResponse = Static<typeof GetPlaceResponseSchema>

export const ListDevicePositionsResponseEntrySchema = Type.Object(
  {
    Accuracy: Type.Optional(
      Type.Intersect([
        PositionalAccuracySchema,
        Type.Any({ description: 'The accuracy of the device position.' }),
      ]),
    ),
    DeviceId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The ID of the device for this position.' }),
    ]),
    Position: Type.Intersect([
      PositionSchema,
      Type.Any({
        description: 'The last known device position. Empty if no positions currently stored.',
      }),
    ]),
    PositionProperties: Type.Optional(
      Type.Intersect([
        PropertyMapSchema,
        Type.Any({ description: 'The properties associated with the position.' }),
      ]),
    ),
    SampleTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp at which the device position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      }),
    ]),
  },
  {
    ref: 'ListDevicePositionsResponseEntry',
    description: 'Contains the tracker resource details.',
  },
)

export type ListDevicePositionsResponseEntry = Static<typeof ListDevicePositionsResponseEntrySchema>

export const ListDevicePositionsResponseEntryListSchema = Type.Array(
  ListDevicePositionsResponseEntrySchema,
  { ref: 'ListDevicePositionsResponseEntryList' },
)

export type ListDevicePositionsResponseEntryList = Static<
  typeof ListDevicePositionsResponseEntryListSchema
>

export const ListDevicePositionsResponseSchema = Type.Object(
  {
    Entries: Type.Intersect([
      ListDevicePositionsResponseEntryListSchema,
      Type.Any({
        description:
          "Contains details about each device's last known position. These details includes the device ID, the time when the position was sampled on the device, the time that the service received the update, and the most recent coordinates.",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDevicePositionsResponse' },
)

export type ListDevicePositionsResponse = Static<typeof ListDevicePositionsResponseSchema>

export const ListGeofenceCollectionsResponseEntrySchema = Type.Object(
  {
    CollectionName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the geofence collection.' }),
    ]),
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the geofence collection was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
    Description: Type.Intersect([
      ResourceDescriptionSchema,
      Type.Any({ description: 'The description for the geofence collection' }),
    ]),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    PricingPlanDataSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'No longer used. Always returns an empty string.Deprecated. Unused.',
          deprecated: true,
        }),
      ]),
    ),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'Specifies a timestamp for when the resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
  },
  {
    ref: 'ListGeofenceCollectionsResponseEntry',
    description: 'Contains the geofence collection details.',
  },
)

export type ListGeofenceCollectionsResponseEntry = Static<
  typeof ListGeofenceCollectionsResponseEntrySchema
>

export const ListGeofenceCollectionsResponseEntryListSchema = Type.Array(
  ListGeofenceCollectionsResponseEntrySchema,
  { ref: 'ListGeofenceCollectionsResponseEntryList' },
)

export type ListGeofenceCollectionsResponseEntryList = Static<
  typeof ListGeofenceCollectionsResponseEntryListSchema
>

export const ListGeofenceCollectionsResponseSchema = Type.Object(
  {
    Entries: Type.Intersect([
      ListGeofenceCollectionsResponseEntryListSchema,
      Type.Any({
        description:
          'Lists the geofence collections that exist in your Amazon Web Services account.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListGeofenceCollectionsResponse' },
)

export type ListGeofenceCollectionsResponse = Static<typeof ListGeofenceCollectionsResponseSchema>

export const ListGeofenceResponseEntrySchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the geofence was stored in a geofence collection in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
    GeofenceId: Type.Intersect([IdSchema, Type.Any({ description: 'The geofence identifier.' })]),
    Geometry: Type.Intersect([
      GeofenceGeometrySchema,
      Type.Any({
        description: 'Contains the geofence geometry details describing a polygon or a circle.',
      }),
    ]),
    Status: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Identifies the state of the geofence. A geofence will hold one of the following states:</p> <ul> <li> <p> <code>ACTIVE</code> — The geofence has been indexed by the system. </p> </li> <li> <p> <code>PENDING</code> — The geofence is being processed by the system.</p> </li> <li> <p> <code>FAILED</code> — The geofence failed to be indexed by the system.</p> </li> <li> <p> <code>DELETED</code> — The geofence has been deleted from the system index.</p> </li> <li> <p> <code>DELETING</code> — The geofence is being deleted from the system index.</p> </li> </ul>',
      }),
    ]),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the geofence was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
  },
  {
    ref: 'ListGeofenceResponseEntry',
    description: 'Contains a list of geofences stored in a given geofence collection.',
  },
)

export type ListGeofenceResponseEntry = Static<typeof ListGeofenceResponseEntrySchema>

export const ListGeofenceResponseEntryListSchema = Type.Array(ListGeofenceResponseEntrySchema, {
  ref: 'ListGeofenceResponseEntryList',
})

export type ListGeofenceResponseEntryList = Static<typeof ListGeofenceResponseEntryListSchema>

export const ListGeofencesResponseSchema = Type.Object(
  {
    Entries: Type.Intersect([
      ListGeofenceResponseEntryListSchema,
      Type.Any({ description: 'Contains a list of geofences stored in the geofence collection.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListGeofencesResponse' },
)

export type ListGeofencesResponse = Static<typeof ListGeofencesResponseSchema>

export const ListKeysResponseEntrySchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp of when the API key was created, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'The optional description for the API key resource.' }),
      ]),
    ),
    ExpireTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the API key resource will expire, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      }),
    ]),
    KeyName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the API key resource.' }),
    ]),
    Restrictions: ApiKeyRestrictionsSchema,
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp of when the API key was last updated, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      }),
    ]),
  },
  {
    ref: 'ListKeysResponseEntry',
    description: 'An API key resource listed in your Amazon Web Services account.',
  },
)

export type ListKeysResponseEntry = Static<typeof ListKeysResponseEntrySchema>

export const ListKeysResponseEntryListSchema = Type.Array(ListKeysResponseEntrySchema, {
  ref: 'ListKeysResponseEntryList',
})

export type ListKeysResponseEntryList = Static<typeof ListKeysResponseEntryListSchema>

export const ListKeysResponseSchema = Type.Object(
  {
    Entries: Type.Intersect([
      ListKeysResponseEntryListSchema,
      Type.Any({
        description:
          'Contains API key resources in your Amazon Web Services account. Details include API key name, allowed referers and timestamp for when the API key will expire.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListKeysResponse' },
)

export type ListKeysResponse = Static<typeof ListKeysResponseSchema>

export const StatusSchema = Type.Union([Type.Literal('Active'), Type.Literal('Expired')], {
  ref: 'Status',
})

export type Status = Static<typeof StatusSchema>

export const ListMapsResponseEntrySchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the map resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      }),
    ]),
    DataSource: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Specifies the data provider for the associated map tiles.' }),
    ]),
    Description: Type.Intersect([
      ResourceDescriptionSchema,
      Type.Any({ description: 'The description for the map resource.' }),
    ]),
    MapName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the associated map resource.' }),
    ]),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the map resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      }),
    ]),
  },
  {
    ref: 'ListMapsResponseEntry',
    description:
      'Contains details of an existing map resource in your Amazon Web Services account.',
  },
)

export type ListMapsResponseEntry = Static<typeof ListMapsResponseEntrySchema>

export const ListMapsResponseEntryListSchema = Type.Array(ListMapsResponseEntrySchema, {
  ref: 'ListMapsResponseEntryList',
})

export type ListMapsResponseEntryList = Static<typeof ListMapsResponseEntryListSchema>

export const ListMapsResponseSchema = Type.Object(
  {
    Entries: Type.Intersect([
      ListMapsResponseEntryListSchema,
      Type.Any({ description: 'Contains a list of maps in your Amazon Web Services account' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListMapsResponse' },
)

export type ListMapsResponse = Static<typeof ListMapsResponseSchema>

export const ListPlaceIndexesResponseEntrySchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the place index resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
    DataSource: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The data provider of geospatial data. Values can be one of the following:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
      }),
    ]),
    Description: Type.Intersect([
      ResourceDescriptionSchema,
      Type.Any({ description: 'The optional description for the place index resource.' }),
    ]),
    IndexName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the place index resource.' }),
    ]),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the place index resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
  },
  {
    ref: 'ListPlaceIndexesResponseEntry',
    description: 'A place index resource listed in your Amazon Web Services account.',
  },
)

export type ListPlaceIndexesResponseEntry = Static<typeof ListPlaceIndexesResponseEntrySchema>

export const ListPlaceIndexesResponseEntryListSchema = Type.Array(
  ListPlaceIndexesResponseEntrySchema,
  { ref: 'ListPlaceIndexesResponseEntryList' },
)

export type ListPlaceIndexesResponseEntryList = Static<
  typeof ListPlaceIndexesResponseEntryListSchema
>

export const ListPlaceIndexesResponseSchema = Type.Object(
  {
    Entries: Type.Intersect([
      ListPlaceIndexesResponseEntryListSchema,
      Type.Any({
        description:
          'Lists the place index resources that exist in your Amazon Web Services account',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A pagination token indicating that there are additional pages available. You can use the token in a new request to fetch the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPlaceIndexesResponse' },
)

export type ListPlaceIndexesResponse = Static<typeof ListPlaceIndexesResponseSchema>

export const ListRouteCalculatorsResponseEntrySchema = Type.Object(
  {
    CalculatorName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the route calculator resource.' }),
    ]),
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>The timestamp when the route calculator resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      }),
    ]),
    DataSource: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The data provider of traffic and road network data. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
      }),
    ]),
    Description: Type.Intersect([
      ResourceDescriptionSchema,
      Type.Any({ description: 'The optional description of the route calculator resource.' }),
    ]),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>The timestamp when the route calculator resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'ListRouteCalculatorsResponseEntry',
    description: 'A route calculator resource listed in your Amazon Web Services account.',
  },
)

export type ListRouteCalculatorsResponseEntry = Static<
  typeof ListRouteCalculatorsResponseEntrySchema
>

export const ListRouteCalculatorsResponseEntryListSchema = Type.Array(
  ListRouteCalculatorsResponseEntrySchema,
  { ref: 'ListRouteCalculatorsResponseEntryList' },
)

export type ListRouteCalculatorsResponseEntryList = Static<
  typeof ListRouteCalculatorsResponseEntryListSchema
>

export const ListRouteCalculatorsResponseSchema = Type.Object(
  {
    Entries: Type.Intersect([
      ListRouteCalculatorsResponseEntryListSchema,
      Type.Any({
        description:
          'Lists the route calculator resources that exist in your Amazon Web Services account',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a subsequent request to fetch the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListRouteCalculatorsResponse' },
)

export type ListRouteCalculatorsResponse = Static<typeof ListRouteCalculatorsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>Tags that have been applied to the specified resource. Tags are mapped from the tag key to the tag value: <code>"TagKey" : "TagValue"</code>.</p> <ul> <li> <p>Format example: <code>{"tag1" : "value1", "tag2" : "value2"} </code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ArnListSchema = Type.Array(ArnSchema, { ref: 'ArnList' })

export type ArnList = Static<typeof ArnListSchema>

export const ListTrackerConsumersResponseSchema = Type.Object(
  {
    ConsumerArns: Type.Intersect([
      ArnListSchema,
      Type.Any({
        description:
          'Contains the list of geofence collection ARNs associated to the tracker resource.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTrackerConsumersResponse' },
)

export type ListTrackerConsumersResponse = Static<typeof ListTrackerConsumersResponseSchema>

export const ListTrackersResponseEntrySchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the tracker resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
    Description: Type.Intersect([
      ResourceDescriptionSchema,
      Type.Any({ description: 'The description for the tracker resource.' }),
    ]),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    PricingPlanDataSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'No longer used. Always returns an empty string.Deprecated. Unused.',
          deprecated: true,
        }),
      ]),
    ),
    TrackerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the tracker resource.' }),
    ]),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
  },
  { ref: 'ListTrackersResponseEntry', description: 'Contains the tracker resource details.' },
)

export type ListTrackersResponseEntry = Static<typeof ListTrackersResponseEntrySchema>

export const ListTrackersResponseEntryListSchema = Type.Array(ListTrackersResponseEntrySchema, {
  ref: 'ListTrackersResponseEntryList',
})

export type ListTrackersResponseEntryList = Static<typeof ListTrackersResponseEntryListSchema>

export const ListTrackersResponseSchema = Type.Object(
  {
    Entries: Type.Intersect([
      ListTrackersResponseEntryListSchema,
      Type.Any({
        description:
          'Contains tracker resources in your Amazon Web Services account. Details include tracker name, description and timestamps for when the tracker was created and last updated.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTrackersResponse' },
)

export type ListTrackersResponse = Static<typeof ListTrackersResponseSchema>

export const PutGeofenceResponseSchema = Type.Object(
  {
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the geofence was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
    GeofenceId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The geofence identifier entered in the request.' }),
    ]),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the geofence was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
  },
  { ref: 'PutGeofenceResponse' },
)

export type PutGeofenceResponse = Static<typeof PutGeofenceResponseSchema>

export const SearchForPositionResultDistanceDoubleSchema = Type.Number({
  ref: 'SearchForPositionResultDistanceDouble',
  minimum: 0,
})

export type SearchForPositionResultDistanceDouble = Static<
  typeof SearchForPositionResultDistanceDoubleSchema
>

export const PlaceIdSchema = Type.String({ ref: 'PlaceId' })

export type PlaceId = Static<typeof PlaceIdSchema>

export const SearchForPositionResultSchema = Type.Object(
  {
    Distance: Type.Intersect([
      SearchForPositionResultDistanceDoubleSchema,
      Type.Any({
        description:
          '<p>The distance in meters of a great-circle arc between the query position and the result.</p> <note> <p>A great-circle arc is the shortest path on a sphere, in this case the Earth. This returns the shortest distance between two locations.</p> </note>',
      }),
    ]),
    Place: Type.Intersect([
      PlaceSchema,
      Type.Any({
        description: 'Details about the search result, such as its address and position.',
      }),
    ]),
    PlaceId: Type.Optional(
      Type.Intersect([
        PlaceIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier of the place. You can use this with the <code>GetPlace</code> operation to find the place again later.</p> <note> <p>For <code>SearchPlaceIndexForPosition</code> operations, the <code>PlaceId</code> is returned only by place indexes that use HERE or Grab as a data provider.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'SearchForPositionResult',
    description:
      'Contains a search result from a position search query that is run on a place index resource.',
  },
)

export type SearchForPositionResult = Static<typeof SearchForPositionResultSchema>

export const SearchForPositionResultListSchema = Type.Array(SearchForPositionResultSchema, {
  ref: 'SearchForPositionResultList',
})

export type SearchForPositionResultList = Static<typeof SearchForPositionResultListSchema>

export const LanguageTagSchema = Type.String({ ref: 'LanguageTag', minLength: 2, maxLength: 35 })

export type LanguageTag = Static<typeof LanguageTagSchema>

export const PlaceIndexSearchResultLimitSchema = Type.Integer({
  ref: 'PlaceIndexSearchResultLimit',
  minimum: 1,
  maximum: 50,
})

export type PlaceIndexSearchResultLimit = Static<typeof PlaceIndexSearchResultLimitSchema>

export const SearchPlaceIndexForPositionSummarySchema = Type.Object(
  {
    DataSource: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The geospatial data provider attached to the place index resource specified in the request. Values can be one of the following:</p> <ul> <li> <p>Esri</p> </li> <li> <p>Grab</p> </li> <li> <p>Here</p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
      }),
    ]),
    Language: Type.Optional(
      Type.Intersect([
        LanguageTagSchema,
        Type.Any({
          description:
            'The preferred language used to return results. Matches the language in the request. The value is a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PlaceIndexSearchResultLimitSchema,
        Type.Any({
          description:
            '<p>Contains the optional result count limit that is specified in the request.</p> <p>Default value: <code>50</code> </p>',
        }),
      ]),
    ),
    Position: Type.Intersect([
      PositionSchema,
      Type.Any({ description: 'The position specified in the request.' }),
    ]),
  },
  {
    ref: 'SearchPlaceIndexForPositionSummary',
    description: 'A summary of the request sent by using <code>SearchPlaceIndexForPosition</code>.',
  },
)

export type SearchPlaceIndexForPositionSummary = Static<
  typeof SearchPlaceIndexForPositionSummarySchema
>

export const SearchPlaceIndexForPositionResponseSchema = Type.Object(
  {
    Results: Type.Intersect([
      SearchForPositionResultListSchema,
      Type.Any({
        description:
          'Returns a list of Places closest to the specified position. Each result contains additional information about the Places returned.',
      }),
    ]),
    Summary: Type.Intersect([
      SearchPlaceIndexForPositionSummarySchema,
      Type.Any({
        description:
          'Contains a summary of the request. Echoes the input values for <code>Position</code>, <code>Language</code>, <code>MaxResults</code>, and the <code>DataSource</code> of the place index. ',
      }),
    ]),
  },
  { ref: 'SearchPlaceIndexForPositionResponse' },
)

export type SearchPlaceIndexForPositionResponse = Static<
  typeof SearchPlaceIndexForPositionResponseSchema
>

export const SearchForSuggestionsResultSchema = Type.Object(
  {
    PlaceId: Type.Optional(
      Type.Intersect([
        PlaceIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier of the place. You can use this with the <code>GetPlace</code> operation to find the place again later.</p> <note> <p>For <code>SearchPlaceIndexForSuggestions</code> operations, the <code>PlaceId</code> is returned by place indexes that use Esri, Grab, or HERE as data providers.</p> </note>',
        }),
      ]),
    ),
    Text: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The text of the place suggestion, typically formatted as an address string.',
      }),
    ]),
  },
  {
    ref: 'SearchForSuggestionsResult',
    description:
      'Contains a place suggestion resulting from a place suggestion query that is run on a place index resource.',
  },
)

export type SearchForSuggestionsResult = Static<typeof SearchForSuggestionsResultSchema>

export const SearchForSuggestionsResultListSchema = Type.Array(SearchForSuggestionsResultSchema, {
  ref: 'SearchForSuggestionsResultList',
})

export type SearchForSuggestionsResultList = Static<typeof SearchForSuggestionsResultListSchema>

export const CountryCodeSchema = Type.String({ ref: 'CountryCode', pattern: '^[A-Z]{3}$' })

export type CountryCode = Static<typeof CountryCodeSchema>

export const CountryCodeListSchema = Type.Array(CountryCodeSchema, {
  ref: 'CountryCodeList',
  minItems: 1,
  maxItems: 100,
})

export type CountryCodeList = Static<typeof CountryCodeListSchema>

export const SensitiveStringSchema = Type.String({ ref: 'SensitiveString' })

export type SensitiveString = Static<typeof SensitiveStringSchema>

export const SearchPlaceIndexForSuggestionsSummarySchema = Type.Object(
  {
    BiasPosition: Type.Optional(
      Type.Intersect([
        PositionSchema,
        Type.Any({
          description:
            '<p>Contains the coordinates for the optional bias position specified in the request.</p> <p>This parameter contains a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
        }),
      ]),
    ),
    DataSource: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The geospatial data provider attached to the place index resource specified in the request. Values can be one of the following:</p> <ul> <li> <p>Esri</p> </li> <li> <p>Grab</p> </li> <li> <p>Here</p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
      }),
    ]),
    FilterBBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({
          description:
            'Contains the coordinates for the optional bounding box specified in the request.',
        }),
      ]),
    ),
    FilterCountries: Type.Optional(
      Type.Intersect([
        CountryCodeListSchema,
        Type.Any({ description: 'Contains the optional country filter specified in the request.' }),
      ]),
    ),
    Language: Type.Optional(
      Type.Intersect([
        LanguageTagSchema,
        Type.Any({
          description:
            'The preferred language used to return results. Matches the language in the request. The value is a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'Contains the optional result count limit specified in the request.',
        }),
      ]),
    ),
    Text: Type.Intersect([
      SensitiveStringSchema,
      Type.Any({ description: 'The free-form partial text input specified in the request.' }),
    ]),
  },
  {
    ref: 'SearchPlaceIndexForSuggestionsSummary',
    description:
      'A summary of the request sent by using <code>SearchPlaceIndexForSuggestions</code>.',
  },
)

export type SearchPlaceIndexForSuggestionsSummary = Static<
  typeof SearchPlaceIndexForSuggestionsSummarySchema
>

export const SearchPlaceIndexForSuggestionsResponseSchema = Type.Object(
  {
    Results: Type.Intersect([
      SearchForSuggestionsResultListSchema,
      Type.Any({ description: 'A list of place suggestions that best match the search text.' }),
    ]),
    Summary: Type.Intersect([
      SearchPlaceIndexForSuggestionsSummarySchema,
      Type.Any({
        description:
          'Contains a summary of the request. Echoes the input values for <code>BiasPosition</code>, <code>FilterBBox</code>, <code>FilterCountries</code>, <code>Language</code>, <code>MaxResults</code>, and <code>Text</code>. Also includes the <code>DataSource</code> of the place index. ',
      }),
    ]),
  },
  { ref: 'SearchPlaceIndexForSuggestionsResponse' },
)

export type SearchPlaceIndexForSuggestionsResponse = Static<
  typeof SearchPlaceIndexForSuggestionsResponseSchema
>

export const SearchForTextResultDistanceDoubleSchema = Type.Number({
  ref: 'SearchForTextResultDistanceDouble',
  minimum: 0,
})

export type SearchForTextResultDistanceDouble = Static<
  typeof SearchForTextResultDistanceDoubleSchema
>

export const SearchForTextResultRelevanceDoubleSchema = Type.Number({
  ref: 'SearchForTextResultRelevanceDouble',
  minimum: 0,
  maximum: 1,
})

export type SearchForTextResultRelevanceDouble = Static<
  typeof SearchForTextResultRelevanceDoubleSchema
>

export const SearchForTextResultSchema = Type.Object(
  {
    Distance: Type.Optional(
      Type.Intersect([
        SearchForTextResultDistanceDoubleSchema,
        Type.Any({
          description:
            '<p>The distance in meters of a great-circle arc between the bias position specified and the result. <code>Distance</code> will be returned only if a bias position was specified in the query.</p> <note> <p>A great-circle arc is the shortest path on a sphere, in this case the Earth. This returns the shortest distance between two locations.</p> </note>',
        }),
      ]),
    ),
    Place: Type.Intersect([
      PlaceSchema,
      Type.Any({
        description: 'Details about the search result, such as its address and position.',
      }),
    ]),
    PlaceId: Type.Optional(
      Type.Intersect([
        PlaceIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier of the place. You can use this with the <code>GetPlace</code> operation to find the place again later.</p> <note> <p>For <code>SearchPlaceIndexForText</code> operations, the <code>PlaceId</code> is returned only by place indexes that use HERE or Grab as a data provider.</p> </note>',
        }),
      ]),
    ),
    Relevance: Type.Optional(
      Type.Intersect([
        SearchForTextResultRelevanceDoubleSchema,
        Type.Any({
          description:
            '<p>The relative confidence in the match for a result among the results returned. For example, if more fields for an address match (including house number, street, city, country/region, and postal code), the relevance score is closer to 1.</p> <p>Returned only when the partner selected is Esri or Grab.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SearchForTextResult',
    description:
      'Contains a search result from a text search query that is run on a place index resource.',
  },
)

export type SearchForTextResult = Static<typeof SearchForTextResultSchema>

export const SearchForTextResultListSchema = Type.Array(SearchForTextResultSchema, {
  ref: 'SearchForTextResultList',
})

export type SearchForTextResultList = Static<typeof SearchForTextResultListSchema>

export const SearchPlaceIndexForTextSummarySchema = Type.Object(
  {
    BiasPosition: Type.Optional(
      Type.Intersect([
        PositionSchema,
        Type.Any({
          description:
            '<p>Contains the coordinates for the optional bias position specified in the request.</p> <p>This parameter contains a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
        }),
      ]),
    ),
    DataSource: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The geospatial data provider attached to the place index resource specified in the request. Values can be one of the following:</p> <ul> <li> <p>Esri</p> </li> <li> <p>Grab</p> </li> <li> <p>Here</p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
      }),
    ]),
    FilterBBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({
          description:
            'Contains the coordinates for the optional bounding box specified in the request.',
        }),
      ]),
    ),
    FilterCountries: Type.Optional(
      Type.Intersect([
        CountryCodeListSchema,
        Type.Any({ description: 'Contains the optional country filter specified in the request.' }),
      ]),
    ),
    Language: Type.Optional(
      Type.Intersect([
        LanguageTagSchema,
        Type.Any({
          description:
            'The preferred language used to return results. Matches the language in the request. The value is a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PlaceIndexSearchResultLimitSchema,
        Type.Any({
          description: 'Contains the optional result count limit specified in the request.',
        }),
      ]),
    ),
    ResultBBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({
          description:
            '<p>The bounding box that fully contains all search results.</p> <note> <p>If you specified the optional <code>FilterBBox</code> parameter in the request, <code>ResultBBox</code> is contained within <code>FilterBBox</code>.</p> </note>',
        }),
      ]),
    ),
    Text: Type.Intersect([
      SensitiveStringSchema,
      Type.Any({ description: 'The search text specified in the request.' }),
    ]),
  },
  {
    ref: 'SearchPlaceIndexForTextSummary',
    description: 'A summary of the request sent by using <code>SearchPlaceIndexForText</code>.',
  },
)

export type SearchPlaceIndexForTextSummary = Static<typeof SearchPlaceIndexForTextSummarySchema>

export const SearchPlaceIndexForTextResponseSchema = Type.Object(
  {
    Results: Type.Intersect([
      SearchForTextResultListSchema,
      Type.Any({
        description:
          '<p>A list of Places matching the input text. Each result contains additional information about the specific point of interest. </p> <p>Not all response properties are included with all responses. Some properties may only be returned by specific data partners.</p>',
      }),
    ]),
    Summary: Type.Intersect([
      SearchPlaceIndexForTextSummarySchema,
      Type.Any({
        description:
          'Contains a summary of the request. Echoes the input values for <code>BiasPosition</code>, <code>FilterBBox</code>, <code>FilterCountries</code>, <code>Language</code>, <code>MaxResults</code>, and <code>Text</code>. Also includes the <code>DataSource</code> of the place index and the bounding box, <code>ResultBBox</code>, which surrounds the search results. ',
      }),
    ]),
  },
  { ref: 'SearchPlaceIndexForTextResponse' },
)

export type SearchPlaceIndexForTextResponse = Static<typeof SearchPlaceIndexForTextResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateGeofenceCollectionResponseSchema = Type.Object(
  {
    CollectionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the updated geofence collection. Used to specify a resource across Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollection</code> </p> </li> </ul>',
      }),
    ]),
    CollectionName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the updated geofence collection.' }),
    ]),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The time when the geofence collection was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
    ]),
  },
  { ref: 'UpdateGeofenceCollectionResponse' },
)

export type UpdateGeofenceCollectionResponse = Static<typeof UpdateGeofenceCollectionResponseSchema>

export const UpdateKeyResponseSchema = Type.Object(
  {
    KeyArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the API key resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:key/ExampleKey</code> </p> </li> </ul>',
      }),
    ]),
    KeyName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the API key resource.' }),
    ]),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the API key resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
  },
  { ref: 'UpdateKeyResponse' },
)

export type UpdateKeyResponse = Static<typeof UpdateKeyResponseSchema>

export const UpdateMapResponseSchema = Type.Object(
  {
    MapArn: Type.Intersect([
      GeoArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the updated map resource. Used to specify a resource across AWS.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:map/ExampleMap</code> </p> </li> </ul>',
      }),
    ]),
    MapName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the updated map resource.' }),
    ]),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the map resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
  },
  { ref: 'UpdateMapResponse' },
)

export type UpdateMapResponse = Static<typeof UpdateMapResponseSchema>

export const UpdatePlaceIndexResponseSchema = Type.Object(
  {
    IndexArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the upated place index resource. Used to specify a resource across Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:place- index/ExamplePlaceIndex</code> </p> </li> </ul>',
      }),
    ]),
    IndexName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the updated place index resource.' }),
    ]),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the place index resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
  },
  { ref: 'UpdatePlaceIndexResponse' },
)

export type UpdatePlaceIndexResponse = Static<typeof UpdatePlaceIndexResponseSchema>

export const UpdateRouteCalculatorResponseSchema = Type.Object(
  {
    CalculatorArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the updated route calculator resource. Used to specify a resource across AWS.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:route- calculator/ExampleCalculator</code> </p> </li> </ul>',
      }),
    ]),
    CalculatorName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the updated route calculator resource.' }),
    ]),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the route calculator was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
  },
  { ref: 'UpdateRouteCalculatorResponse' },
)

export type UpdateRouteCalculatorResponse = Static<typeof UpdateRouteCalculatorResponseSchema>

export const UpdateTrackerResponseSchema = Type.Object(
  {
    TrackerArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the updated tracker resource. Used to specify a resource across AWS.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:tracker/ExampleTracker</code> </p> </li> </ul>',
      }),
    ]),
    TrackerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the updated tracker resource.' }),
    ]),
    UpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp for when the tracker resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ]),
  },
  { ref: 'UpdateTrackerResponse' },
)

export type UpdateTrackerResponse = Static<typeof UpdateTrackerResponseSchema>

export const ApiKeyFilterSchema = Type.Object(
  {
    KeyStatus: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description: 'Filter on <code>Active</code> or <code>Expired</code> API keys.',
        }),
      ]),
    ),
  },
  { ref: 'ApiKeyFilter', description: 'Options for filtering API keys.' },
)

export type ApiKeyFilter = Static<typeof ApiKeyFilterSchema>

export const AssociateTrackerConsumerRequestSchema = Type.Object(
  {
    ConsumerArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the geofence collection to be associated to tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollectionConsumer</code> </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'AssociateTrackerConsumerRequest' },
)

export type AssociateTrackerConsumerRequest = Static<typeof AssociateTrackerConsumerRequestSchema>

export const BatchDeleteDevicePositionHistoryRequestDeviceIdsListSchema = Type.Array(IdSchema, {
  ref: 'BatchDeleteDevicePositionHistoryRequestDeviceIdsList',
  minItems: 1,
  maxItems: 100,
})

export type BatchDeleteDevicePositionHistoryRequestDeviceIdsList = Static<
  typeof BatchDeleteDevicePositionHistoryRequestDeviceIdsListSchema
>

export const BatchDeleteDevicePositionHistoryRequestSchema = Type.Object(
  {
    DeviceIds: Type.Intersect([
      BatchDeleteDevicePositionHistoryRequestDeviceIdsListSchema,
      Type.Any({
        description:
          '<p>Devices whose position history you want to delete.</p> <ul> <li> <p>For example, for two devices: <code>“DeviceIds” : [DeviceId1,DeviceId2]</code> </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'BatchDeleteDevicePositionHistoryRequest' },
)

export type BatchDeleteDevicePositionHistoryRequest = Static<
  typeof BatchDeleteDevicePositionHistoryRequestSchema
>

export const BatchDeleteGeofenceRequestGeofenceIdsListSchema = Type.Array(IdSchema, {
  ref: 'BatchDeleteGeofenceRequestGeofenceIdsList',
  minItems: 1,
  maxItems: 10,
})

export type BatchDeleteGeofenceRequestGeofenceIdsList = Static<
  typeof BatchDeleteGeofenceRequestGeofenceIdsListSchema
>

export const BatchDeleteGeofenceRequestSchema = Type.Object(
  {
    GeofenceIds: Type.Intersect([
      BatchDeleteGeofenceRequestGeofenceIdsListSchema,
      Type.Any({ description: 'The batch of geofences to be deleted.' }),
    ]),
  },
  { ref: 'BatchDeleteGeofenceRequest' },
)

export type BatchDeleteGeofenceRequest = Static<typeof BatchDeleteGeofenceRequestSchema>

export const BatchEvaluateGeofencesRequestDevicePositionUpdatesListSchema = Type.Array(
  DevicePositionUpdateSchema,
  { ref: 'BatchEvaluateGeofencesRequestDevicePositionUpdatesList', minItems: 1, maxItems: 10 },
)

export type BatchEvaluateGeofencesRequestDevicePositionUpdatesList = Static<
  typeof BatchEvaluateGeofencesRequestDevicePositionUpdatesListSchema
>

export const BatchEvaluateGeofencesRequestSchema = Type.Object(
  {
    DevicePositionUpdates: Type.Intersect([
      BatchEvaluateGeofencesRequestDevicePositionUpdatesListSchema,
      Type.Any({
        description:
          'Contains device details for each device to be evaluated against the given geofence collection.',
      }),
    ]),
  },
  { ref: 'BatchEvaluateGeofencesRequest' },
)

export type BatchEvaluateGeofencesRequest = Static<typeof BatchEvaluateGeofencesRequestSchema>

export const BatchGetDevicePositionRequestDeviceIdsListSchema = Type.Array(IdSchema, {
  ref: 'BatchGetDevicePositionRequestDeviceIdsList',
  minItems: 1,
  maxItems: 10,
})

export type BatchGetDevicePositionRequestDeviceIdsList = Static<
  typeof BatchGetDevicePositionRequestDeviceIdsListSchema
>

export const BatchGetDevicePositionRequestTrackerNameStringSchema = Type.String({
  ref: 'BatchGetDevicePositionRequestTrackerNameString',
  pattern: '^[-._\\w]+$',
  minLength: 1,
})

export type BatchGetDevicePositionRequestTrackerNameString = Static<
  typeof BatchGetDevicePositionRequestTrackerNameStringSchema
>

export const BatchGetDevicePositionRequestSchema = Type.Object(
  {
    DeviceIds: Type.Intersect([
      BatchGetDevicePositionRequestDeviceIdsListSchema,
      Type.Any({
        description:
          '<p>Devices whose position you want to retrieve.</p> <ul> <li> <p>For example, for two devices: <code>device-ids=DeviceId1&amp;device-ids=DeviceId2</code> </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'BatchGetDevicePositionRequest' },
)

export type BatchGetDevicePositionRequest = Static<typeof BatchGetDevicePositionRequestSchema>

export const BatchPutGeofenceRequestEntriesListSchema = Type.Array(
  BatchPutGeofenceRequestEntrySchema,
  { ref: 'BatchPutGeofenceRequestEntriesList', minItems: 1, maxItems: 10 },
)

export type BatchPutGeofenceRequestEntriesList = Static<
  typeof BatchPutGeofenceRequestEntriesListSchema
>

export const BatchPutGeofenceRequestSchema = Type.Object(
  {
    Entries: Type.Intersect([
      BatchPutGeofenceRequestEntriesListSchema,
      Type.Any({ description: 'The batch of geofences to be stored in a geofence collection.' }),
    ]),
  },
  { ref: 'BatchPutGeofenceRequest' },
)

export type BatchPutGeofenceRequest = Static<typeof BatchPutGeofenceRequestSchema>

export const BatchUpdateDevicePositionRequestUpdatesListSchema = Type.Array(
  DevicePositionUpdateSchema,
  { ref: 'BatchUpdateDevicePositionRequestUpdatesList', minItems: 1, maxItems: 10 },
)

export type BatchUpdateDevicePositionRequestUpdatesList = Static<
  typeof BatchUpdateDevicePositionRequestUpdatesListSchema
>

export const BatchUpdateDevicePositionRequestSchema = Type.Object(
  {
    Updates: Type.Intersect([
      BatchUpdateDevicePositionRequestUpdatesListSchema,
      Type.Any({ description: 'Contains the position update details for each device.' }),
    ]),
  },
  { ref: 'BatchUpdateDevicePositionRequest' },
)

export type BatchUpdateDevicePositionRequest = Static<typeof BatchUpdateDevicePositionRequestSchema>

export const CalculateRouteCarModeOptionsSchema = Type.Object(
  {
    AvoidFerries: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
        }),
      ]),
    ),
    AvoidTolls: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CalculateRouteCarModeOptions',
    description:
      'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
  },
)

export type CalculateRouteCarModeOptions = Static<typeof CalculateRouteCarModeOptionsSchema>

export const CalculateRouteMatrixRequestDeparturePositionsListSchema = Type.Array(PositionSchema, {
  ref: 'CalculateRouteMatrixRequestDeparturePositionsList',
  minItems: 1,
  maxItems: 350,
})

export type CalculateRouteMatrixRequestDeparturePositionsList = Static<
  typeof CalculateRouteMatrixRequestDeparturePositionsListSchema
>

export const CalculateRouteMatrixRequestDestinationPositionsListSchema = Type.Array(
  PositionSchema,
  { ref: 'CalculateRouteMatrixRequestDestinationPositionsList', minItems: 1, maxItems: 350 },
)

export type CalculateRouteMatrixRequestDestinationPositionsList = Static<
  typeof CalculateRouteMatrixRequestDestinationPositionsListSchema
>

export const TravelModeSchema = Type.Union(
  [
    Type.Literal('Car'),
    Type.Literal('Truck'),
    Type.Literal('Walking'),
    Type.Literal('Bicycle'),
    Type.Literal('Motorcycle'),
  ],
  { ref: 'TravelMode' },
)

export type TravelMode = Static<typeof TravelModeSchema>

export const CalculateRouteTruckModeOptionsSchema = Type.Object(
  {
    AvoidFerries: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
        }),
      ]),
    ),
    AvoidTolls: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
        }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        TruckDimensionsSchema,
        Type.Any({
          description:
            "Specifies the truck's dimension specifications including length, height, width, and unit of measurement. Used to avoid roads that can't support the truck's dimensions.",
        }),
      ]),
    ),
    Weight: Type.Optional(
      Type.Intersect([
        TruckWeightSchema,
        Type.Any({
          description:
            "Specifies the truck's weight specifications including total weight and unit of measurement. Used to avoid roads that can't support the truck's weight.",
        }),
      ]),
    ),
  },
  {
    ref: 'CalculateRouteTruckModeOptions',
    description:
      'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
  },
)

export type CalculateRouteTruckModeOptions = Static<typeof CalculateRouteTruckModeOptionsSchema>

export const CalculateRouteMatrixRequestSchema = Type.Object(
  {
    CarModeOptions: Type.Optional(
      Type.Intersect([
        CalculateRouteCarModeOptionsSchema,
        Type.Any({
          description:
            '<p>Specifies route preferences when traveling by <code>Car</code>, such as avoiding routes that use ferries or tolls.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Car</code>.</p>',
        }),
      ]),
    ),
    DepartNow: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Sets the time of departure as the current time. Uses the current time to calculate the route matrix. You can't set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>",
        }),
      ]),
    ),
    DeparturePositions: Type.Intersect([
      CalculateRouteMatrixRequestDeparturePositionsListSchema,
      Type.Any({
        description:
          '<p>The list of departure (origin) positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-123.115, 49.285]</code>.</p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDeparturePositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      }),
    ]),
    DepartureTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>Specifies the desired time of departure. Uses the given time to calculate the route matrix. You can\'t set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
        }),
      ]),
    ),
    DestinationPositions: Type.Intersect([
      CalculateRouteMatrixRequestDestinationPositionsListSchema,
      Type.Any({
        description:
          '<p>The list of destination positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-122.339, 47.615]</code> </p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDestinationPositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      }),
    ]),
    DistanceUnit: Type.Optional(
      Type.Intersect([
        DistanceUnitSchema,
        Type.Any({
          description:
            '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
        }),
      ]),
    ),
    TravelMode: Type.Optional(
      Type.Intersect([
        TravelModeSchema,
        Type.Any({
          description:
            '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility.</p> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <note> <p> <code>Bicycle</code> or <code>Motorcycle</code> are only valid when using <code>Grab</code> as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more information about using Grab as a data provider, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>Default Value: <code>Car</code> </p>',
        }),
      ]),
    ),
    TruckModeOptions: Type.Optional(
      Type.Intersect([
        CalculateRouteTruckModeOptionsSchema,
        Type.Any({
          description:
            '<p>Specifies route preferences when traveling by <code>Truck</code>, such as avoiding routes that use ferries or tolls, and truck specifications to consider when choosing an optimal road.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Truck</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CalculateRouteMatrixRequest' },
)

export type CalculateRouteMatrixRequest = Static<typeof CalculateRouteMatrixRequestSchema>

export const CalculateRouteRequestWaypointPositionsListSchema = Type.Array(PositionSchema, {
  ref: 'CalculateRouteRequestWaypointPositionsList',
  minItems: 0,
  maxItems: 23,
})

export type CalculateRouteRequestWaypointPositionsList = Static<
  typeof CalculateRouteRequestWaypointPositionsListSchema
>

export const CalculateRouteRequestSchema = Type.Object(
  {
    CarModeOptions: Type.Optional(
      Type.Intersect([
        CalculateRouteCarModeOptionsSchema,
        Type.Any({
          description:
            '<p>Specifies route preferences when traveling by <code>Car</code>, such as avoiding routes that use ferries or tolls.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Car</code>.</p>',
        }),
      ]),
    ),
    DepartNow: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Sets the time of departure as the current time. Uses the current time to calculate a route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
        }),
      ]),
    ),
    DeparturePosition: Type.Intersect([
      PositionSchema,
      Type.Any({
        description:
          '<p>The start position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p>For example, <code>[-123.115, 49.285]</code> </p> </li> </ul> <note> <p>If you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      }),
    ]),
    DepartureTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>Specifies the desired time of departure. Uses the given time to calculate the route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
        }),
      ]),
    ),
    DestinationPosition: Type.Intersect([
      PositionSchema,
      Type.Any({
        description:
          '<p>The finish position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p> For example, <code>[-122.339, 47.615]</code> </p> </li> </ul> <note> <p>If you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      }),
    ]),
    DistanceUnit: Type.Optional(
      Type.Intersect([
        DistanceUnitSchema,
        Type.Any({
          description:
            '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
        }),
      ]),
    ),
    IncludeLegGeometry: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Set to include the geometry details in the result for each path between a pair of positions.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
        }),
      ]),
    ),
    TravelMode: Type.Optional(
      Type.Intersect([
        TravelModeSchema,
        Type.Any({
          description:
            '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility. You can choose <code>Car</code>, <code>Truck</code>, <code>Walking</code>, <code>Bicycle</code> or <code>Motorcycle</code> as options for the <code>TravelMode</code>.</p> <note> <p> <code>Bicycle</code> and <code>Motorcycle</code> are only valid when using Grab as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more details on the using Grab for routing, including areas of coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <p>Default Value: <code>Car</code> </p>',
        }),
      ]),
    ),
    TruckModeOptions: Type.Optional(
      Type.Intersect([
        CalculateRouteTruckModeOptionsSchema,
        Type.Any({
          description:
            '<p>Specifies route preferences when traveling by <code>Truck</code>, such as avoiding routes that use ferries or tolls, and truck specifications to consider when choosing an optimal road.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Truck</code>.</p>',
        }),
      ]),
    ),
    WaypointPositions: Type.Optional(
      Type.Intersect([
        CalculateRouteRequestWaypointPositionsListSchema,
        Type.Any({
          description:
            '<p>Specifies an ordered list of up to 23 intermediate positions to include along a route between the departure position and destination position. </p> <ul> <li> <p>For example, from the <code>DeparturePosition</code> <code>[-123.115, 49.285]</code>, the route follows the order that the waypoint positions are given <code>[[-122.757, 49.0021],[-122.349, 47.620]]</code> </p> </li> </ul> <note> <p>If you specify a waypoint position that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> <p>Specifying more than 23 waypoints returns a <code>400 ValidationException</code> error.</p> <p>If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'CalculateRouteRequest' },
)

export type CalculateRouteRequest = Static<typeof CalculateRouteRequestSchema>

export const CreateGeofenceCollectionRequestSchema = Type.Object(
  {
    CollectionName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>A custom name for the geofence collection.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique geofence collection name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleGeofenceCollection</code>.</p> </li> </ul>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'An optional description for the geofence collection.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN. ',
        }),
      ]),
    ),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    PricingPlanDataSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'This parameter is no longer used.Deprecated. No longer allowed.',
          deprecated: true,
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>Applies one or more tags to the geofence collection. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateGeofenceCollectionRequest' },
)

export type CreateGeofenceCollectionRequest = Static<typeof CreateGeofenceCollectionRequestSchema>

export const CreateKeyRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'An optional description for the API key resource.' }),
      ]),
    ),
    ExpireTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The optional timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
        }),
      ]),
    ),
    KeyName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>A custom name for the API key resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique API key name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleAPIKey</code>.</p> </li> </ul>',
      }),
    ]),
    NoExpiry: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Optionally set to <code>true</code> to set no expiration time for the API key. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
        }),
      ]),
    ),
    Restrictions: Type.Intersect([
      ApiKeyRestrictionsSchema,
      Type.Any({ description: 'The API key restrictions for the API key resource.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>Applies one or more tags to the map resource. A tag is a key-value pair that helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateKeyRequest' },
)

export type CreateKeyRequest = Static<typeof CreateKeyRequestSchema>

export const CreateMapRequestSchema = Type.Object(
  {
    Configuration: Type.Intersect([
      MapConfigurationSchema,
      Type.Any({
        description:
          'Specifies the <code>MapConfiguration</code>, including the map style, for the map resource that you create. The map style defines the look of maps and the data provider for your map resource.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'An optional description for the map resource.' }),
      ]),
    ),
    MapName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name for the map resource.</p> <p>Requirements:</p> <ul> <li> <p>Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique map resource name. </p> </li> <li> <p>No spaces allowed. For example, <code>ExampleMap</code>.</p> </li> </ul>',
      }),
    ]),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>Applies one or more tags to the map resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateMapRequest' },
)

export type CreateMapRequest = Static<typeof CreateMapRequestSchema>

export const CreatePlaceIndexRequestSchema = Type.Object(
  {
    DataSource: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Specifies the geospatial data provider for the new place index.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://developers.arcgis.com/rest/geocode/api-reference/geocode-coverage.htm">Esri details on geocoding coverage</a>.</p> </li> <li> <p> <code>Grab</code> – Grab provides place index functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/geocoder/dev_guide/topics/coverage-geocoder.html">HERE details on goecoding coverage</a>.</p> <important> <p>If you specify HERE Technologies (<code>Here</code>) as the data provider, you may not <a href="https://docs.aws.amazon.com/location-places/latest/APIReference/API_DataSourceConfiguration.html">store results</a> for locations in Japan. For more information, see the <a href="http://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> for Amazon Location Service.</p> </important> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
      }),
    ]),
    DataSourceConfiguration: Type.Optional(
      Type.Intersect([
        DataSourceConfigurationSchema,
        Type.Any({ description: 'Specifies the data storage option requesting Places.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'The optional description for the place index resource.' }),
      ]),
    ),
    IndexName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name of the place index resource. </p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique place index resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExamplePlaceIndex</code>.</p> </li> </ul>',
      }),
    ]),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>Applies one or more tags to the place index resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreatePlaceIndexRequest' },
)

export type CreatePlaceIndexRequest = Static<typeof CreatePlaceIndexRequestSchema>

export const CreateRouteCalculatorRequestSchema = Type.Object(
  {
    CalculatorName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name of the route calculator resource. </p> <p>Requirements:</p> <ul> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique Route calculator resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleRouteCalculator</code>.</p> </li> </ul>',
      }),
    ]),
    DataSource: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Specifies the data provider of traffic and road network data.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://doc.arcgis.com/en/arcgis-online/reference/network-coverage.htm">Esri details on street networks and traffic coverage</a>.</p> <p>Route calculators that use Esri as a data source only calculate routes that are shorter than 400 km.</p> </li> <li> <p> <code>Grab</code> – Grab provides routing functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/car-routing.html">HERE car routing coverage</a> and <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/truck-routing.html">HERE truck routing coverage</a>.</p> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'The optional description for the route calculator resource.' }),
      ]),
    ),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>Applies one or more tags to the route calculator resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <ul> <li> <p>For example: { <code>"tag1" : "value1"</code>, <code>"tag2" : "value2"</code>}</p> </li> </ul> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateRouteCalculatorRequest' },
)

export type CreateRouteCalculatorRequest = Static<typeof CreateRouteCalculatorRequestSchema>

export const CreateTrackerRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'An optional description for the tracker resource.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN.',
        }),
      ]),
    ),
    PositionFiltering: Type.Optional(
      Type.Intersect([
        PositionFilteringSchema,
        Type.Any({
          description:
            '<p>Specifies the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this area are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This can reduce the effects of GPS noise when displaying device trajectories on a map, and can help control your costs by reducing the number of geofence evaluations. </p> </li> </ul> <p>This field is optional. If not specified, the default value is <code>TimeBased</code>.</p>',
        }),
      ]),
    ),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    PricingPlanDataSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'This parameter is no longer used.Deprecated. No longer allowed.',
          deprecated: true,
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>Applies one or more tags to the tracker resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        }),
      ]),
    ),
    TrackerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name for the tracker resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A-Z, a-z, 0-9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique tracker resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleTracker</code>.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'CreateTrackerRequest' },
)

export type CreateTrackerRequest = Static<typeof CreateTrackerRequestSchema>

export const DeleteGeofenceCollectionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteGeofenceCollectionRequest' },
)

export type DeleteGeofenceCollectionRequest = Static<typeof DeleteGeofenceCollectionRequestSchema>

export const DeleteKeyRequestSchema = Type.Object({}, { ref: 'DeleteKeyRequest' })

export type DeleteKeyRequest = Static<typeof DeleteKeyRequestSchema>

export const DeleteMapRequestSchema = Type.Object({}, { ref: 'DeleteMapRequest' })

export type DeleteMapRequest = Static<typeof DeleteMapRequestSchema>

export const DeletePlaceIndexRequestSchema = Type.Object({}, { ref: 'DeletePlaceIndexRequest' })

export type DeletePlaceIndexRequest = Static<typeof DeletePlaceIndexRequestSchema>

export const DeleteRouteCalculatorRequestSchema = Type.Object(
  {},
  { ref: 'DeleteRouteCalculatorRequest' },
)

export type DeleteRouteCalculatorRequest = Static<typeof DeleteRouteCalculatorRequestSchema>

export const DeleteTrackerRequestSchema = Type.Object({}, { ref: 'DeleteTrackerRequest' })

export type DeleteTrackerRequest = Static<typeof DeleteTrackerRequestSchema>

export const DescribeGeofenceCollectionRequestSchema = Type.Object(
  {},
  { ref: 'DescribeGeofenceCollectionRequest' },
)

export type DescribeGeofenceCollectionRequest = Static<
  typeof DescribeGeofenceCollectionRequestSchema
>

export const DescribeKeyRequestSchema = Type.Object({}, { ref: 'DescribeKeyRequest' })

export type DescribeKeyRequest = Static<typeof DescribeKeyRequestSchema>

export const DescribeMapRequestSchema = Type.Object({}, { ref: 'DescribeMapRequest' })

export type DescribeMapRequest = Static<typeof DescribeMapRequestSchema>

export const DescribePlaceIndexRequestSchema = Type.Object({}, { ref: 'DescribePlaceIndexRequest' })

export type DescribePlaceIndexRequest = Static<typeof DescribePlaceIndexRequestSchema>

export const DescribeRouteCalculatorRequestSchema = Type.Object(
  {},
  { ref: 'DescribeRouteCalculatorRequest' },
)

export type DescribeRouteCalculatorRequest = Static<typeof DescribeRouteCalculatorRequestSchema>

export const DescribeTrackerRequestSchema = Type.Object({}, { ref: 'DescribeTrackerRequest' })

export type DescribeTrackerRequest = Static<typeof DescribeTrackerRequestSchema>

export const DisassociateTrackerConsumerRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateTrackerConsumerRequest' },
)

export type DisassociateTrackerConsumerRequest = Static<
  typeof DisassociateTrackerConsumerRequestSchema
>

export const GetDevicePositionHistoryRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'GetDevicePositionHistoryRequestMaxResultsInteger',
  minimum: 1,
  maximum: 100,
})

export type GetDevicePositionHistoryRequestMaxResultsInteger = Static<
  typeof GetDevicePositionHistoryRequestMaxResultsIntegerSchema
>

export const GetDevicePositionHistoryRequestSchema = Type.Object(
  {
    EndTimeExclusive: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>Specify the end time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>EndTimeExclusive</code> must be after the time for <code>StartTimeInclusive</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        GetDevicePositionHistoryRequestMaxResultsIntegerSchema,
        Type.Any({
          description:
            '<p>An optional limit for the number of device positions returned in a single call.</p> <p>Default value: <code>100</code> </p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        }),
      ]),
    ),
    StartTimeInclusive: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>Specify the start time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be 24 hours prior to the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>StartTimeInclusive</code> must be before <code>EndTimeExclusive</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'GetDevicePositionHistoryRequest' },
)

export type GetDevicePositionHistoryRequest = Static<typeof GetDevicePositionHistoryRequestSchema>

export const GetDevicePositionRequestSchema = Type.Object({}, { ref: 'GetDevicePositionRequest' })

export type GetDevicePositionRequest = Static<typeof GetDevicePositionRequestSchema>

export const GetGeofenceRequestSchema = Type.Object({}, { ref: 'GetGeofenceRequest' })

export type GetGeofenceRequest = Static<typeof GetGeofenceRequestSchema>

export const GetMapGlyphsRequestFontUnicodeRangeStringSchema = Type.String({
  ref: 'GetMapGlyphsRequestFontUnicodeRangeString',
  pattern: '^[0-9]+-[0-9]+\\.pbf$',
})

export type GetMapGlyphsRequestFontUnicodeRangeString = Static<
  typeof GetMapGlyphsRequestFontUnicodeRangeStringSchema
>

export const GetMapGlyphsRequestSchema = Type.Object({}, { ref: 'GetMapGlyphsRequest' })

export type GetMapGlyphsRequest = Static<typeof GetMapGlyphsRequestSchema>

export const GetMapSpritesRequestFileNameStringSchema = Type.String({
  ref: 'GetMapSpritesRequestFileNameString',
  pattern: '^sprites(@2x)?\\.(png|json)$',
})

export type GetMapSpritesRequestFileNameString = Static<
  typeof GetMapSpritesRequestFileNameStringSchema
>

export const GetMapSpritesRequestSchema = Type.Object({}, { ref: 'GetMapSpritesRequest' })

export type GetMapSpritesRequest = Static<typeof GetMapSpritesRequestSchema>

export const GetMapStyleDescriptorRequestSchema = Type.Object(
  {},
  { ref: 'GetMapStyleDescriptorRequest' },
)

export type GetMapStyleDescriptorRequest = Static<typeof GetMapStyleDescriptorRequestSchema>

export const GetMapTileRequestXStringSchema = Type.String({
  ref: 'GetMapTileRequestXString',
  pattern: '\\d+',
})

export type GetMapTileRequestXString = Static<typeof GetMapTileRequestXStringSchema>

export const GetMapTileRequestYStringSchema = Type.String({
  ref: 'GetMapTileRequestYString',
  pattern: '\\d+',
})

export type GetMapTileRequestYString = Static<typeof GetMapTileRequestYStringSchema>

export const GetMapTileRequestZStringSchema = Type.String({
  ref: 'GetMapTileRequestZString',
  pattern: '\\d+',
})

export type GetMapTileRequestZString = Static<typeof GetMapTileRequestZStringSchema>

export const GetMapTileRequestSchema = Type.Object({}, { ref: 'GetMapTileRequest' })

export type GetMapTileRequest = Static<typeof GetMapTileRequestSchema>

export const GetPlaceRequestSchema = Type.Object({}, { ref: 'GetPlaceRequest' })

export type GetPlaceRequest = Static<typeof GetPlaceRequestSchema>

export const ListDevicePositionsRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'ListDevicePositionsRequestMaxResultsInteger',
  minimum: 1,
  maximum: 100,
})

export type ListDevicePositionsRequestMaxResultsInteger = Static<
  typeof ListDevicePositionsRequestMaxResultsIntegerSchema
>

export const ListDevicePositionsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListDevicePositionsRequestMaxResultsIntegerSchema,
        Type.Any({
          description:
            '<p>An optional limit for the number of entries returned in a single call.</p> <p>Default value: <code>100</code> </p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListDevicePositionsRequest' },
)

export type ListDevicePositionsRequest = Static<typeof ListDevicePositionsRequestSchema>

export const ListGeofenceCollectionsRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'ListGeofenceCollectionsRequestMaxResultsInteger',
  minimum: 1,
  maximum: 100,
})

export type ListGeofenceCollectionsRequestMaxResultsInteger = Static<
  typeof ListGeofenceCollectionsRequestMaxResultsIntegerSchema
>

export const ListGeofenceCollectionsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListGeofenceCollectionsRequestMaxResultsIntegerSchema,
        Type.Any({
          description:
            '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListGeofenceCollectionsRequest' },
)

export type ListGeofenceCollectionsRequest = Static<typeof ListGeofenceCollectionsRequestSchema>

export const ListGeofencesRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'ListGeofencesRequestMaxResultsInteger',
  minimum: 1,
  maximum: 100,
})

export type ListGeofencesRequestMaxResultsInteger = Static<
  typeof ListGeofencesRequestMaxResultsIntegerSchema
>

export const ListGeofencesRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListGeofencesRequestMaxResultsIntegerSchema,
        Type.Any({
          description:
            '<p>An optional limit for the number of geofences returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListGeofencesRequest' },
)

export type ListGeofencesRequest = Static<typeof ListGeofencesRequestSchema>

export const ListKeysRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'ListKeysRequestMaxResultsInteger',
  minimum: 1,
  maximum: 100,
})

export type ListKeysRequestMaxResultsInteger = Static<typeof ListKeysRequestMaxResultsIntegerSchema>

export const ListKeysRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        ApiKeyFilterSchema,
        Type.Any({
          description:
            'Optionally filter the list to only <code>Active</code> or <code>Expired</code> API keys.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListKeysRequestMaxResultsIntegerSchema,
        Type.Any({
          description:
            '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListKeysRequest' },
)

export type ListKeysRequest = Static<typeof ListKeysRequestSchema>

export const ListMapsRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'ListMapsRequestMaxResultsInteger',
  minimum: 1,
  maximum: 100,
})

export type ListMapsRequestMaxResultsInteger = Static<typeof ListMapsRequestMaxResultsIntegerSchema>

export const ListMapsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListMapsRequestMaxResultsIntegerSchema,
        Type.Any({
          description:
            '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListMapsRequest' },
)

export type ListMapsRequest = Static<typeof ListMapsRequestSchema>

export const ListPlaceIndexesRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'ListPlaceIndexesRequestMaxResultsInteger',
  minimum: 1,
  maximum: 100,
})

export type ListPlaceIndexesRequestMaxResultsInteger = Static<
  typeof ListPlaceIndexesRequestMaxResultsIntegerSchema
>

export const ListPlaceIndexesRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListPlaceIndexesRequestMaxResultsIntegerSchema,
        Type.Any({
          description:
            '<p>An optional limit for the maximum number of results returned in a single call.</p> <p>Default value: <code>100</code> </p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListPlaceIndexesRequest' },
)

export type ListPlaceIndexesRequest = Static<typeof ListPlaceIndexesRequestSchema>

export const ListRouteCalculatorsRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'ListRouteCalculatorsRequestMaxResultsInteger',
  minimum: 1,
  maximum: 100,
})

export type ListRouteCalculatorsRequestMaxResultsInteger = Static<
  typeof ListRouteCalculatorsRequestMaxResultsIntegerSchema
>

export const ListRouteCalculatorsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListRouteCalculatorsRequestMaxResultsIntegerSchema,
        Type.Any({
          description:
            '<p>An optional maximum number of results returned in a single call.</p> <p>Default Value: <code>100</code> </p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default Value: <code>null</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListRouteCalculatorsRequest' },
)

export type ListRouteCalculatorsRequest = Static<typeof ListRouteCalculatorsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListTrackerConsumersRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'ListTrackerConsumersRequestMaxResultsInteger',
  minimum: 1,
  maximum: 100,
})

export type ListTrackerConsumersRequestMaxResultsInteger = Static<
  typeof ListTrackerConsumersRequestMaxResultsIntegerSchema
>

export const ListTrackerConsumersRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListTrackerConsumersRequestMaxResultsIntegerSchema,
        Type.Any({
          description:
            '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListTrackerConsumersRequest' },
)

export type ListTrackerConsumersRequest = Static<typeof ListTrackerConsumersRequestSchema>

export const ListTrackersRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'ListTrackersRequestMaxResultsInteger',
  minimum: 1,
  maximum: 100,
})

export type ListTrackersRequestMaxResultsInteger = Static<
  typeof ListTrackersRequestMaxResultsIntegerSchema
>

export const ListTrackersRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListTrackersRequestMaxResultsIntegerSchema,
        Type.Any({
          description:
            '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListTrackersRequest' },
)

export type ListTrackersRequest = Static<typeof ListTrackersRequestSchema>

export const PropertyMapKeyStringSchema = Type.String({
  ref: 'PropertyMapKeyString',
  minLength: 1,
  maxLength: 20,
})

export type PropertyMapKeyString = Static<typeof PropertyMapKeyStringSchema>

export const PutGeofenceRequestSchema = Type.Object(
  {
    Geometry: Type.Intersect([
      GeofenceGeometrySchema,
      Type.Any({
        description:
          '<p>Contains the details to specify the position of the geofence. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Each <a href="https://docs.aws.amazon.com/location-geofences/latest/APIReference/API_GeofenceGeometry.html"> geofence polygon</a> can have a maximum of 1,000 vertices.</p> </note>',
      }),
    ]),
  },
  { ref: 'PutGeofenceRequest' },
)

export type PutGeofenceRequest = Static<typeof PutGeofenceRequestSchema>

export const SearchPlaceIndexForPositionRequestSchema = Type.Object(
  {
    Language: Type.Optional(
      Type.Intersect([
        LanguageTagSchema,
        Type.Any({
          description:
            '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for a location around Athens, Greece, with the <code>language</code> parameter set to <code>en</code>. The <code>city</code> in the results will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the <code>city</code> in the results will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PlaceIndexSearchResultLimitSchema,
        Type.Any({
          description:
            '<p>An optional parameter. The maximum number of results returned per request.</p> <p>Default value: <code>50</code> </p>',
        }),
      ]),
    ),
    Position: Type.Intersect([
      PositionSchema,
      Type.Any({
        description:
          '<p>Specifies the longitude and latitude of the position to query.</p> <p> This parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents a position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
      }),
    ]),
  },
  { ref: 'SearchPlaceIndexForPositionRequest' },
)

export type SearchPlaceIndexForPositionRequest = Static<
  typeof SearchPlaceIndexForPositionRequestSchema
>

export const SearchPlaceIndexForSuggestionsRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'SearchPlaceIndexForSuggestionsRequestMaxResultsInteger',
  minimum: 1,
  maximum: 15,
})

export type SearchPlaceIndexForSuggestionsRequestMaxResultsInteger = Static<
  typeof SearchPlaceIndexForSuggestionsRequestMaxResultsIntegerSchema
>

export const SearchPlaceIndexForSuggestionsRequestTextStringSchema = Type.String({
  ref: 'SearchPlaceIndexForSuggestionsRequestTextString',
  minLength: 1,
  maxLength: 200,
})

export type SearchPlaceIndexForSuggestionsRequestTextString = Static<
  typeof SearchPlaceIndexForSuggestionsRequestTextStringSchema
>

export const SearchPlaceIndexForSuggestionsRequestSchema = Type.Object(
  {
    BiasPosition: Type.Optional(
      Type.Intersect([
        PositionSchema,
        Type.Any({
          description:
            '<p>An optional parameter that indicates a preference for place suggestions that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        }),
      ]),
    ),
    FilterBBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({
          description:
            '<p>An optional parameter that limits the search results by returning only suggestions within a specified bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        }),
      ]),
    ),
    FilterCountries: Type.Optional(
      Type.Intersect([
        CountryCodeListSchema,
        Type.Any({
          description:
            '<p>An optional parameter that limits the search results by returning only suggestions within the provided list of countries.</p> <ul> <li> <p>Use the <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country code. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    Language: Type.Optional(
      Type.Intersect([
        LanguageTagSchema,
        Type.Any({
          description:
            '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Gr</code> to get suggestions with the <code>language</code> parameter set to <code>en</code>. The results found will most likely be returned as <code>Athens, Greece</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα, Ελλάδα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        SearchPlaceIndexForSuggestionsRequestMaxResultsIntegerSchema,
        Type.Any({
          description:
            '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>5</code> </p>',
        }),
      ]),
    ),
    Text: Type.Intersect([
      SearchPlaceIndexForSuggestionsRequestTextStringSchema,
      Type.Any({
        description:
          'The free-form partial text to use to generate place suggestions. For example, <code>eiffel tow</code>.',
      }),
    ]),
  },
  { ref: 'SearchPlaceIndexForSuggestionsRequest' },
)

export type SearchPlaceIndexForSuggestionsRequest = Static<
  typeof SearchPlaceIndexForSuggestionsRequestSchema
>

export const SearchPlaceIndexForTextRequestTextStringSchema = Type.String({
  ref: 'SearchPlaceIndexForTextRequestTextString',
  minLength: 1,
  maxLength: 200,
})

export type SearchPlaceIndexForTextRequestTextString = Static<
  typeof SearchPlaceIndexForTextRequestTextStringSchema
>

export const SearchPlaceIndexForTextRequestSchema = Type.Object(
  {
    BiasPosition: Type.Optional(
      Type.Intersect([
        PositionSchema,
        Type.Any({
          description:
            '<p>An optional parameter that indicates a preference for places that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        }),
      ]),
    ),
    FilterBBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({
          description:
            '<p>An optional parameter that limits the search results by returning only places that are within the provided bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        }),
      ]),
    ),
    FilterCountries: Type.Optional(
      Type.Intersect([
        CountryCodeListSchema,
        Type.Any({
          description:
            '<p>An optional parameter that limits the search results by returning only places that are in a specified list of countries.</p> <ul> <li> <p>Valid values include <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country codes. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    Language: Type.Optional(
      Type.Intersect([
        LanguageTagSchema,
        Type.Any({
          description:
            '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Greece</code>, with the <code>language</code> parameter set to <code>en</code>. The result found will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PlaceIndexSearchResultLimitSchema,
        Type.Any({
          description:
            '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>50</code> </p>',
        }),
      ]),
    ),
    Text: Type.Intersect([
      SearchPlaceIndexForTextRequestTextStringSchema,
      Type.Any({
        description:
          'The address, name, city, or region to be used in the search in free-form text format. For example, <code>123 Any Street</code>.',
      }),
    ]),
  },
  { ref: 'SearchPlaceIndexForTextRequest' },
)

export type SearchPlaceIndexForTextRequest = Static<typeof SearchPlaceIndexForTextRequestSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagKeysSchema = Type.Array(StringSchema, { ref: 'TagKeys', minItems: 1, maxItems: 50 })

export type TagKeys = Static<typeof TagKeysSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          '<p>Applies one or more tags to specific resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateGeofenceCollectionRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'Updates the description for the geofence collection.' }),
      ]),
    ),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    PricingPlanDataSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'This parameter is no longer used.Deprecated. No longer allowed.',
          deprecated: true,
        }),
      ]),
    ),
  },
  { ref: 'UpdateGeofenceCollectionRequest' },
)

export type UpdateGeofenceCollectionRequest = Static<typeof UpdateGeofenceCollectionRequestSchema>

export const UpdateKeyRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'Updates the description for the API key resource.' }),
      ]),
    ),
    ExpireTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Updates the timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        }),
      ]),
    ),
    ForceUpdate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>The boolean flag to be included for updating <code>ExpireTime</code> or <code>Restrictions</code> details.</p> <p>Must be set to <code>true</code> to update an API key resource that has been used in the past 7 days.</p> <p> <code>False</code> if force update is not preferred</p> <p>Default value: <code>False</code> </p>',
        }),
      ]),
    ),
    NoExpiry: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether the API key should expire. Set to <code>true</code> to set the API key to have no expiration time.',
        }),
      ]),
    ),
    Restrictions: Type.Optional(
      Type.Intersect([
        ApiKeyRestrictionsSchema,
        Type.Any({ description: 'Updates the API key restrictions for the API key resource.' }),
      ]),
    ),
  },
  { ref: 'UpdateKeyRequest' },
)

export type UpdateKeyRequest = Static<typeof UpdateKeyRequestSchema>

export const UpdateMapRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'Updates the description for the map resource.' }),
      ]),
    ),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
  },
  { ref: 'UpdateMapRequest' },
)

export type UpdateMapRequest = Static<typeof UpdateMapRequestSchema>

export const UpdatePlaceIndexRequestSchema = Type.Object(
  {
    DataSourceConfiguration: Type.Optional(
      Type.Intersect([
        DataSourceConfigurationSchema,
        Type.Any({ description: 'Updates the data storage option for the place index resource.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'Updates the description for the place index resource.' }),
      ]),
    ),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
  },
  { ref: 'UpdatePlaceIndexRequest' },
)

export type UpdatePlaceIndexRequest = Static<typeof UpdatePlaceIndexRequestSchema>

export const UpdateRouteCalculatorRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'Updates the description for the route calculator resource.' }),
      ]),
    ),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
  },
  { ref: 'UpdateRouteCalculatorRequest' },
)

export type UpdateRouteCalculatorRequest = Static<typeof UpdateRouteCalculatorRequestSchema>

export const UpdateTrackerRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'Updates the description for the tracker resource.' }),
      ]),
    ),
    PositionFiltering: Type.Optional(
      Type.Intersect([
        PositionFilteringSchema,
        Type.Any({
          description:
            '<p>Updates the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this distance are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This helps educe the effects of GPS noise when displaying device trajectories on a map, and can help control costs by reducing the number of geofence evaluations. </p> </li> </ul>',
        }),
      ]),
    ),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
      ]),
    ),
    PricingPlanDataSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'This parameter is no longer used.Deprecated. No longer allowed.',
          deprecated: true,
        }),
      ]),
    ),
  },
  { ref: 'UpdateTrackerRequest' },
)

export type UpdateTrackerRequest = Static<typeof UpdateTrackerRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
