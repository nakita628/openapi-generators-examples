import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssociateTrackerConsumerResponseSchema = v.partial(v.object({}))

export type AssociateTrackerConsumerResponse = v.InferOutput<
  typeof AssociateTrackerConsumerResponseSchema
>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const IdSchema = v.pipe(
  v.string(),
  v.regex(/^[-._\p{L}\p{N}]+$/u),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type Id = v.InferOutput<typeof IdSchema>

export const BatchItemErrorCodeSchema = v.picklist([
  'AccessDeniedError',
  'ConflictError',
  'InternalServerError',
  'ResourceNotFoundError',
  'ThrottlingError',
  'ValidationError',
])

export type BatchItemErrorCode = v.InferOutput<typeof BatchItemErrorCodeSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const BatchItemErrorSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.intersect([
        BatchItemErrorCodeSchema,
        v.pipe(v.any(), v.description('The error code associated with the batch request error.')),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A message with the reason for the batch request error.')),
      ]),
    }),
  ),
  v.description('Contains the batch request error details associated with the request.'),
)

export type BatchItemError = v.InferOutput<typeof BatchItemErrorSchema>

export const BatchDeleteDevicePositionHistoryErrorSchema = v.pipe(
  v.object({
    DeviceId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The ID of the device for this position.')),
    ]),
    Error: BatchItemErrorSchema,
  }),
  v.description('Contains the tracker resource details.'),
)

export type BatchDeleteDevicePositionHistoryError = v.InferOutput<
  typeof BatchDeleteDevicePositionHistoryErrorSchema
>

export const BatchDeleteDevicePositionHistoryErrorListSchema = v.array(
  BatchDeleteDevicePositionHistoryErrorSchema,
)

export type BatchDeleteDevicePositionHistoryErrorList = v.InferOutput<
  typeof BatchDeleteDevicePositionHistoryErrorListSchema
>

export const BatchDeleteDevicePositionHistoryResponseSchema = v.object({
  Errors: v.intersect([
    BatchDeleteDevicePositionHistoryErrorListSchema,
    v.pipe(
      v.any(),
      v.description('Contains error details for each device history that failed to delete.'),
    ),
  ]),
})

export type BatchDeleteDevicePositionHistoryResponse = v.InferOutput<
  typeof BatchDeleteDevicePositionHistoryResponseSchema
>

export const BatchDeleteGeofenceErrorSchema = v.pipe(
  v.object({
    Error: v.intersect([
      BatchItemErrorSchema,
      v.pipe(v.any(), v.description('Contains details associated to the batch error.')),
    ]),
    GeofenceId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The geofence associated with the error message.')),
    ]),
  }),
  v.description(
    'Contains error details for each geofence that failed to delete from the geofence collection.',
  ),
)

export type BatchDeleteGeofenceError = v.InferOutput<typeof BatchDeleteGeofenceErrorSchema>

export const BatchDeleteGeofenceErrorListSchema = v.array(BatchDeleteGeofenceErrorSchema)

export type BatchDeleteGeofenceErrorList = v.InferOutput<typeof BatchDeleteGeofenceErrorListSchema>

export const BatchDeleteGeofenceResponseSchema = v.object({
  Errors: v.intersect([
    BatchDeleteGeofenceErrorListSchema,
    v.pipe(
      v.any(),
      v.description('Contains error details for each geofence that failed to delete.'),
    ),
  ]),
})

export type BatchDeleteGeofenceResponse = v.InferOutput<typeof BatchDeleteGeofenceResponseSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const BatchEvaluateGeofencesErrorSchema = v.pipe(
  v.object({
    DeviceId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The device associated with the position evaluation error.')),
    ]),
    Error: v.intersect([
      BatchItemErrorSchema,
      v.pipe(v.any(), v.description('Contains details associated to the batch error.')),
    ]),
    SampleTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a timestamp for when the error occurred in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains error details for each device that failed to evaluate its position against the geofences in a given geofence collection.',
  ),
)

export type BatchEvaluateGeofencesError = v.InferOutput<typeof BatchEvaluateGeofencesErrorSchema>

export const BatchEvaluateGeofencesErrorListSchema = v.array(BatchEvaluateGeofencesErrorSchema)

export type BatchEvaluateGeofencesErrorList = v.InferOutput<
  typeof BatchEvaluateGeofencesErrorListSchema
>

export const BatchEvaluateGeofencesResponseSchema = v.object({
  Errors: v.intersect([
    BatchEvaluateGeofencesErrorListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains error details for each device that failed to evaluate its position against the given geofence collection.',
      ),
    ),
  ]),
})

export type BatchEvaluateGeofencesResponse = v.InferOutput<
  typeof BatchEvaluateGeofencesResponseSchema
>

export const PositionalAccuracyHorizontalDoubleSchema = v.pipe(
  v.number(),
  v.minValue(0),
  v.maxValue(10000),
)

export type PositionalAccuracyHorizontalDouble = v.InferOutput<
  typeof PositionalAccuracyHorizontalDoubleSchema
>

export const PositionalAccuracySchema = v.pipe(
  v.object({
    Horizontal: v.intersect([
      PositionalAccuracyHorizontalDoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          "Estimated maximum distance, in meters, between the measured position and the true position of a device, along the Earth's surface.",
        ),
      ),
    ]),
  }),
  v.description('Defines the level of certainty of the position.'),
)

export type PositionalAccuracy = v.InferOutput<typeof PositionalAccuracySchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const PositionSchema = v.pipe(v.array(DoubleSchema), v.length(2))

export type Position = v.InferOutput<typeof PositionSchema>

export const PropertyMapValueStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(40),
)

export type PropertyMapValueString = v.InferOutput<typeof PropertyMapValueStringSchema>

export const PropertyMapSchema = v.record(v.string(), PropertyMapValueStringSchema)

export type PropertyMap = v.InferOutput<typeof PropertyMapSchema>

export const DevicePositionUpdateSchema = v.pipe(
  v.object({
    Accuracy: v.optional(
      v.intersect([
        PositionalAccuracySchema,
        v.pipe(v.any(), v.description('The accuracy of the device position.')),
      ]),
    ),
    DeviceId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The device associated to the position update.')),
    ]),
    Position: v.intersect([
      PositionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The latest device position defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">WGS 84</a> format: <code>[X or longitude, Y or latitude]</code>.',
        ),
      ),
    ]),
    PositionProperties: v.optional(
      v.intersect([
        PropertyMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Associates one of more properties with the position update. A property is a key-value pair stored with the position update and added to any geofence event the update may trigger.</p> <p>Format: <code>"key" : "value"</code> </p>',
          ),
        ),
      ]),
    ),
    SampleTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        ),
      ),
    ]),
  }),
  v.description('Contains the position update details for a device.'),
)

export type DevicePositionUpdate = v.InferOutput<typeof DevicePositionUpdateSchema>

export const DevicePositionSchema = v.pipe(
  v.object({
    Accuracy: v.optional(
      v.intersect([
        PositionalAccuracySchema,
        v.pipe(v.any(), v.description('The accuracy of the device position.')),
      ]),
    ),
    DeviceId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The device whose position you retrieved.')),
      ]),
    ),
    Position: v.intersect([
      PositionSchema,
      v.pipe(v.any(), v.description('The last known device position.')),
    ]),
    PositionProperties: v.optional(
      v.intersect([
        PropertyMapSchema,
        v.pipe(v.any(), v.description('The properties associated with the position.')),
      ]),
    ),
    ReceivedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp for when the tracker resource received the device position in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        ),
      ),
    ]),
    SampleTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        ),
      ),
    ]),
  }),
  v.description('Contains the device position details.'),
)

export type DevicePosition = v.InferOutput<typeof DevicePositionSchema>

export const DevicePositionListSchema = v.array(DevicePositionSchema)

export type DevicePositionList = v.InferOutput<typeof DevicePositionListSchema>

export const BatchGetDevicePositionErrorSchema = v.pipe(
  v.object({
    DeviceId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description("The ID of the device that didn't return a position.")),
    ]),
    Error: v.intersect([
      BatchItemErrorSchema,
      v.pipe(v.any(), v.description('Contains details related to the error code.')),
    ]),
  }),
  v.description("Contains error details for each device that didn't return a position."),
)

export type BatchGetDevicePositionError = v.InferOutput<typeof BatchGetDevicePositionErrorSchema>

export const BatchGetDevicePositionErrorListSchema = v.array(BatchGetDevicePositionErrorSchema)

export type BatchGetDevicePositionErrorList = v.InferOutput<
  typeof BatchGetDevicePositionErrorListSchema
>

export const BatchGetDevicePositionResponseSchema = v.object({
  DevicePositions: v.intersect([
    DevicePositionListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains device position details such as the device ID, position, and timestamps for when the position was received and sampled.',
      ),
    ),
  ]),
  Errors: v.intersect([
    BatchGetDevicePositionErrorListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains error details for each device that failed to send its position to the tracker resource.',
      ),
    ),
  ]),
})

export type BatchGetDevicePositionResponse = v.InferOutput<
  typeof BatchGetDevicePositionResponseSchema
>

export const BatchPutGeofenceErrorSchema = v.pipe(
  v.object({
    Error: v.intersect([
      BatchItemErrorSchema,
      v.pipe(v.any(), v.description('Contains details associated to the batch error.')),
    ]),
    GeofenceId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The geofence associated with the error message.')),
    ]),
  }),
  v.description(
    'Contains error details for each geofence that failed to be stored in a given geofence collection.',
  ),
)

export type BatchPutGeofenceError = v.InferOutput<typeof BatchPutGeofenceErrorSchema>

export const BatchPutGeofenceErrorListSchema = v.array(BatchPutGeofenceErrorSchema)

export type BatchPutGeofenceErrorList = v.InferOutput<typeof BatchPutGeofenceErrorListSchema>

export const BatchPutGeofenceSuccessSchema = v.pipe(
  v.object({
    CreateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp for when the geofence was stored in a geofence collection in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        ),
      ),
    ]),
    GeofenceId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The geofence successfully stored in a geofence collection.')),
    ]),
    UpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp for when the geofence was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains a summary of each geofence that was successfully stored in a given geofence collection.',
  ),
)

export type BatchPutGeofenceSuccess = v.InferOutput<typeof BatchPutGeofenceSuccessSchema>

export const BatchPutGeofenceSuccessListSchema = v.array(BatchPutGeofenceSuccessSchema)

export type BatchPutGeofenceSuccessList = v.InferOutput<typeof BatchPutGeofenceSuccessListSchema>

export const BatchPutGeofenceResponseSchema = v.object({
  Errors: v.intersect([
    BatchPutGeofenceErrorListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains additional error details for each geofence that failed to be stored in a geofence collection.',
      ),
    ),
  ]),
  Successes: v.intersect([
    BatchPutGeofenceSuccessListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains each geofence that was successfully stored in a geofence collection.',
      ),
    ),
  ]),
})

export type BatchPutGeofenceResponse = v.InferOutput<typeof BatchPutGeofenceResponseSchema>

export const CircleSchema = v.pipe(
  v.object({
    Center: v.intersect([
      PositionSchema,
      v.pipe(
        v.any(),
        v.description(
          'A single point geometry, specifying the center of the circle, using <a href="https://gisgeography.com/wgs84-world-geodetic-system/">WGS 84</a> coordinates, in the form <code>[longitude, latitude]</code>.',
        ),
      ),
    ]),
    Radius: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The radius of the circle in meters. Must be greater than zero and no larger than 100,000 (100 kilometers).',
        ),
      ),
    ]),
  }),
  v.description('A circle on the earth, as defined by a center point and a radius.'),
)

export type Circle = v.InferOutput<typeof CircleSchema>

export const LinearRingSchema = v.pipe(v.array(PositionSchema), v.minLength(4))

export type LinearRing = v.InferOutput<typeof LinearRingSchema>

export const LinearRingsSchema = v.pipe(v.array(LinearRingSchema), v.minLength(1))

export type LinearRings = v.InferOutput<typeof LinearRingsSchema>

export const GeofenceGeometrySchema = v.pipe(
  v.partial(
    v.object({
      Circle: v.intersect([
        CircleSchema,
        v.pipe(
          v.any(),
          v.description('A circle on the earth, as defined by a center point and a radius.'),
        ),
      ]),
      Polygon: v.intersect([
        LinearRingsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A polygon is a list of linear rings which are each made up of a list of vertices.</p> <p>Each vertex is a 2-dimensional point of the form: <code>[longitude, latitude]</code>. This is represented as an array of doubles of length 2 (so <code>[double, double]</code>).</p> <p>An array of 4 or more vertices, where the first and last vertex are the same (to form a closed boundary), is called a linear ring. The linear ring vertices must be listed in counter-clockwise order around the ring’s interior. The linear ring is represented as an array of vertices, or an array of arrays of doubles (<code>[[double, double], ...]</code>).</p> <p>A geofence consists of a single linear ring. To allow for future expansion, the Polygon parameter takes an array of linear rings, which is represented as an array of arrays of arrays of doubles (<code>[[[double, double], ...], ...]</code>).</p> <p>A linear ring for use in geofences can consist of between 4 and 1,000 vertices.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Contains the geofence geometry details.</p> <p>A geofence geometry is made up of either a polygon or a circle. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Amazon Location doesn't currently support polygons with holes, multipolygons, polygons that are wound clockwise, or that cross the antimeridian. </p> </note>",
  ),
)

export type GeofenceGeometry = v.InferOutput<typeof GeofenceGeometrySchema>

export const BatchPutGeofenceRequestEntrySchema = v.pipe(
  v.object({
    GeofenceId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier for the geofence to be stored in a given geofence collection.',
        ),
      ),
    ]),
    Geometry: v.intersect([
      GeofenceGeometrySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Contains the details of the position of the geofence. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Each <a href="https://docs.aws.amazon.com/location-geofences/latest/APIReference/API_GeofenceGeometry.html"> geofence polygon</a> can have a maximum of 1,000 vertices.</p> </note>',
        ),
      ),
    ]),
  }),
  v.description('Contains geofence geometry details. '),
)

export type BatchPutGeofenceRequestEntry = v.InferOutput<typeof BatchPutGeofenceRequestEntrySchema>

export const BatchUpdateDevicePositionErrorSchema = v.pipe(
  v.object({
    DeviceId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The device associated with the failed location update.')),
    ]),
    Error: v.intersect([
      BatchItemErrorSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains details related to the error code such as the error code and error message.',
        ),
      ),
    ]),
    SampleTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp at which the device position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        ),
      ),
    ]),
  }),
  v.description('Contains error details for each device that failed to update its position.'),
)

export type BatchUpdateDevicePositionError = v.InferOutput<
  typeof BatchUpdateDevicePositionErrorSchema
>

export const BatchUpdateDevicePositionErrorListSchema = v.array(
  BatchUpdateDevicePositionErrorSchema,
)

export type BatchUpdateDevicePositionErrorList = v.InferOutput<
  typeof BatchUpdateDevicePositionErrorListSchema
>

export const BatchUpdateDevicePositionResponseSchema = v.object({
  Errors: v.intersect([
    BatchUpdateDevicePositionErrorListSchema,
    v.pipe(
      v.any(),
      v.description('Contains error details for each device that failed to update its position.'),
    ),
  ]),
})

export type BatchUpdateDevicePositionResponse = v.InferOutput<
  typeof BatchUpdateDevicePositionResponseSchema
>

export const LegDistanceDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type LegDistanceDouble = v.InferOutput<typeof LegDistanceDoubleSchema>

export const LegDurationSecondsDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type LegDurationSecondsDouble = v.InferOutput<typeof LegDurationSecondsDoubleSchema>

export const LineStringSchema = v.pipe(v.array(PositionSchema), v.minLength(2))

export type LineString = v.InferOutput<typeof LineStringSchema>

export const LegGeometrySchema = v.pipe(
  v.partial(
    v.object({
      LineString: v.intersect([
        LineStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An ordered list of positions used to plot a route on a map. </p> <p>The first position is closest to the start position for the leg, and the last position is the closest to the end position for the leg.</p> <ul> <li> <p>For example, <code>[[-123.117, 49.284],[-123.115, 49.285],[-123.115, 49.285]]</code> </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the geometry details for each path between a pair of positions. Used in plotting a route leg on a map.',
  ),
)

export type LegGeometry = v.InferOutput<typeof LegGeometrySchema>

export const StepDistanceDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type StepDistanceDouble = v.InferOutput<typeof StepDistanceDoubleSchema>

export const StepDurationSecondsDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type StepDurationSecondsDouble = v.InferOutput<typeof StepDurationSecondsDoubleSchema>

export const StepGeometryOffsetIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type StepGeometryOffsetInteger = v.InferOutput<typeof StepGeometryOffsetIntegerSchema>

export const StepSchema = v.pipe(
  v.object({
    Distance: v.intersect([
      StepDistanceDoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          "The travel distance between the step's <code>StartPosition</code> and <code>EndPosition</code>.",
        ),
      ),
    ]),
    DurationSeconds: v.intersect([
      StepDurationSecondsDoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          "The estimated travel time, in seconds, from the step's <code>StartPosition</code> to the <code>EndPosition</code>. . The travel mode and departure time that you specify in the request determines the calculated time.",
        ),
      ),
    ]),
    EndPosition: v.intersect([
      PositionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The end position of a step. If the position the last step in the leg, this position is the same as the end position of the leg.',
        ),
      ),
    ]),
    GeometryOffset: v.optional(
      v.intersect([
        StepGeometryOffsetIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Represents the start position, or index, in a sequence of steps within the leg's line string geometry. For example, the index of the first step in a leg geometry is <code>0</code>. </p> <p>Included in the response for queries that set <code>IncludeLegGeometry</code> to <code>True</code>. </p>",
          ),
        ),
      ]),
    ),
    StartPosition: v.intersect([
      PositionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The starting position of a step. If the position is the first step in the leg, this position is the same as the start position of the leg.',
        ),
      ),
    ]),
  }),
  v.description(
    ' Represents an element of a leg within a route. A step contains instructions for how to move to the next step in the leg. ',
  ),
)

export type Step = v.InferOutput<typeof StepSchema>

export const StepListSchema = v.array(StepSchema)

export type StepList = v.InferOutput<typeof StepListSchema>

export const LegSchema = v.pipe(
  v.object({
    Distance: v.intersect([
      LegDistanceDoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The distance between the leg's <code>StartPosition</code> and <code>EndPosition</code> along a calculated route. </p> <ul> <li> <p>The default measurement is <code>Kilometers</code> unless the request specifies a <code>DistanceUnit</code> of <code>Miles</code>.</p> </li> </ul>",
        ),
      ),
    ]),
    DurationSeconds: v.intersect([
      LegDurationSecondsDoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          "The estimated travel time between the leg's <code>StartPosition</code> and <code>EndPosition</code>. The travel mode and departure time that you specify in the request determines the calculated time.",
        ),
      ),
    ]),
    EndPosition: v.intersect([
      PositionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The terminating position of the leg. Follows the format <code>[longitude,latitude]</code>.</p> <note> <p>If the <code>EndPosition</code> isn\'t located on a road, it\'s <a href="https://docs.aws.amazon.com/location/latest/developerguide/nap-to-nearby-road.html">snapped to a nearby road</a>. </p> </note>',
        ),
      ),
    ]),
    Geometry: v.optional(
      v.intersect([
        LegGeometrySchema,
        v.pipe(
          v.any(),
          v.description("Contains the calculated route's path as a linestring geometry."),
        ),
      ]),
    ),
    StartPosition: v.intersect([
      PositionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The starting position of the leg. Follows the format <code>[longitude,latitude]</code>.</p> <note> <p>If the <code>StartPosition</code> isn\'t located on a road, it\'s <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">snapped to a nearby road</a>. </p> </note>',
        ),
      ),
    ]),
    Steps: v.intersect([
      StepListSchema,
      v.pipe(
        v.any(),
        v.description(
          "Contains a list of steps, which represent subsections of a leg. Each step provides instructions for how to move to the next step in the leg such as the step's start position, end position, travel distance, travel duration, and geometry offset.",
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Contains the calculated route\'s details for each path between a pair of positions. The number of legs returned corresponds to one fewer than the total number of positions in the request. </p> <p>For example, a route with a departure position and destination position returns one leg with the positions <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">snapped to a nearby road</a>:</p> <ul> <li> <p>The <code>StartPosition</code> is the departure position.</p> </li> <li> <p>The <code>EndPosition</code> is the destination position.</p> </li> </ul> <p>A route with a waypoint between the departure and destination position returns two legs with the positions snapped to a nearby road:</p> <ul> <li> <p>Leg 1: The <code>StartPosition</code> is the departure position . The <code>EndPosition</code> is the waypoint positon.</p> </li> <li> <p>Leg 2: The <code>StartPosition</code> is the waypoint position. The <code>EndPosition</code> is the destination position.</p> </li> </ul>',
  ),
)

export type Leg = v.InferOutput<typeof LegSchema>

export const LegListSchema = v.array(LegSchema)

export type LegList = v.InferOutput<typeof LegListSchema>

export const CalculateRouteSummaryDistanceDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type CalculateRouteSummaryDistanceDouble = v.InferOutput<
  typeof CalculateRouteSummaryDistanceDoubleSchema
>

export const DistanceUnitSchema = v.picklist(['Kilometers', 'Miles'])

export type DistanceUnit = v.InferOutput<typeof DistanceUnitSchema>

export const CalculateRouteSummaryDurationSecondsDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type CalculateRouteSummaryDurationSecondsDouble = v.InferOutput<
  typeof CalculateRouteSummaryDurationSecondsDoubleSchema
>

export const BoundingBoxSchema = v.pipe(v.array(DoubleSchema), v.length(4))

export type BoundingBox = v.InferOutput<typeof BoundingBoxSchema>

export const CalculateRouteSummarySchema = v.pipe(
  v.object({
    DataSource: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The data provider of traffic and road network data used to calculate the route. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
        ),
      ),
    ]),
    Distance: v.intersect([
      CalculateRouteSummaryDistanceDoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The total distance covered by the route. The sum of the distance travelled between every stop on the route.</p> <note> <p>If Esri is the data source for the route calculator, the route distance can’t be greater than 400 km. If the route exceeds 400 km, the response is a <code>400 RoutesValidationException</code> error.</p> </note>',
        ),
      ),
    ]),
    DistanceUnit: v.intersect([
      DistanceUnitSchema,
      v.pipe(v.any(), v.description('The unit of measurement for route distances.')),
    ]),
    DurationSeconds: v.intersect([
      CalculateRouteSummaryDurationSecondsDoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total travel time for the route measured in seconds. The sum of the travel time between every stop on the route.',
        ),
      ),
    ]),
    RouteBBox: v.intersect([
      BoundingBoxSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a geographical box surrounding a route. Used to zoom into a route when displaying it in a map. For example, <code>[min x, min y, max x, max y]</code>.</p> <p>The first 2 <code>bbox</code> parameters describe the lower southwest corner: </p> <ul> <li> <p>The first <code>bbox</code> position is the X coordinate or longitude of the lower southwest corner. </p> </li> <li> <p>The second <code>bbox</code> position is the Y coordinate or latitude of the lower southwest corner. </p> </li> </ul> <p>The next 2 <code>bbox</code> parameters describe the upper northeast corner: </p> <ul> <li> <p>The third <code>bbox</code> position is the X coordinate, or longitude of the upper northeast corner. </p> </li> <li> <p>The fourth <code>bbox</code> position is the Y coordinate, or latitude of the upper northeast corner. </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('A summary of the calculated route.'),
)

export type CalculateRouteSummary = v.InferOutput<typeof CalculateRouteSummarySchema>

export const CalculateRouteResponseSchema = v.pipe(
  v.object({
    Legs: v.intersect([
      LegListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Contains details about each path between a pair of positions included along a route such as: <code>StartPosition</code>, <code>EndPosition</code>, <code>Distance</code>, <code>DurationSeconds</code>, <code>Geometry</code>, and <code>Steps</code>. The number of legs returned corresponds to one fewer than the total number of positions in the request. </p> <p>For example, a route with a departure position and destination position returns one leg with the positions <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">snapped to a nearby road</a>:</p> <ul> <li> <p>The <code>StartPosition</code> is the departure position.</p> </li> <li> <p>The <code>EndPosition</code> is the destination position.</p> </li> </ul> <p>A route with a waypoint between the departure and destination position returns two legs with the positions snapped to a nearby road:</p> <ul> <li> <p>Leg 1: The <code>StartPosition</code> is the departure position . The <code>EndPosition</code> is the waypoint positon.</p> </li> <li> <p>Leg 2: The <code>StartPosition</code> is the waypoint position. The <code>EndPosition</code> is the destination position.</p> </li> </ul>',
        ),
      ),
    ]),
    Summary: v.intersect([
      CalculateRouteSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains information about the whole route, such as: <code>RouteBBox</code>, <code>DataSource</code>, <code>Distance</code>, <code>DistanceUnit</code>, and <code>DurationSeconds</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Returns the result of the route calculation. Metadata includes legs and route summary.',
  ),
)

export type CalculateRouteResponse = v.InferOutput<typeof CalculateRouteResponseSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const TruckDimensionsHeightDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type TruckDimensionsHeightDouble = v.InferOutput<typeof TruckDimensionsHeightDoubleSchema>

export const TruckDimensionsLengthDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type TruckDimensionsLengthDouble = v.InferOutput<typeof TruckDimensionsLengthDoubleSchema>

export const DimensionUnitSchema = v.picklist(['Meters', 'Feet'])

export type DimensionUnit = v.InferOutput<typeof DimensionUnitSchema>

export const TruckDimensionsWidthDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type TruckDimensionsWidthDouble = v.InferOutput<typeof TruckDimensionsWidthDoubleSchema>

export const TruckDimensionsSchema = v.pipe(
  v.partial(
    v.object({
      Height: v.intersect([
        TruckDimensionsHeightDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The height of the truck.</p> <ul> <li> <p>For example, <code>4.5</code>.</p> </li> </ul> <note> <p> For routes calculated with a HERE resource, this value must be between 0 and 50 meters. </p> </note>',
          ),
        ),
      ]),
      Length: v.intersect([
        TruckDimensionsLengthDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The length of the truck.</p> <ul> <li> <p>For example, <code>15.5</code>.</p> </li> </ul> <note> <p> For routes calculated with a HERE resource, this value must be between 0 and 300 meters. </p> </note>',
          ),
        ),
      ]),
      Unit: v.intersect([
        DimensionUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Specifies the unit of measurement for the truck dimensions.</p> <p>Default Value: <code>Meters</code> </p>',
          ),
        ),
      ]),
      Width: v.intersect([
        TruckDimensionsWidthDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The width of the truck.</p> <ul> <li> <p>For example, <code>4.5</code>.</p> </li> </ul> <note> <p> For routes calculated with a HERE resource, this value must be between 0 and 50 meters. </p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Contains details about the truck dimensions in the unit of measurement that you specify. Used to filter out roads that can't support or allow the specified dimensions for requests that specify <code>TravelMode</code> as <code>Truck</code>.",
  ),
)

export type TruckDimensions = v.InferOutput<typeof TruckDimensionsSchema>

export const TruckWeightTotalDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type TruckWeightTotalDouble = v.InferOutput<typeof TruckWeightTotalDoubleSchema>

export const VehicleWeightUnitSchema = v.picklist(['Kilograms', 'Pounds'])

export type VehicleWeightUnit = v.InferOutput<typeof VehicleWeightUnitSchema>

export const TruckWeightSchema = v.pipe(
  v.partial(
    v.object({
      Total: v.intersect([
        TruckWeightTotalDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The total weight of the truck. </p> <ul> <li> <p>For example, <code>3500</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      Unit: v.intersect([
        VehicleWeightUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unit of measurement to use for the truck weight.</p> <p>Default Value: <code>Kilograms</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Contains details about the truck's weight specifications. Used to avoid roads that can't support or allow the total weight for requests that specify <code>TravelMode</code> as <code>Truck</code>.",
  ),
)

export type TruckWeight = v.InferOutput<typeof TruckWeightSchema>

export const RouteMatrixEntryDistanceDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type RouteMatrixEntryDistanceDouble = v.InferOutput<
  typeof RouteMatrixEntryDistanceDoubleSchema
>

export const RouteMatrixEntryDurationSecondsDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type RouteMatrixEntryDurationSecondsDouble = v.InferOutput<
  typeof RouteMatrixEntryDurationSecondsDoubleSchema
>

export const RouteMatrixErrorCodeSchema = v.picklist([
  'RouteNotFound',
  'RouteTooLong',
  'PositionsNotFound',
  'DestinationPositionNotFound',
  'DeparturePositionNotFound',
  'OtherValidationError',
])

export type RouteMatrixErrorCode = v.InferOutput<typeof RouteMatrixErrorCodeSchema>

export const RouteMatrixEntryErrorSchema = v.pipe(
  v.object({
    Code: v.intersect([
      RouteMatrixErrorCodeSchema,
      v.pipe(v.any(), v.description('The type of error which occurred for the route calculation.')),
    ]),
    Message: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A message about the error that occurred for the route calculation.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>An error corresponding to the calculation of a route between the <code>DeparturePosition</code> and <code>DestinationPosition</code>.</p> <p>The error code can be one of the following:</p> <ul> <li> <p> <code>RouteNotFound</code> - Unable to find a valid route with the given parameters.</p> </li> </ul> <ul> <li> <p> <code>RouteTooLong</code> - Route calculation went beyond the maximum size of a route and was terminated before completion.</p> </li> </ul> <ul> <li> <p> <code>PositionsNotFound</code> - One or more of the input positions were not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>DestinationPositionNotFound</code> - The destination position was not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>DeparturePositionNotFound</code> - The departure position was not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>OtherValidationError</code> - The given inputs were not valid or a route was not found. More information is given in the error <code>Message</code> </p> </li> </ul>',
  ),
)

export type RouteMatrixEntryError = v.InferOutput<typeof RouteMatrixEntryErrorSchema>

export const RouteMatrixEntrySchema = v.pipe(
  v.partial(
    v.object({
      Distance: v.intersect([
        RouteMatrixEntryDistanceDoubleSchema,
        v.pipe(v.any(), v.description('The total distance of travel for the route.')),
      ]),
      DurationSeconds: v.intersect([
        RouteMatrixEntryDurationSecondsDoubleSchema,
        v.pipe(v.any(), v.description('The expected duration of travel for the route.')),
      ]),
      Error: v.intersect([
        RouteMatrixEntryErrorSchema,
        v.pipe(
          v.any(),
          v.description(
            'An error corresponding to the calculation of a route between the <code>DeparturePosition</code> and <code>DestinationPosition</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result for the calculated route of one <code>DeparturePosition</code> <code>DestinationPosition</code> pair.',
  ),
)

export type RouteMatrixEntry = v.InferOutput<typeof RouteMatrixEntrySchema>

export const RouteMatrixRowSchema = v.array(RouteMatrixEntrySchema)

export type RouteMatrixRow = v.InferOutput<typeof RouteMatrixRowSchema>

export const RouteMatrixSchema = v.array(RouteMatrixRowSchema)

export type RouteMatrix = v.InferOutput<typeof RouteMatrixSchema>

export const CalculateRouteMatrixResponseSnappedDeparturePositionsListSchema = v.pipe(
  v.array(PositionSchema),
  v.minLength(1),
  v.maxLength(350),
)

export type CalculateRouteMatrixResponseSnappedDeparturePositionsList = v.InferOutput<
  typeof CalculateRouteMatrixResponseSnappedDeparturePositionsListSchema
>

export const CalculateRouteMatrixResponseSnappedDestinationPositionsListSchema = v.pipe(
  v.array(PositionSchema),
  v.minLength(1),
  v.maxLength(350),
)

export type CalculateRouteMatrixResponseSnappedDestinationPositionsList = v.InferOutput<
  typeof CalculateRouteMatrixResponseSnappedDestinationPositionsListSchema
>

export const CalculateRouteMatrixSummaryErrorCountIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(160000),
)

export type CalculateRouteMatrixSummaryErrorCountInteger = v.InferOutput<
  typeof CalculateRouteMatrixSummaryErrorCountIntegerSchema
>

export const CalculateRouteMatrixSummaryRouteCountIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(160000),
)

export type CalculateRouteMatrixSummaryRouteCountInteger = v.InferOutput<
  typeof CalculateRouteMatrixSummaryRouteCountIntegerSchema
>

export const CalculateRouteMatrixSummarySchema = v.pipe(
  v.object({
    DataSource: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The data provider of traffic and road network data used to calculate the routes. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
        ),
      ),
    ]),
    DistanceUnit: v.intersect([
      DistanceUnitSchema,
      v.pipe(v.any(), v.description('The unit of measurement for route distances.')),
    ]),
    ErrorCount: v.intersect([
      CalculateRouteMatrixSummaryErrorCountIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The count of error results in the route matrix. If this number is 0, all routes were calculated successfully.',
        ),
      ),
    ]),
    RouteCount: v.intersect([
      CalculateRouteMatrixSummaryRouteCountIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The count of cells in the route matrix. Equal to the number of <code>DeparturePositions</code> multiplied by the number of <code>DestinationPositions</code>.',
        ),
      ),
    ]),
  }),
  v.description('A summary of the calculated route matrix.'),
)

export type CalculateRouteMatrixSummary = v.InferOutput<typeof CalculateRouteMatrixSummarySchema>

export const CalculateRouteMatrixResponseSchema = v.pipe(
  v.object({
    RouteMatrix: v.intersect([
      RouteMatrixSchema,
      v.pipe(
        v.any(),
        v.description(
          'The calculated route matrix containing the results for all pairs of <code>DeparturePositions</code> to <code>DestinationPositions</code>. Each row corresponds to one entry in <code>DeparturePositions</code>. Each entry in the row corresponds to the route from that entry in <code>DeparturePositions</code> to an entry in <code>DestinationPositions</code>. ',
        ),
      ),
    ]),
    SnappedDeparturePositions: v.optional(
      v.intersect([
        CalculateRouteMatrixResponseSnappedDeparturePositionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For routes calculated using an Esri route calculator resource, departure positions are snapped to the closest road. For Esri route calculator resources, this returns the list of departure/origin positions used for calculation of the <code>RouteMatrix</code>.',
          ),
        ),
      ]),
    ),
    SnappedDestinationPositions: v.optional(
      v.intersect([
        CalculateRouteMatrixResponseSnappedDestinationPositionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of destination positions for the route matrix used for calculation of the <code>RouteMatrix</code>.',
          ),
        ),
      ]),
    ),
    Summary: v.intersect([
      CalculateRouteMatrixSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains information about the route matrix, <code>DataSource</code>, <code>DistanceUnit</code>, <code>RouteCount</code> and <code>ErrorCount</code>.',
        ),
      ),
    ]),
  }),
  v.description('Returns the result of the route matrix calculation.'),
)

export type CalculateRouteMatrixResponse = v.InferOutput<typeof CalculateRouteMatrixResponseSchema>

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/),
  v.minCodePoints(0),
  v.maxCodePoints(1600),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const ResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/^[-._\w]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const CreateGeofenceCollectionResponseSchema = v.object({
  CollectionArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the geofence collection resource. Used when you need to specify a resource across all Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollection</code> </p> </li> </ul>',
      ),
    ),
  ]),
  CollectionName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name for the geofence collection.')),
  ]),
  CreateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the geofence collection was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      ),
    ),
  ]),
})

export type CreateGeofenceCollectionResponse = v.InferOutput<
  typeof CreateGeofenceCollectionResponseSchema
>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9 _=@:.+-\/]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const ApiKeySchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const CreateKeyResponseSchema = v.object({
  CreateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the API key resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
  Key: v.intersect([
    ApiKeySchema,
    v.pipe(
      v.any(),
      v.description(
        'The key value/string of an API key. This value is used when making API calls to authorize the call. For example, see <a href="https://docs.aws.amazon.com/location/latest/APIReference/API_GetMapGlyphs.html">GetMapGlyphs</a>.',
      ),
    ),
  ]),
  KeyArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the API key resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:key/ExampleKey</code> </p> </li> </ul>',
      ),
    ),
  ]),
  KeyName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the API key resource.')),
  ]),
})

export type CreateKeyResponse = v.InferOutput<typeof CreateKeyResponseSchema>

export const ApiKeyActionSchema = v.pipe(v.string(), v.regex(/^geo:GetMap\*$/))

export type ApiKeyAction = v.InferOutput<typeof ApiKeyActionSchema>

export const ApiKeyRestrictionsAllowActionsListSchema = v.pipe(
  v.array(ApiKeyActionSchema),
  v.length(1),
)

export type ApiKeyRestrictionsAllowActionsList = v.InferOutput<
  typeof ApiKeyRestrictionsAllowActionsListSchema
>

export const RefererPatternSchema = v.pipe(
  v.string(),
  v.regex(/^([$\-._+!*\u0060(),;\/?:@=&\w]|%([0-9a-fA-F?]{2}|[0-9a-fA-F?]?[*]))+$/),
  v.minCodePoints(0),
  v.maxCodePoints(253),
)

export type RefererPattern = v.InferOutput<typeof RefererPatternSchema>

export const ApiKeyRestrictionsAllowReferersListSchema = v.pipe(
  v.array(RefererPatternSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type ApiKeyRestrictionsAllowReferersList = v.InferOutput<
  typeof ApiKeyRestrictionsAllowReferersListSchema
>

export const GeoArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn(:[a-z0-9]+([.-][a-z0-9]+)*):geo(:([a-z0-9]+([.-][a-z0-9]+)*))(:[0-9]+):((\*)|([-a-z]+[\/][*-._\w]+))$/,
  ),
  v.minCodePoints(0),
  v.maxCodePoints(1600),
)

export type GeoArn = v.InferOutput<typeof GeoArnSchema>

export const ApiKeyRestrictionsAllowResourcesListSchema = v.pipe(
  v.array(GeoArnSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type ApiKeyRestrictionsAllowResourcesList = v.InferOutput<
  typeof ApiKeyRestrictionsAllowResourcesListSchema
>

export const CreateMapResponseSchema = v.object({
  CreateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the map resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      ),
    ),
  ]),
  MapArn: v.intersect([
    GeoArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the map resource. Used to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:map/ExampleMap</code> </p> </li> </ul>',
      ),
    ),
  ]),
  MapName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the map resource.')),
  ]),
})

export type CreateMapResponse = v.InferOutput<typeof CreateMapResponseSchema>

export const MapStyleSchema = v.pipe(
  v.string(),
  v.regex(/^[-._\w]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type MapStyle = v.InferOutput<typeof MapStyleSchema>

export const CreatePlaceIndexResponseSchema = v.object({
  CreateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the place index resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
  IndexArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the place index resource. Used to specify a resource across Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:place-index/ExamplePlaceIndex</code> </p> </li> </ul>',
      ),
    ),
  ]),
  IndexName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name for the place index resource.')),
  ]),
})

export type CreatePlaceIndexResponse = v.InferOutput<typeof CreatePlaceIndexResponseSchema>

export const IntendedUseSchema = v.picklist(['SingleUse', 'Storage'])

export type IntendedUse = v.InferOutput<typeof IntendedUseSchema>

export const CreateRouteCalculatorResponseSchema = v.object({
  CalculatorArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the route calculator resource. Use the ARN when you specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:route-calculator/ExampleCalculator</code> </p> </li> </ul>',
      ),
    ),
  ]),
  CalculatorName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the route calculator resource. </p> <ul> <li> <p>For example, <code>ExampleRouteCalculator</code>.</p> </li> </ul>',
      ),
    ),
  ]),
  CreateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The timestamp when the route calculator resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      ),
    ),
  ]),
})

export type CreateRouteCalculatorResponse = v.InferOutput<
  typeof CreateRouteCalculatorResponseSchema
>

export const CreateTrackerResponseSchema = v.object({
  CreateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the tracker resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
  TrackerArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:tracker/ExampleTracker</code> </p> </li> </ul>',
      ),
    ),
  ]),
  TrackerName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the tracker resource.')),
  ]),
})

export type CreateTrackerResponse = v.InferOutput<typeof CreateTrackerResponseSchema>

export const DeleteGeofenceCollectionResponseSchema = v.partial(v.object({}))

export type DeleteGeofenceCollectionResponse = v.InferOutput<
  typeof DeleteGeofenceCollectionResponseSchema
>

export const DeleteKeyResponseSchema = v.partial(v.object({}))

export type DeleteKeyResponse = v.InferOutput<typeof DeleteKeyResponseSchema>

export const DeleteMapResponseSchema = v.partial(v.object({}))

export type DeleteMapResponse = v.InferOutput<typeof DeleteMapResponseSchema>

export const DeletePlaceIndexResponseSchema = v.partial(v.object({}))

export type DeletePlaceIndexResponse = v.InferOutput<typeof DeletePlaceIndexResponseSchema>

export const DeleteRouteCalculatorResponseSchema = v.partial(v.object({}))

export type DeleteRouteCalculatorResponse = v.InferOutput<
  typeof DeleteRouteCalculatorResponseSchema
>

export const DeleteTrackerResponseSchema = v.partial(v.object({}))

export type DeleteTrackerResponse = v.InferOutput<typeof DeleteTrackerResponseSchema>

export const ResourceDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(1000),
)

export type ResourceDescription = v.InferOutput<typeof ResourceDescriptionSchema>

export const KmsKeyIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type KmsKeyId = v.InferOutput<typeof KmsKeyIdSchema>

export const PricingPlanSchema = v.picklist([
  'RequestBasedUsage',
  'MobileAssetTracking',
  'MobileAssetManagement',
])

export type PricingPlan = v.InferOutput<typeof PricingPlanSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const DescribeGeofenceCollectionResponseSchema = v.object({
  CollectionArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the geofence collection resource. Used when you need to specify a resource across all Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollection</code> </p> </li> </ul>',
      ),
    ),
  ]),
  CollectionName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the geofence collection.')),
  ]),
  CreateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the geofence resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      ),
    ),
  ]),
  Description: v.intersect([
    ResourceDescriptionSchema,
    v.pipe(v.any(), v.description('The optional description for the geofence collection.')),
  ]),
  KmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a> assigned to the Amazon Location resource',
        ),
      ),
    ]),
  ),
  PricingPlan: v.optional(
    v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  PricingPlanDataSource: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('No longer used. Always returns an empty string.Deprecated. Unused.'),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('Displays the key, value pairs of tags associated with this resource.'),
      ),
    ]),
  ),
  UpdateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the geofence collection was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      ),
    ),
  ]),
})

export type DescribeGeofenceCollectionResponse = v.InferOutput<
  typeof DescribeGeofenceCollectionResponseSchema
>

export const ApiKeyRestrictionsSchema = v.pipe(
  v.object({
    AllowActions: v.intersect([
      ApiKeyRestrictionsAllowActionsListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of allowed actions that an API key resource grants permissions to perform</p> <note> <p>Currently, the only valid action is <code>geo:GetMap*</code> as an input to the list. For example, <code>["geo:GetMap*"]</code> is valid but <code>["geo:GetMapTile"]</code> is not.</p> </note>',
        ),
      ),
    ]),
    AllowReferers: v.optional(
      v.intersect([
        ApiKeyRestrictionsAllowReferersListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of allowed HTTP referers for which requests must originate from. Requests using this API key from other domains will not be allowed.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9) or any symbols in this list <code>$\\-._+!*`(),;/?:@=&amp;</code> </p> </li> <li> <p>May contain a percent (%) if followed by 2 hexadecimal digits (A-F, a-f, 0-9); this is used for URL encoding purposes.</p> </li> <li> <p>May contain wildcard characters question mark (?) and asterisk (*).</p> <p>Question mark (?) will replace any single character (including hexadecimal digits).</p> <p>Asterisk (*) will replace any multiple characters (including multiple hexadecimal digits).</p> </li> <li> <p>No spaces allowed. For example, <code>https://example.com</code>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    AllowResources: v.intersect([
      ApiKeyRestrictionsAllowResourcesListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of allowed resource ARNs that a API key bearer can perform actions on</p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p> <note> <p>In this preview, you can allow only map resources.</p> </note> <p>Requirements:</p> <ul> <li> <p>Must be prefixed with <code>arn</code>.</p> </li> <li> <p> <code>partition</code> and <code>service</code> must not be empty and should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>region</code> and <code>account-id</code> can be empty or should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>resource-id</code> can begin with any character except for forward slash (/) and contain any characters after, including forward slashes to form a path.</p> <p> <code>resource-id</code> can also include wildcard characters, denoted by an asterisk (*).</p> </li> <li> <p> <code>arn</code>, <code>partition</code>, <code>service</code>, <code>region</code>, <code>account-id</code> and <code>resource-id</code> must be delimited by a colon (:).</p> </li> <li> <p>No spaces allowed. For example, <code>arn:aws:geo:region:<i>account-id</i>:map/ExampleMap*</code>.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
  ),
)

export type ApiKeyRestrictions = v.InferOutput<typeof ApiKeyRestrictionsSchema>

export const DescribeKeyResponseSchema = v.object({
  CreateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the API key resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('The optional description for the API key resource.')),
    ]),
  ),
  ExpireTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
  Key: v.intersect([
    ApiKeySchema,
    v.pipe(v.any(), v.description('The key value/string of an API key.')),
  ]),
  KeyArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the API key resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:key/ExampleKey</code> </p> </li> </ul>',
      ),
    ),
  ]),
  KeyName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the API key resource.')),
  ]),
  Restrictions: ApiKeyRestrictionsSchema,
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Tags associated with the API key resource.')),
    ]),
  ),
  UpdateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the API key resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
})

export type DescribeKeyResponse = v.InferOutput<typeof DescribeKeyResponseSchema>

export const MapConfigurationSchema = v.pipe(
  v.object({
    Style: v.intersect([
      MapStyleSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the map style selected from an available data provider.</p> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri map styles</a>:</p> <ul> <li> <p> <code>VectorEsriDarkGrayCanvas</code> – The Esri Dark Gray Canvas map style. A vector basemap with a dark gray, neutral background with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>RasterEsriImagery</code> – The Esri Imagery map style. A raster basemap that provides one meter or better satellite and aerial imagery in many parts of the world and lower resolution satellite imagery worldwide. </p> </li> <li> <p> <code>VectorEsriLightGrayCanvas</code> – The Esri Light Gray Canvas map style, which provides a detailed vector basemap with a light gray, neutral background style with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>VectorEsriTopographic</code> – The Esri Light map style, which provides a detailed vector basemap with a classic Esri map style.</p> </li> <li> <p> <code>VectorEsriStreets</code> – The Esri World Streets map style, which provides a detailed vector basemap for the world symbolized with a classic Esri street map style. The vector tile layer is similar in content and style to the World Street Map raster map.</p> </li> <li> <p> <code>VectorEsriNavigation</code> – The Esri World Navigation map style, which provides a detailed basemap for the world symbolized with a custom navigation map style that\'s designed for use during the day in mobile devices.</p> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies map styles</a>:</p> <ul> <li> <p> <code>VectorHereContrast</code> – The HERE Contrast (Berlin) map style is a high contrast detailed base map of the world that blends 3D and 2D rendering.</p> <note> <p>The <code>VectorHereContrast</code> style has been renamed from <code>VectorHereBerlin</code>. <code>VectorHereBerlin</code> has been deprecated, but will continue to work in applications that use it.</p> </note> </li> <li> <p> <code>VectorHereExplore</code> – A default HERE map style containing a neutral, global map and its features including roads, buildings, landmarks, and water features. It also now includes a fully designed map of Japan.</p> </li> <li> <p> <code>VectorHereExploreTruck</code> – A global map containing truck restrictions and attributes (e.g. width / height / HAZMAT) symbolized with highlighted segments and icons on top of HERE Explore to support use cases within transport and logistics.</p> </li> <li> <p> <code>RasterHereExploreSatellite</code> – A global map containing high resolution satellite imagery.</p> </li> <li> <p> <code>HybridHereExploreSatellite</code> – A global map displaying the road network, street names, and city labels over satellite imagery. This style will automatically retrieve both raster and vector tiles, and your charges will be based on total tiles retrieved.</p> <note> <p>Hybrid styles use both vector and raster tiles when rendering the map that you see. This means that more tiles are retrieved than when using either vector or raster tiles alone. Your charges will include all tiles retrieved.</p> </note> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps map styles</a>:</p> <ul> <li> <p> <code>VectorGrabStandardLight</code> – The Grab Standard Light map style provides a basemap with detailed land use coloring, area names, roads, landmarks, and points of interest covering Southeast Asia.</p> </li> <li> <p> <code>VectorGrabStandardDark</code> – The Grab Standard Dark map style provides a dark variation of the standard basemap covering Southeast Asia.</p> </li> </ul> <note> <p>Grab provides maps only for countries in Southeast Asia, and is only available in the Asia Pacific (Singapore) Region (<code>ap-southeast-1</code>). For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and area covered</a>.</p> </note> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/open-data.html">Open Data map styles</a>:</p> <ul> <li> <p> <code>VectorOpenDataStandardLight</code> – The Open Data Standard Light map style provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataStandardDark</code> – Open Data Standard Dark is a dark-themed map style that provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataVisualizationLight</code> – The Open Data Visualization Light map style is a light-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> <li> <p> <code>VectorOpenDataVisualizationDark</code> – The Open Data Visualization Dark map style is a dark-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('Specifies the map tile style selected from an available provider.'),
)

export type MapConfiguration = v.InferOutput<typeof MapConfigurationSchema>

export const DescribeMapResponseSchema = v.object({
  Configuration: v.intersect([
    MapConfigurationSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the map tile style selected from a partner data provider.'),
    ),
  ]),
  CreateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the map resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      ),
    ),
  ]),
  DataSource: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Specifies the data provider for the associated map tiles.')),
  ]),
  Description: v.intersect([
    ResourceDescriptionSchema,
    v.pipe(v.any(), v.description('The optional description for the map resource.')),
  ]),
  MapArn: v.intersect([
    GeoArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the map resource. Used to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:map/ExampleMap</code> </p> </li> </ul>',
      ),
    ),
  ]),
  MapName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The map style selected from an available provider.')),
  ]),
  PricingPlan: v.optional(
    v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Tags associated with the map resource.')),
    ]),
  ),
  UpdateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the map resource was last update in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      ),
    ),
  ]),
})

export type DescribeMapResponse = v.InferOutput<typeof DescribeMapResponseSchema>

export const DataSourceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      IntendedUse: v.intersect([
        IntendedUseSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies how the results of an operation will be stored by the caller. </p> <p>Valid values include:</p> <ul> <li> <p> <code>SingleUse</code> specifies that the results won't be stored. </p> </li> <li> <p> <code>Storage</code> specifies that the result can be cached or stored in a database.</p> </li> </ul> <p>Default value: <code>SingleUse</code> </p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Specifies the data storage option chosen for requesting Places.</p> <important> <p>When using Amazon Location Places:</p> <ul> <li> <p>If using HERE Technologies as a data provider, you can\'t store results for locations in Japan by setting <code>IntendedUse</code> to <code>Storage</code>. parameter.</p> </li> <li> <p>Under the <code>MobileAssetTracking</code> or <code>MobilAssetManagement</code> pricing plan, you can\'t store results from your place index resources by setting <code>IntendedUse</code> to <code>Storage</code>. This returns a validation exception error.</p> </li> </ul> <p>For more information, see the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a> for Amazon Location Service.</p> </important>',
  ),
)

export type DataSourceConfiguration = v.InferOutput<typeof DataSourceConfigurationSchema>

export const DescribePlaceIndexResponseSchema = v.object({
  CreateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the place index resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
  DataSource: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The data provider of geospatial data. Values can be one of the following:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
      ),
    ),
  ]),
  DataSourceConfiguration: v.intersect([
    DataSourceConfigurationSchema,
    v.pipe(v.any(), v.description('The specified data storage option for requesting Places.')),
  ]),
  Description: v.intersect([
    ResourceDescriptionSchema,
    v.pipe(v.any(), v.description('The optional description for the place index resource.')),
  ]),
  IndexArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the place index resource. Used to specify a resource across Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:place-index/ExamplePlaceIndex</code> </p> </li> </ul>',
      ),
    ),
  ]),
  IndexName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the place index resource being described.')),
  ]),
  PricingPlan: v.optional(
    v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Tags associated with place index resource.')),
    ]),
  ),
  UpdateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the place index resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
})

export type DescribePlaceIndexResponse = v.InferOutput<typeof DescribePlaceIndexResponseSchema>

export const DescribeRouteCalculatorResponseSchema = v.object({
  CalculatorArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the Route calculator resource. Use the ARN when you specify a resource across Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:route-calculator/ExampleCalculator</code> </p> </li> </ul>',
      ),
    ),
  ]),
  CalculatorName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the route calculator resource being described.')),
  ]),
  CreateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The timestamp when the route calculator resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      ),
    ),
  ]),
  DataSource: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The data provider of traffic and road network data. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
      ),
    ),
  ]),
  Description: v.intersect([
    ResourceDescriptionSchema,
    v.pipe(v.any(), v.description('The optional description of the route calculator resource.')),
  ]),
  PricingPlan: v.optional(
    v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Tags associated with route calculator resource.')),
    ]),
  ),
  UpdateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The timestamp when the route calculator resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      ),
    ),
  ]),
})

export type DescribeRouteCalculatorResponse = v.InferOutput<
  typeof DescribeRouteCalculatorResponseSchema
>

export const PositionFilteringSchema = v.picklist(['TimeBased', 'DistanceBased', 'AccuracyBased'])

export type PositionFiltering = v.InferOutput<typeof PositionFilteringSchema>

export const DescribeTrackerResponseSchema = v.object({
  CreateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the tracker resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
  Description: v.intersect([
    ResourceDescriptionSchema,
    v.pipe(v.any(), v.description('The optional description for the tracker resource.')),
  ]),
  KmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a> assigned to the Amazon Location resource.',
        ),
      ),
    ]),
  ),
  PositionFiltering: v.optional(
    v.intersect([
      PositionFilteringSchema,
      v.pipe(v.any(), v.description('The position filtering method of the tracker resource.')),
    ]),
  ),
  PricingPlan: v.optional(
    v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  PricingPlanDataSource: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('No longer used. Always returns an empty string.Deprecated. Unused.'),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags associated with the tracker resource.')),
    ]),
  ),
  TrackerArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:tracker/ExampleTracker</code> </p> </li> </ul>',
      ),
    ),
  ]),
  TrackerName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the tracker resource.')),
  ]),
  UpdateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the tracker resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
})

export type DescribeTrackerResponse = v.InferOutput<typeof DescribeTrackerResponseSchema>

export const DisassociateTrackerConsumerResponseSchema = v.partial(v.object({}))

export type DisassociateTrackerConsumerResponse = v.InferOutput<
  typeof DisassociateTrackerConsumerResponseSchema
>

export const GetDevicePositionResponseSchema = v.object({
  Accuracy: v.optional(
    v.intersect([
      PositionalAccuracySchema,
      v.pipe(v.any(), v.description('The accuracy of the device position.')),
    ]),
  ),
  DeviceId: v.optional(
    v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The device whose position you retrieved.')),
    ]),
  ),
  Position: v.intersect([
    PositionSchema,
    v.pipe(v.any(), v.description('The last known device position.')),
  ]),
  PositionProperties: v.optional(
    v.intersect([
      PropertyMapSchema,
      v.pipe(v.any(), v.description('The properties associated with the position.')),
    ]),
  ),
  ReceivedTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the tracker resource received the device position in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601 </a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
  SampleTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601 </a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
})

export type GetDevicePositionResponse = v.InferOutput<typeof GetDevicePositionResponseSchema>

export const TokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))

export type Token = v.InferOutput<typeof TokenSchema>

export const GetDevicePositionHistoryResponseSchema = v.object({
  DevicePositions: v.intersect([
    DevicePositionListSchema,
    v.pipe(
      v.any(),
      v.description('Contains the position history details for the requested device.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results.',
        ),
      ),
    ]),
  ),
})

export type GetDevicePositionHistoryResponse = v.InferOutput<
  typeof GetDevicePositionHistoryResponseSchema
>

export const GetGeofenceResponseSchema = v.object({
  CreateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the geofence collection was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      ),
    ),
  ]),
  GeofenceId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The geofence identifier.'))]),
  Geometry: v.intersect([
    GeofenceGeometrySchema,
    v.pipe(
      v.any(),
      v.description('Contains the geofence geometry details describing a polygon or a circle.'),
    ),
  ]),
  Status: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Identifies the state of the geofence. A geofence will hold one of the following states:</p> <ul> <li> <p> <code>ACTIVE</code> — The geofence has been indexed by the system. </p> </li> <li> <p> <code>PENDING</code> — The geofence is being processed by the system.</p> </li> <li> <p> <code>FAILED</code> — The geofence failed to be indexed by the system.</p> </li> <li> <p> <code>DELETED</code> — The geofence has been deleted from the system index.</p> </li> <li> <p> <code>DELETING</code> — The geofence is being deleted from the system index.</p> </li> </ul>',
      ),
    ),
  ]),
  UpdateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the geofence collection was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      ),
    ),
  ]),
})

export type GetGeofenceResponse = v.InferOutput<typeof GetGeofenceResponseSchema>

export const BlobSchema = v.string()

export type Blob = v.InferOutput<typeof BlobSchema>

export const GetMapGlyphsResponseSchema = v.partial(
  v.object({
    Blob: v.intersect([BlobSchema, v.pipe(v.any(), v.description('The glyph, as binary blob.'))]),
  }),
)

export type GetMapGlyphsResponse = v.InferOutput<typeof GetMapGlyphsResponseSchema>

export const GetMapSpritesResponseSchema = v.partial(
  v.object({
    Blob: v.intersect([
      BlobSchema,
      v.pipe(v.any(), v.description('Contains the body of the sprite sheet or JSON offset ﬁle.')),
    ]),
  }),
)

export type GetMapSpritesResponse = v.InferOutput<typeof GetMapSpritesResponseSchema>

export const GetMapStyleDescriptorResponseSchema = v.partial(
  v.object({
    Blob: v.intersect([
      BlobSchema,
      v.pipe(v.any(), v.description('Contains the body of the style descriptor.')),
    ]),
  }),
)

export type GetMapStyleDescriptorResponse = v.InferOutput<
  typeof GetMapStyleDescriptorResponseSchema
>

export const GetMapTileResponseSchema = v.partial(
  v.object({
    Blob: v.intersect([
      BlobSchema,
      v.pipe(v.any(), v.description('Contains Mapbox Vector Tile (MVT) data.')),
    ]),
  }),
)

export type GetMapTileResponse = v.InferOutput<typeof GetMapTileResponseSchema>

export const PlaceGeometrySchema = v.pipe(
  v.partial(
    v.object({
      Point: v.intersect([
        PositionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A single point geometry specifies a location for a Place using <a href="https://gisgeography.com/wgs84-world-geodetic-system/">WGS 84</a> coordinates:</p> <ul> <li> <p> <i>x</i> — Specifies the x coordinate or longitude. </p> </li> <li> <p> <i>y</i> — Specifies the y coordinate or latitude. </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Places uses a point geometry to specify a location or a Place.'),
)

export type PlaceGeometry = v.InferOutput<typeof PlaceGeometrySchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const TimeZoneSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the time zone, following the <a href="https://www.iana.org/time-zones"> IANA time zone standard</a>. For example, <code>America/Los_Angeles</code>.',
        ),
      ),
    ]),
    Offset: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description("The time zone's offset, in seconds, from UTC.")),
      ]),
    ),
  }),
  v.description(
    'Information about a time zone. Includes the name of the time zone and the offset from UTC in seconds.',
  ),
)

export type TimeZone = v.InferOutput<typeof TimeZoneSchema>

export const PlaceSchema = v.pipe(
  v.object({
    AddressNumber: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The numerical portion of an address, such as a building number. '),
        ),
      ]),
    ),
    Country: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A country/region specified using <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country/region code. For example, <code>CAN</code>.',
          ),
        ),
      ]),
    ),
    Geometry: PlaceGeometrySchema,
    Interpolated: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> <code>True</code> if the result is interpolated from other known places.</p> <p> <code>False</code> if the Place is a known place.</p> <p>Not returned when the partner does not provide the information.</p> <p>For example, returns <code>False</code> for an address location that is found in the partner data, but returns <code>True</code> if an address does not exist in the partner data and its location is calculated by interpolating between other known addresses. </p>',
          ),
        ),
      ]),
    ),
    Label: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full name and address of the point of interest such as a city, region, or country. For example, <code>123 Any Street, Any Town, USA</code>.',
          ),
        ),
      ]),
    ),
    Municipality: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A name for a local area, such as a city or town name. For example, <code>Toronto</code>.',
          ),
        ),
      ]),
    ),
    Neighborhood: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of a community district. For example, <code>Downtown</code>.'),
        ),
      ]),
    ),
    PostalCode: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A group of numbers and letters in a country-specific format, which accompanies the address for the purpose of identifying a location. ',
          ),
        ),
      ]),
    ),
    Region: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A name for an area or geographical division, such as a province or state name. For example, <code>British Columbia</code>.',
          ),
        ),
      ]),
    ),
    Street: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name for a street or a road to identify a location. For example, <code>Main Street</code>.',
          ),
        ),
      ]),
    ),
    SubRegion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A county, or an area that's part of a larger region. For example, <code>Metro Vancouver</code>.",
          ),
        ),
      ]),
    ),
    TimeZone: v.optional(
      v.intersect([
        TimeZoneSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time zone in which the <code>Place</code> is located. Returned only when using HERE as the selected partner.',
          ),
        ),
      ]),
    ),
    UnitNumber: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For addresses with multiple units, the unit identifier. Can include numbers and letters, for example <code>3B</code> or <code>Unit 123</code>.</p> <note> <p>Returned only for a place index that uses Esri as a data provider. Is not returned for <code>SearchPlaceIndexForPosition</code>.</p> </note>',
          ),
        ),
      ]),
    ),
    UnitType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For addresses with a <code>UnitNumber</code>, the type of unit. For example, <code>Apartment</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains details about addresses or points of interest that match the search criteria.</p> <p>Not all details are included with all responses. Some details may only be returned by specific data partners.</p>',
  ),
)

export type Place = v.InferOutput<typeof PlaceSchema>

export const GetPlaceResponseSchema = v.object({
  Place: v.intersect([
    PlaceSchema,
    v.pipe(v.any(), v.description('Details about the result, such as its address and position.')),
  ]),
})

export type GetPlaceResponse = v.InferOutput<typeof GetPlaceResponseSchema>

export const ListDevicePositionsResponseEntrySchema = v.pipe(
  v.object({
    Accuracy: v.optional(
      v.intersect([
        PositionalAccuracySchema,
        v.pipe(v.any(), v.description('The accuracy of the device position.')),
      ]),
    ),
    DeviceId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The ID of the device for this position.')),
    ]),
    Position: v.intersect([
      PositionSchema,
      v.pipe(
        v.any(),
        v.description('The last known device position. Empty if no positions currently stored.'),
      ),
    ]),
    PositionProperties: v.optional(
      v.intersect([
        PropertyMapSchema,
        v.pipe(v.any(), v.description('The properties associated with the position.')),
      ]),
    ),
    SampleTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp at which the device position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
        ),
      ),
    ]),
  }),
  v.description('Contains the tracker resource details.'),
)

export type ListDevicePositionsResponseEntry = v.InferOutput<
  typeof ListDevicePositionsResponseEntrySchema
>

export const ListDevicePositionsResponseEntryListSchema = v.array(
  ListDevicePositionsResponseEntrySchema,
)

export type ListDevicePositionsResponseEntryList = v.InferOutput<
  typeof ListDevicePositionsResponseEntryListSchema
>

export const ListDevicePositionsResponseSchema = v.object({
  Entries: v.intersect([
    ListDevicePositionsResponseEntryListSchema,
    v.pipe(
      v.any(),
      v.description(
        "Contains details about each device's last known position. These details includes the device ID, the time when the position was sampled on the device, the time that the service received the update, and the most recent coordinates.",
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListDevicePositionsResponse = v.InferOutput<typeof ListDevicePositionsResponseSchema>

export const ListGeofenceCollectionsResponseEntrySchema = v.pipe(
  v.object({
    CollectionName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the geofence collection.')),
    ]),
    CreateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp for when the geofence collection was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        ),
      ),
    ]),
    Description: v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('The description for the geofence collection')),
    ]),
    PricingPlan: v.optional(
      v.intersect([
        PricingPlanSchema,
        v.pipe(
          v.any(),
          v.description(
            'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    PricingPlanDataSource: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('No longer used. Always returns an empty string.Deprecated. Unused.'),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    UpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a timestamp for when the resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        ),
      ),
    ]),
  }),
  v.description('Contains the geofence collection details.'),
)

export type ListGeofenceCollectionsResponseEntry = v.InferOutput<
  typeof ListGeofenceCollectionsResponseEntrySchema
>

export const ListGeofenceCollectionsResponseEntryListSchema = v.array(
  ListGeofenceCollectionsResponseEntrySchema,
)

export type ListGeofenceCollectionsResponseEntryList = v.InferOutput<
  typeof ListGeofenceCollectionsResponseEntryListSchema
>

export const ListGeofenceCollectionsResponseSchema = v.object({
  Entries: v.intersect([
    ListGeofenceCollectionsResponseEntryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Lists the geofence collections that exist in your Amazon Web Services account.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        ),
      ),
    ]),
  ),
})

export type ListGeofenceCollectionsResponse = v.InferOutput<
  typeof ListGeofenceCollectionsResponseSchema
>

export const ListGeofenceResponseEntrySchema = v.pipe(
  v.object({
    CreateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp for when the geofence was stored in a geofence collection in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        ),
      ),
    ]),
    GeofenceId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The geofence identifier.'))]),
    Geometry: v.intersect([
      GeofenceGeometrySchema,
      v.pipe(
        v.any(),
        v.description('Contains the geofence geometry details describing a polygon or a circle.'),
      ),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Identifies the state of the geofence. A geofence will hold one of the following states:</p> <ul> <li> <p> <code>ACTIVE</code> — The geofence has been indexed by the system. </p> </li> <li> <p> <code>PENDING</code> — The geofence is being processed by the system.</p> </li> <li> <p> <code>FAILED</code> — The geofence failed to be indexed by the system.</p> </li> <li> <p> <code>DELETED</code> — The geofence has been deleted from the system index.</p> </li> <li> <p> <code>DELETING</code> — The geofence is being deleted from the system index.</p> </li> </ul>',
        ),
      ),
    ]),
    UpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp for when the geofence was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        ),
      ),
    ]),
  }),
  v.description('Contains a list of geofences stored in a given geofence collection.'),
)

export type ListGeofenceResponseEntry = v.InferOutput<typeof ListGeofenceResponseEntrySchema>

export const ListGeofenceResponseEntryListSchema = v.array(ListGeofenceResponseEntrySchema)

export type ListGeofenceResponseEntryList = v.InferOutput<
  typeof ListGeofenceResponseEntryListSchema
>

export const ListGeofencesResponseSchema = v.object({
  Entries: v.intersect([
    ListGeofenceResponseEntryListSchema,
    v.pipe(
      v.any(),
      v.description('Contains a list of geofences stored in the geofence collection.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        ),
      ),
    ]),
  ),
})

export type ListGeofencesResponse = v.InferOutput<typeof ListGeofencesResponseSchema>

export const ListKeysResponseEntrySchema = v.pipe(
  v.object({
    CreateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp of when the API key was created, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        ResourceDescriptionSchema,
        v.pipe(v.any(), v.description('The optional description for the API key resource.')),
      ]),
    ),
    ExpireTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp for when the API key resource will expire, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
        ),
      ),
    ]),
    KeyName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the API key resource.')),
    ]),
    Restrictions: ApiKeyRestrictionsSchema,
    UpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp of when the API key was last updated, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
        ),
      ),
    ]),
  }),
  v.description('An API key resource listed in your Amazon Web Services account.'),
)

export type ListKeysResponseEntry = v.InferOutput<typeof ListKeysResponseEntrySchema>

export const ListKeysResponseEntryListSchema = v.array(ListKeysResponseEntrySchema)

export type ListKeysResponseEntryList = v.InferOutput<typeof ListKeysResponseEntryListSchema>

export const ListKeysResponseSchema = v.object({
  Entries: v.intersect([
    ListKeysResponseEntryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains API key resources in your Amazon Web Services account. Details include API key name, allowed referers and timestamp for when the API key will expire.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        ),
      ),
    ]),
  ),
})

export type ListKeysResponse = v.InferOutput<typeof ListKeysResponseSchema>

export const StatusSchema = v.picklist(['Active', 'Expired'])

export type Status = v.InferOutput<typeof StatusSchema>

export const ListMapsResponseEntrySchema = v.pipe(
  v.object({
    CreateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp for when the map resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
        ),
      ),
    ]),
    DataSource: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Specifies the data provider for the associated map tiles.')),
    ]),
    Description: v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('The description for the map resource.')),
    ]),
    MapName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the associated map resource.')),
    ]),
    PricingPlan: v.optional(
      v.intersect([
        PricingPlanSchema,
        v.pipe(
          v.any(),
          v.description(
            'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    UpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp for when the map resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains details of an existing map resource in your Amazon Web Services account.',
  ),
)

export type ListMapsResponseEntry = v.InferOutput<typeof ListMapsResponseEntrySchema>

export const ListMapsResponseEntryListSchema = v.array(ListMapsResponseEntrySchema)

export type ListMapsResponseEntryList = v.InferOutput<typeof ListMapsResponseEntryListSchema>

export const ListMapsResponseSchema = v.object({
  Entries: v.intersect([
    ListMapsResponseEntryListSchema,
    v.pipe(v.any(), v.description('Contains a list of maps in your Amazon Web Services account')),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        ),
      ),
    ]),
  ),
})

export type ListMapsResponse = v.InferOutput<typeof ListMapsResponseSchema>

export const ListPlaceIndexesResponseEntrySchema = v.pipe(
  v.object({
    CreateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp for when the place index resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        ),
      ),
    ]),
    DataSource: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The data provider of geospatial data. Values can be one of the following:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
        ),
      ),
    ]),
    Description: v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('The optional description for the place index resource.')),
    ]),
    IndexName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the place index resource.')),
    ]),
    PricingPlan: v.optional(
      v.intersect([
        PricingPlanSchema,
        v.pipe(
          v.any(),
          v.description(
            'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    UpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp for when the place index resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        ),
      ),
    ]),
  }),
  v.description('A place index resource listed in your Amazon Web Services account.'),
)

export type ListPlaceIndexesResponseEntry = v.InferOutput<
  typeof ListPlaceIndexesResponseEntrySchema
>

export const ListPlaceIndexesResponseEntryListSchema = v.array(ListPlaceIndexesResponseEntrySchema)

export type ListPlaceIndexesResponseEntryList = v.InferOutput<
  typeof ListPlaceIndexesResponseEntryListSchema
>

export const ListPlaceIndexesResponseSchema = v.object({
  Entries: v.intersect([
    ListPlaceIndexesResponseEntryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Lists the place index resources that exist in your Amazon Web Services account',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token indicating that there are additional pages available. You can use the token in a new request to fetch the next page of results.',
        ),
      ),
    ]),
  ),
})

export type ListPlaceIndexesResponse = v.InferOutput<typeof ListPlaceIndexesResponseSchema>

export const ListRouteCalculatorsResponseEntrySchema = v.pipe(
  v.object({
    CalculatorName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the route calculator resource.')),
    ]),
    CreateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The timestamp when the route calculator resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
        ),
      ),
    ]),
    DataSource: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The data provider of traffic and road network data. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
        ),
      ),
    ]),
    Description: v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('The optional description of the route calculator resource.')),
    ]),
    PricingPlan: v.optional(
      v.intersect([
        PricingPlanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    UpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The timestamp when the route calculator resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('A route calculator resource listed in your Amazon Web Services account.'),
)

export type ListRouteCalculatorsResponseEntry = v.InferOutput<
  typeof ListRouteCalculatorsResponseEntrySchema
>

export const ListRouteCalculatorsResponseEntryListSchema = v.array(
  ListRouteCalculatorsResponseEntrySchema,
)

export type ListRouteCalculatorsResponseEntryList = v.InferOutput<
  typeof ListRouteCalculatorsResponseEntryListSchema
>

export const ListRouteCalculatorsResponseSchema = v.object({
  Entries: v.intersect([
    ListRouteCalculatorsResponseEntryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Lists the route calculator resources that exist in your Amazon Web Services account',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token indicating there are additional pages available. You can use the token in a subsequent request to fetch the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListRouteCalculatorsResponse = v.InferOutput<typeof ListRouteCalculatorsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Tags that have been applied to the specified resource. Tags are mapped from the tag key to the tag value: <code>"TagKey" : "TagValue"</code>.</p> <ul> <li> <p>Format example: <code>{"tag1" : "value1", "tag2" : "value2"} </code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ArnListSchema = v.array(ArnSchema)

export type ArnList = v.InferOutput<typeof ArnListSchema>

export const ListTrackerConsumersResponseSchema = v.object({
  ConsumerArns: v.intersect([
    ArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains the list of geofence collection ARNs associated to the tracker resource.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        ),
      ),
    ]),
  ),
})

export type ListTrackerConsumersResponse = v.InferOutput<typeof ListTrackerConsumersResponseSchema>

export const ListTrackersResponseEntrySchema = v.pipe(
  v.object({
    CreateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp for when the tracker resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        ),
      ),
    ]),
    Description: v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('The description for the tracker resource.')),
    ]),
    PricingPlan: v.optional(
      v.intersect([
        PricingPlanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    PricingPlanDataSource: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('No longer used. Always returns an empty string.Deprecated. Unused.'),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    TrackerName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the tracker resource.')),
    ]),
    UpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        ),
      ),
    ]),
  }),
  v.description('Contains the tracker resource details.'),
)

export type ListTrackersResponseEntry = v.InferOutput<typeof ListTrackersResponseEntrySchema>

export const ListTrackersResponseEntryListSchema = v.array(ListTrackersResponseEntrySchema)

export type ListTrackersResponseEntryList = v.InferOutput<
  typeof ListTrackersResponseEntryListSchema
>

export const ListTrackersResponseSchema = v.object({
  Entries: v.intersect([
    ListTrackersResponseEntryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains tracker resources in your Amazon Web Services account. Details include tracker name, description and timestamps for when the tracker was created and last updated.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        ),
      ),
    ]),
  ),
})

export type ListTrackersResponse = v.InferOutput<typeof ListTrackersResponseSchema>

export const PutGeofenceResponseSchema = v.object({
  CreateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the geofence was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      ),
    ),
  ]),
  GeofenceId: v.intersect([
    IdSchema,
    v.pipe(v.any(), v.description('The geofence identifier entered in the request.')),
  ]),
  UpdateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the geofence was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      ),
    ),
  ]),
})

export type PutGeofenceResponse = v.InferOutput<typeof PutGeofenceResponseSchema>

export const SearchForPositionResultDistanceDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type SearchForPositionResultDistanceDouble = v.InferOutput<
  typeof SearchForPositionResultDistanceDoubleSchema
>

export const PlaceIdSchema = v.string()

export type PlaceId = v.InferOutput<typeof PlaceIdSchema>

export const SearchForPositionResultSchema = v.pipe(
  v.object({
    Distance: v.intersect([
      SearchForPositionResultDistanceDoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The distance in meters of a great-circle arc between the query position and the result.</p> <note> <p>A great-circle arc is the shortest path on a sphere, in this case the Earth. This returns the shortest distance between two locations.</p> </note>',
        ),
      ),
    ]),
    Place: v.intersect([
      PlaceSchema,
      v.pipe(
        v.any(),
        v.description('Details about the search result, such as its address and position.'),
      ),
    ]),
    PlaceId: v.optional(
      v.intersect([
        PlaceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier of the place. You can use this with the <code>GetPlace</code> operation to find the place again later.</p> <note> <p>For <code>SearchPlaceIndexForPosition</code> operations, the <code>PlaceId</code> is returned only by place indexes that use HERE or Grab as a data provider.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains a search result from a position search query that is run on a place index resource.',
  ),
)

export type SearchForPositionResult = v.InferOutput<typeof SearchForPositionResultSchema>

export const SearchForPositionResultListSchema = v.array(SearchForPositionResultSchema)

export type SearchForPositionResultList = v.InferOutput<typeof SearchForPositionResultListSchema>

export const LanguageTagSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(35))

export type LanguageTag = v.InferOutput<typeof LanguageTagSchema>

export const PlaceIndexSearchResultLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type PlaceIndexSearchResultLimit = v.InferOutput<typeof PlaceIndexSearchResultLimitSchema>

export const SearchPlaceIndexForPositionSummarySchema = v.pipe(
  v.object({
    DataSource: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The geospatial data provider attached to the place index resource specified in the request. Values can be one of the following:</p> <ul> <li> <p>Esri</p> </li> <li> <p>Grab</p> </li> <li> <p>Here</p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
        ),
      ),
    ]),
    Language: v.optional(
      v.intersect([
        LanguageTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'The preferred language used to return results. Matches the language in the request. The value is a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        PlaceIndexSearchResultLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains the optional result count limit that is specified in the request.</p> <p>Default value: <code>50</code> </p>',
          ),
        ),
      ]),
    ),
    Position: v.intersect([
      PositionSchema,
      v.pipe(v.any(), v.description('The position specified in the request.')),
    ]),
  }),
  v.description('A summary of the request sent by using <code>SearchPlaceIndexForPosition</code>.'),
)

export type SearchPlaceIndexForPositionSummary = v.InferOutput<
  typeof SearchPlaceIndexForPositionSummarySchema
>

export const SearchPlaceIndexForPositionResponseSchema = v.object({
  Results: v.intersect([
    SearchForPositionResultListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Returns a list of Places closest to the specified position. Each result contains additional information about the Places returned.',
      ),
    ),
  ]),
  Summary: v.intersect([
    SearchPlaceIndexForPositionSummarySchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains a summary of the request. Echoes the input values for <code>Position</code>, <code>Language</code>, <code>MaxResults</code>, and the <code>DataSource</code> of the place index. ',
      ),
    ),
  ]),
})

export type SearchPlaceIndexForPositionResponse = v.InferOutput<
  typeof SearchPlaceIndexForPositionResponseSchema
>

export const SearchForSuggestionsResultSchema = v.pipe(
  v.object({
    PlaceId: v.optional(
      v.intersect([
        PlaceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier of the place. You can use this with the <code>GetPlace</code> operation to find the place again later.</p> <note> <p>For <code>SearchPlaceIndexForSuggestions</code> operations, the <code>PlaceId</code> is returned by place indexes that use Esri, Grab, or HERE as data providers.</p> </note>',
          ),
        ),
      ]),
    ),
    Text: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The text of the place suggestion, typically formatted as an address string.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains a place suggestion resulting from a place suggestion query that is run on a place index resource.',
  ),
)

export type SearchForSuggestionsResult = v.InferOutput<typeof SearchForSuggestionsResultSchema>

export const SearchForSuggestionsResultListSchema = v.array(SearchForSuggestionsResultSchema)

export type SearchForSuggestionsResultList = v.InferOutput<
  typeof SearchForSuggestionsResultListSchema
>

export const CountryCodeSchema = v.pipe(v.string(), v.regex(/^[A-Z]{3}$/))

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const CountryCodeListSchema = v.pipe(
  v.array(CountryCodeSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type CountryCodeList = v.InferOutput<typeof CountryCodeListSchema>

export const SensitiveStringSchema = v.string()

export type SensitiveString = v.InferOutput<typeof SensitiveStringSchema>

export const SearchPlaceIndexForSuggestionsSummarySchema = v.pipe(
  v.object({
    BiasPosition: v.optional(
      v.intersect([
        PositionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains the coordinates for the optional bias position specified in the request.</p> <p>This parameter contains a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
          ),
        ),
      ]),
    ),
    DataSource: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The geospatial data provider attached to the place index resource specified in the request. Values can be one of the following:</p> <ul> <li> <p>Esri</p> </li> <li> <p>Grab</p> </li> <li> <p>Here</p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
        ),
      ),
    ]),
    FilterBBox: v.optional(
      v.intersect([
        BoundingBoxSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the coordinates for the optional bounding box specified in the request.',
          ),
        ),
      ]),
    ),
    FilterCountries: v.optional(
      v.intersect([
        CountryCodeListSchema,
        v.pipe(
          v.any(),
          v.description('Contains the optional country filter specified in the request.'),
        ),
      ]),
    ),
    Language: v.optional(
      v.intersect([
        LanguageTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'The preferred language used to return results. Matches the language in the request. The value is a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('Contains the optional result count limit specified in the request.'),
        ),
      ]),
    ),
    Text: v.intersect([
      SensitiveStringSchema,
      v.pipe(v.any(), v.description('The free-form partial text input specified in the request.')),
    ]),
  }),
  v.description(
    'A summary of the request sent by using <code>SearchPlaceIndexForSuggestions</code>.',
  ),
)

export type SearchPlaceIndexForSuggestionsSummary = v.InferOutput<
  typeof SearchPlaceIndexForSuggestionsSummarySchema
>

export const SearchPlaceIndexForSuggestionsResponseSchema = v.object({
  Results: v.intersect([
    SearchForSuggestionsResultListSchema,
    v.pipe(v.any(), v.description('A list of place suggestions that best match the search text.')),
  ]),
  Summary: v.intersect([
    SearchPlaceIndexForSuggestionsSummarySchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains a summary of the request. Echoes the input values for <code>BiasPosition</code>, <code>FilterBBox</code>, <code>FilterCountries</code>, <code>Language</code>, <code>MaxResults</code>, and <code>Text</code>. Also includes the <code>DataSource</code> of the place index. ',
      ),
    ),
  ]),
})

export type SearchPlaceIndexForSuggestionsResponse = v.InferOutput<
  typeof SearchPlaceIndexForSuggestionsResponseSchema
>

export const SearchForTextResultDistanceDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type SearchForTextResultDistanceDouble = v.InferOutput<
  typeof SearchForTextResultDistanceDoubleSchema
>

export const SearchForTextResultRelevanceDoubleSchema = v.pipe(
  v.number(),
  v.minValue(0),
  v.maxValue(1),
)

export type SearchForTextResultRelevanceDouble = v.InferOutput<
  typeof SearchForTextResultRelevanceDoubleSchema
>

export const SearchForTextResultSchema = v.pipe(
  v.object({
    Distance: v.optional(
      v.intersect([
        SearchForTextResultDistanceDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The distance in meters of a great-circle arc between the bias position specified and the result. <code>Distance</code> will be returned only if a bias position was specified in the query.</p> <note> <p>A great-circle arc is the shortest path on a sphere, in this case the Earth. This returns the shortest distance between two locations.</p> </note>',
          ),
        ),
      ]),
    ),
    Place: v.intersect([
      PlaceSchema,
      v.pipe(
        v.any(),
        v.description('Details about the search result, such as its address and position.'),
      ),
    ]),
    PlaceId: v.optional(
      v.intersect([
        PlaceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier of the place. You can use this with the <code>GetPlace</code> operation to find the place again later.</p> <note> <p>For <code>SearchPlaceIndexForText</code> operations, the <code>PlaceId</code> is returned only by place indexes that use HERE or Grab as a data provider.</p> </note>',
          ),
        ),
      ]),
    ),
    Relevance: v.optional(
      v.intersect([
        SearchForTextResultRelevanceDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The relative confidence in the match for a result among the results returned. For example, if more fields for an address match (including house number, street, city, country/region, and postal code), the relevance score is closer to 1.</p> <p>Returned only when the partner selected is Esri or Grab.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains a search result from a text search query that is run on a place index resource.',
  ),
)

export type SearchForTextResult = v.InferOutput<typeof SearchForTextResultSchema>

export const SearchForTextResultListSchema = v.array(SearchForTextResultSchema)

export type SearchForTextResultList = v.InferOutput<typeof SearchForTextResultListSchema>

export const SearchPlaceIndexForTextSummarySchema = v.pipe(
  v.object({
    BiasPosition: v.optional(
      v.intersect([
        PositionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains the coordinates for the optional bias position specified in the request.</p> <p>This parameter contains a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
          ),
        ),
      ]),
    ),
    DataSource: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The geospatial data provider attached to the place index resource specified in the request. Values can be one of the following:</p> <ul> <li> <p>Esri</p> </li> <li> <p>Grab</p> </li> <li> <p>Here</p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
        ),
      ),
    ]),
    FilterBBox: v.optional(
      v.intersect([
        BoundingBoxSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the coordinates for the optional bounding box specified in the request.',
          ),
        ),
      ]),
    ),
    FilterCountries: v.optional(
      v.intersect([
        CountryCodeListSchema,
        v.pipe(
          v.any(),
          v.description('Contains the optional country filter specified in the request.'),
        ),
      ]),
    ),
    Language: v.optional(
      v.intersect([
        LanguageTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'The preferred language used to return results. Matches the language in the request. The value is a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        PlaceIndexSearchResultLimitSchema,
        v.pipe(
          v.any(),
          v.description('Contains the optional result count limit specified in the request.'),
        ),
      ]),
    ),
    ResultBBox: v.optional(
      v.intersect([
        BoundingBoxSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The bounding box that fully contains all search results.</p> <note> <p>If you specified the optional <code>FilterBBox</code> parameter in the request, <code>ResultBBox</code> is contained within <code>FilterBBox</code>.</p> </note>',
          ),
        ),
      ]),
    ),
    Text: v.intersect([
      SensitiveStringSchema,
      v.pipe(v.any(), v.description('The search text specified in the request.')),
    ]),
  }),
  v.description('A summary of the request sent by using <code>SearchPlaceIndexForText</code>.'),
)

export type SearchPlaceIndexForTextSummary = v.InferOutput<
  typeof SearchPlaceIndexForTextSummarySchema
>

export const SearchPlaceIndexForTextResponseSchema = v.object({
  Results: v.intersect([
    SearchForTextResultListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A list of Places matching the input text. Each result contains additional information about the specific point of interest. </p> <p>Not all response properties are included with all responses. Some properties may only be returned by specific data partners.</p>',
      ),
    ),
  ]),
  Summary: v.intersect([
    SearchPlaceIndexForTextSummarySchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains a summary of the request. Echoes the input values for <code>BiasPosition</code>, <code>FilterBBox</code>, <code>FilterCountries</code>, <code>Language</code>, <code>MaxResults</code>, and <code>Text</code>. Also includes the <code>DataSource</code> of the place index and the bounding box, <code>ResultBBox</code>, which surrounds the search results. ',
      ),
    ),
  ]),
})

export type SearchPlaceIndexForTextResponse = v.InferOutput<
  typeof SearchPlaceIndexForTextResponseSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateGeofenceCollectionResponseSchema = v.object({
  CollectionArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the updated geofence collection. Used to specify a resource across Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollection</code> </p> </li> </ul>',
      ),
    ),
  ]),
  CollectionName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the updated geofence collection.')),
  ]),
  UpdateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The time when the geofence collection was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      ),
    ),
  ]),
})

export type UpdateGeofenceCollectionResponse = v.InferOutput<
  typeof UpdateGeofenceCollectionResponseSchema
>

export const UpdateKeyResponseSchema = v.object({
  KeyArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the API key resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:key/ExampleKey</code> </p> </li> </ul>',
      ),
    ),
  ]),
  KeyName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the API key resource.')),
  ]),
  UpdateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the API key resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
})

export type UpdateKeyResponse = v.InferOutput<typeof UpdateKeyResponseSchema>

export const UpdateMapResponseSchema = v.object({
  MapArn: v.intersect([
    GeoArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the updated map resource. Used to specify a resource across AWS.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:map/ExampleMap</code> </p> </li> </ul>',
      ),
    ),
  ]),
  MapName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the updated map resource.')),
  ]),
  UpdateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the map resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
})

export type UpdateMapResponse = v.InferOutput<typeof UpdateMapResponseSchema>

export const UpdatePlaceIndexResponseSchema = v.object({
  IndexArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the upated place index resource. Used to specify a resource across Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:place- index/ExamplePlaceIndex</code> </p> </li> </ul>',
      ),
    ),
  ]),
  IndexName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the updated place index resource.')),
  ]),
  UpdateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the place index resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
})

export type UpdatePlaceIndexResponse = v.InferOutput<typeof UpdatePlaceIndexResponseSchema>

export const UpdateRouteCalculatorResponseSchema = v.object({
  CalculatorArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the updated route calculator resource. Used to specify a resource across AWS.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:route- calculator/ExampleCalculator</code> </p> </li> </ul>',
      ),
    ),
  ]),
  CalculatorName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the updated route calculator resource.')),
  ]),
  UpdateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the route calculator was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
})

export type UpdateRouteCalculatorResponse = v.InferOutput<
  typeof UpdateRouteCalculatorResponseSchema
>

export const UpdateTrackerResponseSchema = v.object({
  TrackerArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the updated tracker resource. Used to specify a resource across AWS.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:tracker/ExampleTracker</code> </p> </li> </ul>',
      ),
    ),
  ]),
  TrackerName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the updated tracker resource.')),
  ]),
  UpdateTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp for when the tracker resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      ),
    ),
  ]),
})

export type UpdateTrackerResponse = v.InferOutput<typeof UpdateTrackerResponseSchema>

export const ApiKeyFilterSchema = v.pipe(
  v.partial(
    v.object({
      KeyStatus: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description('Filter on <code>Active</code> or <code>Expired</code> API keys.'),
        ),
      ]),
    }),
  ),
  v.description('Options for filtering API keys.'),
)

export type ApiKeyFilter = v.InferOutput<typeof ApiKeyFilterSchema>

export const AssociateTrackerConsumerRequestSchema = v.object({
  ConsumerArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the geofence collection to be associated to tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollectionConsumer</code> </p> </li> </ul>',
      ),
    ),
  ]),
})

export type AssociateTrackerConsumerRequest = v.InferOutput<
  typeof AssociateTrackerConsumerRequestSchema
>

export const BatchDeleteDevicePositionHistoryRequestDeviceIdsListSchema = v.pipe(
  v.array(IdSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type BatchDeleteDevicePositionHistoryRequestDeviceIdsList = v.InferOutput<
  typeof BatchDeleteDevicePositionHistoryRequestDeviceIdsListSchema
>

export const BatchDeleteDevicePositionHistoryRequestSchema = v.object({
  DeviceIds: v.intersect([
    BatchDeleteDevicePositionHistoryRequestDeviceIdsListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Devices whose position history you want to delete.</p> <ul> <li> <p>For example, for two devices: <code>“DeviceIds” : [DeviceId1,DeviceId2]</code> </p> </li> </ul>',
      ),
    ),
  ]),
})

export type BatchDeleteDevicePositionHistoryRequest = v.InferOutput<
  typeof BatchDeleteDevicePositionHistoryRequestSchema
>

export const BatchDeleteGeofenceRequestGeofenceIdsListSchema = v.pipe(
  v.array(IdSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type BatchDeleteGeofenceRequestGeofenceIdsList = v.InferOutput<
  typeof BatchDeleteGeofenceRequestGeofenceIdsListSchema
>

export const BatchDeleteGeofenceRequestSchema = v.object({
  GeofenceIds: v.intersect([
    BatchDeleteGeofenceRequestGeofenceIdsListSchema,
    v.pipe(v.any(), v.description('The batch of geofences to be deleted.')),
  ]),
})

export type BatchDeleteGeofenceRequest = v.InferOutput<typeof BatchDeleteGeofenceRequestSchema>

export const BatchEvaluateGeofencesRequestDevicePositionUpdatesListSchema = v.pipe(
  v.array(DevicePositionUpdateSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type BatchEvaluateGeofencesRequestDevicePositionUpdatesList = v.InferOutput<
  typeof BatchEvaluateGeofencesRequestDevicePositionUpdatesListSchema
>

export const BatchEvaluateGeofencesRequestSchema = v.object({
  DevicePositionUpdates: v.intersect([
    BatchEvaluateGeofencesRequestDevicePositionUpdatesListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains device details for each device to be evaluated against the given geofence collection.',
      ),
    ),
  ]),
})

export type BatchEvaluateGeofencesRequest = v.InferOutput<
  typeof BatchEvaluateGeofencesRequestSchema
>

export const BatchGetDevicePositionRequestDeviceIdsListSchema = v.pipe(
  v.array(IdSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type BatchGetDevicePositionRequestDeviceIdsList = v.InferOutput<
  typeof BatchGetDevicePositionRequestDeviceIdsListSchema
>

export const BatchGetDevicePositionRequestTrackerNameStringSchema = v.pipe(
  v.string(),
  v.regex(/^[-._\w]+$/),
  v.minCodePoints(1),
)

export type BatchGetDevicePositionRequestTrackerNameString = v.InferOutput<
  typeof BatchGetDevicePositionRequestTrackerNameStringSchema
>

export const BatchGetDevicePositionRequestSchema = v.object({
  DeviceIds: v.intersect([
    BatchGetDevicePositionRequestDeviceIdsListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Devices whose position you want to retrieve.</p> <ul> <li> <p>For example, for two devices: <code>device-ids=DeviceId1&amp;device-ids=DeviceId2</code> </p> </li> </ul>',
      ),
    ),
  ]),
})

export type BatchGetDevicePositionRequest = v.InferOutput<
  typeof BatchGetDevicePositionRequestSchema
>

export const BatchPutGeofenceRequestEntriesListSchema = v.pipe(
  v.array(BatchPutGeofenceRequestEntrySchema),
  v.minLength(1),
  v.maxLength(10),
)

export type BatchPutGeofenceRequestEntriesList = v.InferOutput<
  typeof BatchPutGeofenceRequestEntriesListSchema
>

export const BatchPutGeofenceRequestSchema = v.object({
  Entries: v.intersect([
    BatchPutGeofenceRequestEntriesListSchema,
    v.pipe(v.any(), v.description('The batch of geofences to be stored in a geofence collection.')),
  ]),
})

export type BatchPutGeofenceRequest = v.InferOutput<typeof BatchPutGeofenceRequestSchema>

export const BatchUpdateDevicePositionRequestUpdatesListSchema = v.pipe(
  v.array(DevicePositionUpdateSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type BatchUpdateDevicePositionRequestUpdatesList = v.InferOutput<
  typeof BatchUpdateDevicePositionRequestUpdatesListSchema
>

export const BatchUpdateDevicePositionRequestSchema = v.object({
  Updates: v.intersect([
    BatchUpdateDevicePositionRequestUpdatesListSchema,
    v.pipe(v.any(), v.description('Contains the position update details for each device.')),
  ]),
})

export type BatchUpdateDevicePositionRequest = v.InferOutput<
  typeof BatchUpdateDevicePositionRequestSchema
>

export const CalculateRouteCarModeOptionsSchema = v.pipe(
  v.partial(
    v.object({
      AvoidFerries: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
          ),
        ),
      ]),
      AvoidTolls: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
  ),
)

export type CalculateRouteCarModeOptions = v.InferOutput<typeof CalculateRouteCarModeOptionsSchema>

export const CalculateRouteMatrixRequestDeparturePositionsListSchema = v.pipe(
  v.array(PositionSchema),
  v.minLength(1),
  v.maxLength(350),
)

export type CalculateRouteMatrixRequestDeparturePositionsList = v.InferOutput<
  typeof CalculateRouteMatrixRequestDeparturePositionsListSchema
>

export const CalculateRouteMatrixRequestDestinationPositionsListSchema = v.pipe(
  v.array(PositionSchema),
  v.minLength(1),
  v.maxLength(350),
)

export type CalculateRouteMatrixRequestDestinationPositionsList = v.InferOutput<
  typeof CalculateRouteMatrixRequestDestinationPositionsListSchema
>

export const TravelModeSchema = v.picklist(['Car', 'Truck', 'Walking', 'Bicycle', 'Motorcycle'])

export type TravelMode = v.InferOutput<typeof TravelModeSchema>

export const CalculateRouteTruckModeOptionsSchema = v.pipe(
  v.partial(
    v.object({
      AvoidFerries: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
          ),
        ),
      ]),
      AvoidTolls: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
          ),
        ),
      ]),
      Dimensions: v.intersect([
        TruckDimensionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the truck's dimension specifications including length, height, width, and unit of measurement. Used to avoid roads that can't support the truck's dimensions.",
          ),
        ),
      ]),
      Weight: v.intersect([
        TruckWeightSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the truck's weight specifications including total weight and unit of measurement. Used to avoid roads that can't support the truck's weight.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
  ),
)

export type CalculateRouteTruckModeOptions = v.InferOutput<
  typeof CalculateRouteTruckModeOptionsSchema
>

export const CalculateRouteMatrixRequestSchema = v.object({
  CarModeOptions: v.optional(
    v.intersect([
      CalculateRouteCarModeOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies route preferences when traveling by <code>Car</code>, such as avoiding routes that use ferries or tolls.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Car</code>.</p>',
        ),
      ),
    ]),
  ),
  DepartNow: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Sets the time of departure as the current time. Uses the current time to calculate the route matrix. You can't set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>",
        ),
      ),
    ]),
  ),
  DeparturePositions: v.intersect([
    CalculateRouteMatrixRequestDeparturePositionsListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The list of departure (origin) positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-123.115, 49.285]</code>.</p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDeparturePositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      ),
    ),
  ]),
  DepartureTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the desired time of departure. Uses the given time to calculate the route matrix. You can\'t set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  DestinationPositions: v.intersect([
    CalculateRouteMatrixRequestDestinationPositionsListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The list of destination positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-122.339, 47.615]</code> </p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDestinationPositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      ),
    ),
  ]),
  DistanceUnit: v.optional(
    v.intersect([
      DistanceUnitSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
        ),
      ),
    ]),
  ),
  TravelMode: v.optional(
    v.intersect([
      TravelModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility.</p> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <note> <p> <code>Bicycle</code> or <code>Motorcycle</code> are only valid when using <code>Grab</code> as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more information about using Grab as a data provider, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>Default Value: <code>Car</code> </p>',
        ),
      ),
    ]),
  ),
  TruckModeOptions: v.optional(
    v.intersect([
      CalculateRouteTruckModeOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies route preferences when traveling by <code>Truck</code>, such as avoiding routes that use ferries or tolls, and truck specifications to consider when choosing an optimal road.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Truck</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type CalculateRouteMatrixRequest = v.InferOutput<typeof CalculateRouteMatrixRequestSchema>

export const CalculateRouteRequestWaypointPositionsListSchema = v.pipe(
  v.array(PositionSchema),
  v.minLength(0),
  v.maxLength(23),
)

export type CalculateRouteRequestWaypointPositionsList = v.InferOutput<
  typeof CalculateRouteRequestWaypointPositionsListSchema
>

export const CalculateRouteRequestSchema = v.object({
  CarModeOptions: v.optional(
    v.intersect([
      CalculateRouteCarModeOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies route preferences when traveling by <code>Car</code>, such as avoiding routes that use ferries or tolls.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Car</code>.</p>',
        ),
      ),
    ]),
  ),
  DepartNow: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Sets the time of departure as the current time. Uses the current time to calculate a route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
        ),
      ),
    ]),
  ),
  DeparturePosition: v.intersect([
    PositionSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The start position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p>For example, <code>[-123.115, 49.285]</code> </p> </li> </ul> <note> <p>If you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      ),
    ),
  ]),
  DepartureTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the desired time of departure. Uses the given time to calculate the route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  DestinationPosition: v.intersect([
    PositionSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The finish position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p> For example, <code>[-122.339, 47.615]</code> </p> </li> </ul> <note> <p>If you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      ),
    ),
  ]),
  DistanceUnit: v.optional(
    v.intersect([
      DistanceUnitSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
        ),
      ),
    ]),
  ),
  IncludeLegGeometry: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Set to include the geometry details in the result for each path between a pair of positions.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
        ),
      ),
    ]),
  ),
  TravelMode: v.optional(
    v.intersect([
      TravelModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility. You can choose <code>Car</code>, <code>Truck</code>, <code>Walking</code>, <code>Bicycle</code> or <code>Motorcycle</code> as options for the <code>TravelMode</code>.</p> <note> <p> <code>Bicycle</code> and <code>Motorcycle</code> are only valid when using Grab as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more details on the using Grab for routing, including areas of coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <p>Default Value: <code>Car</code> </p>',
        ),
      ),
    ]),
  ),
  TruckModeOptions: v.optional(
    v.intersect([
      CalculateRouteTruckModeOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies route preferences when traveling by <code>Truck</code>, such as avoiding routes that use ferries or tolls, and truck specifications to consider when choosing an optimal road.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Truck</code>.</p>',
        ),
      ),
    ]),
  ),
  WaypointPositions: v.optional(
    v.intersect([
      CalculateRouteRequestWaypointPositionsListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies an ordered list of up to 23 intermediate positions to include along a route between the departure position and destination position. </p> <ul> <li> <p>For example, from the <code>DeparturePosition</code> <code>[-123.115, 49.285]</code>, the route follows the order that the waypoint positions are given <code>[[-122.757, 49.0021],[-122.349, 47.620]]</code> </p> </li> </ul> <note> <p>If you specify a waypoint position that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> <p>Specifying more than 23 waypoints returns a <code>400 ValidationException</code> error.</p> <p>If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
        ),
      ),
    ]),
  ),
})

export type CalculateRouteRequest = v.InferOutput<typeof CalculateRouteRequestSchema>

export const CreateGeofenceCollectionRequestSchema = v.object({
  CollectionName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A custom name for the geofence collection.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique geofence collection name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleGeofenceCollection</code>.</p> </li> </ul>',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('An optional description for the geofence collection.')),
    ]),
  ),
  KmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN. ',
        ),
      ),
    ]),
  ),
  PricingPlan: v.optional(
    v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  PricingPlanDataSource: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('This parameter is no longer used.Deprecated. No longer allowed.'),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Applies one or more tags to the geofence collection. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type CreateGeofenceCollectionRequest = v.InferOutput<
  typeof CreateGeofenceCollectionRequestSchema
>

export const CreateKeyRequestSchema = v.object({
  Description: v.optional(
    v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('An optional description for the API key resource.')),
    ]),
  ),
  ExpireTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The optional timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
        ),
      ),
    ]),
  ),
  KeyName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A custom name for the API key resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique API key name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleAPIKey</code>.</p> </li> </ul>',
      ),
    ),
  ]),
  NoExpiry: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optionally set to <code>true</code> to set no expiration time for the API key. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
        ),
      ),
    ]),
  ),
  Restrictions: v.intersect([
    ApiKeyRestrictionsSchema,
    v.pipe(v.any(), v.description('The API key restrictions for the API key resource.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Applies one or more tags to the map resource. A tag is a key-value pair that helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type CreateKeyRequest = v.InferOutput<typeof CreateKeyRequestSchema>

export const CreateMapRequestSchema = v.object({
  Configuration: v.intersect([
    MapConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <code>MapConfiguration</code>, including the map style, for the map resource that you create. The map style defines the look of maps and the data provider for your map resource.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('An optional description for the map resource.')),
    ]),
  ),
  MapName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name for the map resource.</p> <p>Requirements:</p> <ul> <li> <p>Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique map resource name. </p> </li> <li> <p>No spaces allowed. For example, <code>ExampleMap</code>.</p> </li> </ul>',
      ),
    ),
  ]),
  PricingPlan: v.optional(
    v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Applies one or more tags to the map resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type CreateMapRequest = v.InferOutput<typeof CreateMapRequestSchema>

export const CreatePlaceIndexRequestSchema = v.object({
  DataSource: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies the geospatial data provider for the new place index.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://developers.arcgis.com/rest/geocode/api-reference/geocode-coverage.htm">Esri details on geocoding coverage</a>.</p> </li> <li> <p> <code>Grab</code> – Grab provides place index functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/geocoder/dev_guide/topics/coverage-geocoder.html">HERE details on goecoding coverage</a>.</p> <important> <p>If you specify HERE Technologies (<code>Here</code>) as the data provider, you may not <a href="https://docs.aws.amazon.com/location-places/latest/APIReference/API_DataSourceConfiguration.html">store results</a> for locations in Japan. For more information, see the <a href="http://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> for Amazon Location Service.</p> </important> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
      ),
    ),
  ]),
  DataSourceConfiguration: v.optional(
    v.intersect([
      DataSourceConfigurationSchema,
      v.pipe(v.any(), v.description('Specifies the data storage option requesting Places.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('The optional description for the place index resource.')),
    ]),
  ),
  IndexName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the place index resource. </p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique place index resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExamplePlaceIndex</code>.</p> </li> </ul>',
      ),
    ),
  ]),
  PricingPlan: v.optional(
    v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Applies one or more tags to the place index resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type CreatePlaceIndexRequest = v.InferOutput<typeof CreatePlaceIndexRequestSchema>

export const CreateRouteCalculatorRequestSchema = v.object({
  CalculatorName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the route calculator resource. </p> <p>Requirements:</p> <ul> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique Route calculator resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleRouteCalculator</code>.</p> </li> </ul>',
      ),
    ),
  ]),
  DataSource: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies the data provider of traffic and road network data.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://doc.arcgis.com/en/arcgis-online/reference/network-coverage.htm">Esri details on street networks and traffic coverage</a>.</p> <p>Route calculators that use Esri as a data source only calculate routes that are shorter than 400 km.</p> </li> <li> <p> <code>Grab</code> – Grab provides routing functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/car-routing.html">HERE car routing coverage</a> and <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/truck-routing.html">HERE truck routing coverage</a>.</p> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('The optional description for the route calculator resource.')),
    ]),
  ),
  PricingPlan: v.optional(
    v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Applies one or more tags to the route calculator resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <ul> <li> <p>For example: { <code>"tag1" : "value1"</code>, <code>"tag2" : "value2"</code>}</p> </li> </ul> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type CreateRouteCalculatorRequest = v.InferOutput<typeof CreateRouteCalculatorRequestSchema>

export const CreateTrackerRequestSchema = v.object({
  Description: v.optional(
    v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('An optional description for the tracker resource.')),
    ]),
  ),
  KmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN.',
        ),
      ),
    ]),
  ),
  PositionFiltering: v.optional(
    v.intersect([
      PositionFilteringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this area are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This can reduce the effects of GPS noise when displaying device trajectories on a map, and can help control your costs by reducing the number of geofence evaluations. </p> </li> </ul> <p>This field is optional. If not specified, the default value is <code>TimeBased</code>.</p>',
        ),
      ),
    ]),
  ),
  PricingPlan: v.optional(
    v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  PricingPlanDataSource: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('This parameter is no longer used.Deprecated. No longer allowed.'),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Applies one or more tags to the tracker resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  TrackerName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name for the tracker resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A-Z, a-z, 0-9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique tracker resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleTracker</code>.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type CreateTrackerRequest = v.InferOutput<typeof CreateTrackerRequestSchema>

export const DeleteGeofenceCollectionRequestSchema = v.partial(v.object({}))

export type DeleteGeofenceCollectionRequest = v.InferOutput<
  typeof DeleteGeofenceCollectionRequestSchema
>

export const DeleteKeyRequestSchema = v.partial(v.object({}))

export type DeleteKeyRequest = v.InferOutput<typeof DeleteKeyRequestSchema>

export const DeleteMapRequestSchema = v.partial(v.object({}))

export type DeleteMapRequest = v.InferOutput<typeof DeleteMapRequestSchema>

export const DeletePlaceIndexRequestSchema = v.partial(v.object({}))

export type DeletePlaceIndexRequest = v.InferOutput<typeof DeletePlaceIndexRequestSchema>

export const DeleteRouteCalculatorRequestSchema = v.partial(v.object({}))

export type DeleteRouteCalculatorRequest = v.InferOutput<typeof DeleteRouteCalculatorRequestSchema>

export const DeleteTrackerRequestSchema = v.partial(v.object({}))

export type DeleteTrackerRequest = v.InferOutput<typeof DeleteTrackerRequestSchema>

export const DescribeGeofenceCollectionRequestSchema = v.partial(v.object({}))

export type DescribeGeofenceCollectionRequest = v.InferOutput<
  typeof DescribeGeofenceCollectionRequestSchema
>

export const DescribeKeyRequestSchema = v.partial(v.object({}))

export type DescribeKeyRequest = v.InferOutput<typeof DescribeKeyRequestSchema>

export const DescribeMapRequestSchema = v.partial(v.object({}))

export type DescribeMapRequest = v.InferOutput<typeof DescribeMapRequestSchema>

export const DescribePlaceIndexRequestSchema = v.partial(v.object({}))

export type DescribePlaceIndexRequest = v.InferOutput<typeof DescribePlaceIndexRequestSchema>

export const DescribeRouteCalculatorRequestSchema = v.partial(v.object({}))

export type DescribeRouteCalculatorRequest = v.InferOutput<
  typeof DescribeRouteCalculatorRequestSchema
>

export const DescribeTrackerRequestSchema = v.partial(v.object({}))

export type DescribeTrackerRequest = v.InferOutput<typeof DescribeTrackerRequestSchema>

export const DisassociateTrackerConsumerRequestSchema = v.partial(v.object({}))

export type DisassociateTrackerConsumerRequest = v.InferOutput<
  typeof DisassociateTrackerConsumerRequestSchema
>

export const GetDevicePositionHistoryRequestMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type GetDevicePositionHistoryRequestMaxResultsInteger = v.InferOutput<
  typeof GetDevicePositionHistoryRequestMaxResultsIntegerSchema
>

export const GetDevicePositionHistoryRequestSchema = v.partial(
  v.object({
    EndTimeExclusive: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specify the end time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>EndTimeExclusive</code> must be after the time for <code>StartTimeInclusive</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      GetDevicePositionHistoryRequestMaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional limit for the number of device positions returned in a single call.</p> <p>Default value: <code>100</code> </p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    ]),
    StartTimeInclusive: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specify the start time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be 24 hours prior to the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>StartTimeInclusive</code> must be before <code>EndTimeExclusive</code>.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type GetDevicePositionHistoryRequest = v.InferOutput<
  typeof GetDevicePositionHistoryRequestSchema
>

export const GetDevicePositionRequestSchema = v.partial(v.object({}))

export type GetDevicePositionRequest = v.InferOutput<typeof GetDevicePositionRequestSchema>

export const GetGeofenceRequestSchema = v.partial(v.object({}))

export type GetGeofenceRequest = v.InferOutput<typeof GetGeofenceRequestSchema>

export const GetMapGlyphsRequestFontUnicodeRangeStringSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9]+-[0-9]+\.pbf$/),
)

export type GetMapGlyphsRequestFontUnicodeRangeString = v.InferOutput<
  typeof GetMapGlyphsRequestFontUnicodeRangeStringSchema
>

export const GetMapGlyphsRequestSchema = v.partial(v.object({}))

export type GetMapGlyphsRequest = v.InferOutput<typeof GetMapGlyphsRequestSchema>

export const GetMapSpritesRequestFileNameStringSchema = v.pipe(
  v.string(),
  v.regex(/^sprites(@2x)?\.(png|json)$/),
)

export type GetMapSpritesRequestFileNameString = v.InferOutput<
  typeof GetMapSpritesRequestFileNameStringSchema
>

export const GetMapSpritesRequestSchema = v.partial(v.object({}))

export type GetMapSpritesRequest = v.InferOutput<typeof GetMapSpritesRequestSchema>

export const GetMapStyleDescriptorRequestSchema = v.partial(v.object({}))

export type GetMapStyleDescriptorRequest = v.InferOutput<typeof GetMapStyleDescriptorRequestSchema>

export const GetMapTileRequestXStringSchema = v.pipe(v.string(), v.regex(/\d+/))

export type GetMapTileRequestXString = v.InferOutput<typeof GetMapTileRequestXStringSchema>

export const GetMapTileRequestYStringSchema = v.pipe(v.string(), v.regex(/\d+/))

export type GetMapTileRequestYString = v.InferOutput<typeof GetMapTileRequestYStringSchema>

export const GetMapTileRequestZStringSchema = v.pipe(v.string(), v.regex(/\d+/))

export type GetMapTileRequestZString = v.InferOutput<typeof GetMapTileRequestZStringSchema>

export const GetMapTileRequestSchema = v.partial(v.object({}))

export type GetMapTileRequest = v.InferOutput<typeof GetMapTileRequestSchema>

export const GetPlaceRequestSchema = v.partial(v.object({}))

export type GetPlaceRequest = v.InferOutput<typeof GetPlaceRequestSchema>

export const ListDevicePositionsRequestMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListDevicePositionsRequestMaxResultsInteger = v.InferOutput<
  typeof ListDevicePositionsRequestMaxResultsIntegerSchema
>

export const ListDevicePositionsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListDevicePositionsRequestMaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional limit for the number of entries returned in a single call.</p> <p>Default value: <code>100</code> </p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    ]),
  }),
)

export type ListDevicePositionsRequest = v.InferOutput<typeof ListDevicePositionsRequestSchema>

export const ListGeofenceCollectionsRequestMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListGeofenceCollectionsRequestMaxResultsInteger = v.InferOutput<
  typeof ListGeofenceCollectionsRequestMaxResultsIntegerSchema
>

export const ListGeofenceCollectionsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListGeofenceCollectionsRequestMaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    ]),
  }),
)

export type ListGeofenceCollectionsRequest = v.InferOutput<
  typeof ListGeofenceCollectionsRequestSchema
>

export const ListGeofencesRequestMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListGeofencesRequestMaxResultsInteger = v.InferOutput<
  typeof ListGeofencesRequestMaxResultsIntegerSchema
>

export const ListGeofencesRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListGeofencesRequestMaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional limit for the number of geofences returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    ]),
  }),
)

export type ListGeofencesRequest = v.InferOutput<typeof ListGeofencesRequestSchema>

export const ListKeysRequestMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListKeysRequestMaxResultsInteger = v.InferOutput<
  typeof ListKeysRequestMaxResultsIntegerSchema
>

export const ListKeysRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      ApiKeyFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optionally filter the list to only <code>Active</code> or <code>Expired</code> API keys.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      ListKeysRequestMaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    ]),
  }),
)

export type ListKeysRequest = v.InferOutput<typeof ListKeysRequestSchema>

export const ListMapsRequestMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListMapsRequestMaxResultsInteger = v.InferOutput<
  typeof ListMapsRequestMaxResultsIntegerSchema
>

export const ListMapsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListMapsRequestMaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    ]),
  }),
)

export type ListMapsRequest = v.InferOutput<typeof ListMapsRequestSchema>

export const ListPlaceIndexesRequestMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListPlaceIndexesRequestMaxResultsInteger = v.InferOutput<
  typeof ListPlaceIndexesRequestMaxResultsIntegerSchema
>

export const ListPlaceIndexesRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListPlaceIndexesRequestMaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional limit for the maximum number of results returned in a single call.</p> <p>Default value: <code>100</code> </p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    ]),
  }),
)

export type ListPlaceIndexesRequest = v.InferOutput<typeof ListPlaceIndexesRequestSchema>

export const ListRouteCalculatorsRequestMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListRouteCalculatorsRequestMaxResultsInteger = v.InferOutput<
  typeof ListRouteCalculatorsRequestMaxResultsIntegerSchema
>

export const ListRouteCalculatorsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListRouteCalculatorsRequestMaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional maximum number of results returned in a single call.</p> <p>Default Value: <code>100</code> </p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default Value: <code>null</code> </p>',
        ),
      ),
    ]),
  }),
)

export type ListRouteCalculatorsRequest = v.InferOutput<typeof ListRouteCalculatorsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListTrackerConsumersRequestMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListTrackerConsumersRequestMaxResultsInteger = v.InferOutput<
  typeof ListTrackerConsumersRequestMaxResultsIntegerSchema
>

export const ListTrackerConsumersRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListTrackerConsumersRequestMaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    ]),
  }),
)

export type ListTrackerConsumersRequest = v.InferOutput<typeof ListTrackerConsumersRequestSchema>

export const ListTrackersRequestMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListTrackersRequestMaxResultsInteger = v.InferOutput<
  typeof ListTrackersRequestMaxResultsIntegerSchema
>

export const ListTrackersRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListTrackersRequestMaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    ]),
  }),
)

export type ListTrackersRequest = v.InferOutput<typeof ListTrackersRequestSchema>

export const PropertyMapKeyStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(20),
)

export type PropertyMapKeyString = v.InferOutput<typeof PropertyMapKeyStringSchema>

export const PutGeofenceRequestSchema = v.object({
  Geometry: v.intersect([
    GeofenceGeometrySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Contains the details to specify the position of the geofence. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Each <a href="https://docs.aws.amazon.com/location-geofences/latest/APIReference/API_GeofenceGeometry.html"> geofence polygon</a> can have a maximum of 1,000 vertices.</p> </note>',
      ),
    ),
  ]),
})

export type PutGeofenceRequest = v.InferOutput<typeof PutGeofenceRequestSchema>

export const SearchPlaceIndexForPositionRequestSchema = v.object({
  Language: v.optional(
    v.intersect([
      LanguageTagSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for a location around Athens, Greece, with the <code>language</code> parameter set to <code>en</code>. The <code>city</code> in the results will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the <code>city</code> in the results will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      PlaceIndexSearchResultLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional parameter. The maximum number of results returned per request.</p> <p>Default value: <code>50</code> </p>',
        ),
      ),
    ]),
  ),
  Position: v.intersect([
    PositionSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies the longitude and latitude of the position to query.</p> <p> This parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents a position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
      ),
    ),
  ]),
})

export type SearchPlaceIndexForPositionRequest = v.InferOutput<
  typeof SearchPlaceIndexForPositionRequestSchema
>

export const SearchPlaceIndexForSuggestionsRequestMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(15),
)

export type SearchPlaceIndexForSuggestionsRequestMaxResultsInteger = v.InferOutput<
  typeof SearchPlaceIndexForSuggestionsRequestMaxResultsIntegerSchema
>

export const SearchPlaceIndexForSuggestionsRequestTextStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type SearchPlaceIndexForSuggestionsRequestTextString = v.InferOutput<
  typeof SearchPlaceIndexForSuggestionsRequestTextStringSchema
>

export const SearchPlaceIndexForSuggestionsRequestSchema = v.object({
  BiasPosition: v.optional(
    v.intersect([
      PositionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional parameter that indicates a preference for place suggestions that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        ),
      ),
    ]),
  ),
  FilterBBox: v.optional(
    v.intersect([
      BoundingBoxSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional parameter that limits the search results by returning only suggestions within a specified bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        ),
      ),
    ]),
  ),
  FilterCountries: v.optional(
    v.intersect([
      CountryCodeListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional parameter that limits the search results by returning only suggestions within the provided list of countries.</p> <ul> <li> <p>Use the <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country code. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  Language: v.optional(
    v.intersect([
      LanguageTagSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Gr</code> to get suggestions with the <code>language</code> parameter set to <code>en</code>. The results found will most likely be returned as <code>Athens, Greece</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα, Ελλάδα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      SearchPlaceIndexForSuggestionsRequestMaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>5</code> </p>',
        ),
      ),
    ]),
  ),
  Text: v.intersect([
    SearchPlaceIndexForSuggestionsRequestTextStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The free-form partial text to use to generate place suggestions. For example, <code>eiffel tow</code>.',
      ),
    ),
  ]),
})

export type SearchPlaceIndexForSuggestionsRequest = v.InferOutput<
  typeof SearchPlaceIndexForSuggestionsRequestSchema
>

export const SearchPlaceIndexForTextRequestTextStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type SearchPlaceIndexForTextRequestTextString = v.InferOutput<
  typeof SearchPlaceIndexForTextRequestTextStringSchema
>

export const SearchPlaceIndexForTextRequestSchema = v.object({
  BiasPosition: v.optional(
    v.intersect([
      PositionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional parameter that indicates a preference for places that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        ),
      ),
    ]),
  ),
  FilterBBox: v.optional(
    v.intersect([
      BoundingBoxSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional parameter that limits the search results by returning only places that are within the provided bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        ),
      ),
    ]),
  ),
  FilterCountries: v.optional(
    v.intersect([
      CountryCodeListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional parameter that limits the search results by returning only places that are in a specified list of countries.</p> <ul> <li> <p>Valid values include <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country codes. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  Language: v.optional(
    v.intersect([
      LanguageTagSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Greece</code>, with the <code>language</code> parameter set to <code>en</code>. The result found will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      PlaceIndexSearchResultLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>50</code> </p>',
        ),
      ),
    ]),
  ),
  Text: v.intersect([
    SearchPlaceIndexForTextRequestTextStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The address, name, city, or region to be used in the search in free-form text format. For example, <code>123 Any Street</code>.',
      ),
    ),
  ]),
})

export type SearchPlaceIndexForTextRequest = v.InferOutput<
  typeof SearchPlaceIndexForTextRequestSchema
>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z+-=._:\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagKeysSchema = v.pipe(v.array(StringSchema), v.minLength(1), v.maxLength(50))

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Applies one or more tags to specific resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateGeofenceCollectionRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('Updates the description for the geofence collection.')),
    ]),
    PricingPlan: v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    PricingPlanDataSource: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('This parameter is no longer used.Deprecated. No longer allowed.'),
        v.metadata({ deprecated: true }),
      ),
    ]),
  }),
)

export type UpdateGeofenceCollectionRequest = v.InferOutput<
  typeof UpdateGeofenceCollectionRequestSchema
>

export const UpdateKeyRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('Updates the description for the API key resource.')),
    ]),
    ExpireTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'Updates the timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        ),
      ),
    ]),
    ForceUpdate: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The boolean flag to be included for updating <code>ExpireTime</code> or <code>Restrictions</code> details.</p> <p>Must be set to <code>true</code> to update an API key resource that has been used in the past 7 days.</p> <p> <code>False</code> if force update is not preferred</p> <p>Default value: <code>False</code> </p>',
        ),
      ),
    ]),
    NoExpiry: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether the API key should expire. Set to <code>true</code> to set the API key to have no expiration time.',
        ),
      ),
    ]),
    Restrictions: v.intersect([
      ApiKeyRestrictionsSchema,
      v.pipe(v.any(), v.description('Updates the API key restrictions for the API key resource.')),
    ]),
  }),
)

export type UpdateKeyRequest = v.InferOutput<typeof UpdateKeyRequestSchema>

export const UpdateMapRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('Updates the description for the map resource.')),
    ]),
    PricingPlan: v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  }),
)

export type UpdateMapRequest = v.InferOutput<typeof UpdateMapRequestSchema>

export const UpdatePlaceIndexRequestSchema = v.partial(
  v.object({
    DataSourceConfiguration: v.intersect([
      DataSourceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('Updates the data storage option for the place index resource.'),
      ),
    ]),
    Description: v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('Updates the description for the place index resource.')),
    ]),
    PricingPlan: v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  }),
)

export type UpdatePlaceIndexRequest = v.InferOutput<typeof UpdatePlaceIndexRequestSchema>

export const UpdateRouteCalculatorRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('Updates the description for the route calculator resource.')),
    ]),
    PricingPlan: v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  }),
)

export type UpdateRouteCalculatorRequest = v.InferOutput<typeof UpdateRouteCalculatorRequestSchema>

export const UpdateTrackerRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('Updates the description for the tracker resource.')),
    ]),
    PositionFiltering: v.intersect([
      PositionFilteringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Updates the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this distance are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This helps educe the effects of GPS noise when displaying device trajectories on a map, and can help control costs by reducing the number of geofence evaluations. </p> </li> </ul>',
        ),
      ),
    ]),
    PricingPlan: v.intersect([
      PricingPlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    PricingPlanDataSource: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('This parameter is no longer used.Deprecated. No longer allowed.'),
        v.metadata({ deprecated: true }),
      ),
    ]),
  }),
)

export type UpdateTrackerRequest = v.InferOutput<typeof UpdateTrackerRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postTrackingV0TrackersTrackerNameConsumersHandler = defineHandler({
  param: v.object({
    TrackerName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ConsumerArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/,
        ),
        v.minCodePoints(0),
        v.maxCodePoints(1600),
      ),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the geofence collection to be associated to tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollectionConsumer</code> </p> </li> </ul>',
      ),
    ),
  }),
  response: AssociateTrackerConsumerResponseSchema,
})

export const postTrackingV0TrackersTrackerNameDeletePositionsHandler = defineHandler({
  param: v.object({
    TrackerName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    DeviceIds: v.pipe(
      v.pipe(v.array(IdSchema), v.minLength(1), v.maxLength(100)),
      v.description(
        '<p>Devices whose position history you want to delete.</p> <ul> <li> <p>For example, for two devices: <code>“DeviceIds” : [DeviceId1,DeviceId2]</code> </p> </li> </ul>',
      ),
    ),
  }),
  response: BatchDeleteDevicePositionHistoryResponseSchema,
})

export const postTrackingV0TrackersTrackerNameGetPositionsHandler = defineHandler({
  param: v.object({ TrackerName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    DeviceIds: v.pipe(
      v.pipe(v.array(IdSchema), v.minLength(1), v.maxLength(10)),
      v.description(
        '<p>Devices whose position you want to retrieve.</p> <ul> <li> <p>For example, for two devices: <code>device-ids=DeviceId1&amp;device-ids=DeviceId2</code> </p> </li> </ul>',
      ),
    ),
  }),
  response: BatchGetDevicePositionResponseSchema,
})

export const postTrackingV0TrackersTrackerNamePositionsHandler = defineHandler({
  param: v.object({
    TrackerName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Updates: v.pipe(
      v.pipe(v.array(DevicePositionUpdateSchema), v.minLength(1), v.maxLength(10)),
      v.description('Contains the position update details for each device.'),
    ),
  }),
  response: BatchUpdateDevicePositionResponseSchema,
})

export const postTrackingV0TrackersHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
        v.description('An optional description for the tracker resource.'),
      ),
    ),
    KmsKeyId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description(
          'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN.',
        ),
      ),
    ),
    PositionFiltering: v.optional(
      v.pipe(
        v.picklist(['TimeBased', 'DistanceBased', 'AccuracyBased']),
        v.description(
          '<p>Specifies the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this area are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This can reduce the effects of GPS noise when displaying device trajectories on a map, and can help control your costs by reducing the number of geofence evaluations. </p> </li> </ul> <p>This field is optional. If not specified, the default value is <code>TimeBased</code>.</p>',
        ),
      ),
    ),
    PricingPlan: v.optional(
      v.pipe(
        v.picklist(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement']),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
      ),
    ),
    PricingPlanDataSource: v.optional(
      v.pipe(v.string(), v.description('This parameter is no longer used.')),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          '<p>Applies one or more tags to the tracker resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      ),
    ),
    TrackerName: v.pipe(
      v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description(
        '<p>The name for the tracker resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A-Z, a-z, 0-9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique tracker resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleTracker</code>.</p> </li> </ul>',
      ),
    ),
  }),
  response: CreateTrackerResponseSchema,
})

export const getTrackingV0TrackersTrackerNameHandler = defineHandler({
  param: v.object({
    TrackerName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeTrackerResponseSchema,
})

export const deleteTrackingV0TrackersTrackerNameHandler = defineHandler({
  param: v.object({
    TrackerName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteTrackerResponseSchema,
})

export const patchTrackingV0TrackersTrackerNameHandler = defineHandler({
  param: v.object({
    TrackerName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
        v.description('Updates the description for the tracker resource.'),
      ),
      PositionFiltering: v.pipe(
        v.picklist(['TimeBased', 'DistanceBased', 'AccuracyBased']),
        v.description(
          '<p>Updates the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this distance are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This helps educe the effects of GPS noise when displaying device trajectories on a map, and can help control costs by reducing the number of geofence evaluations. </p> </li> </ul>',
        ),
      ),
      PricingPlan: v.pipe(
        v.picklist(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement']),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
      ),
      PricingPlanDataSource: v.pipe(v.string(), v.description('This parameter is no longer used.')),
    }),
  ),
  response: UpdateTrackerResponseSchema,
})

export const deleteTrackingV0TrackersTrackerNameConsumersConsumerArnHandler = defineHandler({
  param: v.object({
    ConsumerArn: v.pipe(
      v.string(),
      v.regex(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/),
      v.minCodePoints(0),
      v.maxCodePoints(1600),
    ),
    TrackerName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DisassociateTrackerConsumerResponseSchema,
})

export const getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestHandler = defineHandler({
  param: v.object({
    DeviceId: v.pipe(
      v.string(),
      v.regex(/^[-._\p{L}\p{N}]+$/u),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
    TrackerName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetDevicePositionResponseSchema,
})

export const postTrackingV0TrackersTrackerNameDevicesDeviceIdListPositionsHandler = defineHandler({
  param: v.object({
    DeviceId: v.pipe(
      v.string(),
      v.regex(/^[-._\p{L}\p{N}]+$/u),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
    TrackerName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      EndTimeExclusive: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '<p>Specify the end time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>EndTimeExclusive</code> must be after the time for <code>StartTimeInclusive</code>.</p> </li> </ul>',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          '<p>An optional limit for the number of device positions returned in a single call.</p> <p>Default value: <code>100</code> </p>',
        ),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        ),
      ),
      StartTimeInclusive: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '<p>Specify the start time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be 24 hours prior to the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>StartTimeInclusive</code> must be before <code>EndTimeExclusive</code>.</p> </li> </ul>',
        ),
      ),
    }),
  ),
  response: GetDevicePositionHistoryResponseSchema,
})

export const postTrackingV0TrackersTrackerNameListPositionsHandler = defineHandler({
  param: v.object({
    TrackerName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          '<p>An optional limit for the number of entries returned in a single call.</p> <p>Default value: <code>100</code> </p>',
        ),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    }),
  ),
  response: ListDevicePositionsResponseSchema,
})

export const postTrackingV0TrackersTrackerNameListConsumersHandler = defineHandler({
  param: v.object({
    TrackerName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        ),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    }),
  ),
  response: ListTrackerConsumersResponseSchema,
})

export const postTrackingV0ListTrackersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        ),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    }),
  ),
  response: ListTrackersResponseSchema,
})

export const postGeofencingV0CollectionsCollectionNameDeleteGeofencesHandler = defineHandler({
  param: v.object({
    CollectionName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    GeofenceIds: v.pipe(
      v.pipe(v.array(IdSchema), v.minLength(1), v.maxLength(10)),
      v.description('The batch of geofences to be deleted.'),
    ),
  }),
  response: BatchDeleteGeofenceResponseSchema,
})

export const postGeofencingV0CollectionsCollectionNamePositionsHandler = defineHandler({
  param: v.object({
    CollectionName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    DevicePositionUpdates: v.pipe(
      v.pipe(v.array(DevicePositionUpdateSchema), v.minLength(1), v.maxLength(10)),
      v.description(
        'Contains device details for each device to be evaluated against the given geofence collection.',
      ),
    ),
  }),
  response: BatchEvaluateGeofencesResponseSchema,
})

export const postGeofencingV0CollectionsCollectionNamePutGeofencesHandler = defineHandler({
  param: v.object({
    CollectionName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Entries: v.pipe(
      v.pipe(v.array(BatchPutGeofenceRequestEntrySchema), v.minLength(1), v.maxLength(10)),
      v.description('The batch of geofences to be stored in a geofence collection.'),
    ),
  }),
  response: BatchPutGeofenceResponseSchema,
})

export const postGeofencingV0CollectionsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    CollectionName: v.pipe(
      v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description(
        '<p>A custom name for the geofence collection.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique geofence collection name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleGeofenceCollection</code>.</p> </li> </ul>',
      ),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
        v.description('An optional description for the geofence collection.'),
      ),
    ),
    KmsKeyId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description(
          'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN. ',
        ),
      ),
    ),
    PricingPlan: v.optional(
      v.pipe(
        v.picklist(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement']),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
      ),
    ),
    PricingPlanDataSource: v.optional(
      v.pipe(v.string(), v.description('This parameter is no longer used.')),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          '<p>Applies one or more tags to the geofence collection. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      ),
    ),
  }),
  response: CreateGeofenceCollectionResponseSchema,
})

export const getGeofencingV0CollectionsCollectionNameHandler = defineHandler({
  param: v.object({
    CollectionName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeGeofenceCollectionResponseSchema,
})

export const deleteGeofencingV0CollectionsCollectionNameHandler = defineHandler({
  param: v.object({
    CollectionName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteGeofenceCollectionResponseSchema,
})

export const patchGeofencingV0CollectionsCollectionNameHandler = defineHandler({
  param: v.object({
    CollectionName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
        v.description('Updates the description for the geofence collection.'),
      ),
      PricingPlan: v.pipe(
        v.picklist(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement']),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
      ),
      PricingPlanDataSource: v.pipe(v.string(), v.description('This parameter is no longer used.')),
    }),
  ),
  response: UpdateGeofenceCollectionResponseSchema,
})

export const getGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdHandler = defineHandler({
  param: v.object({
    CollectionName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
    GeofenceId: v.pipe(
      v.string(),
      v.regex(/^[-._\p{L}\p{N}]+$/u),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetGeofenceResponseSchema,
})

export const putGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdHandler = defineHandler({
  param: v.object({
    CollectionName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
    GeofenceId: v.pipe(
      v.string(),
      v.regex(/^[-._\p{L}\p{N}]+$/u),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Geometry: v.pipe(
      v.partial(
        v.object({
          Circle: v.intersect([
            CircleSchema,
            v.pipe(
              v.any(),
              v.description('A circle on the earth, as defined by a center point and a radius.'),
            ),
          ]),
          Polygon: v.intersect([
            LinearRingsSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A polygon is a list of linear rings which are each made up of a list of vertices.</p> <p>Each vertex is a 2-dimensional point of the form: <code>[longitude, latitude]</code>. This is represented as an array of doubles of length 2 (so <code>[double, double]</code>).</p> <p>An array of 4 or more vertices, where the first and last vertex are the same (to form a closed boundary), is called a linear ring. The linear ring vertices must be listed in counter-clockwise order around the ring’s interior. The linear ring is represented as an array of vertices, or an array of arrays of doubles (<code>[[double, double], ...]</code>).</p> <p>A geofence consists of a single linear ring. To allow for future expansion, the Polygon parameter takes an array of linear rings, which is represented as an array of arrays of arrays of doubles (<code>[[[double, double], ...], ...]</code>).</p> <p>A linear ring for use in geofences can consist of between 4 and 1,000 vertices.</p>',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        "<p>Contains the geofence geometry details.</p> <p>A geofence geometry is made up of either a polygon or a circle. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Amazon Location doesn't currently support polygons with holes, multipolygons, polygons that are wound clockwise, or that cross the antimeridian. </p> </note>",
      ),
    ),
  }),
  response: PutGeofenceResponseSchema,
})

export const postGeofencingV0ListCollectionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        ),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    }),
  ),
  response: ListGeofenceCollectionsResponseSchema,
})

export const postGeofencingV0CollectionsCollectionNameListGeofencesHandler = defineHandler({
  param: v.object({
    CollectionName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          '<p>An optional limit for the number of geofences returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        ),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    }),
  ),
  response: ListGeofencesResponseSchema,
})

export const postRoutesV0CalculatorsCalculatorNameCalculateRouteHandler = defineHandler({
  param: v.object({
    CalculatorName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    CarModeOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            AvoidFerries: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                ),
              ),
            ]),
            AvoidTolls: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
        ),
      ),
    ),
    DepartNow: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '<p>Sets the time of departure as the current time. Uses the current time to calculate a route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
        ),
      ),
    ),
    DeparturePosition: v.pipe(
      v.pipe(v.array(DoubleSchema), v.length(2)),
      v.description(
        '<p>The start position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p>For example, <code>[-123.115, 49.285]</code> </p> </li> </ul> <note> <p>If you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      ),
    ),
    DepartureTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '<p>Specifies the desired time of departure. Uses the given time to calculate the route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
        ),
      ),
    ),
    DestinationPosition: v.pipe(
      v.pipe(v.array(DoubleSchema), v.length(2)),
      v.description(
        '<p>The finish position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p> For example, <code>[-122.339, 47.615]</code> </p> </li> </ul> <note> <p>If you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      ),
    ),
    DistanceUnit: v.optional(
      v.pipe(
        v.picklist(['Kilometers', 'Miles']),
        v.description(
          '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
        ),
      ),
    ),
    IncludeLegGeometry: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '<p>Set to include the geometry details in the result for each path between a pair of positions.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
        ),
      ),
    ),
    TravelMode: v.optional(
      v.pipe(
        v.picklist(['Car', 'Truck', 'Walking', 'Bicycle', 'Motorcycle']),
        v.description(
          '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility. You can choose <code>Car</code>, <code>Truck</code>, <code>Walking</code>, <code>Bicycle</code> or <code>Motorcycle</code> as options for the <code>TravelMode</code>.</p> <note> <p> <code>Bicycle</code> and <code>Motorcycle</code> are only valid when using Grab as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more details on the using Grab for routing, including areas of coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <p>Default Value: <code>Car</code> </p>',
        ),
      ),
    ),
    TruckModeOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            AvoidFerries: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                ),
              ),
            ]),
            AvoidTolls: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                ),
              ),
            ]),
            Dimensions: v.intersect([
              TruckDimensionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Specifies the truck's dimension specifications including length, height, width, and unit of measurement. Used to avoid roads that can't support the truck's dimensions.",
                ),
              ),
            ]),
            Weight: v.intersect([
              TruckWeightSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Specifies the truck's weight specifications including total weight and unit of measurement. Used to avoid roads that can't support the truck's weight.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
        ),
      ),
    ),
    WaypointPositions: v.optional(
      v.pipe(
        v.pipe(v.array(PositionSchema), v.minLength(0), v.maxLength(23)),
        v.description(
          '<p>Specifies an ordered list of up to 23 intermediate positions to include along a route between the departure position and destination position. </p> <ul> <li> <p>For example, from the <code>DeparturePosition</code> <code>[-123.115, 49.285]</code>, the route follows the order that the waypoint positions are given <code>[[-122.757, 49.0021],[-122.349, 47.620]]</code> </p> </li> </ul> <note> <p>If you specify a waypoint position that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> <p>Specifying more than 23 waypoints returns a <code>400 ValidationException</code> error.</p> <p>If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
        ),
      ),
    ),
  }),
  response: CalculateRouteResponseSchema,
})

export const postRoutesV0CalculatorsCalculatorNameCalculateRouteMatrixHandler = defineHandler({
  param: v.object({
    CalculatorName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    CarModeOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            AvoidFerries: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                ),
              ),
            ]),
            AvoidTolls: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
        ),
      ),
    ),
    DepartNow: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "<p>Sets the time of departure as the current time. Uses the current time to calculate the route matrix. You can't set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>",
        ),
      ),
    ),
    DeparturePositions: v.pipe(
      v.pipe(v.array(PositionSchema), v.minLength(1), v.maxLength(350)),
      v.description(
        '<p>The list of departure (origin) positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-123.115, 49.285]</code>.</p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDeparturePositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      ),
    ),
    DepartureTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '<p>Specifies the desired time of departure. Uses the given time to calculate the route matrix. You can\'t set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
        ),
      ),
    ),
    DestinationPositions: v.pipe(
      v.pipe(v.array(PositionSchema), v.minLength(1), v.maxLength(350)),
      v.description(
        '<p>The list of destination positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-122.339, 47.615]</code> </p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDestinationPositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      ),
    ),
    DistanceUnit: v.optional(
      v.pipe(
        v.picklist(['Kilometers', 'Miles']),
        v.description(
          '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
        ),
      ),
    ),
    TravelMode: v.optional(
      v.pipe(
        v.picklist(['Car', 'Truck', 'Walking', 'Bicycle', 'Motorcycle']),
        v.description(
          '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility.</p> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <note> <p> <code>Bicycle</code> or <code>Motorcycle</code> are only valid when using <code>Grab</code> as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more information about using Grab as a data provider, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>Default Value: <code>Car</code> </p>',
        ),
      ),
    ),
    TruckModeOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            AvoidFerries: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                ),
              ),
            ]),
            AvoidTolls: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                ),
              ),
            ]),
            Dimensions: v.intersect([
              TruckDimensionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Specifies the truck's dimension specifications including length, height, width, and unit of measurement. Used to avoid roads that can't support the truck's dimensions.",
                ),
              ),
            ]),
            Weight: v.intersect([
              TruckWeightSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Specifies the truck's weight specifications including total weight and unit of measurement. Used to avoid roads that can't support the truck's weight.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
        ),
      ),
    ),
  }),
  response: CalculateRouteMatrixResponseSchema,
})

export const postRoutesV0CalculatorsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    CalculatorName: v.pipe(
      v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description(
        '<p>The name of the route calculator resource. </p> <p>Requirements:</p> <ul> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique Route calculator resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleRouteCalculator</code>.</p> </li> </ul>',
      ),
    ),
    DataSource: v.pipe(
      v.string(),
      v.description(
        '<p>Specifies the data provider of traffic and road network data.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://doc.arcgis.com/en/arcgis-online/reference/network-coverage.htm">Esri details on street networks and traffic coverage</a>.</p> <p>Route calculators that use Esri as a data source only calculate routes that are shorter than 400 km.</p> </li> <li> <p> <code>Grab</code> – Grab provides routing functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/car-routing.html">HERE car routing coverage</a> and <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/truck-routing.html">HERE truck routing coverage</a>.</p> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
      ),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
        v.description('The optional description for the route calculator resource.'),
      ),
    ),
    PricingPlan: v.optional(
      v.pipe(
        v.picklist(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement']),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          '<p>Applies one or more tags to the route calculator resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <ul> <li> <p>For example: { <code>"tag1" : "value1"</code>, <code>"tag2" : "value2"</code>}</p> </li> </ul> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      ),
    ),
  }),
  response: CreateRouteCalculatorResponseSchema,
})

export const getRoutesV0CalculatorsCalculatorNameHandler = defineHandler({
  param: v.object({
    CalculatorName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeRouteCalculatorResponseSchema,
})

export const deleteRoutesV0CalculatorsCalculatorNameHandler = defineHandler({
  param: v.object({
    CalculatorName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteRouteCalculatorResponseSchema,
})

export const patchRoutesV0CalculatorsCalculatorNameHandler = defineHandler({
  param: v.object({
    CalculatorName: v.pipe(
      v.string(),
      v.regex(/^[-._\w]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
        v.description('Updates the description for the route calculator resource.'),
      ),
      PricingPlan: v.pipe(
        v.picklist(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement']),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
      ),
    }),
  ),
  response: UpdateRouteCalculatorResponseSchema,
})

export const postRoutesV0ListCalculatorsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          '<p>An optional maximum number of results returned in a single call.</p> <p>Default Value: <code>100</code> </p>',
        ),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default Value: <code>null</code> </p>',
        ),
      ),
    }),
  ),
  response: ListRouteCalculatorsResponseSchema,
})

export const postMetadataV0KeysHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
        v.description('An optional description for the API key resource.'),
      ),
    ),
    ExpireTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The optional timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
        ),
      ),
    ),
    KeyName: v.pipe(
      v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description(
        '<p>A custom name for the API key resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique API key name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleAPIKey</code>.</p> </li> </ul>',
      ),
    ),
    NoExpiry: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optionally set to <code>true</code> to set no expiration time for the API key. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
        ),
      ),
    ),
    Restrictions: v.pipe(
      v.partial(
        v.object({
          AllowActions: v.intersect([
            ApiKeyRestrictionsAllowActionsListSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A list of allowed actions that an API key resource grants permissions to perform</p> <note> <p>Currently, the only valid action is <code>geo:GetMap*</code> as an input to the list. For example, <code>["geo:GetMap*"]</code> is valid but <code>["geo:GetMapTile"]</code> is not.</p> </note>',
              ),
            ),
          ]),
          AllowReferers: v.intersect([
            ApiKeyRestrictionsAllowReferersListSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>An optional list of allowed HTTP referers for which requests must originate from. Requests using this API key from other domains will not be allowed.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9) or any symbols in this list <code>$\\-._+!*`(),;/?:@=&amp;</code> </p> </li> <li> <p>May contain a percent (%) if followed by 2 hexadecimal digits (A-F, a-f, 0-9); this is used for URL encoding purposes.</p> </li> <li> <p>May contain wildcard characters question mark (?) and asterisk (*).</p> <p>Question mark (?) will replace any single character (including hexadecimal digits).</p> <p>Asterisk (*) will replace any multiple characters (including multiple hexadecimal digits).</p> </li> <li> <p>No spaces allowed. For example, <code>https://example.com</code>.</p> </li> </ul>',
              ),
            ),
          ]),
          AllowResources: v.intersect([
            ApiKeyRestrictionsAllowResourcesListSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A list of allowed resource ARNs that a API key bearer can perform actions on</p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p> <note> <p>In this preview, you can allow only map resources.</p> </note> <p>Requirements:</p> <ul> <li> <p>Must be prefixed with <code>arn</code>.</p> </li> <li> <p> <code>partition</code> and <code>service</code> must not be empty and should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>region</code> and <code>account-id</code> can be empty or should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>resource-id</code> can begin with any character except for forward slash (/) and contain any characters after, including forward slashes to form a path.</p> <p> <code>resource-id</code> can also include wildcard characters, denoted by an asterisk (*).</p> </li> <li> <p> <code>arn</code>, <code>partition</code>, <code>service</code>, <code>region</code>, <code>account-id</code> and <code>resource-id</code> must be delimited by a colon (:).</p> </li> <li> <p>No spaces allowed. For example, <code>arn:aws:geo:region:<i>account-id</i>:map/ExampleMap*</code>.</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          '<p>Applies one or more tags to the map resource. A tag is a key-value pair that helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      ),
    ),
  }),
  response: CreateKeyResponseSchema,
})

export const getMetadataV0KeysKeyNameHandler = defineHandler({
  param: v.object({
    KeyName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeKeyResponseSchema,
})

export const deleteMetadataV0KeysKeyNameHandler = defineHandler({
  param: v.object({
    KeyName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteKeyResponseSchema,
})

export const patchMetadataV0KeysKeyNameHandler = defineHandler({
  param: v.object({
    KeyName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
        v.description('Updates the description for the API key resource.'),
      ),
      ExpireTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Updates the timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        ),
      ),
      ForceUpdate: v.pipe(
        v.boolean(),
        v.description(
          '<p>The boolean flag to be included for updating <code>ExpireTime</code> or <code>Restrictions</code> details.</p> <p>Must be set to <code>true</code> to update an API key resource that has been used in the past 7 days.</p> <p> <code>False</code> if force update is not preferred</p> <p>Default value: <code>False</code> </p>',
        ),
      ),
      NoExpiry: v.pipe(
        v.boolean(),
        v.description(
          'Whether the API key should expire. Set to <code>true</code> to set the API key to have no expiration time.',
        ),
      ),
      Restrictions: v.pipe(
        v.partial(
          v.object({
            AllowActions: v.intersect([
              ApiKeyRestrictionsAllowActionsListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A list of allowed actions that an API key resource grants permissions to perform</p> <note> <p>Currently, the only valid action is <code>geo:GetMap*</code> as an input to the list. For example, <code>["geo:GetMap*"]</code> is valid but <code>["geo:GetMapTile"]</code> is not.</p> </note>',
                ),
              ),
            ]),
            AllowReferers: v.intersect([
              ApiKeyRestrictionsAllowReferersListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>An optional list of allowed HTTP referers for which requests must originate from. Requests using this API key from other domains will not be allowed.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9) or any symbols in this list <code>$\\-._+!*`(),;/?:@=&amp;</code> </p> </li> <li> <p>May contain a percent (%) if followed by 2 hexadecimal digits (A-F, a-f, 0-9); this is used for URL encoding purposes.</p> </li> <li> <p>May contain wildcard characters question mark (?) and asterisk (*).</p> <p>Question mark (?) will replace any single character (including hexadecimal digits).</p> <p>Asterisk (*) will replace any multiple characters (including multiple hexadecimal digits).</p> </li> <li> <p>No spaces allowed. For example, <code>https://example.com</code>.</p> </li> </ul>',
                ),
              ),
            ]),
            AllowResources: v.intersect([
              ApiKeyRestrictionsAllowResourcesListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A list of allowed resource ARNs that a API key bearer can perform actions on</p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p> <note> <p>In this preview, you can allow only map resources.</p> </note> <p>Requirements:</p> <ul> <li> <p>Must be prefixed with <code>arn</code>.</p> </li> <li> <p> <code>partition</code> and <code>service</code> must not be empty and should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>region</code> and <code>account-id</code> can be empty or should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>resource-id</code> can begin with any character except for forward slash (/) and contain any characters after, including forward slashes to form a path.</p> <p> <code>resource-id</code> can also include wildcard characters, denoted by an asterisk (*).</p> </li> <li> <p> <code>arn</code>, <code>partition</code>, <code>service</code>, <code>region</code>, <code>account-id</code> and <code>resource-id</code> must be delimited by a colon (:).</p> </li> <li> <p>No spaces allowed. For example, <code>arn:aws:geo:region:<i>account-id</i>:map/ExampleMap*</code>.</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
        ),
      ),
    }),
  ),
  response: UpdateKeyResponseSchema,
})

export const postMetadataV0ListKeysHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Filter: v.pipe(
        v.partial(
          v.object({
            KeyStatus: v.intersect([
              StatusSchema,
              v.pipe(
                v.any(),
                v.description('Filter on <code>Active</code> or <code>Expired</code> API keys.'),
              ),
            ]),
          }),
        ),
        v.description('Options for filtering API keys.'),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        ),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    }),
  ),
  response: ListKeysResponseSchema,
})

export const postMapsV0MapsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Configuration: v.pipe(
      v.partial(
        v.object({
          Style: v.intersect([
            MapStyleSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Specifies the map style selected from an available data provider.</p> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri map styles</a>:</p> <ul> <li> <p> <code>VectorEsriDarkGrayCanvas</code> – The Esri Dark Gray Canvas map style. A vector basemap with a dark gray, neutral background with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>RasterEsriImagery</code> – The Esri Imagery map style. A raster basemap that provides one meter or better satellite and aerial imagery in many parts of the world and lower resolution satellite imagery worldwide. </p> </li> <li> <p> <code>VectorEsriLightGrayCanvas</code> – The Esri Light Gray Canvas map style, which provides a detailed vector basemap with a light gray, neutral background style with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>VectorEsriTopographic</code> – The Esri Light map style, which provides a detailed vector basemap with a classic Esri map style.</p> </li> <li> <p> <code>VectorEsriStreets</code> – The Esri World Streets map style, which provides a detailed vector basemap for the world symbolized with a classic Esri street map style. The vector tile layer is similar in content and style to the World Street Map raster map.</p> </li> <li> <p> <code>VectorEsriNavigation</code> – The Esri World Navigation map style, which provides a detailed basemap for the world symbolized with a custom navigation map style that\'s designed for use during the day in mobile devices.</p> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies map styles</a>:</p> <ul> <li> <p> <code>VectorHereContrast</code> – The HERE Contrast (Berlin) map style is a high contrast detailed base map of the world that blends 3D and 2D rendering.</p> <note> <p>The <code>VectorHereContrast</code> style has been renamed from <code>VectorHereBerlin</code>. <code>VectorHereBerlin</code> has been deprecated, but will continue to work in applications that use it.</p> </note> </li> <li> <p> <code>VectorHereExplore</code> – A default HERE map style containing a neutral, global map and its features including roads, buildings, landmarks, and water features. It also now includes a fully designed map of Japan.</p> </li> <li> <p> <code>VectorHereExploreTruck</code> – A global map containing truck restrictions and attributes (e.g. width / height / HAZMAT) symbolized with highlighted segments and icons on top of HERE Explore to support use cases within transport and logistics.</p> </li> <li> <p> <code>RasterHereExploreSatellite</code> – A global map containing high resolution satellite imagery.</p> </li> <li> <p> <code>HybridHereExploreSatellite</code> – A global map displaying the road network, street names, and city labels over satellite imagery. This style will automatically retrieve both raster and vector tiles, and your charges will be based on total tiles retrieved.</p> <note> <p>Hybrid styles use both vector and raster tiles when rendering the map that you see. This means that more tiles are retrieved than when using either vector or raster tiles alone. Your charges will include all tiles retrieved.</p> </note> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps map styles</a>:</p> <ul> <li> <p> <code>VectorGrabStandardLight</code> – The Grab Standard Light map style provides a basemap with detailed land use coloring, area names, roads, landmarks, and points of interest covering Southeast Asia.</p> </li> <li> <p> <code>VectorGrabStandardDark</code> – The Grab Standard Dark map style provides a dark variation of the standard basemap covering Southeast Asia.</p> </li> </ul> <note> <p>Grab provides maps only for countries in Southeast Asia, and is only available in the Asia Pacific (Singapore) Region (<code>ap-southeast-1</code>). For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and area covered</a>.</p> </note> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/open-data.html">Open Data map styles</a>:</p> <ul> <li> <p> <code>VectorOpenDataStandardLight</code> – The Open Data Standard Light map style provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataStandardDark</code> – Open Data Standard Dark is a dark-themed map style that provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataVisualizationLight</code> – The Open Data Visualization Light map style is a light-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> <li> <p> <code>VectorOpenDataVisualizationDark</code> – The Open Data Visualization Dark map style is a dark-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('Specifies the map tile style selected from an available provider.'),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
        v.description('An optional description for the map resource.'),
      ),
    ),
    MapName: v.pipe(
      v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description(
        '<p>The name for the map resource.</p> <p>Requirements:</p> <ul> <li> <p>Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique map resource name. </p> </li> <li> <p>No spaces allowed. For example, <code>ExampleMap</code>.</p> </li> </ul>',
      ),
    ),
    PricingPlan: v.optional(
      v.pipe(
        v.picklist(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement']),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          '<p>Applies one or more tags to the map resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      ),
    ),
  }),
  response: CreateMapResponseSchema,
})

export const getMapsV0MapsMapNameHandler = defineHandler({
  param: v.object({
    MapName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeMapResponseSchema,
})

export const deleteMapsV0MapsMapNameHandler = defineHandler({
  param: v.object({
    MapName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteMapResponseSchema,
})

export const patchMapsV0MapsMapNameHandler = defineHandler({
  param: v.object({
    MapName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
        v.description('Updates the description for the map resource.'),
      ),
      PricingPlan: v.pipe(
        v.picklist(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement']),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
      ),
    }),
  ),
  response: UpdateMapResponseSchema,
})

export const getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeHandler = defineHandler({
  param: v.object({
    FontStack: v.string(),
    FontUnicodeRange: v.pipe(v.string(), v.regex(/^[0-9]+-[0-9]+\.pbf$/)),
    MapName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  query: v.partial(
    v.object({ key: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)) }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetMapGlyphsResponseSchema,
})

export const getMapsV0MapsMapNameSpritesFileNameHandler = defineHandler({
  param: v.object({
    FileName: v.pipe(v.string(), v.regex(/^sprites(@2x)?\.(png|json)$/)),
    MapName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  query: v.partial(
    v.object({ key: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)) }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetMapSpritesResponseSchema,
})

export const getMapsV0MapsMapNameStyleDescriptorHandler = defineHandler({
  param: v.object({
    MapName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  query: v.partial(
    v.object({ key: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)) }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetMapStyleDescriptorResponseSchema,
})

export const getMapsV0MapsMapNameTilesZXYHandler = defineHandler({
  param: v.object({
    MapName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    X: v.pipe(v.string(), v.regex(/\d+/)),
    Y: v.pipe(v.string(), v.regex(/\d+/)),
    Z: v.pipe(v.string(), v.regex(/\d+/)),
  }),
  query: v.partial(
    v.object({ key: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)) }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetMapTileResponseSchema,
})

export const postMapsV0ListMapsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        ),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    }),
  ),
  response: ListMapsResponseSchema,
})

export const postPlacesV0IndexesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    DataSource: v.pipe(
      v.string(),
      v.description(
        '<p>Specifies the geospatial data provider for the new place index.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://developers.arcgis.com/rest/geocode/api-reference/geocode-coverage.htm">Esri details on geocoding coverage</a>.</p> </li> <li> <p> <code>Grab</code> – Grab provides place index functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/geocoder/dev_guide/topics/coverage-geocoder.html">HERE details on goecoding coverage</a>.</p> <important> <p>If you specify HERE Technologies (<code>Here</code>) as the data provider, you may not <a href="https://docs.aws.amazon.com/location-places/latest/APIReference/API_DataSourceConfiguration.html">store results</a> for locations in Japan. For more information, see the <a href="http://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> for Amazon Location Service.</p> </important> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
      ),
    ),
    DataSourceConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            IntendedUse: v.intersect([
              IntendedUseSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>Specifies how the results of an operation will be stored by the caller. </p> <p>Valid values include:</p> <ul> <li> <p> <code>SingleUse</code> specifies that the results won't be stored. </p> </li> <li> <p> <code>Storage</code> specifies that the result can be cached or stored in a database.</p> </li> </ul> <p>Default value: <code>SingleUse</code> </p>",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>Specifies the data storage option chosen for requesting Places.</p> <important> <p>When using Amazon Location Places:</p> <ul> <li> <p>If using HERE Technologies as a data provider, you can\'t store results for locations in Japan by setting <code>IntendedUse</code> to <code>Storage</code>. parameter.</p> </li> <li> <p>Under the <code>MobileAssetTracking</code> or <code>MobilAssetManagement</code> pricing plan, you can\'t store results from your place index resources by setting <code>IntendedUse</code> to <code>Storage</code>. This returns a validation exception error.</p> </li> </ul> <p>For more information, see the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a> for Amazon Location Service.</p> </important>',
        ),
      ),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
        v.description('The optional description for the place index resource.'),
      ),
    ),
    IndexName: v.pipe(
      v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description(
        '<p>The name of the place index resource. </p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique place index resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExamplePlaceIndex</code>.</p> </li> </ul>',
      ),
    ),
    PricingPlan: v.optional(
      v.pipe(
        v.picklist(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement']),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          '<p>Applies one or more tags to the place index resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      ),
    ),
  }),
  response: CreatePlaceIndexResponseSchema,
})

export const getPlacesV0IndexesIndexNameHandler = defineHandler({
  param: v.object({
    IndexName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribePlaceIndexResponseSchema,
})

export const deletePlacesV0IndexesIndexNameHandler = defineHandler({
  param: v.object({
    IndexName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeletePlaceIndexResponseSchema,
})

export const patchPlacesV0IndexesIndexNameHandler = defineHandler({
  param: v.object({
    IndexName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      DataSourceConfiguration: v.pipe(
        v.partial(
          v.object({
            IntendedUse: v.intersect([
              IntendedUseSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>Specifies how the results of an operation will be stored by the caller. </p> <p>Valid values include:</p> <ul> <li> <p> <code>SingleUse</code> specifies that the results won't be stored. </p> </li> <li> <p> <code>Storage</code> specifies that the result can be cached or stored in a database.</p> </li> </ul> <p>Default value: <code>SingleUse</code> </p>",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>Specifies the data storage option chosen for requesting Places.</p> <important> <p>When using Amazon Location Places:</p> <ul> <li> <p>If using HERE Technologies as a data provider, you can\'t store results for locations in Japan by setting <code>IntendedUse</code> to <code>Storage</code>. parameter.</p> </li> <li> <p>Under the <code>MobileAssetTracking</code> or <code>MobilAssetManagement</code> pricing plan, you can\'t store results from your place index resources by setting <code>IntendedUse</code> to <code>Storage</code>. This returns a validation exception error.</p> </li> </ul> <p>For more information, see the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a> for Amazon Location Service.</p> </important>',
        ),
      ),
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
        v.description('Updates the description for the place index resource.'),
      ),
      PricingPlan: v.pipe(
        v.picklist(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement']),
        v.description(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
      ),
    }),
  ),
  response: UpdatePlaceIndexResponseSchema,
})

export const getPlacesV0IndexesIndexNamePlacesPlaceIdHandler = defineHandler({
  param: v.object({
    IndexName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    PlaceId: v.string(),
  }),
  query: v.partial(
    v.object({ language: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(35)) }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetPlaceResponseSchema,
})

export const postPlacesV0ListIndexesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          '<p>An optional limit for the maximum number of results returned in a single call.</p> <p>Default value: <code>100</code> </p>',
        ),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
        ),
      ),
    }),
  ),
  response: ListPlaceIndexesResponseSchema,
})

export const postPlacesV0IndexesIndexNameSearchPositionHandler = defineHandler({
  param: v.object({
    IndexName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Language: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(35)),
        v.description(
          '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for a location around Athens, Greece, with the <code>language</code> parameter set to <code>en</code>. The <code>city</code> in the results will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the <code>city</code> in the results will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        ),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        v.description(
          '<p>An optional parameter. The maximum number of results returned per request.</p> <p>Default value: <code>50</code> </p>',
        ),
      ),
    ),
    Position: v.pipe(
      v.pipe(v.array(DoubleSchema), v.length(2)),
      v.description(
        '<p>Specifies the longitude and latitude of the position to query.</p> <p> This parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents a position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
      ),
    ),
  }),
  response: SearchPlaceIndexForPositionResponseSchema,
})

export const postPlacesV0IndexesIndexNameSearchSuggestionsHandler = defineHandler({
  param: v.object({
    IndexName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    BiasPosition: v.optional(
      v.pipe(
        v.pipe(v.array(DoubleSchema), v.length(2)),
        v.description(
          '<p>An optional parameter that indicates a preference for place suggestions that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        ),
      ),
    ),
    FilterBBox: v.optional(
      v.pipe(
        v.pipe(v.array(DoubleSchema), v.length(4)),
        v.description(
          '<p>An optional parameter that limits the search results by returning only suggestions within a specified bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        ),
      ),
    ),
    FilterCountries: v.optional(
      v.pipe(
        v.pipe(v.array(CountryCodeSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          '<p>An optional parameter that limits the search results by returning only suggestions within the provided list of countries.</p> <ul> <li> <p>Use the <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country code. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
        ),
      ),
    ),
    Language: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(35)),
        v.description(
          '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Gr</code> to get suggestions with the <code>language</code> parameter set to <code>en</code>. The results found will most likely be returned as <code>Athens, Greece</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα, Ελλάδα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        ),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(15)),
        v.description(
          '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>5</code> </p>',
        ),
      ),
    ),
    Text: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description(
        'The free-form partial text to use to generate place suggestions. For example, <code>eiffel tow</code>.',
      ),
    ),
  }),
  response: SearchPlaceIndexForSuggestionsResponseSchema,
})

export const postPlacesV0IndexesIndexNameSearchTextHandler = defineHandler({
  param: v.object({
    IndexName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    BiasPosition: v.optional(
      v.pipe(
        v.pipe(v.array(DoubleSchema), v.length(2)),
        v.description(
          '<p>An optional parameter that indicates a preference for places that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        ),
      ),
    ),
    FilterBBox: v.optional(
      v.pipe(
        v.pipe(v.array(DoubleSchema), v.length(4)),
        v.description(
          '<p>An optional parameter that limits the search results by returning only places that are within the provided bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        ),
      ),
    ),
    FilterCountries: v.optional(
      v.pipe(
        v.pipe(v.array(CountryCodeSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          '<p>An optional parameter that limits the search results by returning only places that are in a specified list of countries.</p> <ul> <li> <p>Valid values include <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country codes. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
        ),
      ),
    ),
    Language: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(35)),
        v.description(
          '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Greece</code>, with the <code>language</code> parameter set to <code>en</code>. The result found will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        ),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        v.description(
          '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>50</code> </p>',
        ),
      ),
    ),
    Text: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description(
        'The address, name, city, or region to be used in the search in free-form text format. For example, <code>123 Any Street</code>.',
      ),
    ),
  }),
  response: SearchPlaceIndexForTextResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.regex(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/),
      v.minCodePoints(0),
      v.maxCodePoints(1600),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.regex(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/),
      v.minCodePoints(0),
      v.maxCodePoints(1600),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description(
        '<p>Applies one or more tags to specific resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      ),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.regex(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/),
      v.minCodePoints(0),
      v.maxCodePoints(1600),
    ),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(StringSchema),
      v.minLength(1),
      v.maxLength(50),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})
