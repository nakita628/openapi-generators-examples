import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AssociateTrackerConsumerResponseSchema = type({}).configure({
  ref: 'AssociateTrackerConsumerResponse',
})

export type AssociateTrackerConsumerResponse = typeof AssociateTrackerConsumerResponseSchema.infer

export const InternalServerExceptionSchema = type('unknown').configure({
  ref: 'InternalServerException',
})

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown').configure({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const IdSchema = type('string')
  .and(/^[-._\p{L}\p{N}]+$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'Id' })

export type Id = typeof IdSchema.infer

export const BatchItemErrorCodeSchema = type(
  "'AccessDeniedError' | 'ConflictError' | 'InternalServerError' | 'ResourceNotFoundError' | 'ThrottlingError' | 'ValidationError'",
).configure({ ref: 'BatchItemErrorCode' })

export type BatchItemErrorCode = typeof BatchItemErrorCodeSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const BatchItemErrorSchema = type({
  'Code?': type(BatchItemErrorCodeSchema).and(
    type('unknown').describe('The error code associated with the batch request error.'),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe('A message with the reason for the batch request error.'),
  ),
})
  .describe('Contains the batch request error details associated with the request.')
  .configure({ ref: 'BatchItemError' })

export type BatchItemError = typeof BatchItemErrorSchema.infer

export const BatchDeleteDevicePositionHistoryErrorSchema = type({
  DeviceId: type(IdSchema).and(type('unknown').describe('The ID of the device for this position.')),
  Error: BatchItemErrorSchema,
})
  .describe('Contains the tracker resource details.')
  .configure({ ref: 'BatchDeleteDevicePositionHistoryError' })

export type BatchDeleteDevicePositionHistoryError =
  typeof BatchDeleteDevicePositionHistoryErrorSchema.infer

export const BatchDeleteDevicePositionHistoryErrorListSchema = type(
  BatchDeleteDevicePositionHistoryErrorSchema,
)
  .array()
  .configure({ ref: 'BatchDeleteDevicePositionHistoryErrorList' })

export type BatchDeleteDevicePositionHistoryErrorList =
  typeof BatchDeleteDevicePositionHistoryErrorListSchema.infer

export const BatchDeleteDevicePositionHistoryResponseSchema = type({
  Errors: type(BatchDeleteDevicePositionHistoryErrorListSchema).and(
    type('unknown').describe(
      'Contains error details for each device history that failed to delete.',
    ),
  ),
}).configure({ ref: 'BatchDeleteDevicePositionHistoryResponse' })

export type BatchDeleteDevicePositionHistoryResponse =
  typeof BatchDeleteDevicePositionHistoryResponseSchema.infer

export const BatchDeleteGeofenceErrorSchema = type({
  Error: type(BatchItemErrorSchema).and(
    type('unknown').describe('Contains details associated to the batch error.'),
  ),
  GeofenceId: type(IdSchema).and(
    type('unknown').describe('The geofence associated with the error message.'),
  ),
})
  .describe(
    'Contains error details for each geofence that failed to delete from the geofence collection.',
  )
  .configure({ ref: 'BatchDeleteGeofenceError' })

export type BatchDeleteGeofenceError = typeof BatchDeleteGeofenceErrorSchema.infer

export const BatchDeleteGeofenceErrorListSchema = type(BatchDeleteGeofenceErrorSchema)
  .array()
  .configure({ ref: 'BatchDeleteGeofenceErrorList' })

export type BatchDeleteGeofenceErrorList = typeof BatchDeleteGeofenceErrorListSchema.infer

export const BatchDeleteGeofenceResponseSchema = type({
  Errors: type(BatchDeleteGeofenceErrorListSchema).and(
    type('unknown').describe('Contains error details for each geofence that failed to delete.'),
  ),
}).configure({ ref: 'BatchDeleteGeofenceResponse' })

export type BatchDeleteGeofenceResponse = typeof BatchDeleteGeofenceResponseSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const BatchEvaluateGeofencesErrorSchema = type({
  DeviceId: type(IdSchema).and(
    type('unknown').describe('The device associated with the position evaluation error.'),
  ),
  Error: type(BatchItemErrorSchema).and(
    type('unknown').describe('Contains details associated to the batch error.'),
  ),
  SampleTime: type(TimestampSchema).and(
    type('unknown').describe(
      'Specifies a timestamp for when the error occurred in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
})
  .describe(
    'Contains error details for each device that failed to evaluate its position against the geofences in a given geofence collection.',
  )
  .configure({ ref: 'BatchEvaluateGeofencesError' })

export type BatchEvaluateGeofencesError = typeof BatchEvaluateGeofencesErrorSchema.infer

export const BatchEvaluateGeofencesErrorListSchema = type(BatchEvaluateGeofencesErrorSchema)
  .array()
  .configure({ ref: 'BatchEvaluateGeofencesErrorList' })

export type BatchEvaluateGeofencesErrorList = typeof BatchEvaluateGeofencesErrorListSchema.infer

export const BatchEvaluateGeofencesResponseSchema = type({
  Errors: type(BatchEvaluateGeofencesErrorListSchema).and(
    type('unknown').describe(
      'Contains error details for each device that failed to evaluate its position against the given geofence collection.',
    ),
  ),
}).configure({ ref: 'BatchEvaluateGeofencesResponse' })

export type BatchEvaluateGeofencesResponse = typeof BatchEvaluateGeofencesResponseSchema.infer

export const PositionalAccuracyHorizontalDoubleSchema = type(
  'number >= 0 & number <= 10000',
).configure({ ref: 'PositionalAccuracyHorizontalDouble' })

export type PositionalAccuracyHorizontalDouble =
  typeof PositionalAccuracyHorizontalDoubleSchema.infer

export const PositionalAccuracySchema = type({
  Horizontal: type(PositionalAccuracyHorizontalDoubleSchema).and(
    type('unknown').describe(
      "Estimated maximum distance, in meters, between the measured position and the true position of a device, along the Earth's surface.",
    ),
  ),
})
  .describe('Defines the level of certainty of the position.')
  .configure({ ref: 'PositionalAccuracy' })

export type PositionalAccuracy = typeof PositionalAccuracySchema.infer

export const DoubleSchema = type('number').configure({ ref: 'Double' })

export type Double = typeof DoubleSchema.infer

export const PositionSchema = type(type(DoubleSchema).array())
  .and(type('unknown[] == 2'))
  .configure({ ref: 'Position' })

export type Position = typeof PositionSchema.infer

export const PropertyMapValueStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .configure({ ref: 'PropertyMapValueString' })

export type PropertyMapValueString = typeof PropertyMapValueStringSchema.infer

export const PropertyMapSchema = type({ '[string]': PropertyMapValueStringSchema }).configure({
  ref: 'PropertyMap',
})

export type PropertyMap = typeof PropertyMapSchema.infer

export const DevicePositionUpdateSchema = type({
  'Accuracy?': type(PositionalAccuracySchema).and(
    type('unknown').describe('The accuracy of the device position.'),
  ),
  DeviceId: type(IdSchema).and(
    type('unknown').describe('The device associated to the position update.'),
  ),
  Position: type(PositionSchema).and(
    type('unknown').describe(
      'The latest device position defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">WGS 84</a> format: <code>[X or longitude, Y or latitude]</code>.',
    ),
  ),
  'PositionProperties?': type(PropertyMapSchema).and(
    type('unknown').describe(
      '<p>Associates one of more properties with the position update. A property is a key-value pair stored with the position update and added to any geofence event the update may trigger.</p> <p>Format: <code>"key" : "value"</code> </p>',
    ),
  ),
  SampleTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
})
  .describe('Contains the position update details for a device.')
  .configure({ ref: 'DevicePositionUpdate' })

export type DevicePositionUpdate = typeof DevicePositionUpdateSchema.infer

export const DevicePositionSchema = type({
  'Accuracy?': type(PositionalAccuracySchema).and(
    type('unknown').describe('The accuracy of the device position.'),
  ),
  'DeviceId?': type(IdSchema).and(
    type('unknown').describe('The device whose position you retrieved.'),
  ),
  Position: type(PositionSchema).and(type('unknown').describe('The last known device position.')),
  'PositionProperties?': type(PropertyMapSchema).and(
    type('unknown').describe('The properties associated with the position.'),
  ),
  ReceivedTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the tracker resource received the device position in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
  SampleTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
})
  .describe('Contains the device position details.')
  .configure({ ref: 'DevicePosition' })

export type DevicePosition = typeof DevicePositionSchema.infer

export const DevicePositionListSchema = type(DevicePositionSchema)
  .array()
  .configure({ ref: 'DevicePositionList' })

export type DevicePositionList = typeof DevicePositionListSchema.infer

export const BatchGetDevicePositionErrorSchema = type({
  DeviceId: type(IdSchema).and(
    type('unknown').describe("The ID of the device that didn't return a position."),
  ),
  Error: type(BatchItemErrorSchema).and(
    type('unknown').describe('Contains details related to the error code.'),
  ),
})
  .describe("Contains error details for each device that didn't return a position.")
  .configure({ ref: 'BatchGetDevicePositionError' })

export type BatchGetDevicePositionError = typeof BatchGetDevicePositionErrorSchema.infer

export const BatchGetDevicePositionErrorListSchema = type(BatchGetDevicePositionErrorSchema)
  .array()
  .configure({ ref: 'BatchGetDevicePositionErrorList' })

export type BatchGetDevicePositionErrorList = typeof BatchGetDevicePositionErrorListSchema.infer

export const BatchGetDevicePositionResponseSchema = type({
  DevicePositions: type(DevicePositionListSchema).and(
    type('unknown').describe(
      'Contains device position details such as the device ID, position, and timestamps for when the position was received and sampled.',
    ),
  ),
  Errors: type(BatchGetDevicePositionErrorListSchema).and(
    type('unknown').describe(
      'Contains error details for each device that failed to send its position to the tracker resource.',
    ),
  ),
}).configure({ ref: 'BatchGetDevicePositionResponse' })

export type BatchGetDevicePositionResponse = typeof BatchGetDevicePositionResponseSchema.infer

export const BatchPutGeofenceErrorSchema = type({
  Error: type(BatchItemErrorSchema).and(
    type('unknown').describe('Contains details associated to the batch error.'),
  ),
  GeofenceId: type(IdSchema).and(
    type('unknown').describe('The geofence associated with the error message.'),
  ),
})
  .describe(
    'Contains error details for each geofence that failed to be stored in a given geofence collection.',
  )
  .configure({ ref: 'BatchPutGeofenceError' })

export type BatchPutGeofenceError = typeof BatchPutGeofenceErrorSchema.infer

export const BatchPutGeofenceErrorListSchema = type(BatchPutGeofenceErrorSchema)
  .array()
  .configure({ ref: 'BatchPutGeofenceErrorList' })

export type BatchPutGeofenceErrorList = typeof BatchPutGeofenceErrorListSchema.infer

export const BatchPutGeofenceSuccessSchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the geofence was stored in a geofence collection in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
  GeofenceId: type(IdSchema).and(
    type('unknown').describe('The geofence successfully stored in a geofence collection.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the geofence was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
})
  .describe(
    'Contains a summary of each geofence that was successfully stored in a given geofence collection.',
  )
  .configure({ ref: 'BatchPutGeofenceSuccess' })

export type BatchPutGeofenceSuccess = typeof BatchPutGeofenceSuccessSchema.infer

export const BatchPutGeofenceSuccessListSchema = type(BatchPutGeofenceSuccessSchema)
  .array()
  .configure({ ref: 'BatchPutGeofenceSuccessList' })

export type BatchPutGeofenceSuccessList = typeof BatchPutGeofenceSuccessListSchema.infer

export const BatchPutGeofenceResponseSchema = type({
  Errors: type(BatchPutGeofenceErrorListSchema).and(
    type('unknown').describe(
      'Contains additional error details for each geofence that failed to be stored in a geofence collection.',
    ),
  ),
  Successes: type(BatchPutGeofenceSuccessListSchema).and(
    type('unknown').describe(
      'Contains each geofence that was successfully stored in a geofence collection.',
    ),
  ),
}).configure({ ref: 'BatchPutGeofenceResponse' })

export type BatchPutGeofenceResponse = typeof BatchPutGeofenceResponseSchema.infer

export const CircleSchema = type({
  Center: type(PositionSchema).and(
    type('unknown').describe(
      'A single point geometry, specifying the center of the circle, using <a href="https://gisgeography.com/wgs84-world-geodetic-system/">WGS 84</a> coordinates, in the form <code>[longitude, latitude]</code>.',
    ),
  ),
  Radius: type(DoubleSchema).and(
    type('unknown').describe(
      'The radius of the circle in meters. Must be greater than zero and no larger than 100,000 (100 kilometers).',
    ),
  ),
})
  .describe('A circle on the earth, as defined by a center point and a radius.')
  .configure({ ref: 'Circle' })

export type Circle = typeof CircleSchema.infer

export const LinearRingSchema = type(type(PositionSchema).array())
  .and(type('unknown[] >= 4'))
  .configure({ ref: 'LinearRing' })

export type LinearRing = typeof LinearRingSchema.infer

export const LinearRingsSchema = type(type(LinearRingSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'LinearRings' })

export type LinearRings = typeof LinearRingsSchema.infer

export const GeofenceGeometrySchema = type({
  'Circle?': type(CircleSchema).and(
    type('unknown').describe('A circle on the earth, as defined by a center point and a radius.'),
  ),
  'Polygon?': type(LinearRingsSchema).and(
    type('unknown').describe(
      '<p>A polygon is a list of linear rings which are each made up of a list of vertices.</p> <p>Each vertex is a 2-dimensional point of the form: <code>[longitude, latitude]</code>. This is represented as an array of doubles of length 2 (so <code>[double, double]</code>).</p> <p>An array of 4 or more vertices, where the first and last vertex are the same (to form a closed boundary), is called a linear ring. The linear ring vertices must be listed in counter-clockwise order around the ring’s interior. The linear ring is represented as an array of vertices, or an array of arrays of doubles (<code>[[double, double], ...]</code>).</p> <p>A geofence consists of a single linear ring. To allow for future expansion, the Polygon parameter takes an array of linear rings, which is represented as an array of arrays of arrays of doubles (<code>[[[double, double], ...], ...]</code>).</p> <p>A linear ring for use in geofences can consist of between 4 and 1,000 vertices.</p>',
    ),
  ),
})
  .describe(
    "<p>Contains the geofence geometry details.</p> <p>A geofence geometry is made up of either a polygon or a circle. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Amazon Location doesn't currently support polygons with holes, multipolygons, polygons that are wound clockwise, or that cross the antimeridian. </p> </note>",
  )
  .configure({ ref: 'GeofenceGeometry' })

export type GeofenceGeometry = typeof GeofenceGeometrySchema.infer

export const BatchPutGeofenceRequestEntrySchema = type({
  GeofenceId: type(IdSchema).and(
    type('unknown').describe(
      'The identifier for the geofence to be stored in a given geofence collection.',
    ),
  ),
  Geometry: type(GeofenceGeometrySchema).and(
    type('unknown').describe(
      '<p>Contains the details of the position of the geofence. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Each <a href="https://docs.aws.amazon.com/location-geofences/latest/APIReference/API_GeofenceGeometry.html"> geofence polygon</a> can have a maximum of 1,000 vertices.</p> </note>',
    ),
  ),
})
  .describe('Contains geofence geometry details. ')
  .configure({ ref: 'BatchPutGeofenceRequestEntry' })

export type BatchPutGeofenceRequestEntry = typeof BatchPutGeofenceRequestEntrySchema.infer

export const BatchUpdateDevicePositionErrorSchema = type({
  DeviceId: type(IdSchema).and(
    type('unknown').describe('The device associated with the failed location update.'),
  ),
  Error: type(BatchItemErrorSchema).and(
    type('unknown').describe(
      'Contains details related to the error code such as the error code and error message.',
    ),
  ),
  SampleTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp at which the device position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
})
  .describe('Contains error details for each device that failed to update its position.')
  .configure({ ref: 'BatchUpdateDevicePositionError' })

export type BatchUpdateDevicePositionError = typeof BatchUpdateDevicePositionErrorSchema.infer

export const BatchUpdateDevicePositionErrorListSchema = type(BatchUpdateDevicePositionErrorSchema)
  .array()
  .configure({ ref: 'BatchUpdateDevicePositionErrorList' })

export type BatchUpdateDevicePositionErrorList =
  typeof BatchUpdateDevicePositionErrorListSchema.infer

export const BatchUpdateDevicePositionResponseSchema = type({
  Errors: type(BatchUpdateDevicePositionErrorListSchema).and(
    type('unknown').describe(
      'Contains error details for each device that failed to update its position.',
    ),
  ),
}).configure({ ref: 'BatchUpdateDevicePositionResponse' })

export type BatchUpdateDevicePositionResponse = typeof BatchUpdateDevicePositionResponseSchema.infer

export const LegDistanceDoubleSchema = type('number >= 0').configure({ ref: 'LegDistanceDouble' })

export type LegDistanceDouble = typeof LegDistanceDoubleSchema.infer

export const LegDurationSecondsDoubleSchema = type('number >= 0').configure({
  ref: 'LegDurationSecondsDouble',
})

export type LegDurationSecondsDouble = typeof LegDurationSecondsDoubleSchema.infer

export const LineStringSchema = type(type(PositionSchema).array())
  .and(type('unknown[] >= 2'))
  .configure({ ref: 'LineString' })

export type LineString = typeof LineStringSchema.infer

export const LegGeometrySchema = type({
  'LineString?': type(LineStringSchema).and(
    type('unknown').describe(
      '<p>An ordered list of positions used to plot a route on a map. </p> <p>The first position is closest to the start position for the leg, and the last position is the closest to the end position for the leg.</p> <ul> <li> <p>For example, <code>[[-123.117, 49.284],[-123.115, 49.285],[-123.115, 49.285]]</code> </p> </li> </ul>',
    ),
  ),
})
  .describe(
    'Contains the geometry details for each path between a pair of positions. Used in plotting a route leg on a map.',
  )
  .configure({ ref: 'LegGeometry' })

export type LegGeometry = typeof LegGeometrySchema.infer

export const StepDistanceDoubleSchema = type('number >= 0').configure({ ref: 'StepDistanceDouble' })

export type StepDistanceDouble = typeof StepDistanceDoubleSchema.infer

export const StepDurationSecondsDoubleSchema = type('number >= 0').configure({
  ref: 'StepDurationSecondsDouble',
})

export type StepDurationSecondsDouble = typeof StepDurationSecondsDoubleSchema.infer

export const StepGeometryOffsetIntegerSchema = type('number.integer >= 0').configure({
  ref: 'StepGeometryOffsetInteger',
})

export type StepGeometryOffsetInteger = typeof StepGeometryOffsetIntegerSchema.infer

export const StepSchema = type({
  Distance: type(StepDistanceDoubleSchema).and(
    type('unknown').describe(
      "The travel distance between the step's <code>StartPosition</code> and <code>EndPosition</code>.",
    ),
  ),
  DurationSeconds: type(StepDurationSecondsDoubleSchema).and(
    type('unknown').describe(
      "The estimated travel time, in seconds, from the step's <code>StartPosition</code> to the <code>EndPosition</code>. . The travel mode and departure time that you specify in the request determines the calculated time.",
    ),
  ),
  EndPosition: type(PositionSchema).and(
    type('unknown').describe(
      'The end position of a step. If the position the last step in the leg, this position is the same as the end position of the leg.',
    ),
  ),
  'GeometryOffset?': type(StepGeometryOffsetIntegerSchema).and(
    type('unknown').describe(
      "<p>Represents the start position, or index, in a sequence of steps within the leg's line string geometry. For example, the index of the first step in a leg geometry is <code>0</code>. </p> <p>Included in the response for queries that set <code>IncludeLegGeometry</code> to <code>True</code>. </p>",
    ),
  ),
  StartPosition: type(PositionSchema).and(
    type('unknown').describe(
      'The starting position of a step. If the position is the first step in the leg, this position is the same as the start position of the leg.',
    ),
  ),
})
  .describe(
    ' Represents an element of a leg within a route. A step contains instructions for how to move to the next step in the leg. ',
  )
  .configure({ ref: 'Step' })

export type Step = typeof StepSchema.infer

export const StepListSchema = type(StepSchema).array().configure({ ref: 'StepList' })

export type StepList = typeof StepListSchema.infer

export const LegSchema = type({
  Distance: type(LegDistanceDoubleSchema).and(
    type('unknown').describe(
      "<p>The distance between the leg's <code>StartPosition</code> and <code>EndPosition</code> along a calculated route. </p> <ul> <li> <p>The default measurement is <code>Kilometers</code> unless the request specifies a <code>DistanceUnit</code> of <code>Miles</code>.</p> </li> </ul>",
    ),
  ),
  DurationSeconds: type(LegDurationSecondsDoubleSchema).and(
    type('unknown').describe(
      "The estimated travel time between the leg's <code>StartPosition</code> and <code>EndPosition</code>. The travel mode and departure time that you specify in the request determines the calculated time.",
    ),
  ),
  EndPosition: type(PositionSchema).and(
    type('unknown').describe(
      '<p>The terminating position of the leg. Follows the format <code>[longitude,latitude]</code>.</p> <note> <p>If the <code>EndPosition</code> isn\'t located on a road, it\'s <a href="https://docs.aws.amazon.com/location/latest/developerguide/nap-to-nearby-road.html">snapped to a nearby road</a>. </p> </note>',
    ),
  ),
  'Geometry?': type(LegGeometrySchema).and(
    type('unknown').describe("Contains the calculated route's path as a linestring geometry."),
  ),
  StartPosition: type(PositionSchema).and(
    type('unknown').describe(
      '<p>The starting position of the leg. Follows the format <code>[longitude,latitude]</code>.</p> <note> <p>If the <code>StartPosition</code> isn\'t located on a road, it\'s <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">snapped to a nearby road</a>. </p> </note>',
    ),
  ),
  Steps: type(StepListSchema).and(
    type('unknown').describe(
      "Contains a list of steps, which represent subsections of a leg. Each step provides instructions for how to move to the next step in the leg such as the step's start position, end position, travel distance, travel duration, and geometry offset.",
    ),
  ),
})
  .describe(
    '<p>Contains the calculated route\'s details for each path between a pair of positions. The number of legs returned corresponds to one fewer than the total number of positions in the request. </p> <p>For example, a route with a departure position and destination position returns one leg with the positions <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">snapped to a nearby road</a>:</p> <ul> <li> <p>The <code>StartPosition</code> is the departure position.</p> </li> <li> <p>The <code>EndPosition</code> is the destination position.</p> </li> </ul> <p>A route with a waypoint between the departure and destination position returns two legs with the positions snapped to a nearby road:</p> <ul> <li> <p>Leg 1: The <code>StartPosition</code> is the departure position . The <code>EndPosition</code> is the waypoint positon.</p> </li> <li> <p>Leg 2: The <code>StartPosition</code> is the waypoint position. The <code>EndPosition</code> is the destination position.</p> </li> </ul>',
  )
  .configure({ ref: 'Leg' })

export type Leg = typeof LegSchema.infer

export const LegListSchema = type(LegSchema).array().configure({ ref: 'LegList' })

export type LegList = typeof LegListSchema.infer

export const CalculateRouteSummaryDistanceDoubleSchema = type('number >= 0').configure({
  ref: 'CalculateRouteSummaryDistanceDouble',
})

export type CalculateRouteSummaryDistanceDouble =
  typeof CalculateRouteSummaryDistanceDoubleSchema.infer

export const DistanceUnitSchema = type("'Kilometers' | 'Miles'").configure({ ref: 'DistanceUnit' })

export type DistanceUnit = typeof DistanceUnitSchema.infer

export const CalculateRouteSummaryDurationSecondsDoubleSchema = type('number >= 0').configure({
  ref: 'CalculateRouteSummaryDurationSecondsDouble',
})

export type CalculateRouteSummaryDurationSecondsDouble =
  typeof CalculateRouteSummaryDurationSecondsDoubleSchema.infer

export const BoundingBoxSchema = type(type(DoubleSchema).array())
  .and(type('unknown[] == 4'))
  .configure({ ref: 'BoundingBox' })

export type BoundingBox = typeof BoundingBoxSchema.infer

export const CalculateRouteSummarySchema = type({
  DataSource: type(StringSchema).and(
    type('unknown').describe(
      '<p>The data provider of traffic and road network data used to calculate the route. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
    ),
  ),
  Distance: type(CalculateRouteSummaryDistanceDoubleSchema).and(
    type('unknown').describe(
      '<p>The total distance covered by the route. The sum of the distance travelled between every stop on the route.</p> <note> <p>If Esri is the data source for the route calculator, the route distance can’t be greater than 400 km. If the route exceeds 400 km, the response is a <code>400 RoutesValidationException</code> error.</p> </note>',
    ),
  ),
  DistanceUnit: type(DistanceUnitSchema).and(
    type('unknown').describe('The unit of measurement for route distances.'),
  ),
  DurationSeconds: type(CalculateRouteSummaryDurationSecondsDoubleSchema).and(
    type('unknown').describe(
      'The total travel time for the route measured in seconds. The sum of the travel time between every stop on the route.',
    ),
  ),
  RouteBBox: type(BoundingBoxSchema).and(
    type('unknown').describe(
      '<p>Specifies a geographical box surrounding a route. Used to zoom into a route when displaying it in a map. For example, <code>[min x, min y, max x, max y]</code>.</p> <p>The first 2 <code>bbox</code> parameters describe the lower southwest corner: </p> <ul> <li> <p>The first <code>bbox</code> position is the X coordinate or longitude of the lower southwest corner. </p> </li> <li> <p>The second <code>bbox</code> position is the Y coordinate or latitude of the lower southwest corner. </p> </li> </ul> <p>The next 2 <code>bbox</code> parameters describe the upper northeast corner: </p> <ul> <li> <p>The third <code>bbox</code> position is the X coordinate, or longitude of the upper northeast corner. </p> </li> <li> <p>The fourth <code>bbox</code> position is the Y coordinate, or latitude of the upper northeast corner. </p> </li> </ul>',
    ),
  ),
})
  .describe('A summary of the calculated route.')
  .configure({ ref: 'CalculateRouteSummary' })

export type CalculateRouteSummary = typeof CalculateRouteSummarySchema.infer

export const CalculateRouteResponseSchema = type({
  Legs: type(LegListSchema).and(
    type('unknown').describe(
      '<p>Contains details about each path between a pair of positions included along a route such as: <code>StartPosition</code>, <code>EndPosition</code>, <code>Distance</code>, <code>DurationSeconds</code>, <code>Geometry</code>, and <code>Steps</code>. The number of legs returned corresponds to one fewer than the total number of positions in the request. </p> <p>For example, a route with a departure position and destination position returns one leg with the positions <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">snapped to a nearby road</a>:</p> <ul> <li> <p>The <code>StartPosition</code> is the departure position.</p> </li> <li> <p>The <code>EndPosition</code> is the destination position.</p> </li> </ul> <p>A route with a waypoint between the departure and destination position returns two legs with the positions snapped to a nearby road:</p> <ul> <li> <p>Leg 1: The <code>StartPosition</code> is the departure position . The <code>EndPosition</code> is the waypoint positon.</p> </li> <li> <p>Leg 2: The <code>StartPosition</code> is the waypoint position. The <code>EndPosition</code> is the destination position.</p> </li> </ul>',
    ),
  ),
  Summary: type(CalculateRouteSummarySchema).and(
    type('unknown').describe(
      'Contains information about the whole route, such as: <code>RouteBBox</code>, <code>DataSource</code>, <code>Distance</code>, <code>DistanceUnit</code>, and <code>DurationSeconds</code>.',
    ),
  ),
})
  .describe(
    'Returns the result of the route calculation. Metadata includes legs and route summary.',
  )
  .configure({ ref: 'CalculateRouteResponse' })

export type CalculateRouteResponse = typeof CalculateRouteResponseSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const TruckDimensionsHeightDoubleSchema = type('number >= 0').configure({
  ref: 'TruckDimensionsHeightDouble',
})

export type TruckDimensionsHeightDouble = typeof TruckDimensionsHeightDoubleSchema.infer

export const TruckDimensionsLengthDoubleSchema = type('number >= 0').configure({
  ref: 'TruckDimensionsLengthDouble',
})

export type TruckDimensionsLengthDouble = typeof TruckDimensionsLengthDoubleSchema.infer

export const DimensionUnitSchema = type("'Meters' | 'Feet'").configure({ ref: 'DimensionUnit' })

export type DimensionUnit = typeof DimensionUnitSchema.infer

export const TruckDimensionsWidthDoubleSchema = type('number >= 0').configure({
  ref: 'TruckDimensionsWidthDouble',
})

export type TruckDimensionsWidthDouble = typeof TruckDimensionsWidthDoubleSchema.infer

export const TruckDimensionsSchema = type({
  'Height?': type(TruckDimensionsHeightDoubleSchema).and(
    type('unknown').describe(
      '<p>The height of the truck.</p> <ul> <li> <p>For example, <code>4.5</code>.</p> </li> </ul> <note> <p> For routes calculated with a HERE resource, this value must be between 0 and 50 meters. </p> </note>',
    ),
  ),
  'Length?': type(TruckDimensionsLengthDoubleSchema).and(
    type('unknown').describe(
      '<p>The length of the truck.</p> <ul> <li> <p>For example, <code>15.5</code>.</p> </li> </ul> <note> <p> For routes calculated with a HERE resource, this value must be between 0 and 300 meters. </p> </note>',
    ),
  ),
  'Unit?': type(DimensionUnitSchema).and(
    type('unknown').describe(
      '<p> Specifies the unit of measurement for the truck dimensions.</p> <p>Default Value: <code>Meters</code> </p>',
    ),
  ),
  'Width?': type(TruckDimensionsWidthDoubleSchema).and(
    type('unknown').describe(
      '<p>The width of the truck.</p> <ul> <li> <p>For example, <code>4.5</code>.</p> </li> </ul> <note> <p> For routes calculated with a HERE resource, this value must be between 0 and 50 meters. </p> </note>',
    ),
  ),
})
  .describe(
    "Contains details about the truck dimensions in the unit of measurement that you specify. Used to filter out roads that can't support or allow the specified dimensions for requests that specify <code>TravelMode</code> as <code>Truck</code>.",
  )
  .configure({ ref: 'TruckDimensions' })

export type TruckDimensions = typeof TruckDimensionsSchema.infer

export const TruckWeightTotalDoubleSchema = type('number >= 0').configure({
  ref: 'TruckWeightTotalDouble',
})

export type TruckWeightTotalDouble = typeof TruckWeightTotalDoubleSchema.infer

export const VehicleWeightUnitSchema = type("'Kilograms' | 'Pounds'").configure({
  ref: 'VehicleWeightUnit',
})

export type VehicleWeightUnit = typeof VehicleWeightUnitSchema.infer

export const TruckWeightSchema = type({
  'Total?': type(TruckWeightTotalDoubleSchema).and(
    type('unknown').describe(
      '<p>The total weight of the truck. </p> <ul> <li> <p>For example, <code>3500</code>.</p> </li> </ul>',
    ),
  ),
  'Unit?': type(VehicleWeightUnitSchema).and(
    type('unknown').describe(
      '<p>The unit of measurement to use for the truck weight.</p> <p>Default Value: <code>Kilograms</code> </p>',
    ),
  ),
})
  .describe(
    "Contains details about the truck's weight specifications. Used to avoid roads that can't support or allow the total weight for requests that specify <code>TravelMode</code> as <code>Truck</code>.",
  )
  .configure({ ref: 'TruckWeight' })

export type TruckWeight = typeof TruckWeightSchema.infer

export const RouteMatrixEntryDistanceDoubleSchema = type('number >= 0').configure({
  ref: 'RouteMatrixEntryDistanceDouble',
})

export type RouteMatrixEntryDistanceDouble = typeof RouteMatrixEntryDistanceDoubleSchema.infer

export const RouteMatrixEntryDurationSecondsDoubleSchema = type('number >= 0').configure({
  ref: 'RouteMatrixEntryDurationSecondsDouble',
})

export type RouteMatrixEntryDurationSecondsDouble =
  typeof RouteMatrixEntryDurationSecondsDoubleSchema.infer

export const RouteMatrixErrorCodeSchema = type(
  "'RouteNotFound' | 'RouteTooLong' | 'PositionsNotFound' | 'DestinationPositionNotFound' | 'DeparturePositionNotFound' | 'OtherValidationError'",
).configure({ ref: 'RouteMatrixErrorCode' })

export type RouteMatrixErrorCode = typeof RouteMatrixErrorCodeSchema.infer

export const RouteMatrixEntryErrorSchema = type({
  Code: type(RouteMatrixErrorCodeSchema).and(
    type('unknown').describe('The type of error which occurred for the route calculation.'),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe('A message about the error that occurred for the route calculation.'),
  ),
})
  .describe(
    '<p>An error corresponding to the calculation of a route between the <code>DeparturePosition</code> and <code>DestinationPosition</code>.</p> <p>The error code can be one of the following:</p> <ul> <li> <p> <code>RouteNotFound</code> - Unable to find a valid route with the given parameters.</p> </li> </ul> <ul> <li> <p> <code>RouteTooLong</code> - Route calculation went beyond the maximum size of a route and was terminated before completion.</p> </li> </ul> <ul> <li> <p> <code>PositionsNotFound</code> - One or more of the input positions were not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>DestinationPositionNotFound</code> - The destination position was not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>DeparturePositionNotFound</code> - The departure position was not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>OtherValidationError</code> - The given inputs were not valid or a route was not found. More information is given in the error <code>Message</code> </p> </li> </ul>',
  )
  .configure({ ref: 'RouteMatrixEntryError' })

export type RouteMatrixEntryError = typeof RouteMatrixEntryErrorSchema.infer

export const RouteMatrixEntrySchema = type({
  'Distance?': type(RouteMatrixEntryDistanceDoubleSchema).and(
    type('unknown').describe('The total distance of travel for the route.'),
  ),
  'DurationSeconds?': type(RouteMatrixEntryDurationSecondsDoubleSchema).and(
    type('unknown').describe('The expected duration of travel for the route.'),
  ),
  'Error?': type(RouteMatrixEntryErrorSchema).and(
    type('unknown').describe(
      'An error corresponding to the calculation of a route between the <code>DeparturePosition</code> and <code>DestinationPosition</code>.',
    ),
  ),
})
  .describe(
    'The result for the calculated route of one <code>DeparturePosition</code> <code>DestinationPosition</code> pair.',
  )
  .configure({ ref: 'RouteMatrixEntry' })

export type RouteMatrixEntry = typeof RouteMatrixEntrySchema.infer

export const RouteMatrixRowSchema = type(RouteMatrixEntrySchema)
  .array()
  .configure({ ref: 'RouteMatrixRow' })

export type RouteMatrixRow = typeof RouteMatrixRowSchema.infer

export const RouteMatrixSchema = type(RouteMatrixRowSchema)
  .array()
  .configure({ ref: 'RouteMatrix' })

export type RouteMatrix = typeof RouteMatrixSchema.infer

export const CalculateRouteMatrixResponseSnappedDeparturePositionsListSchema = type(
  type(PositionSchema).array(),
)
  .and(type('1 <= unknown[] <= 350'))
  .configure({ ref: 'CalculateRouteMatrixResponseSnappedDeparturePositionsList' })

export type CalculateRouteMatrixResponseSnappedDeparturePositionsList =
  typeof CalculateRouteMatrixResponseSnappedDeparturePositionsListSchema.infer

export const CalculateRouteMatrixResponseSnappedDestinationPositionsListSchema = type(
  type(PositionSchema).array(),
)
  .and(type('1 <= unknown[] <= 350'))
  .configure({ ref: 'CalculateRouteMatrixResponseSnappedDestinationPositionsList' })

export type CalculateRouteMatrixResponseSnappedDestinationPositionsList =
  typeof CalculateRouteMatrixResponseSnappedDestinationPositionsListSchema.infer

export const CalculateRouteMatrixSummaryErrorCountIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 160000',
).configure({ ref: 'CalculateRouteMatrixSummaryErrorCountInteger' })

export type CalculateRouteMatrixSummaryErrorCountInteger =
  typeof CalculateRouteMatrixSummaryErrorCountIntegerSchema.infer

export const CalculateRouteMatrixSummaryRouteCountIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 160000',
).configure({ ref: 'CalculateRouteMatrixSummaryRouteCountInteger' })

export type CalculateRouteMatrixSummaryRouteCountInteger =
  typeof CalculateRouteMatrixSummaryRouteCountIntegerSchema.infer

export const CalculateRouteMatrixSummarySchema = type({
  DataSource: type(StringSchema).and(
    type('unknown').describe(
      '<p>The data provider of traffic and road network data used to calculate the routes. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
    ),
  ),
  DistanceUnit: type(DistanceUnitSchema).and(
    type('unknown').describe('The unit of measurement for route distances.'),
  ),
  ErrorCount: type(CalculateRouteMatrixSummaryErrorCountIntegerSchema).and(
    type('unknown').describe(
      'The count of error results in the route matrix. If this number is 0, all routes were calculated successfully.',
    ),
  ),
  RouteCount: type(CalculateRouteMatrixSummaryRouteCountIntegerSchema).and(
    type('unknown').describe(
      'The count of cells in the route matrix. Equal to the number of <code>DeparturePositions</code> multiplied by the number of <code>DestinationPositions</code>.',
    ),
  ),
})
  .describe('A summary of the calculated route matrix.')
  .configure({ ref: 'CalculateRouteMatrixSummary' })

export type CalculateRouteMatrixSummary = typeof CalculateRouteMatrixSummarySchema.infer

export const CalculateRouteMatrixResponseSchema = type({
  RouteMatrix: type(RouteMatrixSchema).and(
    type('unknown').describe(
      'The calculated route matrix containing the results for all pairs of <code>DeparturePositions</code> to <code>DestinationPositions</code>. Each row corresponds to one entry in <code>DeparturePositions</code>. Each entry in the row corresponds to the route from that entry in <code>DeparturePositions</code> to an entry in <code>DestinationPositions</code>. ',
    ),
  ),
  'SnappedDeparturePositions?': type(
    CalculateRouteMatrixResponseSnappedDeparturePositionsListSchema,
  ).and(
    type('unknown').describe(
      'For routes calculated using an Esri route calculator resource, departure positions are snapped to the closest road. For Esri route calculator resources, this returns the list of departure/origin positions used for calculation of the <code>RouteMatrix</code>.',
    ),
  ),
  'SnappedDestinationPositions?': type(
    CalculateRouteMatrixResponseSnappedDestinationPositionsListSchema,
  ).and(
    type('unknown').describe(
      'The list of destination positions for the route matrix used for calculation of the <code>RouteMatrix</code>.',
    ),
  ),
  Summary: type(CalculateRouteMatrixSummarySchema).and(
    type('unknown').describe(
      'Contains information about the route matrix, <code>DataSource</code>, <code>DistanceUnit</code>, <code>RouteCount</code> and <code>ErrorCount</code>.',
    ),
  ),
})
  .describe('Returns the result of the route matrix calculation.')
  .configure({ ref: 'CalculateRouteMatrixResponse' })

export type CalculateRouteMatrixResponse = typeof CalculateRouteMatrixResponseSchema.infer

export const ArnSchema = type('string')
  .and(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'Arn' })

export type Arn = typeof ArnSchema.infer

export const ResourceNameSchema = type('string')
  .and(/^[-._\w]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'ResourceName' })

export type ResourceName = typeof ResourceNameSchema.infer

export const CreateGeofenceCollectionResponseSchema = type({
  CollectionArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the geofence collection resource. Used when you need to specify a resource across all Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollection</code> </p> </li> </ul>',
    ),
  ),
  CollectionName: type(ResourceNameSchema).and(
    type('unknown').describe('The name for the geofence collection.'),
  ),
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the geofence collection was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
}).configure({ ref: 'CreateGeofenceCollectionResponse' })

export type CreateGeofenceCollectionResponse = typeof CreateGeofenceCollectionResponseSchema.infer

export const TagValueSchema = type('string')
  .and(/^[A-Za-z0-9 _=@:.+-\/]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const ApiKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'ApiKey' })

export type ApiKey = typeof ApiKeySchema.infer

export const CreateKeyResponseSchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the API key resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
  Key: type(ApiKeySchema).and(
    type('unknown').describe(
      'The key value/string of an API key. This value is used when making API calls to authorize the call. For example, see <a href="https://docs.aws.amazon.com/location/latest/APIReference/API_GetMapGlyphs.html">GetMapGlyphs</a>.',
    ),
  ),
  KeyArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the API key resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:key/ExampleKey</code> </p> </li> </ul>',
    ),
  ),
  KeyName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the API key resource.'),
  ),
}).configure({ ref: 'CreateKeyResponse' })

export type CreateKeyResponse = typeof CreateKeyResponseSchema.infer

export const ApiKeyActionSchema = type('string')
  .and(/^geo:GetMap\*$/)
  .configure({ ref: 'ApiKeyAction' })

export type ApiKeyAction = typeof ApiKeyActionSchema.infer

export const ApiKeyRestrictionsAllowActionsListSchema = type(type(ApiKeyActionSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'ApiKeyRestrictionsAllowActionsList' })

export type ApiKeyRestrictionsAllowActionsList =
  typeof ApiKeyRestrictionsAllowActionsListSchema.infer

export const RefererPatternSchema = type('string')
  .and(/^([$\-._+!*\u0060(),;\/?:@=&\w]|%([0-9a-fA-F?]{2}|[0-9a-fA-F?]?[*]))+$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
  .configure({ ref: 'RefererPattern' })

export type RefererPattern = typeof RefererPatternSchema.infer

export const ApiKeyRestrictionsAllowReferersListSchema = type(type(RefererPatternSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .configure({ ref: 'ApiKeyRestrictionsAllowReferersList' })

export type ApiKeyRestrictionsAllowReferersList =
  typeof ApiKeyRestrictionsAllowReferersListSchema.infer

export const GeoArnSchema = type('string')
  .and(
    /^arn(:[a-z0-9]+([.-][a-z0-9]+)*):geo(:([a-z0-9]+([.-][a-z0-9]+)*))(:[0-9]+):((\*)|([-a-z]+[\/][*-._\w]+))$/,
  )
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'GeoArn' })

export type GeoArn = typeof GeoArnSchema.infer

export const ApiKeyRestrictionsAllowResourcesListSchema = type(type(GeoArnSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .configure({ ref: 'ApiKeyRestrictionsAllowResourcesList' })

export type ApiKeyRestrictionsAllowResourcesList =
  typeof ApiKeyRestrictionsAllowResourcesListSchema.infer

export const CreateMapResponseSchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the map resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
    ),
  ),
  MapArn: type(GeoArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the map resource. Used to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:map/ExampleMap</code> </p> </li> </ul>',
    ),
  ),
  MapName: type(ResourceNameSchema).and(type('unknown').describe('The name of the map resource.')),
}).configure({ ref: 'CreateMapResponse' })

export type CreateMapResponse = typeof CreateMapResponseSchema.infer

export const MapStyleSchema = type('string')
  .and(/^[-._\w]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'MapStyle' })

export type MapStyle = typeof MapStyleSchema.infer

export const CreatePlaceIndexResponseSchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the place index resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
  IndexArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the place index resource. Used to specify a resource across Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:place-index/ExamplePlaceIndex</code> </p> </li> </ul>',
    ),
  ),
  IndexName: type(ResourceNameSchema).and(
    type('unknown').describe('The name for the place index resource.'),
  ),
}).configure({ ref: 'CreatePlaceIndexResponse' })

export type CreatePlaceIndexResponse = typeof CreatePlaceIndexResponseSchema.infer

export const IntendedUseSchema = type("'SingleUse' | 'Storage'").configure({ ref: 'IntendedUse' })

export type IntendedUse = typeof IntendedUseSchema.infer

export const CreateRouteCalculatorResponseSchema = type({
  CalculatorArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the route calculator resource. Use the ARN when you specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:route-calculator/ExampleCalculator</code> </p> </li> </ul>',
    ),
  ),
  CalculatorName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the route calculator resource. </p> <ul> <li> <p>For example, <code>ExampleRouteCalculator</code>.</p> </li> </ul>',
    ),
  ),
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The timestamp when the route calculator resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'CreateRouteCalculatorResponse' })

export type CreateRouteCalculatorResponse = typeof CreateRouteCalculatorResponseSchema.infer

export const CreateTrackerResponseSchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the tracker resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
  TrackerArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:tracker/ExampleTracker</code> </p> </li> </ul>',
    ),
  ),
  TrackerName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the tracker resource.'),
  ),
}).configure({ ref: 'CreateTrackerResponse' })

export type CreateTrackerResponse = typeof CreateTrackerResponseSchema.infer

export const DeleteGeofenceCollectionResponseSchema = type({}).configure({
  ref: 'DeleteGeofenceCollectionResponse',
})

export type DeleteGeofenceCollectionResponse = typeof DeleteGeofenceCollectionResponseSchema.infer

export const DeleteKeyResponseSchema = type({}).configure({ ref: 'DeleteKeyResponse' })

export type DeleteKeyResponse = typeof DeleteKeyResponseSchema.infer

export const DeleteMapResponseSchema = type({}).configure({ ref: 'DeleteMapResponse' })

export type DeleteMapResponse = typeof DeleteMapResponseSchema.infer

export const DeletePlaceIndexResponseSchema = type({}).configure({
  ref: 'DeletePlaceIndexResponse',
})

export type DeletePlaceIndexResponse = typeof DeletePlaceIndexResponseSchema.infer

export const DeleteRouteCalculatorResponseSchema = type({}).configure({
  ref: 'DeleteRouteCalculatorResponse',
})

export type DeleteRouteCalculatorResponse = typeof DeleteRouteCalculatorResponseSchema.infer

export const DeleteTrackerResponseSchema = type({}).configure({ ref: 'DeleteTrackerResponse' })

export type DeleteTrackerResponse = typeof DeleteTrackerResponseSchema.infer

export const ResourceDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'ResourceDescription' })

export type ResourceDescription = typeof ResourceDescriptionSchema.infer

export const KmsKeyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'KmsKeyId' })

export type KmsKeyId = typeof KmsKeyIdSchema.infer

export const PricingPlanSchema = type(
  "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
).configure({ ref: 'PricingPlan' })

export type PricingPlan = typeof PricingPlanSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema }).configure({ ref: 'TagMap' })

export type TagMap = typeof TagMapSchema.infer

export const DescribeGeofenceCollectionResponseSchema = type({
  CollectionArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the geofence collection resource. Used when you need to specify a resource across all Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollection</code> </p> </li> </ul>',
    ),
  ),
  CollectionName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the geofence collection.'),
  ),
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the geofence resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
  Description: type(ResourceDescriptionSchema).and(
    type('unknown').describe('The optional description for the geofence collection.'),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a> assigned to the Amazon Location resource',
    ),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
    ),
  ),
  'PricingPlanDataSource?': type(StringSchema).and(
    type('unknown').describe('No longer used. Always returns an empty string.Deprecated. Unused.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'Displays the key, value pairs of tags associated with this resource.',
    ),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the geofence collection was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
}).configure({ ref: 'DescribeGeofenceCollectionResponse' })

export type DescribeGeofenceCollectionResponse =
  typeof DescribeGeofenceCollectionResponseSchema.infer

export const ApiKeyRestrictionsSchema = type({
  AllowActions: type(ApiKeyRestrictionsAllowActionsListSchema).and(
    type('unknown').describe(
      '<p>A list of allowed actions that an API key resource grants permissions to perform</p> <note> <p>Currently, the only valid action is <code>geo:GetMap*</code> as an input to the list. For example, <code>["geo:GetMap*"]</code> is valid but <code>["geo:GetMapTile"]</code> is not.</p> </note>',
    ),
  ),
  'AllowReferers?': type(ApiKeyRestrictionsAllowReferersListSchema).and(
    type('unknown').describe(
      '<p>An optional list of allowed HTTP referers for which requests must originate from. Requests using this API key from other domains will not be allowed.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9) or any symbols in this list <code>$\\-._+!*`(),;/?:@=&amp;</code> </p> </li> <li> <p>May contain a percent (%) if followed by 2 hexadecimal digits (A-F, a-f, 0-9); this is used for URL encoding purposes.</p> </li> <li> <p>May contain wildcard characters question mark (?) and asterisk (*).</p> <p>Question mark (?) will replace any single character (including hexadecimal digits).</p> <p>Asterisk (*) will replace any multiple characters (including multiple hexadecimal digits).</p> </li> <li> <p>No spaces allowed. For example, <code>https://example.com</code>.</p> </li> </ul>',
    ),
  ),
  AllowResources: type(ApiKeyRestrictionsAllowResourcesListSchema).and(
    type('unknown').describe(
      '<p>A list of allowed resource ARNs that a API key bearer can perform actions on</p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p> <note> <p>In this preview, you can allow only map resources.</p> </note> <p>Requirements:</p> <ul> <li> <p>Must be prefixed with <code>arn</code>.</p> </li> <li> <p> <code>partition</code> and <code>service</code> must not be empty and should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>region</code> and <code>account-id</code> can be empty or should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>resource-id</code> can begin with any character except for forward slash (/) and contain any characters after, including forward slashes to form a path.</p> <p> <code>resource-id</code> can also include wildcard characters, denoted by an asterisk (*).</p> </li> <li> <p> <code>arn</code>, <code>partition</code>, <code>service</code>, <code>region</code>, <code>account-id</code> and <code>resource-id</code> must be delimited by a colon (:).</p> </li> <li> <p>No spaces allowed. For example, <code>arn:aws:geo:region:<i>account-id</i>:map/ExampleMap*</code>.</p> </li> </ul>',
    ),
  ),
})
  .describe(
    'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
  )
  .configure({ ref: 'ApiKeyRestrictions' })

export type ApiKeyRestrictions = typeof ApiKeyRestrictionsSchema.infer

export const DescribeKeyResponseSchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the API key resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('The optional description for the API key resource.'),
  ),
  ExpireTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
  Key: type(ApiKeySchema).and(type('unknown').describe('The key value/string of an API key.')),
  KeyArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the API key resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:key/ExampleKey</code> </p> </li> </ul>',
    ),
  ),
  KeyName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the API key resource.'),
  ),
  Restrictions: ApiKeyRestrictionsSchema,
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Tags associated with the API key resource.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the API key resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
}).configure({ ref: 'DescribeKeyResponse' })

export type DescribeKeyResponse = typeof DescribeKeyResponseSchema.infer

export const MapConfigurationSchema = type({
  Style: type(MapStyleSchema).and(
    type('unknown').describe(
      '<p>Specifies the map style selected from an available data provider.</p> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri map styles</a>:</p> <ul> <li> <p> <code>VectorEsriDarkGrayCanvas</code> – The Esri Dark Gray Canvas map style. A vector basemap with a dark gray, neutral background with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>RasterEsriImagery</code> – The Esri Imagery map style. A raster basemap that provides one meter or better satellite and aerial imagery in many parts of the world and lower resolution satellite imagery worldwide. </p> </li> <li> <p> <code>VectorEsriLightGrayCanvas</code> – The Esri Light Gray Canvas map style, which provides a detailed vector basemap with a light gray, neutral background style with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>VectorEsriTopographic</code> – The Esri Light map style, which provides a detailed vector basemap with a classic Esri map style.</p> </li> <li> <p> <code>VectorEsriStreets</code> – The Esri World Streets map style, which provides a detailed vector basemap for the world symbolized with a classic Esri street map style. The vector tile layer is similar in content and style to the World Street Map raster map.</p> </li> <li> <p> <code>VectorEsriNavigation</code> – The Esri World Navigation map style, which provides a detailed basemap for the world symbolized with a custom navigation map style that\'s designed for use during the day in mobile devices.</p> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies map styles</a>:</p> <ul> <li> <p> <code>VectorHereContrast</code> – The HERE Contrast (Berlin) map style is a high contrast detailed base map of the world that blends 3D and 2D rendering.</p> <note> <p>The <code>VectorHereContrast</code> style has been renamed from <code>VectorHereBerlin</code>. <code>VectorHereBerlin</code> has been deprecated, but will continue to work in applications that use it.</p> </note> </li> <li> <p> <code>VectorHereExplore</code> – A default HERE map style containing a neutral, global map and its features including roads, buildings, landmarks, and water features. It also now includes a fully designed map of Japan.</p> </li> <li> <p> <code>VectorHereExploreTruck</code> – A global map containing truck restrictions and attributes (e.g. width / height / HAZMAT) symbolized with highlighted segments and icons on top of HERE Explore to support use cases within transport and logistics.</p> </li> <li> <p> <code>RasterHereExploreSatellite</code> – A global map containing high resolution satellite imagery.</p> </li> <li> <p> <code>HybridHereExploreSatellite</code> – A global map displaying the road network, street names, and city labels over satellite imagery. This style will automatically retrieve both raster and vector tiles, and your charges will be based on total tiles retrieved.</p> <note> <p>Hybrid styles use both vector and raster tiles when rendering the map that you see. This means that more tiles are retrieved than when using either vector or raster tiles alone. Your charges will include all tiles retrieved.</p> </note> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps map styles</a>:</p> <ul> <li> <p> <code>VectorGrabStandardLight</code> – The Grab Standard Light map style provides a basemap with detailed land use coloring, area names, roads, landmarks, and points of interest covering Southeast Asia.</p> </li> <li> <p> <code>VectorGrabStandardDark</code> – The Grab Standard Dark map style provides a dark variation of the standard basemap covering Southeast Asia.</p> </li> </ul> <note> <p>Grab provides maps only for countries in Southeast Asia, and is only available in the Asia Pacific (Singapore) Region (<code>ap-southeast-1</code>). For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and area covered</a>.</p> </note> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/open-data.html">Open Data map styles</a>:</p> <ul> <li> <p> <code>VectorOpenDataStandardLight</code> – The Open Data Standard Light map style provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataStandardDark</code> – Open Data Standard Dark is a dark-themed map style that provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataVisualizationLight</code> – The Open Data Visualization Light map style is a light-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> <li> <p> <code>VectorOpenDataVisualizationDark</code> – The Open Data Visualization Dark map style is a dark-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> </ul>',
    ),
  ),
})
  .describe('Specifies the map tile style selected from an available provider.')
  .configure({ ref: 'MapConfiguration' })

export type MapConfiguration = typeof MapConfigurationSchema.infer

export const DescribeMapResponseSchema = type({
  Configuration: type(MapConfigurationSchema).and(
    type('unknown').describe('Specifies the map tile style selected from a partner data provider.'),
  ),
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the map resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
    ),
  ),
  DataSource: type(StringSchema).and(
    type('unknown').describe('Specifies the data provider for the associated map tiles.'),
  ),
  Description: type(ResourceDescriptionSchema).and(
    type('unknown').describe('The optional description for the map resource.'),
  ),
  MapArn: type(GeoArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the map resource. Used to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:map/ExampleMap</code> </p> </li> </ul>',
    ),
  ),
  MapName: type(ResourceNameSchema).and(
    type('unknown').describe('The map style selected from an available provider.'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Tags associated with the map resource.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the map resource was last update in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
    ),
  ),
}).configure({ ref: 'DescribeMapResponse' })

export type DescribeMapResponse = typeof DescribeMapResponseSchema.infer

export const DataSourceConfigurationSchema = type({
  'IntendedUse?': type(IntendedUseSchema).and(
    type('unknown').describe(
      "<p>Specifies how the results of an operation will be stored by the caller. </p> <p>Valid values include:</p> <ul> <li> <p> <code>SingleUse</code> specifies that the results won't be stored. </p> </li> <li> <p> <code>Storage</code> specifies that the result can be cached or stored in a database.</p> </li> </ul> <p>Default value: <code>SingleUse</code> </p>",
    ),
  ),
})
  .describe(
    '<p>Specifies the data storage option chosen for requesting Places.</p> <important> <p>When using Amazon Location Places:</p> <ul> <li> <p>If using HERE Technologies as a data provider, you can\'t store results for locations in Japan by setting <code>IntendedUse</code> to <code>Storage</code>. parameter.</p> </li> <li> <p>Under the <code>MobileAssetTracking</code> or <code>MobilAssetManagement</code> pricing plan, you can\'t store results from your place index resources by setting <code>IntendedUse</code> to <code>Storage</code>. This returns a validation exception error.</p> </li> </ul> <p>For more information, see the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a> for Amazon Location Service.</p> </important>',
  )
  .configure({ ref: 'DataSourceConfiguration' })

export type DataSourceConfiguration = typeof DataSourceConfigurationSchema.infer

export const DescribePlaceIndexResponseSchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the place index resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
  DataSource: type(StringSchema).and(
    type('unknown').describe(
      '<p>The data provider of geospatial data. Values can be one of the following:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
    ),
  ),
  DataSourceConfiguration: type(DataSourceConfigurationSchema).and(
    type('unknown').describe('The specified data storage option for requesting Places.'),
  ),
  Description: type(ResourceDescriptionSchema).and(
    type('unknown').describe('The optional description for the place index resource.'),
  ),
  IndexArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the place index resource. Used to specify a resource across Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:place-index/ExamplePlaceIndex</code> </p> </li> </ul>',
    ),
  ),
  IndexName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the place index resource being described.'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Tags associated with place index resource.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the place index resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
}).configure({ ref: 'DescribePlaceIndexResponse' })

export type DescribePlaceIndexResponse = typeof DescribePlaceIndexResponseSchema.infer

export const DescribeRouteCalculatorResponseSchema = type({
  CalculatorArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the Route calculator resource. Use the ARN when you specify a resource across Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:route-calculator/ExampleCalculator</code> </p> </li> </ul>',
    ),
  ),
  CalculatorName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the route calculator resource being described.'),
  ),
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The timestamp when the route calculator resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
    ),
  ),
  DataSource: type(StringSchema).and(
    type('unknown').describe(
      '<p>The data provider of traffic and road network data. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
    ),
  ),
  Description: type(ResourceDescriptionSchema).and(
    type('unknown').describe('The optional description of the route calculator resource.'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Tags associated with route calculator resource.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The timestamp when the route calculator resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'DescribeRouteCalculatorResponse' })

export type DescribeRouteCalculatorResponse = typeof DescribeRouteCalculatorResponseSchema.infer

export const PositionFilteringSchema = type(
  "'TimeBased' | 'DistanceBased' | 'AccuracyBased'",
).configure({ ref: 'PositionFiltering' })

export type PositionFiltering = typeof PositionFilteringSchema.infer

export const DescribeTrackerResponseSchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the tracker resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
  Description: type(ResourceDescriptionSchema).and(
    type('unknown').describe('The optional description for the tracker resource.'),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a> assigned to the Amazon Location resource.',
    ),
  ),
  'PositionFiltering?': type(PositionFilteringSchema).and(
    type('unknown').describe('The position filtering method of the tracker resource.'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
    ),
  ),
  'PricingPlanDataSource?': type(StringSchema).and(
    type('unknown').describe('No longer used. Always returns an empty string.Deprecated. Unused.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags associated with the tracker resource.'),
  ),
  TrackerArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:tracker/ExampleTracker</code> </p> </li> </ul>',
    ),
  ),
  TrackerName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the tracker resource.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the tracker resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
}).configure({ ref: 'DescribeTrackerResponse' })

export type DescribeTrackerResponse = typeof DescribeTrackerResponseSchema.infer

export const DisassociateTrackerConsumerResponseSchema = type({}).configure({
  ref: 'DisassociateTrackerConsumerResponse',
})

export type DisassociateTrackerConsumerResponse =
  typeof DisassociateTrackerConsumerResponseSchema.infer

export const GetDevicePositionResponseSchema = type({
  'Accuracy?': type(PositionalAccuracySchema).and(
    type('unknown').describe('The accuracy of the device position.'),
  ),
  'DeviceId?': type(IdSchema).and(
    type('unknown').describe('The device whose position you retrieved.'),
  ),
  Position: type(PositionSchema).and(type('unknown').describe('The last known device position.')),
  'PositionProperties?': type(PropertyMapSchema).and(
    type('unknown').describe('The properties associated with the position.'),
  ),
  ReceivedTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the tracker resource received the device position in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601 </a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
  SampleTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601 </a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
}).configure({ ref: 'GetDevicePositionResponse' })

export type GetDevicePositionResponse = typeof GetDevicePositionResponseSchema.infer

export const TokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
  .configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const GetDevicePositionHistoryResponseSchema = type({
  DevicePositions: type(DevicePositionListSchema).and(
    type('unknown').describe('Contains the position history details for the requested device.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results.',
    ),
  ),
}).configure({ ref: 'GetDevicePositionHistoryResponse' })

export type GetDevicePositionHistoryResponse = typeof GetDevicePositionHistoryResponseSchema.infer

export const GetGeofenceResponseSchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the geofence collection was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
  GeofenceId: type(IdSchema).and(type('unknown').describe('The geofence identifier.')),
  Geometry: type(GeofenceGeometrySchema).and(
    type('unknown').describe(
      'Contains the geofence geometry details describing a polygon or a circle.',
    ),
  ),
  Status: type(StringSchema).and(
    type('unknown').describe(
      '<p>Identifies the state of the geofence. A geofence will hold one of the following states:</p> <ul> <li> <p> <code>ACTIVE</code> — The geofence has been indexed by the system. </p> </li> <li> <p> <code>PENDING</code> — The geofence is being processed by the system.</p> </li> <li> <p> <code>FAILED</code> — The geofence failed to be indexed by the system.</p> </li> <li> <p> <code>DELETED</code> — The geofence has been deleted from the system index.</p> </li> <li> <p> <code>DELETING</code> — The geofence is being deleted from the system index.</p> </li> </ul>',
    ),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the geofence collection was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
}).configure({ ref: 'GetGeofenceResponse' })

export type GetGeofenceResponse = typeof GetGeofenceResponseSchema.infer

export const BlobSchema = type('string').configure({ ref: 'Blob' })

export type Blob = typeof BlobSchema.infer

export const GetMapGlyphsResponseSchema = type({
  'Blob?': type(BlobSchema).and(type('unknown').describe('The glyph, as binary blob.')),
}).configure({ ref: 'GetMapGlyphsResponse' })

export type GetMapGlyphsResponse = typeof GetMapGlyphsResponseSchema.infer

export const GetMapSpritesResponseSchema = type({
  'Blob?': type(BlobSchema).and(
    type('unknown').describe('Contains the body of the sprite sheet or JSON offset ﬁle.'),
  ),
}).configure({ ref: 'GetMapSpritesResponse' })

export type GetMapSpritesResponse = typeof GetMapSpritesResponseSchema.infer

export const GetMapStyleDescriptorResponseSchema = type({
  'Blob?': type(BlobSchema).and(
    type('unknown').describe('Contains the body of the style descriptor.'),
  ),
}).configure({ ref: 'GetMapStyleDescriptorResponse' })

export type GetMapStyleDescriptorResponse = typeof GetMapStyleDescriptorResponseSchema.infer

export const GetMapTileResponseSchema = type({
  'Blob?': type(BlobSchema).and(
    type('unknown').describe('Contains Mapbox Vector Tile (MVT) data.'),
  ),
}).configure({ ref: 'GetMapTileResponse' })

export type GetMapTileResponse = typeof GetMapTileResponseSchema.infer

export const PlaceGeometrySchema = type({
  'Point?': type(PositionSchema).and(
    type('unknown').describe(
      '<p>A single point geometry specifies a location for a Place using <a href="https://gisgeography.com/wgs84-world-geodetic-system/">WGS 84</a> coordinates:</p> <ul> <li> <p> <i>x</i> — Specifies the x coordinate or longitude. </p> </li> <li> <p> <i>y</i> — Specifies the y coordinate or latitude. </p> </li> </ul>',
    ),
  ),
})
  .describe('Places uses a point geometry to specify a location or a Place.')
  .configure({ ref: 'PlaceGeometry' })

export type PlaceGeometry = typeof PlaceGeometrySchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const TimeZoneSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name of the time zone, following the <a href="https://www.iana.org/time-zones"> IANA time zone standard</a>. For example, <code>America/Los_Angeles</code>.',
    ),
  ),
  'Offset?': type(IntegerSchema).and(
    type('unknown').describe("The time zone's offset, in seconds, from UTC."),
  ),
})
  .describe(
    'Information about a time zone. Includes the name of the time zone and the offset from UTC in seconds.',
  )
  .configure({ ref: 'TimeZone' })

export type TimeZone = typeof TimeZoneSchema.infer

export const PlaceSchema = type({
  'AddressNumber?': type(StringSchema).and(
    type('unknown').describe('The numerical portion of an address, such as a building number. '),
  ),
  'Country?': type(StringSchema).and(
    type('unknown').describe(
      'A country/region specified using <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country/region code. For example, <code>CAN</code>.',
    ),
  ),
  Geometry: PlaceGeometrySchema,
  'Interpolated?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p> <code>True</code> if the result is interpolated from other known places.</p> <p> <code>False</code> if the Place is a known place.</p> <p>Not returned when the partner does not provide the information.</p> <p>For example, returns <code>False</code> for an address location that is found in the partner data, but returns <code>True</code> if an address does not exist in the partner data and its location is calculated by interpolating between other known addresses. </p>',
    ),
  ),
  'Label?': type(StringSchema).and(
    type('unknown').describe(
      'The full name and address of the point of interest such as a city, region, or country. For example, <code>123 Any Street, Any Town, USA</code>.',
    ),
  ),
  'Municipality?': type(StringSchema).and(
    type('unknown').describe(
      'A name for a local area, such as a city or town name. For example, <code>Toronto</code>.',
    ),
  ),
  'Neighborhood?': type(StringSchema).and(
    type('unknown').describe(
      'The name of a community district. For example, <code>Downtown</code>.',
    ),
  ),
  'PostalCode?': type(StringSchema).and(
    type('unknown').describe(
      'A group of numbers and letters in a country-specific format, which accompanies the address for the purpose of identifying a location. ',
    ),
  ),
  'Region?': type(StringSchema).and(
    type('unknown').describe(
      'A name for an area or geographical division, such as a province or state name. For example, <code>British Columbia</code>.',
    ),
  ),
  'Street?': type(StringSchema).and(
    type('unknown').describe(
      'The name for a street or a road to identify a location. For example, <code>Main Street</code>.',
    ),
  ),
  'SubRegion?': type(StringSchema).and(
    type('unknown').describe(
      "A county, or an area that's part of a larger region. For example, <code>Metro Vancouver</code>.",
    ),
  ),
  'TimeZone?': type(TimeZoneSchema).and(
    type('unknown').describe(
      'The time zone in which the <code>Place</code> is located. Returned only when using HERE as the selected partner.',
    ),
  ),
  'UnitNumber?': type(StringSchema).and(
    type('unknown').describe(
      '<p>For addresses with multiple units, the unit identifier. Can include numbers and letters, for example <code>3B</code> or <code>Unit 123</code>.</p> <note> <p>Returned only for a place index that uses Esri as a data provider. Is not returned for <code>SearchPlaceIndexForPosition</code>.</p> </note>',
    ),
  ),
  'UnitType?': type(StringSchema).and(
    type('unknown').describe(
      'For addresses with a <code>UnitNumber</code>, the type of unit. For example, <code>Apartment</code>.',
    ),
  ),
})
  .describe(
    '<p>Contains details about addresses or points of interest that match the search criteria.</p> <p>Not all details are included with all responses. Some details may only be returned by specific data partners.</p>',
  )
  .configure({ ref: 'Place' })

export type Place = typeof PlaceSchema.infer

export const GetPlaceResponseSchema = type({
  Place: type(PlaceSchema).and(
    type('unknown').describe('Details about the result, such as its address and position.'),
  ),
}).configure({ ref: 'GetPlaceResponse' })

export type GetPlaceResponse = typeof GetPlaceResponseSchema.infer

export const ListDevicePositionsResponseEntrySchema = type({
  'Accuracy?': type(PositionalAccuracySchema).and(
    type('unknown').describe('The accuracy of the device position.'),
  ),
  DeviceId: type(IdSchema).and(type('unknown').describe('The ID of the device for this position.')),
  Position: type(PositionSchema).and(
    type('unknown').describe(
      'The last known device position. Empty if no positions currently stored.',
    ),
  ),
  'PositionProperties?': type(PropertyMapSchema).and(
    type('unknown').describe('The properties associated with the position.'),
  ),
  SampleTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp at which the device position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
    ),
  ),
})
  .describe('Contains the tracker resource details.')
  .configure({ ref: 'ListDevicePositionsResponseEntry' })

export type ListDevicePositionsResponseEntry = typeof ListDevicePositionsResponseEntrySchema.infer

export const ListDevicePositionsResponseEntryListSchema = type(
  ListDevicePositionsResponseEntrySchema,
)
  .array()
  .configure({ ref: 'ListDevicePositionsResponseEntryList' })

export type ListDevicePositionsResponseEntryList =
  typeof ListDevicePositionsResponseEntryListSchema.infer

export const ListDevicePositionsResponseSchema = type({
  Entries: type(ListDevicePositionsResponseEntryListSchema).and(
    type('unknown').describe(
      "Contains details about each device's last known position. These details includes the device ID, the time when the position was sampled on the device, the time that the service received the update, and the most recent coordinates.",
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results.',
    ),
  ),
}).configure({ ref: 'ListDevicePositionsResponse' })

export type ListDevicePositionsResponse = typeof ListDevicePositionsResponseSchema.infer

export const ListGeofenceCollectionsResponseEntrySchema = type({
  CollectionName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the geofence collection.'),
  ),
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the geofence collection was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
  Description: type(ResourceDescriptionSchema).and(
    type('unknown').describe('The description for the geofence collection'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
    ),
  ),
  'PricingPlanDataSource?': type(StringSchema).and(
    type('unknown').describe('No longer used. Always returns an empty string.Deprecated. Unused.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'Specifies a timestamp for when the resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
})
  .describe('Contains the geofence collection details.')
  .configure({ ref: 'ListGeofenceCollectionsResponseEntry' })

export type ListGeofenceCollectionsResponseEntry =
  typeof ListGeofenceCollectionsResponseEntrySchema.infer

export const ListGeofenceCollectionsResponseEntryListSchema = type(
  ListGeofenceCollectionsResponseEntrySchema,
)
  .array()
  .configure({ ref: 'ListGeofenceCollectionsResponseEntryList' })

export type ListGeofenceCollectionsResponseEntryList =
  typeof ListGeofenceCollectionsResponseEntryListSchema.infer

export const ListGeofenceCollectionsResponseSchema = type({
  Entries: type(ListGeofenceCollectionsResponseEntryListSchema).and(
    type('unknown').describe(
      'Lists the geofence collections that exist in your Amazon Web Services account.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
    ),
  ),
}).configure({ ref: 'ListGeofenceCollectionsResponse' })

export type ListGeofenceCollectionsResponse = typeof ListGeofenceCollectionsResponseSchema.infer

export const ListGeofenceResponseEntrySchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the geofence was stored in a geofence collection in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
  GeofenceId: type(IdSchema).and(type('unknown').describe('The geofence identifier.')),
  Geometry: type(GeofenceGeometrySchema).and(
    type('unknown').describe(
      'Contains the geofence geometry details describing a polygon or a circle.',
    ),
  ),
  Status: type(StringSchema).and(
    type('unknown').describe(
      '<p>Identifies the state of the geofence. A geofence will hold one of the following states:</p> <ul> <li> <p> <code>ACTIVE</code> — The geofence has been indexed by the system. </p> </li> <li> <p> <code>PENDING</code> — The geofence is being processed by the system.</p> </li> <li> <p> <code>FAILED</code> — The geofence failed to be indexed by the system.</p> </li> <li> <p> <code>DELETED</code> — The geofence has been deleted from the system index.</p> </li> <li> <p> <code>DELETING</code> — The geofence is being deleted from the system index.</p> </li> </ul>',
    ),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the geofence was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
})
  .describe('Contains a list of geofences stored in a given geofence collection.')
  .configure({ ref: 'ListGeofenceResponseEntry' })

export type ListGeofenceResponseEntry = typeof ListGeofenceResponseEntrySchema.infer

export const ListGeofenceResponseEntryListSchema = type(ListGeofenceResponseEntrySchema)
  .array()
  .configure({ ref: 'ListGeofenceResponseEntryList' })

export type ListGeofenceResponseEntryList = typeof ListGeofenceResponseEntryListSchema.infer

export const ListGeofencesResponseSchema = type({
  Entries: type(ListGeofenceResponseEntryListSchema).and(
    type('unknown').describe('Contains a list of geofences stored in the geofence collection.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
    ),
  ),
}).configure({ ref: 'ListGeofencesResponse' })

export type ListGeofencesResponse = typeof ListGeofencesResponseSchema.infer

export const ListKeysResponseEntrySchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp of when the API key was created, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
    ),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('The optional description for the API key resource.'),
  ),
  ExpireTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the API key resource will expire, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
    ),
  ),
  KeyName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the API key resource.'),
  ),
  Restrictions: ApiKeyRestrictionsSchema,
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp of when the API key was last updated, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
    ),
  ),
})
  .describe('An API key resource listed in your Amazon Web Services account.')
  .configure({ ref: 'ListKeysResponseEntry' })

export type ListKeysResponseEntry = typeof ListKeysResponseEntrySchema.infer

export const ListKeysResponseEntryListSchema = type(ListKeysResponseEntrySchema)
  .array()
  .configure({ ref: 'ListKeysResponseEntryList' })

export type ListKeysResponseEntryList = typeof ListKeysResponseEntryListSchema.infer

export const ListKeysResponseSchema = type({
  Entries: type(ListKeysResponseEntryListSchema).and(
    type('unknown').describe(
      'Contains API key resources in your Amazon Web Services account. Details include API key name, allowed referers and timestamp for when the API key will expire.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
    ),
  ),
}).configure({ ref: 'ListKeysResponse' })

export type ListKeysResponse = typeof ListKeysResponseSchema.infer

export const StatusSchema = type("'Active' | 'Expired'").configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const ListMapsResponseEntrySchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the map resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
    ),
  ),
  DataSource: type(StringSchema).and(
    type('unknown').describe('Specifies the data provider for the associated map tiles.'),
  ),
  Description: type(ResourceDescriptionSchema).and(
    type('unknown').describe('The description for the map resource.'),
  ),
  MapName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the associated map resource.'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
    ),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the map resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
    ),
  ),
})
  .describe('Contains details of an existing map resource in your Amazon Web Services account.')
  .configure({ ref: 'ListMapsResponseEntry' })

export type ListMapsResponseEntry = typeof ListMapsResponseEntrySchema.infer

export const ListMapsResponseEntryListSchema = type(ListMapsResponseEntrySchema)
  .array()
  .configure({ ref: 'ListMapsResponseEntryList' })

export type ListMapsResponseEntryList = typeof ListMapsResponseEntryListSchema.infer

export const ListMapsResponseSchema = type({
  Entries: type(ListMapsResponseEntryListSchema).and(
    type('unknown').describe('Contains a list of maps in your Amazon Web Services account'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
    ),
  ),
}).configure({ ref: 'ListMapsResponse' })

export type ListMapsResponse = typeof ListMapsResponseSchema.infer

export const ListPlaceIndexesResponseEntrySchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the place index resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
  DataSource: type(StringSchema).and(
    type('unknown').describe(
      '<p>The data provider of geospatial data. Values can be one of the following:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
    ),
  ),
  Description: type(ResourceDescriptionSchema).and(
    type('unknown').describe('The optional description for the place index resource.'),
  ),
  IndexName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the place index resource.'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
    ),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the place index resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
})
  .describe('A place index resource listed in your Amazon Web Services account.')
  .configure({ ref: 'ListPlaceIndexesResponseEntry' })

export type ListPlaceIndexesResponseEntry = typeof ListPlaceIndexesResponseEntrySchema.infer

export const ListPlaceIndexesResponseEntryListSchema = type(ListPlaceIndexesResponseEntrySchema)
  .array()
  .configure({ ref: 'ListPlaceIndexesResponseEntryList' })

export type ListPlaceIndexesResponseEntryList = typeof ListPlaceIndexesResponseEntryListSchema.infer

export const ListPlaceIndexesResponseSchema = type({
  Entries: type(ListPlaceIndexesResponseEntryListSchema).and(
    type('unknown').describe(
      'Lists the place index resources that exist in your Amazon Web Services account',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A pagination token indicating that there are additional pages available. You can use the token in a new request to fetch the next page of results.',
    ),
  ),
}).configure({ ref: 'ListPlaceIndexesResponse' })

export type ListPlaceIndexesResponse = typeof ListPlaceIndexesResponseSchema.infer

export const ListRouteCalculatorsResponseEntrySchema = type({
  CalculatorName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the route calculator resource.'),
  ),
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The timestamp when the route calculator resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
    ),
  ),
  DataSource: type(StringSchema).and(
    type('unknown').describe(
      '<p>The data provider of traffic and road network data. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
    ),
  ),
  Description: type(ResourceDescriptionSchema).and(
    type('unknown').describe('The optional description of the route calculator resource.'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
    ),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The timestamp when the route calculator resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
    ),
  ),
})
  .describe('A route calculator resource listed in your Amazon Web Services account.')
  .configure({ ref: 'ListRouteCalculatorsResponseEntry' })

export type ListRouteCalculatorsResponseEntry = typeof ListRouteCalculatorsResponseEntrySchema.infer

export const ListRouteCalculatorsResponseEntryListSchema = type(
  ListRouteCalculatorsResponseEntrySchema,
)
  .array()
  .configure({ ref: 'ListRouteCalculatorsResponseEntryList' })

export type ListRouteCalculatorsResponseEntryList =
  typeof ListRouteCalculatorsResponseEntryListSchema.infer

export const ListRouteCalculatorsResponseSchema = type({
  Entries: type(ListRouteCalculatorsResponseEntryListSchema).and(
    type('unknown').describe(
      'Lists the route calculator resources that exist in your Amazon Web Services account',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A pagination token indicating there are additional pages available. You can use the token in a subsequent request to fetch the next set of results.',
    ),
  ),
}).configure({ ref: 'ListRouteCalculatorsResponse' })

export type ListRouteCalculatorsResponse = typeof ListRouteCalculatorsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>Tags that have been applied to the specified resource. Tags are mapped from the tag key to the tag value: <code>"TagKey" : "TagValue"</code>.</p> <ul> <li> <p>Format example: <code>{"tag1" : "value1", "tag2" : "value2"} </code> </p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ArnListSchema = type(ArnSchema).array().configure({ ref: 'ArnList' })

export type ArnList = typeof ArnListSchema.infer

export const ListTrackerConsumersResponseSchema = type({
  ConsumerArns: type(ArnListSchema).and(
    type('unknown').describe(
      'Contains the list of geofence collection ARNs associated to the tracker resource.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
    ),
  ),
}).configure({ ref: 'ListTrackerConsumersResponse' })

export type ListTrackerConsumersResponse = typeof ListTrackerConsumersResponseSchema.infer

export const ListTrackersResponseEntrySchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the tracker resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
  Description: type(ResourceDescriptionSchema).and(
    type('unknown').describe('The description for the tracker resource.'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
    ),
  ),
  'PricingPlanDataSource?': type(StringSchema).and(
    type('unknown').describe('No longer used. Always returns an empty string.Deprecated. Unused.'),
  ),
  TrackerName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the tracker resource.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
})
  .describe('Contains the tracker resource details.')
  .configure({ ref: 'ListTrackersResponseEntry' })

export type ListTrackersResponseEntry = typeof ListTrackersResponseEntrySchema.infer

export const ListTrackersResponseEntryListSchema = type(ListTrackersResponseEntrySchema)
  .array()
  .configure({ ref: 'ListTrackersResponseEntryList' })

export type ListTrackersResponseEntryList = typeof ListTrackersResponseEntryListSchema.infer

export const ListTrackersResponseSchema = type({
  Entries: type(ListTrackersResponseEntryListSchema).and(
    type('unknown').describe(
      'Contains tracker resources in your Amazon Web Services account. Details include tracker name, description and timestamps for when the tracker was created and last updated.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
    ),
  ),
}).configure({ ref: 'ListTrackersResponse' })

export type ListTrackersResponse = typeof ListTrackersResponseSchema.infer

export const PutGeofenceResponseSchema = type({
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the geofence was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
  GeofenceId: type(IdSchema).and(
    type('unknown').describe('The geofence identifier entered in the request.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the geofence was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
}).configure({ ref: 'PutGeofenceResponse' })

export type PutGeofenceResponse = typeof PutGeofenceResponseSchema.infer

export const SearchForPositionResultDistanceDoubleSchema = type('number >= 0').configure({
  ref: 'SearchForPositionResultDistanceDouble',
})

export type SearchForPositionResultDistanceDouble =
  typeof SearchForPositionResultDistanceDoubleSchema.infer

export const PlaceIdSchema = type('string').configure({ ref: 'PlaceId' })

export type PlaceId = typeof PlaceIdSchema.infer

export const SearchForPositionResultSchema = type({
  Distance: type(SearchForPositionResultDistanceDoubleSchema).and(
    type('unknown').describe(
      '<p>The distance in meters of a great-circle arc between the query position and the result.</p> <note> <p>A great-circle arc is the shortest path on a sphere, in this case the Earth. This returns the shortest distance between two locations.</p> </note>',
    ),
  ),
  Place: type(PlaceSchema).and(
    type('unknown').describe('Details about the search result, such as its address and position.'),
  ),
  'PlaceId?': type(PlaceIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the place. You can use this with the <code>GetPlace</code> operation to find the place again later.</p> <note> <p>For <code>SearchPlaceIndexForPosition</code> operations, the <code>PlaceId</code> is returned only by place indexes that use HERE or Grab as a data provider.</p> </note>',
    ),
  ),
})
  .describe(
    'Contains a search result from a position search query that is run on a place index resource.',
  )
  .configure({ ref: 'SearchForPositionResult' })

export type SearchForPositionResult = typeof SearchForPositionResultSchema.infer

export const SearchForPositionResultListSchema = type(SearchForPositionResultSchema)
  .array()
  .configure({ ref: 'SearchForPositionResultList' })

export type SearchForPositionResultList = typeof SearchForPositionResultListSchema.infer

export const LanguageTagSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .configure({ ref: 'LanguageTag' })

export type LanguageTag = typeof LanguageTagSchema.infer

export const PlaceIndexSearchResultLimitSchema = type(
  'number.integer >= 1 & number.integer <= 50',
).configure({ ref: 'PlaceIndexSearchResultLimit' })

export type PlaceIndexSearchResultLimit = typeof PlaceIndexSearchResultLimitSchema.infer

export const SearchPlaceIndexForPositionSummarySchema = type({
  DataSource: type(StringSchema).and(
    type('unknown').describe(
      '<p>The geospatial data provider attached to the place index resource specified in the request. Values can be one of the following:</p> <ul> <li> <p>Esri</p> </li> <li> <p>Grab</p> </li> <li> <p>Here</p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
    ),
  ),
  'Language?': type(LanguageTagSchema).and(
    type('unknown').describe(
      'The preferred language used to return results. Matches the language in the request. The value is a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.',
    ),
  ),
  'MaxResults?': type(PlaceIndexSearchResultLimitSchema).and(
    type('unknown').describe(
      '<p>Contains the optional result count limit that is specified in the request.</p> <p>Default value: <code>50</code> </p>',
    ),
  ),
  Position: type(PositionSchema).and(
    type('unknown').describe('The position specified in the request.'),
  ),
})
  .describe('A summary of the request sent by using <code>SearchPlaceIndexForPosition</code>.')
  .configure({ ref: 'SearchPlaceIndexForPositionSummary' })

export type SearchPlaceIndexForPositionSummary =
  typeof SearchPlaceIndexForPositionSummarySchema.infer

export const SearchPlaceIndexForPositionResponseSchema = type({
  Results: type(SearchForPositionResultListSchema).and(
    type('unknown').describe(
      'Returns a list of Places closest to the specified position. Each result contains additional information about the Places returned.',
    ),
  ),
  Summary: type(SearchPlaceIndexForPositionSummarySchema).and(
    type('unknown').describe(
      'Contains a summary of the request. Echoes the input values for <code>Position</code>, <code>Language</code>, <code>MaxResults</code>, and the <code>DataSource</code> of the place index. ',
    ),
  ),
}).configure({ ref: 'SearchPlaceIndexForPositionResponse' })

export type SearchPlaceIndexForPositionResponse =
  typeof SearchPlaceIndexForPositionResponseSchema.infer

export const SearchForSuggestionsResultSchema = type({
  'PlaceId?': type(PlaceIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the place. You can use this with the <code>GetPlace</code> operation to find the place again later.</p> <note> <p>For <code>SearchPlaceIndexForSuggestions</code> operations, the <code>PlaceId</code> is returned by place indexes that use Esri, Grab, or HERE as data providers.</p> </note>',
    ),
  ),
  Text: type(StringSchema).and(
    type('unknown').describe(
      'The text of the place suggestion, typically formatted as an address string.',
    ),
  ),
})
  .describe(
    'Contains a place suggestion resulting from a place suggestion query that is run on a place index resource.',
  )
  .configure({ ref: 'SearchForSuggestionsResult' })

export type SearchForSuggestionsResult = typeof SearchForSuggestionsResultSchema.infer

export const SearchForSuggestionsResultListSchema = type(SearchForSuggestionsResultSchema)
  .array()
  .configure({ ref: 'SearchForSuggestionsResultList' })

export type SearchForSuggestionsResultList = typeof SearchForSuggestionsResultListSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^[A-Z]{3}$/)
  .configure({ ref: 'CountryCode' })

export type CountryCode = typeof CountryCodeSchema.infer

export const CountryCodeListSchema = type(type(CountryCodeSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'CountryCodeList' })

export type CountryCodeList = typeof CountryCodeListSchema.infer

export const SensitiveStringSchema = type('string').configure({ ref: 'SensitiveString' })

export type SensitiveString = typeof SensitiveStringSchema.infer

export const SearchPlaceIndexForSuggestionsSummarySchema = type({
  'BiasPosition?': type(PositionSchema).and(
    type('unknown').describe(
      '<p>Contains the coordinates for the optional bias position specified in the request.</p> <p>This parameter contains a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
    ),
  ),
  DataSource: type(StringSchema).and(
    type('unknown').describe(
      '<p>The geospatial data provider attached to the place index resource specified in the request. Values can be one of the following:</p> <ul> <li> <p>Esri</p> </li> <li> <p>Grab</p> </li> <li> <p>Here</p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
    ),
  ),
  'FilterBBox?': type(BoundingBoxSchema).and(
    type('unknown').describe(
      'Contains the coordinates for the optional bounding box specified in the request.',
    ),
  ),
  'FilterCountries?': type(CountryCodeListSchema).and(
    type('unknown').describe('Contains the optional country filter specified in the request.'),
  ),
  'Language?': type(LanguageTagSchema).and(
    type('unknown').describe(
      'The preferred language used to return results. Matches the language in the request. The value is a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.',
    ),
  ),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe('Contains the optional result count limit specified in the request.'),
  ),
  Text: type(SensitiveStringSchema).and(
    type('unknown').describe('The free-form partial text input specified in the request.'),
  ),
})
  .describe('A summary of the request sent by using <code>SearchPlaceIndexForSuggestions</code>.')
  .configure({ ref: 'SearchPlaceIndexForSuggestionsSummary' })

export type SearchPlaceIndexForSuggestionsSummary =
  typeof SearchPlaceIndexForSuggestionsSummarySchema.infer

export const SearchPlaceIndexForSuggestionsResponseSchema = type({
  Results: type(SearchForSuggestionsResultListSchema).and(
    type('unknown').describe('A list of place suggestions that best match the search text.'),
  ),
  Summary: type(SearchPlaceIndexForSuggestionsSummarySchema).and(
    type('unknown').describe(
      'Contains a summary of the request. Echoes the input values for <code>BiasPosition</code>, <code>FilterBBox</code>, <code>FilterCountries</code>, <code>Language</code>, <code>MaxResults</code>, and <code>Text</code>. Also includes the <code>DataSource</code> of the place index. ',
    ),
  ),
}).configure({ ref: 'SearchPlaceIndexForSuggestionsResponse' })

export type SearchPlaceIndexForSuggestionsResponse =
  typeof SearchPlaceIndexForSuggestionsResponseSchema.infer

export const SearchForTextResultDistanceDoubleSchema = type('number >= 0').configure({
  ref: 'SearchForTextResultDistanceDouble',
})

export type SearchForTextResultDistanceDouble = typeof SearchForTextResultDistanceDoubleSchema.infer

export const SearchForTextResultRelevanceDoubleSchema = type('number >= 0 & number <= 1').configure(
  { ref: 'SearchForTextResultRelevanceDouble' },
)

export type SearchForTextResultRelevanceDouble =
  typeof SearchForTextResultRelevanceDoubleSchema.infer

export const SearchForTextResultSchema = type({
  'Distance?': type(SearchForTextResultDistanceDoubleSchema).and(
    type('unknown').describe(
      '<p>The distance in meters of a great-circle arc between the bias position specified and the result. <code>Distance</code> will be returned only if a bias position was specified in the query.</p> <note> <p>A great-circle arc is the shortest path on a sphere, in this case the Earth. This returns the shortest distance between two locations.</p> </note>',
    ),
  ),
  Place: type(PlaceSchema).and(
    type('unknown').describe('Details about the search result, such as its address and position.'),
  ),
  'PlaceId?': type(PlaceIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the place. You can use this with the <code>GetPlace</code> operation to find the place again later.</p> <note> <p>For <code>SearchPlaceIndexForText</code> operations, the <code>PlaceId</code> is returned only by place indexes that use HERE or Grab as a data provider.</p> </note>',
    ),
  ),
  'Relevance?': type(SearchForTextResultRelevanceDoubleSchema).and(
    type('unknown').describe(
      '<p>The relative confidence in the match for a result among the results returned. For example, if more fields for an address match (including house number, street, city, country/region, and postal code), the relevance score is closer to 1.</p> <p>Returned only when the partner selected is Esri or Grab.</p>',
    ),
  ),
})
  .describe(
    'Contains a search result from a text search query that is run on a place index resource.',
  )
  .configure({ ref: 'SearchForTextResult' })

export type SearchForTextResult = typeof SearchForTextResultSchema.infer

export const SearchForTextResultListSchema = type(SearchForTextResultSchema)
  .array()
  .configure({ ref: 'SearchForTextResultList' })

export type SearchForTextResultList = typeof SearchForTextResultListSchema.infer

export const SearchPlaceIndexForTextSummarySchema = type({
  'BiasPosition?': type(PositionSchema).and(
    type('unknown').describe(
      '<p>Contains the coordinates for the optional bias position specified in the request.</p> <p>This parameter contains a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
    ),
  ),
  DataSource: type(StringSchema).and(
    type('unknown').describe(
      '<p>The geospatial data provider attached to the place index resource specified in the request. Values can be one of the following:</p> <ul> <li> <p>Esri</p> </li> <li> <p>Grab</p> </li> <li> <p>Here</p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
    ),
  ),
  'FilterBBox?': type(BoundingBoxSchema).and(
    type('unknown').describe(
      'Contains the coordinates for the optional bounding box specified in the request.',
    ),
  ),
  'FilterCountries?': type(CountryCodeListSchema).and(
    type('unknown').describe('Contains the optional country filter specified in the request.'),
  ),
  'Language?': type(LanguageTagSchema).and(
    type('unknown').describe(
      'The preferred language used to return results. Matches the language in the request. The value is a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.',
    ),
  ),
  'MaxResults?': type(PlaceIndexSearchResultLimitSchema).and(
    type('unknown').describe('Contains the optional result count limit specified in the request.'),
  ),
  'ResultBBox?': type(BoundingBoxSchema).and(
    type('unknown').describe(
      '<p>The bounding box that fully contains all search results.</p> <note> <p>If you specified the optional <code>FilterBBox</code> parameter in the request, <code>ResultBBox</code> is contained within <code>FilterBBox</code>.</p> </note>',
    ),
  ),
  Text: type(SensitiveStringSchema).and(
    type('unknown').describe('The search text specified in the request.'),
  ),
})
  .describe('A summary of the request sent by using <code>SearchPlaceIndexForText</code>.')
  .configure({ ref: 'SearchPlaceIndexForTextSummary' })

export type SearchPlaceIndexForTextSummary = typeof SearchPlaceIndexForTextSummarySchema.infer

export const SearchPlaceIndexForTextResponseSchema = type({
  Results: type(SearchForTextResultListSchema).and(
    type('unknown').describe(
      '<p>A list of Places matching the input text. Each result contains additional information about the specific point of interest. </p> <p>Not all response properties are included with all responses. Some properties may only be returned by specific data partners.</p>',
    ),
  ),
  Summary: type(SearchPlaceIndexForTextSummarySchema).and(
    type('unknown').describe(
      'Contains a summary of the request. Echoes the input values for <code>BiasPosition</code>, <code>FilterBBox</code>, <code>FilterCountries</code>, <code>Language</code>, <code>MaxResults</code>, and <code>Text</code>. Also includes the <code>DataSource</code> of the place index and the bounding box, <code>ResultBBox</code>, which surrounds the search results. ',
    ),
  ),
}).configure({ ref: 'SearchPlaceIndexForTextResponse' })

export type SearchPlaceIndexForTextResponse = typeof SearchPlaceIndexForTextResponseSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateGeofenceCollectionResponseSchema = type({
  CollectionArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the updated geofence collection. Used to specify a resource across Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollection</code> </p> </li> </ul>',
    ),
  ),
  CollectionName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the updated geofence collection.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The time when the geofence collection was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
    ),
  ),
}).configure({ ref: 'UpdateGeofenceCollectionResponse' })

export type UpdateGeofenceCollectionResponse = typeof UpdateGeofenceCollectionResponseSchema.infer

export const UpdateKeyResponseSchema = type({
  KeyArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the API key resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:key/ExampleKey</code> </p> </li> </ul>',
    ),
  ),
  KeyName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the API key resource.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the API key resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
}).configure({ ref: 'UpdateKeyResponse' })

export type UpdateKeyResponse = typeof UpdateKeyResponseSchema.infer

export const UpdateMapResponseSchema = type({
  MapArn: type(GeoArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the updated map resource. Used to specify a resource across AWS.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:map/ExampleMap</code> </p> </li> </ul>',
    ),
  ),
  MapName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the updated map resource.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the map resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
}).configure({ ref: 'UpdateMapResponse' })

export type UpdateMapResponse = typeof UpdateMapResponseSchema.infer

export const UpdatePlaceIndexResponseSchema = type({
  IndexArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the upated place index resource. Used to specify a resource across Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:place- index/ExamplePlaceIndex</code> </p> </li> </ul>',
    ),
  ),
  IndexName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the updated place index resource.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the place index resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
}).configure({ ref: 'UpdatePlaceIndexResponse' })

export type UpdatePlaceIndexResponse = typeof UpdatePlaceIndexResponseSchema.infer

export const UpdateRouteCalculatorResponseSchema = type({
  CalculatorArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the updated route calculator resource. Used to specify a resource across AWS.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:route- calculator/ExampleCalculator</code> </p> </li> </ul>',
    ),
  ),
  CalculatorName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the updated route calculator resource.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the route calculator was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
}).configure({ ref: 'UpdateRouteCalculatorResponse' })

export type UpdateRouteCalculatorResponse = typeof UpdateRouteCalculatorResponseSchema.infer

export const UpdateTrackerResponseSchema = type({
  TrackerArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the updated tracker resource. Used to specify a resource across AWS.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:tracker/ExampleTracker</code> </p> </li> </ul>',
    ),
  ),
  TrackerName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the updated tracker resource.'),
  ),
  UpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp for when the tracker resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
}).configure({ ref: 'UpdateTrackerResponse' })

export type UpdateTrackerResponse = typeof UpdateTrackerResponseSchema.infer

export const ApiKeyFilterSchema = type({
  'KeyStatus?': type(StatusSchema).and(
    type('unknown').describe('Filter on <code>Active</code> or <code>Expired</code> API keys.'),
  ),
})
  .describe('Options for filtering API keys.')
  .configure({ ref: 'ApiKeyFilter' })

export type ApiKeyFilter = typeof ApiKeyFilterSchema.infer

export const AssociateTrackerConsumerRequestSchema = type({
  ConsumerArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the geofence collection to be associated to tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollectionConsumer</code> </p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'AssociateTrackerConsumerRequest' })

export type AssociateTrackerConsumerRequest = typeof AssociateTrackerConsumerRequestSchema.infer

export const BatchDeleteDevicePositionHistoryRequestDeviceIdsListSchema = type(
  type(IdSchema).array(),
)
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'BatchDeleteDevicePositionHistoryRequestDeviceIdsList' })

export type BatchDeleteDevicePositionHistoryRequestDeviceIdsList =
  typeof BatchDeleteDevicePositionHistoryRequestDeviceIdsListSchema.infer

export const BatchDeleteDevicePositionHistoryRequestSchema = type({
  DeviceIds: type(BatchDeleteDevicePositionHistoryRequestDeviceIdsListSchema).and(
    type('unknown').describe(
      '<p>Devices whose position history you want to delete.</p> <ul> <li> <p>For example, for two devices: <code>“DeviceIds” : [DeviceId1,DeviceId2]</code> </p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'BatchDeleteDevicePositionHistoryRequest' })

export type BatchDeleteDevicePositionHistoryRequest =
  typeof BatchDeleteDevicePositionHistoryRequestSchema.infer

export const BatchDeleteGeofenceRequestGeofenceIdsListSchema = type(type(IdSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'BatchDeleteGeofenceRequestGeofenceIdsList' })

export type BatchDeleteGeofenceRequestGeofenceIdsList =
  typeof BatchDeleteGeofenceRequestGeofenceIdsListSchema.infer

export const BatchDeleteGeofenceRequestSchema = type({
  GeofenceIds: type(BatchDeleteGeofenceRequestGeofenceIdsListSchema).and(
    type('unknown').describe('The batch of geofences to be deleted.'),
  ),
}).configure({ ref: 'BatchDeleteGeofenceRequest' })

export type BatchDeleteGeofenceRequest = typeof BatchDeleteGeofenceRequestSchema.infer

export const BatchEvaluateGeofencesRequestDevicePositionUpdatesListSchema = type(
  type(DevicePositionUpdateSchema).array(),
)
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'BatchEvaluateGeofencesRequestDevicePositionUpdatesList' })

export type BatchEvaluateGeofencesRequestDevicePositionUpdatesList =
  typeof BatchEvaluateGeofencesRequestDevicePositionUpdatesListSchema.infer

export const BatchEvaluateGeofencesRequestSchema = type({
  DevicePositionUpdates: type(BatchEvaluateGeofencesRequestDevicePositionUpdatesListSchema).and(
    type('unknown').describe(
      'Contains device details for each device to be evaluated against the given geofence collection.',
    ),
  ),
}).configure({ ref: 'BatchEvaluateGeofencesRequest' })

export type BatchEvaluateGeofencesRequest = typeof BatchEvaluateGeofencesRequestSchema.infer

export const BatchGetDevicePositionRequestDeviceIdsListSchema = type(type(IdSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'BatchGetDevicePositionRequestDeviceIdsList' })

export type BatchGetDevicePositionRequestDeviceIdsList =
  typeof BatchGetDevicePositionRequestDeviceIdsListSchema.infer

export const BatchGetDevicePositionRequestTrackerNameStringSchema = type('string')
  .and(/^[-._\w]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'BatchGetDevicePositionRequestTrackerNameString' })

export type BatchGetDevicePositionRequestTrackerNameString =
  typeof BatchGetDevicePositionRequestTrackerNameStringSchema.infer

export const BatchGetDevicePositionRequestSchema = type({
  DeviceIds: type(BatchGetDevicePositionRequestDeviceIdsListSchema).and(
    type('unknown').describe(
      '<p>Devices whose position you want to retrieve.</p> <ul> <li> <p>For example, for two devices: <code>device-ids=DeviceId1&amp;device-ids=DeviceId2</code> </p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'BatchGetDevicePositionRequest' })

export type BatchGetDevicePositionRequest = typeof BatchGetDevicePositionRequestSchema.infer

export const BatchPutGeofenceRequestEntriesListSchema = type(
  type(BatchPutGeofenceRequestEntrySchema).array(),
)
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'BatchPutGeofenceRequestEntriesList' })

export type BatchPutGeofenceRequestEntriesList =
  typeof BatchPutGeofenceRequestEntriesListSchema.infer

export const BatchPutGeofenceRequestSchema = type({
  Entries: type(BatchPutGeofenceRequestEntriesListSchema).and(
    type('unknown').describe('The batch of geofences to be stored in a geofence collection.'),
  ),
}).configure({ ref: 'BatchPutGeofenceRequest' })

export type BatchPutGeofenceRequest = typeof BatchPutGeofenceRequestSchema.infer

export const BatchUpdateDevicePositionRequestUpdatesListSchema = type(
  type(DevicePositionUpdateSchema).array(),
)
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'BatchUpdateDevicePositionRequestUpdatesList' })

export type BatchUpdateDevicePositionRequestUpdatesList =
  typeof BatchUpdateDevicePositionRequestUpdatesListSchema.infer

export const BatchUpdateDevicePositionRequestSchema = type({
  Updates: type(BatchUpdateDevicePositionRequestUpdatesListSchema).and(
    type('unknown').describe('Contains the position update details for each device.'),
  ),
}).configure({ ref: 'BatchUpdateDevicePositionRequest' })

export type BatchUpdateDevicePositionRequest = typeof BatchUpdateDevicePositionRequestSchema.infer

export const CalculateRouteCarModeOptionsSchema = type({
  'AvoidFerries?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
    ),
  ),
  'AvoidTolls?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
    ),
  ),
})
  .describe(
    'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
  )
  .configure({ ref: 'CalculateRouteCarModeOptions' })

export type CalculateRouteCarModeOptions = typeof CalculateRouteCarModeOptionsSchema.infer

export const CalculateRouteMatrixRequestDeparturePositionsListSchema = type(
  type(PositionSchema).array(),
)
  .and(type('1 <= unknown[] <= 350'))
  .configure({ ref: 'CalculateRouteMatrixRequestDeparturePositionsList' })

export type CalculateRouteMatrixRequestDeparturePositionsList =
  typeof CalculateRouteMatrixRequestDeparturePositionsListSchema.infer

export const CalculateRouteMatrixRequestDestinationPositionsListSchema = type(
  type(PositionSchema).array(),
)
  .and(type('1 <= unknown[] <= 350'))
  .configure({ ref: 'CalculateRouteMatrixRequestDestinationPositionsList' })

export type CalculateRouteMatrixRequestDestinationPositionsList =
  typeof CalculateRouteMatrixRequestDestinationPositionsListSchema.infer

export const TravelModeSchema = type(
  "'Car' | 'Truck' | 'Walking' | 'Bicycle' | 'Motorcycle'",
).configure({ ref: 'TravelMode' })

export type TravelMode = typeof TravelModeSchema.infer

export const CalculateRouteTruckModeOptionsSchema = type({
  'AvoidFerries?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
    ),
  ),
  'AvoidTolls?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
    ),
  ),
  'Dimensions?': type(TruckDimensionsSchema).and(
    type('unknown').describe(
      "Specifies the truck's dimension specifications including length, height, width, and unit of measurement. Used to avoid roads that can't support the truck's dimensions.",
    ),
  ),
  'Weight?': type(TruckWeightSchema).and(
    type('unknown').describe(
      "Specifies the truck's weight specifications including total weight and unit of measurement. Used to avoid roads that can't support the truck's weight.",
    ),
  ),
})
  .describe(
    'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
  )
  .configure({ ref: 'CalculateRouteTruckModeOptions' })

export type CalculateRouteTruckModeOptions = typeof CalculateRouteTruckModeOptionsSchema.infer

export const CalculateRouteMatrixRequestSchema = type({
  'CarModeOptions?': type(CalculateRouteCarModeOptionsSchema).and(
    type('unknown').describe(
      '<p>Specifies route preferences when traveling by <code>Car</code>, such as avoiding routes that use ferries or tolls.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Car</code>.</p>',
    ),
  ),
  'DepartNow?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Sets the time of departure as the current time. Uses the current time to calculate the route matrix. You can't set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>",
    ),
  ),
  DeparturePositions: type(CalculateRouteMatrixRequestDeparturePositionsListSchema).and(
    type('unknown').describe(
      '<p>The list of departure (origin) positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-123.115, 49.285]</code>.</p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDeparturePositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
    ),
  ),
  'DepartureTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>Specifies the desired time of departure. Uses the given time to calculate the route matrix. You can\'t set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
    ),
  ),
  DestinationPositions: type(CalculateRouteMatrixRequestDestinationPositionsListSchema).and(
    type('unknown').describe(
      '<p>The list of destination positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-122.339, 47.615]</code> </p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDestinationPositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
    ),
  ),
  'DistanceUnit?': type(DistanceUnitSchema).and(
    type('unknown').describe(
      '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
    ),
  ),
  'TravelMode?': type(TravelModeSchema).and(
    type('unknown').describe(
      '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility.</p> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <note> <p> <code>Bicycle</code> or <code>Motorcycle</code> are only valid when using <code>Grab</code> as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more information about using Grab as a data provider, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>Default Value: <code>Car</code> </p>',
    ),
  ),
  'TruckModeOptions?': type(CalculateRouteTruckModeOptionsSchema).and(
    type('unknown').describe(
      '<p>Specifies route preferences when traveling by <code>Truck</code>, such as avoiding routes that use ferries or tolls, and truck specifications to consider when choosing an optimal road.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Truck</code>.</p>',
    ),
  ),
}).configure({ ref: 'CalculateRouteMatrixRequest' })

export type CalculateRouteMatrixRequest = typeof CalculateRouteMatrixRequestSchema.infer

export const CalculateRouteRequestWaypointPositionsListSchema = type(type(PositionSchema).array())
  .and(type('0 <= unknown[] <= 23'))
  .configure({ ref: 'CalculateRouteRequestWaypointPositionsList' })

export type CalculateRouteRequestWaypointPositionsList =
  typeof CalculateRouteRequestWaypointPositionsListSchema.infer

export const CalculateRouteRequestSchema = type({
  'CarModeOptions?': type(CalculateRouteCarModeOptionsSchema).and(
    type('unknown').describe(
      '<p>Specifies route preferences when traveling by <code>Car</code>, such as avoiding routes that use ferries or tolls.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Car</code>.</p>',
    ),
  ),
  'DepartNow?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Sets the time of departure as the current time. Uses the current time to calculate a route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
    ),
  ),
  DeparturePosition: type(PositionSchema).and(
    type('unknown').describe(
      '<p>The start position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p>For example, <code>[-123.115, 49.285]</code> </p> </li> </ul> <note> <p>If you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
    ),
  ),
  'DepartureTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>Specifies the desired time of departure. Uses the given time to calculate the route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
    ),
  ),
  DestinationPosition: type(PositionSchema).and(
    type('unknown').describe(
      '<p>The finish position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p> For example, <code>[-122.339, 47.615]</code> </p> </li> </ul> <note> <p>If you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
    ),
  ),
  'DistanceUnit?': type(DistanceUnitSchema).and(
    type('unknown').describe(
      '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
    ),
  ),
  'IncludeLegGeometry?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Set to include the geometry details in the result for each path between a pair of positions.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
    ),
  ),
  'TravelMode?': type(TravelModeSchema).and(
    type('unknown').describe(
      '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility. You can choose <code>Car</code>, <code>Truck</code>, <code>Walking</code>, <code>Bicycle</code> or <code>Motorcycle</code> as options for the <code>TravelMode</code>.</p> <note> <p> <code>Bicycle</code> and <code>Motorcycle</code> are only valid when using Grab as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more details on the using Grab for routing, including areas of coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <p>Default Value: <code>Car</code> </p>',
    ),
  ),
  'TruckModeOptions?': type(CalculateRouteTruckModeOptionsSchema).and(
    type('unknown').describe(
      '<p>Specifies route preferences when traveling by <code>Truck</code>, such as avoiding routes that use ferries or tolls, and truck specifications to consider when choosing an optimal road.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Truck</code>.</p>',
    ),
  ),
  'WaypointPositions?': type(CalculateRouteRequestWaypointPositionsListSchema).and(
    type('unknown').describe(
      '<p>Specifies an ordered list of up to 23 intermediate positions to include along a route between the departure position and destination position. </p> <ul> <li> <p>For example, from the <code>DeparturePosition</code> <code>[-123.115, 49.285]</code>, the route follows the order that the waypoint positions are given <code>[[-122.757, 49.0021],[-122.349, 47.620]]</code> </p> </li> </ul> <note> <p>If you specify a waypoint position that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> <p>Specifying more than 23 waypoints returns a <code>400 ValidationException</code> error.</p> <p>If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
    ),
  ),
}).configure({ ref: 'CalculateRouteRequest' })

export type CalculateRouteRequest = typeof CalculateRouteRequestSchema.infer

export const CreateGeofenceCollectionRequestSchema = type({
  CollectionName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>A custom name for the geofence collection.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique geofence collection name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleGeofenceCollection</code>.</p> </li> </ul>',
    ),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('An optional description for the geofence collection.'),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN. ',
    ),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
    ),
  ),
  'PricingPlanDataSource?': type(StringSchema).and(
    type('unknown').describe('This parameter is no longer used.Deprecated. No longer allowed.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>Applies one or more tags to the geofence collection. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'CreateGeofenceCollectionRequest' })

export type CreateGeofenceCollectionRequest = typeof CreateGeofenceCollectionRequestSchema.infer

export const CreateKeyRequestSchema = type({
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('An optional description for the API key resource.'),
  ),
  'ExpireTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The optional timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
    ),
  ),
  KeyName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>A custom name for the API key resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique API key name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleAPIKey</code>.</p> </li> </ul>',
    ),
  ),
  'NoExpiry?': type(BooleanSchema).and(
    type('unknown').describe(
      'Optionally set to <code>true</code> to set no expiration time for the API key. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
    ),
  ),
  Restrictions: type(ApiKeyRestrictionsSchema).and(
    type('unknown').describe('The API key restrictions for the API key resource.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>Applies one or more tags to the map resource. A tag is a key-value pair that helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'CreateKeyRequest' })

export type CreateKeyRequest = typeof CreateKeyRequestSchema.infer

export const CreateMapRequestSchema = type({
  Configuration: type(MapConfigurationSchema).and(
    type('unknown').describe(
      'Specifies the <code>MapConfiguration</code>, including the map style, for the map resource that you create. The map style defines the look of maps and the data provider for your map resource.',
    ),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('An optional description for the map resource.'),
  ),
  MapName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name for the map resource.</p> <p>Requirements:</p> <ul> <li> <p>Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique map resource name. </p> </li> <li> <p>No spaces allowed. For example, <code>ExampleMap</code>.</p> </li> </ul>',
    ),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>Applies one or more tags to the map resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'CreateMapRequest' })

export type CreateMapRequest = typeof CreateMapRequestSchema.infer

export const CreatePlaceIndexRequestSchema = type({
  DataSource: type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the geospatial data provider for the new place index.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://developers.arcgis.com/rest/geocode/api-reference/geocode-coverage.htm">Esri details on geocoding coverage</a>.</p> </li> <li> <p> <code>Grab</code> – Grab provides place index functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/geocoder/dev_guide/topics/coverage-geocoder.html">HERE details on goecoding coverage</a>.</p> <important> <p>If you specify HERE Technologies (<code>Here</code>) as the data provider, you may not <a href="https://docs.aws.amazon.com/location-places/latest/APIReference/API_DataSourceConfiguration.html">store results</a> for locations in Japan. For more information, see the <a href="http://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> for Amazon Location Service.</p> </important> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
    ),
  ),
  'DataSourceConfiguration?': type(DataSourceConfigurationSchema).and(
    type('unknown').describe('Specifies the data storage option requesting Places.'),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('The optional description for the place index resource.'),
  ),
  IndexName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the place index resource. </p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique place index resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExamplePlaceIndex</code>.</p> </li> </ul>',
    ),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>Applies one or more tags to the place index resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'CreatePlaceIndexRequest' })

export type CreatePlaceIndexRequest = typeof CreatePlaceIndexRequestSchema.infer

export const CreateRouteCalculatorRequestSchema = type({
  CalculatorName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the route calculator resource. </p> <p>Requirements:</p> <ul> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique Route calculator resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleRouteCalculator</code>.</p> </li> </ul>',
    ),
  ),
  DataSource: type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the data provider of traffic and road network data.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://doc.arcgis.com/en/arcgis-online/reference/network-coverage.htm">Esri details on street networks and traffic coverage</a>.</p> <p>Route calculators that use Esri as a data source only calculate routes that are shorter than 400 km.</p> </li> <li> <p> <code>Grab</code> – Grab provides routing functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/car-routing.html">HERE car routing coverage</a> and <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/truck-routing.html">HERE truck routing coverage</a>.</p> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
    ),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('The optional description for the route calculator resource.'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>Applies one or more tags to the route calculator resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <ul> <li> <p>For example: { <code>"tag1" : "value1"</code>, <code>"tag2" : "value2"</code>}</p> </li> </ul> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'CreateRouteCalculatorRequest' })

export type CreateRouteCalculatorRequest = typeof CreateRouteCalculatorRequestSchema.infer

export const CreateTrackerRequestSchema = type({
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('An optional description for the tracker resource.'),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN.',
    ),
  ),
  'PositionFiltering?': type(PositionFilteringSchema).and(
    type('unknown').describe(
      '<p>Specifies the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this area are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This can reduce the effects of GPS noise when displaying device trajectories on a map, and can help control your costs by reducing the number of geofence evaluations. </p> </li> </ul> <p>This field is optional. If not specified, the default value is <code>TimeBased</code>.</p>',
    ),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
    ),
  ),
  'PricingPlanDataSource?': type(StringSchema).and(
    type('unknown').describe('This parameter is no longer used.Deprecated. No longer allowed.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>Applies one or more tags to the tracker resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
    ),
  ),
  TrackerName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name for the tracker resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A-Z, a-z, 0-9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique tracker resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleTracker</code>.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'CreateTrackerRequest' })

export type CreateTrackerRequest = typeof CreateTrackerRequestSchema.infer

export const DeleteGeofenceCollectionRequestSchema = type({}).configure({
  ref: 'DeleteGeofenceCollectionRequest',
})

export type DeleteGeofenceCollectionRequest = typeof DeleteGeofenceCollectionRequestSchema.infer

export const DeleteKeyRequestSchema = type({}).configure({ ref: 'DeleteKeyRequest' })

export type DeleteKeyRequest = typeof DeleteKeyRequestSchema.infer

export const DeleteMapRequestSchema = type({}).configure({ ref: 'DeleteMapRequest' })

export type DeleteMapRequest = typeof DeleteMapRequestSchema.infer

export const DeletePlaceIndexRequestSchema = type({}).configure({ ref: 'DeletePlaceIndexRequest' })

export type DeletePlaceIndexRequest = typeof DeletePlaceIndexRequestSchema.infer

export const DeleteRouteCalculatorRequestSchema = type({}).configure({
  ref: 'DeleteRouteCalculatorRequest',
})

export type DeleteRouteCalculatorRequest = typeof DeleteRouteCalculatorRequestSchema.infer

export const DeleteTrackerRequestSchema = type({}).configure({ ref: 'DeleteTrackerRequest' })

export type DeleteTrackerRequest = typeof DeleteTrackerRequestSchema.infer

export const DescribeGeofenceCollectionRequestSchema = type({}).configure({
  ref: 'DescribeGeofenceCollectionRequest',
})

export type DescribeGeofenceCollectionRequest = typeof DescribeGeofenceCollectionRequestSchema.infer

export const DescribeKeyRequestSchema = type({}).configure({ ref: 'DescribeKeyRequest' })

export type DescribeKeyRequest = typeof DescribeKeyRequestSchema.infer

export const DescribeMapRequestSchema = type({}).configure({ ref: 'DescribeMapRequest' })

export type DescribeMapRequest = typeof DescribeMapRequestSchema.infer

export const DescribePlaceIndexRequestSchema = type({}).configure({
  ref: 'DescribePlaceIndexRequest',
})

export type DescribePlaceIndexRequest = typeof DescribePlaceIndexRequestSchema.infer

export const DescribeRouteCalculatorRequestSchema = type({}).configure({
  ref: 'DescribeRouteCalculatorRequest',
})

export type DescribeRouteCalculatorRequest = typeof DescribeRouteCalculatorRequestSchema.infer

export const DescribeTrackerRequestSchema = type({}).configure({ ref: 'DescribeTrackerRequest' })

export type DescribeTrackerRequest = typeof DescribeTrackerRequestSchema.infer

export const DisassociateTrackerConsumerRequestSchema = type({}).configure({
  ref: 'DisassociateTrackerConsumerRequest',
})

export type DisassociateTrackerConsumerRequest =
  typeof DisassociateTrackerConsumerRequestSchema.infer

export const GetDevicePositionHistoryRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'GetDevicePositionHistoryRequestMaxResultsInteger' })

export type GetDevicePositionHistoryRequestMaxResultsInteger =
  typeof GetDevicePositionHistoryRequestMaxResultsIntegerSchema.infer

export const GetDevicePositionHistoryRequestSchema = type({
  'EndTimeExclusive?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>Specify the end time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>EndTimeExclusive</code> must be after the time for <code>StartTimeInclusive</code>.</p> </li> </ul>',
    ),
  ),
  'MaxResults?': type(GetDevicePositionHistoryRequestMaxResultsIntegerSchema).and(
    type('unknown').describe(
      '<p>An optional limit for the number of device positions returned in a single call.</p> <p>Default value: <code>100</code> </p>',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
    ),
  ),
  'StartTimeInclusive?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>Specify the start time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be 24 hours prior to the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>StartTimeInclusive</code> must be before <code>EndTimeExclusive</code>.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'GetDevicePositionHistoryRequest' })

export type GetDevicePositionHistoryRequest = typeof GetDevicePositionHistoryRequestSchema.infer

export const GetDevicePositionRequestSchema = type({}).configure({
  ref: 'GetDevicePositionRequest',
})

export type GetDevicePositionRequest = typeof GetDevicePositionRequestSchema.infer

export const GetGeofenceRequestSchema = type({}).configure({ ref: 'GetGeofenceRequest' })

export type GetGeofenceRequest = typeof GetGeofenceRequestSchema.infer

export const GetMapGlyphsRequestFontUnicodeRangeStringSchema = type('string')
  .and(/^[0-9]+-[0-9]+\.pbf$/)
  .configure({ ref: 'GetMapGlyphsRequestFontUnicodeRangeString' })

export type GetMapGlyphsRequestFontUnicodeRangeString =
  typeof GetMapGlyphsRequestFontUnicodeRangeStringSchema.infer

export const GetMapGlyphsRequestSchema = type({}).configure({ ref: 'GetMapGlyphsRequest' })

export type GetMapGlyphsRequest = typeof GetMapGlyphsRequestSchema.infer

export const GetMapSpritesRequestFileNameStringSchema = type('string')
  .and(/^sprites(@2x)?\.(png|json)$/)
  .configure({ ref: 'GetMapSpritesRequestFileNameString' })

export type GetMapSpritesRequestFileNameString =
  typeof GetMapSpritesRequestFileNameStringSchema.infer

export const GetMapSpritesRequestSchema = type({}).configure({ ref: 'GetMapSpritesRequest' })

export type GetMapSpritesRequest = typeof GetMapSpritesRequestSchema.infer

export const GetMapStyleDescriptorRequestSchema = type({}).configure({
  ref: 'GetMapStyleDescriptorRequest',
})

export type GetMapStyleDescriptorRequest = typeof GetMapStyleDescriptorRequestSchema.infer

export const GetMapTileRequestXStringSchema = type('string')
  .and(/\d+/)
  .configure({ ref: 'GetMapTileRequestXString' })

export type GetMapTileRequestXString = typeof GetMapTileRequestXStringSchema.infer

export const GetMapTileRequestYStringSchema = type('string')
  .and(/\d+/)
  .configure({ ref: 'GetMapTileRequestYString' })

export type GetMapTileRequestYString = typeof GetMapTileRequestYStringSchema.infer

export const GetMapTileRequestZStringSchema = type('string')
  .and(/\d+/)
  .configure({ ref: 'GetMapTileRequestZString' })

export type GetMapTileRequestZString = typeof GetMapTileRequestZStringSchema.infer

export const GetMapTileRequestSchema = type({}).configure({ ref: 'GetMapTileRequest' })

export type GetMapTileRequest = typeof GetMapTileRequestSchema.infer

export const GetPlaceRequestSchema = type({}).configure({ ref: 'GetPlaceRequest' })

export type GetPlaceRequest = typeof GetPlaceRequestSchema.infer

export const ListDevicePositionsRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'ListDevicePositionsRequestMaxResultsInteger' })

export type ListDevicePositionsRequestMaxResultsInteger =
  typeof ListDevicePositionsRequestMaxResultsIntegerSchema.infer

export const ListDevicePositionsRequestSchema = type({
  'MaxResults?': type(ListDevicePositionsRequestMaxResultsIntegerSchema).and(
    type('unknown').describe(
      '<p>An optional limit for the number of entries returned in a single call.</p> <p>Default value: <code>100</code> </p>',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
    ),
  ),
}).configure({ ref: 'ListDevicePositionsRequest' })

export type ListDevicePositionsRequest = typeof ListDevicePositionsRequestSchema.infer

export const ListGeofenceCollectionsRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'ListGeofenceCollectionsRequestMaxResultsInteger' })

export type ListGeofenceCollectionsRequestMaxResultsInteger =
  typeof ListGeofenceCollectionsRequestMaxResultsIntegerSchema.infer

export const ListGeofenceCollectionsRequestSchema = type({
  'MaxResults?': type(ListGeofenceCollectionsRequestMaxResultsIntegerSchema).and(
    type('unknown').describe(
      '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
    ),
  ),
}).configure({ ref: 'ListGeofenceCollectionsRequest' })

export type ListGeofenceCollectionsRequest = typeof ListGeofenceCollectionsRequestSchema.infer

export const ListGeofencesRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'ListGeofencesRequestMaxResultsInteger' })

export type ListGeofencesRequestMaxResultsInteger =
  typeof ListGeofencesRequestMaxResultsIntegerSchema.infer

export const ListGeofencesRequestSchema = type({
  'MaxResults?': type(ListGeofencesRequestMaxResultsIntegerSchema).and(
    type('unknown').describe(
      '<p>An optional limit for the number of geofences returned in a single call. </p> <p>Default value: <code>100</code> </p>',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
    ),
  ),
}).configure({ ref: 'ListGeofencesRequest' })

export type ListGeofencesRequest = typeof ListGeofencesRequestSchema.infer

export const ListKeysRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'ListKeysRequestMaxResultsInteger' })

export type ListKeysRequestMaxResultsInteger = typeof ListKeysRequestMaxResultsIntegerSchema.infer

export const ListKeysRequestSchema = type({
  'Filter?': type(ApiKeyFilterSchema).and(
    type('unknown').describe(
      'Optionally filter the list to only <code>Active</code> or <code>Expired</code> API keys.',
    ),
  ),
  'MaxResults?': type(ListKeysRequestMaxResultsIntegerSchema).and(
    type('unknown').describe(
      '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
    ),
  ),
}).configure({ ref: 'ListKeysRequest' })

export type ListKeysRequest = typeof ListKeysRequestSchema.infer

export const ListMapsRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'ListMapsRequestMaxResultsInteger' })

export type ListMapsRequestMaxResultsInteger = typeof ListMapsRequestMaxResultsIntegerSchema.infer

export const ListMapsRequestSchema = type({
  'MaxResults?': type(ListMapsRequestMaxResultsIntegerSchema).and(
    type('unknown').describe(
      '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
    ),
  ),
}).configure({ ref: 'ListMapsRequest' })

export type ListMapsRequest = typeof ListMapsRequestSchema.infer

export const ListPlaceIndexesRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'ListPlaceIndexesRequestMaxResultsInteger' })

export type ListPlaceIndexesRequestMaxResultsInteger =
  typeof ListPlaceIndexesRequestMaxResultsIntegerSchema.infer

export const ListPlaceIndexesRequestSchema = type({
  'MaxResults?': type(ListPlaceIndexesRequestMaxResultsIntegerSchema).and(
    type('unknown').describe(
      '<p>An optional limit for the maximum number of results returned in a single call.</p> <p>Default value: <code>100</code> </p>',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
    ),
  ),
}).configure({ ref: 'ListPlaceIndexesRequest' })

export type ListPlaceIndexesRequest = typeof ListPlaceIndexesRequestSchema.infer

export const ListRouteCalculatorsRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'ListRouteCalculatorsRequestMaxResultsInteger' })

export type ListRouteCalculatorsRequestMaxResultsInteger =
  typeof ListRouteCalculatorsRequestMaxResultsIntegerSchema.infer

export const ListRouteCalculatorsRequestSchema = type({
  'MaxResults?': type(ListRouteCalculatorsRequestMaxResultsIntegerSchema).and(
    type('unknown').describe(
      '<p>An optional maximum number of results returned in a single call.</p> <p>Default Value: <code>100</code> </p>',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default Value: <code>null</code> </p>',
    ),
  ),
}).configure({ ref: 'ListRouteCalculatorsRequest' })

export type ListRouteCalculatorsRequest = typeof ListRouteCalculatorsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListTrackerConsumersRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'ListTrackerConsumersRequestMaxResultsInteger' })

export type ListTrackerConsumersRequestMaxResultsInteger =
  typeof ListTrackerConsumersRequestMaxResultsIntegerSchema.infer

export const ListTrackerConsumersRequestSchema = type({
  'MaxResults?': type(ListTrackerConsumersRequestMaxResultsIntegerSchema).and(
    type('unknown').describe(
      '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
    ),
  ),
}).configure({ ref: 'ListTrackerConsumersRequest' })

export type ListTrackerConsumersRequest = typeof ListTrackerConsumersRequestSchema.infer

export const ListTrackersRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'ListTrackersRequestMaxResultsInteger' })

export type ListTrackersRequestMaxResultsInteger =
  typeof ListTrackersRequestMaxResultsIntegerSchema.infer

export const ListTrackersRequestSchema = type({
  'MaxResults?': type(ListTrackersRequestMaxResultsIntegerSchema).and(
    type('unknown').describe(
      '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
    ),
  ),
}).configure({ ref: 'ListTrackersRequest' })

export type ListTrackersRequest = typeof ListTrackersRequestSchema.infer

export const PropertyMapKeyStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
  .configure({ ref: 'PropertyMapKeyString' })

export type PropertyMapKeyString = typeof PropertyMapKeyStringSchema.infer

export const PutGeofenceRequestSchema = type({
  Geometry: type(GeofenceGeometrySchema).and(
    type('unknown').describe(
      '<p>Contains the details to specify the position of the geofence. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Each <a href="https://docs.aws.amazon.com/location-geofences/latest/APIReference/API_GeofenceGeometry.html"> geofence polygon</a> can have a maximum of 1,000 vertices.</p> </note>',
    ),
  ),
}).configure({ ref: 'PutGeofenceRequest' })

export type PutGeofenceRequest = typeof PutGeofenceRequestSchema.infer

export const SearchPlaceIndexForPositionRequestSchema = type({
  'Language?': type(LanguageTagSchema).and(
    type('unknown').describe(
      '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for a location around Athens, Greece, with the <code>language</code> parameter set to <code>en</code>. The <code>city</code> in the results will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the <code>city</code> in the results will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
    ),
  ),
  'MaxResults?': type(PlaceIndexSearchResultLimitSchema).and(
    type('unknown').describe(
      '<p>An optional parameter. The maximum number of results returned per request.</p> <p>Default value: <code>50</code> </p>',
    ),
  ),
  Position: type(PositionSchema).and(
    type('unknown').describe(
      '<p>Specifies the longitude and latitude of the position to query.</p> <p> This parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents a position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
    ),
  ),
}).configure({ ref: 'SearchPlaceIndexForPositionRequest' })

export type SearchPlaceIndexForPositionRequest =
  typeof SearchPlaceIndexForPositionRequestSchema.infer

export const SearchPlaceIndexForSuggestionsRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 15',
).configure({ ref: 'SearchPlaceIndexForSuggestionsRequestMaxResultsInteger' })

export type SearchPlaceIndexForSuggestionsRequestMaxResultsInteger =
  typeof SearchPlaceIndexForSuggestionsRequestMaxResultsIntegerSchema.infer

export const SearchPlaceIndexForSuggestionsRequestTextStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .configure({ ref: 'SearchPlaceIndexForSuggestionsRequestTextString' })

export type SearchPlaceIndexForSuggestionsRequestTextString =
  typeof SearchPlaceIndexForSuggestionsRequestTextStringSchema.infer

export const SearchPlaceIndexForSuggestionsRequestSchema = type({
  'BiasPosition?': type(PositionSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that indicates a preference for place suggestions that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
    ),
  ),
  'FilterBBox?': type(BoundingBoxSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that limits the search results by returning only suggestions within a specified bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
    ),
  ),
  'FilterCountries?': type(CountryCodeListSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that limits the search results by returning only suggestions within the provided list of countries.</p> <ul> <li> <p>Use the <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country code. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
    ),
  ),
  'Language?': type(LanguageTagSchema).and(
    type('unknown').describe(
      '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Gr</code> to get suggestions with the <code>language</code> parameter set to <code>en</code>. The results found will most likely be returned as <code>Athens, Greece</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα, Ελλάδα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
    ),
  ),
  'MaxResults?': type(SearchPlaceIndexForSuggestionsRequestMaxResultsIntegerSchema).and(
    type('unknown').describe(
      '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>5</code> </p>',
    ),
  ),
  Text: type(SearchPlaceIndexForSuggestionsRequestTextStringSchema).and(
    type('unknown').describe(
      'The free-form partial text to use to generate place suggestions. For example, <code>eiffel tow</code>.',
    ),
  ),
}).configure({ ref: 'SearchPlaceIndexForSuggestionsRequest' })

export type SearchPlaceIndexForSuggestionsRequest =
  typeof SearchPlaceIndexForSuggestionsRequestSchema.infer

export const SearchPlaceIndexForTextRequestTextStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .configure({ ref: 'SearchPlaceIndexForTextRequestTextString' })

export type SearchPlaceIndexForTextRequestTextString =
  typeof SearchPlaceIndexForTextRequestTextStringSchema.infer

export const SearchPlaceIndexForTextRequestSchema = type({
  'BiasPosition?': type(PositionSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that indicates a preference for places that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
    ),
  ),
  'FilterBBox?': type(BoundingBoxSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that limits the search results by returning only places that are within the provided bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
    ),
  ),
  'FilterCountries?': type(CountryCodeListSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that limits the search results by returning only places that are in a specified list of countries.</p> <ul> <li> <p>Valid values include <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country codes. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
    ),
  ),
  'Language?': type(LanguageTagSchema).and(
    type('unknown').describe(
      '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Greece</code>, with the <code>language</code> parameter set to <code>en</code>. The result found will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
    ),
  ),
  'MaxResults?': type(PlaceIndexSearchResultLimitSchema).and(
    type('unknown').describe(
      '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>50</code> </p>',
    ),
  ),
  Text: type(SearchPlaceIndexForTextRequestTextStringSchema).and(
    type('unknown').describe(
      'The address, name, city, or region to be used in the search in free-form text format. For example, <code>123 Any Street</code>.',
    ),
  ),
}).configure({ ref: 'SearchPlaceIndexForTextRequest' })

export type SearchPlaceIndexForTextRequest = typeof SearchPlaceIndexForTextRequestSchema.infer

export const TagKeySchema = type('string')
  .and(/^[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagKeysSchema = type(type(StringSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'TagKeys' })

export type TagKeys = typeof TagKeysSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagMapSchema).and(
    type('unknown').describe(
      '<p>Applies one or more tags to specific resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateGeofenceCollectionRequestSchema = type({
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('Updates the description for the geofence collection.'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
    ),
  ),
  'PricingPlanDataSource?': type(StringSchema).and(
    type('unknown').describe('This parameter is no longer used.Deprecated. No longer allowed.'),
  ),
}).configure({ ref: 'UpdateGeofenceCollectionRequest' })

export type UpdateGeofenceCollectionRequest = typeof UpdateGeofenceCollectionRequestSchema.infer

export const UpdateKeyRequestSchema = type({
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('Updates the description for the API key resource.'),
  ),
  'ExpireTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Updates the timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
    ),
  ),
  'ForceUpdate?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>The boolean flag to be included for updating <code>ExpireTime</code> or <code>Restrictions</code> details.</p> <p>Must be set to <code>true</code> to update an API key resource that has been used in the past 7 days.</p> <p> <code>False</code> if force update is not preferred</p> <p>Default value: <code>False</code> </p>',
    ),
  ),
  'NoExpiry?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the API key should expire. Set to <code>true</code> to set the API key to have no expiration time.',
    ),
  ),
  'Restrictions?': type(ApiKeyRestrictionsSchema).and(
    type('unknown').describe('Updates the API key restrictions for the API key resource.'),
  ),
}).configure({ ref: 'UpdateKeyRequest' })

export type UpdateKeyRequest = typeof UpdateKeyRequestSchema.infer

export const UpdateMapRequestSchema = type({
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('Updates the description for the map resource.'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
    ),
  ),
}).configure({ ref: 'UpdateMapRequest' })

export type UpdateMapRequest = typeof UpdateMapRequestSchema.infer

export const UpdatePlaceIndexRequestSchema = type({
  'DataSourceConfiguration?': type(DataSourceConfigurationSchema).and(
    type('unknown').describe('Updates the data storage option for the place index resource.'),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('Updates the description for the place index resource.'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
    ),
  ),
}).configure({ ref: 'UpdatePlaceIndexRequest' })

export type UpdatePlaceIndexRequest = typeof UpdatePlaceIndexRequestSchema.infer

export const UpdateRouteCalculatorRequestSchema = type({
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('Updates the description for the route calculator resource.'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
    ),
  ),
}).configure({ ref: 'UpdateRouteCalculatorRequest' })

export type UpdateRouteCalculatorRequest = typeof UpdateRouteCalculatorRequestSchema.infer

export const UpdateTrackerRequestSchema = type({
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('Updates the description for the tracker resource.'),
  ),
  'PositionFiltering?': type(PositionFilteringSchema).and(
    type('unknown').describe(
      '<p>Updates the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this distance are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This helps educe the effects of GPS noise when displaying device trajectories on a map, and can help control costs by reducing the number of geofence evaluations. </p> </li> </ul>',
    ),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
    ),
  ),
  'PricingPlanDataSource?': type(StringSchema).and(
    type('unknown').describe('This parameter is no longer used.Deprecated. No longer allowed.'),
  ),
}).configure({ ref: 'UpdateTrackerRequest' })

export type UpdateTrackerRequest = typeof UpdateTrackerRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
