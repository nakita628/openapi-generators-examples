import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociateTrackerConsumerResponseSchema = z.object({})

export type AssociateTrackerConsumerResponse = z.infer<
  typeof AssociateTrackerConsumerResponseSchema
>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const IdSchema = z
  .string()
  .regex(/^[-._\p{L}\p{N}]+$/u)
  .min(1)
  .max(100)

export type Id = z.infer<typeof IdSchema>

export const BatchItemErrorCodeSchema = z.enum([
  'AccessDeniedError',
  'ConflictError',
  'InternalServerError',
  'ResourceNotFoundError',
  'ThrottlingError',
  'ValidationError',
])

export type BatchItemErrorCode = z.infer<typeof BatchItemErrorCodeSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const BatchItemErrorSchema = z
  .object({
    Code: z
      .intersection(
        BatchItemErrorCodeSchema,
        z.any().meta({ description: 'The error code associated with the batch request error.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A message with the reason for the batch request error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the batch request error details associated with the request.' })

export type BatchItemError = z.infer<typeof BatchItemErrorSchema>

export const BatchDeleteDevicePositionHistoryErrorSchema = z
  .object({
    DeviceId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The ID of the device for this position.' }),
    ),
    Error: BatchItemErrorSchema,
  })
  .meta({ description: 'Contains the tracker resource details.' })

export type BatchDeleteDevicePositionHistoryError = z.infer<
  typeof BatchDeleteDevicePositionHistoryErrorSchema
>

export const BatchDeleteDevicePositionHistoryErrorListSchema = z.array(
  BatchDeleteDevicePositionHistoryErrorSchema,
)

export type BatchDeleteDevicePositionHistoryErrorList = z.infer<
  typeof BatchDeleteDevicePositionHistoryErrorListSchema
>

export const BatchDeleteDevicePositionHistoryResponseSchema = z.object({
  Errors: z.intersection(
    BatchDeleteDevicePositionHistoryErrorListSchema,
    z
      .any()
      .meta({
        description: 'Contains error details for each device history that failed to delete.',
      }),
  ),
})

export type BatchDeleteDevicePositionHistoryResponse = z.infer<
  typeof BatchDeleteDevicePositionHistoryResponseSchema
>

export const BatchDeleteGeofenceErrorSchema = z
  .object({
    Error: z.intersection(
      BatchItemErrorSchema,
      z.any().meta({ description: 'Contains details associated to the batch error.' }),
    ),
    GeofenceId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The geofence associated with the error message.' }),
    ),
  })
  .meta({
    description:
      'Contains error details for each geofence that failed to delete from the geofence collection.',
  })

export type BatchDeleteGeofenceError = z.infer<typeof BatchDeleteGeofenceErrorSchema>

export const BatchDeleteGeofenceErrorListSchema = z.array(BatchDeleteGeofenceErrorSchema)

export type BatchDeleteGeofenceErrorList = z.infer<typeof BatchDeleteGeofenceErrorListSchema>

export const BatchDeleteGeofenceResponseSchema = z.object({
  Errors: z.intersection(
    BatchDeleteGeofenceErrorListSchema,
    z
      .any()
      .meta({ description: 'Contains error details for each geofence that failed to delete.' }),
  ),
})

export type BatchDeleteGeofenceResponse = z.infer<typeof BatchDeleteGeofenceResponseSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const BatchEvaluateGeofencesErrorSchema = z
  .object({
    DeviceId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The device associated with the position evaluation error.' }),
    ),
    Error: z.intersection(
      BatchItemErrorSchema,
      z.any().meta({ description: 'Contains details associated to the batch error.' }),
    ),
    SampleTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a timestamp for when the error occurred in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        }),
    ),
  })
  .meta({
    description:
      'Contains error details for each device that failed to evaluate its position against the geofences in a given geofence collection.',
  })

export type BatchEvaluateGeofencesError = z.infer<typeof BatchEvaluateGeofencesErrorSchema>

export const BatchEvaluateGeofencesErrorListSchema = z.array(BatchEvaluateGeofencesErrorSchema)

export type BatchEvaluateGeofencesErrorList = z.infer<typeof BatchEvaluateGeofencesErrorListSchema>

export const BatchEvaluateGeofencesResponseSchema = z.object({
  Errors: z.intersection(
    BatchEvaluateGeofencesErrorListSchema,
    z
      .any()
      .meta({
        description:
          'Contains error details for each device that failed to evaluate its position against the given geofence collection.',
      }),
  ),
})

export type BatchEvaluateGeofencesResponse = z.infer<typeof BatchEvaluateGeofencesResponseSchema>

export const PositionalAccuracyHorizontalDoubleSchema = z.number().min(0).max(10000)

export type PositionalAccuracyHorizontalDouble = z.infer<
  typeof PositionalAccuracyHorizontalDoubleSchema
>

export const PositionalAccuracySchema = z
  .object({
    Horizontal: z.intersection(
      PositionalAccuracyHorizontalDoubleSchema,
      z
        .any()
        .meta({
          description:
            "Estimated maximum distance, in meters, between the measured position and the true position of a device, along the Earth's surface.",
        }),
    ),
  })
  .meta({ description: 'Defines the level of certainty of the position.' })

export type PositionalAccuracy = z.infer<typeof PositionalAccuracySchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const PositionSchema = z.array(DoubleSchema).length(2)

export type Position = z.infer<typeof PositionSchema>

export const PropertyMapValueStringSchema = z.string().min(1).max(40)

export type PropertyMapValueString = z.infer<typeof PropertyMapValueStringSchema>

export const PropertyMapSchema = z.record(z.string(), PropertyMapValueStringSchema)

export type PropertyMap = z.infer<typeof PropertyMapSchema>

export const DevicePositionUpdateSchema = z
  .object({
    Accuracy: z
      .intersection(
        PositionalAccuracySchema,
        z.any().meta({ description: 'The accuracy of the device position.' }),
      )
      .exactOptional(),
    DeviceId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The device associated to the position update.' }),
    ),
    Position: z.intersection(
      PositionSchema,
      z
        .any()
        .meta({
          description:
            'The latest device position defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">WGS 84</a> format: <code>[X or longitude, Y or latitude]</code>.',
        }),
    ),
    PositionProperties: z
      .intersection(
        PropertyMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>Associates one of more properties with the position update. A property is a key-value pair stored with the position update and added to any geofence event the update may trigger.</p> <p>Format: <code>"key" : "value"</code> </p>',
          }),
      )
      .exactOptional(),
    SampleTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        }),
    ),
  })
  .meta({ description: 'Contains the position update details for a device.' })

export type DevicePositionUpdate = z.infer<typeof DevicePositionUpdateSchema>

export const DevicePositionSchema = z
  .object({
    Accuracy: z
      .intersection(
        PositionalAccuracySchema,
        z.any().meta({ description: 'The accuracy of the device position.' }),
      )
      .exactOptional(),
    DeviceId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The device whose position you retrieved.' }),
      )
      .exactOptional(),
    Position: z.intersection(
      PositionSchema,
      z.any().meta({ description: 'The last known device position.' }),
    ),
    PositionProperties: z
      .intersection(
        PropertyMapSchema,
        z.any().meta({ description: 'The properties associated with the position.' }),
      )
      .exactOptional(),
    ReceivedTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp for when the tracker resource received the device position in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        }),
    ),
    SampleTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        }),
    ),
  })
  .meta({ description: 'Contains the device position details.' })

export type DevicePosition = z.infer<typeof DevicePositionSchema>

export const DevicePositionListSchema = z.array(DevicePositionSchema)

export type DevicePositionList = z.infer<typeof DevicePositionListSchema>

export const BatchGetDevicePositionErrorSchema = z
  .object({
    DeviceId: z.intersection(
      IdSchema,
      z.any().meta({ description: "The ID of the device that didn't return a position." }),
    ),
    Error: z.intersection(
      BatchItemErrorSchema,
      z.any().meta({ description: 'Contains details related to the error code.' }),
    ),
  })
  .meta({ description: "Contains error details for each device that didn't return a position." })

export type BatchGetDevicePositionError = z.infer<typeof BatchGetDevicePositionErrorSchema>

export const BatchGetDevicePositionErrorListSchema = z.array(BatchGetDevicePositionErrorSchema)

export type BatchGetDevicePositionErrorList = z.infer<typeof BatchGetDevicePositionErrorListSchema>

export const BatchGetDevicePositionResponseSchema = z.object({
  DevicePositions: z.intersection(
    DevicePositionListSchema,
    z
      .any()
      .meta({
        description:
          'Contains device position details such as the device ID, position, and timestamps for when the position was received and sampled.',
      }),
  ),
  Errors: z.intersection(
    BatchGetDevicePositionErrorListSchema,
    z
      .any()
      .meta({
        description:
          'Contains error details for each device that failed to send its position to the tracker resource.',
      }),
  ),
})

export type BatchGetDevicePositionResponse = z.infer<typeof BatchGetDevicePositionResponseSchema>

export const BatchPutGeofenceErrorSchema = z
  .object({
    Error: z.intersection(
      BatchItemErrorSchema,
      z.any().meta({ description: 'Contains details associated to the batch error.' }),
    ),
    GeofenceId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The geofence associated with the error message.' }),
    ),
  })
  .meta({
    description:
      'Contains error details for each geofence that failed to be stored in a given geofence collection.',
  })

export type BatchPutGeofenceError = z.infer<typeof BatchPutGeofenceErrorSchema>

export const BatchPutGeofenceErrorListSchema = z.array(BatchPutGeofenceErrorSchema)

export type BatchPutGeofenceErrorList = z.infer<typeof BatchPutGeofenceErrorListSchema>

export const BatchPutGeofenceSuccessSchema = z
  .object({
    CreateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp for when the geofence was stored in a geofence collection in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        }),
    ),
    GeofenceId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The geofence successfully stored in a geofence collection.' }),
    ),
    UpdateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp for when the geofence was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        }),
    ),
  })
  .meta({
    description:
      'Contains a summary of each geofence that was successfully stored in a given geofence collection.',
  })

export type BatchPutGeofenceSuccess = z.infer<typeof BatchPutGeofenceSuccessSchema>

export const BatchPutGeofenceSuccessListSchema = z.array(BatchPutGeofenceSuccessSchema)

export type BatchPutGeofenceSuccessList = z.infer<typeof BatchPutGeofenceSuccessListSchema>

export const BatchPutGeofenceResponseSchema = z.object({
  Errors: z.intersection(
    BatchPutGeofenceErrorListSchema,
    z
      .any()
      .meta({
        description:
          'Contains additional error details for each geofence that failed to be stored in a geofence collection.',
      }),
  ),
  Successes: z.intersection(
    BatchPutGeofenceSuccessListSchema,
    z
      .any()
      .meta({
        description:
          'Contains each geofence that was successfully stored in a geofence collection.',
      }),
  ),
})

export type BatchPutGeofenceResponse = z.infer<typeof BatchPutGeofenceResponseSchema>

export const CircleSchema = z
  .object({
    Center: z.intersection(
      PositionSchema,
      z
        .any()
        .meta({
          description:
            'A single point geometry, specifying the center of the circle, using <a href="https://gisgeography.com/wgs84-world-geodetic-system/">WGS 84</a> coordinates, in the form <code>[longitude, latitude]</code>.',
        }),
    ),
    Radius: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({
          description:
            'The radius of the circle in meters. Must be greater than zero and no larger than 100,000 (100 kilometers).',
        }),
    ),
  })
  .meta({ description: 'A circle on the earth, as defined by a center point and a radius.' })

export type Circle = z.infer<typeof CircleSchema>

export const LinearRingSchema = z.array(PositionSchema).min(4)

export type LinearRing = z.infer<typeof LinearRingSchema>

export const LinearRingsSchema = z.array(LinearRingSchema).min(1)

export type LinearRings = z.infer<typeof LinearRingsSchema>

export const GeofenceGeometrySchema = z
  .object({
    Circle: z
      .intersection(
        CircleSchema,
        z
          .any()
          .meta({
            description: 'A circle on the earth, as defined by a center point and a radius.',
          }),
      )
      .exactOptional(),
    Polygon: z
      .intersection(
        LinearRingsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A polygon is a list of linear rings which are each made up of a list of vertices.</p> <p>Each vertex is a 2-dimensional point of the form: <code>[longitude, latitude]</code>. This is represented as an array of doubles of length 2 (so <code>[double, double]</code>).</p> <p>An array of 4 or more vertices, where the first and last vertex are the same (to form a closed boundary), is called a linear ring. The linear ring vertices must be listed in counter-clockwise order around the ring’s interior. The linear ring is represented as an array of vertices, or an array of arrays of doubles (<code>[[double, double], ...]</code>).</p> <p>A geofence consists of a single linear ring. To allow for future expansion, the Polygon parameter takes an array of linear rings, which is represented as an array of arrays of arrays of doubles (<code>[[[double, double], ...], ...]</code>).</p> <p>A linear ring for use in geofences can consist of between 4 and 1,000 vertices.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Contains the geofence geometry details.</p> <p>A geofence geometry is made up of either a polygon or a circle. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Amazon Location doesn't currently support polygons with holes, multipolygons, polygons that are wound clockwise, or that cross the antimeridian. </p> </note>",
  })

export type GeofenceGeometry = z.infer<typeof GeofenceGeometrySchema>

export const BatchPutGeofenceRequestEntrySchema = z
  .object({
    GeofenceId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the geofence to be stored in a given geofence collection.',
        }),
    ),
    Geometry: z.intersection(
      GeofenceGeometrySchema,
      z
        .any()
        .meta({
          description:
            '<p>Contains the details of the position of the geofence. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Each <a href="https://docs.aws.amazon.com/location-geofences/latest/APIReference/API_GeofenceGeometry.html"> geofence polygon</a> can have a maximum of 1,000 vertices.</p> </note>',
        }),
    ),
  })
  .meta({ description: 'Contains geofence geometry details. ' })

export type BatchPutGeofenceRequestEntry = z.infer<typeof BatchPutGeofenceRequestEntrySchema>

export const BatchUpdateDevicePositionErrorSchema = z
  .object({
    DeviceId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The device associated with the failed location update.' }),
    ),
    Error: z.intersection(
      BatchItemErrorSchema,
      z
        .any()
        .meta({
          description:
            'Contains details related to the error code such as the error code and error message.',
        }),
    ),
    SampleTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp at which the device position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        }),
    ),
  })
  .meta({
    description: 'Contains error details for each device that failed to update its position.',
  })

export type BatchUpdateDevicePositionError = z.infer<typeof BatchUpdateDevicePositionErrorSchema>

export const BatchUpdateDevicePositionErrorListSchema = z.array(
  BatchUpdateDevicePositionErrorSchema,
)

export type BatchUpdateDevicePositionErrorList = z.infer<
  typeof BatchUpdateDevicePositionErrorListSchema
>

export const BatchUpdateDevicePositionResponseSchema = z.object({
  Errors: z.intersection(
    BatchUpdateDevicePositionErrorListSchema,
    z
      .any()
      .meta({
        description: 'Contains error details for each device that failed to update its position.',
      }),
  ),
})

export type BatchUpdateDevicePositionResponse = z.infer<
  typeof BatchUpdateDevicePositionResponseSchema
>

export const LegDistanceDoubleSchema = z.number().min(0)

export type LegDistanceDouble = z.infer<typeof LegDistanceDoubleSchema>

export const LegDurationSecondsDoubleSchema = z.number().min(0)

export type LegDurationSecondsDouble = z.infer<typeof LegDurationSecondsDoubleSchema>

export const LineStringSchema = z.array(PositionSchema).min(2)

export type LineString = z.infer<typeof LineStringSchema>

export const LegGeometrySchema = z
  .object({
    LineString: z
      .intersection(
        LineStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An ordered list of positions used to plot a route on a map. </p> <p>The first position is closest to the start position for the leg, and the last position is the closest to the end position for the leg.</p> <ul> <li> <p>For example, <code>[[-123.117, 49.284],[-123.115, 49.285],[-123.115, 49.285]]</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the geometry details for each path between a pair of positions. Used in plotting a route leg on a map.',
  })

export type LegGeometry = z.infer<typeof LegGeometrySchema>

export const StepDistanceDoubleSchema = z.number().min(0)

export type StepDistanceDouble = z.infer<typeof StepDistanceDoubleSchema>

export const StepDurationSecondsDoubleSchema = z.number().min(0)

export type StepDurationSecondsDouble = z.infer<typeof StepDurationSecondsDoubleSchema>

export const StepGeometryOffsetIntegerSchema = z.int().min(0)

export type StepGeometryOffsetInteger = z.infer<typeof StepGeometryOffsetIntegerSchema>

export const StepSchema = z
  .object({
    Distance: z.intersection(
      StepDistanceDoubleSchema,
      z
        .any()
        .meta({
          description:
            "The travel distance between the step's <code>StartPosition</code> and <code>EndPosition</code>.",
        }),
    ),
    DurationSeconds: z.intersection(
      StepDurationSecondsDoubleSchema,
      z
        .any()
        .meta({
          description:
            "The estimated travel time, in seconds, from the step's <code>StartPosition</code> to the <code>EndPosition</code>. . The travel mode and departure time that you specify in the request determines the calculated time.",
        }),
    ),
    EndPosition: z.intersection(
      PositionSchema,
      z
        .any()
        .meta({
          description:
            'The end position of a step. If the position the last step in the leg, this position is the same as the end position of the leg.',
        }),
    ),
    GeometryOffset: z
      .intersection(
        StepGeometryOffsetIntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>Represents the start position, or index, in a sequence of steps within the leg's line string geometry. For example, the index of the first step in a leg geometry is <code>0</code>. </p> <p>Included in the response for queries that set <code>IncludeLegGeometry</code> to <code>True</code>. </p>",
          }),
      )
      .exactOptional(),
    StartPosition: z.intersection(
      PositionSchema,
      z
        .any()
        .meta({
          description:
            'The starting position of a step. If the position is the first step in the leg, this position is the same as the start position of the leg.',
        }),
    ),
  })
  .meta({
    description:
      ' Represents an element of a leg within a route. A step contains instructions for how to move to the next step in the leg. ',
  })

export type Step = z.infer<typeof StepSchema>

export const StepListSchema = z.array(StepSchema)

export type StepList = z.infer<typeof StepListSchema>

export const LegSchema = z
  .object({
    Distance: z.intersection(
      LegDistanceDoubleSchema,
      z
        .any()
        .meta({
          description:
            "<p>The distance between the leg's <code>StartPosition</code> and <code>EndPosition</code> along a calculated route. </p> <ul> <li> <p>The default measurement is <code>Kilometers</code> unless the request specifies a <code>DistanceUnit</code> of <code>Miles</code>.</p> </li> </ul>",
        }),
    ),
    DurationSeconds: z.intersection(
      LegDurationSecondsDoubleSchema,
      z
        .any()
        .meta({
          description:
            "The estimated travel time between the leg's <code>StartPosition</code> and <code>EndPosition</code>. The travel mode and departure time that you specify in the request determines the calculated time.",
        }),
    ),
    EndPosition: z.intersection(
      PositionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The terminating position of the leg. Follows the format <code>[longitude,latitude]</code>.</p> <note> <p>If the <code>EndPosition</code> isn\'t located on a road, it\'s <a href="https://docs.aws.amazon.com/location/latest/developerguide/nap-to-nearby-road.html">snapped to a nearby road</a>. </p> </note>',
        }),
    ),
    Geometry: z
      .intersection(
        LegGeometrySchema,
        z
          .any()
          .meta({ description: "Contains the calculated route's path as a linestring geometry." }),
      )
      .exactOptional(),
    StartPosition: z.intersection(
      PositionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The starting position of the leg. Follows the format <code>[longitude,latitude]</code>.</p> <note> <p>If the <code>StartPosition</code> isn\'t located on a road, it\'s <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">snapped to a nearby road</a>. </p> </note>',
        }),
    ),
    Steps: z.intersection(
      StepListSchema,
      z
        .any()
        .meta({
          description:
            "Contains a list of steps, which represent subsections of a leg. Each step provides instructions for how to move to the next step in the leg such as the step's start position, end position, travel distance, travel duration, and geometry offset.",
        }),
    ),
  })
  .meta({
    description:
      '<p>Contains the calculated route\'s details for each path between a pair of positions. The number of legs returned corresponds to one fewer than the total number of positions in the request. </p> <p>For example, a route with a departure position and destination position returns one leg with the positions <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">snapped to a nearby road</a>:</p> <ul> <li> <p>The <code>StartPosition</code> is the departure position.</p> </li> <li> <p>The <code>EndPosition</code> is the destination position.</p> </li> </ul> <p>A route with a waypoint between the departure and destination position returns two legs with the positions snapped to a nearby road:</p> <ul> <li> <p>Leg 1: The <code>StartPosition</code> is the departure position . The <code>EndPosition</code> is the waypoint positon.</p> </li> <li> <p>Leg 2: The <code>StartPosition</code> is the waypoint position. The <code>EndPosition</code> is the destination position.</p> </li> </ul>',
  })

export type Leg = z.infer<typeof LegSchema>

export const LegListSchema = z.array(LegSchema)

export type LegList = z.infer<typeof LegListSchema>

export const CalculateRouteSummaryDistanceDoubleSchema = z.number().min(0)

export type CalculateRouteSummaryDistanceDouble = z.infer<
  typeof CalculateRouteSummaryDistanceDoubleSchema
>

export const DistanceUnitSchema = z.enum(['Kilometers', 'Miles'])

export type DistanceUnit = z.infer<typeof DistanceUnitSchema>

export const CalculateRouteSummaryDurationSecondsDoubleSchema = z.number().min(0)

export type CalculateRouteSummaryDurationSecondsDouble = z.infer<
  typeof CalculateRouteSummaryDurationSecondsDoubleSchema
>

export const BoundingBoxSchema = z.array(DoubleSchema).length(4)

export type BoundingBox = z.infer<typeof BoundingBoxSchema>

export const CalculateRouteSummarySchema = z
  .object({
    DataSource: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The data provider of traffic and road network data used to calculate the route. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
        }),
    ),
    Distance: z.intersection(
      CalculateRouteSummaryDistanceDoubleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The total distance covered by the route. The sum of the distance travelled between every stop on the route.</p> <note> <p>If Esri is the data source for the route calculator, the route distance can’t be greater than 400 km. If the route exceeds 400 km, the response is a <code>400 RoutesValidationException</code> error.</p> </note>',
        }),
    ),
    DistanceUnit: z.intersection(
      DistanceUnitSchema,
      z.any().meta({ description: 'The unit of measurement for route distances.' }),
    ),
    DurationSeconds: z.intersection(
      CalculateRouteSummaryDurationSecondsDoubleSchema,
      z
        .any()
        .meta({
          description:
            'The total travel time for the route measured in seconds. The sum of the travel time between every stop on the route.',
        }),
    ),
    RouteBBox: z.intersection(
      BoundingBoxSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a geographical box surrounding a route. Used to zoom into a route when displaying it in a map. For example, <code>[min x, min y, max x, max y]</code>.</p> <p>The first 2 <code>bbox</code> parameters describe the lower southwest corner: </p> <ul> <li> <p>The first <code>bbox</code> position is the X coordinate or longitude of the lower southwest corner. </p> </li> <li> <p>The second <code>bbox</code> position is the Y coordinate or latitude of the lower southwest corner. </p> </li> </ul> <p>The next 2 <code>bbox</code> parameters describe the upper northeast corner: </p> <ul> <li> <p>The third <code>bbox</code> position is the X coordinate, or longitude of the upper northeast corner. </p> </li> <li> <p>The fourth <code>bbox</code> position is the Y coordinate, or latitude of the upper northeast corner. </p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'A summary of the calculated route.' })

export type CalculateRouteSummary = z.infer<typeof CalculateRouteSummarySchema>

export const CalculateRouteResponseSchema = z
  .object({
    Legs: z.intersection(
      LegListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Contains details about each path between a pair of positions included along a route such as: <code>StartPosition</code>, <code>EndPosition</code>, <code>Distance</code>, <code>DurationSeconds</code>, <code>Geometry</code>, and <code>Steps</code>. The number of legs returned corresponds to one fewer than the total number of positions in the request. </p> <p>For example, a route with a departure position and destination position returns one leg with the positions <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">snapped to a nearby road</a>:</p> <ul> <li> <p>The <code>StartPosition</code> is the departure position.</p> </li> <li> <p>The <code>EndPosition</code> is the destination position.</p> </li> </ul> <p>A route with a waypoint between the departure and destination position returns two legs with the positions snapped to a nearby road:</p> <ul> <li> <p>Leg 1: The <code>StartPosition</code> is the departure position . The <code>EndPosition</code> is the waypoint positon.</p> </li> <li> <p>Leg 2: The <code>StartPosition</code> is the waypoint position. The <code>EndPosition</code> is the destination position.</p> </li> </ul>',
        }),
    ),
    Summary: z.intersection(
      CalculateRouteSummarySchema,
      z
        .any()
        .meta({
          description:
            'Contains information about the whole route, such as: <code>RouteBBox</code>, <code>DataSource</code>, <code>Distance</code>, <code>DistanceUnit</code>, and <code>DurationSeconds</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Returns the result of the route calculation. Metadata includes legs and route summary.',
  })

export type CalculateRouteResponse = z.infer<typeof CalculateRouteResponseSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const TruckDimensionsHeightDoubleSchema = z.number().min(0)

export type TruckDimensionsHeightDouble = z.infer<typeof TruckDimensionsHeightDoubleSchema>

export const TruckDimensionsLengthDoubleSchema = z.number().min(0)

export type TruckDimensionsLengthDouble = z.infer<typeof TruckDimensionsLengthDoubleSchema>

export const DimensionUnitSchema = z.enum(['Meters', 'Feet'])

export type DimensionUnit = z.infer<typeof DimensionUnitSchema>

export const TruckDimensionsWidthDoubleSchema = z.number().min(0)

export type TruckDimensionsWidthDouble = z.infer<typeof TruckDimensionsWidthDoubleSchema>

export const TruckDimensionsSchema = z
  .object({
    Height: z
      .intersection(
        TruckDimensionsHeightDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The height of the truck.</p> <ul> <li> <p>For example, <code>4.5</code>.</p> </li> </ul> <note> <p> For routes calculated with a HERE resource, this value must be between 0 and 50 meters. </p> </note>',
          }),
      )
      .exactOptional(),
    Length: z
      .intersection(
        TruckDimensionsLengthDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The length of the truck.</p> <ul> <li> <p>For example, <code>15.5</code>.</p> </li> </ul> <note> <p> For routes calculated with a HERE resource, this value must be between 0 and 300 meters. </p> </note>',
          }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        DimensionUnitSchema,
        z
          .any()
          .meta({
            description:
              '<p> Specifies the unit of measurement for the truck dimensions.</p> <p>Default Value: <code>Meters</code> </p>',
          }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        TruckDimensionsWidthDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The width of the truck.</p> <ul> <li> <p>For example, <code>4.5</code>.</p> </li> </ul> <note> <p> For routes calculated with a HERE resource, this value must be between 0 and 50 meters. </p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Contains details about the truck dimensions in the unit of measurement that you specify. Used to filter out roads that can't support or allow the specified dimensions for requests that specify <code>TravelMode</code> as <code>Truck</code>.",
  })

export type TruckDimensions = z.infer<typeof TruckDimensionsSchema>

export const TruckWeightTotalDoubleSchema = z.number().min(0)

export type TruckWeightTotalDouble = z.infer<typeof TruckWeightTotalDoubleSchema>

export const VehicleWeightUnitSchema = z.enum(['Kilograms', 'Pounds'])

export type VehicleWeightUnit = z.infer<typeof VehicleWeightUnitSchema>

export const TruckWeightSchema = z
  .object({
    Total: z
      .intersection(
        TruckWeightTotalDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The total weight of the truck. </p> <ul> <li> <p>For example, <code>3500</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        VehicleWeightUnitSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unit of measurement to use for the truck weight.</p> <p>Default Value: <code>Kilograms</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Contains details about the truck's weight specifications. Used to avoid roads that can't support or allow the total weight for requests that specify <code>TravelMode</code> as <code>Truck</code>.",
  })

export type TruckWeight = z.infer<typeof TruckWeightSchema>

export const RouteMatrixEntryDistanceDoubleSchema = z.number().min(0)

export type RouteMatrixEntryDistanceDouble = z.infer<typeof RouteMatrixEntryDistanceDoubleSchema>

export const RouteMatrixEntryDurationSecondsDoubleSchema = z.number().min(0)

export type RouteMatrixEntryDurationSecondsDouble = z.infer<
  typeof RouteMatrixEntryDurationSecondsDoubleSchema
>

export const RouteMatrixErrorCodeSchema = z.enum([
  'RouteNotFound',
  'RouteTooLong',
  'PositionsNotFound',
  'DestinationPositionNotFound',
  'DeparturePositionNotFound',
  'OtherValidationError',
])

export type RouteMatrixErrorCode = z.infer<typeof RouteMatrixErrorCodeSchema>

export const RouteMatrixEntryErrorSchema = z
  .object({
    Code: z.intersection(
      RouteMatrixErrorCodeSchema,
      z.any().meta({ description: 'The type of error which occurred for the route calculation.' }),
    ),
    Message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A message about the error that occurred for the route calculation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An error corresponding to the calculation of a route between the <code>DeparturePosition</code> and <code>DestinationPosition</code>.</p> <p>The error code can be one of the following:</p> <ul> <li> <p> <code>RouteNotFound</code> - Unable to find a valid route with the given parameters.</p> </li> </ul> <ul> <li> <p> <code>RouteTooLong</code> - Route calculation went beyond the maximum size of a route and was terminated before completion.</p> </li> </ul> <ul> <li> <p> <code>PositionsNotFound</code> - One or more of the input positions were not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>DestinationPositionNotFound</code> - The destination position was not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>DeparturePositionNotFound</code> - The departure position was not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>OtherValidationError</code> - The given inputs were not valid or a route was not found. More information is given in the error <code>Message</code> </p> </li> </ul>',
  })

export type RouteMatrixEntryError = z.infer<typeof RouteMatrixEntryErrorSchema>

export const RouteMatrixEntrySchema = z
  .object({
    Distance: z
      .intersection(
        RouteMatrixEntryDistanceDoubleSchema,
        z.any().meta({ description: 'The total distance of travel for the route.' }),
      )
      .exactOptional(),
    DurationSeconds: z
      .intersection(
        RouteMatrixEntryDurationSecondsDoubleSchema,
        z.any().meta({ description: 'The expected duration of travel for the route.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        RouteMatrixEntryErrorSchema,
        z
          .any()
          .meta({
            description:
              'An error corresponding to the calculation of a route between the <code>DeparturePosition</code> and <code>DestinationPosition</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result for the calculated route of one <code>DeparturePosition</code> <code>DestinationPosition</code> pair.',
  })

export type RouteMatrixEntry = z.infer<typeof RouteMatrixEntrySchema>

export const RouteMatrixRowSchema = z.array(RouteMatrixEntrySchema)

export type RouteMatrixRow = z.infer<typeof RouteMatrixRowSchema>

export const RouteMatrixSchema = z.array(RouteMatrixRowSchema)

export type RouteMatrix = z.infer<typeof RouteMatrixSchema>

export const CalculateRouteMatrixResponseSnappedDeparturePositionsListSchema = z
  .array(PositionSchema)
  .min(1)
  .max(350)

export type CalculateRouteMatrixResponseSnappedDeparturePositionsList = z.infer<
  typeof CalculateRouteMatrixResponseSnappedDeparturePositionsListSchema
>

export const CalculateRouteMatrixResponseSnappedDestinationPositionsListSchema = z
  .array(PositionSchema)
  .min(1)
  .max(350)

export type CalculateRouteMatrixResponseSnappedDestinationPositionsList = z.infer<
  typeof CalculateRouteMatrixResponseSnappedDestinationPositionsListSchema
>

export const CalculateRouteMatrixSummaryErrorCountIntegerSchema = z.int().min(1).max(160000)

export type CalculateRouteMatrixSummaryErrorCountInteger = z.infer<
  typeof CalculateRouteMatrixSummaryErrorCountIntegerSchema
>

export const CalculateRouteMatrixSummaryRouteCountIntegerSchema = z.int().min(1).max(160000)

export type CalculateRouteMatrixSummaryRouteCountInteger = z.infer<
  typeof CalculateRouteMatrixSummaryRouteCountIntegerSchema
>

export const CalculateRouteMatrixSummarySchema = z
  .object({
    DataSource: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The data provider of traffic and road network data used to calculate the routes. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
        }),
    ),
    DistanceUnit: z.intersection(
      DistanceUnitSchema,
      z.any().meta({ description: 'The unit of measurement for route distances.' }),
    ),
    ErrorCount: z.intersection(
      CalculateRouteMatrixSummaryErrorCountIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The count of error results in the route matrix. If this number is 0, all routes were calculated successfully.',
        }),
    ),
    RouteCount: z.intersection(
      CalculateRouteMatrixSummaryRouteCountIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The count of cells in the route matrix. Equal to the number of <code>DeparturePositions</code> multiplied by the number of <code>DestinationPositions</code>.',
        }),
    ),
  })
  .meta({ description: 'A summary of the calculated route matrix.' })

export type CalculateRouteMatrixSummary = z.infer<typeof CalculateRouteMatrixSummarySchema>

export const CalculateRouteMatrixResponseSchema = z
  .object({
    RouteMatrix: z.intersection(
      RouteMatrixSchema,
      z
        .any()
        .meta({
          description:
            'The calculated route matrix containing the results for all pairs of <code>DeparturePositions</code> to <code>DestinationPositions</code>. Each row corresponds to one entry in <code>DeparturePositions</code>. Each entry in the row corresponds to the route from that entry in <code>DeparturePositions</code> to an entry in <code>DestinationPositions</code>. ',
        }),
    ),
    SnappedDeparturePositions: z
      .intersection(
        CalculateRouteMatrixResponseSnappedDeparturePositionsListSchema,
        z
          .any()
          .meta({
            description:
              'For routes calculated using an Esri route calculator resource, departure positions are snapped to the closest road. For Esri route calculator resources, this returns the list of departure/origin positions used for calculation of the <code>RouteMatrix</code>.',
          }),
      )
      .exactOptional(),
    SnappedDestinationPositions: z
      .intersection(
        CalculateRouteMatrixResponseSnappedDestinationPositionsListSchema,
        z
          .any()
          .meta({
            description:
              'The list of destination positions for the route matrix used for calculation of the <code>RouteMatrix</code>.',
          }),
      )
      .exactOptional(),
    Summary: z.intersection(
      CalculateRouteMatrixSummarySchema,
      z
        .any()
        .meta({
          description:
            'Contains information about the route matrix, <code>DataSource</code>, <code>DistanceUnit</code>, <code>RouteCount</code> and <code>ErrorCount</code>.',
        }),
    ),
  })
  .meta({ description: 'Returns the result of the route matrix calculation.' })

export type CalculateRouteMatrixResponse = z.infer<typeof CalculateRouteMatrixResponseSchema>

export const ArnSchema = z
  .string()
  .regex(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/)
  .min(0)
  .max(1600)

export type Arn = z.infer<typeof ArnSchema>

export const ResourceNameSchema = z
  .string()
  .regex(/^[-._\w]+$/)
  .min(1)
  .max(100)

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const CreateGeofenceCollectionResponseSchema = z.object({
  CollectionArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the geofence collection resource. Used when you need to specify a resource across all Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollection</code> </p> </li> </ul>',
      }),
  ),
  CollectionName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name for the geofence collection.' }),
  ),
  CreateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the geofence collection was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
  ),
})

export type CreateGeofenceCollectionResponse = z.infer<
  typeof CreateGeofenceCollectionResponseSchema
>

export const TagValueSchema = z
  .string()
  .regex(/^[A-Za-z0-9 _=@:.+-\/]*$/)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const ApiKeySchema = z.string().min(0).max(1000)

export type ApiKey = z.infer<typeof ApiKeySchema>

export const CreateKeyResponseSchema = z.object({
  CreateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the API key resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
  Key: z.intersection(
    ApiKeySchema,
    z
      .any()
      .meta({
        description:
          'The key value/string of an API key. This value is used when making API calls to authorize the call. For example, see <a href="https://docs.aws.amazon.com/location/latest/APIReference/API_GetMapGlyphs.html">GetMapGlyphs</a>.',
      }),
  ),
  KeyArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the API key resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:key/ExampleKey</code> </p> </li> </ul>',
      }),
  ),
  KeyName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the API key resource.' }),
  ),
})

export type CreateKeyResponse = z.infer<typeof CreateKeyResponseSchema>

export const ApiKeyActionSchema = z.string().regex(/^geo:GetMap\*$/)

export type ApiKeyAction = z.infer<typeof ApiKeyActionSchema>

export const ApiKeyRestrictionsAllowActionsListSchema = z.array(ApiKeyActionSchema).length(1)

export type ApiKeyRestrictionsAllowActionsList = z.infer<
  typeof ApiKeyRestrictionsAllowActionsListSchema
>

export const RefererPatternSchema = z
  .string()
  .regex(/^([$\-._+!*\u0060(),;\/?:@=&\w]|%([0-9a-fA-F?]{2}|[0-9a-fA-F?]?[*]))+$/)
  .min(0)
  .max(253)

export type RefererPattern = z.infer<typeof RefererPatternSchema>

export const ApiKeyRestrictionsAllowReferersListSchema = z.array(RefererPatternSchema).min(1).max(5)

export type ApiKeyRestrictionsAllowReferersList = z.infer<
  typeof ApiKeyRestrictionsAllowReferersListSchema
>

export const GeoArnSchema = z
  .string()
  .regex(
    /^arn(:[a-z0-9]+([.-][a-z0-9]+)*):geo(:([a-z0-9]+([.-][a-z0-9]+)*))(:[0-9]+):((\*)|([-a-z]+[\/][*-._\w]+))$/,
  )
  .min(0)
  .max(1600)

export type GeoArn = z.infer<typeof GeoArnSchema>

export const ApiKeyRestrictionsAllowResourcesListSchema = z.array(GeoArnSchema).min(1).max(5)

export type ApiKeyRestrictionsAllowResourcesList = z.infer<
  typeof ApiKeyRestrictionsAllowResourcesListSchema
>

export const CreateMapResponseSchema = z.object({
  CreateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the map resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      }),
  ),
  MapArn: z.intersection(
    GeoArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the map resource. Used to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:map/ExampleMap</code> </p> </li> </ul>',
      }),
  ),
  MapName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the map resource.' }),
  ),
})

export type CreateMapResponse = z.infer<typeof CreateMapResponseSchema>

export const MapStyleSchema = z
  .string()
  .regex(/^[-._\w]+$/)
  .min(1)
  .max(100)

export type MapStyle = z.infer<typeof MapStyleSchema>

export const CreatePlaceIndexResponseSchema = z.object({
  CreateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the place index resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
  IndexArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the place index resource. Used to specify a resource across Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:place-index/ExamplePlaceIndex</code> </p> </li> </ul>',
      }),
  ),
  IndexName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name for the place index resource.' }),
  ),
})

export type CreatePlaceIndexResponse = z.infer<typeof CreatePlaceIndexResponseSchema>

export const IntendedUseSchema = z.enum(['SingleUse', 'Storage'])

export type IntendedUse = z.infer<typeof IntendedUseSchema>

export const CreateRouteCalculatorResponseSchema = z.object({
  CalculatorArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the route calculator resource. Use the ARN when you specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:route-calculator/ExampleCalculator</code> </p> </li> </ul>',
      }),
  ),
  CalculatorName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the route calculator resource. </p> <ul> <li> <p>For example, <code>ExampleRouteCalculator</code>.</p> </li> </ul>',
      }),
  ),
  CreateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          '<p>The timestamp when the route calculator resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      }),
  ),
})

export type CreateRouteCalculatorResponse = z.infer<typeof CreateRouteCalculatorResponseSchema>

export const CreateTrackerResponseSchema = z.object({
  CreateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the tracker resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
  TrackerArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:tracker/ExampleTracker</code> </p> </li> </ul>',
      }),
  ),
  TrackerName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the tracker resource.' }),
  ),
})

export type CreateTrackerResponse = z.infer<typeof CreateTrackerResponseSchema>

export const DeleteGeofenceCollectionResponseSchema = z.object({})

export type DeleteGeofenceCollectionResponse = z.infer<
  typeof DeleteGeofenceCollectionResponseSchema
>

export const DeleteKeyResponseSchema = z.object({})

export type DeleteKeyResponse = z.infer<typeof DeleteKeyResponseSchema>

export const DeleteMapResponseSchema = z.object({})

export type DeleteMapResponse = z.infer<typeof DeleteMapResponseSchema>

export const DeletePlaceIndexResponseSchema = z.object({})

export type DeletePlaceIndexResponse = z.infer<typeof DeletePlaceIndexResponseSchema>

export const DeleteRouteCalculatorResponseSchema = z.object({})

export type DeleteRouteCalculatorResponse = z.infer<typeof DeleteRouteCalculatorResponseSchema>

export const DeleteTrackerResponseSchema = z.object({})

export type DeleteTrackerResponse = z.infer<typeof DeleteTrackerResponseSchema>

export const ResourceDescriptionSchema = z.string().min(0).max(1000)

export type ResourceDescription = z.infer<typeof ResourceDescriptionSchema>

export const KmsKeyIdSchema = z.string().min(1).max(2048)

export type KmsKeyId = z.infer<typeof KmsKeyIdSchema>

export const PricingPlanSchema = z.enum([
  'RequestBasedUsage',
  'MobileAssetTracking',
  'MobileAssetManagement',
])

export type PricingPlan = z.infer<typeof PricingPlanSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const DescribeGeofenceCollectionResponseSchema = z.object({
  CollectionArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the geofence collection resource. Used when you need to specify a resource across all Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollection</code> </p> </li> </ul>',
      }),
  ),
  CollectionName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the geofence collection.' }),
  ),
  CreateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the geofence resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
  ),
  Description: z.intersection(
    ResourceDescriptionSchema,
    z.any().meta({ description: 'The optional description for the geofence collection.' }),
  ),
  KmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a> assigned to the Amazon Location resource',
        }),
    )
    .exactOptional(),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  PricingPlanDataSource: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'No longer used. Always returns an empty string.Deprecated. Unused.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'Displays the key, value pairs of tags associated with this resource.',
        }),
    )
    .exactOptional(),
  UpdateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the geofence collection was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
  ),
})

export type DescribeGeofenceCollectionResponse = z.infer<
  typeof DescribeGeofenceCollectionResponseSchema
>

export const ApiKeyRestrictionsSchema = z
  .object({
    AllowActions: z.intersection(
      ApiKeyRestrictionsAllowActionsListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of allowed actions that an API key resource grants permissions to perform</p> <note> <p>Currently, the only valid action is <code>geo:GetMap*</code> as an input to the list. For example, <code>["geo:GetMap*"]</code> is valid but <code>["geo:GetMapTile"]</code> is not.</p> </note>',
        }),
    ),
    AllowReferers: z
      .intersection(
        ApiKeyRestrictionsAllowReferersListSchema,
        z
          .any()
          .meta({
            description:
              '<p>An optional list of allowed HTTP referers for which requests must originate from. Requests using this API key from other domains will not be allowed.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9) or any symbols in this list <code>$\\-._+!*`(),;/?:@=&amp;</code> </p> </li> <li> <p>May contain a percent (%) if followed by 2 hexadecimal digits (A-F, a-f, 0-9); this is used for URL encoding purposes.</p> </li> <li> <p>May contain wildcard characters question mark (?) and asterisk (*).</p> <p>Question mark (?) will replace any single character (including hexadecimal digits).</p> <p>Asterisk (*) will replace any multiple characters (including multiple hexadecimal digits).</p> </li> <li> <p>No spaces allowed. For example, <code>https://example.com</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    AllowResources: z.intersection(
      ApiKeyRestrictionsAllowResourcesListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of allowed resource ARNs that a API key bearer can perform actions on</p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p> <note> <p>In this preview, you can allow only map resources.</p> </note> <p>Requirements:</p> <ul> <li> <p>Must be prefixed with <code>arn</code>.</p> </li> <li> <p> <code>partition</code> and <code>service</code> must not be empty and should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>region</code> and <code>account-id</code> can be empty or should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>resource-id</code> can begin with any character except for forward slash (/) and contain any characters after, including forward slashes to form a path.</p> <p> <code>resource-id</code> can also include wildcard characters, denoted by an asterisk (*).</p> </li> <li> <p> <code>arn</code>, <code>partition</code>, <code>service</code>, <code>region</code>, <code>account-id</code> and <code>resource-id</code> must be delimited by a colon (:).</p> </li> <li> <p>No spaces allowed. For example, <code>arn:aws:geo:region:<i>account-id</i>:map/ExampleMap*</code>.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
  })

export type ApiKeyRestrictions = z.infer<typeof ApiKeyRestrictionsSchema>

export const DescribeKeyResponseSchema = z.object({
  CreateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the API key resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'The optional description for the API key resource.' }),
    )
    .exactOptional(),
  ExpireTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
  Key: z.intersection(
    ApiKeySchema,
    z.any().meta({ description: 'The key value/string of an API key.' }),
  ),
  KeyArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the API key resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:key/ExampleKey</code> </p> </li> </ul>',
      }),
  ),
  KeyName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the API key resource.' }),
  ),
  Restrictions: ApiKeyRestrictionsSchema,
  Tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'Tags associated with the API key resource.' }),
    )
    .exactOptional(),
  UpdateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the API key resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
})

export type DescribeKeyResponse = z.infer<typeof DescribeKeyResponseSchema>

export const MapConfigurationSchema = z
  .object({
    Style: z.intersection(
      MapStyleSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the map style selected from an available data provider.</p> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri map styles</a>:</p> <ul> <li> <p> <code>VectorEsriDarkGrayCanvas</code> – The Esri Dark Gray Canvas map style. A vector basemap with a dark gray, neutral background with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>RasterEsriImagery</code> – The Esri Imagery map style. A raster basemap that provides one meter or better satellite and aerial imagery in many parts of the world and lower resolution satellite imagery worldwide. </p> </li> <li> <p> <code>VectorEsriLightGrayCanvas</code> – The Esri Light Gray Canvas map style, which provides a detailed vector basemap with a light gray, neutral background style with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>VectorEsriTopographic</code> – The Esri Light map style, which provides a detailed vector basemap with a classic Esri map style.</p> </li> <li> <p> <code>VectorEsriStreets</code> – The Esri World Streets map style, which provides a detailed vector basemap for the world symbolized with a classic Esri street map style. The vector tile layer is similar in content and style to the World Street Map raster map.</p> </li> <li> <p> <code>VectorEsriNavigation</code> – The Esri World Navigation map style, which provides a detailed basemap for the world symbolized with a custom navigation map style that\'s designed for use during the day in mobile devices.</p> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies map styles</a>:</p> <ul> <li> <p> <code>VectorHereContrast</code> – The HERE Contrast (Berlin) map style is a high contrast detailed base map of the world that blends 3D and 2D rendering.</p> <note> <p>The <code>VectorHereContrast</code> style has been renamed from <code>VectorHereBerlin</code>. <code>VectorHereBerlin</code> has been deprecated, but will continue to work in applications that use it.</p> </note> </li> <li> <p> <code>VectorHereExplore</code> – A default HERE map style containing a neutral, global map and its features including roads, buildings, landmarks, and water features. It also now includes a fully designed map of Japan.</p> </li> <li> <p> <code>VectorHereExploreTruck</code> – A global map containing truck restrictions and attributes (e.g. width / height / HAZMAT) symbolized with highlighted segments and icons on top of HERE Explore to support use cases within transport and logistics.</p> </li> <li> <p> <code>RasterHereExploreSatellite</code> – A global map containing high resolution satellite imagery.</p> </li> <li> <p> <code>HybridHereExploreSatellite</code> – A global map displaying the road network, street names, and city labels over satellite imagery. This style will automatically retrieve both raster and vector tiles, and your charges will be based on total tiles retrieved.</p> <note> <p>Hybrid styles use both vector and raster tiles when rendering the map that you see. This means that more tiles are retrieved than when using either vector or raster tiles alone. Your charges will include all tiles retrieved.</p> </note> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps map styles</a>:</p> <ul> <li> <p> <code>VectorGrabStandardLight</code> – The Grab Standard Light map style provides a basemap with detailed land use coloring, area names, roads, landmarks, and points of interest covering Southeast Asia.</p> </li> <li> <p> <code>VectorGrabStandardDark</code> – The Grab Standard Dark map style provides a dark variation of the standard basemap covering Southeast Asia.</p> </li> </ul> <note> <p>Grab provides maps only for countries in Southeast Asia, and is only available in the Asia Pacific (Singapore) Region (<code>ap-southeast-1</code>). For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and area covered</a>.</p> </note> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/open-data.html">Open Data map styles</a>:</p> <ul> <li> <p> <code>VectorOpenDataStandardLight</code> – The Open Data Standard Light map style provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataStandardDark</code> – Open Data Standard Dark is a dark-themed map style that provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataVisualizationLight</code> – The Open Data Visualization Light map style is a light-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> <li> <p> <code>VectorOpenDataVisualizationDark</code> – The Open Data Visualization Dark map style is a dark-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'Specifies the map tile style selected from an available provider.' })

export type MapConfiguration = z.infer<typeof MapConfigurationSchema>

export const DescribeMapResponseSchema = z.object({
  Configuration: z.intersection(
    MapConfigurationSchema,
    z
      .any()
      .meta({ description: 'Specifies the map tile style selected from a partner data provider.' }),
  ),
  CreateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the map resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      }),
  ),
  DataSource: z.intersection(
    StringSchema,
    z.any().meta({ description: 'Specifies the data provider for the associated map tiles.' }),
  ),
  Description: z.intersection(
    ResourceDescriptionSchema,
    z.any().meta({ description: 'The optional description for the map resource.' }),
  ),
  MapArn: z.intersection(
    GeoArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the map resource. Used to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:map/ExampleMap</code> </p> </li> </ul>',
      }),
  ),
  MapName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The map style selected from an available provider.' }),
  ),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'Tags associated with the map resource.' }),
    )
    .exactOptional(),
  UpdateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the map resource was last update in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
      }),
  ),
})

export type DescribeMapResponse = z.infer<typeof DescribeMapResponseSchema>

export const DataSourceConfigurationSchema = z
  .object({
    IntendedUse: z
      .intersection(
        IntendedUseSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies how the results of an operation will be stored by the caller. </p> <p>Valid values include:</p> <ul> <li> <p> <code>SingleUse</code> specifies that the results won't be stored. </p> </li> <li> <p> <code>Storage</code> specifies that the result can be cached or stored in a database.</p> </li> </ul> <p>Default value: <code>SingleUse</code> </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies the data storage option chosen for requesting Places.</p> <important> <p>When using Amazon Location Places:</p> <ul> <li> <p>If using HERE Technologies as a data provider, you can\'t store results for locations in Japan by setting <code>IntendedUse</code> to <code>Storage</code>. parameter.</p> </li> <li> <p>Under the <code>MobileAssetTracking</code> or <code>MobilAssetManagement</code> pricing plan, you can\'t store results from your place index resources by setting <code>IntendedUse</code> to <code>Storage</code>. This returns a validation exception error.</p> </li> </ul> <p>For more information, see the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a> for Amazon Location Service.</p> </important>',
  })

export type DataSourceConfiguration = z.infer<typeof DataSourceConfigurationSchema>

export const DescribePlaceIndexResponseSchema = z.object({
  CreateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the place index resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
  DataSource: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The data provider of geospatial data. Values can be one of the following:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
      }),
  ),
  DataSourceConfiguration: z.intersection(
    DataSourceConfigurationSchema,
    z.any().meta({ description: 'The specified data storage option for requesting Places.' }),
  ),
  Description: z.intersection(
    ResourceDescriptionSchema,
    z.any().meta({ description: 'The optional description for the place index resource.' }),
  ),
  IndexArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the place index resource. Used to specify a resource across Amazon Web Services. </p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:place-index/ExamplePlaceIndex</code> </p> </li> </ul>',
      }),
  ),
  IndexName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the place index resource being described.' }),
  ),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'Tags associated with place index resource.' }),
    )
    .exactOptional(),
  UpdateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the place index resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
})

export type DescribePlaceIndexResponse = z.infer<typeof DescribePlaceIndexResponseSchema>

export const DescribeRouteCalculatorResponseSchema = z.object({
  CalculatorArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the Route calculator resource. Use the ARN when you specify a resource across Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:route-calculator/ExampleCalculator</code> </p> </li> </ul>',
      }),
  ),
  CalculatorName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the route calculator resource being described.' }),
  ),
  CreateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          '<p>The timestamp when the route calculator resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      }),
  ),
  DataSource: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The data provider of traffic and road network data. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
      }),
  ),
  Description: z.intersection(
    ResourceDescriptionSchema,
    z.any().meta({ description: 'The optional description of the route calculator resource.' }),
  ),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'Tags associated with route calculator resource.' }),
    )
    .exactOptional(),
  UpdateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          '<p>The timestamp when the route calculator resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      }),
  ),
})

export type DescribeRouteCalculatorResponse = z.infer<typeof DescribeRouteCalculatorResponseSchema>

export const PositionFilteringSchema = z.enum(['TimeBased', 'DistanceBased', 'AccuracyBased'])

export type PositionFiltering = z.infer<typeof PositionFilteringSchema>

export const DescribeTrackerResponseSchema = z.object({
  CreateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the tracker resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
  Description: z.intersection(
    ResourceDescriptionSchema,
    z.any().meta({ description: 'The optional description for the tracker resource.' }),
  ),
  KmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a> assigned to the Amazon Location resource.',
        }),
    )
    .exactOptional(),
  PositionFiltering: z
    .intersection(
      PositionFilteringSchema,
      z.any().meta({ description: 'The position filtering method of the tracker resource.' }),
    )
    .exactOptional(),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  PricingPlanDataSource: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'No longer used. Always returns an empty string.Deprecated. Unused.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags associated with the tracker resource.' }),
    )
    .exactOptional(),
  TrackerArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:tracker/ExampleTracker</code> </p> </li> </ul>',
      }),
  ),
  TrackerName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the tracker resource.' }),
  ),
  UpdateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the tracker resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
})

export type DescribeTrackerResponse = z.infer<typeof DescribeTrackerResponseSchema>

export const DisassociateTrackerConsumerResponseSchema = z.object({})

export type DisassociateTrackerConsumerResponse = z.infer<
  typeof DisassociateTrackerConsumerResponseSchema
>

export const GetDevicePositionResponseSchema = z.object({
  Accuracy: z
    .intersection(
      PositionalAccuracySchema,
      z.any().meta({ description: 'The accuracy of the device position.' }),
    )
    .exactOptional(),
  DeviceId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The device whose position you retrieved.' }),
    )
    .exactOptional(),
  Position: z.intersection(
    PositionSchema,
    z.any().meta({ description: 'The last known device position.' }),
  ),
  PositionProperties: z
    .intersection(
      PropertyMapSchema,
      z.any().meta({ description: 'The properties associated with the position.' }),
    )
    .exactOptional(),
  ReceivedTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the tracker resource received the device position in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601 </a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
  SampleTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601 </a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
})

export type GetDevicePositionResponse = z.infer<typeof GetDevicePositionResponseSchema>

export const TokenSchema = z.string().min(1).max(2000)

export type Token = z.infer<typeof TokenSchema>

export const GetDevicePositionHistoryResponseSchema = z.object({
  DevicePositions: z.intersection(
    DevicePositionListSchema,
    z
      .any()
      .meta({ description: 'Contains the position history details for the requested device.' }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results.',
        }),
    )
    .exactOptional(),
})

export type GetDevicePositionHistoryResponse = z.infer<
  typeof GetDevicePositionHistoryResponseSchema
>

export const GetGeofenceResponseSchema = z.object({
  CreateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the geofence collection was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
  ),
  GeofenceId: z.intersection(IdSchema, z.any().meta({ description: 'The geofence identifier.' })),
  Geometry: z.intersection(
    GeofenceGeometrySchema,
    z
      .any()
      .meta({
        description: 'Contains the geofence geometry details describing a polygon or a circle.',
      }),
  ),
  Status: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>Identifies the state of the geofence. A geofence will hold one of the following states:</p> <ul> <li> <p> <code>ACTIVE</code> — The geofence has been indexed by the system. </p> </li> <li> <p> <code>PENDING</code> — The geofence is being processed by the system.</p> </li> <li> <p> <code>FAILED</code> — The geofence failed to be indexed by the system.</p> </li> <li> <p> <code>DELETED</code> — The geofence has been deleted from the system index.</p> </li> <li> <p> <code>DELETING</code> — The geofence is being deleted from the system index.</p> </li> </ul>',
      }),
  ),
  UpdateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the geofence collection was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
  ),
})

export type GetGeofenceResponse = z.infer<typeof GetGeofenceResponseSchema>

export const BlobSchema = z.string()

export type Blob = z.infer<typeof BlobSchema>

export const GetMapGlyphsResponseSchema = z.object({
  Blob: z
    .intersection(BlobSchema, z.any().meta({ description: 'The glyph, as binary blob.' }))
    .exactOptional(),
})

export type GetMapGlyphsResponse = z.infer<typeof GetMapGlyphsResponseSchema>

export const GetMapSpritesResponseSchema = z.object({
  Blob: z
    .intersection(
      BlobSchema,
      z.any().meta({ description: 'Contains the body of the sprite sheet or JSON offset ﬁle.' }),
    )
    .exactOptional(),
})

export type GetMapSpritesResponse = z.infer<typeof GetMapSpritesResponseSchema>

export const GetMapStyleDescriptorResponseSchema = z.object({
  Blob: z
    .intersection(
      BlobSchema,
      z.any().meta({ description: 'Contains the body of the style descriptor.' }),
    )
    .exactOptional(),
})

export type GetMapStyleDescriptorResponse = z.infer<typeof GetMapStyleDescriptorResponseSchema>

export const GetMapTileResponseSchema = z.object({
  Blob: z
    .intersection(
      BlobSchema,
      z.any().meta({ description: 'Contains Mapbox Vector Tile (MVT) data.' }),
    )
    .exactOptional(),
})

export type GetMapTileResponse = z.infer<typeof GetMapTileResponseSchema>

export const PlaceGeometrySchema = z
  .object({
    Point: z
      .intersection(
        PositionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A single point geometry specifies a location for a Place using <a href="https://gisgeography.com/wgs84-world-geodetic-system/">WGS 84</a> coordinates:</p> <ul> <li> <p> <i>x</i> — Specifies the x coordinate or longitude. </p> </li> <li> <p> <i>y</i> — Specifies the y coordinate or latitude. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Places uses a point geometry to specify a location or a Place.' })

export type PlaceGeometry = z.infer<typeof PlaceGeometrySchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const TimeZoneSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the time zone, following the <a href="https://www.iana.org/time-zones"> IANA time zone standard</a>. For example, <code>America/Los_Angeles</code>.',
        }),
    ),
    Offset: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: "The time zone's offset, in seconds, from UTC." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a time zone. Includes the name of the time zone and the offset from UTC in seconds.',
  })

export type TimeZone = z.infer<typeof TimeZoneSchema>

export const PlaceSchema = z
  .object({
    AddressNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The numerical portion of an address, such as a building number. ',
          }),
      )
      .exactOptional(),
    Country: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A country/region specified using <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country/region code. For example, <code>CAN</code>.',
          }),
      )
      .exactOptional(),
    Geometry: PlaceGeometrySchema,
    Interpolated: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p> <code>True</code> if the result is interpolated from other known places.</p> <p> <code>False</code> if the Place is a known place.</p> <p>Not returned when the partner does not provide the information.</p> <p>For example, returns <code>False</code> for an address location that is found in the partner data, but returns <code>True</code> if an address does not exist in the partner data and its location is calculated by interpolating between other known addresses. </p>',
          }),
      )
      .exactOptional(),
    Label: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The full name and address of the point of interest such as a city, region, or country. For example, <code>123 Any Street, Any Town, USA</code>.',
          }),
      )
      .exactOptional(),
    Municipality: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A name for a local area, such as a city or town name. For example, <code>Toronto</code>.',
          }),
      )
      .exactOptional(),
    Neighborhood: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of a community district. For example, <code>Downtown</code>.',
          }),
      )
      .exactOptional(),
    PostalCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A group of numbers and letters in a country-specific format, which accompanies the address for the purpose of identifying a location. ',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A name for an area or geographical division, such as a province or state name. For example, <code>British Columbia</code>.',
          }),
      )
      .exactOptional(),
    Street: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name for a street or a road to identify a location. For example, <code>Main Street</code>.',
          }),
      )
      .exactOptional(),
    SubRegion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A county, or an area that's part of a larger region. For example, <code>Metro Vancouver</code>.",
          }),
      )
      .exactOptional(),
    TimeZone: z
      .intersection(
        TimeZoneSchema,
        z
          .any()
          .meta({
            description:
              'The time zone in which the <code>Place</code> is located. Returned only when using HERE as the selected partner.',
          }),
      )
      .exactOptional(),
    UnitNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>For addresses with multiple units, the unit identifier. Can include numbers and letters, for example <code>3B</code> or <code>Unit 123</code>.</p> <note> <p>Returned only for a place index that uses Esri as a data provider. Is not returned for <code>SearchPlaceIndexForPosition</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    UnitType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'For addresses with a <code>UnitNumber</code>, the type of unit. For example, <code>Apartment</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains details about addresses or points of interest that match the search criteria.</p> <p>Not all details are included with all responses. Some details may only be returned by specific data partners.</p>',
  })

export type Place = z.infer<typeof PlaceSchema>

export const GetPlaceResponseSchema = z.object({
  Place: z.intersection(
    PlaceSchema,
    z.any().meta({ description: 'Details about the result, such as its address and position.' }),
  ),
})

export type GetPlaceResponse = z.infer<typeof GetPlaceResponseSchema>

export const ListDevicePositionsResponseEntrySchema = z
  .object({
    Accuracy: z
      .intersection(
        PositionalAccuracySchema,
        z.any().meta({ description: 'The accuracy of the device position.' }),
      )
      .exactOptional(),
    DeviceId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The ID of the device for this position.' }),
    ),
    Position: z.intersection(
      PositionSchema,
      z
        .any()
        .meta({
          description: 'The last known device position. Empty if no positions currently stored.',
        }),
    ),
    PositionProperties: z
      .intersection(
        PropertyMapSchema,
        z.any().meta({ description: 'The properties associated with the position.' }),
      )
      .exactOptional(),
    SampleTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp at which the device position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
        }),
    ),
  })
  .meta({ description: 'Contains the tracker resource details.' })

export type ListDevicePositionsResponseEntry = z.infer<
  typeof ListDevicePositionsResponseEntrySchema
>

export const ListDevicePositionsResponseEntryListSchema = z.array(
  ListDevicePositionsResponseEntrySchema,
)

export type ListDevicePositionsResponseEntryList = z.infer<
  typeof ListDevicePositionsResponseEntryListSchema
>

export const ListDevicePositionsResponseSchema = z.object({
  Entries: z.intersection(
    ListDevicePositionsResponseEntryListSchema,
    z
      .any()
      .meta({
        description:
          "Contains details about each device's last known position. These details includes the device ID, the time when the position was sampled on the device, the time that the service received the update, and the most recent coordinates.",
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListDevicePositionsResponse = z.infer<typeof ListDevicePositionsResponseSchema>

export const ListGeofenceCollectionsResponseEntrySchema = z
  .object({
    CollectionName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the geofence collection.' }),
    ),
    CreateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp for when the geofence collection was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        }),
    ),
    Description: z.intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'The description for the geofence collection' }),
    ),
    PricingPlan: z
      .intersection(
        PricingPlanSchema,
        z
          .any()
          .meta({
            description:
              'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    PricingPlanDataSource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'No longer used. Always returns an empty string.Deprecated. Unused.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    UpdateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a timestamp for when the resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        }),
    ),
  })
  .meta({ description: 'Contains the geofence collection details.' })

export type ListGeofenceCollectionsResponseEntry = z.infer<
  typeof ListGeofenceCollectionsResponseEntrySchema
>

export const ListGeofenceCollectionsResponseEntryListSchema = z.array(
  ListGeofenceCollectionsResponseEntrySchema,
)

export type ListGeofenceCollectionsResponseEntryList = z.infer<
  typeof ListGeofenceCollectionsResponseEntryListSchema
>

export const ListGeofenceCollectionsResponseSchema = z.object({
  Entries: z.intersection(
    ListGeofenceCollectionsResponseEntryListSchema,
    z
      .any()
      .meta({
        description:
          'Lists the geofence collections that exist in your Amazon Web Services account.',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListGeofenceCollectionsResponse = z.infer<typeof ListGeofenceCollectionsResponseSchema>

export const ListGeofenceResponseEntrySchema = z
  .object({
    CreateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp for when the geofence was stored in a geofence collection in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        }),
    ),
    GeofenceId: z.intersection(IdSchema, z.any().meta({ description: 'The geofence identifier.' })),
    Geometry: z.intersection(
      GeofenceGeometrySchema,
      z
        .any()
        .meta({
          description: 'Contains the geofence geometry details describing a polygon or a circle.',
        }),
    ),
    Status: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Identifies the state of the geofence. A geofence will hold one of the following states:</p> <ul> <li> <p> <code>ACTIVE</code> — The geofence has been indexed by the system. </p> </li> <li> <p> <code>PENDING</code> — The geofence is being processed by the system.</p> </li> <li> <p> <code>FAILED</code> — The geofence failed to be indexed by the system.</p> </li> <li> <p> <code>DELETED</code> — The geofence has been deleted from the system index.</p> </li> <li> <p> <code>DELETING</code> — The geofence is being deleted from the system index.</p> </li> </ul>',
        }),
    ),
    UpdateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp for when the geofence was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
        }),
    ),
  })
  .meta({ description: 'Contains a list of geofences stored in a given geofence collection.' })

export type ListGeofenceResponseEntry = z.infer<typeof ListGeofenceResponseEntrySchema>

export const ListGeofenceResponseEntryListSchema = z.array(ListGeofenceResponseEntrySchema)

export type ListGeofenceResponseEntryList = z.infer<typeof ListGeofenceResponseEntryListSchema>

export const ListGeofencesResponseSchema = z.object({
  Entries: z.intersection(
    ListGeofenceResponseEntryListSchema,
    z
      .any()
      .meta({ description: 'Contains a list of geofences stored in the geofence collection.' }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListGeofencesResponse = z.infer<typeof ListGeofencesResponseSchema>

export const ListKeysResponseEntrySchema = z
  .object({
    CreateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp of when the API key was created, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
        }),
    ),
    Description: z
      .intersection(
        ResourceDescriptionSchema,
        z.any().meta({ description: 'The optional description for the API key resource.' }),
      )
      .exactOptional(),
    ExpireTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp for when the API key resource will expire, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
        }),
    ),
    KeyName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the API key resource.' }),
    ),
    Restrictions: ApiKeyRestrictionsSchema,
    UpdateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp of when the API key was last updated, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
        }),
    ),
  })
  .meta({ description: 'An API key resource listed in your Amazon Web Services account.' })

export type ListKeysResponseEntry = z.infer<typeof ListKeysResponseEntrySchema>

export const ListKeysResponseEntryListSchema = z.array(ListKeysResponseEntrySchema)

export type ListKeysResponseEntryList = z.infer<typeof ListKeysResponseEntryListSchema>

export const ListKeysResponseSchema = z.object({
  Entries: z.intersection(
    ListKeysResponseEntryListSchema,
    z
      .any()
      .meta({
        description:
          'Contains API key resources in your Amazon Web Services account. Details include API key name, allowed referers and timestamp for when the API key will expire.',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListKeysResponse = z.infer<typeof ListKeysResponseSchema>

export const StatusSchema = z.enum(['Active', 'Expired'])

export type Status = z.infer<typeof StatusSchema>

export const ListMapsResponseEntrySchema = z
  .object({
    CreateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp for when the map resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
        }),
    ),
    DataSource: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Specifies the data provider for the associated map tiles.' }),
    ),
    Description: z.intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'The description for the map resource.' }),
    ),
    MapName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the associated map resource.' }),
    ),
    PricingPlan: z
      .intersection(
        PricingPlanSchema,
        z
          .any()
          .meta({
            description:
              'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    UpdateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp for when the map resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Contains details of an existing map resource in your Amazon Web Services account.',
  })

export type ListMapsResponseEntry = z.infer<typeof ListMapsResponseEntrySchema>

export const ListMapsResponseEntryListSchema = z.array(ListMapsResponseEntrySchema)

export type ListMapsResponseEntryList = z.infer<typeof ListMapsResponseEntryListSchema>

export const ListMapsResponseSchema = z.object({
  Entries: z.intersection(
    ListMapsResponseEntryListSchema,
    z.any().meta({ description: 'Contains a list of maps in your Amazon Web Services account' }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListMapsResponse = z.infer<typeof ListMapsResponseSchema>

export const ListPlaceIndexesResponseEntrySchema = z
  .object({
    CreateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp for when the place index resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        }),
    ),
    DataSource: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The data provider of geospatial data. Values can be one of the following:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
        }),
    ),
    Description: z.intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'The optional description for the place index resource.' }),
    ),
    IndexName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the place index resource.' }),
    ),
    PricingPlan: z
      .intersection(
        PricingPlanSchema,
        z
          .any()
          .meta({
            description:
              'No longer used. Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    UpdateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp for when the place index resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        }),
    ),
  })
  .meta({ description: 'A place index resource listed in your Amazon Web Services account.' })

export type ListPlaceIndexesResponseEntry = z.infer<typeof ListPlaceIndexesResponseEntrySchema>

export const ListPlaceIndexesResponseEntryListSchema = z.array(ListPlaceIndexesResponseEntrySchema)

export type ListPlaceIndexesResponseEntryList = z.infer<
  typeof ListPlaceIndexesResponseEntryListSchema
>

export const ListPlaceIndexesResponseSchema = z.object({
  Entries: z.intersection(
    ListPlaceIndexesResponseEntryListSchema,
    z
      .any()
      .meta({
        description:
          'Lists the place index resources that exist in your Amazon Web Services account',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token indicating that there are additional pages available. You can use the token in a new request to fetch the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListPlaceIndexesResponse = z.infer<typeof ListPlaceIndexesResponseSchema>

export const ListRouteCalculatorsResponseEntrySchema = z
  .object({
    CalculatorName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the route calculator resource.' }),
    ),
    CreateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The timestamp when the route calculator resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
        }),
    ),
    DataSource: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The data provider of traffic and road network data. Indicates one of the available providers:</p> <ul> <li> <p> <code>Esri</code> </p> </li> <li> <p> <code>Grab</code> </p> </li> <li> <p> <code>Here</code> </p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
        }),
    ),
    Description: z.intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'The optional description of the route calculator resource.' }),
    ),
    PricingPlan: z
      .intersection(
        PricingPlanSchema,
        z
          .any()
          .meta({
            description:
              'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    UpdateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The timestamp when the route calculator resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. </p> <ul> <li> <p>For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'A route calculator resource listed in your Amazon Web Services account.' })

export type ListRouteCalculatorsResponseEntry = z.infer<
  typeof ListRouteCalculatorsResponseEntrySchema
>

export const ListRouteCalculatorsResponseEntryListSchema = z.array(
  ListRouteCalculatorsResponseEntrySchema,
)

export type ListRouteCalculatorsResponseEntryList = z.infer<
  typeof ListRouteCalculatorsResponseEntryListSchema
>

export const ListRouteCalculatorsResponseSchema = z.object({
  Entries: z.intersection(
    ListRouteCalculatorsResponseEntryListSchema,
    z
      .any()
      .meta({
        description:
          'Lists the route calculator resources that exist in your Amazon Web Services account',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a subsequent request to fetch the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListRouteCalculatorsResponse = z.infer<typeof ListRouteCalculatorsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Tags that have been applied to the specified resource. Tags are mapped from the tag key to the tag value: <code>"TagKey" : "TagValue"</code>.</p> <ul> <li> <p>Format example: <code>{"tag1" : "value1", "tag2" : "value2"} </code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ArnListSchema = z.array(ArnSchema)

export type ArnList = z.infer<typeof ArnListSchema>

export const ListTrackerConsumersResponseSchema = z.object({
  ConsumerArns: z.intersection(
    ArnListSchema,
    z
      .any()
      .meta({
        description:
          'Contains the list of geofence collection ARNs associated to the tracker resource.',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListTrackerConsumersResponse = z.infer<typeof ListTrackerConsumersResponseSchema>

export const ListTrackersResponseEntrySchema = z
  .object({
    CreateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp for when the tracker resource was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        }),
    ),
    Description: z.intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'The description for the tracker resource.' }),
    ),
    PricingPlan: z
      .intersection(
        PricingPlanSchema,
        z
          .any()
          .meta({
            description:
              'Always returns <code>RequestBasedUsage</code>.Deprecated. Always returns RequestBasedUsage.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    PricingPlanDataSource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'No longer used. Always returns an empty string.Deprecated. Unused.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    TrackerName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the tracker resource.' }),
    ),
    UpdateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp at which the device\'s position was determined. Uses <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        }),
    ),
  })
  .meta({ description: 'Contains the tracker resource details.' })

export type ListTrackersResponseEntry = z.infer<typeof ListTrackersResponseEntrySchema>

export const ListTrackersResponseEntryListSchema = z.array(ListTrackersResponseEntrySchema)

export type ListTrackersResponseEntryList = z.infer<typeof ListTrackersResponseEntryListSchema>

export const ListTrackersResponseSchema = z.object({
  Entries: z.intersection(
    ListTrackersResponseEntryListSchema,
    z
      .any()
      .meta({
        description:
          'Contains tracker resources in your Amazon Web Services account. Details include tracker name, description and timestamps for when the tracker was created and last updated.',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token indicating there are additional pages available. You can use the token in a following request to fetch the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListTrackersResponse = z.infer<typeof ListTrackersResponseSchema>

export const PutGeofenceResponseSchema = z.object({
  CreateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the geofence was created in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
  ),
  GeofenceId: z.intersection(
    IdSchema,
    z.any().meta({ description: 'The geofence identifier entered in the request.' }),
  ),
  UpdateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the geofence was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
  ),
})

export type PutGeofenceResponse = z.infer<typeof PutGeofenceResponseSchema>

export const SearchForPositionResultDistanceDoubleSchema = z.number().min(0)

export type SearchForPositionResultDistanceDouble = z.infer<
  typeof SearchForPositionResultDistanceDoubleSchema
>

export const PlaceIdSchema = z.string()

export type PlaceId = z.infer<typeof PlaceIdSchema>

export const SearchForPositionResultSchema = z
  .object({
    Distance: z.intersection(
      SearchForPositionResultDistanceDoubleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The distance in meters of a great-circle arc between the query position and the result.</p> <note> <p>A great-circle arc is the shortest path on a sphere, in this case the Earth. This returns the shortest distance between two locations.</p> </note>',
        }),
    ),
    Place: z.intersection(
      PlaceSchema,
      z
        .any()
        .meta({
          description: 'Details about the search result, such as its address and position.',
        }),
    ),
    PlaceId: z
      .intersection(
        PlaceIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier of the place. You can use this with the <code>GetPlace</code> operation to find the place again later.</p> <note> <p>For <code>SearchPlaceIndexForPosition</code> operations, the <code>PlaceId</code> is returned only by place indexes that use HERE or Grab as a data provider.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains a search result from a position search query that is run on a place index resource.',
  })

export type SearchForPositionResult = z.infer<typeof SearchForPositionResultSchema>

export const SearchForPositionResultListSchema = z.array(SearchForPositionResultSchema)

export type SearchForPositionResultList = z.infer<typeof SearchForPositionResultListSchema>

export const LanguageTagSchema = z.string().min(2).max(35)

export type LanguageTag = z.infer<typeof LanguageTagSchema>

export const PlaceIndexSearchResultLimitSchema = z.int().min(1).max(50)

export type PlaceIndexSearchResultLimit = z.infer<typeof PlaceIndexSearchResultLimitSchema>

export const SearchPlaceIndexForPositionSummarySchema = z
  .object({
    DataSource: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The geospatial data provider attached to the place index resource specified in the request. Values can be one of the following:</p> <ul> <li> <p>Esri</p> </li> <li> <p>Grab</p> </li> <li> <p>Here</p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
        }),
    ),
    Language: z
      .intersection(
        LanguageTagSchema,
        z
          .any()
          .meta({
            description:
              'The preferred language used to return results. Matches the language in the request. The value is a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        PlaceIndexSearchResultLimitSchema,
        z
          .any()
          .meta({
            description:
              '<p>Contains the optional result count limit that is specified in the request.</p> <p>Default value: <code>50</code> </p>',
          }),
      )
      .exactOptional(),
    Position: z.intersection(
      PositionSchema,
      z.any().meta({ description: 'The position specified in the request.' }),
    ),
  })
  .meta({
    description: 'A summary of the request sent by using <code>SearchPlaceIndexForPosition</code>.',
  })

export type SearchPlaceIndexForPositionSummary = z.infer<
  typeof SearchPlaceIndexForPositionSummarySchema
>

export const SearchPlaceIndexForPositionResponseSchema = z.object({
  Results: z.intersection(
    SearchForPositionResultListSchema,
    z
      .any()
      .meta({
        description:
          'Returns a list of Places closest to the specified position. Each result contains additional information about the Places returned.',
      }),
  ),
  Summary: z.intersection(
    SearchPlaceIndexForPositionSummarySchema,
    z
      .any()
      .meta({
        description:
          'Contains a summary of the request. Echoes the input values for <code>Position</code>, <code>Language</code>, <code>MaxResults</code>, and the <code>DataSource</code> of the place index. ',
      }),
  ),
})

export type SearchPlaceIndexForPositionResponse = z.infer<
  typeof SearchPlaceIndexForPositionResponseSchema
>

export const SearchForSuggestionsResultSchema = z
  .object({
    PlaceId: z
      .intersection(
        PlaceIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier of the place. You can use this with the <code>GetPlace</code> operation to find the place again later.</p> <note> <p>For <code>SearchPlaceIndexForSuggestions</code> operations, the <code>PlaceId</code> is returned by place indexes that use Esri, Grab, or HERE as data providers.</p> </note>',
          }),
      )
      .exactOptional(),
    Text: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The text of the place suggestion, typically formatted as an address string.',
        }),
    ),
  })
  .meta({
    description:
      'Contains a place suggestion resulting from a place suggestion query that is run on a place index resource.',
  })

export type SearchForSuggestionsResult = z.infer<typeof SearchForSuggestionsResultSchema>

export const SearchForSuggestionsResultListSchema = z.array(SearchForSuggestionsResultSchema)

export type SearchForSuggestionsResultList = z.infer<typeof SearchForSuggestionsResultListSchema>

export const CountryCodeSchema = z.string().regex(/^[A-Z]{3}$/)

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const CountryCodeListSchema = z.array(CountryCodeSchema).min(1).max(100)

export type CountryCodeList = z.infer<typeof CountryCodeListSchema>

export const SensitiveStringSchema = z.string()

export type SensitiveString = z.infer<typeof SensitiveStringSchema>

export const SearchPlaceIndexForSuggestionsSummarySchema = z
  .object({
    BiasPosition: z
      .intersection(
        PositionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Contains the coordinates for the optional bias position specified in the request.</p> <p>This parameter contains a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
          }),
      )
      .exactOptional(),
    DataSource: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The geospatial data provider attached to the place index resource specified in the request. Values can be one of the following:</p> <ul> <li> <p>Esri</p> </li> <li> <p>Grab</p> </li> <li> <p>Here</p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
        }),
    ),
    FilterBBox: z
      .intersection(
        BoundingBoxSchema,
        z
          .any()
          .meta({
            description:
              'Contains the coordinates for the optional bounding box specified in the request.',
          }),
      )
      .exactOptional(),
    FilterCountries: z
      .intersection(
        CountryCodeListSchema,
        z
          .any()
          .meta({ description: 'Contains the optional country filter specified in the request.' }),
      )
      .exactOptional(),
    Language: z
      .intersection(
        LanguageTagSchema,
        z
          .any()
          .meta({
            description:
              'The preferred language used to return results. Matches the language in the request. The value is a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'Contains the optional result count limit specified in the request.',
          }),
      )
      .exactOptional(),
    Text: z.intersection(
      SensitiveStringSchema,
      z.any().meta({ description: 'The free-form partial text input specified in the request.' }),
    ),
  })
  .meta({
    description:
      'A summary of the request sent by using <code>SearchPlaceIndexForSuggestions</code>.',
  })

export type SearchPlaceIndexForSuggestionsSummary = z.infer<
  typeof SearchPlaceIndexForSuggestionsSummarySchema
>

export const SearchPlaceIndexForSuggestionsResponseSchema = z.object({
  Results: z.intersection(
    SearchForSuggestionsResultListSchema,
    z.any().meta({ description: 'A list of place suggestions that best match the search text.' }),
  ),
  Summary: z.intersection(
    SearchPlaceIndexForSuggestionsSummarySchema,
    z
      .any()
      .meta({
        description:
          'Contains a summary of the request. Echoes the input values for <code>BiasPosition</code>, <code>FilterBBox</code>, <code>FilterCountries</code>, <code>Language</code>, <code>MaxResults</code>, and <code>Text</code>. Also includes the <code>DataSource</code> of the place index. ',
      }),
  ),
})

export type SearchPlaceIndexForSuggestionsResponse = z.infer<
  typeof SearchPlaceIndexForSuggestionsResponseSchema
>

export const SearchForTextResultDistanceDoubleSchema = z.number().min(0)

export type SearchForTextResultDistanceDouble = z.infer<
  typeof SearchForTextResultDistanceDoubleSchema
>

export const SearchForTextResultRelevanceDoubleSchema = z.number().min(0).max(1)

export type SearchForTextResultRelevanceDouble = z.infer<
  typeof SearchForTextResultRelevanceDoubleSchema
>

export const SearchForTextResultSchema = z
  .object({
    Distance: z
      .intersection(
        SearchForTextResultDistanceDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The distance in meters of a great-circle arc between the bias position specified and the result. <code>Distance</code> will be returned only if a bias position was specified in the query.</p> <note> <p>A great-circle arc is the shortest path on a sphere, in this case the Earth. This returns the shortest distance between two locations.</p> </note>',
          }),
      )
      .exactOptional(),
    Place: z.intersection(
      PlaceSchema,
      z
        .any()
        .meta({
          description: 'Details about the search result, such as its address and position.',
        }),
    ),
    PlaceId: z
      .intersection(
        PlaceIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier of the place. You can use this with the <code>GetPlace</code> operation to find the place again later.</p> <note> <p>For <code>SearchPlaceIndexForText</code> operations, the <code>PlaceId</code> is returned only by place indexes that use HERE or Grab as a data provider.</p> </note>',
          }),
      )
      .exactOptional(),
    Relevance: z
      .intersection(
        SearchForTextResultRelevanceDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The relative confidence in the match for a result among the results returned. For example, if more fields for an address match (including house number, street, city, country/region, and postal code), the relevance score is closer to 1.</p> <p>Returned only when the partner selected is Esri or Grab.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains a search result from a text search query that is run on a place index resource.',
  })

export type SearchForTextResult = z.infer<typeof SearchForTextResultSchema>

export const SearchForTextResultListSchema = z.array(SearchForTextResultSchema)

export type SearchForTextResultList = z.infer<typeof SearchForTextResultListSchema>

export const SearchPlaceIndexForTextSummarySchema = z
  .object({
    BiasPosition: z
      .intersection(
        PositionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Contains the coordinates for the optional bias position specified in the request.</p> <p>This parameter contains a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
          }),
      )
      .exactOptional(),
    DataSource: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The geospatial data provider attached to the place index resource specified in the request. Values can be one of the following:</p> <ul> <li> <p>Esri</p> </li> <li> <p>Grab</p> </li> <li> <p>Here</p> </li> </ul> <p>For more information about data providers, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Amazon Location Service data providers</a>.</p>',
        }),
    ),
    FilterBBox: z
      .intersection(
        BoundingBoxSchema,
        z
          .any()
          .meta({
            description:
              'Contains the coordinates for the optional bounding box specified in the request.',
          }),
      )
      .exactOptional(),
    FilterCountries: z
      .intersection(
        CountryCodeListSchema,
        z
          .any()
          .meta({ description: 'Contains the optional country filter specified in the request.' }),
      )
      .exactOptional(),
    Language: z
      .intersection(
        LanguageTagSchema,
        z
          .any()
          .meta({
            description:
              'The preferred language used to return results. Matches the language in the request. The value is a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        PlaceIndexSearchResultLimitSchema,
        z
          .any()
          .meta({
            description: 'Contains the optional result count limit specified in the request.',
          }),
      )
      .exactOptional(),
    ResultBBox: z
      .intersection(
        BoundingBoxSchema,
        z
          .any()
          .meta({
            description:
              '<p>The bounding box that fully contains all search results.</p> <note> <p>If you specified the optional <code>FilterBBox</code> parameter in the request, <code>ResultBBox</code> is contained within <code>FilterBBox</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    Text: z.intersection(
      SensitiveStringSchema,
      z.any().meta({ description: 'The search text specified in the request.' }),
    ),
  })
  .meta({
    description: 'A summary of the request sent by using <code>SearchPlaceIndexForText</code>.',
  })

export type SearchPlaceIndexForTextSummary = z.infer<typeof SearchPlaceIndexForTextSummarySchema>

export const SearchPlaceIndexForTextResponseSchema = z.object({
  Results: z.intersection(
    SearchForTextResultListSchema,
    z
      .any()
      .meta({
        description:
          '<p>A list of Places matching the input text. Each result contains additional information about the specific point of interest. </p> <p>Not all response properties are included with all responses. Some properties may only be returned by specific data partners.</p>',
      }),
  ),
  Summary: z.intersection(
    SearchPlaceIndexForTextSummarySchema,
    z
      .any()
      .meta({
        description:
          'Contains a summary of the request. Echoes the input values for <code>BiasPosition</code>, <code>FilterBBox</code>, <code>FilterCountries</code>, <code>Language</code>, <code>MaxResults</code>, and <code>Text</code>. Also includes the <code>DataSource</code> of the place index and the bounding box, <code>ResultBBox</code>, which surrounds the search results. ',
      }),
  ),
})

export type SearchPlaceIndexForTextResponse = z.infer<typeof SearchPlaceIndexForTextResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateGeofenceCollectionResponseSchema = z.object({
  CollectionArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the updated geofence collection. Used to specify a resource across Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollection</code> </p> </li> </ul>',
      }),
  ),
  CollectionName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the updated geofence collection.' }),
  ),
  UpdateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The time when the geofence collection was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code> ',
      }),
  ),
})

export type UpdateGeofenceCollectionResponse = z.infer<
  typeof UpdateGeofenceCollectionResponseSchema
>

export const UpdateKeyResponseSchema = z.object({
  KeyArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the API key resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:key/ExampleKey</code> </p> </li> </ul>',
      }),
  ),
  KeyName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the API key resource.' }),
  ),
  UpdateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the API key resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
})

export type UpdateKeyResponse = z.infer<typeof UpdateKeyResponseSchema>

export const UpdateMapResponseSchema = z.object({
  MapArn: z.intersection(
    GeoArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the updated map resource. Used to specify a resource across AWS.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:map/ExampleMap</code> </p> </li> </ul>',
      }),
  ),
  MapName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the updated map resource.' }),
  ),
  UpdateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the map resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
})

export type UpdateMapResponse = z.infer<typeof UpdateMapResponseSchema>

export const UpdatePlaceIndexResponseSchema = z.object({
  IndexArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the upated place index resource. Used to specify a resource across Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:place- index/ExamplePlaceIndex</code> </p> </li> </ul>',
      }),
  ),
  IndexName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the updated place index resource.' }),
  ),
  UpdateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the place index resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
})

export type UpdatePlaceIndexResponse = z.infer<typeof UpdatePlaceIndexResponseSchema>

export const UpdateRouteCalculatorResponseSchema = z.object({
  CalculatorArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the updated route calculator resource. Used to specify a resource across AWS.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:route- calculator/ExampleCalculator</code> </p> </li> </ul>',
      }),
  ),
  CalculatorName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the updated route calculator resource.' }),
  ),
  UpdateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the route calculator was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
})

export type UpdateRouteCalculatorResponse = z.infer<typeof UpdateRouteCalculatorResponseSchema>

export const UpdateTrackerResponseSchema = z.object({
  TrackerArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the updated tracker resource. Used to specify a resource across AWS.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:tracker/ExampleTracker</code> </p> </li> </ul>',
      }),
  ),
  TrackerName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the updated tracker resource.' }),
  ),
  UpdateTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp for when the tracker resource was last updated in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
  ),
})

export type UpdateTrackerResponse = z.infer<typeof UpdateTrackerResponseSchema>

export const ApiKeyFilterSchema = z
  .object({
    KeyStatus: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({ description: 'Filter on <code>Active</code> or <code>Expired</code> API keys.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Options for filtering API keys.' })

export type ApiKeyFilter = z.infer<typeof ApiKeyFilterSchema>

export const AssociateTrackerConsumerRequestSchema = z.object({
  ConsumerArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the geofence collection to be associated to tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollectionConsumer</code> </p> </li> </ul>',
      }),
  ),
})

export type AssociateTrackerConsumerRequest = z.infer<typeof AssociateTrackerConsumerRequestSchema>

export const BatchDeleteDevicePositionHistoryRequestDeviceIdsListSchema = z
  .array(IdSchema)
  .min(1)
  .max(100)

export type BatchDeleteDevicePositionHistoryRequestDeviceIdsList = z.infer<
  typeof BatchDeleteDevicePositionHistoryRequestDeviceIdsListSchema
>

export const BatchDeleteDevicePositionHistoryRequestSchema = z.object({
  DeviceIds: z.intersection(
    BatchDeleteDevicePositionHistoryRequestDeviceIdsListSchema,
    z
      .any()
      .meta({
        description:
          '<p>Devices whose position history you want to delete.</p> <ul> <li> <p>For example, for two devices: <code>“DeviceIds” : [DeviceId1,DeviceId2]</code> </p> </li> </ul>',
      }),
  ),
})

export type BatchDeleteDevicePositionHistoryRequest = z.infer<
  typeof BatchDeleteDevicePositionHistoryRequestSchema
>

export const BatchDeleteGeofenceRequestGeofenceIdsListSchema = z.array(IdSchema).min(1).max(10)

export type BatchDeleteGeofenceRequestGeofenceIdsList = z.infer<
  typeof BatchDeleteGeofenceRequestGeofenceIdsListSchema
>

export const BatchDeleteGeofenceRequestSchema = z.object({
  GeofenceIds: z.intersection(
    BatchDeleteGeofenceRequestGeofenceIdsListSchema,
    z.any().meta({ description: 'The batch of geofences to be deleted.' }),
  ),
})

export type BatchDeleteGeofenceRequest = z.infer<typeof BatchDeleteGeofenceRequestSchema>

export const BatchEvaluateGeofencesRequestDevicePositionUpdatesListSchema = z
  .array(DevicePositionUpdateSchema)
  .min(1)
  .max(10)

export type BatchEvaluateGeofencesRequestDevicePositionUpdatesList = z.infer<
  typeof BatchEvaluateGeofencesRequestDevicePositionUpdatesListSchema
>

export const BatchEvaluateGeofencesRequestSchema = z.object({
  DevicePositionUpdates: z.intersection(
    BatchEvaluateGeofencesRequestDevicePositionUpdatesListSchema,
    z
      .any()
      .meta({
        description:
          'Contains device details for each device to be evaluated against the given geofence collection.',
      }),
  ),
})

export type BatchEvaluateGeofencesRequest = z.infer<typeof BatchEvaluateGeofencesRequestSchema>

export const BatchGetDevicePositionRequestDeviceIdsListSchema = z.array(IdSchema).min(1).max(10)

export type BatchGetDevicePositionRequestDeviceIdsList = z.infer<
  typeof BatchGetDevicePositionRequestDeviceIdsListSchema
>

export const BatchGetDevicePositionRequestTrackerNameStringSchema = z
  .string()
  .regex(/^[-._\w]+$/)
  .min(1)

export type BatchGetDevicePositionRequestTrackerNameString = z.infer<
  typeof BatchGetDevicePositionRequestTrackerNameStringSchema
>

export const BatchGetDevicePositionRequestSchema = z.object({
  DeviceIds: z.intersection(
    BatchGetDevicePositionRequestDeviceIdsListSchema,
    z
      .any()
      .meta({
        description:
          '<p>Devices whose position you want to retrieve.</p> <ul> <li> <p>For example, for two devices: <code>device-ids=DeviceId1&amp;device-ids=DeviceId2</code> </p> </li> </ul>',
      }),
  ),
})

export type BatchGetDevicePositionRequest = z.infer<typeof BatchGetDevicePositionRequestSchema>

export const BatchPutGeofenceRequestEntriesListSchema = z
  .array(BatchPutGeofenceRequestEntrySchema)
  .min(1)
  .max(10)

export type BatchPutGeofenceRequestEntriesList = z.infer<
  typeof BatchPutGeofenceRequestEntriesListSchema
>

export const BatchPutGeofenceRequestSchema = z.object({
  Entries: z.intersection(
    BatchPutGeofenceRequestEntriesListSchema,
    z.any().meta({ description: 'The batch of geofences to be stored in a geofence collection.' }),
  ),
})

export type BatchPutGeofenceRequest = z.infer<typeof BatchPutGeofenceRequestSchema>

export const BatchUpdateDevicePositionRequestUpdatesListSchema = z
  .array(DevicePositionUpdateSchema)
  .min(1)
  .max(10)

export type BatchUpdateDevicePositionRequestUpdatesList = z.infer<
  typeof BatchUpdateDevicePositionRequestUpdatesListSchema
>

export const BatchUpdateDevicePositionRequestSchema = z.object({
  Updates: z.intersection(
    BatchUpdateDevicePositionRequestUpdatesListSchema,
    z.any().meta({ description: 'Contains the position update details for each device.' }),
  ),
})

export type BatchUpdateDevicePositionRequest = z.infer<
  typeof BatchUpdateDevicePositionRequestSchema
>

export const CalculateRouteCarModeOptionsSchema = z
  .object({
    AvoidFerries: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
          }),
      )
      .exactOptional(),
    AvoidTolls: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
  })

export type CalculateRouteCarModeOptions = z.infer<typeof CalculateRouteCarModeOptionsSchema>

export const CalculateRouteMatrixRequestDeparturePositionsListSchema = z
  .array(PositionSchema)
  .min(1)
  .max(350)

export type CalculateRouteMatrixRequestDeparturePositionsList = z.infer<
  typeof CalculateRouteMatrixRequestDeparturePositionsListSchema
>

export const CalculateRouteMatrixRequestDestinationPositionsListSchema = z
  .array(PositionSchema)
  .min(1)
  .max(350)

export type CalculateRouteMatrixRequestDestinationPositionsList = z.infer<
  typeof CalculateRouteMatrixRequestDestinationPositionsListSchema
>

export const TravelModeSchema = z.enum(['Car', 'Truck', 'Walking', 'Bicycle', 'Motorcycle'])

export type TravelMode = z.infer<typeof TravelModeSchema>

export const CalculateRouteTruckModeOptionsSchema = z
  .object({
    AvoidFerries: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
          }),
      )
      .exactOptional(),
    AvoidTolls: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
          }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        TruckDimensionsSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the truck's dimension specifications including length, height, width, and unit of measurement. Used to avoid roads that can't support the truck's dimensions.",
          }),
      )
      .exactOptional(),
    Weight: z
      .intersection(
        TruckWeightSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the truck's weight specifications including total weight and unit of measurement. Used to avoid roads that can't support the truck's weight.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
  })

export type CalculateRouteTruckModeOptions = z.infer<typeof CalculateRouteTruckModeOptionsSchema>

export const CalculateRouteMatrixRequestSchema = z.object({
  CarModeOptions: z
    .intersection(
      CalculateRouteCarModeOptionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies route preferences when traveling by <code>Car</code>, such as avoiding routes that use ferries or tolls.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Car</code>.</p>',
        }),
    )
    .exactOptional(),
  DepartNow: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>Sets the time of departure as the current time. Uses the current time to calculate the route matrix. You can't set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>",
        }),
    )
    .exactOptional(),
  DeparturePositions: z.intersection(
    CalculateRouteMatrixRequestDeparturePositionsListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The list of departure (origin) positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-123.115, 49.285]</code>.</p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDeparturePositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      }),
  ),
  DepartureTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the desired time of departure. Uses the given time to calculate the route matrix. You can\'t set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  DestinationPositions: z.intersection(
    CalculateRouteMatrixRequestDestinationPositionsListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The list of destination positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-122.339, 47.615]</code> </p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDestinationPositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      }),
  ),
  DistanceUnit: z
    .intersection(
      DistanceUnitSchema,
      z
        .any()
        .meta({
          description:
            '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
        }),
    )
    .exactOptional(),
  TravelMode: z
    .intersection(
      TravelModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility.</p> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <note> <p> <code>Bicycle</code> or <code>Motorcycle</code> are only valid when using <code>Grab</code> as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more information about using Grab as a data provider, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>Default Value: <code>Car</code> </p>',
        }),
    )
    .exactOptional(),
  TruckModeOptions: z
    .intersection(
      CalculateRouteTruckModeOptionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies route preferences when traveling by <code>Truck</code>, such as avoiding routes that use ferries or tolls, and truck specifications to consider when choosing an optimal road.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Truck</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type CalculateRouteMatrixRequest = z.infer<typeof CalculateRouteMatrixRequestSchema>

export const CalculateRouteRequestWaypointPositionsListSchema = z
  .array(PositionSchema)
  .min(0)
  .max(23)

export type CalculateRouteRequestWaypointPositionsList = z.infer<
  typeof CalculateRouteRequestWaypointPositionsListSchema
>

export const CalculateRouteRequestSchema = z.object({
  CarModeOptions: z
    .intersection(
      CalculateRouteCarModeOptionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies route preferences when traveling by <code>Car</code>, such as avoiding routes that use ferries or tolls.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Car</code>.</p>',
        }),
    )
    .exactOptional(),
  DepartNow: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Sets the time of departure as the current time. Uses the current time to calculate a route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
        }),
    )
    .exactOptional(),
  DeparturePosition: z.intersection(
    PositionSchema,
    z
      .any()
      .meta({
        description:
          '<p>The start position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p>For example, <code>[-123.115, 49.285]</code> </p> </li> </ul> <note> <p>If you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      }),
  ),
  DepartureTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the desired time of departure. Uses the given time to calculate the route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  DestinationPosition: z.intersection(
    PositionSchema,
    z
      .any()
      .meta({
        description:
          '<p>The finish position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p> For example, <code>[-122.339, 47.615]</code> </p> </li> </ul> <note> <p>If you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      }),
  ),
  DistanceUnit: z
    .intersection(
      DistanceUnitSchema,
      z
        .any()
        .meta({
          description:
            '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
        }),
    )
    .exactOptional(),
  IncludeLegGeometry: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Set to include the geometry details in the result for each path between a pair of positions.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
        }),
    )
    .exactOptional(),
  TravelMode: z
    .intersection(
      TravelModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility. You can choose <code>Car</code>, <code>Truck</code>, <code>Walking</code>, <code>Bicycle</code> or <code>Motorcycle</code> as options for the <code>TravelMode</code>.</p> <note> <p> <code>Bicycle</code> and <code>Motorcycle</code> are only valid when using Grab as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more details on the using Grab for routing, including areas of coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <p>Default Value: <code>Car</code> </p>',
        }),
    )
    .exactOptional(),
  TruckModeOptions: z
    .intersection(
      CalculateRouteTruckModeOptionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies route preferences when traveling by <code>Truck</code>, such as avoiding routes that use ferries or tolls, and truck specifications to consider when choosing an optimal road.</p> <p>Requirements: <code>TravelMode</code> must be specified as <code>Truck</code>.</p>',
        }),
    )
    .exactOptional(),
  WaypointPositions: z
    .intersection(
      CalculateRouteRequestWaypointPositionsListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies an ordered list of up to 23 intermediate positions to include along a route between the departure position and destination position. </p> <ul> <li> <p>For example, from the <code>DeparturePosition</code> <code>[-123.115, 49.285]</code>, the route follows the order that the waypoint positions are given <code>[[-122.757, 49.0021],[-122.349, 47.620]]</code> </p> </li> </ul> <note> <p>If you specify a waypoint position that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> <p>Specifying more than 23 waypoints returns a <code>400 ValidationException</code> error.</p> <p>If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
        }),
    )
    .exactOptional(),
})

export type CalculateRouteRequest = z.infer<typeof CalculateRouteRequestSchema>

export const CreateGeofenceCollectionRequestSchema = z.object({
  CollectionName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>A custom name for the geofence collection.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique geofence collection name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleGeofenceCollection</code>.</p> </li> </ul>',
      }),
  ),
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'An optional description for the geofence collection.' }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN. ',
        }),
    )
    .exactOptional(),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  PricingPlanDataSource: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'This parameter is no longer used.Deprecated. No longer allowed.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Applies one or more tags to the geofence collection. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateGeofenceCollectionRequest = z.infer<typeof CreateGeofenceCollectionRequestSchema>

export const CreateKeyRequestSchema = z.object({
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'An optional description for the API key resource.' }),
    )
    .exactOptional(),
  ExpireTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The optional timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
        }),
    )
    .exactOptional(),
  KeyName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>A custom name for the API key resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique API key name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleAPIKey</code>.</p> </li> </ul>',
      }),
  ),
  NoExpiry: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Optionally set to <code>true</code> to set no expiration time for the API key. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
        }),
    )
    .exactOptional(),
  Restrictions: z.intersection(
    ApiKeyRestrictionsSchema,
    z.any().meta({ description: 'The API key restrictions for the API key resource.' }),
  ),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Applies one or more tags to the map resource. A tag is a key-value pair that helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateKeyRequest = z.infer<typeof CreateKeyRequestSchema>

export const CreateMapRequestSchema = z.object({
  Configuration: z.intersection(
    MapConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <code>MapConfiguration</code>, including the map style, for the map resource that you create. The map style defines the look of maps and the data provider for your map resource.',
      }),
  ),
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'An optional description for the map resource.' }),
    )
    .exactOptional(),
  MapName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name for the map resource.</p> <p>Requirements:</p> <ul> <li> <p>Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique map resource name. </p> </li> <li> <p>No spaces allowed. For example, <code>ExampleMap</code>.</p> </li> </ul>',
      }),
  ),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Applies one or more tags to the map resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateMapRequest = z.infer<typeof CreateMapRequestSchema>

export const CreatePlaceIndexRequestSchema = z.object({
  DataSource: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the geospatial data provider for the new place index.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://developers.arcgis.com/rest/geocode/api-reference/geocode-coverage.htm">Esri details on geocoding coverage</a>.</p> </li> <li> <p> <code>Grab</code> – Grab provides place index functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/geocoder/dev_guide/topics/coverage-geocoder.html">HERE details on goecoding coverage</a>.</p> <important> <p>If you specify HERE Technologies (<code>Here</code>) as the data provider, you may not <a href="https://docs.aws.amazon.com/location-places/latest/APIReference/API_DataSourceConfiguration.html">store results</a> for locations in Japan. For more information, see the <a href="http://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> for Amazon Location Service.</p> </important> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
      }),
  ),
  DataSourceConfiguration: z
    .intersection(
      DataSourceConfigurationSchema,
      z.any().meta({ description: 'Specifies the data storage option requesting Places.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'The optional description for the place index resource.' }),
    )
    .exactOptional(),
  IndexName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the place index resource. </p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique place index resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExamplePlaceIndex</code>.</p> </li> </ul>',
      }),
  ),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Applies one or more tags to the place index resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreatePlaceIndexRequest = z.infer<typeof CreatePlaceIndexRequestSchema>

export const CreateRouteCalculatorRequestSchema = z.object({
  CalculatorName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the route calculator resource. </p> <p>Requirements:</p> <ul> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique Route calculator resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleRouteCalculator</code>.</p> </li> </ul>',
      }),
  ),
  DataSource: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the data provider of traffic and road network data.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://doc.arcgis.com/en/arcgis-online/reference/network-coverage.htm">Esri details on street networks and traffic coverage</a>.</p> <p>Route calculators that use Esri as a data source only calculate routes that are shorter than 400 km.</p> </li> <li> <p> <code>Grab</code> – Grab provides routing functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/car-routing.html">HERE car routing coverage</a> and <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/truck-routing.html">HERE truck routing coverage</a>.</p> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
      }),
  ),
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'The optional description for the route calculator resource.' }),
    )
    .exactOptional(),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Applies one or more tags to the route calculator resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <ul> <li> <p>For example: { <code>"tag1" : "value1"</code>, <code>"tag2" : "value2"</code>}</p> </li> </ul> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateRouteCalculatorRequest = z.infer<typeof CreateRouteCalculatorRequestSchema>

export const CreateTrackerRequestSchema = z.object({
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'An optional description for the tracker resource.' }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN.',
        }),
    )
    .exactOptional(),
  PositionFiltering: z
    .intersection(
      PositionFilteringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this area are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This can reduce the effects of GPS noise when displaying device trajectories on a map, and can help control your costs by reducing the number of geofence evaluations. </p> </li> </ul> <p>This field is optional. If not specified, the default value is <code>TimeBased</code>.</p>',
        }),
    )
    .exactOptional(),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  PricingPlanDataSource: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'This parameter is no longer used.Deprecated. No longer allowed.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Applies one or more tags to the tracker resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  TrackerName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name for the tracker resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A-Z, a-z, 0-9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique tracker resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleTracker</code>.</p> </li> </ul>',
      }),
  ),
})

export type CreateTrackerRequest = z.infer<typeof CreateTrackerRequestSchema>

export const DeleteGeofenceCollectionRequestSchema = z.object({})

export type DeleteGeofenceCollectionRequest = z.infer<typeof DeleteGeofenceCollectionRequestSchema>

export const DeleteKeyRequestSchema = z.object({})

export type DeleteKeyRequest = z.infer<typeof DeleteKeyRequestSchema>

export const DeleteMapRequestSchema = z.object({})

export type DeleteMapRequest = z.infer<typeof DeleteMapRequestSchema>

export const DeletePlaceIndexRequestSchema = z.object({})

export type DeletePlaceIndexRequest = z.infer<typeof DeletePlaceIndexRequestSchema>

export const DeleteRouteCalculatorRequestSchema = z.object({})

export type DeleteRouteCalculatorRequest = z.infer<typeof DeleteRouteCalculatorRequestSchema>

export const DeleteTrackerRequestSchema = z.object({})

export type DeleteTrackerRequest = z.infer<typeof DeleteTrackerRequestSchema>

export const DescribeGeofenceCollectionRequestSchema = z.object({})

export type DescribeGeofenceCollectionRequest = z.infer<
  typeof DescribeGeofenceCollectionRequestSchema
>

export const DescribeKeyRequestSchema = z.object({})

export type DescribeKeyRequest = z.infer<typeof DescribeKeyRequestSchema>

export const DescribeMapRequestSchema = z.object({})

export type DescribeMapRequest = z.infer<typeof DescribeMapRequestSchema>

export const DescribePlaceIndexRequestSchema = z.object({})

export type DescribePlaceIndexRequest = z.infer<typeof DescribePlaceIndexRequestSchema>

export const DescribeRouteCalculatorRequestSchema = z.object({})

export type DescribeRouteCalculatorRequest = z.infer<typeof DescribeRouteCalculatorRequestSchema>

export const DescribeTrackerRequestSchema = z.object({})

export type DescribeTrackerRequest = z.infer<typeof DescribeTrackerRequestSchema>

export const DisassociateTrackerConsumerRequestSchema = z.object({})

export type DisassociateTrackerConsumerRequest = z.infer<
  typeof DisassociateTrackerConsumerRequestSchema
>

export const GetDevicePositionHistoryRequestMaxResultsIntegerSchema = z.int().min(1).max(100)

export type GetDevicePositionHistoryRequestMaxResultsInteger = z.infer<
  typeof GetDevicePositionHistoryRequestMaxResultsIntegerSchema
>

export const GetDevicePositionHistoryRequestSchema = z.object({
  EndTimeExclusive: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify the end time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>EndTimeExclusive</code> must be after the time for <code>StartTimeInclusive</code>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      GetDevicePositionHistoryRequestMaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional limit for the number of device positions returned in a single call.</p> <p>Default value: <code>100</code> </p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        }),
    )
    .exactOptional(),
  StartTimeInclusive: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify the start time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be 24 hours prior to the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>StartTimeInclusive</code> must be before <code>EndTimeExclusive</code>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type GetDevicePositionHistoryRequest = z.infer<typeof GetDevicePositionHistoryRequestSchema>

export const GetDevicePositionRequestSchema = z.object({})

export type GetDevicePositionRequest = z.infer<typeof GetDevicePositionRequestSchema>

export const GetGeofenceRequestSchema = z.object({})

export type GetGeofenceRequest = z.infer<typeof GetGeofenceRequestSchema>

export const GetMapGlyphsRequestFontUnicodeRangeStringSchema = z
  .string()
  .regex(/^[0-9]+-[0-9]+\.pbf$/)

export type GetMapGlyphsRequestFontUnicodeRangeString = z.infer<
  typeof GetMapGlyphsRequestFontUnicodeRangeStringSchema
>

export const GetMapGlyphsRequestSchema = z.object({})

export type GetMapGlyphsRequest = z.infer<typeof GetMapGlyphsRequestSchema>

export const GetMapSpritesRequestFileNameStringSchema = z
  .string()
  .regex(/^sprites(@2x)?\.(png|json)$/)

export type GetMapSpritesRequestFileNameString = z.infer<
  typeof GetMapSpritesRequestFileNameStringSchema
>

export const GetMapSpritesRequestSchema = z.object({})

export type GetMapSpritesRequest = z.infer<typeof GetMapSpritesRequestSchema>

export const GetMapStyleDescriptorRequestSchema = z.object({})

export type GetMapStyleDescriptorRequest = z.infer<typeof GetMapStyleDescriptorRequestSchema>

export const GetMapTileRequestXStringSchema = z.string().regex(/\d+/)

export type GetMapTileRequestXString = z.infer<typeof GetMapTileRequestXStringSchema>

export const GetMapTileRequestYStringSchema = z.string().regex(/\d+/)

export type GetMapTileRequestYString = z.infer<typeof GetMapTileRequestYStringSchema>

export const GetMapTileRequestZStringSchema = z.string().regex(/\d+/)

export type GetMapTileRequestZString = z.infer<typeof GetMapTileRequestZStringSchema>

export const GetMapTileRequestSchema = z.object({})

export type GetMapTileRequest = z.infer<typeof GetMapTileRequestSchema>

export const GetPlaceRequestSchema = z.object({})

export type GetPlaceRequest = z.infer<typeof GetPlaceRequestSchema>

export const ListDevicePositionsRequestMaxResultsIntegerSchema = z.int().min(1).max(100)

export type ListDevicePositionsRequestMaxResultsInteger = z.infer<
  typeof ListDevicePositionsRequestMaxResultsIntegerSchema
>

export const ListDevicePositionsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListDevicePositionsRequestMaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional limit for the number of entries returned in a single call.</p> <p>Default value: <code>100</code> </p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListDevicePositionsRequest = z.infer<typeof ListDevicePositionsRequestSchema>

export const ListGeofenceCollectionsRequestMaxResultsIntegerSchema = z.int().min(1).max(100)

export type ListGeofenceCollectionsRequestMaxResultsInteger = z.infer<
  typeof ListGeofenceCollectionsRequestMaxResultsIntegerSchema
>

export const ListGeofenceCollectionsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListGeofenceCollectionsRequestMaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListGeofenceCollectionsRequest = z.infer<typeof ListGeofenceCollectionsRequestSchema>

export const ListGeofencesRequestMaxResultsIntegerSchema = z.int().min(1).max(100)

export type ListGeofencesRequestMaxResultsInteger = z.infer<
  typeof ListGeofencesRequestMaxResultsIntegerSchema
>

export const ListGeofencesRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListGeofencesRequestMaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional limit for the number of geofences returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListGeofencesRequest = z.infer<typeof ListGeofencesRequestSchema>

export const ListKeysRequestMaxResultsIntegerSchema = z.int().min(1).max(100)

export type ListKeysRequestMaxResultsInteger = z.infer<
  typeof ListKeysRequestMaxResultsIntegerSchema
>

export const ListKeysRequestSchema = z.object({
  Filter: z
    .intersection(
      ApiKeyFilterSchema,
      z
        .any()
        .meta({
          description:
            'Optionally filter the list to only <code>Active</code> or <code>Expired</code> API keys.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListKeysRequestMaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListKeysRequest = z.infer<typeof ListKeysRequestSchema>

export const ListMapsRequestMaxResultsIntegerSchema = z.int().min(1).max(100)

export type ListMapsRequestMaxResultsInteger = z.infer<
  typeof ListMapsRequestMaxResultsIntegerSchema
>

export const ListMapsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListMapsRequestMaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListMapsRequest = z.infer<typeof ListMapsRequestSchema>

export const ListPlaceIndexesRequestMaxResultsIntegerSchema = z.int().min(1).max(100)

export type ListPlaceIndexesRequestMaxResultsInteger = z.infer<
  typeof ListPlaceIndexesRequestMaxResultsIntegerSchema
>

export const ListPlaceIndexesRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListPlaceIndexesRequestMaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional limit for the maximum number of results returned in a single call.</p> <p>Default value: <code>100</code> </p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListPlaceIndexesRequest = z.infer<typeof ListPlaceIndexesRequestSchema>

export const ListRouteCalculatorsRequestMaxResultsIntegerSchema = z.int().min(1).max(100)

export type ListRouteCalculatorsRequestMaxResultsInteger = z.infer<
  typeof ListRouteCalculatorsRequestMaxResultsIntegerSchema
>

export const ListRouteCalculatorsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListRouteCalculatorsRequestMaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional maximum number of results returned in a single call.</p> <p>Default Value: <code>100</code> </p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default Value: <code>null</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListRouteCalculatorsRequest = z.infer<typeof ListRouteCalculatorsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListTrackerConsumersRequestMaxResultsIntegerSchema = z.int().min(1).max(100)

export type ListTrackerConsumersRequestMaxResultsInteger = z.infer<
  typeof ListTrackerConsumersRequestMaxResultsIntegerSchema
>

export const ListTrackerConsumersRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListTrackerConsumersRequestMaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListTrackerConsumersRequest = z.infer<typeof ListTrackerConsumersRequestSchema>

export const ListTrackersRequestMaxResultsIntegerSchema = z.int().min(1).max(100)

export type ListTrackersRequestMaxResultsInteger = z.infer<
  typeof ListTrackersRequestMaxResultsIntegerSchema
>

export const ListTrackersRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListTrackersRequestMaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListTrackersRequest = z.infer<typeof ListTrackersRequestSchema>

export const PropertyMapKeyStringSchema = z.string().min(1).max(20)

export type PropertyMapKeyString = z.infer<typeof PropertyMapKeyStringSchema>

export const PutGeofenceRequestSchema = z.object({
  Geometry: z.intersection(
    GeofenceGeometrySchema,
    z
      .any()
      .meta({
        description:
          '<p>Contains the details to specify the position of the geofence. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Each <a href="https://docs.aws.amazon.com/location-geofences/latest/APIReference/API_GeofenceGeometry.html"> geofence polygon</a> can have a maximum of 1,000 vertices.</p> </note>',
      }),
  ),
})

export type PutGeofenceRequest = z.infer<typeof PutGeofenceRequestSchema>

export const SearchPlaceIndexForPositionRequestSchema = z.object({
  Language: z
    .intersection(
      LanguageTagSchema,
      z
        .any()
        .meta({
          description:
            '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for a location around Athens, Greece, with the <code>language</code> parameter set to <code>en</code>. The <code>city</code> in the results will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the <code>city</code> in the results will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PlaceIndexSearchResultLimitSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional parameter. The maximum number of results returned per request.</p> <p>Default value: <code>50</code> </p>',
        }),
    )
    .exactOptional(),
  Position: z.intersection(
    PositionSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the longitude and latitude of the position to query.</p> <p> This parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents a position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
      }),
  ),
})

export type SearchPlaceIndexForPositionRequest = z.infer<
  typeof SearchPlaceIndexForPositionRequestSchema
>

export const SearchPlaceIndexForSuggestionsRequestMaxResultsIntegerSchema = z.int().min(1).max(15)

export type SearchPlaceIndexForSuggestionsRequestMaxResultsInteger = z.infer<
  typeof SearchPlaceIndexForSuggestionsRequestMaxResultsIntegerSchema
>

export const SearchPlaceIndexForSuggestionsRequestTextStringSchema = z.string().min(1).max(200)

export type SearchPlaceIndexForSuggestionsRequestTextString = z.infer<
  typeof SearchPlaceIndexForSuggestionsRequestTextStringSchema
>

export const SearchPlaceIndexForSuggestionsRequestSchema = z.object({
  BiasPosition: z
    .intersection(
      PositionSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional parameter that indicates a preference for place suggestions that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        }),
    )
    .exactOptional(),
  FilterBBox: z
    .intersection(
      BoundingBoxSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional parameter that limits the search results by returning only suggestions within a specified bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        }),
    )
    .exactOptional(),
  FilterCountries: z
    .intersection(
      CountryCodeListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional parameter that limits the search results by returning only suggestions within the provided list of countries.</p> <ul> <li> <p>Use the <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country code. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Language: z
    .intersection(
      LanguageTagSchema,
      z
        .any()
        .meta({
          description:
            '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Gr</code> to get suggestions with the <code>language</code> parameter set to <code>en</code>. The results found will most likely be returned as <code>Athens, Greece</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα, Ελλάδα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      SearchPlaceIndexForSuggestionsRequestMaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>5</code> </p>',
        }),
    )
    .exactOptional(),
  Text: z.intersection(
    SearchPlaceIndexForSuggestionsRequestTextStringSchema,
    z
      .any()
      .meta({
        description:
          'The free-form partial text to use to generate place suggestions. For example, <code>eiffel tow</code>.',
      }),
  ),
})

export type SearchPlaceIndexForSuggestionsRequest = z.infer<
  typeof SearchPlaceIndexForSuggestionsRequestSchema
>

export const SearchPlaceIndexForTextRequestTextStringSchema = z.string().min(1).max(200)

export type SearchPlaceIndexForTextRequestTextString = z.infer<
  typeof SearchPlaceIndexForTextRequestTextStringSchema
>

export const SearchPlaceIndexForTextRequestSchema = z.object({
  BiasPosition: z
    .intersection(
      PositionSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional parameter that indicates a preference for places that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        }),
    )
    .exactOptional(),
  FilterBBox: z
    .intersection(
      BoundingBoxSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional parameter that limits the search results by returning only places that are within the provided bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        }),
    )
    .exactOptional(),
  FilterCountries: z
    .intersection(
      CountryCodeListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional parameter that limits the search results by returning only places that are in a specified list of countries.</p> <ul> <li> <p>Valid values include <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country codes. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Language: z
    .intersection(
      LanguageTagSchema,
      z
        .any()
        .meta({
          description:
            '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Greece</code>, with the <code>language</code> parameter set to <code>en</code>. The result found will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PlaceIndexSearchResultLimitSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>50</code> </p>',
        }),
    )
    .exactOptional(),
  Text: z.intersection(
    SearchPlaceIndexForTextRequestTextStringSchema,
    z
      .any()
      .meta({
        description:
          'The address, name, city, or region to be used in the search in free-form text format. For example, <code>123 Any Street</code>.',
      }),
  ),
})

export type SearchPlaceIndexForTextRequest = z.infer<typeof SearchPlaceIndexForTextRequestSchema>

export const TagKeySchema = z
  .string()
  .regex(/^[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagKeysSchema = z.array(StringSchema).min(1).max(50)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description:
          '<p>Applies one or more tags to specific resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateGeofenceCollectionRequestSchema = z.object({
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'Updates the description for the geofence collection.' }),
    )
    .exactOptional(),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  PricingPlanDataSource: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'This parameter is no longer used.Deprecated. No longer allowed.',
          deprecated: true,
        }),
    )
    .exactOptional(),
})

export type UpdateGeofenceCollectionRequest = z.infer<typeof UpdateGeofenceCollectionRequestSchema>

export const UpdateKeyRequestSchema = z.object({
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'Updates the description for the API key resource.' }),
    )
    .exactOptional(),
  ExpireTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'Updates the timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        }),
    )
    .exactOptional(),
  ForceUpdate: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>The boolean flag to be included for updating <code>ExpireTime</code> or <code>Restrictions</code> details.</p> <p>Must be set to <code>true</code> to update an API key resource that has been used in the past 7 days.</p> <p> <code>False</code> if force update is not preferred</p> <p>Default value: <code>False</code> </p>',
        }),
    )
    .exactOptional(),
  NoExpiry: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether the API key should expire. Set to <code>true</code> to set the API key to have no expiration time.',
        }),
    )
    .exactOptional(),
  Restrictions: z
    .intersection(
      ApiKeyRestrictionsSchema,
      z.any().meta({ description: 'Updates the API key restrictions for the API key resource.' }),
    )
    .exactOptional(),
})

export type UpdateKeyRequest = z.infer<typeof UpdateKeyRequestSchema>

export const UpdateMapRequestSchema = z.object({
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'Updates the description for the map resource.' }),
    )
    .exactOptional(),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
})

export type UpdateMapRequest = z.infer<typeof UpdateMapRequestSchema>

export const UpdatePlaceIndexRequestSchema = z.object({
  DataSourceConfiguration: z
    .intersection(
      DataSourceConfigurationSchema,
      z
        .any()
        .meta({ description: 'Updates the data storage option for the place index resource.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'Updates the description for the place index resource.' }),
    )
    .exactOptional(),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
})

export type UpdatePlaceIndexRequest = z.infer<typeof UpdatePlaceIndexRequestSchema>

export const UpdateRouteCalculatorRequestSchema = z.object({
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'Updates the description for the route calculator resource.' }),
    )
    .exactOptional(),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
})

export type UpdateRouteCalculatorRequest = z.infer<typeof UpdateRouteCalculatorRequestSchema>

export const UpdateTrackerRequestSchema = z.object({
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'Updates the description for the tracker resource.' }),
    )
    .exactOptional(),
  PositionFiltering: z
    .intersection(
      PositionFilteringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Updates the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this distance are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This helps educe the effects of GPS noise when displaying device trajectories on a map, and can help control costs by reducing the number of geofence evaluations. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.Deprecated. If included, the only allowed value is RequestBasedUsage.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  PricingPlanDataSource: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'This parameter is no longer used.Deprecated. No longer allowed.',
          deprecated: true,
        }),
    )
    .exactOptional(),
})

export type UpdateTrackerRequest = z.infer<typeof UpdateTrackerRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postTrackingV0TrackersTrackerNameConsumersHandler = defineHandler({
  param: z.object({
    TrackerName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ConsumerArn: z
      .string()
      .regex(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/)
      .min(0)
      .max(1600)
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the geofence collection to be associated to tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollectionConsumer</code> </p> </li> </ul>',
      }),
  }),
  response: AssociateTrackerConsumerResponseSchema,
})

export const postTrackingV0TrackersTrackerNameDeletePositionsHandler = defineHandler({
  param: z.object({
    TrackerName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DeviceIds: z
      .array(IdSchema)
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>Devices whose position history you want to delete.</p> <ul> <li> <p>For example, for two devices: <code>“DeviceIds” : [DeviceId1,DeviceId2]</code> </p> </li> </ul>',
      }),
  }),
  response: BatchDeleteDevicePositionHistoryResponseSchema,
})

export const postTrackingV0TrackersTrackerNameGetPositionsHandler = defineHandler({
  param: z.object({
    TrackerName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DeviceIds: z
      .array(IdSchema)
      .min(1)
      .max(10)
      .meta({
        description:
          '<p>Devices whose position you want to retrieve.</p> <ul> <li> <p>For example, for two devices: <code>device-ids=DeviceId1&amp;device-ids=DeviceId2</code> </p> </li> </ul>',
      }),
  }),
  response: BatchGetDevicePositionResponseSchema,
})

export const postTrackingV0TrackersTrackerNamePositionsHandler = defineHandler({
  param: z.object({
    TrackerName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Updates: z
      .array(DevicePositionUpdateSchema)
      .min(1)
      .max(10)
      .meta({ description: 'Contains the position update details for each device.' }),
  }),
  response: BatchUpdateDevicePositionResponseSchema,
})

export const postTrackingV0TrackersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'An optional description for the tracker resource.' })
      .exactOptional(),
    KmsKeyId: z
      .string()
      .min(1)
      .max(2048)
      .meta({
        description:
          'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN.',
      })
      .exactOptional(),
    PositionFiltering: z
      .enum(['TimeBased', 'DistanceBased', 'AccuracyBased'])
      .meta({
        description:
          '<p>Specifies the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this area are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This can reduce the effects of GPS noise when displaying device trajectories on a map, and can help control your costs by reducing the number of geofence evaluations. </p> </li> </ul> <p>This field is optional. If not specified, the default value is <code>TimeBased</code>.</p>',
      })
      .exactOptional(),
    PricingPlan: z
      .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
      .meta({
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      })
      .exactOptional(),
    PricingPlanDataSource: z
      .string()
      .meta({ description: 'This parameter is no longer used.' })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          '<p>Applies one or more tags to the tracker resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      })
      .exactOptional(),
    TrackerName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>The name for the tracker resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A-Z, a-z, 0-9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique tracker resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleTracker</code>.</p> </li> </ul>',
      }),
  }),
  response: CreateTrackerResponseSchema,
})

export const getTrackingV0TrackersTrackerNameHandler = defineHandler({
  param: z.object({
    TrackerName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeTrackerResponseSchema,
})

export const deleteTrackingV0TrackersTrackerNameHandler = defineHandler({
  param: z.object({
    TrackerName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteTrackerResponseSchema,
})

export const patchTrackingV0TrackersTrackerNameHandler = defineHandler({
  param: z.object({
    TrackerName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'Updates the description for the tracker resource.' })
      .exactOptional(),
    PositionFiltering: z
      .enum(['TimeBased', 'DistanceBased', 'AccuracyBased'])
      .meta({
        description:
          '<p>Updates the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this distance are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This helps educe the effects of GPS noise when displaying device trajectories on a map, and can help control costs by reducing the number of geofence evaluations. </p> </li> </ul>',
      })
      .exactOptional(),
    PricingPlan: z
      .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
      .meta({
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      })
      .exactOptional(),
    PricingPlanDataSource: z
      .string()
      .meta({ description: 'This parameter is no longer used.' })
      .exactOptional(),
  }),
  response: UpdateTrackerResponseSchema,
})

export const deleteTrackingV0TrackersTrackerNameConsumersConsumerArnHandler = defineHandler({
  param: z.object({
    ConsumerArn: z
      .string()
      .regex(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/)
      .min(0)
      .max(1600),
    TrackerName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisassociateTrackerConsumerResponseSchema,
})

export const getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestHandler = defineHandler({
  param: z.object({
    DeviceId: z
      .string()
      .regex(/^[-._\p{L}\p{N}]+$/u)
      .min(1)
      .max(100),
    TrackerName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDevicePositionResponseSchema,
})

export const postTrackingV0TrackersTrackerNameDevicesDeviceIdListPositionsHandler = defineHandler({
  param: z.object({
    DeviceId: z
      .string()
      .regex(/^[-._\p{L}\p{N}]+$/u)
      .min(1)
      .max(100),
    TrackerName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    EndTimeExclusive: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '<p>Specify the end time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>EndTimeExclusive</code> must be after the time for <code>StartTimeInclusive</code>.</p> </li> </ul>',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>An optional limit for the number of device positions returned in a single call.</p> <p>Default value: <code>100</code> </p>',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description:
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
      })
      .exactOptional(),
    StartTimeInclusive: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '<p>Specify the start time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be 24 hours prior to the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>StartTimeInclusive</code> must be before <code>EndTimeExclusive</code>.</p> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: GetDevicePositionHistoryResponseSchema,
})

export const postTrackingV0TrackersTrackerNameListPositionsHandler = defineHandler({
  param: z.object({
    TrackerName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>An optional limit for the number of entries returned in a single call.</p> <p>Default value: <code>100</code> </p>',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description:
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
      })
      .exactOptional(),
  }),
  response: ListDevicePositionsResponseSchema,
})

export const postTrackingV0TrackersTrackerNameListConsumersHandler = defineHandler({
  param: z.object({
    TrackerName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description:
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
      })
      .exactOptional(),
  }),
  response: ListTrackerConsumersResponseSchema,
})

export const postTrackingV0ListTrackersHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description:
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
      })
      .exactOptional(),
  }),
  response: ListTrackersResponseSchema,
})

export const postGeofencingV0CollectionsCollectionNameDeleteGeofencesHandler = defineHandler({
  param: z.object({
    CollectionName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    GeofenceIds: z
      .array(IdSchema)
      .min(1)
      .max(10)
      .meta({ description: 'The batch of geofences to be deleted.' }),
  }),
  response: BatchDeleteGeofenceResponseSchema,
})

export const postGeofencingV0CollectionsCollectionNamePositionsHandler = defineHandler({
  param: z.object({
    CollectionName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DevicePositionUpdates: z
      .array(DevicePositionUpdateSchema)
      .min(1)
      .max(10)
      .meta({
        description:
          'Contains device details for each device to be evaluated against the given geofence collection.',
      }),
  }),
  response: BatchEvaluateGeofencesResponseSchema,
})

export const postGeofencingV0CollectionsCollectionNamePutGeofencesHandler = defineHandler({
  param: z.object({
    CollectionName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Entries: z
      .array(BatchPutGeofenceRequestEntrySchema)
      .min(1)
      .max(10)
      .meta({ description: 'The batch of geofences to be stored in a geofence collection.' }),
  }),
  response: BatchPutGeofenceResponseSchema,
})

export const postGeofencingV0CollectionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    CollectionName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>A custom name for the geofence collection.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique geofence collection name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleGeofenceCollection</code>.</p> </li> </ul>',
      }),
    Description: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'An optional description for the geofence collection.' })
      .exactOptional(),
    KmsKeyId: z
      .string()
      .min(1)
      .max(2048)
      .meta({
        description:
          'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN. ',
      })
      .exactOptional(),
    PricingPlan: z
      .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
      .meta({
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      })
      .exactOptional(),
    PricingPlanDataSource: z
      .string()
      .meta({ description: 'This parameter is no longer used.' })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          '<p>Applies one or more tags to the geofence collection. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: CreateGeofenceCollectionResponseSchema,
})

export const getGeofencingV0CollectionsCollectionNameHandler = defineHandler({
  param: z.object({
    CollectionName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeGeofenceCollectionResponseSchema,
})

export const deleteGeofencingV0CollectionsCollectionNameHandler = defineHandler({
  param: z.object({
    CollectionName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteGeofenceCollectionResponseSchema,
})

export const patchGeofencingV0CollectionsCollectionNameHandler = defineHandler({
  param: z.object({
    CollectionName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'Updates the description for the geofence collection.' })
      .exactOptional(),
    PricingPlan: z
      .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
      .meta({
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      })
      .exactOptional(),
    PricingPlanDataSource: z
      .string()
      .meta({ description: 'This parameter is no longer used.' })
      .exactOptional(),
  }),
  response: UpdateGeofenceCollectionResponseSchema,
})

export const getGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdHandler = defineHandler({
  param: z.object({
    CollectionName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
    GeofenceId: z
      .string()
      .regex(/^[-._\p{L}\p{N}]+$/u)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetGeofenceResponseSchema,
})

export const putGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdHandler = defineHandler({
  param: z.object({
    CollectionName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
    GeofenceId: z
      .string()
      .regex(/^[-._\p{L}\p{N}]+$/u)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Geometry: z
      .object({
        Circle: z
          .intersection(
            CircleSchema,
            z
              .any()
              .meta({
                description: 'A circle on the earth, as defined by a center point and a radius.',
              }),
          )
          .exactOptional(),
        Polygon: z
          .intersection(
            LinearRingsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A polygon is a list of linear rings which are each made up of a list of vertices.</p> <p>Each vertex is a 2-dimensional point of the form: <code>[longitude, latitude]</code>. This is represented as an array of doubles of length 2 (so <code>[double, double]</code>).</p> <p>An array of 4 or more vertices, where the first and last vertex are the same (to form a closed boundary), is called a linear ring. The linear ring vertices must be listed in counter-clockwise order around the ring’s interior. The linear ring is represented as an array of vertices, or an array of arrays of doubles (<code>[[double, double], ...]</code>).</p> <p>A geofence consists of a single linear ring. To allow for future expansion, the Polygon parameter takes an array of linear rings, which is represented as an array of arrays of arrays of doubles (<code>[[[double, double], ...], ...]</code>).</p> <p>A linear ring for use in geofences can consist of between 4 and 1,000 vertices.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "<p>Contains the geofence geometry details.</p> <p>A geofence geometry is made up of either a polygon or a circle. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Amazon Location doesn't currently support polygons with holes, multipolygons, polygons that are wound clockwise, or that cross the antimeridian. </p> </note>",
      }),
  }),
  response: PutGeofenceResponseSchema,
})

export const postGeofencingV0ListCollectionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description:
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
      })
      .exactOptional(),
  }),
  response: ListGeofenceCollectionsResponseSchema,
})

export const postGeofencingV0CollectionsCollectionNameListGeofencesHandler = defineHandler({
  param: z.object({
    CollectionName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>An optional limit for the number of geofences returned in a single call. </p> <p>Default value: <code>100</code> </p>',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description:
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
      })
      .exactOptional(),
  }),
  response: ListGeofencesResponseSchema,
})

export const postRoutesV0CalculatorsCalculatorNameCalculateRouteHandler = defineHandler({
  param: z.object({
    CalculatorName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    CarModeOptions: z
      .object({
        AvoidFerries: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
              }),
          )
          .exactOptional(),
        AvoidTolls: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
      })
      .exactOptional(),
    DepartNow: z
      .boolean()
      .meta({
        description:
          '<p>Sets the time of departure as the current time. Uses the current time to calculate a route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
      })
      .exactOptional(),
    DeparturePosition: z
      .array(DoubleSchema)
      .length(2)
      .meta({
        description:
          '<p>The start position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p>For example, <code>[-123.115, 49.285]</code> </p> </li> </ul> <note> <p>If you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      }),
    DepartureTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '<p>Specifies the desired time of departure. Uses the given time to calculate the route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      })
      .exactOptional(),
    DestinationPosition: z
      .array(DoubleSchema)
      .length(2)
      .meta({
        description:
          '<p>The finish position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p> For example, <code>[-122.339, 47.615]</code> </p> </li> </ul> <note> <p>If you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      }),
    DistanceUnit: z
      .enum(['Kilometers', 'Miles'])
      .meta({
        description:
          '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
      })
      .exactOptional(),
    IncludeLegGeometry: z
      .boolean()
      .meta({
        description:
          '<p>Set to include the geometry details in the result for each path between a pair of positions.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
      })
      .exactOptional(),
    TravelMode: z
      .enum(['Car', 'Truck', 'Walking', 'Bicycle', 'Motorcycle'])
      .meta({
        description:
          '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility. You can choose <code>Car</code>, <code>Truck</code>, <code>Walking</code>, <code>Bicycle</code> or <code>Motorcycle</code> as options for the <code>TravelMode</code>.</p> <note> <p> <code>Bicycle</code> and <code>Motorcycle</code> are only valid when using Grab as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more details on the using Grab for routing, including areas of coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <p>Default Value: <code>Car</code> </p>',
      })
      .exactOptional(),
    TruckModeOptions: z
      .object({
        AvoidFerries: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
              }),
          )
          .exactOptional(),
        AvoidTolls: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
              }),
          )
          .exactOptional(),
        Dimensions: z
          .intersection(
            TruckDimensionsSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies the truck's dimension specifications including length, height, width, and unit of measurement. Used to avoid roads that can't support the truck's dimensions.",
              }),
          )
          .exactOptional(),
        Weight: z
          .intersection(
            TruckWeightSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies the truck's weight specifications including total weight and unit of measurement. Used to avoid roads that can't support the truck's weight.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
      })
      .exactOptional(),
    WaypointPositions: z
      .array(PositionSchema)
      .min(0)
      .max(23)
      .meta({
        description:
          '<p>Specifies an ordered list of up to 23 intermediate positions to include along a route between the departure position and destination position. </p> <ul> <li> <p>For example, from the <code>DeparturePosition</code> <code>[-123.115, 49.285]</code>, the route follows the order that the waypoint positions are given <code>[[-122.757, 49.0021],[-122.349, 47.620]]</code> </p> </li> </ul> <note> <p>If you specify a waypoint position that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> <p>Specifying more than 23 waypoints returns a <code>400 ValidationException</code> error.</p> <p>If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      })
      .exactOptional(),
  }),
  response: CalculateRouteResponseSchema,
})

export const postRoutesV0CalculatorsCalculatorNameCalculateRouteMatrixHandler = defineHandler({
  param: z.object({
    CalculatorName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    CarModeOptions: z
      .object({
        AvoidFerries: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
              }),
          )
          .exactOptional(),
        AvoidTolls: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
      })
      .exactOptional(),
    DepartNow: z
      .boolean()
      .meta({
        description:
          "<p>Sets the time of departure as the current time. Uses the current time to calculate the route matrix. You can't set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>",
      })
      .exactOptional(),
    DeparturePositions: z
      .array(PositionSchema)
      .min(1)
      .max(350)
      .meta({
        description:
          '<p>The list of departure (origin) positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-123.115, 49.285]</code>.</p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDeparturePositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      }),
    DepartureTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '<p>Specifies the desired time of departure. Uses the given time to calculate the route matrix. You can\'t set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      })
      .exactOptional(),
    DestinationPositions: z
      .array(PositionSchema)
      .min(1)
      .max(350)
      .meta({
        description:
          '<p>The list of destination positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-122.339, 47.615]</code> </p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDestinationPositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      }),
    DistanceUnit: z
      .enum(['Kilometers', 'Miles'])
      .meta({
        description:
          '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
      })
      .exactOptional(),
    TravelMode: z
      .enum(['Car', 'Truck', 'Walking', 'Bicycle', 'Motorcycle'])
      .meta({
        description:
          '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility.</p> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <note> <p> <code>Bicycle</code> or <code>Motorcycle</code> are only valid when using <code>Grab</code> as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more information about using Grab as a data provider, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>Default Value: <code>Car</code> </p>',
      })
      .exactOptional(),
    TruckModeOptions: z
      .object({
        AvoidFerries: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
              }),
          )
          .exactOptional(),
        AvoidTolls: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
              }),
          )
          .exactOptional(),
        Dimensions: z
          .intersection(
            TruckDimensionsSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies the truck's dimension specifications including length, height, width, and unit of measurement. Used to avoid roads that can't support the truck's dimensions.",
              }),
          )
          .exactOptional(),
        Weight: z
          .intersection(
            TruckWeightSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies the truck's weight specifications including total weight and unit of measurement. Used to avoid roads that can't support the truck's weight.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
      })
      .exactOptional(),
  }),
  response: CalculateRouteMatrixResponseSchema,
})

export const postRoutesV0CalculatorsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    CalculatorName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>The name of the route calculator resource. </p> <p>Requirements:</p> <ul> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique Route calculator resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleRouteCalculator</code>.</p> </li> </ul>',
      }),
    DataSource: z
      .string()
      .meta({
        description:
          '<p>Specifies the data provider of traffic and road network data.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://doc.arcgis.com/en/arcgis-online/reference/network-coverage.htm">Esri details on street networks and traffic coverage</a>.</p> <p>Route calculators that use Esri as a data source only calculate routes that are shorter than 400 km.</p> </li> <li> <p> <code>Grab</code> – Grab provides routing functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/car-routing.html">HERE car routing coverage</a> and <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/truck-routing.html">HERE truck routing coverage</a>.</p> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
      }),
    Description: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'The optional description for the route calculator resource.' })
      .exactOptional(),
    PricingPlan: z
      .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
      .meta({
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          '<p>Applies one or more tags to the route calculator resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <ul> <li> <p>For example: { <code>"tag1" : "value1"</code>, <code>"tag2" : "value2"</code>}</p> </li> </ul> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: CreateRouteCalculatorResponseSchema,
})

export const getRoutesV0CalculatorsCalculatorNameHandler = defineHandler({
  param: z.object({
    CalculatorName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeRouteCalculatorResponseSchema,
})

export const deleteRoutesV0CalculatorsCalculatorNameHandler = defineHandler({
  param: z.object({
    CalculatorName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteRouteCalculatorResponseSchema,
})

export const patchRoutesV0CalculatorsCalculatorNameHandler = defineHandler({
  param: z.object({
    CalculatorName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'Updates the description for the route calculator resource.' })
      .exactOptional(),
    PricingPlan: z
      .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
      .meta({
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      })
      .exactOptional(),
  }),
  response: UpdateRouteCalculatorResponseSchema,
})

export const postRoutesV0ListCalculatorsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>An optional maximum number of results returned in a single call.</p> <p>Default Value: <code>100</code> </p>',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description:
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default Value: <code>null</code> </p>',
      })
      .exactOptional(),
  }),
  response: ListRouteCalculatorsResponseSchema,
})

export const postMetadataV0KeysHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'An optional description for the API key resource.' })
      .exactOptional(),
    ExpireTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The optional timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
      })
      .exactOptional(),
    KeyName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>A custom name for the API key resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique API key name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleAPIKey</code>.</p> </li> </ul>',
      }),
    NoExpiry: z
      .boolean()
      .meta({
        description:
          'Optionally set to <code>true</code> to set no expiration time for the API key. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
      })
      .exactOptional(),
    Restrictions: z
      .object({
        AllowActions: z
          .intersection(
            ApiKeyRestrictionsAllowActionsListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of allowed actions that an API key resource grants permissions to perform</p> <note> <p>Currently, the only valid action is <code>geo:GetMap*</code> as an input to the list. For example, <code>["geo:GetMap*"]</code> is valid but <code>["geo:GetMapTile"]</code> is not.</p> </note>',
              }),
          )
          .exactOptional(),
        AllowReferers: z
          .intersection(
            ApiKeyRestrictionsAllowReferersListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>An optional list of allowed HTTP referers for which requests must originate from. Requests using this API key from other domains will not be allowed.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9) or any symbols in this list <code>$\\-._+!*`(),;/?:@=&amp;</code> </p> </li> <li> <p>May contain a percent (%) if followed by 2 hexadecimal digits (A-F, a-f, 0-9); this is used for URL encoding purposes.</p> </li> <li> <p>May contain wildcard characters question mark (?) and asterisk (*).</p> <p>Question mark (?) will replace any single character (including hexadecimal digits).</p> <p>Asterisk (*) will replace any multiple characters (including multiple hexadecimal digits).</p> </li> <li> <p>No spaces allowed. For example, <code>https://example.com</code>.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        AllowResources: z
          .intersection(
            ApiKeyRestrictionsAllowResourcesListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of allowed resource ARNs that a API key bearer can perform actions on</p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p> <note> <p>In this preview, you can allow only map resources.</p> </note> <p>Requirements:</p> <ul> <li> <p>Must be prefixed with <code>arn</code>.</p> </li> <li> <p> <code>partition</code> and <code>service</code> must not be empty and should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>region</code> and <code>account-id</code> can be empty or should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>resource-id</code> can begin with any character except for forward slash (/) and contain any characters after, including forward slashes to form a path.</p> <p> <code>resource-id</code> can also include wildcard characters, denoted by an asterisk (*).</p> </li> <li> <p> <code>arn</code>, <code>partition</code>, <code>service</code>, <code>region</code>, <code>account-id</code> and <code>resource-id</code> must be delimited by a colon (:).</p> </li> <li> <p>No spaces allowed. For example, <code>arn:aws:geo:region:<i>account-id</i>:map/ExampleMap*</code>.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
      }),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          '<p>Applies one or more tags to the map resource. A tag is a key-value pair that helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: CreateKeyResponseSchema,
})

export const getMetadataV0KeysKeyNameHandler = defineHandler({
  param: z.object({
    KeyName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeKeyResponseSchema,
})

export const deleteMetadataV0KeysKeyNameHandler = defineHandler({
  param: z.object({
    KeyName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteKeyResponseSchema,
})

export const patchMetadataV0KeysKeyNameHandler = defineHandler({
  param: z.object({
    KeyName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'Updates the description for the API key resource.' })
      .exactOptional(),
    ExpireTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Updates the timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      })
      .exactOptional(),
    ForceUpdate: z
      .boolean()
      .meta({
        description:
          '<p>The boolean flag to be included for updating <code>ExpireTime</code> or <code>Restrictions</code> details.</p> <p>Must be set to <code>true</code> to update an API key resource that has been used in the past 7 days.</p> <p> <code>False</code> if force update is not preferred</p> <p>Default value: <code>False</code> </p>',
      })
      .exactOptional(),
    NoExpiry: z
      .boolean()
      .meta({
        description:
          'Whether the API key should expire. Set to <code>true</code> to set the API key to have no expiration time.',
      })
      .exactOptional(),
    Restrictions: z
      .object({
        AllowActions: z
          .intersection(
            ApiKeyRestrictionsAllowActionsListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of allowed actions that an API key resource grants permissions to perform</p> <note> <p>Currently, the only valid action is <code>geo:GetMap*</code> as an input to the list. For example, <code>["geo:GetMap*"]</code> is valid but <code>["geo:GetMapTile"]</code> is not.</p> </note>',
              }),
          )
          .exactOptional(),
        AllowReferers: z
          .intersection(
            ApiKeyRestrictionsAllowReferersListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>An optional list of allowed HTTP referers for which requests must originate from. Requests using this API key from other domains will not be allowed.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9) or any symbols in this list <code>$\\-._+!*`(),;/?:@=&amp;</code> </p> </li> <li> <p>May contain a percent (%) if followed by 2 hexadecimal digits (A-F, a-f, 0-9); this is used for URL encoding purposes.</p> </li> <li> <p>May contain wildcard characters question mark (?) and asterisk (*).</p> <p>Question mark (?) will replace any single character (including hexadecimal digits).</p> <p>Asterisk (*) will replace any multiple characters (including multiple hexadecimal digits).</p> </li> <li> <p>No spaces allowed. For example, <code>https://example.com</code>.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        AllowResources: z
          .intersection(
            ApiKeyRestrictionsAllowResourcesListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of allowed resource ARNs that a API key bearer can perform actions on</p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p> <note> <p>In this preview, you can allow only map resources.</p> </note> <p>Requirements:</p> <ul> <li> <p>Must be prefixed with <code>arn</code>.</p> </li> <li> <p> <code>partition</code> and <code>service</code> must not be empty and should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>region</code> and <code>account-id</code> can be empty or should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>resource-id</code> can begin with any character except for forward slash (/) and contain any characters after, including forward slashes to form a path.</p> <p> <code>resource-id</code> can also include wildcard characters, denoted by an asterisk (*).</p> </li> <li> <p> <code>arn</code>, <code>partition</code>, <code>service</code>, <code>region</code>, <code>account-id</code> and <code>resource-id</code> must be delimited by a colon (:).</p> </li> <li> <p>No spaces allowed. For example, <code>arn:aws:geo:region:<i>account-id</i>:map/ExampleMap*</code>.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
      })
      .exactOptional(),
  }),
  response: UpdateKeyResponseSchema,
})

export const postMetadataV0ListKeysHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Filter: z
      .object({
        KeyStatus: z
          .intersection(
            StatusSchema,
            z
              .any()
              .meta({
                description: 'Filter on <code>Active</code> or <code>Expired</code> API keys.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Options for filtering API keys.' })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description:
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
      })
      .exactOptional(),
  }),
  response: ListKeysResponseSchema,
})

export const postMapsV0MapsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Configuration: z
      .object({
        Style: z
          .intersection(
            MapStyleSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies the map style selected from an available data provider.</p> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri map styles</a>:</p> <ul> <li> <p> <code>VectorEsriDarkGrayCanvas</code> – The Esri Dark Gray Canvas map style. A vector basemap with a dark gray, neutral background with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>RasterEsriImagery</code> – The Esri Imagery map style. A raster basemap that provides one meter or better satellite and aerial imagery in many parts of the world and lower resolution satellite imagery worldwide. </p> </li> <li> <p> <code>VectorEsriLightGrayCanvas</code> – The Esri Light Gray Canvas map style, which provides a detailed vector basemap with a light gray, neutral background style with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>VectorEsriTopographic</code> – The Esri Light map style, which provides a detailed vector basemap with a classic Esri map style.</p> </li> <li> <p> <code>VectorEsriStreets</code> – The Esri World Streets map style, which provides a detailed vector basemap for the world symbolized with a classic Esri street map style. The vector tile layer is similar in content and style to the World Street Map raster map.</p> </li> <li> <p> <code>VectorEsriNavigation</code> – The Esri World Navigation map style, which provides a detailed basemap for the world symbolized with a custom navigation map style that\'s designed for use during the day in mobile devices.</p> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies map styles</a>:</p> <ul> <li> <p> <code>VectorHereContrast</code> – The HERE Contrast (Berlin) map style is a high contrast detailed base map of the world that blends 3D and 2D rendering.</p> <note> <p>The <code>VectorHereContrast</code> style has been renamed from <code>VectorHereBerlin</code>. <code>VectorHereBerlin</code> has been deprecated, but will continue to work in applications that use it.</p> </note> </li> <li> <p> <code>VectorHereExplore</code> – A default HERE map style containing a neutral, global map and its features including roads, buildings, landmarks, and water features. It also now includes a fully designed map of Japan.</p> </li> <li> <p> <code>VectorHereExploreTruck</code> – A global map containing truck restrictions and attributes (e.g. width / height / HAZMAT) symbolized with highlighted segments and icons on top of HERE Explore to support use cases within transport and logistics.</p> </li> <li> <p> <code>RasterHereExploreSatellite</code> – A global map containing high resolution satellite imagery.</p> </li> <li> <p> <code>HybridHereExploreSatellite</code> – A global map displaying the road network, street names, and city labels over satellite imagery. This style will automatically retrieve both raster and vector tiles, and your charges will be based on total tiles retrieved.</p> <note> <p>Hybrid styles use both vector and raster tiles when rendering the map that you see. This means that more tiles are retrieved than when using either vector or raster tiles alone. Your charges will include all tiles retrieved.</p> </note> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps map styles</a>:</p> <ul> <li> <p> <code>VectorGrabStandardLight</code> – The Grab Standard Light map style provides a basemap with detailed land use coloring, area names, roads, landmarks, and points of interest covering Southeast Asia.</p> </li> <li> <p> <code>VectorGrabStandardDark</code> – The Grab Standard Dark map style provides a dark variation of the standard basemap covering Southeast Asia.</p> </li> </ul> <note> <p>Grab provides maps only for countries in Southeast Asia, and is only available in the Asia Pacific (Singapore) Region (<code>ap-southeast-1</code>). For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and area covered</a>.</p> </note> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/open-data.html">Open Data map styles</a>:</p> <ul> <li> <p> <code>VectorOpenDataStandardLight</code> – The Open Data Standard Light map style provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataStandardDark</code> – Open Data Standard Dark is a dark-themed map style that provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataVisualizationLight</code> – The Open Data Visualization Light map style is a light-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> <li> <p> <code>VectorOpenDataVisualizationDark</code> – The Open Data Visualization Dark map style is a dark-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the map tile style selected from an available provider.' }),
    Description: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'An optional description for the map resource.' })
      .exactOptional(),
    MapName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>The name for the map resource.</p> <p>Requirements:</p> <ul> <li> <p>Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique map resource name. </p> </li> <li> <p>No spaces allowed. For example, <code>ExampleMap</code>.</p> </li> </ul>',
      }),
    PricingPlan: z
      .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
      .meta({
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          '<p>Applies one or more tags to the map resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: CreateMapResponseSchema,
})

export const getMapsV0MapsMapNameHandler = defineHandler({
  param: z.object({
    MapName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeMapResponseSchema,
})

export const deleteMapsV0MapsMapNameHandler = defineHandler({
  param: z.object({
    MapName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteMapResponseSchema,
})

export const patchMapsV0MapsMapNameHandler = defineHandler({
  param: z.object({
    MapName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'Updates the description for the map resource.' })
      .exactOptional(),
    PricingPlan: z
      .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
      .meta({
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      })
      .exactOptional(),
  }),
  response: UpdateMapResponseSchema,
})

export const getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeHandler = defineHandler({
  param: z.object({
    FontStack: z.string(),
    FontUnicodeRange: z.string().regex(/^[0-9]+-[0-9]+\.pbf$/),
    MapName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  query: z.object({ key: z.string().min(0).max(1000).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetMapGlyphsResponseSchema,
})

export const getMapsV0MapsMapNameSpritesFileNameHandler = defineHandler({
  param: z.object({
    FileName: z.string().regex(/^sprites(@2x)?\.(png|json)$/),
    MapName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  query: z.object({ key: z.string().min(0).max(1000).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetMapSpritesResponseSchema,
})

export const getMapsV0MapsMapNameStyleDescriptorHandler = defineHandler({
  param: z.object({
    MapName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  query: z.object({ key: z.string().min(0).max(1000).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetMapStyleDescriptorResponseSchema,
})

export const getMapsV0MapsMapNameTilesZXYHandler = defineHandler({
  param: z.object({
    MapName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
    X: z.string().regex(/\d+/),
    Y: z.string().regex(/\d+/),
    Z: z.string().regex(/\d+/),
  }),
  query: z.object({ key: z.string().min(0).max(1000).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetMapTileResponseSchema,
})

export const postMapsV0ListMapsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description:
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
      })
      .exactOptional(),
  }),
  response: ListMapsResponseSchema,
})

export const postPlacesV0IndexesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DataSource: z
      .string()
      .meta({
        description:
          '<p>Specifies the geospatial data provider for the new place index.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://developers.arcgis.com/rest/geocode/api-reference/geocode-coverage.htm">Esri details on geocoding coverage</a>.</p> </li> <li> <p> <code>Grab</code> – Grab provides place index functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/geocoder/dev_guide/topics/coverage-geocoder.html">HERE details on goecoding coverage</a>.</p> <important> <p>If you specify HERE Technologies (<code>Here</code>) as the data provider, you may not <a href="https://docs.aws.amazon.com/location-places/latest/APIReference/API_DataSourceConfiguration.html">store results</a> for locations in Japan. For more information, see the <a href="http://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> for Amazon Location Service.</p> </important> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
      }),
    DataSourceConfiguration: z
      .object({
        IntendedUse: z
          .intersection(
            IntendedUseSchema,
            z
              .any()
              .meta({
                description:
                  "<p>Specifies how the results of an operation will be stored by the caller. </p> <p>Valid values include:</p> <ul> <li> <p> <code>SingleUse</code> specifies that the results won't be stored. </p> </li> <li> <p> <code>Storage</code> specifies that the result can be cached or stored in a database.</p> </li> </ul> <p>Default value: <code>SingleUse</code> </p>",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Specifies the data storage option chosen for requesting Places.</p> <important> <p>When using Amazon Location Places:</p> <ul> <li> <p>If using HERE Technologies as a data provider, you can\'t store results for locations in Japan by setting <code>IntendedUse</code> to <code>Storage</code>. parameter.</p> </li> <li> <p>Under the <code>MobileAssetTracking</code> or <code>MobilAssetManagement</code> pricing plan, you can\'t store results from your place index resources by setting <code>IntendedUse</code> to <code>Storage</code>. This returns a validation exception error.</p> </li> </ul> <p>For more information, see the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a> for Amazon Location Service.</p> </important>',
      })
      .exactOptional(),
    Description: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'The optional description for the place index resource.' })
      .exactOptional(),
    IndexName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>The name of the place index resource. </p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique place index resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExamplePlaceIndex</code>.</p> </li> </ul>',
      }),
    PricingPlan: z
      .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
      .meta({
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          '<p>Applies one or more tags to the place index resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: CreatePlaceIndexResponseSchema,
})

export const getPlacesV0IndexesIndexNameHandler = defineHandler({
  param: z.object({
    IndexName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribePlaceIndexResponseSchema,
})

export const deletePlacesV0IndexesIndexNameHandler = defineHandler({
  param: z.object({
    IndexName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeletePlaceIndexResponseSchema,
})

export const patchPlacesV0IndexesIndexNameHandler = defineHandler({
  param: z.object({
    IndexName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DataSourceConfiguration: z
      .object({
        IntendedUse: z
          .intersection(
            IntendedUseSchema,
            z
              .any()
              .meta({
                description:
                  "<p>Specifies how the results of an operation will be stored by the caller. </p> <p>Valid values include:</p> <ul> <li> <p> <code>SingleUse</code> specifies that the results won't be stored. </p> </li> <li> <p> <code>Storage</code> specifies that the result can be cached or stored in a database.</p> </li> </ul> <p>Default value: <code>SingleUse</code> </p>",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Specifies the data storage option chosen for requesting Places.</p> <important> <p>When using Amazon Location Places:</p> <ul> <li> <p>If using HERE Technologies as a data provider, you can\'t store results for locations in Japan by setting <code>IntendedUse</code> to <code>Storage</code>. parameter.</p> </li> <li> <p>Under the <code>MobileAssetTracking</code> or <code>MobilAssetManagement</code> pricing plan, you can\'t store results from your place index resources by setting <code>IntendedUse</code> to <code>Storage</code>. This returns a validation exception error.</p> </li> </ul> <p>For more information, see the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a> for Amazon Location Service.</p> </important>',
      })
      .exactOptional(),
    Description: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'Updates the description for the place index resource.' })
      .exactOptional(),
    PricingPlan: z
      .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
      .meta({
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      })
      .exactOptional(),
  }),
  response: UpdatePlaceIndexResponseSchema,
})

export const getPlacesV0IndexesIndexNamePlacesPlaceIdHandler = defineHandler({
  param: z.object({
    IndexName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
    PlaceId: z.string(),
  }),
  query: z.object({ language: z.string().min(2).max(35).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetPlaceResponseSchema,
})

export const postPlacesV0ListIndexesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>An optional limit for the maximum number of results returned in a single call.</p> <p>Default value: <code>100</code> </p>',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description:
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
      })
      .exactOptional(),
  }),
  response: ListPlaceIndexesResponseSchema,
})

export const postPlacesV0IndexesIndexNameSearchPositionHandler = defineHandler({
  param: z.object({
    IndexName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Language: z
      .string()
      .min(2)
      .max(35)
      .meta({
        description:
          '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for a location around Athens, Greece, with the <code>language</code> parameter set to <code>en</code>. The <code>city</code> in the results will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the <code>city</code> in the results will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(50)
      .meta({
        description:
          '<p>An optional parameter. The maximum number of results returned per request.</p> <p>Default value: <code>50</code> </p>',
      })
      .exactOptional(),
    Position: z
      .array(DoubleSchema)
      .length(2)
      .meta({
        description:
          '<p>Specifies the longitude and latitude of the position to query.</p> <p> This parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents a position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
      }),
  }),
  response: SearchPlaceIndexForPositionResponseSchema,
})

export const postPlacesV0IndexesIndexNameSearchSuggestionsHandler = defineHandler({
  param: z.object({
    IndexName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    BiasPosition: z
      .array(DoubleSchema)
      .length(2)
      .meta({
        description:
          '<p>An optional parameter that indicates a preference for place suggestions that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
      })
      .exactOptional(),
    FilterBBox: z
      .array(DoubleSchema)
      .length(4)
      .meta({
        description:
          '<p>An optional parameter that limits the search results by returning only suggestions within a specified bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
      })
      .exactOptional(),
    FilterCountries: z
      .array(CountryCodeSchema)
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>An optional parameter that limits the search results by returning only suggestions within the provided list of countries.</p> <ul> <li> <p>Use the <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country code. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
      })
      .exactOptional(),
    Language: z
      .string()
      .min(2)
      .max(35)
      .meta({
        description:
          '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Gr</code> to get suggestions with the <code>language</code> parameter set to <code>en</code>. The results found will most likely be returned as <code>Athens, Greece</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα, Ελλάδα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(15)
      .meta({
        description:
          '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>5</code> </p>',
      })
      .exactOptional(),
    Text: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The free-form partial text to use to generate place suggestions. For example, <code>eiffel tow</code>.',
      }),
  }),
  response: SearchPlaceIndexForSuggestionsResponseSchema,
})

export const postPlacesV0IndexesIndexNameSearchTextHandler = defineHandler({
  param: z.object({
    IndexName: z
      .string()
      .regex(/^[-._\w]+$/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    BiasPosition: z
      .array(DoubleSchema)
      .length(2)
      .meta({
        description:
          '<p>An optional parameter that indicates a preference for places that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
      })
      .exactOptional(),
    FilterBBox: z
      .array(DoubleSchema)
      .length(4)
      .meta({
        description:
          '<p>An optional parameter that limits the search results by returning only places that are within the provided bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
      })
      .exactOptional(),
    FilterCountries: z
      .array(CountryCodeSchema)
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>An optional parameter that limits the search results by returning only places that are in a specified list of countries.</p> <ul> <li> <p>Valid values include <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country codes. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
      })
      .exactOptional(),
    Language: z
      .string()
      .min(2)
      .max(35)
      .meta({
        description:
          '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Greece</code>, with the <code>language</code> parameter set to <code>en</code>. The result found will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(50)
      .meta({
        description:
          '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>50</code> </p>',
      })
      .exactOptional(),
    Text: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The address, name, city, or region to be used in the search in free-form text format. For example, <code>123 Any Street</code>.',
      }),
  }),
  response: SearchPlaceIndexForTextResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    ResourceArn: z
      .string()
      .regex(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/)
      .min(0)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    ResourceArn: z
      .string()
      .regex(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/)
      .min(0)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          '<p>Applies one or more tags to specific resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    ResourceArn: z
      .string()
      .regex(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/)
      .min(0)
      .max(1600),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(StringSchema).min(1).max(50),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
