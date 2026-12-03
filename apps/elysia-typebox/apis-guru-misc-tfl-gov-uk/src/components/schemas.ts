import { t } from 'elysia'

export const SystemDataSpatialDbGeographyWellKnownValueSchema = t.Object({
  coordinateSystemId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  wellKnownBinary: t.Optional(t.String({ format: 'byte' })),
  wellKnownText: t.Optional(t.String()),
})

export const SystemDataSpatialDbGeographySchema = t.Object({
  geography: t.Optional(SystemDataSpatialDbGeographyWellKnownValueSchema),
})

export const SystemObjectSchema = t.Object({})

export const TflApiCommonApiVersionInfoSchema = t.Object({
  assemblies: t.Optional(t.Array(t.String())),
  label: t.Optional(t.String()),
  timestamp: t.Optional(t.Date()),
  version: t.Optional(t.String()),
})

export const TflApiCommonDateRangeSchema = t.Object({
  endDate: t.Optional(t.Date()),
  startDate: t.Optional(t.Date()),
})

export const TflApiCommonDateRangeNullableSchema = t.Object({
  endDate: t.Optional(t.Date()),
  startDate: t.Optional(t.Date()),
})

export const TflApiCommonGeoPointSchema = t.Object({
  lat: t.Number({ format: 'double' }),
  lon: t.Number({ format: 'double' }),
})

export const TflApiCommonJourneyPlannerJpElevationSchema = t.Object({
  distance: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  endLat: t.Optional(t.Number({ format: 'double' })),
  endLon: t.Optional(t.Number({ format: 'double' })),
  gradient: t.Optional(t.Number({ format: 'double' })),
  heightFromPreviousPoint: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  startLat: t.Optional(t.Number({ format: 'double' })),
  startLon: t.Optional(t.Number({ format: 'double' })),
})

export const TflApiCommonPlaceGeoSchema = t.Object({
  lat: t.Optional(t.Number({ format: 'double' })),
  lon: t.Optional(t.Number({ format: 'double' })),
  neLat: t.Optional(t.Number({ format: 'double' })),
  neLon: t.Optional(t.Number({ format: 'double' })),
  swLat: t.Optional(t.Number({ format: 'double' })),
  swLon: t.Optional(t.Number({ format: 'double' })),
})

export const TflApiCommonPostcodeInputSchema = t.Object({
  postcode: t.Optional(
    t.String({
      pattern:
        '^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$',
    }),
  ),
})

export const TflApiPresentationEntitiesAccidentStatsCasualtySchema = t.Object({
  age: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ageBand: t.Optional(t.String()),
  class: t.Optional(t.String()),
  mode: t.Optional(t.String()),
  severity: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesAccidentStatsVehicleSchema = t.Object({
  type: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema = t.Object({
  borough: t.Optional(t.String()),
  casualties: t.Optional(t.Array(TflApiPresentationEntitiesAccidentStatsCasualtySchema)),
  date: t.Optional(t.Date()),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  lat: t.Optional(t.Number({ format: 'double' })),
  location: t.Optional(t.String()),
  lon: t.Optional(t.Number({ format: 'double' })),
  severity: t.Optional(t.String()),
  vehicles: t.Optional(t.Array(TflApiPresentationEntitiesAccidentStatsVehicleSchema)),
})

export const TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummarySchema = t.Object({
  accidents: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  borough: t.Optional(t.String()),
  year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const TflApiPresentationEntitiesActiveServiceTypeSchema = t.Object({
  mode: t.Optional(t.String()),
  serviceType: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesAdditionalPropertiesSchema = t.Object({
  category: t.Optional(t.String()),
  key: t.Optional(t.String()),
  modified: t.Optional(t.Date()),
  sourceSystemKey: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesPredictionTimingSchema = t.Object({
  countdownServerAdjustment: t.Optional(t.String()),
  insert: t.Optional(t.Date()),
  read: t.Optional(t.Date()),
  received: t.Optional(t.Date()),
  sent: t.Optional(t.Date()),
  source: t.Optional(t.Date()),
})

export const TflApiPresentationEntitiesArrivalDepartureSchema = t.Object(
  {
    cause: t.Optional(t.String({ description: 'Reason for cancellation or delay' })),
    departureStatus: t.Optional(
      t.UnionEnum(['OnTime', 'Delayed', 'Cancelled', 'NotStoppingAtStation'], {
        description: 'Status of departure',
        default: undefined,
      }),
    ),
    destinationName: t.Optional(t.String({ description: 'Name of the destination' })),
    destinationNaptanId: t.Optional(
      t.String({ description: "Naptan Identifier for the prediction's destination" }),
    ),
    estimatedTimeOfArrival: t.Optional(t.Date({ description: 'Estimated time of arrival' })),
    estimatedTimeOfDeparture: t.Optional(t.Date({ description: 'Estimated time of arrival' })),
    minutesAndSecondsToArrival: t.Optional(t.String({ description: 'Estimated time of arrival' })),
    minutesAndSecondsToDeparture: t.Optional(
      t.String({ description: 'Estimated time of arrival' }),
    ),
    naptanId: t.Optional(t.String({ description: 'Identifier for the prediction' })),
    platformName: t.Optional(
      t.String({ description: 'Platform name (for bus, this is the stop letter)' }),
    ),
    scheduledTimeOfArrival: t.Optional(t.Date({ description: 'Estimated time of arrival' })),
    scheduledTimeOfDeparture: t.Optional(t.Date({ description: 'Estimated time of arrival' })),
    stationName: t.Optional(t.String({ description: 'Station name' })),
    timing: t.Optional(TflApiPresentationEntitiesPredictionTimingSchema),
  },
  { description: 'DTO to capture the prediction details' },
)

export const TflApiPresentationEntitiesArrivalDepartureWithLineSchema = t.Object(
  {
    cause: t.Optional(t.String({ description: 'Reason for cancellation or delay' })),
    departureStatus: t.Optional(
      t.UnionEnum(['OnTime', 'Delayed', 'Cancelled', 'NotStoppingAtStation'], {
        description: 'Status of departure',
        default: undefined,
      }),
    ),
    destinationName: t.Optional(t.String({ description: 'Name of the destination' })),
    destinationNaptanId: t.Optional(
      t.String({ description: "Naptan Identifier for the prediction's destination" }),
    ),
    estimatedTimeOfArrival: t.Optional(t.Date({ description: 'Estimated time of arrival' })),
    estimatedTimeOfDeparture: t.Optional(t.Date({ description: 'Estimated time of arrival' })),
    lineId: t.Optional(t.String({ description: 'Train operating company name' })),
    lineName: t.Optional(t.String({ description: 'Train operating company code' })),
    minutesAndSecondsToArrival: t.Optional(t.String({ description: 'Estimated time of arrival' })),
    minutesAndSecondsToDeparture: t.Optional(
      t.String({ description: 'Estimated time of arrival' }),
    ),
    naptanId: t.Optional(t.String({ description: 'Identifier for the prediction' })),
    platformName: t.Optional(
      t.String({ description: 'Platform name (for bus, this is the stop letter)' }),
    ),
    scheduledTimeOfArrival: t.Optional(t.Date({ description: 'Estimated time of arrival' })),
    scheduledTimeOfDeparture: t.Optional(t.Date({ description: 'Estimated time of arrival' })),
    stationName: t.Optional(t.String({ description: 'Station name' })),
    timing: t.Optional(TflApiPresentationEntitiesPredictionTimingSchema),
  },
  { description: 'DTO to capture the prediction details' },
)

export const TflApiPresentationEntitiesBaySchema = t.Object({
  bayCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  bayType: t.Optional(t.String()),
  free: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  occupied: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const TflApiPresentationEntitiesBikePointOccupancySchema = t.Object(
  {
    bikesCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total bike counts',
      }),
    ),
    eBikesCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total ebikes count',
      }),
    ),
    emptyDocks: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Empty docks',
      }),
    ),
    id: t.Optional(t.String({ description: 'Id of the bike point such as BikePoints_1' })),
    name: t.Optional(t.String({ description: 'Name / Common name of the bike point' })),
    standardBikesCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total standard bikes count',
      }),
    ),
    totalDocks: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total docks available',
      }),
    ),
  },
  { description: 'Bike point occupancy' },
)

export const TflApiPresentationEntitiesCarParkOccupancySchema = t.Object({
  bays: t.Optional(t.Array(TflApiPresentationEntitiesBaySchema)),
  carParkDetailsUrl: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesChargeConnectorOccupancySchema = t.Object(
  {
    id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, description: '' }),
    ),
    sourceSystemPlaceId: t.Optional(t.String({ description: '' })),
    status: t.Optional(t.String({ description: '' })),
  },
  { description: '' },
)

export const TflApiPresentationEntitiesCoordinateSchema = t.Object({
  easting: t.Optional(t.Number({ format: 'double' })),
  latitude: t.Optional(t.Number({ format: 'double' })),
  longitude: t.Optional(t.Number({ format: 'double' })),
  northing: t.Optional(t.Number({ format: 'double' })),
  xCoord: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  yCoord: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const TflApiPresentationEntitiesPassengerFlowSchema = t.Object({
  timeSlice: t.Optional(
    t.String({
      description: 'Time in 24hr format with 15 minute intervals e.g. 0500-0515, 0515-0530 etc.',
    }),
  ),
  value: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Count of passenger flow towards a platform',
    }),
  ),
})

export const TflApiPresentationEntitiesTrainLoadingSchema = t.Object({
  direction: t.Optional(
    t.String({ description: 'Direction in regards to Journey Planner i.e. inbound or outbound' }),
  ),
  line: t.Optional(t.String({ description: 'The Line Name e.g. "Victoria"' })),
  lineDirection: t.Optional(
    t.String({ description: 'Direction of the Line e.g. NB, SB, WB etc.' }),
  ),
  naptanTo: t.Optional(t.String({ description: 'Naptan of the adjacent station' })),
  platformDirection: t.Optional(
    t.String({ description: 'Direction displayed on the platform e.g. NB, SB, WB etc.' }),
  ),
  timeSlice: t.Optional(
    t.String({
      description: 'Time in 24hr format with 15 minute intervals e.g. 0500-0515, 0515-0530 etc.',
    }),
  ),
  value: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Scale between 1-6, \r\n             1 = Very quiet, 2 = Quiet, 3 = Fairly busy, 4 = Busy, 5 = Very busy, 6 = Exceptionally busy',
    }),
  ),
})

export const TflApiPresentationEntitiesCrowdingSchema = t.Object({
  passengerFlows: t.Optional(
    t.Array(TflApiPresentationEntitiesPassengerFlowSchema, {
      description: 'Busiest times at a station (static information)',
    }),
  ),
  trainLoadings: t.Optional(
    t.Array(TflApiPresentationEntitiesTrainLoadingSchema, {
      description:
        'Train Loading on a scale 1-6, 1 being "Very quiet" and 6 being "Exceptionally busy" (static information)',
    }),
  ),
})

export const TflApiPresentationEntitiesCycleSuperhighwaySchema = t.Object(
  {
    geography: t.Optional(SystemDataSpatialDbGeographySchema),
    id: t.Optional(t.String({ description: 'The Id' })),
    label: t.Optional(t.String({ description: 'The long label to show on maps when zoomed in' })),
    labelShort: t.Optional(t.String({ description: 'The short label to show on maps' })),
    modified: t.Optional(t.Date({ description: 'When the data was last updated' })),
    routeType: t.Optional(
      t.UnionEnum(
        [
          'Unknown',
          'All',
          'Cycle Superhighways',
          'Quietways',
          'Cycleways',
          'Mini-Hollands',
          'Central London Grid',
          'Streetspace Route',
        ],
        {
          description: 'Type of cycle route e.g CycleSuperhighways, Quietways, MiniHollands etc',
          default: undefined,
        },
      ),
    ),
    segmented: t.Optional(t.Boolean({ description: 'True if the route is split into segments' })),
    status: t.Optional(
      t.UnionEnum(
        [
          'Unknown',
          'All',
          'Open',
          'In Progress',
          'Planned',
          'Planned - Subject to feasibility and consultation.',
          'Not Open',
        ],
        { description: 'Cycle route status i.e Proposed, Existing etc', default: undefined },
      ),
    ),
  },
  { description: '' },
)

export const TflApiPresentationEntitiesDisruptedPointSchema = t.Object({
  additionalInformation: t.Optional(t.String()),
  appearance: t.Optional(t.String()),
  atcoCode: t.Optional(t.String()),
  commonName: t.Optional(t.String()),
  description: t.Optional(t.String()),
  fromDate: t.Optional(t.Date()),
  mode: t.Optional(t.String()),
  stationAtcoCode: t.Optional(t.String()),
  toDate: t.Optional(t.Date()),
  type: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesPlaceSchema = t.Recursive((Self) =>
  t.Object({
    additionalProperties: t.Optional(
      t.Array(TflApiPresentationEntitiesAdditionalPropertiesSchema, {
        description: 'A bag of additional key/value pairs with extra information about this place.',
      }),
    ),
    children: t.Optional(t.Array(Self)),
    childrenUrls: t.Optional(t.Array(t.String())),
    commonName: t.Optional(t.String({ description: 'A human readable name.' })),
    distance: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The distance of the place from its search point, if this is the result\r\n            of a geographical search, otherwise zero.',
      }),
    ),
    id: t.Optional(t.String({ description: 'A unique identifier.' })),
    lat: t.Optional(t.Number({ format: 'double', description: 'WGS84 latitude of the location.' })),
    lon: t.Optional(
      t.Number({ format: 'double', description: 'WGS84 longitude of the location.' }),
    ),
    placeType: t.Optional(
      t.String({
        description: 'The type of Place. See /Place/Meta/placeTypes for possible values.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The unique location of this resource.' })),
  }),
)

export const TflApiPresentationEntitiesLineGroupSchema = t.Object({
  lineIdentifier: t.Optional(t.Array(t.String())),
  naptanIdReference: t.Optional(t.String()),
  stationAtcoCode: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesLineModeGroupSchema = t.Object({
  lineIdentifier: t.Optional(t.Array(t.String())),
  modeName: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesIdentifierSchema = t.Object({
  crowding: t.Optional(TflApiPresentationEntitiesCrowdingSchema),
  fullName: t.Optional(t.String()),
  id: t.Optional(t.String()),
  motType: t.Optional(t.String()),
  name: t.Optional(t.String()),
  network: t.Optional(t.String()),
  routeType: t.Optional(
    t.UnionEnum(
      [
        'Unknown',
        'All',
        'Cycle Superhighways',
        'Quietways',
        'Cycleways',
        'Mini-Hollands',
        'Central London Grid',
        'Streetspace Route',
      ],
      { default: undefined },
    ),
  ),
  status: t.Optional(
    t.UnionEnum(
      [
        'Unknown',
        'All',
        'Open',
        'In Progress',
        'Planned',
        'Planned - Subject to feasibility and consultation.',
        'Not Open',
      ],
      { default: undefined },
    ),
  ),
  type: t.Optional(t.String()),
  uri: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesStopPointSchema = t.Object({
  accessibilitySummary: t.Optional(t.String()),
  additionalProperties: t.Optional(
    t.Array(TflApiPresentationEntitiesAdditionalPropertiesSchema, {
      description: 'A bag of additional key/value pairs with extra information about this place.',
    }),
  ),
  children: t.Optional(t.Array(TflApiPresentationEntitiesPlaceSchema)),
  childrenUrls: t.Optional(t.Array(t.String())),
  commonName: t.Optional(t.String({ description: 'A human readable name.' })),
  distance: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The distance of the place from its search point, if this is the result\r\n            of a geographical search, otherwise zero.',
    }),
  ),
  fullName: t.Optional(t.String()),
  hubNaptanCode: t.Optional(t.String()),
  icsCode: t.Optional(t.String()),
  id: t.Optional(t.String({ description: 'A unique identifier.' })),
  indicator: t.Optional(t.String({ description: 'The indicator of the stop point e.g. "Stop K"' })),
  individualStopId: t.Optional(t.String()),
  lat: t.Optional(t.Number({ format: 'double', description: 'WGS84 latitude of the location.' })),
  lineGroup: t.Optional(t.Array(TflApiPresentationEntitiesLineGroupSchema)),
  lineModeGroups: t.Optional(t.Array(TflApiPresentationEntitiesLineModeGroupSchema)),
  lines: t.Optional(t.Array(TflApiPresentationEntitiesIdentifierSchema)),
  lon: t.Optional(t.Number({ format: 'double', description: 'WGS84 longitude of the location.' })),
  modes: t.Optional(t.Array(t.String())),
  naptanId: t.Optional(t.String()),
  naptanMode: t.Optional(t.String()),
  placeType: t.Optional(
    t.String({ description: 'The type of Place. See /Place/Meta/placeTypes for possible values.' }),
  ),
  platformName: t.Optional(t.String()),
  smsCode: t.Optional(t.String()),
  stationNaptan: t.Optional(t.String()),
  status: t.Optional(t.Boolean()),
  stopLetter: t.Optional(
    t.String({
      description: 'The stop letter, if it could be cleansed from the Indicator e.g. "K"',
    }),
  ),
  stopType: t.Optional(t.String()),
  url: t.Optional(t.String({ description: 'The unique location of this resource.' })),
})

export const TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema = t.Object({
  ordinal: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  stopPoint: t.Optional(TflApiPresentationEntitiesStopPointSchema),
})

export const TflApiPresentationEntitiesDisruptedRouteSchema = t.Object(
  {
    destinationName: t.Optional(t.String({ description: 'The name of the Destination StopPoint' })),
    direction: t.Optional(t.String({ description: 'Inbound or Outbound' })),
    id: t.Optional(t.String({ description: 'The Id of the route' })),
    isEntireRouteSection: t.Optional(
      t.Boolean({ description: 'Whether this represents the entire route section' }),
    ),
    lineId: t.Optional(t.String({ description: 'The Id of the Line' })),
    lineString: t.Optional(
      t.String({ description: "The co-ordinates of the route's path as a geoJSON lineString" }),
    ),
    name: t.Optional(t.String({ description: 'Name such as "72"' })),
    originationName: t.Optional(t.String({ description: 'The name of the Origin StopPoint' })),
    routeCode: t.Optional(t.String({ description: 'The route code' })),
    routeSectionNaptanEntrySequence: t.Optional(
      t.Array(TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema),
    ),
    validFrom: t.Optional(
      t.Date({ description: 'The DateTime that the Service containing this Route is valid from.' }),
    ),
    validTo: t.Optional(
      t.Date({
        description: 'The DateTime that the Service containing this Route is valid until.',
      }),
    ),
    via: t.Optional(TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema),
  },
  { description: 'keep old RouteSection name so as not to break contract' },
)

export const TflApiPresentationEntitiesDisruptionSchema = t.Object(
  {
    additionalInfo: t.Optional(
      t.String({ description: 'Gets or sets the additionaInfo of this disruption.' }),
    ),
    affectedRoutes: t.Optional(
      t.Array(TflApiPresentationEntitiesDisruptedRouteSchema, {
        description: 'Gets or sets the routes affected by this disruption',
      }),
    ),
    affectedStops: t.Optional(
      t.Array(TflApiPresentationEntitiesStopPointSchema, {
        description: 'Gets or sets the stops affected by this disruption',
      }),
    ),
    category: t.Optional(
      t.UnionEnum(
        ['Undefined', 'RealTime', 'PlannedWork', 'Information', 'Event', 'Crowding', 'StatusAlert'],
        { description: 'Gets or sets the category of this dispruption.', default: undefined },
      ),
    ),
    categoryDescription: t.Optional(
      t.String({ description: 'Gets or sets the description of the category.' }),
    ),
    closureText: t.Optional(t.String({ description: 'Text describing the closure type' })),
    created: t.Optional(
      t.Date({ description: 'Gets or sets the date/time when this disruption was created.' }),
    ),
    description: t.Optional(
      t.String({ description: 'Gets or sets the description of this disruption.' }),
    ),
    lastUpdate: t.Optional(
      t.Date({ description: 'Gets or sets the date/time when this disruption was last updated.' }),
    ),
    summary: t.Optional(t.String({ description: 'Gets or sets the summary of this disruption.' })),
    type: t.Optional(
      t.String({ description: 'Gets or sets the disruption type of this dispruption.' }),
    ),
  },
  { description: 'Represents a disruption to a route within the transport network.' },
)

export const TflApiPresentationEntitiesFaresFareSchema = t.Object({
  cap: t.Optional(t.Number({ format: 'double' })),
  cost: t.Optional(t.String()),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  mode: t.Optional(t.String()),
  passengerType: t.Optional(t.String()),
  ticketTime: t.Optional(t.String()),
  ticketType: t.Optional(t.String()),
  validFrom: t.Optional(t.Date()),
  validUntil: t.Optional(t.Date()),
  zone: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesMessageSchema = t.Object({
  bulletOrder: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  header: t.Optional(t.Boolean()),
  linkText: t.Optional(t.String()),
  messageText: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesFaresFareBoundsSchema = t.Object({
  description: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
  displayOrder: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  from: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  isPopularFare: t.Optional(t.Boolean()),
  isPopularTravelCard: t.Optional(t.Boolean()),
  isTour: t.Optional(t.Boolean()),
  messages: t.Optional(t.Array(TflApiPresentationEntitiesMessageSchema)),
  operator: t.Optional(t.String()),
  routeCode: t.Optional(t.String()),
  to: t.Optional(t.String()),
  via: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesFaresTicketTimeSchema = t.Object({
  description: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesFaresTicketTypeSchema = t.Object({
  description: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesFaresTicketSchema = t.Object({
  cost: t.Optional(t.String()),
  description: t.Optional(t.String()),
  displayOrder: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  messages: t.Optional(t.Array(TflApiPresentationEntitiesMessageSchema)),
  mode: t.Optional(t.String()),
  passengerType: t.Optional(t.String()),
  ticketTime: t.Optional(TflApiPresentationEntitiesFaresTicketTimeSchema),
  ticketType: t.Optional(TflApiPresentationEntitiesFaresTicketTypeSchema),
})

export const TflApiPresentationEntitiesFaresFareDetailsSchema = t.Object({
  boundsId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  contactlessPAYGOnlyFare: t.Optional(t.Boolean()),
  displayName: t.Optional(t.String()),
  displayOrder: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  endDate: t.Optional(t.Date()),
  from: t.Optional(t.String()),
  fromStation: t.Optional(t.String()),
  isTour: t.Optional(t.Boolean()),
  messages: t.Optional(t.Array(TflApiPresentationEntitiesMessageSchema)),
  mode: t.Optional(t.String()),
  operator: t.Optional(t.String()),
  passengerType: t.Optional(t.String()),
  routeCode: t.Optional(t.String()),
  routeDescription: t.Optional(t.String()),
  specialFare: t.Optional(t.Boolean()),
  startDate: t.Optional(t.Date()),
  throughFare: t.Optional(t.Boolean()),
  ticketsAvailable: t.Optional(t.Array(TflApiPresentationEntitiesFaresTicketSchema)),
  to: t.Optional(t.String()),
  toStation: t.Optional(t.String()),
  validatorInformation: t.Optional(t.String()),
  via: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesFaresFareStationSchema = t.Object({
  atcoCode: t.Optional(t.String()),
  commonName: t.Optional(t.String()),
  fareCategory: t.Optional(
    t.UnionEnum(['Cash', 'Oyster', 'Contactless', 'ContactlessOnly', 'All'], {
      default: undefined,
    }),
  ),
})

export const TflApiPresentationEntitiesFaresFaresModeSchema = t.Object({
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  name: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesFaresFaresPeriodSchema = t.Object({
  endDate: t.Optional(t.Date()),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  isFuture: t.Optional(t.Boolean()),
  startDate: t.Optional(t.Date()),
  viewableDate: t.Optional(t.Date()),
})

export const TflApiPresentationEntitiesFaresJourneySchema = t.Object({
  fromStation: t.Optional(TflApiPresentationEntitiesFaresFareStationSchema),
  toStation: t.Optional(TflApiPresentationEntitiesFaresFareStationSchema),
})

export const TflApiPresentationEntitiesFaresFaresSectionSchema = t.Object({
  header: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  journey: t.Optional(TflApiPresentationEntitiesFaresJourneySchema),
  messages: t.Optional(t.Array(TflApiPresentationEntitiesMessageSchema)),
  rows: t.Optional(t.Array(TflApiPresentationEntitiesFaresFareDetailsSchema)),
})

export const TflApiPresentationEntitiesFaresPassengerTypeSchema = t.Object({
  description: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
  displayOrder: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  type: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesFaresRecommendationSchema = t.Object({
  cost: t.Optional(t.String()),
  discountCard: t.Optional(t.String()),
  fareType: t.Optional(t.String()),
  gettingYourTicket: t.Optional(t.Array(TflApiPresentationEntitiesMessageSchema)),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  keyFeatures: t.Optional(t.Array(TflApiPresentationEntitiesMessageSchema)),
  notes: t.Optional(t.Array(TflApiPresentationEntitiesMessageSchema)),
  priceComparison: t.Optional(t.String()),
  priceDescription: t.Optional(t.String()),
  product: t.Optional(t.String()),
  productType: t.Optional(t.String()),
  rank: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  recommendedTopUp: t.Optional(t.String()),
  rule: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  singleFare: t.Optional(t.Number({ format: 'double' })),
  ticketTime: t.Optional(t.String()),
  ticketType: t.Optional(t.String()),
  zones: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesFaresRecommendationResponseSchema = t.Object({
  recommendations: t.Optional(t.Array(TflApiPresentationEntitiesFaresRecommendationSchema)),
})

export const TflApiPresentationEntitiesGeoCodeSearchMatchSchema = t.Object({
  address: t.Optional(
    t.String({
      description:
        "A string describing the formatted address of the place. Adds additional context to the place's Name.",
    }),
  ),
  id: t.Optional(t.String()),
  lat: t.Optional(t.Number({ format: 'double' })),
  lon: t.Optional(t.Number({ format: 'double' })),
  name: t.Optional(t.String()),
  types: t.Optional(
    t.Array(t.String(), { description: 'The type of the place e.g. "street_address"' }),
  ),
  url: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesPathAttributeSchema = t.Object({
  name: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesInstructionStepSchema = t.Object({
  cumulativeDistance: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  cumulativeTravelTime: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  description: t.Optional(t.String()),
  descriptionHeading: t.Optional(t.String()),
  distance: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  latitude: t.Optional(t.Number({ format: 'double' })),
  longitude: t.Optional(t.Number({ format: 'double' })),
  pathAttribute: t.Optional(TflApiPresentationEntitiesPathAttributeSchema),
  skyDirection: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  skyDirectionDescription: t.Optional(
    t.UnionEnum(
      ['North', 'NorthEast', 'East', 'SouthEast', 'South', 'SouthWest', 'West', 'NorthWest'],
      { default: undefined },
    ),
  ),
  streetName: t.Optional(t.String()),
  trackType: t.Optional(
    t.UnionEnum(
      [
        'CycleSuperHighway',
        'CanalTowpath',
        'QuietRoad',
        'ProvisionForCyclists',
        'BusyRoads',
        'None',
        'PushBike',
        'Quietway',
      ],
      { default: undefined },
    ),
  ),
  turnDirection: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesInstructionSchema = t.Object({
  detailed: t.Optional(t.String()),
  steps: t.Optional(t.Array(TflApiPresentationEntitiesInstructionStepSchema)),
  summary: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesIntervalSchema = t.Object({
  stopId: t.Optional(t.String()),
  timeToArrival: t.Optional(t.Number({ format: 'double' })),
})

export const TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema = t.Object({
  busRouteId: t.Optional(t.String()),
  hostDeviceType: t.Optional(t.String()),
  modeType: t.Optional(t.String()),
  nationalLocationCode: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  tapTimestamp: t.Optional(t.Date()),
  validationType: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesJourneyPlannerFareTapSchema = t.Object({
  atcoCode: t.Optional(t.String()),
  tapDetails: t.Optional(TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema),
})

export const TflApiPresentationEntitiesJourneyPlannerFareSchema = t.Object({
  chargeLevel: t.Optional(t.String()),
  chargeProfileName: t.Optional(t.String()),
  cost: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  highZone: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  isHopperFare: t.Optional(t.Boolean()),
  lowZone: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  offPeak: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  peak: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  taps: t.Optional(t.Array(TflApiPresentationEntitiesJourneyPlannerFareTapSchema)),
})

export const TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema = t.Object({
  text: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema =
  t.Object({
    destinationId: t.Optional(t.String()),
    destinationNumberOfBikes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    destinationNumberOfEmptySlots: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    originId: t.Optional(t.String()),
    originNumberOfBikes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    originNumberOfEmptySlots: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  })

export const TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema = t.Object({
  from: t.Optional(t.String()),
  to: t.Optional(t.String()),
  uri: t.Optional(t.String()),
  via: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema = t.Object({
  caveats: t.Optional(t.Array(TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema)),
  fares: t.Optional(t.Array(TflApiPresentationEntitiesJourneyPlannerFareSchema)),
  totalCost: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const TflApiPresentationEntitiesPointSchema = t.Object(
  {
    lat: t.Optional(t.Number({ format: 'double', description: 'WGS84 latitude of the location.' })),
    lon: t.Optional(
      t.Number({ format: 'double', description: 'WGS84 longitude of the location.' }),
    ),
  },
  {
    description:
      'Represents a point located at a latitude and longitude using the WGS84 co-ordinate system.',
  },
)

export const TflApiPresentationEntitiesJourneyPlannerObstacleSchema = t.Object({
  incline: t.Optional(t.String()),
  position: t.Optional(t.String()),
  stopId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  type: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesJourneyPlannerPathSchema = t.Object({
  elevation: t.Optional(t.Array(TflApiCommonJourneyPlannerJpElevationSchema)),
  lineString: t.Optional(t.String()),
  stopPoints: t.Optional(t.Array(TflApiPresentationEntitiesIdentifierSchema)),
})

export const TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema = t.Object({
  createdDateTime: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  lastUpdateDateTime: t.Optional(t.Date()),
})

export const TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema = t.Object({
  direction: t.Optional(
    t.String({ description: 'The direction of the route, i.e. outbound or inbound.' }),
  ),
  directions: t.Optional(t.Array(t.String())),
  id: t.Optional(t.String({ description: 'The Id of the route' })),
  lineIdentifier: t.Optional(TflApiPresentationEntitiesIdentifierSchema),
  name: t.Optional(t.String({ description: 'Name such as "72"' })),
})

export const TflApiPresentationEntitiesJourneyPlannerLegSchema = t.Object({
  arrivalPoint: t.Optional(TflApiPresentationEntitiesPointSchema),
  arrivalTime: t.Optional(t.Date()),
  departurePoint: t.Optional(TflApiPresentationEntitiesPointSchema),
  departureTime: t.Optional(t.Date()),
  disruptions: t.Optional(t.Array(TflApiPresentationEntitiesDisruptionSchema)),
  distance: t.Optional(t.Number({ format: 'double' })),
  duration: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  hasFixedLocations: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  instruction: t.Optional(TflApiPresentationEntitiesInstructionSchema),
  interChangeDuration: t.Optional(t.String()),
  interChangePosition: t.Optional(t.String()),
  isDisrupted: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  mode: t.Optional(TflApiPresentationEntitiesIdentifierSchema),
  obstacles: t.Optional(t.Array(TflApiPresentationEntitiesJourneyPlannerObstacleSchema)),
  path: t.Optional(TflApiPresentationEntitiesJourneyPlannerPathSchema),
  plannedWorks: t.Optional(t.Array(TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema)),
  routeOptions: t.Optional(t.Array(TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema)),
  scheduledArrivalTime: t.Optional(t.Date()),
  scheduledDepartureTime: t.Optional(t.Date()),
  speed: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesJourneyPlannerJourneySchema = t.Object(
  {
    arrivalDateTime: t.Optional(t.Date()),
    duration: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    fare: t.Optional(TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema),
    legs: t.Optional(t.Array(TflApiPresentationEntitiesJourneyPlannerLegSchema)),
    startDateTime: t.Optional(t.Date()),
  },
  { description: 'Object that represents an end to end journey (see schematic).' },
)

export const TflApiPresentationEntitiesValidityPeriodSchema = t.Object(
  {
    fromDate: t.Optional(t.Date({ description: 'Gets or sets the start date.' })),
    isNow: t.Optional(
      t.Boolean({ description: 'If true is a realtime status rather than planned or info' }),
    ),
    toDate: t.Optional(t.Date({ description: 'Gets or sets the end date.' })),
  },
  { description: 'Represents a period for which a planned works is valid.' },
)

export const TflApiPresentationEntitiesLineStatusSchema = t.Object({
  created: t.Optional(t.Date()),
  disruption: t.Optional(TflApiPresentationEntitiesDisruptionSchema),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  lineId: t.Optional(t.String()),
  modified: t.Optional(t.Date()),
  reason: t.Optional(t.String()),
  statusSeverity: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  statusSeverityDescription: t.Optional(t.String()),
  validityPeriods: t.Optional(t.Array(TflApiPresentationEntitiesValidityPeriodSchema)),
})

export const TflApiPresentationEntitiesMatchedRouteSchema = t.Object(
  {
    destination: t.Optional(
      t.String({ description: 'The Id (NaPTAN code) or the Destination StopPoint' }),
    ),
    destinationName: t.Optional(t.String({ description: 'The name of the Destination StopPoint' })),
    direction: t.Optional(t.String({ description: 'Inbound or Outbound' })),
    name: t.Optional(t.String({ description: 'Name such as "72"' })),
    originationName: t.Optional(t.String({ description: 'The name of the Origin StopPoint' })),
    originator: t.Optional(
      t.String({ description: 'The Id (NaPTAN code) of the Origin StopPoint' }),
    ),
    routeCode: t.Optional(t.String({ description: 'The route code' })),
    serviceType: t.Optional(t.String({ description: 'Regular or Night' })),
    validFrom: t.Optional(
      t.Date({ description: 'The DateTime that the Service containing this Route is valid from.' }),
    ),
    validTo: t.Optional(
      t.Date({
        description: 'The DateTime that the Service containing this Route is valid until.',
      }),
    ),
  },
  { description: 'Description of a Route used in Route search results.' },
)

export const TflApiPresentationEntitiesLineServiceTypeInfoSchema = t.Object({
  name: t.Optional(t.String()),
  uri: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesLineSchema = t.Object({
  created: t.Optional(t.Date()),
  crowding: t.Optional(TflApiPresentationEntitiesCrowdingSchema),
  disruptions: t.Optional(t.Array(TflApiPresentationEntitiesDisruptionSchema)),
  id: t.Optional(t.String()),
  lineStatuses: t.Optional(t.Array(TflApiPresentationEntitiesLineStatusSchema)),
  modeName: t.Optional(t.String()),
  modified: t.Optional(t.Date()),
  name: t.Optional(t.String()),
  routeSections: t.Optional(t.Array(TflApiPresentationEntitiesMatchedRouteSchema)),
  serviceTypes: t.Optional(t.Array(TflApiPresentationEntitiesLineServiceTypeInfoSchema)),
})

export const TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema = t.Object({
  date: t.Optional(t.String()),
  time: t.Optional(t.String()),
  timeIs: t.Optional(t.String()),
  uri: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema = t.Object({
  earlier: t.Optional(TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema),
  earliest: t.Optional(TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema),
  later: t.Optional(TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema),
  latest: t.Optional(TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema),
})

export const TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema = t.Object({
  dateTime: t.Optional(t.Date()),
  dateTimeType: t.Optional(t.UnionEnum(['Arriving', 'Departing'], { default: undefined })),
  timeAdjustments: t.Optional(TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema),
})

export const TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema = t.Object(
  {
    cycleHireDockingStationData: t.Optional(
      TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema,
    ),
    journeyVector: t.Optional(TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema),
    journeys: t.Optional(t.Array(TflApiPresentationEntitiesJourneyPlannerJourneySchema)),
    lines: t.Optional(t.Array(TflApiPresentationEntitiesLineSchema)),
    recommendedMaxAgeMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    searchCriteria: t.Optional(TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema),
    stopMessages: t.Optional(t.Array(t.String())),
  },
  { description: 'A DTO representing a list of possible journeys.' },
)

export const TflApiPresentationEntitiesKnownJourneySchema = t.Object({
  hour: t.Optional(t.String()),
  intervalId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  minute: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesLineRouteSectionSchema = t.Object({
  destination: t.Optional(t.String()),
  direction: t.Optional(t.String()),
  fromStation: t.Optional(t.String()),
  routeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  serviceType: t.Optional(t.String()),
  toStation: t.Optional(t.String()),
  vehicleDestinationText: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesLineSpecificServiceTypeSchema = t.Object({
  serviceType: t.Optional(TflApiPresentationEntitiesLineServiceTypeInfoSchema),
  stopServesServiceType: t.Optional(t.Boolean()),
})

export const TflApiPresentationEntitiesLineServiceTypeSchema = t.Object({
  lineName: t.Optional(t.String()),
  lineSpecificServiceTypes: t.Optional(
    t.Array(TflApiPresentationEntitiesLineSpecificServiceTypeSchema),
  ),
})

export const TflApiPresentationEntitiesMatchedRouteSectionsSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const TflApiPresentationEntitiesMatchedStopSchema = t.Object({
  accessibilitySummary: t.Optional(t.String()),
  direction: t.Optional(t.String()),
  hasDisruption: t.Optional(t.Boolean()),
  icsId: t.Optional(t.String()),
  id: t.Optional(t.String()),
  lat: t.Optional(t.Number({ format: 'double' })),
  lines: t.Optional(t.Array(TflApiPresentationEntitiesIdentifierSchema)),
  lon: t.Optional(t.Number({ format: 'double' })),
  modes: t.Optional(t.Array(t.String())),
  name: t.Optional(t.String()),
  parentId: t.Optional(t.String()),
  routeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  stationId: t.Optional(t.String()),
  status: t.Optional(t.Boolean()),
  stopLetter: t.Optional(t.String()),
  stopType: t.Optional(t.String()),
  topMostParentId: t.Optional(t.String()),
  towards: t.Optional(t.String()),
  url: t.Optional(t.String()),
  zone: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesModeSchema = t.Object({
  isFarePaying: t.Optional(t.Boolean()),
  isScheduledService: t.Optional(t.Boolean()),
  isTflService: t.Optional(t.Boolean()),
  modeName: t.Optional(t.String()),
  motType: t.Optional(t.String()),
  network: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesNetworkStatusSchema = t.Object(
  {
    message: t.Optional(t.String()),
    operator: t.Optional(t.String()),
    status: t.Optional(t.String()),
    statusLevel: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { description: 'Represent travel network status' },
)

export const TflApiPresentationEntitiesOrderedRouteSchema = t.Object({
  name: t.Optional(t.String()),
  naptanIds: t.Optional(t.Array(t.String())),
  serviceType: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesServiceFrequencySchema = t.Object({
  highestFrequency: t.Optional(t.Number({ format: 'double' })),
  lowestFrequency: t.Optional(t.Number({ format: 'double' })),
})

export const TflApiPresentationEntitiesTwentyFourHourClockTimeSchema = t.Object({
  hour: t.Optional(t.String()),
  minute: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesPeriodSchema = t.Object({
  frequency: t.Optional(TflApiPresentationEntitiesServiceFrequencySchema),
  fromTime: t.Optional(TflApiPresentationEntitiesTwentyFourHourClockTimeSchema),
  toTime: t.Optional(TflApiPresentationEntitiesTwentyFourHourClockTimeSchema),
  type: t.Optional(
    t.UnionEnum(['Normal', 'FrequencyHours', 'FrequencyMinutes', 'Unknown'], {
      default: undefined,
    }),
  ),
})

export const TflApiPresentationEntitiesPlaceCategorySchema = t.Object({
  availableKeys: t.Optional(t.Array(t.String())),
  category: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesPlacePolygonSchema = t.Object({
  commonName: t.Optional(t.String()),
  geoPoints: t.Optional(t.Array(TflApiCommonGeoPointSchema)),
})

export const TflApiPresentationEntitiesPredictionSchema = t.Object(
  {
    bearing: t.Optional(t.String({ description: 'Bearing (between 0 to 359)' })),
    currentLocation: t.Optional(t.String({ description: 'The current location of the vehicle.' })),
    destinationName: t.Optional(t.String({ description: 'Name of the destination' })),
    destinationNaptanId: t.Optional(
      t.String({ description: "Naptan Identifier for the prediction's destination" }),
    ),
    direction: t.Optional(t.String({ description: 'Direction (unified to inbound/outbound)' })),
    expectedArrival: t.Optional(
      t.Date({ description: 'The expected arrival time of the vehicle at the stop/station' }),
    ),
    id: t.Optional(t.String({ description: 'The identitier for the prediction' })),
    lineId: t.Optional(t.String({ description: 'Unique identifier for the Line' })),
    lineName: t.Optional(t.String({ description: 'Line Name' })),
    modeName: t.Optional(
      t.String({ description: 'The mode name of the station/line the prediction relates to' }),
    ),
    naptanId: t.Optional(t.String({ description: 'Identifier for the prediction' })),
    operationType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The type of the operation (1: is new or has been updated, 2: should be deleted from any client cache)',
      }),
    ),
    platformName: t.Optional(
      t.String({ description: 'Platform name (for bus, this is the stop letter)' }),
    ),
    stationName: t.Optional(t.String({ description: 'Station name' })),
    timeToLive: t.Optional(t.Date({ description: 'The expiry time for the prediction' })),
    timeToStation: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Prediction of the Time to station in seconds',
      }),
    ),
    timestamp: t.Optional(
      t.Date({
        description:
          'Timestamp for when the prediction was inserted/modified (source column drives what objects are broadcast on each iteration)',
      }),
    ),
    timing: t.Optional(TflApiPresentationEntitiesPredictionTimingSchema),
    towards: t.Optional(
      t.String({
        description:
          'Routing information or other descriptive text about the path of the vehicle towards the destination',
      }),
    ),
    vehicleId: t.Optional(
      t.String({
        description:
          'The actual vehicle in transit (for train modes, the leading car of the rolling set)',
      }),
    ),
  },
  { description: 'DTO to capture the prediction details' },
)

export const TflApiPresentationEntitiesRedirectSchema = t.Object({
  active: t.Optional(t.Boolean()),
  longUrl: t.Optional(t.String()),
  shortUrl: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesRoadCorridorSchema = t.Object({
  bounds: t.Optional(
    t.String({
      description:
        'The Bounds of the Corridor, given by the south-east followed by the north-west co-ordinate\r\n            pair in geoJSON format e.g. "[[-1.241531,51.242151],[1.641223,53.765721]]"',
    }),
  ),
  displayName: t.Optional(
    t.String({
      description:
        'The display name of the Corridor e.g. "North Circular (A406)". This\r\n            may be identical to the Id.',
    }),
  ),
  envelope: t.Optional(
    t.String({
      description:
        'The Envelope of the Corridor, given by the corner co-ordinates of a rectangular (four-point) polygon\r\n            in geoJSON format e.g. "[[-1.241531,51.242151],[-1.241531,53.765721],[1.641223,53.765721],[1.641223,51.242151]]"',
    }),
  ),
  group: t.Optional(
    t.String({
      description:
        'The group name of the Corridor e.g. "Central London". Most corridors are not grouped, in which case this field can be null.',
    }),
  ),
  id: t.Optional(t.String({ description: 'The Id of the Corridor e.g. "A406"' })),
  statusAggregationEndDate: t.Optional(
    t.Date({
      description:
        'The end of the period over which status has been aggregated, or null if this is the current corridor status.',
    }),
  ),
  statusAggregationStartDate: t.Optional(
    t.Date({
      description:
        'The start of the period over which status has been aggregated, or null if this is the current corridor status.',
    }),
  ),
  statusSeverity: t.Optional(t.String({ description: 'Standard multi-mode status severity code' })),
  statusSeverityDescription: t.Optional(
    t.String({ description: 'Description of the status severity as applied to RoadCorridors' }),
  ),
  url: t.Optional(t.String({ description: 'URL to retrieve this Corridor.' })),
})

export const TflApiPresentationEntitiesRoadDisruptionScheduleSchema = t.Object({
  endTime: t.Optional(t.Date()),
  startTime: t.Optional(t.Date()),
})

export const TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema = t.Object({
  endDate: t.Optional(t.Date()),
  endTime: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  polygon: t.Optional(SystemDataSpatialDbGeographySchema),
  roadDisruptionId: t.Optional(t.String()),
  startDate: t.Optional(t.Date()),
  startTime: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesRoadDisruptionLineSchema = t.Object({
  endDate: t.Optional(t.Date()),
  endTime: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  isDiversion: t.Optional(t.Boolean()),
  multiLineString: t.Optional(SystemDataSpatialDbGeographySchema),
  roadDisruptionId: t.Optional(t.String()),
  startDate: t.Optional(t.Date()),
  startTime: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesRoadProjectSchema = t.Object({
  boroughsBenefited: t.Optional(t.Array(t.String())),
  constructionEndDate: t.Optional(t.Date()),
  constructionStartDate: t.Optional(t.Date()),
  consultationEndDate: t.Optional(t.Date()),
  consultationPageUrl: t.Optional(t.String()),
  consultationStartDate: t.Optional(t.Date()),
  contactEmail: t.Optional(t.String()),
  contactName: t.Optional(t.String()),
  cycleSuperhighwayId: t.Optional(t.String()),
  externalPageUrl: t.Optional(t.String()),
  phase: t.Optional(
    t.UnionEnum(
      ['Unscoped', 'Concept', 'ConsultationEnded', 'Consultation', 'Construction', 'Complete'],
      { default: undefined },
    ),
  ),
  projectDescription: t.Optional(t.String()),
  projectId: t.Optional(t.String()),
  projectName: t.Optional(t.String()),
  projectPageUrl: t.Optional(t.String()),
  projectSummaryPageUrl: t.Optional(t.String()),
  schemeName: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesStreetSegmentSchema = t.Object({
  lineString: t.Optional(
    t.String({
      description:
        'geoJSON formatted LineString containing two latitude/longitude (WGS84) pairs that identify the start and end points of the street segment.',
    }),
  ),
  sourceSystemId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID from the source system of the disruption that this street belongs to.',
    }),
  ),
  sourceSystemKey: t.Optional(
    t.String({
      description: 'The key of the source system of the disruption that this street belongs to.',
    }),
  ),
  toid: t.Optional(
    t.String({
      description:
        'A 16 digit unique integer identifying a OS ITN (Ordnance Survey Integrated Transport Network) road link.',
    }),
  ),
})

export const TflApiPresentationEntitiesStreetSchema = t.Object({
  closure: t.Optional(
    t.String({
      description:
        'Type of road closure. Some example values:\r\n            Open = road is open, not blocked, not closed, not restricted. It maybe that the disruption has been moved out of the carriageway.\r\n            Partial Closure = road is partially blocked, closed or restricted. \r\n            Full Closure = road is fully blocked or closed.',
    }),
  ),
  directions: t.Optional(
    t.String({
      description:
        'The direction of the disruption on the street. Some example values:\r\n            All Directions\r\n            All Approaches\r\n            Clockwise\r\n            Anti-Clockwise\r\n            Northbound\r\n            Eastbound\r\n            Southbound\r\n            Westbound\r\n            Both Directions',
    }),
  ),
  name: t.Optional(t.String({ description: 'Street name' })),
  segments: t.Optional(
    t.Array(TflApiPresentationEntitiesStreetSegmentSchema, {
      description: 'Geographic description of the sections of this street that are affected.',
    }),
  ),
  sourceSystemId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID from the source system of the disruption that this street belongs to.',
    }),
  ),
  sourceSystemKey: t.Optional(
    t.String({
      description: 'The key of the source system of the disruption that this street belongs to.',
    }),
  ),
})

export const TflApiPresentationEntitiesRoadDisruptionSchema = t.Object({
  category: t.Optional(
    t.String({ description: 'Describes the nature of disruption e.g. Traffic Incidents, Works' }),
  ),
  comments: t.Optional(
    t.String({
      description:
        'Full text of comments describing the disruption, including details of any road closures and diversions, where appropriate.',
    }),
  ),
  corridorIds: t.Optional(
    t.Array(t.String(), { description: 'The Ids of affected corridors, if any.' }),
  ),
  currentUpdate: t.Optional(
    t.String({
      description:
        'Text of the most recent update from the LSTCC on the state of the\r\n             disruption, including the current traffic impact and any advice to\r\n             road users.',
    }),
  ),
  currentUpdateDateTime: t.Optional(
    t.Date({
      description:
        'The time when the last CurrentUpdate description was recorded, \r\n            or null if no CurrentUpdate has been applied.',
    }),
  ),
  endDateTime: t.Optional(
    t.Date({
      description:
        'The date and time on which the disruption ended. For planned disruptions, this date will have a valid value. For unplanned \r\n            disruptions in progress, this field will be omitted.',
    }),
  ),
  geography: t.Optional(SystemDataSpatialDbGeographySchema),
  geometry: t.Optional(SystemDataSpatialDbGeographySchema),
  hasClosures: t.Optional(
    t.Boolean({
      description:
        'True if any of the affected Streets have a "Full Closure" status, false otherwise. A RoadDisruption that has HasClosures is considered a \r\n            Severe or Serious disruption for severity filtering purposes.',
    }),
  ),
  id: t.Optional(t.String({ description: 'Unique identifier for the road disruption' })),
  isProvisional: t.Optional(
    t.Boolean({
      description: 'True if the disruption is planned on a future date that is open to change',
    }),
  ),
  lastModifiedTime: t.Optional(
    t.Date({
      description:
        'The date and time on which the disruption was last modified in the system. This information can reliably be used by a developer to quickly\r\n            compare two instances of the same disruption to determine if it has been changed.',
    }),
  ),
  levelOfInterest: t.Optional(
    t.String({
      description:
        'This describes the level of potential impact on traffic operations of the disruption. \r\n            High = e.g. a one-off disruption on a major or high profile route which will require a high level of operational attention \r\n            Medium = This is the default value \r\n            Low = e.g. a frequently occurring disruption which is well known',
    }),
  ),
  linkText: t.Optional(t.String({ description: 'The text of any associated link' })),
  linkUrl: t.Optional(t.String({ description: 'The url of any associated link' })),
  location: t.Optional(
    t.String({
      description:
        'Main road name / number (borough) or preset area name where the disruption is located. This might be useful for a map popup where space is limited.',
    }),
  ),
  ordinal: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'An ordinal of the disruption based on severity, level of interest and corridor.',
    }),
  ),
  point: t.Optional(
    t.String({
      description:
        'Latitude and longitude (WGS84) of the centroid of the disruption, stored in a geoJSON-formatted string.',
    }),
  ),
  publishEndDate: t.Optional(t.Date()),
  publishStartDate: t.Optional(t.Date({ description: 'TDM Additional properties' })),
  recurringSchedules: t.Optional(t.Array(TflApiPresentationEntitiesRoadDisruptionScheduleSchema)),
  roadDisruptionImpactAreas: t.Optional(
    t.Array(TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema),
  ),
  roadDisruptionLines: t.Optional(t.Array(TflApiPresentationEntitiesRoadDisruptionLineSchema)),
  roadProject: t.Optional(TflApiPresentationEntitiesRoadProjectSchema),
  severity: t.Optional(
    t.String({ description: 'A description of the severity of the disruption.' }),
  ),
  startDateTime: t.Optional(
    t.Date({
      description:
        'The date and time which the disruption started. For a planned disruption (i.e. planned road works) this date will be in the future.\r\n            For unplanned disruptions, this will default to the date on which the disruption was first recorded, but may be adjusted by the operator.',
    }),
  ),
  status: t.Optional(
    t.String({
      description:
        'This describes the status of the disruption.  \r\n            Active = currently in progress \r\n            Active Long Term = currently in progress and long term\r\n            Scheduled = scheduled to start within the next 180 days\r\n            Recurring Works = planned maintenance works that follow a regular routine or pattern and whose next occurrence is to start within the next 180 days.\r\n            Recently Cleared = recently cleared in the last 24 hours\r\n            Note that the status of Scheduled or Recurring Works disruptions will change to Active when they start, and will change status again when they end.',
    }),
  ),
  streets: t.Optional(
    t.Array(TflApiPresentationEntitiesStreetSchema, {
      description: 'A collection of zero or more streets affected by the disruption.',
    }),
  ),
  subCategory: t.Optional(
    t.String({
      description: 'Describes the sub-category of disruption e.g. Collapsed Manhole, Abnormal Load',
    }),
  ),
  timeFrame: t.Optional(t.String()),
  url: t.Optional(t.String({ description: 'URL to retrieve this road disruption' })),
})

export const TflApiPresentationEntitiesRouteSearchMatchSchema = t.Object({
  id: t.Optional(t.String()),
  lat: t.Optional(t.Number({ format: 'double' })),
  lineId: t.Optional(t.String()),
  lineName: t.Optional(t.String()),
  lineRouteSection: t.Optional(t.Array(TflApiPresentationEntitiesLineRouteSectionSchema)),
  lon: t.Optional(t.Number({ format: 'double' })),
  matchedRouteSections: t.Optional(t.Array(TflApiPresentationEntitiesMatchedRouteSectionsSchema)),
  matchedStops: t.Optional(t.Array(TflApiPresentationEntitiesMatchedStopSchema)),
  mode: t.Optional(t.String()),
  name: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesRouteSearchResponseSchema = t.Object({
  input: t.Optional(t.String()),
  searchMatches: t.Optional(t.Array(TflApiPresentationEntitiesRouteSearchMatchSchema)),
})

export const TflApiPresentationEntitiesStopPointSequenceSchema = t.Object({
  branchId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The id of this branch.',
    }),
  ),
  direction: t.Optional(t.String()),
  lineId: t.Optional(t.String()),
  lineName: t.Optional(t.String()),
  nextBranchIds: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description:
        'The ids of the next branch(es) in the sequence. Note that the next and previous branch id can be\r\n            identical in the case of a looped route e.g. the Circle line.',
    }),
  ),
  prevBranchIds: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description:
        'The ids of the previous branch(es) in the sequence. Note that the next and previous branch id can be\r\n            identical in the case of a looped route e.g. the Circle line.',
    }),
  ),
  serviceType: t.Optional(t.UnionEnum(['Regular', 'Night'], { default: undefined })),
  stopPoint: t.Optional(t.Array(TflApiPresentationEntitiesMatchedStopSchema)),
})

export const TflApiPresentationEntitiesRouteSequenceSchema = t.Object({
  direction: t.Optional(t.String()),
  isOutboundOnly: t.Optional(t.Boolean()),
  lineId: t.Optional(t.String()),
  lineName: t.Optional(t.String()),
  lineStrings: t.Optional(t.Array(t.String())),
  mode: t.Optional(t.String()),
  orderedLineRoutes: t.Optional(t.Array(TflApiPresentationEntitiesOrderedRouteSchema)),
  stations: t.Optional(t.Array(TflApiPresentationEntitiesMatchedStopSchema)),
  stopPointSequences: t.Optional(t.Array(TflApiPresentationEntitiesStopPointSequenceSchema)),
})

export const TflApiPresentationEntitiesScheduleSchema = t.Object({
  firstJourney: t.Optional(TflApiPresentationEntitiesKnownJourneySchema),
  knownJourneys: t.Optional(t.Array(TflApiPresentationEntitiesKnownJourneySchema)),
  lastJourney: t.Optional(TflApiPresentationEntitiesKnownJourneySchema),
  name: t.Optional(t.String()),
  periods: t.Optional(t.Array(TflApiPresentationEntitiesPeriodSchema)),
})

export const TflApiPresentationEntitiesSearchMatchSchema = t.Object({
  id: t.Optional(t.String()),
  lat: t.Optional(t.Number({ format: 'double' })),
  lon: t.Optional(t.Number({ format: 'double' })),
  name: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesSearchResponseSchema = t.Object({
  from: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  matches: t.Optional(t.Array(TflApiPresentationEntitiesSearchMatchSchema)),
  maxScore: t.Optional(t.Number({ format: 'double' })),
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  provider: t.Optional(t.String()),
  query: t.Optional(t.String()),
  total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const TflApiPresentationEntitiesStationIntervalSchema = t.Object({
  id: t.Optional(t.String()),
  intervals: t.Optional(t.Array(TflApiPresentationEntitiesIntervalSchema)),
})

export const TflApiPresentationEntitiesStatusSeveritySchema = t.Object({
  description: t.Optional(t.String()),
  modeName: t.Optional(t.String()),
  severityLevel: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const TflApiPresentationEntitiesStopPointCategorySchema = t.Object({
  availableKeys: t.Optional(t.Array(t.String())),
  category: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesStopPointRouteSectionSchema = t.Object({
  destinationName: t.Optional(t.String()),
  direction: t.Optional(t.String()),
  isActive: t.Optional(t.Boolean()),
  lineId: t.Optional(t.String()),
  lineString: t.Optional(t.String()),
  mode: t.Optional(t.String()),
  naptanId: t.Optional(t.String()),
  routeSectionName: t.Optional(t.String()),
  serviceType: t.Optional(t.String()),
  validFrom: t.Optional(t.Date()),
  validTo: t.Optional(t.Date()),
  vehicleDestinationText: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesStopPointsResponseSchema = t.Object(
  {
    centrePoint: t.Optional(
      t.Array(t.Number({ format: 'double' }), {
        description: 'The centre latitude/longitude of this list of StopPoints',
      }),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of this page',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum size of the page in this response i.e. the maximum number of StopPoints',
      }),
    ),
    stopPoints: t.Optional(
      t.Array(TflApiPresentationEntitiesStopPointSchema, {
        description: 'Collection of stop points',
      }),
    ),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of StopPoints available across all pages',
      }),
    ),
  },
  { description: 'A paged response containing StopPoints' },
)

export const TflApiPresentationEntitiesTimetableRouteSchema = t.Object({
  schedules: t.Optional(t.Array(TflApiPresentationEntitiesScheduleSchema)),
  stationIntervals: t.Optional(t.Array(TflApiPresentationEntitiesStationIntervalSchema)),
})

export const TflApiPresentationEntitiesTimetableSchema = t.Object({
  departureStopId: t.Optional(t.String()),
  routes: t.Optional(t.Array(TflApiPresentationEntitiesTimetableRouteSchema)),
})

export const TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema = t.Object({
  description: t.Optional(t.String()),
  uri: t.Optional(t.String()),
})

export const TflApiPresentationEntitiesTimetablesDisambiguationSchema = t.Object({
  disambiguationOptions: t.Optional(
    t.Array(TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema),
  ),
})

export const TflApiPresentationEntitiesTimetableResponseSchema = t.Object({
  direction: t.Optional(t.String()),
  disambiguation: t.Optional(TflApiPresentationEntitiesTimetablesDisambiguationSchema),
  lineId: t.Optional(t.String()),
  lineName: t.Optional(t.String()),
  pdfUrl: t.Optional(t.String()),
  stations: t.Optional(t.Array(TflApiPresentationEntitiesMatchedStopSchema)),
  statusErrorMessage: t.Optional(t.String()),
  stops: t.Optional(t.Array(TflApiPresentationEntitiesMatchedStopSchema)),
  timetable: t.Optional(TflApiPresentationEntitiesTimetableSchema),
})
