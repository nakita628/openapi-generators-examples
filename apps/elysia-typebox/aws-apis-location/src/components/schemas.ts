import { t } from 'elysia'

export const AssociateTrackerConsumerResponseSchema = t.Object({})

export const InternalServerExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const IdSchema = t.String({ pattern: '^[-._\\p{L}\\p{N}]+$', minLength: 1, maxLength: 100 })

export const BatchItemErrorCodeSchema = t.UnionEnum(
  [
    'AccessDeniedError',
    'ConflictError',
    'InternalServerError',
    'ResourceNotFoundError',
    'ThrottlingError',
    'ValidationError',
  ],
  { default: undefined },
)

export const StringSchema = t.String()

export const BatchItemErrorSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([BatchItemErrorCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains the batch request error details associated with the request.' },
)

export const BatchDeleteDevicePositionHistoryErrorSchema = t.Object(
  { DeviceId: t.Intersect([IdSchema, t.Unknown()]), Error: BatchItemErrorSchema },
  { description: 'Contains the tracker resource details.' },
)

export const BatchDeleteDevicePositionHistoryErrorListSchema = t.Array(
  BatchDeleteDevicePositionHistoryErrorSchema,
)

export const BatchDeleteDevicePositionHistoryResponseSchema = t.Object({
  Errors: t.Intersect([BatchDeleteDevicePositionHistoryErrorListSchema, t.Unknown()]),
})

export const BatchDeleteGeofenceErrorSchema = t.Object(
  {
    Error: t.Intersect([BatchItemErrorSchema, t.Unknown()]),
    GeofenceId: t.Intersect([IdSchema, t.Unknown()]),
  },
  {
    description:
      'Contains error details for each geofence that failed to delete from the geofence collection.',
  },
)

export const BatchDeleteGeofenceErrorListSchema = t.Array(BatchDeleteGeofenceErrorSchema)

export const BatchDeleteGeofenceResponseSchema = t.Object({
  Errors: t.Intersect([BatchDeleteGeofenceErrorListSchema, t.Unknown()]),
})

export const TimestampSchema = t.Date()

export const BatchEvaluateGeofencesErrorSchema = t.Object(
  {
    DeviceId: t.Intersect([IdSchema, t.Unknown()]),
    Error: t.Intersect([BatchItemErrorSchema, t.Unknown()]),
    SampleTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'Contains error details for each device that failed to evaluate its position against the geofences in a given geofence collection.',
  },
)

export const BatchEvaluateGeofencesErrorListSchema = t.Array(BatchEvaluateGeofencesErrorSchema)

export const BatchEvaluateGeofencesResponseSchema = t.Object({
  Errors: t.Intersect([BatchEvaluateGeofencesErrorListSchema, t.Unknown()]),
})

export const PositionalAccuracyHorizontalDoubleSchema = t.Number({
  format: 'double',
  minimum: 0,
  maximum: 10000,
})

export const PositionalAccuracySchema = t.Object(
  { Horizontal: t.Intersect([PositionalAccuracyHorizontalDoubleSchema, t.Unknown()]) },
  { description: 'Defines the level of certainty of the position.' },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const PositionSchema = t.Array(DoubleSchema, { minItems: 2, maxItems: 2 })

export const PropertyMapValueStringSchema = t.String({ minLength: 1, maxLength: 40 })

export const PropertyMapSchema = t.Record(t.String(), PropertyMapValueStringSchema, {
  minProperties: 0,
  maxProperties: 3,
})

export const DevicePositionUpdateSchema = t.Object(
  {
    Accuracy: t.Optional(t.Intersect([PositionalAccuracySchema, t.Unknown()])),
    DeviceId: t.Intersect([IdSchema, t.Unknown()]),
    Position: t.Intersect([PositionSchema, t.Unknown()]),
    PositionProperties: t.Optional(t.Intersect([PropertyMapSchema, t.Unknown()])),
    SampleTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains the position update details for a device.' },
)

export const DevicePositionSchema = t.Object(
  {
    Accuracy: t.Optional(t.Intersect([PositionalAccuracySchema, t.Unknown()])),
    DeviceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Position: t.Intersect([PositionSchema, t.Unknown()]),
    PositionProperties: t.Optional(t.Intersect([PropertyMapSchema, t.Unknown()])),
    ReceivedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    SampleTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains the device position details.' },
)

export const DevicePositionListSchema = t.Array(DevicePositionSchema)

export const BatchGetDevicePositionErrorSchema = t.Object(
  {
    DeviceId: t.Intersect([IdSchema, t.Unknown()]),
    Error: t.Intersect([BatchItemErrorSchema, t.Unknown()]),
  },
  { description: "Contains error details for each device that didn't return a position." },
)

export const BatchGetDevicePositionErrorListSchema = t.Array(BatchGetDevicePositionErrorSchema)

export const BatchGetDevicePositionResponseSchema = t.Object({
  DevicePositions: t.Intersect([DevicePositionListSchema, t.Unknown()]),
  Errors: t.Intersect([BatchGetDevicePositionErrorListSchema, t.Unknown()]),
})

export const BatchPutGeofenceErrorSchema = t.Object(
  {
    Error: t.Intersect([BatchItemErrorSchema, t.Unknown()]),
    GeofenceId: t.Intersect([IdSchema, t.Unknown()]),
  },
  {
    description:
      'Contains error details for each geofence that failed to be stored in a given geofence collection.',
  },
)

export const BatchPutGeofenceErrorListSchema = t.Array(BatchPutGeofenceErrorSchema)

export const BatchPutGeofenceSuccessSchema = t.Object(
  {
    CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
    GeofenceId: t.Intersect([IdSchema, t.Unknown()]),
    UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'Contains a summary of each geofence that was successfully stored in a given geofence collection.',
  },
)

export const BatchPutGeofenceSuccessListSchema = t.Array(BatchPutGeofenceSuccessSchema)

export const BatchPutGeofenceResponseSchema = t.Object({
  Errors: t.Intersect([BatchPutGeofenceErrorListSchema, t.Unknown()]),
  Successes: t.Intersect([BatchPutGeofenceSuccessListSchema, t.Unknown()]),
})

export const CircleSchema = t.Object(
  {
    Center: t.Intersect([PositionSchema, t.Unknown()]),
    Radius: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  { description: 'A circle on the earth, as defined by a center point and a radius.' },
)

export const LinearRingSchema = t.Array(PositionSchema, { minItems: 4 })

export const LinearRingsSchema = t.Array(LinearRingSchema, { minItems: 1 })

export const GeofenceGeometrySchema = t.Object(
  {
    Circle: t.Optional(t.Intersect([CircleSchema, t.Unknown()])),
    Polygon: t.Optional(t.Intersect([LinearRingsSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Contains the geofence geometry details.</p> <p>A geofence geometry is made up of either a polygon or a circle. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Amazon Location doesn't currently support polygons with holes, multipolygons, polygons that are wound clockwise, or that cross the antimeridian. </p> </note>",
  },
)

export const BatchPutGeofenceRequestEntrySchema = t.Object(
  {
    GeofenceId: t.Intersect([IdSchema, t.Unknown()]),
    Geometry: t.Intersect([GeofenceGeometrySchema, t.Unknown()]),
  },
  { description: 'Contains geofence geometry details. ' },
)

export const BatchUpdateDevicePositionErrorSchema = t.Object(
  {
    DeviceId: t.Intersect([IdSchema, t.Unknown()]),
    Error: t.Intersect([BatchItemErrorSchema, t.Unknown()]),
    SampleTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains error details for each device that failed to update its position.' },
)

export const BatchUpdateDevicePositionErrorListSchema = t.Array(
  BatchUpdateDevicePositionErrorSchema,
)

export const BatchUpdateDevicePositionResponseSchema = t.Object({
  Errors: t.Intersect([BatchUpdateDevicePositionErrorListSchema, t.Unknown()]),
})

export const LegDistanceDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const LegDurationSecondsDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const LineStringSchema = t.Array(PositionSchema, { minItems: 2 })

export const LegGeometrySchema = t.Object(
  { LineString: t.Optional(t.Intersect([LineStringSchema, t.Unknown()])) },
  {
    description:
      'Contains the geometry details for each path between a pair of positions. Used in plotting a route leg on a map.',
  },
)

export const StepDistanceDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const StepDurationSecondsDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const StepGeometryOffsetIntegerSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const StepSchema = t.Object(
  {
    Distance: t.Intersect([StepDistanceDoubleSchema, t.Unknown()]),
    DurationSeconds: t.Intersect([StepDurationSecondsDoubleSchema, t.Unknown()]),
    EndPosition: t.Intersect([PositionSchema, t.Unknown()]),
    GeometryOffset: t.Optional(t.Intersect([StepGeometryOffsetIntegerSchema, t.Unknown()])),
    StartPosition: t.Intersect([PositionSchema, t.Unknown()]),
  },
  {
    description:
      ' Represents an element of a leg within a route. A step contains instructions for how to move to the next step in the leg. ',
  },
)

export const StepListSchema = t.Array(StepSchema)

export const LegSchema = t.Object(
  {
    Distance: t.Intersect([LegDistanceDoubleSchema, t.Unknown()]),
    DurationSeconds: t.Intersect([LegDurationSecondsDoubleSchema, t.Unknown()]),
    EndPosition: t.Intersect([PositionSchema, t.Unknown()]),
    Geometry: t.Optional(t.Intersect([LegGeometrySchema, t.Unknown()])),
    StartPosition: t.Intersect([PositionSchema, t.Unknown()]),
    Steps: t.Intersect([StepListSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Contains the calculated route\'s details for each path between a pair of positions. The number of legs returned corresponds to one fewer than the total number of positions in the request. </p> <p>For example, a route with a departure position and destination position returns one leg with the positions <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">snapped to a nearby road</a>:</p> <ul> <li> <p>The <code>StartPosition</code> is the departure position.</p> </li> <li> <p>The <code>EndPosition</code> is the destination position.</p> </li> </ul> <p>A route with a waypoint between the departure and destination position returns two legs with the positions snapped to a nearby road:</p> <ul> <li> <p>Leg 1: The <code>StartPosition</code> is the departure position . The <code>EndPosition</code> is the waypoint positon.</p> </li> <li> <p>Leg 2: The <code>StartPosition</code> is the waypoint position. The <code>EndPosition</code> is the destination position.</p> </li> </ul>',
  },
)

export const LegListSchema = t.Array(LegSchema)

export const CalculateRouteSummaryDistanceDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const DistanceUnitSchema = t.UnionEnum(['Kilometers', 'Miles'], { default: undefined })

export const CalculateRouteSummaryDurationSecondsDoubleSchema = t.Number({
  format: 'double',
  minimum: 0,
})

export const BoundingBoxSchema = t.Array(DoubleSchema, { minItems: 4, maxItems: 4 })

export const CalculateRouteSummarySchema = t.Object(
  {
    DataSource: t.Intersect([StringSchema, t.Unknown()]),
    Distance: t.Intersect([CalculateRouteSummaryDistanceDoubleSchema, t.Unknown()]),
    DistanceUnit: t.Intersect([DistanceUnitSchema, t.Unknown()]),
    DurationSeconds: t.Intersect([CalculateRouteSummaryDurationSecondsDoubleSchema, t.Unknown()]),
    RouteBBox: t.Intersect([BoundingBoxSchema, t.Unknown()]),
  },
  { description: 'A summary of the calculated route.' },
)

export const CalculateRouteResponseSchema = t.Object(
  {
    Legs: t.Intersect([LegListSchema, t.Unknown()]),
    Summary: t.Intersect([CalculateRouteSummarySchema, t.Unknown()]),
  },
  {
    description:
      'Returns the result of the route calculation. Metadata includes legs and route summary.',
  },
)

export const BooleanSchema = t.Boolean()

export const TruckDimensionsHeightDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const TruckDimensionsLengthDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const DimensionUnitSchema = t.UnionEnum(['Meters', 'Feet'], { default: undefined })

export const TruckDimensionsWidthDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const TruckDimensionsSchema = t.Object(
  {
    Height: t.Optional(t.Intersect([TruckDimensionsHeightDoubleSchema, t.Unknown()])),
    Length: t.Optional(t.Intersect([TruckDimensionsLengthDoubleSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([DimensionUnitSchema, t.Unknown()])),
    Width: t.Optional(t.Intersect([TruckDimensionsWidthDoubleSchema, t.Unknown()])),
  },
  {
    description:
      "Contains details about the truck dimensions in the unit of measurement that you specify. Used to filter out roads that can't support or allow the specified dimensions for requests that specify <code>TravelMode</code> as <code>Truck</code>.",
  },
)

export const TruckWeightTotalDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const VehicleWeightUnitSchema = t.UnionEnum(['Kilograms', 'Pounds'], { default: undefined })

export const TruckWeightSchema = t.Object(
  {
    Total: t.Optional(t.Intersect([TruckWeightTotalDoubleSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([VehicleWeightUnitSchema, t.Unknown()])),
  },
  {
    description:
      "Contains details about the truck's weight specifications. Used to avoid roads that can't support or allow the total weight for requests that specify <code>TravelMode</code> as <code>Truck</code>.",
  },
)

export const RouteMatrixEntryDistanceDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const RouteMatrixEntryDurationSecondsDoubleSchema = t.Number({
  format: 'double',
  minimum: 0,
})

export const RouteMatrixErrorCodeSchema = t.UnionEnum(
  [
    'RouteNotFound',
    'RouteTooLong',
    'PositionsNotFound',
    'DestinationPositionNotFound',
    'DeparturePositionNotFound',
    'OtherValidationError',
  ],
  { default: undefined },
)

export const RouteMatrixEntryErrorSchema = t.Object(
  {
    Code: t.Intersect([RouteMatrixErrorCodeSchema, t.Unknown()]),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An error corresponding to the calculation of a route between the <code>DeparturePosition</code> and <code>DestinationPosition</code>.</p> <p>The error code can be one of the following:</p> <ul> <li> <p> <code>RouteNotFound</code> - Unable to find a valid route with the given parameters.</p> </li> </ul> <ul> <li> <p> <code>RouteTooLong</code> - Route calculation went beyond the maximum size of a route and was terminated before completion.</p> </li> </ul> <ul> <li> <p> <code>PositionsNotFound</code> - One or more of the input positions were not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>DestinationPositionNotFound</code> - The destination position was not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>DeparturePositionNotFound</code> - The departure position was not found on the route network.</p> </li> </ul> <ul> <li> <p> <code>OtherValidationError</code> - The given inputs were not valid or a route was not found. More information is given in the error <code>Message</code> </p> </li> </ul>',
  },
)

export const RouteMatrixEntrySchema = t.Object(
  {
    Distance: t.Optional(t.Intersect([RouteMatrixEntryDistanceDoubleSchema, t.Unknown()])),
    DurationSeconds: t.Optional(
      t.Intersect([RouteMatrixEntryDurationSecondsDoubleSchema, t.Unknown()]),
    ),
    Error: t.Optional(t.Intersect([RouteMatrixEntryErrorSchema, t.Unknown()])),
  },
  {
    description:
      'The result for the calculated route of one <code>DeparturePosition</code> <code>DestinationPosition</code> pair.',
  },
)

export const RouteMatrixRowSchema = t.Array(RouteMatrixEntrySchema)

export const RouteMatrixSchema = t.Array(RouteMatrixRowSchema)

export const CalculateRouteMatrixResponseSnappedDeparturePositionsListSchema = t.Array(
  PositionSchema,
  { minItems: 1, maxItems: 350 },
)

export const CalculateRouteMatrixResponseSnappedDestinationPositionsListSchema = t.Array(
  PositionSchema,
  { minItems: 1, maxItems: 350 },
)

export const CalculateRouteMatrixSummaryErrorCountIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 160000,
})

export const CalculateRouteMatrixSummaryRouteCountIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 160000,
})

export const CalculateRouteMatrixSummarySchema = t.Object(
  {
    DataSource: t.Intersect([StringSchema, t.Unknown()]),
    DistanceUnit: t.Intersect([DistanceUnitSchema, t.Unknown()]),
    ErrorCount: t.Intersect([CalculateRouteMatrixSummaryErrorCountIntegerSchema, t.Unknown()]),
    RouteCount: t.Intersect([CalculateRouteMatrixSummaryRouteCountIntegerSchema, t.Unknown()]),
  },
  { description: 'A summary of the calculated route matrix.' },
)

export const CalculateRouteMatrixResponseSchema = t.Object(
  {
    RouteMatrix: t.Intersect([RouteMatrixSchema, t.Unknown()]),
    SnappedDeparturePositions: t.Optional(
      t.Intersect([CalculateRouteMatrixResponseSnappedDeparturePositionsListSchema, t.Unknown()]),
    ),
    SnappedDestinationPositions: t.Optional(
      t.Intersect([CalculateRouteMatrixResponseSnappedDestinationPositionsListSchema, t.Unknown()]),
    ),
    Summary: t.Intersect([CalculateRouteMatrixSummarySchema, t.Unknown()]),
  },
  { description: 'Returns the result of the route matrix calculation.' },
)

export const ArnSchema = t.String({
  pattern: '^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^/].*)?$',
  minLength: 0,
  maxLength: 1600,
})

export const ResourceNameSchema = t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 })

export const CreateGeofenceCollectionResponseSchema = t.Object({
  CollectionArn: t.Intersect([ArnSchema, t.Unknown()]),
  CollectionName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const TagValueSchema = t.String({
  pattern: '^[A-Za-z0-9 _=@:.+-/]*$',
  minLength: 0,
  maxLength: 256,
})

export const ApiKeySchema = t.String({ minLength: 0, maxLength: 1000 })

export const CreateKeyResponseSchema = t.Object({
  CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  Key: t.Intersect([ApiKeySchema, t.Unknown()]),
  KeyArn: t.Intersect([ArnSchema, t.Unknown()]),
  KeyName: t.Intersect([ResourceNameSchema, t.Unknown()]),
})

export const ApiKeyActionSchema = t.String({ pattern: '^geo:GetMap\\*$' })

export const ApiKeyRestrictionsAllowActionsListSchema = t.Array(ApiKeyActionSchema, {
  minItems: 1,
  maxItems: 1,
})

export const RefererPatternSchema = t.String({
  pattern: '^([$\\-._+!*\\x{60}(),;/?:@=&\\w]|%([0-9a-fA-F?]{2}|[0-9a-fA-F?]?[*]))+$',
  minLength: 0,
  maxLength: 253,
})

export const ApiKeyRestrictionsAllowReferersListSchema = t.Array(RefererPatternSchema, {
  minItems: 1,
  maxItems: 5,
})

export const GeoArnSchema = t.String({
  pattern:
    '^arn(:[a-z0-9]+([.-][a-z0-9]+)*):geo(:([a-z0-9]+([.-][a-z0-9]+)*))(:[0-9]+):((\\*)|([-a-z]+[/][*-._\\w]+))$',
  minLength: 0,
  maxLength: 1600,
})

export const ApiKeyRestrictionsAllowResourcesListSchema = t.Array(GeoArnSchema, {
  minItems: 1,
  maxItems: 5,
})

export const CreateMapResponseSchema = t.Object({
  CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  MapArn: t.Intersect([GeoArnSchema, t.Unknown()]),
  MapName: t.Intersect([ResourceNameSchema, t.Unknown()]),
})

export const MapStyleSchema = t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 })

export const CreatePlaceIndexResponseSchema = t.Object({
  CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  IndexArn: t.Intersect([ArnSchema, t.Unknown()]),
  IndexName: t.Intersect([ResourceNameSchema, t.Unknown()]),
})

export const IntendedUseSchema = t.UnionEnum(['SingleUse', 'Storage'], { default: undefined })

export const CreateRouteCalculatorResponseSchema = t.Object({
  CalculatorArn: t.Intersect([ArnSchema, t.Unknown()]),
  CalculatorName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const CreateTrackerResponseSchema = t.Object({
  CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  TrackerArn: t.Intersect([ArnSchema, t.Unknown()]),
  TrackerName: t.Intersect([ResourceNameSchema, t.Unknown()]),
})

export const DeleteGeofenceCollectionResponseSchema = t.Object({})

export const DeleteKeyResponseSchema = t.Object({})

export const DeleteMapResponseSchema = t.Object({})

export const DeletePlaceIndexResponseSchema = t.Object({})

export const DeleteRouteCalculatorResponseSchema = t.Object({})

export const DeleteTrackerResponseSchema = t.Object({})

export const ResourceDescriptionSchema = t.String({ minLength: 0, maxLength: 1000 })

export const KmsKeyIdSchema = t.String({ minLength: 1, maxLength: 2048 })

export const PricingPlanSchema = t.UnionEnum(
  ['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'],
  { default: undefined },
)

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const DescribeGeofenceCollectionResponseSchema = t.Object({
  CollectionArn: t.Intersect([ArnSchema, t.Unknown()]),
  CollectionName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  Description: t.Intersect([ResourceDescriptionSchema, t.Unknown()]),
  KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
  PricingPlanDataSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const ApiKeyRestrictionsSchema = t.Object(
  {
    AllowActions: t.Intersect([ApiKeyRestrictionsAllowActionsListSchema, t.Unknown()]),
    AllowReferers: t.Optional(
      t.Intersect([ApiKeyRestrictionsAllowReferersListSchema, t.Unknown()]),
    ),
    AllowResources: t.Intersect([ApiKeyRestrictionsAllowResourcesListSchema, t.Unknown()]),
  },
  {
    description:
      'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
  },
)

export const DescribeKeyResponseSchema = t.Object({
  CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
  ExpireTime: t.Intersect([TimestampSchema, t.Unknown()]),
  Key: t.Intersect([ApiKeySchema, t.Unknown()]),
  KeyArn: t.Intersect([ArnSchema, t.Unknown()]),
  KeyName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  Restrictions: ApiKeyRestrictionsSchema,
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const MapConfigurationSchema = t.Object(
  { Style: t.Intersect([MapStyleSchema, t.Unknown()]) },
  { description: 'Specifies the map tile style selected from an available provider.' },
)

export const DescribeMapResponseSchema = t.Object({
  Configuration: t.Intersect([MapConfigurationSchema, t.Unknown()]),
  CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  DataSource: t.Intersect([StringSchema, t.Unknown()]),
  Description: t.Intersect([ResourceDescriptionSchema, t.Unknown()]),
  MapArn: t.Intersect([GeoArnSchema, t.Unknown()]),
  MapName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const DataSourceConfigurationSchema = t.Object(
  { IntendedUse: t.Optional(t.Intersect([IntendedUseSchema, t.Unknown()])) },
  {
    description:
      '<p>Specifies the data storage option chosen for requesting Places.</p> <important> <p>When using Amazon Location Places:</p> <ul> <li> <p>If using HERE Technologies as a data provider, you can\'t store results for locations in Japan by setting <code>IntendedUse</code> to <code>Storage</code>. parameter.</p> </li> <li> <p>Under the <code>MobileAssetTracking</code> or <code>MobilAssetManagement</code> pricing plan, you can\'t store results from your place index resources by setting <code>IntendedUse</code> to <code>Storage</code>. This returns a validation exception error.</p> </li> </ul> <p>For more information, see the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a> for Amazon Location Service.</p> </important>',
  },
)

export const DescribePlaceIndexResponseSchema = t.Object({
  CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  DataSource: t.Intersect([StringSchema, t.Unknown()]),
  DataSourceConfiguration: t.Intersect([DataSourceConfigurationSchema, t.Unknown()]),
  Description: t.Intersect([ResourceDescriptionSchema, t.Unknown()]),
  IndexArn: t.Intersect([ArnSchema, t.Unknown()]),
  IndexName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const DescribeRouteCalculatorResponseSchema = t.Object({
  CalculatorArn: t.Intersect([ArnSchema, t.Unknown()]),
  CalculatorName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  DataSource: t.Intersect([StringSchema, t.Unknown()]),
  Description: t.Intersect([ResourceDescriptionSchema, t.Unknown()]),
  PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const PositionFilteringSchema = t.UnionEnum(
  ['TimeBased', 'DistanceBased', 'AccuracyBased'],
  { default: undefined },
)

export const DescribeTrackerResponseSchema = t.Object({
  CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  Description: t.Intersect([ResourceDescriptionSchema, t.Unknown()]),
  KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  PositionFiltering: t.Optional(t.Intersect([PositionFilteringSchema, t.Unknown()])),
  PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
  PricingPlanDataSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  TrackerArn: t.Intersect([ArnSchema, t.Unknown()]),
  TrackerName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const DisassociateTrackerConsumerResponseSchema = t.Object({})

export const GetDevicePositionResponseSchema = t.Object({
  Accuracy: t.Optional(t.Intersect([PositionalAccuracySchema, t.Unknown()])),
  DeviceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Position: t.Intersect([PositionSchema, t.Unknown()]),
  PositionProperties: t.Optional(t.Intersect([PropertyMapSchema, t.Unknown()])),
  ReceivedTime: t.Intersect([TimestampSchema, t.Unknown()]),
  SampleTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const TokenSchema = t.String({ minLength: 1, maxLength: 2000 })

export const GetDevicePositionHistoryResponseSchema = t.Object({
  DevicePositions: t.Intersect([DevicePositionListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const GetGeofenceResponseSchema = t.Object({
  CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  GeofenceId: t.Intersect([IdSchema, t.Unknown()]),
  Geometry: t.Intersect([GeofenceGeometrySchema, t.Unknown()]),
  Status: t.Intersect([StringSchema, t.Unknown()]),
  UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const BlobSchema = t.String()

export const GetMapGlyphsResponseSchema = t.Object({
  Blob: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
})

export const GetMapSpritesResponseSchema = t.Object({
  Blob: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
})

export const GetMapStyleDescriptorResponseSchema = t.Object({
  Blob: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
})

export const GetMapTileResponseSchema = t.Object({
  Blob: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
})

export const PlaceGeometrySchema = t.Object(
  { Point: t.Optional(t.Intersect([PositionSchema, t.Unknown()])) },
  { description: 'Places uses a point geometry to specify a location or a Place.' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const TimeZoneSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Offset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a time zone. Includes the name of the time zone and the offset from UTC in seconds.',
  },
)

export const PlaceSchema = t.Object(
  {
    AddressNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Country: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Geometry: PlaceGeometrySchema,
    Interpolated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Label: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Municipality: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Neighborhood: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PostalCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Street: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TimeZone: t.Optional(t.Intersect([TimeZoneSchema, t.Unknown()])),
    UnitNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UnitType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains details about addresses or points of interest that match the search criteria.</p> <p>Not all details are included with all responses. Some details may only be returned by specific data partners.</p>',
  },
)

export const GetPlaceResponseSchema = t.Object({ Place: t.Intersect([PlaceSchema, t.Unknown()]) })

export const ListDevicePositionsResponseEntrySchema = t.Object(
  {
    Accuracy: t.Optional(t.Intersect([PositionalAccuracySchema, t.Unknown()])),
    DeviceId: t.Intersect([IdSchema, t.Unknown()]),
    Position: t.Intersect([PositionSchema, t.Unknown()]),
    PositionProperties: t.Optional(t.Intersect([PropertyMapSchema, t.Unknown()])),
    SampleTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains the tracker resource details.' },
)

export const ListDevicePositionsResponseEntryListSchema = t.Array(
  ListDevicePositionsResponseEntrySchema,
)

export const ListDevicePositionsResponseSchema = t.Object({
  Entries: t.Intersect([ListDevicePositionsResponseEntryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListGeofenceCollectionsResponseEntrySchema = t.Object(
  {
    CollectionName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Description: t.Intersect([ResourceDescriptionSchema, t.Unknown()]),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
    PricingPlanDataSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains the geofence collection details.' },
)

export const ListGeofenceCollectionsResponseEntryListSchema = t.Array(
  ListGeofenceCollectionsResponseEntrySchema,
)

export const ListGeofenceCollectionsResponseSchema = t.Object({
  Entries: t.Intersect([ListGeofenceCollectionsResponseEntryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListGeofenceResponseEntrySchema = t.Object(
  {
    CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
    GeofenceId: t.Intersect([IdSchema, t.Unknown()]),
    Geometry: t.Intersect([GeofenceGeometrySchema, t.Unknown()]),
    Status: t.Intersect([StringSchema, t.Unknown()]),
    UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains a list of geofences stored in a given geofence collection.' },
)

export const ListGeofenceResponseEntryListSchema = t.Array(ListGeofenceResponseEntrySchema)

export const ListGeofencesResponseSchema = t.Object({
  Entries: t.Intersect([ListGeofenceResponseEntryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListKeysResponseEntrySchema = t.Object(
  {
    CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    ExpireTime: t.Intersect([TimestampSchema, t.Unknown()]),
    KeyName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    Restrictions: ApiKeyRestrictionsSchema,
    UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'An API key resource listed in your Amazon Web Services account.' },
)

export const ListKeysResponseEntryListSchema = t.Array(ListKeysResponseEntrySchema)

export const ListKeysResponseSchema = t.Object({
  Entries: t.Intersect([ListKeysResponseEntryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const StatusSchema = t.UnionEnum(['Active', 'Expired'], { default: undefined })

export const ListMapsResponseEntrySchema = t.Object(
  {
    CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
    DataSource: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([ResourceDescriptionSchema, t.Unknown()]),
    MapName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
    UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'Contains details of an existing map resource in your Amazon Web Services account.',
  },
)

export const ListMapsResponseEntryListSchema = t.Array(ListMapsResponseEntrySchema)

export const ListMapsResponseSchema = t.Object({
  Entries: t.Intersect([ListMapsResponseEntryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListPlaceIndexesResponseEntrySchema = t.Object(
  {
    CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
    DataSource: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([ResourceDescriptionSchema, t.Unknown()]),
    IndexName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
    UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'A place index resource listed in your Amazon Web Services account.' },
)

export const ListPlaceIndexesResponseEntryListSchema = t.Array(ListPlaceIndexesResponseEntrySchema)

export const ListPlaceIndexesResponseSchema = t.Object({
  Entries: t.Intersect([ListPlaceIndexesResponseEntryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListRouteCalculatorsResponseEntrySchema = t.Object(
  {
    CalculatorName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
    DataSource: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([ResourceDescriptionSchema, t.Unknown()]),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
    UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'A route calculator resource listed in your Amazon Web Services account.' },
)

export const ListRouteCalculatorsResponseEntryListSchema = t.Array(
  ListRouteCalculatorsResponseEntrySchema,
)

export const ListRouteCalculatorsResponseSchema = t.Object({
  Entries: t.Intersect([ListRouteCalculatorsResponseEntryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const ArnListSchema = t.Array(ArnSchema)

export const ListTrackerConsumersResponseSchema = t.Object({
  ConsumerArns: t.Intersect([ArnListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListTrackersResponseEntrySchema = t.Object(
  {
    CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Description: t.Intersect([ResourceDescriptionSchema, t.Unknown()]),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
    PricingPlanDataSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrackerName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains the tracker resource details.' },
)

export const ListTrackersResponseEntryListSchema = t.Array(ListTrackersResponseEntrySchema)

export const ListTrackersResponseSchema = t.Object({
  Entries: t.Intersect([ListTrackersResponseEntryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const PutGeofenceResponseSchema = t.Object({
  CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  GeofenceId: t.Intersect([IdSchema, t.Unknown()]),
  UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const SearchForPositionResultDistanceDoubleSchema = t.Number({
  format: 'double',
  minimum: 0,
})

export const PlaceIdSchema = t.String()

export const SearchForPositionResultSchema = t.Object(
  {
    Distance: t.Intersect([SearchForPositionResultDistanceDoubleSchema, t.Unknown()]),
    Place: t.Intersect([PlaceSchema, t.Unknown()]),
    PlaceId: t.Optional(t.Intersect([PlaceIdSchema, t.Unknown()])),
  },
  {
    description:
      'Contains a search result from a position search query that is run on a place index resource.',
  },
)

export const SearchForPositionResultListSchema = t.Array(SearchForPositionResultSchema)

export const LanguageTagSchema = t.String({ minLength: 2, maxLength: 35 })

export const PlaceIndexSearchResultLimitSchema = t.Integer({ minimum: 1, maximum: 50 })

export const SearchPlaceIndexForPositionSummarySchema = t.Object(
  {
    DataSource: t.Intersect([StringSchema, t.Unknown()]),
    Language: t.Optional(t.Intersect([LanguageTagSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PlaceIndexSearchResultLimitSchema, t.Unknown()])),
    Position: t.Intersect([PositionSchema, t.Unknown()]),
  },
  {
    description: 'A summary of the request sent by using <code>SearchPlaceIndexForPosition</code>.',
  },
)

export const SearchPlaceIndexForPositionResponseSchema = t.Object({
  Results: t.Intersect([SearchForPositionResultListSchema, t.Unknown()]),
  Summary: t.Intersect([SearchPlaceIndexForPositionSummarySchema, t.Unknown()]),
})

export const SearchForSuggestionsResultSchema = t.Object(
  {
    PlaceId: t.Optional(t.Intersect([PlaceIdSchema, t.Unknown()])),
    Text: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Contains a place suggestion resulting from a place suggestion query that is run on a place index resource.',
  },
)

export const SearchForSuggestionsResultListSchema = t.Array(SearchForSuggestionsResultSchema)

export const CountryCodeSchema = t.String({ pattern: '^[A-Z]{3}$' })

export const CountryCodeListSchema = t.Array(CountryCodeSchema, { minItems: 1, maxItems: 100 })

export const SensitiveStringSchema = t.String()

export const SearchPlaceIndexForSuggestionsSummarySchema = t.Object(
  {
    BiasPosition: t.Optional(t.Intersect([PositionSchema, t.Unknown()])),
    DataSource: t.Intersect([StringSchema, t.Unknown()]),
    FilterBBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    FilterCountries: t.Optional(t.Intersect([CountryCodeListSchema, t.Unknown()])),
    Language: t.Optional(t.Intersect([LanguageTagSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Text: t.Intersect([SensitiveStringSchema, t.Unknown()]),
  },
  {
    description:
      'A summary of the request sent by using <code>SearchPlaceIndexForSuggestions</code>.',
  },
)

export const SearchPlaceIndexForSuggestionsResponseSchema = t.Object({
  Results: t.Intersect([SearchForSuggestionsResultListSchema, t.Unknown()]),
  Summary: t.Intersect([SearchPlaceIndexForSuggestionsSummarySchema, t.Unknown()]),
})

export const SearchForTextResultDistanceDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const SearchForTextResultRelevanceDoubleSchema = t.Number({
  format: 'double',
  minimum: 0,
  maximum: 1,
})

export const SearchForTextResultSchema = t.Object(
  {
    Distance: t.Optional(t.Intersect([SearchForTextResultDistanceDoubleSchema, t.Unknown()])),
    Place: t.Intersect([PlaceSchema, t.Unknown()]),
    PlaceId: t.Optional(t.Intersect([PlaceIdSchema, t.Unknown()])),
    Relevance: t.Optional(t.Intersect([SearchForTextResultRelevanceDoubleSchema, t.Unknown()])),
  },
  {
    description:
      'Contains a search result from a text search query that is run on a place index resource.',
  },
)

export const SearchForTextResultListSchema = t.Array(SearchForTextResultSchema)

export const SearchPlaceIndexForTextSummarySchema = t.Object(
  {
    BiasPosition: t.Optional(t.Intersect([PositionSchema, t.Unknown()])),
    DataSource: t.Intersect([StringSchema, t.Unknown()]),
    FilterBBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    FilterCountries: t.Optional(t.Intersect([CountryCodeListSchema, t.Unknown()])),
    Language: t.Optional(t.Intersect([LanguageTagSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PlaceIndexSearchResultLimitSchema, t.Unknown()])),
    ResultBBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    Text: t.Intersect([SensitiveStringSchema, t.Unknown()]),
  },
  { description: 'A summary of the request sent by using <code>SearchPlaceIndexForText</code>.' },
)

export const SearchPlaceIndexForTextResponseSchema = t.Object({
  Results: t.Intersect([SearchForTextResultListSchema, t.Unknown()]),
  Summary: t.Intersect([SearchPlaceIndexForTextSummarySchema, t.Unknown()]),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const UpdateGeofenceCollectionResponseSchema = t.Object({
  CollectionArn: t.Intersect([ArnSchema, t.Unknown()]),
  CollectionName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const UpdateKeyResponseSchema = t.Object({
  KeyArn: t.Intersect([ArnSchema, t.Unknown()]),
  KeyName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const UpdateMapResponseSchema = t.Object({
  MapArn: t.Intersect([GeoArnSchema, t.Unknown()]),
  MapName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const UpdatePlaceIndexResponseSchema = t.Object({
  IndexArn: t.Intersect([ArnSchema, t.Unknown()]),
  IndexName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const UpdateRouteCalculatorResponseSchema = t.Object({
  CalculatorArn: t.Intersect([ArnSchema, t.Unknown()]),
  CalculatorName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const UpdateTrackerResponseSchema = t.Object({
  TrackerArn: t.Intersect([ArnSchema, t.Unknown()]),
  TrackerName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  UpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const ApiKeyFilterSchema = t.Object(
  { KeyStatus: t.Optional(t.Intersect([StatusSchema, t.Unknown()])) },
  { description: 'Options for filtering API keys.' },
)

export const AssociateTrackerConsumerRequestSchema = t.Object(
  { ConsumerArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'AssociateTrackerConsumerRequest' },
)

export const BatchDeleteDevicePositionHistoryRequestDeviceIdsListSchema = t.Array(IdSchema, {
  minItems: 1,
  maxItems: 100,
})

export const BatchDeleteDevicePositionHistoryRequestSchema = t.Object(
  {
    DeviceIds: t.Intersect([
      BatchDeleteDevicePositionHistoryRequestDeviceIdsListSchema,
      t.Unknown(),
    ]),
  },
  { title: 'BatchDeleteDevicePositionHistoryRequest' },
)

export const BatchDeleteGeofenceRequestGeofenceIdsListSchema = t.Array(IdSchema, {
  minItems: 1,
  maxItems: 10,
})

export const BatchDeleteGeofenceRequestSchema = t.Object(
  { GeofenceIds: t.Intersect([BatchDeleteGeofenceRequestGeofenceIdsListSchema, t.Unknown()]) },
  { title: 'BatchDeleteGeofenceRequest' },
)

export const BatchEvaluateGeofencesRequestDevicePositionUpdatesListSchema = t.Array(
  DevicePositionUpdateSchema,
  { minItems: 1, maxItems: 10 },
)

export const BatchEvaluateGeofencesRequestSchema = t.Object(
  {
    DevicePositionUpdates: t.Intersect([
      BatchEvaluateGeofencesRequestDevicePositionUpdatesListSchema,
      t.Unknown(),
    ]),
  },
  { title: 'BatchEvaluateGeofencesRequest' },
)

export const BatchGetDevicePositionRequestDeviceIdsListSchema = t.Array(IdSchema, {
  minItems: 1,
  maxItems: 10,
})

export const BatchGetDevicePositionRequestTrackerNameStringSchema = t.String({
  pattern: '^[-._\\w]+$',
  minLength: 1,
})

export const BatchGetDevicePositionRequestSchema = t.Object(
  { DeviceIds: t.Intersect([BatchGetDevicePositionRequestDeviceIdsListSchema, t.Unknown()]) },
  { title: 'BatchGetDevicePositionRequest' },
)

export const BatchPutGeofenceRequestEntriesListSchema = t.Array(
  BatchPutGeofenceRequestEntrySchema,
  { minItems: 1, maxItems: 10 },
)

export const BatchPutGeofenceRequestSchema = t.Object(
  { Entries: t.Intersect([BatchPutGeofenceRequestEntriesListSchema, t.Unknown()]) },
  { title: 'BatchPutGeofenceRequest' },
)

export const BatchUpdateDevicePositionRequestUpdatesListSchema = t.Array(
  DevicePositionUpdateSchema,
  { minItems: 1, maxItems: 10 },
)

export const BatchUpdateDevicePositionRequestSchema = t.Object(
  { Updates: t.Intersect([BatchUpdateDevicePositionRequestUpdatesListSchema, t.Unknown()]) },
  { title: 'BatchUpdateDevicePositionRequest' },
)

export const CalculateRouteCarModeOptionsSchema = t.Object(
  {
    AvoidFerries: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AvoidTolls: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
  },
)

export const CalculateRouteMatrixRequestDeparturePositionsListSchema = t.Array(PositionSchema, {
  minItems: 1,
  maxItems: 350,
})

export const CalculateRouteMatrixRequestDestinationPositionsListSchema = t.Array(PositionSchema, {
  minItems: 1,
  maxItems: 350,
})

export const TravelModeSchema = t.UnionEnum(['Car', 'Truck', 'Walking', 'Bicycle', 'Motorcycle'], {
  default: undefined,
})

export const CalculateRouteTruckModeOptionsSchema = t.Object(
  {
    AvoidFerries: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AvoidTolls: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([TruckDimensionsSchema, t.Unknown()])),
    Weight: t.Optional(t.Intersect([TruckWeightSchema, t.Unknown()])),
  },
  {
    description:
      'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
  },
)

export const CalculateRouteMatrixRequestSchema = t.Object(
  {
    CarModeOptions: t.Optional(t.Intersect([CalculateRouteCarModeOptionsSchema, t.Unknown()])),
    DepartNow: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeparturePositions: t.Intersect([
      CalculateRouteMatrixRequestDeparturePositionsListSchema,
      t.Unknown(),
    ]),
    DepartureTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DestinationPositions: t.Intersect([
      CalculateRouteMatrixRequestDestinationPositionsListSchema,
      t.Unknown(),
    ]),
    DistanceUnit: t.Optional(t.Intersect([DistanceUnitSchema, t.Unknown()])),
    TravelMode: t.Optional(t.Intersect([TravelModeSchema, t.Unknown()])),
    TruckModeOptions: t.Optional(t.Intersect([CalculateRouteTruckModeOptionsSchema, t.Unknown()])),
  },
  { title: 'CalculateRouteMatrixRequest' },
)

export const CalculateRouteRequestWaypointPositionsListSchema = t.Array(PositionSchema, {
  minItems: 0,
  maxItems: 23,
})

export const CalculateRouteRequestSchema = t.Object(
  {
    CarModeOptions: t.Optional(t.Intersect([CalculateRouteCarModeOptionsSchema, t.Unknown()])),
    DepartNow: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeparturePosition: t.Intersect([PositionSchema, t.Unknown()]),
    DepartureTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DestinationPosition: t.Intersect([PositionSchema, t.Unknown()]),
    DistanceUnit: t.Optional(t.Intersect([DistanceUnitSchema, t.Unknown()])),
    IncludeLegGeometry: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TravelMode: t.Optional(t.Intersect([TravelModeSchema, t.Unknown()])),
    TruckModeOptions: t.Optional(t.Intersect([CalculateRouteTruckModeOptionsSchema, t.Unknown()])),
    WaypointPositions: t.Optional(
      t.Intersect([CalculateRouteRequestWaypointPositionsListSchema, t.Unknown()]),
    ),
  },
  { title: 'CalculateRouteRequest' },
)

export const CreateGeofenceCollectionRequestSchema = t.Object(
  {
    CollectionName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
    PricingPlanDataSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateGeofenceCollectionRequest' },
)

export const CreateKeyRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    ExpireTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    KeyName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    NoExpiry: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Restrictions: t.Intersect([ApiKeyRestrictionsSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateKeyRequest' },
)

export const CreateMapRequestSchema = t.Object(
  {
    Configuration: t.Intersect([MapConfigurationSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    MapName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateMapRequest' },
)

export const CreatePlaceIndexRequestSchema = t.Object(
  {
    DataSource: t.Intersect([StringSchema, t.Unknown()]),
    DataSourceConfiguration: t.Optional(t.Intersect([DataSourceConfigurationSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    IndexName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreatePlaceIndexRequest' },
)

export const CreateRouteCalculatorRequestSchema = t.Object(
  {
    CalculatorName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    DataSource: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateRouteCalculatorRequest' },
)

export const CreateTrackerRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    PositionFiltering: t.Optional(t.Intersect([PositionFilteringSchema, t.Unknown()])),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
    PricingPlanDataSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    TrackerName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'CreateTrackerRequest' },
)

export const DeleteGeofenceCollectionRequestSchema = t.Object(
  {},
  { title: 'DeleteGeofenceCollectionRequest' },
)

export const DeleteKeyRequestSchema = t.Object({}, { title: 'DeleteKeyRequest' })

export const DeleteMapRequestSchema = t.Object({}, { title: 'DeleteMapRequest' })

export const DeletePlaceIndexRequestSchema = t.Object({}, { title: 'DeletePlaceIndexRequest' })

export const DeleteRouteCalculatorRequestSchema = t.Object(
  {},
  { title: 'DeleteRouteCalculatorRequest' },
)

export const DeleteTrackerRequestSchema = t.Object({}, { title: 'DeleteTrackerRequest' })

export const DescribeGeofenceCollectionRequestSchema = t.Object(
  {},
  { title: 'DescribeGeofenceCollectionRequest' },
)

export const DescribeKeyRequestSchema = t.Object({}, { title: 'DescribeKeyRequest' })

export const DescribeMapRequestSchema = t.Object({}, { title: 'DescribeMapRequest' })

export const DescribePlaceIndexRequestSchema = t.Object({}, { title: 'DescribePlaceIndexRequest' })

export const DescribeRouteCalculatorRequestSchema = t.Object(
  {},
  { title: 'DescribeRouteCalculatorRequest' },
)

export const DescribeTrackerRequestSchema = t.Object({}, { title: 'DescribeTrackerRequest' })

export const DisassociateTrackerConsumerRequestSchema = t.Object(
  {},
  { title: 'DisassociateTrackerConsumerRequest' },
)

export const GetDevicePositionHistoryRequestMaxResultsIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const GetDevicePositionHistoryRequestSchema = t.Object(
  {
    EndTimeExclusive: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([GetDevicePositionHistoryRequestMaxResultsIntegerSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    StartTimeInclusive: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'GetDevicePositionHistoryRequest' },
)

export const GetDevicePositionRequestSchema = t.Object({}, { title: 'GetDevicePositionRequest' })

export const GetGeofenceRequestSchema = t.Object({}, { title: 'GetGeofenceRequest' })

export const GetMapGlyphsRequestFontUnicodeRangeStringSchema = t.String({
  pattern: '^[0-9]+-[0-9]+\\.pbf$',
})

export const GetMapGlyphsRequestSchema = t.Object({}, { title: 'GetMapGlyphsRequest' })

export const GetMapSpritesRequestFileNameStringSchema = t.String({
  pattern: '^sprites(@2x)?\\.(png|json)$',
})

export const GetMapSpritesRequestSchema = t.Object({}, { title: 'GetMapSpritesRequest' })

export const GetMapStyleDescriptorRequestSchema = t.Object(
  {},
  { title: 'GetMapStyleDescriptorRequest' },
)

export const GetMapTileRequestXStringSchema = t.String({ pattern: '\\d+' })

export const GetMapTileRequestYStringSchema = t.String({ pattern: '\\d+' })

export const GetMapTileRequestZStringSchema = t.String({ pattern: '\\d+' })

export const GetMapTileRequestSchema = t.Object({}, { title: 'GetMapTileRequest' })

export const GetPlaceRequestSchema = t.Object({}, { title: 'GetPlaceRequest' })

export const ListDevicePositionsRequestMaxResultsIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const ListDevicePositionsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(
      t.Intersect([ListDevicePositionsRequestMaxResultsIntegerSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListDevicePositionsRequest' },
)

export const ListGeofenceCollectionsRequestMaxResultsIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const ListGeofenceCollectionsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(
      t.Intersect([ListGeofenceCollectionsRequestMaxResultsIntegerSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListGeofenceCollectionsRequest' },
)

export const ListGeofencesRequestMaxResultsIntegerSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListGeofencesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListGeofencesRequestMaxResultsIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListGeofencesRequest' },
)

export const ListKeysRequestMaxResultsIntegerSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListKeysRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([ApiKeyFilterSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListKeysRequestMaxResultsIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListKeysRequest' },
)

export const ListMapsRequestMaxResultsIntegerSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListMapsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListMapsRequestMaxResultsIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListMapsRequest' },
)

export const ListPlaceIndexesRequestMaxResultsIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const ListPlaceIndexesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(
      t.Intersect([ListPlaceIndexesRequestMaxResultsIntegerSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListPlaceIndexesRequest' },
)

export const ListRouteCalculatorsRequestMaxResultsIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const ListRouteCalculatorsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(
      t.Intersect([ListRouteCalculatorsRequestMaxResultsIntegerSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListRouteCalculatorsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListTrackerConsumersRequestMaxResultsIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const ListTrackerConsumersRequestSchema = t.Object(
  {
    MaxResults: t.Optional(
      t.Intersect([ListTrackerConsumersRequestMaxResultsIntegerSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListTrackerConsumersRequest' },
)

export const ListTrackersRequestMaxResultsIntegerSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListTrackersRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListTrackersRequestMaxResultsIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListTrackersRequest' },
)

export const PropertyMapKeyStringSchema = t.String({ minLength: 1, maxLength: 20 })

export const PutGeofenceRequestSchema = t.Object(
  { Geometry: t.Intersect([GeofenceGeometrySchema, t.Unknown()]) },
  { title: 'PutGeofenceRequest' },
)

export const SearchPlaceIndexForPositionRequestSchema = t.Object(
  {
    Language: t.Optional(t.Intersect([LanguageTagSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PlaceIndexSearchResultLimitSchema, t.Unknown()])),
    Position: t.Intersect([PositionSchema, t.Unknown()]),
  },
  { title: 'SearchPlaceIndexForPositionRequest' },
)

export const SearchPlaceIndexForSuggestionsRequestMaxResultsIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 15,
})

export const SearchPlaceIndexForSuggestionsRequestTextStringSchema = t.String({
  minLength: 1,
  maxLength: 200,
})

export const SearchPlaceIndexForSuggestionsRequestSchema = t.Object(
  {
    BiasPosition: t.Optional(t.Intersect([PositionSchema, t.Unknown()])),
    FilterBBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    FilterCountries: t.Optional(t.Intersect([CountryCodeListSchema, t.Unknown()])),
    Language: t.Optional(t.Intersect([LanguageTagSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([SearchPlaceIndexForSuggestionsRequestMaxResultsIntegerSchema, t.Unknown()]),
    ),
    Text: t.Intersect([SearchPlaceIndexForSuggestionsRequestTextStringSchema, t.Unknown()]),
  },
  { title: 'SearchPlaceIndexForSuggestionsRequest' },
)

export const SearchPlaceIndexForTextRequestTextStringSchema = t.String({
  minLength: 1,
  maxLength: 200,
})

export const SearchPlaceIndexForTextRequestSchema = t.Object(
  {
    BiasPosition: t.Optional(t.Intersect([PositionSchema, t.Unknown()])),
    FilterBBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    FilterCountries: t.Optional(t.Intersect([CountryCodeListSchema, t.Unknown()])),
    Language: t.Optional(t.Intersect([LanguageTagSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PlaceIndexSearchResultLimitSchema, t.Unknown()])),
    Text: t.Intersect([SearchPlaceIndexForTextRequestTextStringSchema, t.Unknown()]),
  },
  { title: 'SearchPlaceIndexForTextRequest' },
)

export const TagKeySchema = t.String({
  pattern: '^[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const TagKeysSchema = t.Array(StringSchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateGeofenceCollectionRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
    PricingPlanDataSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateGeofenceCollectionRequest' },
)

export const UpdateKeyRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    ExpireTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ForceUpdate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NoExpiry: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Restrictions: t.Optional(t.Intersect([ApiKeyRestrictionsSchema, t.Unknown()])),
  },
  { title: 'UpdateKeyRequest' },
)

export const UpdateMapRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
  },
  { title: 'UpdateMapRequest' },
)

export const UpdatePlaceIndexRequestSchema = t.Object(
  {
    DataSourceConfiguration: t.Optional(t.Intersect([DataSourceConfigurationSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
  },
  { title: 'UpdatePlaceIndexRequest' },
)

export const UpdateRouteCalculatorRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
  },
  { title: 'UpdateRouteCalculatorRequest' },
)

export const UpdateTrackerRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    PositionFiltering: t.Optional(t.Intersect([PositionFilteringSchema, t.Unknown()])),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
    PricingPlanDataSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateTrackerRequest' },
)
