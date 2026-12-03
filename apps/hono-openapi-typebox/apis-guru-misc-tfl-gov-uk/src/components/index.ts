import { Type, type Static } from 'typebox'

export const SystemDataSpatialDbGeographyWellKnownValueSchema = Type.Object(
  {
    coordinateSystemId: Type.Optional(Type.Integer()),
    wellKnownBinary: Type.Optional(Type.String()),
    wellKnownText: Type.Optional(Type.String()),
  },
  { ref: 'System.Data.Spatial.DbGeographyWellKnownValue' },
)

export type SystemDataSpatialDbGeographyWellKnownValue = Static<
  typeof SystemDataSpatialDbGeographyWellKnownValueSchema
>

export const SystemDataSpatialDbGeographySchema = Type.Object(
  { geography: Type.Optional(SystemDataSpatialDbGeographyWellKnownValueSchema) },
  { ref: 'System.Data.Spatial.DbGeography' },
)

export type SystemDataSpatialDbGeography = Static<typeof SystemDataSpatialDbGeographySchema>

export const SystemObjectSchema = Type.Object({}, { ref: 'System.Object' })

export type SystemObject = Static<typeof SystemObjectSchema>

export const TflApiCommonApiVersionInfoSchema = Type.Object(
  {
    assemblies: Type.Optional(Type.Array(Type.String())),
    label: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    version: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Common.ApiVersionInfo' },
)

export type TflApiCommonApiVersionInfo = Static<typeof TflApiCommonApiVersionInfoSchema>

export const TflApiCommonDateRangeSchema = Type.Object(
  {
    endDate: Type.Optional(Type.String({ format: 'date-time' })),
    startDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Tfl.Api.Common.DateRange' },
)

export type TflApiCommonDateRange = Static<typeof TflApiCommonDateRangeSchema>

export const TflApiCommonDateRangeNullableSchema = Type.Object(
  {
    endDate: Type.Optional(Type.String({ format: 'date-time' })),
    startDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Tfl.Api.Common.DateRangeNullable' },
)

export type TflApiCommonDateRangeNullable = Static<typeof TflApiCommonDateRangeNullableSchema>

export const TflApiCommonGeoPointSchema = Type.Object(
  { lat: Type.Number(), lon: Type.Number() },
  { ref: 'Tfl.Api.Common.GeoPoint' },
)

export type TflApiCommonGeoPoint = Static<typeof TflApiCommonGeoPointSchema>

export const TflApiCommonJourneyPlannerJpElevationSchema = Type.Object(
  {
    distance: Type.Optional(Type.Integer()),
    endLat: Type.Optional(Type.Number()),
    endLon: Type.Optional(Type.Number()),
    gradient: Type.Optional(Type.Number()),
    heightFromPreviousPoint: Type.Optional(Type.Integer()),
    startLat: Type.Optional(Type.Number()),
    startLon: Type.Optional(Type.Number()),
  },
  { ref: 'Tfl.Api.Common.JourneyPlanner.JpElevation' },
)

export type TflApiCommonJourneyPlannerJpElevation = Static<
  typeof TflApiCommonJourneyPlannerJpElevationSchema
>

export const TflApiCommonPlaceGeoSchema = Type.Object(
  {
    lat: Type.Optional(Type.Number()),
    lon: Type.Optional(Type.Number()),
    neLat: Type.Optional(Type.Number()),
    neLon: Type.Optional(Type.Number()),
    swLat: Type.Optional(Type.Number()),
    swLon: Type.Optional(Type.Number()),
  },
  { ref: 'Tfl.Api.Common.PlaceGeo' },
)

export type TflApiCommonPlaceGeo = Static<typeof TflApiCommonPlaceGeoSchema>

export const TflApiCommonPostcodeInputSchema = Type.Object(
  {
    postcode: Type.Optional(
      Type.String({
        pattern:
          '^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$',
      }),
    ),
  },
  { ref: 'Tfl.Api.Common.PostcodeInput' },
)

export type TflApiCommonPostcodeInput = Static<typeof TflApiCommonPostcodeInputSchema>

export const TflApiPresentationEntitiesAccidentStatsCasualtySchema = Type.Object(
  {
    age: Type.Optional(Type.Integer()),
    ageBand: Type.Optional(Type.String()),
    class: Type.Optional(Type.String()),
    mode: Type.Optional(Type.String()),
    severity: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.AccidentStats.Casualty' },
)

export type TflApiPresentationEntitiesAccidentStatsCasualty = Static<
  typeof TflApiPresentationEntitiesAccidentStatsCasualtySchema
>

export const TflApiPresentationEntitiesAccidentStatsVehicleSchema = Type.Object(
  { type: Type.Optional(Type.String()) },
  { ref: 'Tfl.Api.Presentation.Entities.AccidentStats.Vehicle' },
)

export type TflApiPresentationEntitiesAccidentStatsVehicle = Static<
  typeof TflApiPresentationEntitiesAccidentStatsVehicleSchema
>

export const TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema = Type.Object(
  {
    borough: Type.Optional(Type.String()),
    casualties: Type.Optional(Type.Array(TflApiPresentationEntitiesAccidentStatsCasualtySchema)),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    lat: Type.Optional(Type.Number()),
    location: Type.Optional(Type.String()),
    lon: Type.Optional(Type.Number()),
    severity: Type.Optional(Type.String()),
    vehicles: Type.Optional(Type.Array(TflApiPresentationEntitiesAccidentStatsVehicleSchema)),
  },
  { ref: 'Tfl.Api.Presentation.Entities.AccidentStats.AccidentDetail' },
)

export type TflApiPresentationEntitiesAccidentStatsAccidentDetail = Static<
  typeof TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema
>

export const TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummarySchema = Type.Object(
  {
    accidents: Type.Optional(Type.Integer()),
    borough: Type.Optional(Type.String()),
    year: Type.Optional(Type.Integer()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.AccidentStats.AccidentStatsOrderedSummary' },
)

export type TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummary = Static<
  typeof TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummarySchema
>

export const TflApiPresentationEntitiesActiveServiceTypeSchema = Type.Object(
  { mode: Type.Optional(Type.String()), serviceType: Type.Optional(Type.String()) },
  { ref: 'Tfl.Api.Presentation.Entities.ActiveServiceType' },
)

export type TflApiPresentationEntitiesActiveServiceType = Static<
  typeof TflApiPresentationEntitiesActiveServiceTypeSchema
>

export const TflApiPresentationEntitiesAdditionalPropertiesSchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    key: Type.Optional(Type.String()),
    modified: Type.Optional(Type.String({ format: 'date-time' })),
    sourceSystemKey: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.AdditionalProperties' },
)

export type TflApiPresentationEntitiesAdditionalProperties = Static<
  typeof TflApiPresentationEntitiesAdditionalPropertiesSchema
>

export const TflApiPresentationEntitiesPredictionTimingSchema = Type.Object(
  {
    countdownServerAdjustment: Type.Optional(Type.String()),
    insert: Type.Optional(Type.String({ format: 'date-time' })),
    read: Type.Optional(Type.String({ format: 'date-time' })),
    received: Type.Optional(Type.String({ format: 'date-time' })),
    sent: Type.Optional(Type.String({ format: 'date-time' })),
    source: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Tfl.Api.Presentation.Entities.PredictionTiming' },
)

export type TflApiPresentationEntitiesPredictionTiming = Static<
  typeof TflApiPresentationEntitiesPredictionTimingSchema
>

export const TflApiPresentationEntitiesArrivalDepartureSchema = Type.Object(
  {
    cause: Type.Optional(Type.String({ description: 'Reason for cancellation or delay' })),
    departureStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('OnTime'),
          Type.Literal('Delayed'),
          Type.Literal('Cancelled'),
          Type.Literal('NotStoppingAtStation'),
        ],
        { description: 'Status of departure' },
      ),
    ),
    destinationName: Type.Optional(Type.String({ description: 'Name of the destination' })),
    destinationNaptanId: Type.Optional(
      Type.String({ description: "Naptan Identifier for the prediction's destination" }),
    ),
    estimatedTimeOfArrival: Type.Optional(
      Type.String({ format: 'date-time', description: 'Estimated time of arrival' }),
    ),
    estimatedTimeOfDeparture: Type.Optional(
      Type.String({ format: 'date-time', description: 'Estimated time of arrival' }),
    ),
    minutesAndSecondsToArrival: Type.Optional(
      Type.String({ description: 'Estimated time of arrival' }),
    ),
    minutesAndSecondsToDeparture: Type.Optional(
      Type.String({ description: 'Estimated time of arrival' }),
    ),
    naptanId: Type.Optional(Type.String({ description: 'Identifier for the prediction' })),
    platformName: Type.Optional(
      Type.String({ description: 'Platform name (for bus, this is the stop letter)' }),
    ),
    scheduledTimeOfArrival: Type.Optional(
      Type.String({ format: 'date-time', description: 'Estimated time of arrival' }),
    ),
    scheduledTimeOfDeparture: Type.Optional(
      Type.String({ format: 'date-time', description: 'Estimated time of arrival' }),
    ),
    stationName: Type.Optional(Type.String({ description: 'Station name' })),
    timing: Type.Optional(TflApiPresentationEntitiesPredictionTimingSchema),
  },
  {
    ref: 'Tfl.Api.Presentation.Entities.ArrivalDeparture',
    description: 'DTO to capture the prediction details',
  },
)

export type TflApiPresentationEntitiesArrivalDeparture = Static<
  typeof TflApiPresentationEntitiesArrivalDepartureSchema
>

export const TflApiPresentationEntitiesArrivalDepartureWithLineSchema = Type.Object(
  {
    cause: Type.Optional(Type.String({ description: 'Reason for cancellation or delay' })),
    departureStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('OnTime'),
          Type.Literal('Delayed'),
          Type.Literal('Cancelled'),
          Type.Literal('NotStoppingAtStation'),
        ],
        { description: 'Status of departure' },
      ),
    ),
    destinationName: Type.Optional(Type.String({ description: 'Name of the destination' })),
    destinationNaptanId: Type.Optional(
      Type.String({ description: "Naptan Identifier for the prediction's destination" }),
    ),
    estimatedTimeOfArrival: Type.Optional(
      Type.String({ format: 'date-time', description: 'Estimated time of arrival' }),
    ),
    estimatedTimeOfDeparture: Type.Optional(
      Type.String({ format: 'date-time', description: 'Estimated time of arrival' }),
    ),
    lineId: Type.Optional(Type.String({ description: 'Train operating company name' })),
    lineName: Type.Optional(Type.String({ description: 'Train operating company code' })),
    minutesAndSecondsToArrival: Type.Optional(
      Type.String({ description: 'Estimated time of arrival' }),
    ),
    minutesAndSecondsToDeparture: Type.Optional(
      Type.String({ description: 'Estimated time of arrival' }),
    ),
    naptanId: Type.Optional(Type.String({ description: 'Identifier for the prediction' })),
    platformName: Type.Optional(
      Type.String({ description: 'Platform name (for bus, this is the stop letter)' }),
    ),
    scheduledTimeOfArrival: Type.Optional(
      Type.String({ format: 'date-time', description: 'Estimated time of arrival' }),
    ),
    scheduledTimeOfDeparture: Type.Optional(
      Type.String({ format: 'date-time', description: 'Estimated time of arrival' }),
    ),
    stationName: Type.Optional(Type.String({ description: 'Station name' })),
    timing: Type.Optional(TflApiPresentationEntitiesPredictionTimingSchema),
  },
  {
    ref: 'Tfl.Api.Presentation.Entities.ArrivalDepartureWithLine',
    description: 'DTO to capture the prediction details',
  },
)

export type TflApiPresentationEntitiesArrivalDepartureWithLine = Static<
  typeof TflApiPresentationEntitiesArrivalDepartureWithLineSchema
>

export const TflApiPresentationEntitiesBaySchema = Type.Object(
  {
    bayCount: Type.Optional(Type.Integer()),
    bayType: Type.Optional(Type.String()),
    free: Type.Optional(Type.Integer()),
    occupied: Type.Optional(Type.Integer()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Bay' },
)

export type TflApiPresentationEntitiesBay = Static<typeof TflApiPresentationEntitiesBaySchema>

export const TflApiPresentationEntitiesBikePointOccupancySchema = Type.Object(
  {
    bikesCount: Type.Optional(Type.Integer({ description: 'Total bike counts' })),
    eBikesCount: Type.Optional(Type.Integer({ description: 'Total ebikes count' })),
    emptyDocks: Type.Optional(Type.Integer({ description: 'Empty docks' })),
    id: Type.Optional(Type.String({ description: 'Id of the bike point such as BikePoints_1' })),
    name: Type.Optional(Type.String({ description: 'Name / Common name of the bike point' })),
    standardBikesCount: Type.Optional(Type.Integer({ description: 'Total standard bikes count' })),
    totalDocks: Type.Optional(Type.Integer({ description: 'Total docks available' })),
  },
  { ref: 'Tfl.Api.Presentation.Entities.BikePointOccupancy', description: 'Bike point occupancy' },
)

export type TflApiPresentationEntitiesBikePointOccupancy = Static<
  typeof TflApiPresentationEntitiesBikePointOccupancySchema
>

export const TflApiPresentationEntitiesCarParkOccupancySchema = Type.Object(
  {
    bays: Type.Optional(Type.Array(TflApiPresentationEntitiesBaySchema)),
    carParkDetailsUrl: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.CarParkOccupancy' },
)

export type TflApiPresentationEntitiesCarParkOccupancy = Static<
  typeof TflApiPresentationEntitiesCarParkOccupancySchema
>

export const TflApiPresentationEntitiesChargeConnectorOccupancySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: '' })),
    sourceSystemPlaceId: Type.Optional(Type.String({ description: '' })),
    status: Type.Optional(Type.String({ description: '' })),
  },
  { ref: 'Tfl.Api.Presentation.Entities.ChargeConnectorOccupancy', description: '' },
)

export type TflApiPresentationEntitiesChargeConnectorOccupancy = Static<
  typeof TflApiPresentationEntitiesChargeConnectorOccupancySchema
>

export const TflApiPresentationEntitiesCoordinateSchema = Type.Object(
  {
    easting: Type.Optional(Type.Number()),
    latitude: Type.Optional(Type.Number()),
    longitude: Type.Optional(Type.Number()),
    northing: Type.Optional(Type.Number()),
    xCoord: Type.Optional(Type.Integer()),
    yCoord: Type.Optional(Type.Integer()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Coordinate' },
)

export type TflApiPresentationEntitiesCoordinate = Static<
  typeof TflApiPresentationEntitiesCoordinateSchema
>

export const TflApiPresentationEntitiesPassengerFlowSchema = Type.Object(
  {
    timeSlice: Type.Optional(
      Type.String({
        description: 'Time in 24hr format with 15 minute intervals e.g. 0500-0515, 0515-0530 etc.',
      }),
    ),
    value: Type.Optional(
      Type.Integer({ description: 'Count of passenger flow towards a platform' }),
    ),
  },
  { ref: 'Tfl.Api.Presentation.Entities.PassengerFlow' },
)

export type TflApiPresentationEntitiesPassengerFlow = Static<
  typeof TflApiPresentationEntitiesPassengerFlowSchema
>

export const TflApiPresentationEntitiesTrainLoadingSchema = Type.Object(
  {
    direction: Type.Optional(
      Type.String({
        description: 'Direction in regards to Journey Planner i.e. inbound or outbound',
      }),
    ),
    line: Type.Optional(Type.String({ description: 'The Line Name e.g. "Victoria"' })),
    lineDirection: Type.Optional(
      Type.String({ description: 'Direction of the Line e.g. NB, SB, WB etc.' }),
    ),
    naptanTo: Type.Optional(Type.String({ description: 'Naptan of the adjacent station' })),
    platformDirection: Type.Optional(
      Type.String({ description: 'Direction displayed on the platform e.g. NB, SB, WB etc.' }),
    ),
    timeSlice: Type.Optional(
      Type.String({
        description: 'Time in 24hr format with 15 minute intervals e.g. 0500-0515, 0515-0530 etc.',
      }),
    ),
    value: Type.Optional(
      Type.Integer({
        description:
          'Scale between 1-6, \r\n             1 = Very quiet, 2 = Quiet, 3 = Fairly busy, 4 = Busy, 5 = Very busy, 6 = Exceptionally busy',
      }),
    ),
  },
  { ref: 'Tfl.Api.Presentation.Entities.TrainLoading' },
)

export type TflApiPresentationEntitiesTrainLoading = Static<
  typeof TflApiPresentationEntitiesTrainLoadingSchema
>

export const TflApiPresentationEntitiesCrowdingSchema = Type.Object(
  {
    passengerFlows: Type.Optional(
      Type.Array(TflApiPresentationEntitiesPassengerFlowSchema, {
        description: 'Busiest times at a station (static information)',
      }),
    ),
    trainLoadings: Type.Optional(
      Type.Array(TflApiPresentationEntitiesTrainLoadingSchema, {
        description:
          'Train Loading on a scale 1-6, 1 being "Very quiet" and 6 being "Exceptionally busy" (static information)',
      }),
    ),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Crowding' },
)

export type TflApiPresentationEntitiesCrowding = Static<
  typeof TflApiPresentationEntitiesCrowdingSchema
>

export const TflApiPresentationEntitiesCycleSuperhighwaySchema = Type.Object(
  {
    geography: Type.Optional(SystemDataSpatialDbGeographySchema),
    id: Type.Optional(Type.String({ description: 'The Id' })),
    label: Type.Optional(
      Type.String({ description: 'The long label to show on maps when zoomed in' }),
    ),
    labelShort: Type.Optional(Type.String({ description: 'The short label to show on maps' })),
    modified: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the data was last updated' }),
    ),
    routeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Unknown'),
          Type.Literal('All'),
          Type.Literal('Cycle Superhighways'),
          Type.Literal('Quietways'),
          Type.Literal('Cycleways'),
          Type.Literal('Mini-Hollands'),
          Type.Literal('Central London Grid'),
          Type.Literal('Streetspace Route'),
        ],
        { description: 'Type of cycle route e.g CycleSuperhighways, Quietways, MiniHollands etc' },
      ),
    ),
    segmented: Type.Optional(
      Type.Boolean({ description: 'True if the route is split into segments' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Unknown'),
          Type.Literal('All'),
          Type.Literal('Open'),
          Type.Literal('In Progress'),
          Type.Literal('Planned'),
          Type.Literal('Planned - Subject to feasibility and consultation.'),
          Type.Literal('Not Open'),
        ],
        { description: 'Cycle route status i.e Proposed, Existing etc' },
      ),
    ),
  },
  { ref: 'Tfl.Api.Presentation.Entities.CycleSuperhighway', description: '' },
)

export type TflApiPresentationEntitiesCycleSuperhighway = Static<
  typeof TflApiPresentationEntitiesCycleSuperhighwaySchema
>

export const TflApiPresentationEntitiesDisruptedPointSchema = Type.Object(
  {
    additionalInformation: Type.Optional(Type.String()),
    appearance: Type.Optional(Type.String()),
    atcoCode: Type.Optional(Type.String()),
    commonName: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    fromDate: Type.Optional(Type.String({ format: 'date-time' })),
    mode: Type.Optional(Type.String()),
    stationAtcoCode: Type.Optional(Type.String()),
    toDate: Type.Optional(Type.String({ format: 'date-time' })),
    type: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.DisruptedPoint' },
)

export type TflApiPresentationEntitiesDisruptedPoint = Static<
  typeof TflApiPresentationEntitiesDisruptedPointSchema
>

export const TflApiPresentationEntitiesPlaceSchema = Type.Cyclic(
  {
    TflApiPresentationEntitiesPlaceSchema: Type.Object({
      additionalProperties: Type.Optional(
        Type.Array(TflApiPresentationEntitiesAdditionalPropertiesSchema, {
          description:
            'A bag of additional key/value pairs with extra information about this place.',
        }),
      ),
      children: Type.Optional(Type.Array(Type.Ref('TflApiPresentationEntitiesPlaceSchema'))),
      childrenUrls: Type.Optional(Type.Array(Type.String())),
      commonName: Type.Optional(Type.String({ description: 'A human readable name.' })),
      distance: Type.Optional(
        Type.Number({
          description:
            'The distance of the place from its search point, if this is the result\r\n            of a geographical search, otherwise zero.',
        }),
      ),
      id: Type.Optional(Type.String({ description: 'A unique identifier.' })),
      lat: Type.Optional(Type.Number({ description: 'WGS84 latitude of the location.' })),
      lon: Type.Optional(Type.Number({ description: 'WGS84 longitude of the location.' })),
      placeType: Type.Optional(
        Type.String({
          description: 'The type of Place. See /Place/Meta/placeTypes for possible values.',
        }),
      ),
      url: Type.Optional(Type.String({ description: 'The unique location of this resource.' })),
    }),
  },
  'TflApiPresentationEntitiesPlaceSchema',
  { ref: 'Tfl.Api.Presentation.Entities.Place' },
)

export type TflApiPresentationEntitiesPlace = Static<typeof TflApiPresentationEntitiesPlaceSchema>

export const TflApiPresentationEntitiesLineGroupSchema = Type.Object(
  {
    lineIdentifier: Type.Optional(Type.Array(Type.String())),
    naptanIdReference: Type.Optional(Type.String()),
    stationAtcoCode: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.LineGroup' },
)

export type TflApiPresentationEntitiesLineGroup = Static<
  typeof TflApiPresentationEntitiesLineGroupSchema
>

export const TflApiPresentationEntitiesLineModeGroupSchema = Type.Object(
  {
    lineIdentifier: Type.Optional(Type.Array(Type.String())),
    modeName: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.LineModeGroup' },
)

export type TflApiPresentationEntitiesLineModeGroup = Static<
  typeof TflApiPresentationEntitiesLineModeGroupSchema
>

export const TflApiPresentationEntitiesIdentifierSchema = Type.Object(
  {
    crowding: Type.Optional(TflApiPresentationEntitiesCrowdingSchema),
    fullName: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    motType: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    network: Type.Optional(Type.String()),
    routeType: Type.Optional(
      Type.Union([
        Type.Literal('Unknown'),
        Type.Literal('All'),
        Type.Literal('Cycle Superhighways'),
        Type.Literal('Quietways'),
        Type.Literal('Cycleways'),
        Type.Literal('Mini-Hollands'),
        Type.Literal('Central London Grid'),
        Type.Literal('Streetspace Route'),
      ]),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Literal('Unknown'),
        Type.Literal('All'),
        Type.Literal('Open'),
        Type.Literal('In Progress'),
        Type.Literal('Planned'),
        Type.Literal('Planned - Subject to feasibility and consultation.'),
        Type.Literal('Not Open'),
      ]),
    ),
    type: Type.Optional(Type.String()),
    uri: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Identifier' },
)

export type TflApiPresentationEntitiesIdentifier = Static<
  typeof TflApiPresentationEntitiesIdentifierSchema
>

export const TflApiPresentationEntitiesStopPointSchema = Type.Object(
  {
    accessibilitySummary: Type.Optional(Type.String()),
    additionalProperties: Type.Optional(
      Type.Array(TflApiPresentationEntitiesAdditionalPropertiesSchema, {
        description: 'A bag of additional key/value pairs with extra information about this place.',
      }),
    ),
    children: Type.Optional(Type.Array(TflApiPresentationEntitiesPlaceSchema)),
    childrenUrls: Type.Optional(Type.Array(Type.String())),
    commonName: Type.Optional(Type.String({ description: 'A human readable name.' })),
    distance: Type.Optional(
      Type.Number({
        description:
          'The distance of the place from its search point, if this is the result\r\n            of a geographical search, otherwise zero.',
      }),
    ),
    fullName: Type.Optional(Type.String()),
    hubNaptanCode: Type.Optional(Type.String()),
    icsCode: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ description: 'A unique identifier.' })),
    indicator: Type.Optional(
      Type.String({ description: 'The indicator of the stop point e.g. "Stop K"' }),
    ),
    individualStopId: Type.Optional(Type.String()),
    lat: Type.Optional(Type.Number({ description: 'WGS84 latitude of the location.' })),
    lineGroup: Type.Optional(Type.Array(TflApiPresentationEntitiesLineGroupSchema)),
    lineModeGroups: Type.Optional(Type.Array(TflApiPresentationEntitiesLineModeGroupSchema)),
    lines: Type.Optional(Type.Array(TflApiPresentationEntitiesIdentifierSchema)),
    lon: Type.Optional(Type.Number({ description: 'WGS84 longitude of the location.' })),
    modes: Type.Optional(Type.Array(Type.String())),
    naptanId: Type.Optional(Type.String()),
    naptanMode: Type.Optional(Type.String()),
    placeType: Type.Optional(
      Type.String({
        description: 'The type of Place. See /Place/Meta/placeTypes for possible values.',
      }),
    ),
    platformName: Type.Optional(Type.String()),
    smsCode: Type.Optional(Type.String()),
    stationNaptan: Type.Optional(Type.String()),
    status: Type.Optional(Type.Boolean()),
    stopLetter: Type.Optional(
      Type.String({
        description: 'The stop letter, if it could be cleansed from the Indicator e.g. "K"',
      }),
    ),
    stopType: Type.Optional(Type.String()),
    url: Type.Optional(Type.String({ description: 'The unique location of this resource.' })),
  },
  { ref: 'Tfl.Api.Presentation.Entities.StopPoint' },
)

export type TflApiPresentationEntitiesStopPoint = Static<
  typeof TflApiPresentationEntitiesStopPointSchema
>

export const TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema = Type.Object(
  {
    ordinal: Type.Optional(Type.Integer()),
    stopPoint: Type.Optional(TflApiPresentationEntitiesStopPointSchema),
  },
  { ref: 'Tfl.Api.Presentation.Entities.RouteSectionNaptanEntrySequence' },
)

export type TflApiPresentationEntitiesRouteSectionNaptanEntrySequence = Static<
  typeof TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema
>

export const TflApiPresentationEntitiesDisruptedRouteSchema = Type.Object(
  {
    destinationName: Type.Optional(
      Type.String({ description: 'The name of the Destination StopPoint' }),
    ),
    direction: Type.Optional(Type.String({ description: 'Inbound or Outbound' })),
    id: Type.Optional(Type.String({ description: 'The Id of the route' })),
    isEntireRouteSection: Type.Optional(
      Type.Boolean({ description: 'Whether this represents the entire route section' }),
    ),
    lineId: Type.Optional(Type.String({ description: 'The Id of the Line' })),
    lineString: Type.Optional(
      Type.String({ description: "The co-ordinates of the route's path as a geoJSON lineString" }),
    ),
    name: Type.Optional(Type.String({ description: 'Name such as "72"' })),
    originationName: Type.Optional(
      Type.String({ description: 'The name of the Origin StopPoint' }),
    ),
    routeCode: Type.Optional(Type.String({ description: 'The route code' })),
    routeSectionNaptanEntrySequence: Type.Optional(
      Type.Array(TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema),
    ),
    validFrom: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The DateTime that the Service containing this Route is valid from.',
      }),
    ),
    validTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The DateTime that the Service containing this Route is valid until.',
      }),
    ),
    via: Type.Optional(TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema),
  },
  {
    ref: 'Tfl.Api.Presentation.Entities.DisruptedRoute',
    description: 'keep old RouteSection name so as not to break contract',
  },
)

export type TflApiPresentationEntitiesDisruptedRoute = Static<
  typeof TflApiPresentationEntitiesDisruptedRouteSchema
>

export const TflApiPresentationEntitiesDisruptionSchema = Type.Object(
  {
    additionalInfo: Type.Optional(
      Type.String({ description: 'Gets or sets the additionaInfo of this disruption.' }),
    ),
    affectedRoutes: Type.Optional(
      Type.Array(TflApiPresentationEntitiesDisruptedRouteSchema, {
        description: 'Gets or sets the routes affected by this disruption',
      }),
    ),
    affectedStops: Type.Optional(
      Type.Array(TflApiPresentationEntitiesStopPointSchema, {
        description: 'Gets or sets the stops affected by this disruption',
      }),
    ),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('Undefined'),
          Type.Literal('RealTime'),
          Type.Literal('PlannedWork'),
          Type.Literal('Information'),
          Type.Literal('Event'),
          Type.Literal('Crowding'),
          Type.Literal('StatusAlert'),
        ],
        { description: 'Gets or sets the category of this dispruption.' },
      ),
    ),
    categoryDescription: Type.Optional(
      Type.String({ description: 'Gets or sets the description of the category.' }),
    ),
    closureText: Type.Optional(Type.String({ description: 'Text describing the closure type' })),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets or sets the date/time when this disruption was created.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Gets or sets the description of this disruption.' }),
    ),
    lastUpdate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets or sets the date/time when this disruption was last updated.',
      }),
    ),
    summary: Type.Optional(
      Type.String({ description: 'Gets or sets the summary of this disruption.' }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Gets or sets the disruption type of this dispruption.' }),
    ),
  },
  {
    ref: 'Tfl.Api.Presentation.Entities.Disruption',
    description: 'Represents a disruption to a route within the transport network.',
  },
)

export type TflApiPresentationEntitiesDisruption = Static<
  typeof TflApiPresentationEntitiesDisruptionSchema
>

export const TflApiPresentationEntitiesFaresFareSchema = Type.Object(
  {
    cap: Type.Optional(Type.Number()),
    cost: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    mode: Type.Optional(Type.String()),
    passengerType: Type.Optional(Type.String()),
    ticketTime: Type.Optional(Type.String()),
    ticketType: Type.Optional(Type.String()),
    validFrom: Type.Optional(Type.String({ format: 'date-time' })),
    validUntil: Type.Optional(Type.String({ format: 'date-time' })),
    zone: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Fares.Fare' },
)

export type TflApiPresentationEntitiesFaresFare = Static<
  typeof TflApiPresentationEntitiesFaresFareSchema
>

export const TflApiPresentationEntitiesMessageSchema = Type.Object(
  {
    bulletOrder: Type.Optional(Type.Integer()),
    header: Type.Optional(Type.Boolean()),
    linkText: Type.Optional(Type.String()),
    messageText: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Message' },
)

export type TflApiPresentationEntitiesMessage = Static<
  typeof TflApiPresentationEntitiesMessageSchema
>

export const TflApiPresentationEntitiesFaresFareBoundsSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    displayOrder: Type.Optional(Type.Integer()),
    from: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    isPopularFare: Type.Optional(Type.Boolean()),
    isPopularTravelCard: Type.Optional(Type.Boolean()),
    isTour: Type.Optional(Type.Boolean()),
    messages: Type.Optional(Type.Array(TflApiPresentationEntitiesMessageSchema)),
    operator: Type.Optional(Type.String()),
    routeCode: Type.Optional(Type.String()),
    to: Type.Optional(Type.String()),
    via: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Fares.FareBounds' },
)

export type TflApiPresentationEntitiesFaresFareBounds = Static<
  typeof TflApiPresentationEntitiesFaresFareBoundsSchema
>

export const TflApiPresentationEntitiesFaresTicketTimeSchema = Type.Object(
  { description: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
  { ref: 'Tfl.Api.Presentation.Entities.Fares.TicketTime' },
)

export type TflApiPresentationEntitiesFaresTicketTime = Static<
  typeof TflApiPresentationEntitiesFaresTicketTimeSchema
>

export const TflApiPresentationEntitiesFaresTicketTypeSchema = Type.Object(
  { description: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
  { ref: 'Tfl.Api.Presentation.Entities.Fares.TicketType' },
)

export type TflApiPresentationEntitiesFaresTicketType = Static<
  typeof TflApiPresentationEntitiesFaresTicketTypeSchema
>

export const TflApiPresentationEntitiesFaresTicketSchema = Type.Object(
  {
    cost: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    displayOrder: Type.Optional(Type.Integer()),
    messages: Type.Optional(Type.Array(TflApiPresentationEntitiesMessageSchema)),
    mode: Type.Optional(Type.String()),
    passengerType: Type.Optional(Type.String()),
    ticketTime: Type.Optional(TflApiPresentationEntitiesFaresTicketTimeSchema),
    ticketType: Type.Optional(TflApiPresentationEntitiesFaresTicketTypeSchema),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Fares.Ticket' },
)

export type TflApiPresentationEntitiesFaresTicket = Static<
  typeof TflApiPresentationEntitiesFaresTicketSchema
>

export const TflApiPresentationEntitiesFaresFareDetailsSchema = Type.Object(
  {
    boundsId: Type.Optional(Type.Integer()),
    contactlessPAYGOnlyFare: Type.Optional(Type.Boolean()),
    displayName: Type.Optional(Type.String()),
    displayOrder: Type.Optional(Type.Integer()),
    endDate: Type.Optional(Type.String({ format: 'date-time' })),
    from: Type.Optional(Type.String()),
    fromStation: Type.Optional(Type.String()),
    isTour: Type.Optional(Type.Boolean()),
    messages: Type.Optional(Type.Array(TflApiPresentationEntitiesMessageSchema)),
    mode: Type.Optional(Type.String()),
    operator: Type.Optional(Type.String()),
    passengerType: Type.Optional(Type.String()),
    routeCode: Type.Optional(Type.String()),
    routeDescription: Type.Optional(Type.String()),
    specialFare: Type.Optional(Type.Boolean()),
    startDate: Type.Optional(Type.String({ format: 'date-time' })),
    throughFare: Type.Optional(Type.Boolean()),
    ticketsAvailable: Type.Optional(Type.Array(TflApiPresentationEntitiesFaresTicketSchema)),
    to: Type.Optional(Type.String()),
    toStation: Type.Optional(Type.String()),
    validatorInformation: Type.Optional(Type.String()),
    via: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Fares.FareDetails' },
)

export type TflApiPresentationEntitiesFaresFareDetails = Static<
  typeof TflApiPresentationEntitiesFaresFareDetailsSchema
>

export const TflApiPresentationEntitiesFaresFareStationSchema = Type.Object(
  {
    atcoCode: Type.Optional(Type.String()),
    commonName: Type.Optional(Type.String()),
    fareCategory: Type.Optional(
      Type.Union([
        Type.Literal('Cash'),
        Type.Literal('Oyster'),
        Type.Literal('Contactless'),
        Type.Literal('ContactlessOnly'),
        Type.Literal('All'),
      ]),
    ),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Fares.FareStation' },
)

export type TflApiPresentationEntitiesFaresFareStation = Static<
  typeof TflApiPresentationEntitiesFaresFareStationSchema
>

export const TflApiPresentationEntitiesFaresFaresModeSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Fares.FaresMode' },
)

export type TflApiPresentationEntitiesFaresFaresMode = Static<
  typeof TflApiPresentationEntitiesFaresFaresModeSchema
>

export const TflApiPresentationEntitiesFaresFaresPeriodSchema = Type.Object(
  {
    endDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    isFuture: Type.Optional(Type.Boolean()),
    startDate: Type.Optional(Type.String({ format: 'date-time' })),
    viewableDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Fares.FaresPeriod' },
)

export type TflApiPresentationEntitiesFaresFaresPeriod = Static<
  typeof TflApiPresentationEntitiesFaresFaresPeriodSchema
>

export const TflApiPresentationEntitiesFaresJourneySchema = Type.Object(
  {
    fromStation: Type.Optional(TflApiPresentationEntitiesFaresFareStationSchema),
    toStation: Type.Optional(TflApiPresentationEntitiesFaresFareStationSchema),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Fares.Journey' },
)

export type TflApiPresentationEntitiesFaresJourney = Static<
  typeof TflApiPresentationEntitiesFaresJourneySchema
>

export const TflApiPresentationEntitiesFaresFaresSectionSchema = Type.Object(
  {
    header: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    journey: Type.Optional(TflApiPresentationEntitiesFaresJourneySchema),
    messages: Type.Optional(Type.Array(TflApiPresentationEntitiesMessageSchema)),
    rows: Type.Optional(Type.Array(TflApiPresentationEntitiesFaresFareDetailsSchema)),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Fares.FaresSection' },
)

export type TflApiPresentationEntitiesFaresFaresSection = Static<
  typeof TflApiPresentationEntitiesFaresFaresSectionSchema
>

export const TflApiPresentationEntitiesFaresPassengerTypeSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    displayOrder: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Fares.PassengerType' },
)

export type TflApiPresentationEntitiesFaresPassengerType = Static<
  typeof TflApiPresentationEntitiesFaresPassengerTypeSchema
>

export const TflApiPresentationEntitiesFaresRecommendationSchema = Type.Object(
  {
    cost: Type.Optional(Type.String()),
    discountCard: Type.Optional(Type.String()),
    fareType: Type.Optional(Type.String()),
    gettingYourTicket: Type.Optional(Type.Array(TflApiPresentationEntitiesMessageSchema)),
    id: Type.Optional(Type.Integer()),
    keyFeatures: Type.Optional(Type.Array(TflApiPresentationEntitiesMessageSchema)),
    notes: Type.Optional(Type.Array(TflApiPresentationEntitiesMessageSchema)),
    priceComparison: Type.Optional(Type.String()),
    priceDescription: Type.Optional(Type.String()),
    product: Type.Optional(Type.String()),
    productType: Type.Optional(Type.String()),
    rank: Type.Optional(Type.Integer()),
    recommendedTopUp: Type.Optional(Type.String()),
    rule: Type.Optional(Type.Integer()),
    singleFare: Type.Optional(Type.Number()),
    ticketTime: Type.Optional(Type.String()),
    ticketType: Type.Optional(Type.String()),
    zones: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Fares.Recommendation' },
)

export type TflApiPresentationEntitiesFaresRecommendation = Static<
  typeof TflApiPresentationEntitiesFaresRecommendationSchema
>

export const TflApiPresentationEntitiesFaresRecommendationResponseSchema = Type.Object(
  {
    recommendations: Type.Optional(Type.Array(TflApiPresentationEntitiesFaresRecommendationSchema)),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Fares.RecommendationResponse' },
)

export type TflApiPresentationEntitiesFaresRecommendationResponse = Static<
  typeof TflApiPresentationEntitiesFaresRecommendationResponseSchema
>

export const TflApiPresentationEntitiesGeoCodeSearchMatchSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description:
          "A string describing the formatted address of the place. Adds additional context to the place's Name.",
      }),
    ),
    id: Type.Optional(Type.String()),
    lat: Type.Optional(Type.Number()),
    lon: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
    types: Type.Optional(
      Type.Array(Type.String(), { description: 'The type of the place e.g. "street_address"' }),
    ),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.GeoCodeSearchMatch' },
)

export type TflApiPresentationEntitiesGeoCodeSearchMatch = Static<
  typeof TflApiPresentationEntitiesGeoCodeSearchMatchSchema
>

export const TflApiPresentationEntitiesPathAttributeSchema = Type.Object(
  { name: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'Tfl.Api.Presentation.Entities.PathAttribute' },
)

export type TflApiPresentationEntitiesPathAttribute = Static<
  typeof TflApiPresentationEntitiesPathAttributeSchema
>

export const TflApiPresentationEntitiesInstructionStepSchema = Type.Object(
  {
    cumulativeDistance: Type.Optional(Type.Integer()),
    cumulativeTravelTime: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    descriptionHeading: Type.Optional(Type.String()),
    distance: Type.Optional(Type.Integer()),
    latitude: Type.Optional(Type.Number()),
    longitude: Type.Optional(Type.Number()),
    pathAttribute: Type.Optional(TflApiPresentationEntitiesPathAttributeSchema),
    skyDirection: Type.Optional(Type.Integer()),
    skyDirectionDescription: Type.Optional(
      Type.Union([
        Type.Literal('North'),
        Type.Literal('NorthEast'),
        Type.Literal('East'),
        Type.Literal('SouthEast'),
        Type.Literal('South'),
        Type.Literal('SouthWest'),
        Type.Literal('West'),
        Type.Literal('NorthWest'),
      ]),
    ),
    streetName: Type.Optional(Type.String()),
    trackType: Type.Optional(
      Type.Union([
        Type.Literal('CycleSuperHighway'),
        Type.Literal('CanalTowpath'),
        Type.Literal('QuietRoad'),
        Type.Literal('ProvisionForCyclists'),
        Type.Literal('BusyRoads'),
        Type.Literal('None'),
        Type.Literal('PushBike'),
        Type.Literal('Quietway'),
      ]),
    ),
    turnDirection: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.InstructionStep' },
)

export type TflApiPresentationEntitiesInstructionStep = Static<
  typeof TflApiPresentationEntitiesInstructionStepSchema
>

export const TflApiPresentationEntitiesInstructionSchema = Type.Object(
  {
    detailed: Type.Optional(Type.String()),
    steps: Type.Optional(Type.Array(TflApiPresentationEntitiesInstructionStepSchema)),
    summary: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Instruction' },
)

export type TflApiPresentationEntitiesInstruction = Static<
  typeof TflApiPresentationEntitiesInstructionSchema
>

export const TflApiPresentationEntitiesIntervalSchema = Type.Object(
  { stopId: Type.Optional(Type.String()), timeToArrival: Type.Optional(Type.Number()) },
  { ref: 'Tfl.Api.Presentation.Entities.Interval' },
)

export type TflApiPresentationEntitiesInterval = Static<
  typeof TflApiPresentationEntitiesIntervalSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema = Type.Object(
  {
    busRouteId: Type.Optional(Type.String()),
    hostDeviceType: Type.Optional(Type.String()),
    modeType: Type.Optional(Type.String()),
    nationalLocationCode: Type.Optional(Type.Integer()),
    tapTimestamp: Type.Optional(Type.String({ format: 'date-time' })),
    validationType: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.FareTapDetails' },
)

export type TflApiPresentationEntitiesJourneyPlannerFareTapDetails = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareTapSchema = Type.Object(
  {
    atcoCode: Type.Optional(Type.String()),
    tapDetails: Type.Optional(TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema),
  },
  { ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.FareTap' },
)

export type TflApiPresentationEntitiesJourneyPlannerFareTap = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerFareTapSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareSchema = Type.Object(
  {
    chargeLevel: Type.Optional(Type.String()),
    chargeProfileName: Type.Optional(Type.String()),
    cost: Type.Optional(Type.Integer()),
    highZone: Type.Optional(Type.Integer()),
    isHopperFare: Type.Optional(Type.Boolean()),
    lowZone: Type.Optional(Type.Integer()),
    offPeak: Type.Optional(Type.Integer()),
    peak: Type.Optional(Type.Integer()),
    taps: Type.Optional(Type.Array(TflApiPresentationEntitiesJourneyPlannerFareTapSchema)),
  },
  { ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.Fare' },
)

export type TflApiPresentationEntitiesJourneyPlannerFare = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerFareSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema = Type.Object(
  { text: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
  { ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.FareCaveat' },
)

export type TflApiPresentationEntitiesJourneyPlannerFareCaveat = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema
>

export const TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema =
  Type.Object(
    {
      destinationId: Type.Optional(Type.String()),
      destinationNumberOfBikes: Type.Optional(Type.Integer()),
      destinationNumberOfEmptySlots: Type.Optional(Type.Integer()),
      originId: Type.Optional(Type.String()),
      originNumberOfBikes: Type.Optional(Type.Integer()),
      originNumberOfEmptySlots: Type.Optional(Type.Integer()),
    },
    {
      ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.JourneyPlannerCycleHireDockingStationData',
    },
  )

export type TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationData =
  Static<
    typeof TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema
  >

export const TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema = Type.Object(
  {
    from: Type.Optional(Type.String()),
    to: Type.Optional(Type.String()),
    uri: Type.Optional(Type.String()),
    via: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.JourneyVector' },
)

export type TflApiPresentationEntitiesJourneyPlannerJourneyVector = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema
>

export const TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema = Type.Object(
  {
    caveats: Type.Optional(Type.Array(TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema)),
    fares: Type.Optional(Type.Array(TflApiPresentationEntitiesJourneyPlannerFareSchema)),
    totalCost: Type.Optional(Type.Integer()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.JourneyFare' },
)

export type TflApiPresentationEntitiesJourneyPlannerJourneyFare = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema
>

export const TflApiPresentationEntitiesPointSchema = Type.Object(
  {
    lat: Type.Optional(Type.Number({ description: 'WGS84 latitude of the location.' })),
    lon: Type.Optional(Type.Number({ description: 'WGS84 longitude of the location.' })),
  },
  {
    ref: 'Tfl.Api.Presentation.Entities.Point',
    description:
      'Represents a point located at a latitude and longitude using the WGS84 co-ordinate system.',
  },
)

export type TflApiPresentationEntitiesPoint = Static<typeof TflApiPresentationEntitiesPointSchema>

export const TflApiPresentationEntitiesJourneyPlannerObstacleSchema = Type.Object(
  {
    incline: Type.Optional(Type.String()),
    position: Type.Optional(Type.String()),
    stopId: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.Obstacle' },
)

export type TflApiPresentationEntitiesJourneyPlannerObstacle = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerObstacleSchema
>

export const TflApiPresentationEntitiesJourneyPlannerPathSchema = Type.Object(
  {
    elevation: Type.Optional(Type.Array(TflApiCommonJourneyPlannerJpElevationSchema)),
    lineString: Type.Optional(Type.String()),
    stopPoints: Type.Optional(Type.Array(TflApiPresentationEntitiesIdentifierSchema)),
  },
  { ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.Path' },
)

export type TflApiPresentationEntitiesJourneyPlannerPath = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerPathSchema
>

export const TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema = Type.Object(
  {
    createdDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lastUpdateDateTime: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.PlannedWork' },
)

export type TflApiPresentationEntitiesJourneyPlannerPlannedWork = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema
>

export const TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema = Type.Object(
  {
    direction: Type.Optional(
      Type.String({ description: 'The direction of the route, i.e. outbound or inbound.' }),
    ),
    directions: Type.Optional(Type.Array(Type.String())),
    id: Type.Optional(Type.String({ description: 'The Id of the route' })),
    lineIdentifier: Type.Optional(TflApiPresentationEntitiesIdentifierSchema),
    name: Type.Optional(Type.String({ description: 'Name such as "72"' })),
  },
  { ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.RouteOption' },
)

export type TflApiPresentationEntitiesJourneyPlannerRouteOption = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema
>

export const TflApiPresentationEntitiesJourneyPlannerLegSchema = Type.Object(
  {
    arrivalPoint: Type.Optional(TflApiPresentationEntitiesPointSchema),
    arrivalTime: Type.Optional(Type.String({ format: 'date-time' })),
    departurePoint: Type.Optional(TflApiPresentationEntitiesPointSchema),
    departureTime: Type.Optional(Type.String({ format: 'date-time' })),
    disruptions: Type.Optional(Type.Array(TflApiPresentationEntitiesDisruptionSchema)),
    distance: Type.Optional(Type.Number()),
    duration: Type.Optional(Type.Integer()),
    hasFixedLocations: Type.Optional(Type.Boolean({ readOnly: true })),
    instruction: Type.Optional(TflApiPresentationEntitiesInstructionSchema),
    interChangeDuration: Type.Optional(Type.String()),
    interChangePosition: Type.Optional(Type.String()),
    isDisrupted: Type.Optional(Type.Boolean({ readOnly: true })),
    mode: Type.Optional(TflApiPresentationEntitiesIdentifierSchema),
    obstacles: Type.Optional(Type.Array(TflApiPresentationEntitiesJourneyPlannerObstacleSchema)),
    path: Type.Optional(TflApiPresentationEntitiesJourneyPlannerPathSchema),
    plannedWorks: Type.Optional(
      Type.Array(TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema),
    ),
    routeOptions: Type.Optional(
      Type.Array(TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema),
    ),
    scheduledArrivalTime: Type.Optional(Type.String({ format: 'date-time' })),
    scheduledDepartureTime: Type.Optional(Type.String({ format: 'date-time' })),
    speed: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.Leg' },
)

export type TflApiPresentationEntitiesJourneyPlannerLeg = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerLegSchema
>

export const TflApiPresentationEntitiesJourneyPlannerJourneySchema = Type.Object(
  {
    arrivalDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    duration: Type.Optional(Type.Integer()),
    fare: Type.Optional(TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema),
    legs: Type.Optional(Type.Array(TflApiPresentationEntitiesJourneyPlannerLegSchema)),
    startDateTime: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.Journey',
    description: 'Object that represents an end to end journey (see schematic).',
  },
)

export type TflApiPresentationEntitiesJourneyPlannerJourney = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerJourneySchema
>

export const TflApiPresentationEntitiesValidityPeriodSchema = Type.Object(
  {
    fromDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the start date.' }),
    ),
    isNow: Type.Optional(
      Type.Boolean({ description: 'If true is a realtime status rather than planned or info' }),
    ),
    toDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the end date.' }),
    ),
  },
  {
    ref: 'Tfl.Api.Presentation.Entities.ValidityPeriod',
    description: 'Represents a period for which a planned works is valid.',
  },
)

export type TflApiPresentationEntitiesValidityPeriod = Static<
  typeof TflApiPresentationEntitiesValidityPeriodSchema
>

export const TflApiPresentationEntitiesLineStatusSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time' })),
    disruption: Type.Optional(TflApiPresentationEntitiesDisruptionSchema),
    id: Type.Optional(Type.Integer()),
    lineId: Type.Optional(Type.String()),
    modified: Type.Optional(Type.String({ format: 'date-time' })),
    reason: Type.Optional(Type.String()),
    statusSeverity: Type.Optional(Type.Integer()),
    statusSeverityDescription: Type.Optional(Type.String()),
    validityPeriods: Type.Optional(Type.Array(TflApiPresentationEntitiesValidityPeriodSchema)),
  },
  { ref: 'Tfl.Api.Presentation.Entities.LineStatus' },
)

export type TflApiPresentationEntitiesLineStatus = Static<
  typeof TflApiPresentationEntitiesLineStatusSchema
>

export const TflApiPresentationEntitiesMatchedRouteSchema = Type.Object(
  {
    destination: Type.Optional(
      Type.String({ description: 'The Id (NaPTAN code) or the Destination StopPoint' }),
    ),
    destinationName: Type.Optional(
      Type.String({ description: 'The name of the Destination StopPoint' }),
    ),
    direction: Type.Optional(Type.String({ description: 'Inbound or Outbound' })),
    name: Type.Optional(Type.String({ description: 'Name such as "72"' })),
    originationName: Type.Optional(
      Type.String({ description: 'The name of the Origin StopPoint' }),
    ),
    originator: Type.Optional(
      Type.String({ description: 'The Id (NaPTAN code) of the Origin StopPoint' }),
    ),
    routeCode: Type.Optional(Type.String({ description: 'The route code' })),
    serviceType: Type.Optional(Type.String({ description: 'Regular or Night' })),
    validFrom: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The DateTime that the Service containing this Route is valid from.',
      }),
    ),
    validTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The DateTime that the Service containing this Route is valid until.',
      }),
    ),
  },
  {
    ref: 'Tfl.Api.Presentation.Entities.MatchedRoute',
    description: 'Description of a Route used in Route search results.',
  },
)

export type TflApiPresentationEntitiesMatchedRoute = Static<
  typeof TflApiPresentationEntitiesMatchedRouteSchema
>

export const TflApiPresentationEntitiesLineServiceTypeInfoSchema = Type.Object(
  { name: Type.Optional(Type.String()), uri: Type.Optional(Type.String()) },
  { ref: 'Tfl.Api.Presentation.Entities.LineServiceTypeInfo' },
)

export type TflApiPresentationEntitiesLineServiceTypeInfo = Static<
  typeof TflApiPresentationEntitiesLineServiceTypeInfoSchema
>

export const TflApiPresentationEntitiesLineSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time' })),
    crowding: Type.Optional(TflApiPresentationEntitiesCrowdingSchema),
    disruptions: Type.Optional(Type.Array(TflApiPresentationEntitiesDisruptionSchema)),
    id: Type.Optional(Type.String()),
    lineStatuses: Type.Optional(Type.Array(TflApiPresentationEntitiesLineStatusSchema)),
    modeName: Type.Optional(Type.String()),
    modified: Type.Optional(Type.String({ format: 'date-time' })),
    name: Type.Optional(Type.String()),
    routeSections: Type.Optional(Type.Array(TflApiPresentationEntitiesMatchedRouteSchema)),
    serviceTypes: Type.Optional(Type.Array(TflApiPresentationEntitiesLineServiceTypeInfoSchema)),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Line' },
)

export type TflApiPresentationEntitiesLine = Static<typeof TflApiPresentationEntitiesLineSchema>

export const TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema = Type.Object(
  {
    date: Type.Optional(Type.String()),
    time: Type.Optional(Type.String()),
    timeIs: Type.Optional(Type.String()),
    uri: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.TimeAdjustment' },
)

export type TflApiPresentationEntitiesJourneyPlannerTimeAdjustment = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema
>

export const TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema = Type.Object(
  {
    earlier: Type.Optional(TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema),
    earliest: Type.Optional(TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema),
    later: Type.Optional(TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema),
    latest: Type.Optional(TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema),
  },
  { ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.TimeAdjustments' },
)

export type TflApiPresentationEntitiesJourneyPlannerTimeAdjustments = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema
>

export const TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema = Type.Object(
  {
    dateTime: Type.Optional(Type.String({ format: 'date-time' })),
    dateTimeType: Type.Optional(Type.Union([Type.Literal('Arriving'), Type.Literal('Departing')])),
    timeAdjustments: Type.Optional(TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema),
  },
  { ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.SearchCriteria' },
)

export type TflApiPresentationEntitiesJourneyPlannerSearchCriteria = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema
>

export const TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema = Type.Object(
  {
    cycleHireDockingStationData: Type.Optional(
      TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema,
    ),
    journeyVector: Type.Optional(TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema),
    journeys: Type.Optional(Type.Array(TflApiPresentationEntitiesJourneyPlannerJourneySchema)),
    lines: Type.Optional(Type.Array(TflApiPresentationEntitiesLineSchema)),
    recommendedMaxAgeMinutes: Type.Optional(Type.Integer()),
    searchCriteria: Type.Optional(TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema),
    stopMessages: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'Tfl.Api.Presentation.Entities.JourneyPlanner.ItineraryResult',
    description: 'A DTO representing a list of possible journeys.',
  },
)

export type TflApiPresentationEntitiesJourneyPlannerItineraryResult = Static<
  typeof TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema
>

export const TflApiPresentationEntitiesKnownJourneySchema = Type.Object(
  {
    hour: Type.Optional(Type.String()),
    intervalId: Type.Optional(Type.Integer()),
    minute: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.KnownJourney' },
)

export type TflApiPresentationEntitiesKnownJourney = Static<
  typeof TflApiPresentationEntitiesKnownJourneySchema
>

export const TflApiPresentationEntitiesLineRouteSectionSchema = Type.Object(
  {
    destination: Type.Optional(Type.String()),
    direction: Type.Optional(Type.String()),
    fromStation: Type.Optional(Type.String()),
    routeId: Type.Optional(Type.Integer()),
    serviceType: Type.Optional(Type.String()),
    toStation: Type.Optional(Type.String()),
    vehicleDestinationText: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.LineRouteSection' },
)

export type TflApiPresentationEntitiesLineRouteSection = Static<
  typeof TflApiPresentationEntitiesLineRouteSectionSchema
>

export const TflApiPresentationEntitiesLineSpecificServiceTypeSchema = Type.Object(
  {
    serviceType: Type.Optional(TflApiPresentationEntitiesLineServiceTypeInfoSchema),
    stopServesServiceType: Type.Optional(Type.Boolean()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.LineSpecificServiceType' },
)

export type TflApiPresentationEntitiesLineSpecificServiceType = Static<
  typeof TflApiPresentationEntitiesLineSpecificServiceTypeSchema
>

export const TflApiPresentationEntitiesLineServiceTypeSchema = Type.Object(
  {
    lineName: Type.Optional(Type.String()),
    lineSpecificServiceTypes: Type.Optional(
      Type.Array(TflApiPresentationEntitiesLineSpecificServiceTypeSchema),
    ),
  },
  { ref: 'Tfl.Api.Presentation.Entities.LineServiceType' },
)

export type TflApiPresentationEntitiesLineServiceType = Static<
  typeof TflApiPresentationEntitiesLineServiceTypeSchema
>

export const TflApiPresentationEntitiesMatchedRouteSectionsSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'Tfl.Api.Presentation.Entities.MatchedRouteSections' },
)

export type TflApiPresentationEntitiesMatchedRouteSections = Static<
  typeof TflApiPresentationEntitiesMatchedRouteSectionsSchema
>

export const TflApiPresentationEntitiesMatchedStopSchema = Type.Object(
  {
    accessibilitySummary: Type.Optional(Type.String()),
    direction: Type.Optional(Type.String()),
    hasDisruption: Type.Optional(Type.Boolean()),
    icsId: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lat: Type.Optional(Type.Number()),
    lines: Type.Optional(Type.Array(TflApiPresentationEntitiesIdentifierSchema)),
    lon: Type.Optional(Type.Number()),
    modes: Type.Optional(Type.Array(Type.String())),
    name: Type.Optional(Type.String()),
    parentId: Type.Optional(Type.String()),
    routeId: Type.Optional(Type.Integer()),
    stationId: Type.Optional(Type.String()),
    status: Type.Optional(Type.Boolean()),
    stopLetter: Type.Optional(Type.String()),
    stopType: Type.Optional(Type.String()),
    topMostParentId: Type.Optional(Type.String()),
    towards: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    zone: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.MatchedStop' },
)

export type TflApiPresentationEntitiesMatchedStop = Static<
  typeof TflApiPresentationEntitiesMatchedStopSchema
>

export const TflApiPresentationEntitiesModeSchema = Type.Object(
  {
    isFarePaying: Type.Optional(Type.Boolean()),
    isScheduledService: Type.Optional(Type.Boolean()),
    isTflService: Type.Optional(Type.Boolean()),
    modeName: Type.Optional(Type.String()),
    motType: Type.Optional(Type.String()),
    network: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Mode' },
)

export type TflApiPresentationEntitiesMode = Static<typeof TflApiPresentationEntitiesModeSchema>

export const TflApiPresentationEntitiesNetworkStatusSchema = Type.Object(
  {
    message: Type.Optional(Type.String()),
    operator: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    statusLevel: Type.Optional(Type.Integer()),
  },
  {
    ref: 'Tfl.Api.Presentation.Entities.NetworkStatus',
    description: 'Represent travel network status',
  },
)

export type TflApiPresentationEntitiesNetworkStatus = Static<
  typeof TflApiPresentationEntitiesNetworkStatusSchema
>

export const TflApiPresentationEntitiesOrderedRouteSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    naptanIds: Type.Optional(Type.Array(Type.String())),
    serviceType: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.OrderedRoute' },
)

export type TflApiPresentationEntitiesOrderedRoute = Static<
  typeof TflApiPresentationEntitiesOrderedRouteSchema
>

export const TflApiPresentationEntitiesServiceFrequencySchema = Type.Object(
  { highestFrequency: Type.Optional(Type.Number()), lowestFrequency: Type.Optional(Type.Number()) },
  { ref: 'Tfl.Api.Presentation.Entities.ServiceFrequency' },
)

export type TflApiPresentationEntitiesServiceFrequency = Static<
  typeof TflApiPresentationEntitiesServiceFrequencySchema
>

export const TflApiPresentationEntitiesTwentyFourHourClockTimeSchema = Type.Object(
  { hour: Type.Optional(Type.String()), minute: Type.Optional(Type.String()) },
  { ref: 'Tfl.Api.Presentation.Entities.TwentyFourHourClockTime' },
)

export type TflApiPresentationEntitiesTwentyFourHourClockTime = Static<
  typeof TflApiPresentationEntitiesTwentyFourHourClockTimeSchema
>

export const TflApiPresentationEntitiesPeriodSchema = Type.Object(
  {
    frequency: Type.Optional(TflApiPresentationEntitiesServiceFrequencySchema),
    fromTime: Type.Optional(TflApiPresentationEntitiesTwentyFourHourClockTimeSchema),
    toTime: Type.Optional(TflApiPresentationEntitiesTwentyFourHourClockTimeSchema),
    type: Type.Optional(
      Type.Union([
        Type.Literal('Normal'),
        Type.Literal('FrequencyHours'),
        Type.Literal('FrequencyMinutes'),
        Type.Literal('Unknown'),
      ]),
    ),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Period' },
)

export type TflApiPresentationEntitiesPeriod = Static<typeof TflApiPresentationEntitiesPeriodSchema>

export const TflApiPresentationEntitiesPlaceCategorySchema = Type.Object(
  {
    availableKeys: Type.Optional(Type.Array(Type.String())),
    category: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.PlaceCategory' },
)

export type TflApiPresentationEntitiesPlaceCategory = Static<
  typeof TflApiPresentationEntitiesPlaceCategorySchema
>

export const TflApiPresentationEntitiesPlacePolygonSchema = Type.Object(
  {
    commonName: Type.Optional(Type.String()),
    geoPoints: Type.Optional(Type.Array(TflApiCommonGeoPointSchema)),
  },
  { ref: 'Tfl.Api.Presentation.Entities.PlacePolygon' },
)

export type TflApiPresentationEntitiesPlacePolygon = Static<
  typeof TflApiPresentationEntitiesPlacePolygonSchema
>

export const TflApiPresentationEntitiesPredictionSchema = Type.Object(
  {
    bearing: Type.Optional(Type.String({ description: 'Bearing (between 0 to 359)' })),
    currentLocation: Type.Optional(
      Type.String({ description: 'The current location of the vehicle.' }),
    ),
    destinationName: Type.Optional(Type.String({ description: 'Name of the destination' })),
    destinationNaptanId: Type.Optional(
      Type.String({ description: "Naptan Identifier for the prediction's destination" }),
    ),
    direction: Type.Optional(
      Type.String({ description: 'Direction (unified to inbound/outbound)' }),
    ),
    expectedArrival: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The expected arrival time of the vehicle at the stop/station',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The identitier for the prediction' })),
    lineId: Type.Optional(Type.String({ description: 'Unique identifier for the Line' })),
    lineName: Type.Optional(Type.String({ description: 'Line Name' })),
    modeName: Type.Optional(
      Type.String({ description: 'The mode name of the station/line the prediction relates to' }),
    ),
    naptanId: Type.Optional(Type.String({ description: 'Identifier for the prediction' })),
    operationType: Type.Optional(
      Type.Integer({
        description:
          'The type of the operation (1: is new or has been updated, 2: should be deleted from any client cache)',
      }),
    ),
    platformName: Type.Optional(
      Type.String({ description: 'Platform name (for bus, this is the stop letter)' }),
    ),
    stationName: Type.Optional(Type.String({ description: 'Station name' })),
    timeToLive: Type.Optional(
      Type.String({ format: 'date-time', description: 'The expiry time for the prediction' }),
    ),
    timeToStation: Type.Optional(
      Type.Integer({ description: 'Prediction of the Time to station in seconds' }),
    ),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Timestamp for when the prediction was inserted/modified (source column drives what objects are broadcast on each iteration)',
      }),
    ),
    timing: Type.Optional(TflApiPresentationEntitiesPredictionTimingSchema),
    towards: Type.Optional(
      Type.String({
        description:
          'Routing information or other descriptive text about the path of the vehicle towards the destination',
      }),
    ),
    vehicleId: Type.Optional(
      Type.String({
        description:
          'The actual vehicle in transit (for train modes, the leading car of the rolling set)',
      }),
    ),
  },
  {
    ref: 'Tfl.Api.Presentation.Entities.Prediction',
    description: 'DTO to capture the prediction details',
  },
)

export type TflApiPresentationEntitiesPrediction = Static<
  typeof TflApiPresentationEntitiesPredictionSchema
>

export const TflApiPresentationEntitiesRedirectSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    longUrl: Type.Optional(Type.String()),
    shortUrl: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Redirect' },
)

export type TflApiPresentationEntitiesRedirect = Static<
  typeof TflApiPresentationEntitiesRedirectSchema
>

export const TflApiPresentationEntitiesRoadCorridorSchema = Type.Object(
  {
    bounds: Type.Optional(
      Type.String({
        description:
          'The Bounds of the Corridor, given by the south-east followed by the north-west co-ordinate\r\n            pair in geoJSON format e.g. "[[-1.241531,51.242151],[1.641223,53.765721]]"',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the Corridor e.g. "North Circular (A406)". This\r\n            may be identical to the Id.',
      }),
    ),
    envelope: Type.Optional(
      Type.String({
        description:
          'The Envelope of the Corridor, given by the corner co-ordinates of a rectangular (four-point) polygon\r\n            in geoJSON format e.g. "[[-1.241531,51.242151],[-1.241531,53.765721],[1.641223,53.765721],[1.641223,51.242151]]"',
      }),
    ),
    group: Type.Optional(
      Type.String({
        description:
          'The group name of the Corridor e.g. "Central London". Most corridors are not grouped, in which case this field can be null.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The Id of the Corridor e.g. "A406"' })),
    statusAggregationEndDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The end of the period over which status has been aggregated, or null if this is the current corridor status.',
      }),
    ),
    statusAggregationStartDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The start of the period over which status has been aggregated, or null if this is the current corridor status.',
      }),
    ),
    statusSeverity: Type.Optional(
      Type.String({ description: 'Standard multi-mode status severity code' }),
    ),
    statusSeverityDescription: Type.Optional(
      Type.String({
        description: 'Description of the status severity as applied to RoadCorridors',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'URL to retrieve this Corridor.' })),
  },
  { ref: 'Tfl.Api.Presentation.Entities.RoadCorridor' },
)

export type TflApiPresentationEntitiesRoadCorridor = Static<
  typeof TflApiPresentationEntitiesRoadCorridorSchema
>

export const TflApiPresentationEntitiesRoadDisruptionScheduleSchema = Type.Object(
  {
    endTime: Type.Optional(Type.String({ format: 'date-time' })),
    startTime: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Tfl.Api.Presentation.Entities.RoadDisruptionSchedule' },
)

export type TflApiPresentationEntitiesRoadDisruptionSchedule = Static<
  typeof TflApiPresentationEntitiesRoadDisruptionScheduleSchema
>

export const TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema = Type.Object(
  {
    endDate: Type.Optional(Type.String({ format: 'date-time' })),
    endTime: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    polygon: Type.Optional(SystemDataSpatialDbGeographySchema),
    roadDisruptionId: Type.Optional(Type.String()),
    startDate: Type.Optional(Type.String({ format: 'date-time' })),
    startTime: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.RoadDisruptionImpactArea' },
)

export type TflApiPresentationEntitiesRoadDisruptionImpactArea = Static<
  typeof TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema
>

export const TflApiPresentationEntitiesRoadDisruptionLineSchema = Type.Object(
  {
    endDate: Type.Optional(Type.String({ format: 'date-time' })),
    endTime: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    isDiversion: Type.Optional(Type.Boolean()),
    multiLineString: Type.Optional(SystemDataSpatialDbGeographySchema),
    roadDisruptionId: Type.Optional(Type.String()),
    startDate: Type.Optional(Type.String({ format: 'date-time' })),
    startTime: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.RoadDisruptionLine' },
)

export type TflApiPresentationEntitiesRoadDisruptionLine = Static<
  typeof TflApiPresentationEntitiesRoadDisruptionLineSchema
>

export const TflApiPresentationEntitiesRoadProjectSchema = Type.Object(
  {
    boroughsBenefited: Type.Optional(Type.Array(Type.String())),
    constructionEndDate: Type.Optional(Type.String({ format: 'date-time' })),
    constructionStartDate: Type.Optional(Type.String({ format: 'date-time' })),
    consultationEndDate: Type.Optional(Type.String({ format: 'date-time' })),
    consultationPageUrl: Type.Optional(Type.String()),
    consultationStartDate: Type.Optional(Type.String({ format: 'date-time' })),
    contactEmail: Type.Optional(Type.String()),
    contactName: Type.Optional(Type.String()),
    cycleSuperhighwayId: Type.Optional(Type.String()),
    externalPageUrl: Type.Optional(Type.String()),
    phase: Type.Optional(
      Type.Union([
        Type.Literal('Unscoped'),
        Type.Literal('Concept'),
        Type.Literal('ConsultationEnded'),
        Type.Literal('Consultation'),
        Type.Literal('Construction'),
        Type.Literal('Complete'),
      ]),
    ),
    projectDescription: Type.Optional(Type.String()),
    projectId: Type.Optional(Type.String()),
    projectName: Type.Optional(Type.String()),
    projectPageUrl: Type.Optional(Type.String()),
    projectSummaryPageUrl: Type.Optional(Type.String()),
    schemeName: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.RoadProject' },
)

export type TflApiPresentationEntitiesRoadProject = Static<
  typeof TflApiPresentationEntitiesRoadProjectSchema
>

export const TflApiPresentationEntitiesStreetSegmentSchema = Type.Object(
  {
    lineString: Type.Optional(
      Type.String({
        description:
          'geoJSON formatted LineString containing two latitude/longitude (WGS84) pairs that identify the start and end points of the street segment.',
      }),
    ),
    sourceSystemId: Type.Optional(
      Type.Integer({
        description: 'The ID from the source system of the disruption that this street belongs to.',
      }),
    ),
    sourceSystemKey: Type.Optional(
      Type.String({
        description: 'The key of the source system of the disruption that this street belongs to.',
      }),
    ),
    toid: Type.Optional(
      Type.String({
        description:
          'A 16 digit unique integer identifying a OS ITN (Ordnance Survey Integrated Transport Network) road link.',
      }),
    ),
  },
  { ref: 'Tfl.Api.Presentation.Entities.StreetSegment' },
)

export type TflApiPresentationEntitiesStreetSegment = Static<
  typeof TflApiPresentationEntitiesStreetSegmentSchema
>

export const TflApiPresentationEntitiesStreetSchema = Type.Object(
  {
    closure: Type.Optional(
      Type.String({
        description:
          'Type of road closure. Some example values:\r\n            Open = road is open, not blocked, not closed, not restricted. It maybe that the disruption has been moved out of the carriageway.\r\n            Partial Closure = road is partially blocked, closed or restricted. \r\n            Full Closure = road is fully blocked or closed.',
      }),
    ),
    directions: Type.Optional(
      Type.String({
        description:
          'The direction of the disruption on the street. Some example values:\r\n            All Directions\r\n            All Approaches\r\n            Clockwise\r\n            Anti-Clockwise\r\n            Northbound\r\n            Eastbound\r\n            Southbound\r\n            Westbound\r\n            Both Directions',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Street name' })),
    segments: Type.Optional(
      Type.Array(TflApiPresentationEntitiesStreetSegmentSchema, {
        description: 'Geographic description of the sections of this street that are affected.',
      }),
    ),
    sourceSystemId: Type.Optional(
      Type.Integer({
        description: 'The ID from the source system of the disruption that this street belongs to.',
      }),
    ),
    sourceSystemKey: Type.Optional(
      Type.String({
        description: 'The key of the source system of the disruption that this street belongs to.',
      }),
    ),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Street' },
)

export type TflApiPresentationEntitiesStreet = Static<typeof TflApiPresentationEntitiesStreetSchema>

export const TflApiPresentationEntitiesRoadDisruptionSchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({
        description: 'Describes the nature of disruption e.g. Traffic Incidents, Works',
      }),
    ),
    comments: Type.Optional(
      Type.String({
        description:
          'Full text of comments describing the disruption, including details of any road closures and diversions, where appropriate.',
      }),
    ),
    corridorIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The Ids of affected corridors, if any.' }),
    ),
    currentUpdate: Type.Optional(
      Type.String({
        description:
          'Text of the most recent update from the LSTCC on the state of the\r\n             disruption, including the current traffic impact and any advice to\r\n             road users.',
      }),
    ),
    currentUpdateDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time when the last CurrentUpdate description was recorded, \r\n            or null if no CurrentUpdate has been applied.',
      }),
    ),
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time on which the disruption ended. For planned disruptions, this date will have a valid value. For unplanned \r\n            disruptions in progress, this field will be omitted.',
      }),
    ),
    geography: Type.Optional(SystemDataSpatialDbGeographySchema),
    geometry: Type.Optional(SystemDataSpatialDbGeographySchema),
    hasClosures: Type.Optional(
      Type.Boolean({
        description:
          'True if any of the affected Streets have a "Full Closure" status, false otherwise. A RoadDisruption that has HasClosures is considered a \r\n            Severe or Serious disruption for severity filtering purposes.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique identifier for the road disruption' })),
    isProvisional: Type.Optional(
      Type.Boolean({
        description: 'True if the disruption is planned on a future date that is open to change',
      }),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time on which the disruption was last modified in the system. This information can reliably be used by a developer to quickly\r\n            compare two instances of the same disruption to determine if it has been changed.',
      }),
    ),
    levelOfInterest: Type.Optional(
      Type.String({
        description:
          'This describes the level of potential impact on traffic operations of the disruption. \r\n            High = e.g. a one-off disruption on a major or high profile route which will require a high level of operational attention \r\n            Medium = This is the default value \r\n            Low = e.g. a frequently occurring disruption which is well known',
      }),
    ),
    linkText: Type.Optional(Type.String({ description: 'The text of any associated link' })),
    linkUrl: Type.Optional(Type.String({ description: 'The url of any associated link' })),
    location: Type.Optional(
      Type.String({
        description:
          'Main road name / number (borough) or preset area name where the disruption is located. This might be useful for a map popup where space is limited.',
      }),
    ),
    ordinal: Type.Optional(
      Type.Integer({
        description:
          'An ordinal of the disruption based on severity, level of interest and corridor.',
      }),
    ),
    point: Type.Optional(
      Type.String({
        description:
          'Latitude and longitude (WGS84) of the centroid of the disruption, stored in a geoJSON-formatted string.',
      }),
    ),
    publishEndDate: Type.Optional(Type.String({ format: 'date-time' })),
    publishStartDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'TDM Additional properties' }),
    ),
    recurringSchedules: Type.Optional(
      Type.Array(TflApiPresentationEntitiesRoadDisruptionScheduleSchema),
    ),
    roadDisruptionImpactAreas: Type.Optional(
      Type.Array(TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema),
    ),
    roadDisruptionLines: Type.Optional(
      Type.Array(TflApiPresentationEntitiesRoadDisruptionLineSchema),
    ),
    roadProject: Type.Optional(TflApiPresentationEntitiesRoadProjectSchema),
    severity: Type.Optional(
      Type.String({ description: 'A description of the severity of the disruption.' }),
    ),
    startDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time which the disruption started. For a planned disruption (i.e. planned road works) this date will be in the future.\r\n            For unplanned disruptions, this will default to the date on which the disruption was first recorded, but may be adjusted by the operator.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'This describes the status of the disruption.  \r\n            Active = currently in progress \r\n            Active Long Term = currently in progress and long term\r\n            Scheduled = scheduled to start within the next 180 days\r\n            Recurring Works = planned maintenance works that follow a regular routine or pattern and whose next occurrence is to start within the next 180 days.\r\n            Recently Cleared = recently cleared in the last 24 hours\r\n            Note that the status of Scheduled or Recurring Works disruptions will change to Active when they start, and will change status again when they end.',
      }),
    ),
    streets: Type.Optional(
      Type.Array(TflApiPresentationEntitiesStreetSchema, {
        description: 'A collection of zero or more streets affected by the disruption.',
      }),
    ),
    subCategory: Type.Optional(
      Type.String({
        description:
          'Describes the sub-category of disruption e.g. Collapsed Manhole, Abnormal Load',
      }),
    ),
    timeFrame: Type.Optional(Type.String()),
    url: Type.Optional(Type.String({ description: 'URL to retrieve this road disruption' })),
  },
  { ref: 'Tfl.Api.Presentation.Entities.RoadDisruption' },
)

export type TflApiPresentationEntitiesRoadDisruption = Static<
  typeof TflApiPresentationEntitiesRoadDisruptionSchema
>

export const TflApiPresentationEntitiesRouteSearchMatchSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    lat: Type.Optional(Type.Number()),
    lineId: Type.Optional(Type.String()),
    lineName: Type.Optional(Type.String()),
    lineRouteSection: Type.Optional(Type.Array(TflApiPresentationEntitiesLineRouteSectionSchema)),
    lon: Type.Optional(Type.Number()),
    matchedRouteSections: Type.Optional(
      Type.Array(TflApiPresentationEntitiesMatchedRouteSectionsSchema),
    ),
    matchedStops: Type.Optional(Type.Array(TflApiPresentationEntitiesMatchedStopSchema)),
    mode: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.RouteSearchMatch' },
)

export type TflApiPresentationEntitiesRouteSearchMatch = Static<
  typeof TflApiPresentationEntitiesRouteSearchMatchSchema
>

export const TflApiPresentationEntitiesRouteSearchResponseSchema = Type.Object(
  {
    input: Type.Optional(Type.String()),
    searchMatches: Type.Optional(Type.Array(TflApiPresentationEntitiesRouteSearchMatchSchema)),
  },
  { ref: 'Tfl.Api.Presentation.Entities.RouteSearchResponse' },
)

export type TflApiPresentationEntitiesRouteSearchResponse = Static<
  typeof TflApiPresentationEntitiesRouteSearchResponseSchema
>

export const TflApiPresentationEntitiesStopPointSequenceSchema = Type.Object(
  {
    branchId: Type.Optional(Type.Integer({ description: 'The id of this branch.' })),
    direction: Type.Optional(Type.String()),
    lineId: Type.Optional(Type.String()),
    lineName: Type.Optional(Type.String()),
    nextBranchIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The ids of the next branch(es) in the sequence. Note that the next and previous branch id can be\r\n            identical in the case of a looped route e.g. the Circle line.',
      }),
    ),
    prevBranchIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The ids of the previous branch(es) in the sequence. Note that the next and previous branch id can be\r\n            identical in the case of a looped route e.g. the Circle line.',
      }),
    ),
    serviceType: Type.Optional(Type.Union([Type.Literal('Regular'), Type.Literal('Night')])),
    stopPoint: Type.Optional(Type.Array(TflApiPresentationEntitiesMatchedStopSchema)),
  },
  { ref: 'Tfl.Api.Presentation.Entities.StopPointSequence' },
)

export type TflApiPresentationEntitiesStopPointSequence = Static<
  typeof TflApiPresentationEntitiesStopPointSequenceSchema
>

export const TflApiPresentationEntitiesRouteSequenceSchema = Type.Object(
  {
    direction: Type.Optional(Type.String()),
    isOutboundOnly: Type.Optional(Type.Boolean()),
    lineId: Type.Optional(Type.String()),
    lineName: Type.Optional(Type.String()),
    lineStrings: Type.Optional(Type.Array(Type.String())),
    mode: Type.Optional(Type.String()),
    orderedLineRoutes: Type.Optional(Type.Array(TflApiPresentationEntitiesOrderedRouteSchema)),
    stations: Type.Optional(Type.Array(TflApiPresentationEntitiesMatchedStopSchema)),
    stopPointSequences: Type.Optional(
      Type.Array(TflApiPresentationEntitiesStopPointSequenceSchema),
    ),
  },
  { ref: 'Tfl.Api.Presentation.Entities.RouteSequence' },
)

export type TflApiPresentationEntitiesRouteSequence = Static<
  typeof TflApiPresentationEntitiesRouteSequenceSchema
>

export const TflApiPresentationEntitiesScheduleSchema = Type.Object(
  {
    firstJourney: Type.Optional(TflApiPresentationEntitiesKnownJourneySchema),
    knownJourneys: Type.Optional(Type.Array(TflApiPresentationEntitiesKnownJourneySchema)),
    lastJourney: Type.Optional(TflApiPresentationEntitiesKnownJourneySchema),
    name: Type.Optional(Type.String()),
    periods: Type.Optional(Type.Array(TflApiPresentationEntitiesPeriodSchema)),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Schedule' },
)

export type TflApiPresentationEntitiesSchedule = Static<
  typeof TflApiPresentationEntitiesScheduleSchema
>

export const TflApiPresentationEntitiesSearchMatchSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    lat: Type.Optional(Type.Number()),
    lon: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.SearchMatch' },
)

export type TflApiPresentationEntitiesSearchMatch = Static<
  typeof TflApiPresentationEntitiesSearchMatchSchema
>

export const TflApiPresentationEntitiesSearchResponseSchema = Type.Object(
  {
    from: Type.Optional(Type.Integer()),
    matches: Type.Optional(Type.Array(TflApiPresentationEntitiesSearchMatchSchema)),
    maxScore: Type.Optional(Type.Number()),
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    provider: Type.Optional(Type.String()),
    query: Type.Optional(Type.String()),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.SearchResponse' },
)

export type TflApiPresentationEntitiesSearchResponse = Static<
  typeof TflApiPresentationEntitiesSearchResponseSchema
>

export const TflApiPresentationEntitiesStationIntervalSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    intervals: Type.Optional(Type.Array(TflApiPresentationEntitiesIntervalSchema)),
  },
  { ref: 'Tfl.Api.Presentation.Entities.StationInterval' },
)

export type TflApiPresentationEntitiesStationInterval = Static<
  typeof TflApiPresentationEntitiesStationIntervalSchema
>

export const TflApiPresentationEntitiesStatusSeveritySchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    modeName: Type.Optional(Type.String()),
    severityLevel: Type.Optional(Type.Integer()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.StatusSeverity' },
)

export type TflApiPresentationEntitiesStatusSeverity = Static<
  typeof TflApiPresentationEntitiesStatusSeveritySchema
>

export const TflApiPresentationEntitiesStopPointCategorySchema = Type.Object(
  {
    availableKeys: Type.Optional(Type.Array(Type.String())),
    category: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.StopPointCategory' },
)

export type TflApiPresentationEntitiesStopPointCategory = Static<
  typeof TflApiPresentationEntitiesStopPointCategorySchema
>

export const TflApiPresentationEntitiesStopPointRouteSectionSchema = Type.Object(
  {
    destinationName: Type.Optional(Type.String()),
    direction: Type.Optional(Type.String()),
    isActive: Type.Optional(Type.Boolean()),
    lineId: Type.Optional(Type.String()),
    lineString: Type.Optional(Type.String()),
    mode: Type.Optional(Type.String()),
    naptanId: Type.Optional(Type.String()),
    routeSectionName: Type.Optional(Type.String()),
    serviceType: Type.Optional(Type.String()),
    validFrom: Type.Optional(Type.String({ format: 'date-time' })),
    validTo: Type.Optional(Type.String({ format: 'date-time' })),
    vehicleDestinationText: Type.Optional(Type.String()),
  },
  { ref: 'Tfl.Api.Presentation.Entities.StopPointRouteSection' },
)

export type TflApiPresentationEntitiesStopPointRouteSection = Static<
  typeof TflApiPresentationEntitiesStopPointRouteSectionSchema
>

export const TflApiPresentationEntitiesStopPointsResponseSchema = Type.Object(
  {
    centrePoint: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'The centre latitude/longitude of this list of StopPoints',
      }),
    ),
    page: Type.Optional(Type.Integer({ description: 'The index of this page' })),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'The maximum size of the page in this response i.e. the maximum number of StopPoints',
      }),
    ),
    stopPoints: Type.Optional(
      Type.Array(TflApiPresentationEntitiesStopPointSchema, {
        description: 'Collection of stop points',
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of StopPoints available across all pages' }),
    ),
  },
  {
    ref: 'Tfl.Api.Presentation.Entities.StopPointsResponse',
    description: 'A paged response containing StopPoints',
  },
)

export type TflApiPresentationEntitiesStopPointsResponse = Static<
  typeof TflApiPresentationEntitiesStopPointsResponseSchema
>

export const TflApiPresentationEntitiesTimetableRouteSchema = Type.Object(
  {
    schedules: Type.Optional(Type.Array(TflApiPresentationEntitiesScheduleSchema)),
    stationIntervals: Type.Optional(Type.Array(TflApiPresentationEntitiesStationIntervalSchema)),
  },
  { ref: 'Tfl.Api.Presentation.Entities.TimetableRoute' },
)

export type TflApiPresentationEntitiesTimetableRoute = Static<
  typeof TflApiPresentationEntitiesTimetableRouteSchema
>

export const TflApiPresentationEntitiesTimetableSchema = Type.Object(
  {
    departureStopId: Type.Optional(Type.String()),
    routes: Type.Optional(Type.Array(TflApiPresentationEntitiesTimetableRouteSchema)),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Timetable' },
)

export type TflApiPresentationEntitiesTimetable = Static<
  typeof TflApiPresentationEntitiesTimetableSchema
>

export const TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema = Type.Object(
  { description: Type.Optional(Type.String()), uri: Type.Optional(Type.String()) },
  { ref: 'Tfl.Api.Presentation.Entities.Timetables.DisambiguationOption' },
)

export type TflApiPresentationEntitiesTimetablesDisambiguationOption = Static<
  typeof TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema
>

export const TflApiPresentationEntitiesTimetablesDisambiguationSchema = Type.Object(
  {
    disambiguationOptions: Type.Optional(
      Type.Array(TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema),
    ),
  },
  { ref: 'Tfl.Api.Presentation.Entities.Timetables.Disambiguation' },
)

export type TflApiPresentationEntitiesTimetablesDisambiguation = Static<
  typeof TflApiPresentationEntitiesTimetablesDisambiguationSchema
>

export const TflApiPresentationEntitiesTimetableResponseSchema = Type.Object(
  {
    direction: Type.Optional(Type.String()),
    disambiguation: Type.Optional(TflApiPresentationEntitiesTimetablesDisambiguationSchema),
    lineId: Type.Optional(Type.String()),
    lineName: Type.Optional(Type.String()),
    pdfUrl: Type.Optional(Type.String()),
    stations: Type.Optional(Type.Array(TflApiPresentationEntitiesMatchedStopSchema)),
    statusErrorMessage: Type.Optional(Type.String()),
    stops: Type.Optional(Type.Array(TflApiPresentationEntitiesMatchedStopSchema)),
    timetable: Type.Optional(TflApiPresentationEntitiesTimetableSchema),
  },
  { ref: 'Tfl.Api.Presentation.Entities.TimetableResponse' },
)

export type TflApiPresentationEntitiesTimetableResponse = Static<
  typeof TflApiPresentationEntitiesTimetableResponseSchema
>

export const ApiKeySecurityScheme = {
  description: 'API Key Authentication',
  in: 'query',
  name: 'app_key',
  type: 'apiKey',
}
export const AppIdSecurityScheme = {
  description: 'Application ID',
  in: 'query',
  name: 'app_id',
  type: 'apiKey',
}
