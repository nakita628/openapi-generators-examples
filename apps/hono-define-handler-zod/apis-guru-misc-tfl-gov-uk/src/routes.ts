import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SystemDataSpatialDbGeographyWellKnownValueSchema = z.object({
  coordinateSystemId: z.int32().exactOptional(),
  wellKnownBinary: z.string().exactOptional(),
  wellKnownText: z.string().exactOptional(),
})

export type SystemDataSpatialDbGeographyWellKnownValue = z.infer<
  typeof SystemDataSpatialDbGeographyWellKnownValueSchema
>

export const SystemDataSpatialDbGeographySchema = z.object({
  geography: SystemDataSpatialDbGeographyWellKnownValueSchema.exactOptional(),
})

export type SystemDataSpatialDbGeography = z.infer<typeof SystemDataSpatialDbGeographySchema>

export const SystemObjectSchema = z.object({})

export type SystemObject = z.infer<typeof SystemObjectSchema>

export const TflApiCommonApiVersionInfoSchema = z.object({
  assemblies: z.array(z.string()).exactOptional(),
  label: z.string().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  version: z.string().exactOptional(),
})

export type TflApiCommonApiVersionInfo = z.infer<typeof TflApiCommonApiVersionInfoSchema>

export const TflApiCommonDateRangeSchema = z.object({
  endDate: z.iso.datetime({ offset: true }).exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type TflApiCommonDateRange = z.infer<typeof TflApiCommonDateRangeSchema>

export const TflApiCommonDateRangeNullableSchema = z.object({
  endDate: z.iso.datetime({ offset: true }).exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type TflApiCommonDateRangeNullable = z.infer<typeof TflApiCommonDateRangeNullableSchema>

export const TflApiCommonGeoPointSchema = z.object({ lat: z.number(), lon: z.number() })

export type TflApiCommonGeoPoint = z.infer<typeof TflApiCommonGeoPointSchema>

export const TflApiCommonJourneyPlannerJpElevationSchema = z.object({
  distance: z.int32().exactOptional(),
  endLat: z.number().exactOptional(),
  endLon: z.number().exactOptional(),
  gradient: z.number().exactOptional(),
  heightFromPreviousPoint: z.int32().exactOptional(),
  startLat: z.number().exactOptional(),
  startLon: z.number().exactOptional(),
})

export type TflApiCommonJourneyPlannerJpElevation = z.infer<
  typeof TflApiCommonJourneyPlannerJpElevationSchema
>

export const TflApiCommonPlaceGeoSchema = z.object({
  lat: z.number().exactOptional(),
  lon: z.number().exactOptional(),
  neLat: z.number().exactOptional(),
  neLon: z.number().exactOptional(),
  swLat: z.number().exactOptional(),
  swLon: z.number().exactOptional(),
})

export type TflApiCommonPlaceGeo = z.infer<typeof TflApiCommonPlaceGeoSchema>

export const TflApiCommonPostcodeInputSchema = z.object({
  postcode: z
    .string()
    .regex(
      /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
    )
    .exactOptional(),
})

export type TflApiCommonPostcodeInput = z.infer<typeof TflApiCommonPostcodeInputSchema>

export const TflApiPresentationEntitiesAccidentStatsCasualtySchema = z.object({
  age: z.int32().exactOptional(),
  ageBand: z.string().exactOptional(),
  class: z.string().exactOptional(),
  mode: z.string().exactOptional(),
  severity: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesAccidentStatsCasualty = z.infer<
  typeof TflApiPresentationEntitiesAccidentStatsCasualtySchema
>

export const TflApiPresentationEntitiesAccidentStatsVehicleSchema = z.object({
  type: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesAccidentStatsVehicle = z.infer<
  typeof TflApiPresentationEntitiesAccidentStatsVehicleSchema
>

export const TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema = z.object({
  borough: z.string().exactOptional(),
  casualties: z.array(TflApiPresentationEntitiesAccidentStatsCasualtySchema).exactOptional(),
  date: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.int32().exactOptional(),
  lat: z.number().exactOptional(),
  location: z.string().exactOptional(),
  lon: z.number().exactOptional(),
  severity: z.string().exactOptional(),
  vehicles: z.array(TflApiPresentationEntitiesAccidentStatsVehicleSchema).exactOptional(),
})

export type TflApiPresentationEntitiesAccidentStatsAccidentDetail = z.infer<
  typeof TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema
>

export const TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummarySchema = z.object({
  accidents: z.int32().exactOptional(),
  borough: z.string().exactOptional(),
  year: z.int32().exactOptional(),
})

export type TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummary = z.infer<
  typeof TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummarySchema
>

export const TflApiPresentationEntitiesActiveServiceTypeSchema = z.object({
  mode: z.string().exactOptional(),
  serviceType: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesActiveServiceType = z.infer<
  typeof TflApiPresentationEntitiesActiveServiceTypeSchema
>

export const TflApiPresentationEntitiesAdditionalPropertiesSchema = z.object({
  category: z.string().exactOptional(),
  key: z.string().exactOptional(),
  modified: z.iso.datetime({ offset: true }).exactOptional(),
  sourceSystemKey: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesAdditionalProperties = z.infer<
  typeof TflApiPresentationEntitiesAdditionalPropertiesSchema
>

export const TflApiPresentationEntitiesPredictionTimingSchema = z.object({
  countdownServerAdjustment: z.string().exactOptional(),
  insert: z.iso.datetime({ offset: true }).exactOptional(),
  read: z.iso.datetime({ offset: true }).exactOptional(),
  received: z.iso.datetime({ offset: true }).exactOptional(),
  sent: z.iso.datetime({ offset: true }).exactOptional(),
  source: z.iso.datetime({ offset: true }).exactOptional(),
})

export type TflApiPresentationEntitiesPredictionTiming = z.infer<
  typeof TflApiPresentationEntitiesPredictionTimingSchema
>

export const TflApiPresentationEntitiesArrivalDepartureSchema = z
  .object({
    cause: z.string().meta({ description: 'Reason for cancellation or delay' }).exactOptional(),
    departureStatus: z
      .enum(['OnTime', 'Delayed', 'Cancelled', 'NotStoppingAtStation'])
      .meta({ description: 'Status of departure' })
      .exactOptional(),
    destinationName: z.string().meta({ description: 'Name of the destination' }).exactOptional(),
    destinationNaptanId: z
      .string()
      .meta({ description: "Naptan Identifier for the prediction's destination" })
      .exactOptional(),
    estimatedTimeOfArrival: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Estimated time of arrival' })
      .exactOptional(),
    estimatedTimeOfDeparture: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Estimated time of arrival' })
      .exactOptional(),
    minutesAndSecondsToArrival: z
      .string()
      .meta({ description: 'Estimated time of arrival' })
      .exactOptional(),
    minutesAndSecondsToDeparture: z
      .string()
      .meta({ description: 'Estimated time of arrival' })
      .exactOptional(),
    naptanId: z.string().meta({ description: 'Identifier for the prediction' }).exactOptional(),
    platformName: z
      .string()
      .meta({ description: 'Platform name (for bus, this is the stop letter)' })
      .exactOptional(),
    scheduledTimeOfArrival: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Estimated time of arrival' })
      .exactOptional(),
    scheduledTimeOfDeparture: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Estimated time of arrival' })
      .exactOptional(),
    stationName: z.string().meta({ description: 'Station name' }).exactOptional(),
    timing: TflApiPresentationEntitiesPredictionTimingSchema.exactOptional(),
  })
  .meta({ description: 'DTO to capture the prediction details' })

export type TflApiPresentationEntitiesArrivalDeparture = z.infer<
  typeof TflApiPresentationEntitiesArrivalDepartureSchema
>

export const TflApiPresentationEntitiesArrivalDepartureWithLineSchema = z
  .object({
    cause: z.string().meta({ description: 'Reason for cancellation or delay' }).exactOptional(),
    departureStatus: z
      .enum(['OnTime', 'Delayed', 'Cancelled', 'NotStoppingAtStation'])
      .meta({ description: 'Status of departure' })
      .exactOptional(),
    destinationName: z.string().meta({ description: 'Name of the destination' }).exactOptional(),
    destinationNaptanId: z
      .string()
      .meta({ description: "Naptan Identifier for the prediction's destination" })
      .exactOptional(),
    estimatedTimeOfArrival: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Estimated time of arrival' })
      .exactOptional(),
    estimatedTimeOfDeparture: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Estimated time of arrival' })
      .exactOptional(),
    lineId: z.string().meta({ description: 'Train operating company name' }).exactOptional(),
    lineName: z.string().meta({ description: 'Train operating company code' }).exactOptional(),
    minutesAndSecondsToArrival: z
      .string()
      .meta({ description: 'Estimated time of arrival' })
      .exactOptional(),
    minutesAndSecondsToDeparture: z
      .string()
      .meta({ description: 'Estimated time of arrival' })
      .exactOptional(),
    naptanId: z.string().meta({ description: 'Identifier for the prediction' }).exactOptional(),
    platformName: z
      .string()
      .meta({ description: 'Platform name (for bus, this is the stop letter)' })
      .exactOptional(),
    scheduledTimeOfArrival: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Estimated time of arrival' })
      .exactOptional(),
    scheduledTimeOfDeparture: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Estimated time of arrival' })
      .exactOptional(),
    stationName: z.string().meta({ description: 'Station name' }).exactOptional(),
    timing: TflApiPresentationEntitiesPredictionTimingSchema.exactOptional(),
  })
  .meta({ description: 'DTO to capture the prediction details' })

export type TflApiPresentationEntitiesArrivalDepartureWithLine = z.infer<
  typeof TflApiPresentationEntitiesArrivalDepartureWithLineSchema
>

export const TflApiPresentationEntitiesBaySchema = z.object({
  bayCount: z.int32().exactOptional(),
  bayType: z.string().exactOptional(),
  free: z.int32().exactOptional(),
  occupied: z.int32().exactOptional(),
})

export type TflApiPresentationEntitiesBay = z.infer<typeof TflApiPresentationEntitiesBaySchema>

export const TflApiPresentationEntitiesBikePointOccupancySchema = z
  .object({
    bikesCount: z.int32().meta({ description: 'Total bike counts' }).exactOptional(),
    eBikesCount: z.int32().meta({ description: 'Total ebikes count' }).exactOptional(),
    emptyDocks: z.int32().meta({ description: 'Empty docks' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Id of the bike point such as BikePoints_1' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name / Common name of the bike point' }).exactOptional(),
    standardBikesCount: z
      .int32()
      .meta({ description: 'Total standard bikes count' })
      .exactOptional(),
    totalDocks: z.int32().meta({ description: 'Total docks available' }).exactOptional(),
  })
  .meta({ description: 'Bike point occupancy' })

export type TflApiPresentationEntitiesBikePointOccupancy = z.infer<
  typeof TflApiPresentationEntitiesBikePointOccupancySchema
>

export const TflApiPresentationEntitiesCarParkOccupancySchema = z.object({
  bays: z.array(TflApiPresentationEntitiesBaySchema).exactOptional(),
  carParkDetailsUrl: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesCarParkOccupancy = z.infer<
  typeof TflApiPresentationEntitiesCarParkOccupancySchema
>

export const TflApiPresentationEntitiesChargeConnectorOccupancySchema = z
  .object({
    id: z.int32().meta({ description: '' }).exactOptional(),
    sourceSystemPlaceId: z.string().meta({ description: '' }).exactOptional(),
    status: z.string().meta({ description: '' }).exactOptional(),
  })
  .meta({ description: '' })

export type TflApiPresentationEntitiesChargeConnectorOccupancy = z.infer<
  typeof TflApiPresentationEntitiesChargeConnectorOccupancySchema
>

export const TflApiPresentationEntitiesCoordinateSchema = z.object({
  easting: z.number().exactOptional(),
  latitude: z.number().exactOptional(),
  longitude: z.number().exactOptional(),
  northing: z.number().exactOptional(),
  xCoord: z.int32().exactOptional(),
  yCoord: z.int32().exactOptional(),
})

export type TflApiPresentationEntitiesCoordinate = z.infer<
  typeof TflApiPresentationEntitiesCoordinateSchema
>

export const TflApiPresentationEntitiesPassengerFlowSchema = z.object({
  timeSlice: z
    .string()
    .meta({
      description: 'Time in 24hr format with 15 minute intervals e.g. 0500-0515, 0515-0530 etc.',
    })
    .exactOptional(),
  value: z
    .int32()
    .meta({ description: 'Count of passenger flow towards a platform' })
    .exactOptional(),
})

export type TflApiPresentationEntitiesPassengerFlow = z.infer<
  typeof TflApiPresentationEntitiesPassengerFlowSchema
>

export const TflApiPresentationEntitiesTrainLoadingSchema = z.object({
  direction: z
    .string()
    .meta({ description: 'Direction in regards to Journey Planner i.e. inbound or outbound' })
    .exactOptional(),
  line: z.string().meta({ description: 'The Line Name e.g. "Victoria"' }).exactOptional(),
  lineDirection: z
    .string()
    .meta({ description: 'Direction of the Line e.g. NB, SB, WB etc.' })
    .exactOptional(),
  naptanTo: z.string().meta({ description: 'Naptan of the adjacent station' }).exactOptional(),
  platformDirection: z
    .string()
    .meta({ description: 'Direction displayed on the platform e.g. NB, SB, WB etc.' })
    .exactOptional(),
  timeSlice: z
    .string()
    .meta({
      description: 'Time in 24hr format with 15 minute intervals e.g. 0500-0515, 0515-0530 etc.',
    })
    .exactOptional(),
  value: z
    .int32()
    .meta({
      description:
        'Scale between 1-6, \r\n             1 = Very quiet, 2 = Quiet, 3 = Fairly busy, 4 = Busy, 5 = Very busy, 6 = Exceptionally busy',
    })
    .exactOptional(),
})

export type TflApiPresentationEntitiesTrainLoading = z.infer<
  typeof TflApiPresentationEntitiesTrainLoadingSchema
>

export const TflApiPresentationEntitiesCrowdingSchema = z.object({
  passengerFlows: z
    .array(TflApiPresentationEntitiesPassengerFlowSchema)
    .meta({ description: 'Busiest times at a station (static information)' })
    .exactOptional(),
  trainLoadings: z
    .array(TflApiPresentationEntitiesTrainLoadingSchema)
    .meta({
      description:
        'Train Loading on a scale 1-6, 1 being "Very quiet" and 6 being "Exceptionally busy" (static information)',
    })
    .exactOptional(),
})

export type TflApiPresentationEntitiesCrowding = z.infer<
  typeof TflApiPresentationEntitiesCrowdingSchema
>

export const TflApiPresentationEntitiesCycleSuperhighwaySchema = z
  .object({
    geography: SystemDataSpatialDbGeographySchema.exactOptional(),
    id: z.string().meta({ description: 'The Id' }).exactOptional(),
    label: z
      .string()
      .meta({ description: 'The long label to show on maps when zoomed in' })
      .exactOptional(),
    labelShort: z.string().meta({ description: 'The short label to show on maps' }).exactOptional(),
    modified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the data was last updated' })
      .exactOptional(),
    routeType: z
      .enum([
        'Unknown',
        'All',
        'Cycle Superhighways',
        'Quietways',
        'Cycleways',
        'Mini-Hollands',
        'Central London Grid',
        'Streetspace Route',
      ])
      .meta({
        description: 'Type of cycle route e.g CycleSuperhighways, Quietways, MiniHollands etc',
      })
      .exactOptional(),
    segmented: z
      .boolean()
      .meta({ description: 'True if the route is split into segments' })
      .exactOptional(),
    status: z
      .enum([
        'Unknown',
        'All',
        'Open',
        'In Progress',
        'Planned',
        'Planned - Subject to feasibility and consultation.',
        'Not Open',
      ])
      .meta({ description: 'Cycle route status i.e Proposed, Existing etc' })
      .exactOptional(),
  })
  .meta({ description: '' })

export type TflApiPresentationEntitiesCycleSuperhighway = z.infer<
  typeof TflApiPresentationEntitiesCycleSuperhighwaySchema
>

export const TflApiPresentationEntitiesDisruptedPointSchema = z.object({
  additionalInformation: z.string().exactOptional(),
  appearance: z.string().exactOptional(),
  atcoCode: z.string().exactOptional(),
  commonName: z.string().exactOptional(),
  description: z.string().exactOptional(),
  fromDate: z.iso.datetime({ offset: true }).exactOptional(),
  mode: z.string().exactOptional(),
  stationAtcoCode: z.string().exactOptional(),
  toDate: z.iso.datetime({ offset: true }).exactOptional(),
  type: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesDisruptedPoint = z.infer<
  typeof TflApiPresentationEntitiesDisruptedPointSchema
>

type TflApiPresentationEntitiesPlaceType = {
  additionalProperties?: z.infer<typeof TflApiPresentationEntitiesAdditionalPropertiesSchema>[]
  children?: TflApiPresentationEntitiesPlaceType[]
  childrenUrls?: string[]
  commonName?: string
  distance?: number
  id?: string
  lat?: number
  lon?: number
  placeType?: string
  url?: string
}

export const TflApiPresentationEntitiesPlaceSchema: z.ZodType<TflApiPresentationEntitiesPlaceType> =
  z.object({
    additionalProperties: z
      .array(TflApiPresentationEntitiesAdditionalPropertiesSchema)
      .meta({
        description: 'A bag of additional key/value pairs with extra information about this place.',
      })
      .exactOptional(),
    children: z.array(z.lazy(() => TflApiPresentationEntitiesPlaceSchema)).exactOptional(),
    childrenUrls: z.array(z.string()).exactOptional(),
    commonName: z.string().meta({ description: 'A human readable name.' }).exactOptional(),
    distance: z
      .number()
      .meta({
        description:
          'The distance of the place from its search point, if this is the result\r\n            of a geographical search, otherwise zero.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'A unique identifier.' }).exactOptional(),
    lat: z.number().meta({ description: 'WGS84 latitude of the location.' }).exactOptional(),
    lon: z.number().meta({ description: 'WGS84 longitude of the location.' }).exactOptional(),
    placeType: z
      .string()
      .meta({ description: 'The type of Place. See /Place/Meta/placeTypes for possible values.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The unique location of this resource.' }).exactOptional(),
  })

export type TflApiPresentationEntitiesPlace = z.infer<typeof TflApiPresentationEntitiesPlaceSchema>

export const TflApiPresentationEntitiesLineGroupSchema = z.object({
  lineIdentifier: z.array(z.string()).exactOptional(),
  naptanIdReference: z.string().exactOptional(),
  stationAtcoCode: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesLineGroup = z.infer<
  typeof TflApiPresentationEntitiesLineGroupSchema
>

export const TflApiPresentationEntitiesLineModeGroupSchema = z.object({
  lineIdentifier: z.array(z.string()).exactOptional(),
  modeName: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesLineModeGroup = z.infer<
  typeof TflApiPresentationEntitiesLineModeGroupSchema
>

export const TflApiPresentationEntitiesIdentifierSchema = z.object({
  crowding: TflApiPresentationEntitiesCrowdingSchema.exactOptional(),
  fullName: z.string().exactOptional(),
  id: z.string().exactOptional(),
  motType: z.string().exactOptional(),
  name: z.string().exactOptional(),
  network: z.string().exactOptional(),
  routeType: z
    .enum([
      'Unknown',
      'All',
      'Cycle Superhighways',
      'Quietways',
      'Cycleways',
      'Mini-Hollands',
      'Central London Grid',
      'Streetspace Route',
    ])
    .exactOptional(),
  status: z
    .enum([
      'Unknown',
      'All',
      'Open',
      'In Progress',
      'Planned',
      'Planned - Subject to feasibility and consultation.',
      'Not Open',
    ])
    .exactOptional(),
  type: z.string().exactOptional(),
  uri: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesIdentifier = z.infer<
  typeof TflApiPresentationEntitiesIdentifierSchema
>

export const TflApiPresentationEntitiesStopPointSchema = z.object({
  accessibilitySummary: z.string().exactOptional(),
  additionalProperties: z
    .array(TflApiPresentationEntitiesAdditionalPropertiesSchema)
    .meta({
      description: 'A bag of additional key/value pairs with extra information about this place.',
    })
    .exactOptional(),
  children: z.array(TflApiPresentationEntitiesPlaceSchema).exactOptional(),
  childrenUrls: z.array(z.string()).exactOptional(),
  commonName: z.string().meta({ description: 'A human readable name.' }).exactOptional(),
  distance: z
    .number()
    .meta({
      description:
        'The distance of the place from its search point, if this is the result\r\n            of a geographical search, otherwise zero.',
    })
    .exactOptional(),
  fullName: z.string().exactOptional(),
  hubNaptanCode: z.string().exactOptional(),
  icsCode: z.string().exactOptional(),
  id: z.string().meta({ description: 'A unique identifier.' }).exactOptional(),
  indicator: z
    .string()
    .meta({ description: 'The indicator of the stop point e.g. "Stop K"' })
    .exactOptional(),
  individualStopId: z.string().exactOptional(),
  lat: z.number().meta({ description: 'WGS84 latitude of the location.' }).exactOptional(),
  lineGroup: z.array(TflApiPresentationEntitiesLineGroupSchema).exactOptional(),
  lineModeGroups: z.array(TflApiPresentationEntitiesLineModeGroupSchema).exactOptional(),
  lines: z.array(TflApiPresentationEntitiesIdentifierSchema).exactOptional(),
  lon: z.number().meta({ description: 'WGS84 longitude of the location.' }).exactOptional(),
  modes: z.array(z.string()).exactOptional(),
  naptanId: z.string().exactOptional(),
  naptanMode: z.string().exactOptional(),
  placeType: z
    .string()
    .meta({ description: 'The type of Place. See /Place/Meta/placeTypes for possible values.' })
    .exactOptional(),
  platformName: z.string().exactOptional(),
  smsCode: z.string().exactOptional(),
  stationNaptan: z.string().exactOptional(),
  status: z.boolean().exactOptional(),
  stopLetter: z
    .string()
    .meta({ description: 'The stop letter, if it could be cleansed from the Indicator e.g. "K"' })
    .exactOptional(),
  stopType: z.string().exactOptional(),
  url: z.string().meta({ description: 'The unique location of this resource.' }).exactOptional(),
})

export type TflApiPresentationEntitiesStopPoint = z.infer<
  typeof TflApiPresentationEntitiesStopPointSchema
>

export const TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema = z.object({
  ordinal: z.int32().exactOptional(),
  stopPoint: TflApiPresentationEntitiesStopPointSchema.exactOptional(),
})

export type TflApiPresentationEntitiesRouteSectionNaptanEntrySequence = z.infer<
  typeof TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema
>

export const TflApiPresentationEntitiesDisruptedRouteSchema = z
  .object({
    destinationName: z
      .string()
      .meta({ description: 'The name of the Destination StopPoint' })
      .exactOptional(),
    direction: z.string().meta({ description: 'Inbound or Outbound' }).exactOptional(),
    id: z.string().meta({ description: 'The Id of the route' }).exactOptional(),
    isEntireRouteSection: z
      .boolean()
      .meta({ description: 'Whether this represents the entire route section' })
      .exactOptional(),
    lineId: z.string().meta({ description: 'The Id of the Line' }).exactOptional(),
    lineString: z
      .string()
      .meta({ description: "The co-ordinates of the route's path as a geoJSON lineString" })
      .exactOptional(),
    name: z.string().meta({ description: 'Name such as "72"' }).exactOptional(),
    originationName: z
      .string()
      .meta({ description: 'The name of the Origin StopPoint' })
      .exactOptional(),
    routeCode: z.string().meta({ description: 'The route code' }).exactOptional(),
    routeSectionNaptanEntrySequence: z
      .array(TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema)
      .exactOptional(),
    validFrom: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The DateTime that the Service containing this Route is valid from.' })
      .exactOptional(),
    validTo: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The DateTime that the Service containing this Route is valid until.' })
      .exactOptional(),
    via: TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema.exactOptional(),
  })
  .meta({ description: 'keep old RouteSection name so as not to break contract' })

export type TflApiPresentationEntitiesDisruptedRoute = z.infer<
  typeof TflApiPresentationEntitiesDisruptedRouteSchema
>

export const TflApiPresentationEntitiesDisruptionSchema = z
  .object({
    additionalInfo: z
      .string()
      .meta({ description: 'Gets or sets the additionaInfo of this disruption.' })
      .exactOptional(),
    affectedRoutes: z
      .array(TflApiPresentationEntitiesDisruptedRouteSchema)
      .meta({ description: 'Gets or sets the routes affected by this disruption' })
      .exactOptional(),
    affectedStops: z
      .array(TflApiPresentationEntitiesStopPointSchema)
      .meta({ description: 'Gets or sets the stops affected by this disruption' })
      .exactOptional(),
    category: z
      .enum([
        'Undefined',
        'RealTime',
        'PlannedWork',
        'Information',
        'Event',
        'Crowding',
        'StatusAlert',
      ])
      .meta({ description: 'Gets or sets the category of this dispruption.' })
      .exactOptional(),
    categoryDescription: z
      .string()
      .meta({ description: 'Gets or sets the description of the category.' })
      .exactOptional(),
    closureText: z
      .string()
      .meta({ description: 'Text describing the closure type' })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the date/time when this disruption was created.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Gets or sets the description of this disruption.' })
      .exactOptional(),
    lastUpdate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the date/time when this disruption was last updated.' })
      .exactOptional(),
    summary: z
      .string()
      .meta({ description: 'Gets or sets the summary of this disruption.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Gets or sets the disruption type of this dispruption.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a disruption to a route within the transport network.' })

export type TflApiPresentationEntitiesDisruption = z.infer<
  typeof TflApiPresentationEntitiesDisruptionSchema
>

export const TflApiPresentationEntitiesFaresFareSchema = z.object({
  cap: z.number().exactOptional(),
  cost: z.string().exactOptional(),
  description: z.string().exactOptional(),
  id: z.int32().exactOptional(),
  mode: z.string().exactOptional(),
  passengerType: z.string().exactOptional(),
  ticketTime: z.string().exactOptional(),
  ticketType: z.string().exactOptional(),
  validFrom: z.iso.datetime({ offset: true }).exactOptional(),
  validUntil: z.iso.datetime({ offset: true }).exactOptional(),
  zone: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesFaresFare = z.infer<
  typeof TflApiPresentationEntitiesFaresFareSchema
>

export const TflApiPresentationEntitiesMessageSchema = z.object({
  bulletOrder: z.int32().exactOptional(),
  header: z.boolean().exactOptional(),
  linkText: z.string().exactOptional(),
  messageText: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesMessage = z.infer<
  typeof TflApiPresentationEntitiesMessageSchema
>

export const TflApiPresentationEntitiesFaresFareBoundsSchema = z.object({
  description: z.string().exactOptional(),
  displayName: z.string().exactOptional(),
  displayOrder: z.int32().exactOptional(),
  from: z.string().exactOptional(),
  id: z.int32().exactOptional(),
  isPopularFare: z.boolean().exactOptional(),
  isPopularTravelCard: z.boolean().exactOptional(),
  isTour: z.boolean().exactOptional(),
  messages: z.array(TflApiPresentationEntitiesMessageSchema).exactOptional(),
  operator: z.string().exactOptional(),
  routeCode: z.string().exactOptional(),
  to: z.string().exactOptional(),
  via: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesFaresFareBounds = z.infer<
  typeof TflApiPresentationEntitiesFaresFareBoundsSchema
>

export const TflApiPresentationEntitiesFaresTicketTimeSchema = z.object({
  description: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesFaresTicketTime = z.infer<
  typeof TflApiPresentationEntitiesFaresTicketTimeSchema
>

export const TflApiPresentationEntitiesFaresTicketTypeSchema = z.object({
  description: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesFaresTicketType = z.infer<
  typeof TflApiPresentationEntitiesFaresTicketTypeSchema
>

export const TflApiPresentationEntitiesFaresTicketSchema = z.object({
  cost: z.string().exactOptional(),
  description: z.string().exactOptional(),
  displayOrder: z.int32().exactOptional(),
  messages: z.array(TflApiPresentationEntitiesMessageSchema).exactOptional(),
  mode: z.string().exactOptional(),
  passengerType: z.string().exactOptional(),
  ticketTime: TflApiPresentationEntitiesFaresTicketTimeSchema.exactOptional(),
  ticketType: TflApiPresentationEntitiesFaresTicketTypeSchema.exactOptional(),
})

export type TflApiPresentationEntitiesFaresTicket = z.infer<
  typeof TflApiPresentationEntitiesFaresTicketSchema
>

export const TflApiPresentationEntitiesFaresFareDetailsSchema = z.object({
  boundsId: z.int32().exactOptional(),
  contactlessPAYGOnlyFare: z.boolean().exactOptional(),
  displayName: z.string().exactOptional(),
  displayOrder: z.int32().exactOptional(),
  endDate: z.iso.datetime({ offset: true }).exactOptional(),
  from: z.string().exactOptional(),
  fromStation: z.string().exactOptional(),
  isTour: z.boolean().exactOptional(),
  messages: z.array(TflApiPresentationEntitiesMessageSchema).exactOptional(),
  mode: z.string().exactOptional(),
  operator: z.string().exactOptional(),
  passengerType: z.string().exactOptional(),
  routeCode: z.string().exactOptional(),
  routeDescription: z.string().exactOptional(),
  specialFare: z.boolean().exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
  throughFare: z.boolean().exactOptional(),
  ticketsAvailable: z.array(TflApiPresentationEntitiesFaresTicketSchema).exactOptional(),
  to: z.string().exactOptional(),
  toStation: z.string().exactOptional(),
  validatorInformation: z.string().exactOptional(),
  via: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesFaresFareDetails = z.infer<
  typeof TflApiPresentationEntitiesFaresFareDetailsSchema
>

export const TflApiPresentationEntitiesFaresFareStationSchema = z.object({
  atcoCode: z.string().exactOptional(),
  commonName: z.string().exactOptional(),
  fareCategory: z.enum(['Cash', 'Oyster', 'Contactless', 'ContactlessOnly', 'All']).exactOptional(),
})

export type TflApiPresentationEntitiesFaresFareStation = z.infer<
  typeof TflApiPresentationEntitiesFaresFareStationSchema
>

export const TflApiPresentationEntitiesFaresFaresModeSchema = z.object({
  description: z.string().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesFaresFaresMode = z.infer<
  typeof TflApiPresentationEntitiesFaresFaresModeSchema
>

export const TflApiPresentationEntitiesFaresFaresPeriodSchema = z.object({
  endDate: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.int32().exactOptional(),
  isFuture: z.boolean().exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
  viewableDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type TflApiPresentationEntitiesFaresFaresPeriod = z.infer<
  typeof TflApiPresentationEntitiesFaresFaresPeriodSchema
>

export const TflApiPresentationEntitiesFaresJourneySchema = z.object({
  fromStation: TflApiPresentationEntitiesFaresFareStationSchema.exactOptional(),
  toStation: TflApiPresentationEntitiesFaresFareStationSchema.exactOptional(),
})

export type TflApiPresentationEntitiesFaresJourney = z.infer<
  typeof TflApiPresentationEntitiesFaresJourneySchema
>

export const TflApiPresentationEntitiesFaresFaresSectionSchema = z.object({
  header: z.string().exactOptional(),
  index: z.int32().exactOptional(),
  journey: TflApiPresentationEntitiesFaresJourneySchema.exactOptional(),
  messages: z.array(TflApiPresentationEntitiesMessageSchema).exactOptional(),
  rows: z.array(TflApiPresentationEntitiesFaresFareDetailsSchema).exactOptional(),
})

export type TflApiPresentationEntitiesFaresFaresSection = z.infer<
  typeof TflApiPresentationEntitiesFaresFaresSectionSchema
>

export const TflApiPresentationEntitiesFaresPassengerTypeSchema = z.object({
  description: z.string().exactOptional(),
  displayName: z.string().exactOptional(),
  displayOrder: z.int32().exactOptional(),
  type: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesFaresPassengerType = z.infer<
  typeof TflApiPresentationEntitiesFaresPassengerTypeSchema
>

export const TflApiPresentationEntitiesFaresRecommendationSchema = z.object({
  cost: z.string().exactOptional(),
  discountCard: z.string().exactOptional(),
  fareType: z.string().exactOptional(),
  gettingYourTicket: z.array(TflApiPresentationEntitiesMessageSchema).exactOptional(),
  id: z.int32().exactOptional(),
  keyFeatures: z.array(TflApiPresentationEntitiesMessageSchema).exactOptional(),
  notes: z.array(TflApiPresentationEntitiesMessageSchema).exactOptional(),
  priceComparison: z.string().exactOptional(),
  priceDescription: z.string().exactOptional(),
  product: z.string().exactOptional(),
  productType: z.string().exactOptional(),
  rank: z.int32().exactOptional(),
  recommendedTopUp: z.string().exactOptional(),
  rule: z.int32().exactOptional(),
  singleFare: z.number().exactOptional(),
  ticketTime: z.string().exactOptional(),
  ticketType: z.string().exactOptional(),
  zones: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesFaresRecommendation = z.infer<
  typeof TflApiPresentationEntitiesFaresRecommendationSchema
>

export const TflApiPresentationEntitiesFaresRecommendationResponseSchema = z.object({
  recommendations: z.array(TflApiPresentationEntitiesFaresRecommendationSchema).exactOptional(),
})

export type TflApiPresentationEntitiesFaresRecommendationResponse = z.infer<
  typeof TflApiPresentationEntitiesFaresRecommendationResponseSchema
>

export const TflApiPresentationEntitiesGeoCodeSearchMatchSchema = z.object({
  address: z
    .string()
    .meta({
      description:
        "A string describing the formatted address of the place. Adds additional context to the place's Name.",
    })
    .exactOptional(),
  id: z.string().exactOptional(),
  lat: z.number().exactOptional(),
  lon: z.number().exactOptional(),
  name: z.string().exactOptional(),
  types: z
    .array(z.string())
    .meta({ description: 'The type of the place e.g. "street_address"' })
    .exactOptional(),
  url: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesGeoCodeSearchMatch = z.infer<
  typeof TflApiPresentationEntitiesGeoCodeSearchMatchSchema
>

export const TflApiPresentationEntitiesPathAttributeSchema = z.object({
  name: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesPathAttribute = z.infer<
  typeof TflApiPresentationEntitiesPathAttributeSchema
>

export const TflApiPresentationEntitiesInstructionStepSchema = z.object({
  cumulativeDistance: z.int32().exactOptional(),
  cumulativeTravelTime: z.int32().exactOptional(),
  description: z.string().exactOptional(),
  descriptionHeading: z.string().exactOptional(),
  distance: z.int32().exactOptional(),
  latitude: z.number().exactOptional(),
  longitude: z.number().exactOptional(),
  pathAttribute: TflApiPresentationEntitiesPathAttributeSchema.exactOptional(),
  skyDirection: z.int32().exactOptional(),
  skyDirectionDescription: z
    .enum(['North', 'NorthEast', 'East', 'SouthEast', 'South', 'SouthWest', 'West', 'NorthWest'])
    .exactOptional(),
  streetName: z.string().exactOptional(),
  trackType: z
    .enum([
      'CycleSuperHighway',
      'CanalTowpath',
      'QuietRoad',
      'ProvisionForCyclists',
      'BusyRoads',
      'None',
      'PushBike',
      'Quietway',
    ])
    .exactOptional(),
  turnDirection: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesInstructionStep = z.infer<
  typeof TflApiPresentationEntitiesInstructionStepSchema
>

export const TflApiPresentationEntitiesInstructionSchema = z.object({
  detailed: z.string().exactOptional(),
  steps: z.array(TflApiPresentationEntitiesInstructionStepSchema).exactOptional(),
  summary: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesInstruction = z.infer<
  typeof TflApiPresentationEntitiesInstructionSchema
>

export const TflApiPresentationEntitiesIntervalSchema = z.object({
  stopId: z.string().exactOptional(),
  timeToArrival: z.number().exactOptional(),
})

export type TflApiPresentationEntitiesInterval = z.infer<
  typeof TflApiPresentationEntitiesIntervalSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema = z.object({
  busRouteId: z.string().exactOptional(),
  hostDeviceType: z.string().exactOptional(),
  modeType: z.string().exactOptional(),
  nationalLocationCode: z.int32().exactOptional(),
  tapTimestamp: z.iso.datetime({ offset: true }).exactOptional(),
  validationType: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesJourneyPlannerFareTapDetails = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareTapSchema = z.object({
  atcoCode: z.string().exactOptional(),
  tapDetails: TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema.exactOptional(),
})

export type TflApiPresentationEntitiesJourneyPlannerFareTap = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerFareTapSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareSchema = z.object({
  chargeLevel: z.string().exactOptional(),
  chargeProfileName: z.string().exactOptional(),
  cost: z.int32().exactOptional(),
  highZone: z.int32().exactOptional(),
  isHopperFare: z.boolean().exactOptional(),
  lowZone: z.int32().exactOptional(),
  offPeak: z.int32().exactOptional(),
  peak: z.int32().exactOptional(),
  taps: z.array(TflApiPresentationEntitiesJourneyPlannerFareTapSchema).exactOptional(),
})

export type TflApiPresentationEntitiesJourneyPlannerFare = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerFareSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema = z.object({
  text: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesJourneyPlannerFareCaveat = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema
>

export const TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema =
  z.object({
    destinationId: z.string().exactOptional(),
    destinationNumberOfBikes: z.int32().exactOptional(),
    destinationNumberOfEmptySlots: z.int32().exactOptional(),
    originId: z.string().exactOptional(),
    originNumberOfBikes: z.int32().exactOptional(),
    originNumberOfEmptySlots: z.int32().exactOptional(),
  })

export type TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationData =
  z.infer<
    typeof TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema
  >

export const TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema = z.object({
  from: z.string().exactOptional(),
  to: z.string().exactOptional(),
  uri: z.string().exactOptional(),
  via: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesJourneyPlannerJourneyVector = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema
>

export const TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema = z.object({
  caveats: z.array(TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema).exactOptional(),
  fares: z.array(TflApiPresentationEntitiesJourneyPlannerFareSchema).exactOptional(),
  totalCost: z.int32().exactOptional(),
})

export type TflApiPresentationEntitiesJourneyPlannerJourneyFare = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema
>

export const TflApiPresentationEntitiesPointSchema = z
  .object({
    lat: z.number().meta({ description: 'WGS84 latitude of the location.' }).exactOptional(),
    lon: z.number().meta({ description: 'WGS84 longitude of the location.' }).exactOptional(),
  })
  .meta({
    description:
      'Represents a point located at a latitude and longitude using the WGS84 co-ordinate system.',
  })

export type TflApiPresentationEntitiesPoint = z.infer<typeof TflApiPresentationEntitiesPointSchema>

export const TflApiPresentationEntitiesJourneyPlannerObstacleSchema = z.object({
  incline: z.string().exactOptional(),
  position: z.string().exactOptional(),
  stopId: z.int32().exactOptional(),
  type: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesJourneyPlannerObstacle = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerObstacleSchema
>

export const TflApiPresentationEntitiesJourneyPlannerPathSchema = z.object({
  elevation: z.array(TflApiCommonJourneyPlannerJpElevationSchema).exactOptional(),
  lineString: z.string().exactOptional(),
  stopPoints: z.array(TflApiPresentationEntitiesIdentifierSchema).exactOptional(),
})

export type TflApiPresentationEntitiesJourneyPlannerPath = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerPathSchema
>

export const TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema = z.object({
  createdDateTime: z.iso.datetime({ offset: true }).exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  lastUpdateDateTime: z.iso.datetime({ offset: true }).exactOptional(),
})

export type TflApiPresentationEntitiesJourneyPlannerPlannedWork = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema
>

export const TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema = z.object({
  direction: z
    .string()
    .meta({ description: 'The direction of the route, i.e. outbound or inbound.' })
    .exactOptional(),
  directions: z.array(z.string()).exactOptional(),
  id: z.string().meta({ description: 'The Id of the route' }).exactOptional(),
  lineIdentifier: TflApiPresentationEntitiesIdentifierSchema.exactOptional(),
  name: z.string().meta({ description: 'Name such as "72"' }).exactOptional(),
})

export type TflApiPresentationEntitiesJourneyPlannerRouteOption = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema
>

export const TflApiPresentationEntitiesJourneyPlannerLegSchema = z.object({
  arrivalPoint: TflApiPresentationEntitiesPointSchema.exactOptional(),
  arrivalTime: z.iso.datetime({ offset: true }).exactOptional(),
  departurePoint: TflApiPresentationEntitiesPointSchema.exactOptional(),
  departureTime: z.iso.datetime({ offset: true }).exactOptional(),
  disruptions: z.array(TflApiPresentationEntitiesDisruptionSchema).exactOptional(),
  distance: z.number().exactOptional(),
  duration: z.int32().exactOptional(),
  hasFixedLocations: z.boolean().meta({ readOnly: true }).exactOptional(),
  instruction: TflApiPresentationEntitiesInstructionSchema.exactOptional(),
  interChangeDuration: z.string().exactOptional(),
  interChangePosition: z.string().exactOptional(),
  isDisrupted: z.boolean().meta({ readOnly: true }).exactOptional(),
  mode: TflApiPresentationEntitiesIdentifierSchema.exactOptional(),
  obstacles: z.array(TflApiPresentationEntitiesJourneyPlannerObstacleSchema).exactOptional(),
  path: TflApiPresentationEntitiesJourneyPlannerPathSchema.exactOptional(),
  plannedWorks: z.array(TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema).exactOptional(),
  routeOptions: z.array(TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema).exactOptional(),
  scheduledArrivalTime: z.iso.datetime({ offset: true }).exactOptional(),
  scheduledDepartureTime: z.iso.datetime({ offset: true }).exactOptional(),
  speed: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesJourneyPlannerLeg = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerLegSchema
>

export const TflApiPresentationEntitiesJourneyPlannerJourneySchema = z
  .object({
    arrivalDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    duration: z.int32().exactOptional(),
    fare: TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema.exactOptional(),
    legs: z.array(TflApiPresentationEntitiesJourneyPlannerLegSchema).exactOptional(),
    startDateTime: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'Object that represents an end to end journey (see schematic).' })

export type TflApiPresentationEntitiesJourneyPlannerJourney = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerJourneySchema
>

export const TflApiPresentationEntitiesValidityPeriodSchema = z
  .object({
    fromDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the start date.' })
      .exactOptional(),
    isNow: z
      .boolean()
      .meta({ description: 'If true is a realtime status rather than planned or info' })
      .exactOptional(),
    toDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the end date.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a period for which a planned works is valid.' })

export type TflApiPresentationEntitiesValidityPeriod = z.infer<
  typeof TflApiPresentationEntitiesValidityPeriodSchema
>

export const TflApiPresentationEntitiesLineStatusSchema = z.object({
  created: z.iso.datetime({ offset: true }).exactOptional(),
  disruption: TflApiPresentationEntitiesDisruptionSchema.exactOptional(),
  id: z.int32().exactOptional(),
  lineId: z.string().exactOptional(),
  modified: z.iso.datetime({ offset: true }).exactOptional(),
  reason: z.string().exactOptional(),
  statusSeverity: z.int32().exactOptional(),
  statusSeverityDescription: z.string().exactOptional(),
  validityPeriods: z.array(TflApiPresentationEntitiesValidityPeriodSchema).exactOptional(),
})

export type TflApiPresentationEntitiesLineStatus = z.infer<
  typeof TflApiPresentationEntitiesLineStatusSchema
>

export const TflApiPresentationEntitiesMatchedRouteSchema = z
  .object({
    destination: z
      .string()
      .meta({ description: 'The Id (NaPTAN code) or the Destination StopPoint' })
      .exactOptional(),
    destinationName: z
      .string()
      .meta({ description: 'The name of the Destination StopPoint' })
      .exactOptional(),
    direction: z.string().meta({ description: 'Inbound or Outbound' }).exactOptional(),
    name: z.string().meta({ description: 'Name such as "72"' }).exactOptional(),
    originationName: z
      .string()
      .meta({ description: 'The name of the Origin StopPoint' })
      .exactOptional(),
    originator: z
      .string()
      .meta({ description: 'The Id (NaPTAN code) of the Origin StopPoint' })
      .exactOptional(),
    routeCode: z.string().meta({ description: 'The route code' }).exactOptional(),
    serviceType: z.string().meta({ description: 'Regular or Night' }).exactOptional(),
    validFrom: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The DateTime that the Service containing this Route is valid from.' })
      .exactOptional(),
    validTo: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The DateTime that the Service containing this Route is valid until.' })
      .exactOptional(),
  })
  .meta({ description: 'Description of a Route used in Route search results.' })

export type TflApiPresentationEntitiesMatchedRoute = z.infer<
  typeof TflApiPresentationEntitiesMatchedRouteSchema
>

export const TflApiPresentationEntitiesLineServiceTypeInfoSchema = z.object({
  name: z.string().exactOptional(),
  uri: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesLineServiceTypeInfo = z.infer<
  typeof TflApiPresentationEntitiesLineServiceTypeInfoSchema
>

export const TflApiPresentationEntitiesLineSchema = z.object({
  created: z.iso.datetime({ offset: true }).exactOptional(),
  crowding: TflApiPresentationEntitiesCrowdingSchema.exactOptional(),
  disruptions: z.array(TflApiPresentationEntitiesDisruptionSchema).exactOptional(),
  id: z.string().exactOptional(),
  lineStatuses: z.array(TflApiPresentationEntitiesLineStatusSchema).exactOptional(),
  modeName: z.string().exactOptional(),
  modified: z.iso.datetime({ offset: true }).exactOptional(),
  name: z.string().exactOptional(),
  routeSections: z.array(TflApiPresentationEntitiesMatchedRouteSchema).exactOptional(),
  serviceTypes: z.array(TflApiPresentationEntitiesLineServiceTypeInfoSchema).exactOptional(),
})

export type TflApiPresentationEntitiesLine = z.infer<typeof TflApiPresentationEntitiesLineSchema>

export const TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema = z.object({
  date: z.string().exactOptional(),
  time: z.string().exactOptional(),
  timeIs: z.string().exactOptional(),
  uri: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesJourneyPlannerTimeAdjustment = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema
>

export const TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema = z.object({
  earlier: TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema.exactOptional(),
  earliest: TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema.exactOptional(),
  later: TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema.exactOptional(),
  latest: TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema.exactOptional(),
})

export type TflApiPresentationEntitiesJourneyPlannerTimeAdjustments = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema
>

export const TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema = z.object({
  dateTime: z.iso.datetime({ offset: true }).exactOptional(),
  dateTimeType: z.enum(['Arriving', 'Departing']).exactOptional(),
  timeAdjustments: TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema.exactOptional(),
})

export type TflApiPresentationEntitiesJourneyPlannerSearchCriteria = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema
>

export const TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema = z
  .object({
    cycleHireDockingStationData:
      TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema.exactOptional(),
    journeyVector: TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema.exactOptional(),
    journeys: z.array(TflApiPresentationEntitiesJourneyPlannerJourneySchema).exactOptional(),
    lines: z.array(TflApiPresentationEntitiesLineSchema).exactOptional(),
    recommendedMaxAgeMinutes: z.int32().exactOptional(),
    searchCriteria: TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema.exactOptional(),
    stopMessages: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'A DTO representing a list of possible journeys.' })

export type TflApiPresentationEntitiesJourneyPlannerItineraryResult = z.infer<
  typeof TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema
>

export const TflApiPresentationEntitiesKnownJourneySchema = z.object({
  hour: z.string().exactOptional(),
  intervalId: z.int32().exactOptional(),
  minute: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesKnownJourney = z.infer<
  typeof TflApiPresentationEntitiesKnownJourneySchema
>

export const TflApiPresentationEntitiesLineRouteSectionSchema = z.object({
  destination: z.string().exactOptional(),
  direction: z.string().exactOptional(),
  fromStation: z.string().exactOptional(),
  routeId: z.int32().exactOptional(),
  serviceType: z.string().exactOptional(),
  toStation: z.string().exactOptional(),
  vehicleDestinationText: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesLineRouteSection = z.infer<
  typeof TflApiPresentationEntitiesLineRouteSectionSchema
>

export const TflApiPresentationEntitiesLineSpecificServiceTypeSchema = z.object({
  serviceType: TflApiPresentationEntitiesLineServiceTypeInfoSchema.exactOptional(),
  stopServesServiceType: z.boolean().exactOptional(),
})

export type TflApiPresentationEntitiesLineSpecificServiceType = z.infer<
  typeof TflApiPresentationEntitiesLineSpecificServiceTypeSchema
>

export const TflApiPresentationEntitiesLineServiceTypeSchema = z.object({
  lineName: z.string().exactOptional(),
  lineSpecificServiceTypes: z
    .array(TflApiPresentationEntitiesLineSpecificServiceTypeSchema)
    .exactOptional(),
})

export type TflApiPresentationEntitiesLineServiceType = z.infer<
  typeof TflApiPresentationEntitiesLineServiceTypeSchema
>

export const TflApiPresentationEntitiesMatchedRouteSectionsSchema = z.object({
  id: z.int32().exactOptional(),
})

export type TflApiPresentationEntitiesMatchedRouteSections = z.infer<
  typeof TflApiPresentationEntitiesMatchedRouteSectionsSchema
>

export const TflApiPresentationEntitiesMatchedStopSchema = z.object({
  accessibilitySummary: z.string().exactOptional(),
  direction: z.string().exactOptional(),
  hasDisruption: z.boolean().exactOptional(),
  icsId: z.string().exactOptional(),
  id: z.string().exactOptional(),
  lat: z.number().exactOptional(),
  lines: z.array(TflApiPresentationEntitiesIdentifierSchema).exactOptional(),
  lon: z.number().exactOptional(),
  modes: z.array(z.string()).exactOptional(),
  name: z.string().exactOptional(),
  parentId: z.string().exactOptional(),
  routeId: z.int32().exactOptional(),
  stationId: z.string().exactOptional(),
  status: z.boolean().exactOptional(),
  stopLetter: z.string().exactOptional(),
  stopType: z.string().exactOptional(),
  topMostParentId: z.string().exactOptional(),
  towards: z.string().exactOptional(),
  url: z.string().exactOptional(),
  zone: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesMatchedStop = z.infer<
  typeof TflApiPresentationEntitiesMatchedStopSchema
>

export const TflApiPresentationEntitiesModeSchema = z.object({
  isFarePaying: z.boolean().exactOptional(),
  isScheduledService: z.boolean().exactOptional(),
  isTflService: z.boolean().exactOptional(),
  modeName: z.string().exactOptional(),
  motType: z.string().exactOptional(),
  network: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesMode = z.infer<typeof TflApiPresentationEntitiesModeSchema>

export const TflApiPresentationEntitiesNetworkStatusSchema = z
  .object({
    message: z.string().exactOptional(),
    operator: z.string().exactOptional(),
    status: z.string().exactOptional(),
    statusLevel: z.int32().exactOptional(),
  })
  .meta({ description: 'Represent travel network status' })

export type TflApiPresentationEntitiesNetworkStatus = z.infer<
  typeof TflApiPresentationEntitiesNetworkStatusSchema
>

export const TflApiPresentationEntitiesOrderedRouteSchema = z.object({
  name: z.string().exactOptional(),
  naptanIds: z.array(z.string()).exactOptional(),
  serviceType: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesOrderedRoute = z.infer<
  typeof TflApiPresentationEntitiesOrderedRouteSchema
>

export const TflApiPresentationEntitiesServiceFrequencySchema = z.object({
  highestFrequency: z.number().exactOptional(),
  lowestFrequency: z.number().exactOptional(),
})

export type TflApiPresentationEntitiesServiceFrequency = z.infer<
  typeof TflApiPresentationEntitiesServiceFrequencySchema
>

export const TflApiPresentationEntitiesTwentyFourHourClockTimeSchema = z.object({
  hour: z.string().exactOptional(),
  minute: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesTwentyFourHourClockTime = z.infer<
  typeof TflApiPresentationEntitiesTwentyFourHourClockTimeSchema
>

export const TflApiPresentationEntitiesPeriodSchema = z.object({
  frequency: TflApiPresentationEntitiesServiceFrequencySchema.exactOptional(),
  fromTime: TflApiPresentationEntitiesTwentyFourHourClockTimeSchema.exactOptional(),
  toTime: TflApiPresentationEntitiesTwentyFourHourClockTimeSchema.exactOptional(),
  type: z.enum(['Normal', 'FrequencyHours', 'FrequencyMinutes', 'Unknown']).exactOptional(),
})

export type TflApiPresentationEntitiesPeriod = z.infer<
  typeof TflApiPresentationEntitiesPeriodSchema
>

export const TflApiPresentationEntitiesPlaceCategorySchema = z.object({
  availableKeys: z.array(z.string()).exactOptional(),
  category: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesPlaceCategory = z.infer<
  typeof TflApiPresentationEntitiesPlaceCategorySchema
>

export const TflApiPresentationEntitiesPlacePolygonSchema = z.object({
  commonName: z.string().exactOptional(),
  geoPoints: z.array(TflApiCommonGeoPointSchema).exactOptional(),
})

export type TflApiPresentationEntitiesPlacePolygon = z.infer<
  typeof TflApiPresentationEntitiesPlacePolygonSchema
>

export const TflApiPresentationEntitiesPredictionSchema = z
  .object({
    bearing: z.string().meta({ description: 'Bearing (between 0 to 359)' }).exactOptional(),
    currentLocation: z
      .string()
      .meta({ description: 'The current location of the vehicle.' })
      .exactOptional(),
    destinationName: z.string().meta({ description: 'Name of the destination' }).exactOptional(),
    destinationNaptanId: z
      .string()
      .meta({ description: "Naptan Identifier for the prediction's destination" })
      .exactOptional(),
    direction: z
      .string()
      .meta({ description: 'Direction (unified to inbound/outbound)' })
      .exactOptional(),
    expectedArrival: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The expected arrival time of the vehicle at the stop/station' })
      .exactOptional(),
    id: z.string().meta({ description: 'The identitier for the prediction' }).exactOptional(),
    lineId: z.string().meta({ description: 'Unique identifier for the Line' }).exactOptional(),
    lineName: z.string().meta({ description: 'Line Name' }).exactOptional(),
    modeName: z
      .string()
      .meta({ description: 'The mode name of the station/line the prediction relates to' })
      .exactOptional(),
    naptanId: z.string().meta({ description: 'Identifier for the prediction' }).exactOptional(),
    operationType: z
      .int32()
      .meta({
        description:
          'The type of the operation (1: is new or has been updated, 2: should be deleted from any client cache)',
      })
      .exactOptional(),
    platformName: z
      .string()
      .meta({ description: 'Platform name (for bus, this is the stop letter)' })
      .exactOptional(),
    stationName: z.string().meta({ description: 'Station name' }).exactOptional(),
    timeToLive: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The expiry time for the prediction' })
      .exactOptional(),
    timeToStation: z
      .int32()
      .meta({ description: 'Prediction of the Time to station in seconds' })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp for when the prediction was inserted/modified (source column drives what objects are broadcast on each iteration)',
      })
      .exactOptional(),
    timing: TflApiPresentationEntitiesPredictionTimingSchema.exactOptional(),
    towards: z
      .string()
      .meta({
        description:
          'Routing information or other descriptive text about the path of the vehicle towards the destination',
      })
      .exactOptional(),
    vehicleId: z
      .string()
      .meta({
        description:
          'The actual vehicle in transit (for train modes, the leading car of the rolling set)',
      })
      .exactOptional(),
  })
  .meta({ description: 'DTO to capture the prediction details' })

export type TflApiPresentationEntitiesPrediction = z.infer<
  typeof TflApiPresentationEntitiesPredictionSchema
>

export const TflApiPresentationEntitiesRedirectSchema = z.object({
  active: z.boolean().exactOptional(),
  longUrl: z.string().exactOptional(),
  shortUrl: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesRedirect = z.infer<
  typeof TflApiPresentationEntitiesRedirectSchema
>

export const TflApiPresentationEntitiesRoadCorridorSchema = z.object({
  bounds: z
    .string()
    .meta({
      description:
        'The Bounds of the Corridor, given by the south-east followed by the north-west co-ordinate\r\n            pair in geoJSON format e.g. "[[-1.241531,51.242151],[1.641223,53.765721]]"',
    })
    .exactOptional(),
  displayName: z
    .string()
    .meta({
      description:
        'The display name of the Corridor e.g. "North Circular (A406)". This\r\n            may be identical to the Id.',
    })
    .exactOptional(),
  envelope: z
    .string()
    .meta({
      description:
        'The Envelope of the Corridor, given by the corner co-ordinates of a rectangular (four-point) polygon\r\n            in geoJSON format e.g. "[[-1.241531,51.242151],[-1.241531,53.765721],[1.641223,53.765721],[1.641223,51.242151]]"',
    })
    .exactOptional(),
  group: z
    .string()
    .meta({
      description:
        'The group name of the Corridor e.g. "Central London". Most corridors are not grouped, in which case this field can be null.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The Id of the Corridor e.g. "A406"' }).exactOptional(),
  statusAggregationEndDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The end of the period over which status has been aggregated, or null if this is the current corridor status.',
    })
    .exactOptional(),
  statusAggregationStartDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start of the period over which status has been aggregated, or null if this is the current corridor status.',
    })
    .exactOptional(),
  statusSeverity: z
    .string()
    .meta({ description: 'Standard multi-mode status severity code' })
    .exactOptional(),
  statusSeverityDescription: z
    .string()
    .meta({ description: 'Description of the status severity as applied to RoadCorridors' })
    .exactOptional(),
  url: z.string().meta({ description: 'URL to retrieve this Corridor.' }).exactOptional(),
})

export type TflApiPresentationEntitiesRoadCorridor = z.infer<
  typeof TflApiPresentationEntitiesRoadCorridorSchema
>

export const TflApiPresentationEntitiesRoadDisruptionScheduleSchema = z.object({
  endTime: z.iso.datetime({ offset: true }).exactOptional(),
  startTime: z.iso.datetime({ offset: true }).exactOptional(),
})

export type TflApiPresentationEntitiesRoadDisruptionSchedule = z.infer<
  typeof TflApiPresentationEntitiesRoadDisruptionScheduleSchema
>

export const TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema = z.object({
  endDate: z.iso.datetime({ offset: true }).exactOptional(),
  endTime: z.string().exactOptional(),
  id: z.int32().exactOptional(),
  polygon: SystemDataSpatialDbGeographySchema.exactOptional(),
  roadDisruptionId: z.string().exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
  startTime: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesRoadDisruptionImpactArea = z.infer<
  typeof TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema
>

export const TflApiPresentationEntitiesRoadDisruptionLineSchema = z.object({
  endDate: z.iso.datetime({ offset: true }).exactOptional(),
  endTime: z.string().exactOptional(),
  id: z.int32().exactOptional(),
  isDiversion: z.boolean().exactOptional(),
  multiLineString: SystemDataSpatialDbGeographySchema.exactOptional(),
  roadDisruptionId: z.string().exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
  startTime: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesRoadDisruptionLine = z.infer<
  typeof TflApiPresentationEntitiesRoadDisruptionLineSchema
>

export const TflApiPresentationEntitiesRoadProjectSchema = z.object({
  boroughsBenefited: z.array(z.string()).exactOptional(),
  constructionEndDate: z.iso.datetime({ offset: true }).exactOptional(),
  constructionStartDate: z.iso.datetime({ offset: true }).exactOptional(),
  consultationEndDate: z.iso.datetime({ offset: true }).exactOptional(),
  consultationPageUrl: z.string().exactOptional(),
  consultationStartDate: z.iso.datetime({ offset: true }).exactOptional(),
  contactEmail: z.string().exactOptional(),
  contactName: z.string().exactOptional(),
  cycleSuperhighwayId: z.string().exactOptional(),
  externalPageUrl: z.string().exactOptional(),
  phase: z
    .enum(['Unscoped', 'Concept', 'ConsultationEnded', 'Consultation', 'Construction', 'Complete'])
    .exactOptional(),
  projectDescription: z.string().exactOptional(),
  projectId: z.string().exactOptional(),
  projectName: z.string().exactOptional(),
  projectPageUrl: z.string().exactOptional(),
  projectSummaryPageUrl: z.string().exactOptional(),
  schemeName: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesRoadProject = z.infer<
  typeof TflApiPresentationEntitiesRoadProjectSchema
>

export const TflApiPresentationEntitiesStreetSegmentSchema = z.object({
  lineString: z
    .string()
    .meta({
      description:
        'geoJSON formatted LineString containing two latitude/longitude (WGS84) pairs that identify the start and end points of the street segment.',
    })
    .exactOptional(),
  sourceSystemId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The ID from the source system of the disruption that this street belongs to.',
    })
    .exactOptional(),
  sourceSystemKey: z
    .string()
    .meta({
      description: 'The key of the source system of the disruption that this street belongs to.',
    })
    .exactOptional(),
  toid: z
    .string()
    .meta({
      description:
        'A 16 digit unique integer identifying a OS ITN (Ordnance Survey Integrated Transport Network) road link.',
    })
    .exactOptional(),
})

export type TflApiPresentationEntitiesStreetSegment = z.infer<
  typeof TflApiPresentationEntitiesStreetSegmentSchema
>

export const TflApiPresentationEntitiesStreetSchema = z.object({
  closure: z
    .string()
    .meta({
      description:
        'Type of road closure. Some example values:\r\n            Open = road is open, not blocked, not closed, not restricted. It maybe that the disruption has been moved out of the carriageway.\r\n            Partial Closure = road is partially blocked, closed or restricted. \r\n            Full Closure = road is fully blocked or closed.',
    })
    .exactOptional(),
  directions: z
    .string()
    .meta({
      description:
        'The direction of the disruption on the street. Some example values:\r\n            All Directions\r\n            All Approaches\r\n            Clockwise\r\n            Anti-Clockwise\r\n            Northbound\r\n            Eastbound\r\n            Southbound\r\n            Westbound\r\n            Both Directions',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Street name' }).exactOptional(),
  segments: z
    .array(TflApiPresentationEntitiesStreetSegmentSchema)
    .meta({
      description: 'Geographic description of the sections of this street that are affected.',
    })
    .exactOptional(),
  sourceSystemId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The ID from the source system of the disruption that this street belongs to.',
    })
    .exactOptional(),
  sourceSystemKey: z
    .string()
    .meta({
      description: 'The key of the source system of the disruption that this street belongs to.',
    })
    .exactOptional(),
})

export type TflApiPresentationEntitiesStreet = z.infer<
  typeof TflApiPresentationEntitiesStreetSchema
>

export const TflApiPresentationEntitiesRoadDisruptionSchema = z.object({
  category: z
    .string()
    .meta({ description: 'Describes the nature of disruption e.g. Traffic Incidents, Works' })
    .exactOptional(),
  comments: z
    .string()
    .meta({
      description:
        'Full text of comments describing the disruption, including details of any road closures and diversions, where appropriate.',
    })
    .exactOptional(),
  corridorIds: z
    .array(z.string())
    .meta({ description: 'The Ids of affected corridors, if any.' })
    .exactOptional(),
  currentUpdate: z
    .string()
    .meta({
      description:
        'Text of the most recent update from the LSTCC on the state of the\r\n             disruption, including the current traffic impact and any advice to\r\n             road users.',
    })
    .exactOptional(),
  currentUpdateDateTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time when the last CurrentUpdate description was recorded, \r\n            or null if no CurrentUpdate has been applied.',
    })
    .exactOptional(),
  endDateTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time on which the disruption ended. For planned disruptions, this date will have a valid value. For unplanned \r\n            disruptions in progress, this field will be omitted.',
    })
    .exactOptional(),
  geography: SystemDataSpatialDbGeographySchema.exactOptional(),
  geometry: SystemDataSpatialDbGeographySchema.exactOptional(),
  hasClosures: z
    .boolean()
    .meta({
      description:
        'True if any of the affected Streets have a "Full Closure" status, false otherwise. A RoadDisruption that has HasClosures is considered a \r\n            Severe or Serious disruption for severity filtering purposes.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier for the road disruption' }).exactOptional(),
  isProvisional: z
    .boolean()
    .meta({
      description: 'True if the disruption is planned on a future date that is open to change',
    })
    .exactOptional(),
  lastModifiedTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time on which the disruption was last modified in the system. This information can reliably be used by a developer to quickly\r\n            compare two instances of the same disruption to determine if it has been changed.',
    })
    .exactOptional(),
  levelOfInterest: z
    .string()
    .meta({
      description:
        'This describes the level of potential impact on traffic operations of the disruption. \r\n            High = e.g. a one-off disruption on a major or high profile route which will require a high level of operational attention \r\n            Medium = This is the default value \r\n            Low = e.g. a frequently occurring disruption which is well known',
    })
    .exactOptional(),
  linkText: z.string().meta({ description: 'The text of any associated link' }).exactOptional(),
  linkUrl: z.string().meta({ description: 'The url of any associated link' }).exactOptional(),
  location: z
    .string()
    .meta({
      description:
        'Main road name / number (borough) or preset area name where the disruption is located. This might be useful for a map popup where space is limited.',
    })
    .exactOptional(),
  ordinal: z
    .int32()
    .meta({
      description:
        'An ordinal of the disruption based on severity, level of interest and corridor.',
    })
    .exactOptional(),
  point: z
    .string()
    .meta({
      description:
        'Latitude and longitude (WGS84) of the centroid of the disruption, stored in a geoJSON-formatted string.',
    })
    .exactOptional(),
  publishEndDate: z.iso.datetime({ offset: true }).exactOptional(),
  publishStartDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'TDM Additional properties' })
    .exactOptional(),
  recurringSchedules: z
    .array(TflApiPresentationEntitiesRoadDisruptionScheduleSchema)
    .exactOptional(),
  roadDisruptionImpactAreas: z
    .array(TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema)
    .exactOptional(),
  roadDisruptionLines: z.array(TflApiPresentationEntitiesRoadDisruptionLineSchema).exactOptional(),
  roadProject: TflApiPresentationEntitiesRoadProjectSchema.exactOptional(),
  severity: z
    .string()
    .meta({ description: 'A description of the severity of the disruption.' })
    .exactOptional(),
  startDateTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time which the disruption started. For a planned disruption (i.e. planned road works) this date will be in the future.\r\n            For unplanned disruptions, this will default to the date on which the disruption was first recorded, but may be adjusted by the operator.',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'This describes the status of the disruption.  \r\n            Active = currently in progress \r\n            Active Long Term = currently in progress and long term\r\n            Scheduled = scheduled to start within the next 180 days\r\n            Recurring Works = planned maintenance works that follow a regular routine or pattern and whose next occurrence is to start within the next 180 days.\r\n            Recently Cleared = recently cleared in the last 24 hours\r\n            Note that the status of Scheduled or Recurring Works disruptions will change to Active when they start, and will change status again when they end.',
    })
    .exactOptional(),
  streets: z
    .array(TflApiPresentationEntitiesStreetSchema)
    .meta({ description: 'A collection of zero or more streets affected by the disruption.' })
    .exactOptional(),
  subCategory: z
    .string()
    .meta({
      description: 'Describes the sub-category of disruption e.g. Collapsed Manhole, Abnormal Load',
    })
    .exactOptional(),
  timeFrame: z.string().exactOptional(),
  url: z.string().meta({ description: 'URL to retrieve this road disruption' }).exactOptional(),
})

export type TflApiPresentationEntitiesRoadDisruption = z.infer<
  typeof TflApiPresentationEntitiesRoadDisruptionSchema
>

export const TflApiPresentationEntitiesRouteSearchMatchSchema = z.object({
  id: z.string().exactOptional(),
  lat: z.number().exactOptional(),
  lineId: z.string().exactOptional(),
  lineName: z.string().exactOptional(),
  lineRouteSection: z.array(TflApiPresentationEntitiesLineRouteSectionSchema).exactOptional(),
  lon: z.number().exactOptional(),
  matchedRouteSections: z
    .array(TflApiPresentationEntitiesMatchedRouteSectionsSchema)
    .exactOptional(),
  matchedStops: z.array(TflApiPresentationEntitiesMatchedStopSchema).exactOptional(),
  mode: z.string().exactOptional(),
  name: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesRouteSearchMatch = z.infer<
  typeof TflApiPresentationEntitiesRouteSearchMatchSchema
>

export const TflApiPresentationEntitiesRouteSearchResponseSchema = z.object({
  input: z.string().exactOptional(),
  searchMatches: z.array(TflApiPresentationEntitiesRouteSearchMatchSchema).exactOptional(),
})

export type TflApiPresentationEntitiesRouteSearchResponse = z.infer<
  typeof TflApiPresentationEntitiesRouteSearchResponseSchema
>

export const TflApiPresentationEntitiesStopPointSequenceSchema = z.object({
  branchId: z.int32().meta({ description: 'The id of this branch.' }).exactOptional(),
  direction: z.string().exactOptional(),
  lineId: z.string().exactOptional(),
  lineName: z.string().exactOptional(),
  nextBranchIds: z
    .array(z.int32())
    .meta({
      description:
        'The ids of the next branch(es) in the sequence. Note that the next and previous branch id can be\r\n            identical in the case of a looped route e.g. the Circle line.',
    })
    .exactOptional(),
  prevBranchIds: z
    .array(z.int32())
    .meta({
      description:
        'The ids of the previous branch(es) in the sequence. Note that the next and previous branch id can be\r\n            identical in the case of a looped route e.g. the Circle line.',
    })
    .exactOptional(),
  serviceType: z.enum(['Regular', 'Night']).exactOptional(),
  stopPoint: z.array(TflApiPresentationEntitiesMatchedStopSchema).exactOptional(),
})

export type TflApiPresentationEntitiesStopPointSequence = z.infer<
  typeof TflApiPresentationEntitiesStopPointSequenceSchema
>

export const TflApiPresentationEntitiesRouteSequenceSchema = z.object({
  direction: z.string().exactOptional(),
  isOutboundOnly: z.boolean().exactOptional(),
  lineId: z.string().exactOptional(),
  lineName: z.string().exactOptional(),
  lineStrings: z.array(z.string()).exactOptional(),
  mode: z.string().exactOptional(),
  orderedLineRoutes: z.array(TflApiPresentationEntitiesOrderedRouteSchema).exactOptional(),
  stations: z.array(TflApiPresentationEntitiesMatchedStopSchema).exactOptional(),
  stopPointSequences: z.array(TflApiPresentationEntitiesStopPointSequenceSchema).exactOptional(),
})

export type TflApiPresentationEntitiesRouteSequence = z.infer<
  typeof TflApiPresentationEntitiesRouteSequenceSchema
>

export const TflApiPresentationEntitiesScheduleSchema = z.object({
  firstJourney: TflApiPresentationEntitiesKnownJourneySchema.exactOptional(),
  knownJourneys: z.array(TflApiPresentationEntitiesKnownJourneySchema).exactOptional(),
  lastJourney: TflApiPresentationEntitiesKnownJourneySchema.exactOptional(),
  name: z.string().exactOptional(),
  periods: z.array(TflApiPresentationEntitiesPeriodSchema).exactOptional(),
})

export type TflApiPresentationEntitiesSchedule = z.infer<
  typeof TflApiPresentationEntitiesScheduleSchema
>

export const TflApiPresentationEntitiesSearchMatchSchema = z.object({
  id: z.string().exactOptional(),
  lat: z.number().exactOptional(),
  lon: z.number().exactOptional(),
  name: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesSearchMatch = z.infer<
  typeof TflApiPresentationEntitiesSearchMatchSchema
>

export const TflApiPresentationEntitiesSearchResponseSchema = z.object({
  from: z.int32().exactOptional(),
  matches: z.array(TflApiPresentationEntitiesSearchMatchSchema).exactOptional(),
  maxScore: z.number().exactOptional(),
  page: z.int32().exactOptional(),
  pageSize: z.int32().exactOptional(),
  provider: z.string().exactOptional(),
  query: z.string().exactOptional(),
  total: z.int32().exactOptional(),
})

export type TflApiPresentationEntitiesSearchResponse = z.infer<
  typeof TflApiPresentationEntitiesSearchResponseSchema
>

export const TflApiPresentationEntitiesStationIntervalSchema = z.object({
  id: z.string().exactOptional(),
  intervals: z.array(TflApiPresentationEntitiesIntervalSchema).exactOptional(),
})

export type TflApiPresentationEntitiesStationInterval = z.infer<
  typeof TflApiPresentationEntitiesStationIntervalSchema
>

export const TflApiPresentationEntitiesStatusSeveritySchema = z.object({
  description: z.string().exactOptional(),
  modeName: z.string().exactOptional(),
  severityLevel: z.int32().exactOptional(),
})

export type TflApiPresentationEntitiesStatusSeverity = z.infer<
  typeof TflApiPresentationEntitiesStatusSeveritySchema
>

export const TflApiPresentationEntitiesStopPointCategorySchema = z.object({
  availableKeys: z.array(z.string()).exactOptional(),
  category: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesStopPointCategory = z.infer<
  typeof TflApiPresentationEntitiesStopPointCategorySchema
>

export const TflApiPresentationEntitiesStopPointRouteSectionSchema = z.object({
  destinationName: z.string().exactOptional(),
  direction: z.string().exactOptional(),
  isActive: z.boolean().exactOptional(),
  lineId: z.string().exactOptional(),
  lineString: z.string().exactOptional(),
  mode: z.string().exactOptional(),
  naptanId: z.string().exactOptional(),
  routeSectionName: z.string().exactOptional(),
  serviceType: z.string().exactOptional(),
  validFrom: z.iso.datetime({ offset: true }).exactOptional(),
  validTo: z.iso.datetime({ offset: true }).exactOptional(),
  vehicleDestinationText: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesStopPointRouteSection = z.infer<
  typeof TflApiPresentationEntitiesStopPointRouteSectionSchema
>

export const TflApiPresentationEntitiesStopPointsResponseSchema = z
  .object({
    centrePoint: z
      .array(z.number())
      .meta({ description: 'The centre latitude/longitude of this list of StopPoints' })
      .exactOptional(),
    page: z.int32().meta({ description: 'The index of this page' }).exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'The maximum size of the page in this response i.e. the maximum number of StopPoints',
      })
      .exactOptional(),
    stopPoints: z
      .array(TflApiPresentationEntitiesStopPointSchema)
      .meta({ description: 'Collection of stop points' })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The total number of StopPoints available across all pages' })
      .exactOptional(),
  })
  .meta({ description: 'A paged response containing StopPoints' })

export type TflApiPresentationEntitiesStopPointsResponse = z.infer<
  typeof TflApiPresentationEntitiesStopPointsResponseSchema
>

export const TflApiPresentationEntitiesTimetableRouteSchema = z.object({
  schedules: z.array(TflApiPresentationEntitiesScheduleSchema).exactOptional(),
  stationIntervals: z.array(TflApiPresentationEntitiesStationIntervalSchema).exactOptional(),
})

export type TflApiPresentationEntitiesTimetableRoute = z.infer<
  typeof TflApiPresentationEntitiesTimetableRouteSchema
>

export const TflApiPresentationEntitiesTimetableSchema = z.object({
  departureStopId: z.string().exactOptional(),
  routes: z.array(TflApiPresentationEntitiesTimetableRouteSchema).exactOptional(),
})

export type TflApiPresentationEntitiesTimetable = z.infer<
  typeof TflApiPresentationEntitiesTimetableSchema
>

export const TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema = z.object({
  description: z.string().exactOptional(),
  uri: z.string().exactOptional(),
})

export type TflApiPresentationEntitiesTimetablesDisambiguationOption = z.infer<
  typeof TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema
>

export const TflApiPresentationEntitiesTimetablesDisambiguationSchema = z.object({
  disambiguationOptions: z
    .array(TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema)
    .exactOptional(),
})

export type TflApiPresentationEntitiesTimetablesDisambiguation = z.infer<
  typeof TflApiPresentationEntitiesTimetablesDisambiguationSchema
>

export const TflApiPresentationEntitiesTimetableResponseSchema = z.object({
  direction: z.string().exactOptional(),
  disambiguation: TflApiPresentationEntitiesTimetablesDisambiguationSchema.exactOptional(),
  lineId: z.string().exactOptional(),
  lineName: z.string().exactOptional(),
  pdfUrl: z.string().exactOptional(),
  stations: z.array(TflApiPresentationEntitiesMatchedStopSchema).exactOptional(),
  statusErrorMessage: z.string().exactOptional(),
  stops: z.array(TflApiPresentationEntitiesMatchedStopSchema).exactOptional(),
  timetable: TflApiPresentationEntitiesTimetableSchema.exactOptional(),
})

export type TflApiPresentationEntitiesTimetableResponse = z.infer<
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

export const getAccidentStatsYearHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema),
})

export const getAirQualityHandler = defineHandler({ response: SystemObjectSchema })

export const getBikePointHandler = defineHandler({
  response: z.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getBikePointSearchHandler = defineHandler({
  query: z.object({ query: z.string() }),
  response: z.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getBikePointIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: TflApiPresentationEntitiesPlaceSchema,
})

export const getCabwiseSearchHandler = defineHandler({
  query: z.object({
    lat: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    lon: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    optype: z.string().exactOptional(),
    wc: z.string().exactOptional(),
    radius: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    legacyFormat: z.stringbool().exactOptional(),
    forceXml: z.stringbool().exactOptional(),
    twentyFourSevenOnly: z.stringbool().exactOptional(),
  }),
  response: SystemObjectSchema,
})

export const getJourneyJourneyResultsFromToToHandler = defineHandler({
  param: z.object({ from: z.string(), to: z.string() }),
  query: z.object({
    via: z.string().exactOptional(),
    nationalSearch: z.stringbool().exactOptional(),
    date: z.string().exactOptional(),
    time: z.string().exactOptional(),
    timeIs: z.enum(['Arriving', 'Departing']).exactOptional(),
    journeyPreference: z.enum(['LeastInterchange', 'LeastTime', 'LeastWalking']).exactOptional(),
    mode: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    accessibilityPreference: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'NoRequirements',
            'NoSolidStairs',
            'NoEscalators',
            'NoElevators',
            'StepFreeToVehicle',
            'StepFreeToPlatform',
          ]),
        ),
      )
      .exactOptional(),
    fromName: z.string().exactOptional(),
    toName: z.string().exactOptional(),
    viaName: z.string().exactOptional(),
    maxTransferMinutes: z.string().exactOptional(),
    maxWalkingMinutes: z.string().exactOptional(),
    walkingSpeed: z.enum(['Slow', 'Average', 'Fast']).exactOptional(),
    cyclePreference: z
      .enum(['None', 'LeaveAtStation', 'TakeOnTransport', 'AllTheWay', 'CycleHire'])
      .exactOptional(),
    adjustment: z.string().exactOptional(),
    bikeProficiency: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['Easy', 'Moderate', 'Fast'])),
      )
      .exactOptional(),
    alternativeCycle: z.stringbool().exactOptional(),
    alternativeWalking: z.stringbool().exactOptional(),
    applyHtmlMarkup: z.stringbool().exactOptional(),
    useMultiModalCall: z.stringbool().exactOptional(),
    walkingOptimization: z.stringbool().exactOptional(),
    taxiOnlyTrip: z.stringbool().exactOptional(),
    routeBetweenEntrances: z.stringbool().exactOptional(),
    useRealTimeLiveArrivals: z.stringbool().exactOptional(),
    calcOneDirection: z.stringbool().exactOptional(),
  }),
  response: TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
})

export const getJourneyMetaModesHandler = defineHandler({
  response: z.array(TflApiPresentationEntitiesModeSchema),
})

export const getLineMetaDisruptionCategoriesHandler = defineHandler({
  response: z.array(z.string()),
})

export const getLineMetaModesHandler = defineHandler({
  response: z.array(TflApiPresentationEntitiesModeSchema),
})

export const getLineMetaServiceTypesHandler = defineHandler({ response: z.array(z.string()) })

export const getLineMetaSeverityHandler = defineHandler({
  response: z.array(TflApiPresentationEntitiesStatusSeveritySchema),
})

export const getLineModeModesHandler = defineHandler({
  param: z.object({
    modes: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineModeModesDisruptionHandler = defineHandler({
  param: z.object({
    modes: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(TflApiPresentationEntitiesDisruptionSchema),
})

export const getLineModeModesRouteHandler = defineHandler({
  param: z.object({
    modes: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  query: z.object({
    serviceTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['Regular', 'Night'])),
      )
      .exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineModeModesStatusHandler = defineHandler({
  param: z.object({
    modes: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  query: z.object({
    detail: z.stringbool().exactOptional(),
    severityLevel: z.string().exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineRouteHandler = defineHandler({
  query: z.object({
    serviceTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['Regular', 'Night'])),
      )
      .exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineSearchQueryHandler = defineHandler({
  param: z.object({ query: z.string() }),
  query: z.object({
    modes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    serviceTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['Regular', 'Night'])),
      )
      .exactOptional(),
  }),
  response: TflApiPresentationEntitiesRouteSearchResponseSchema,
})

export const getLineStatusSeverityHandler = defineHandler({
  param: z.object({
    severity: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineIdsHandler = defineHandler({
  param: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineIdsArrivalsStopPointIdHandler = defineHandler({
  param: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    stopPointId: z.string(),
  }),
  query: z.object({
    direction: z.enum(['inbound', 'outbound', 'all']).exactOptional(),
    destinationStationId: z.string().exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesPredictionSchema),
})

export const getLineIdsDisruptionHandler = defineHandler({
  param: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(TflApiPresentationEntitiesDisruptionSchema),
})

export const getLineIdsRouteHandler = defineHandler({
  param: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  query: z.object({
    serviceTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['Regular', 'Night'])),
      )
      .exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineIdsStatusHandler = defineHandler({
  param: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  query: z.object({ detail: z.stringbool().exactOptional() }),
  response: z.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineIdsStatusStartDateToEndDateHandler = defineHandler({
  param: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    StartDate: z.string(),
    EndDate: z.string(),
  }),
  query: z.object({
    detail: z.stringbool().exactOptional(),
    startDate: z.string(),
    endDate: z.string(),
    'dateRange.startDate': z.iso.datetime({ offset: true }).exactOptional(),
    'dateRange.endDate': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineIdRouteSequenceDirectionHandler = defineHandler({
  param: z.object({ id: z.string(), direction: z.enum(['inbound', 'outbound', 'all']) }),
  query: z.object({
    serviceTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['Regular', 'Night'])),
      )
      .exactOptional(),
    excludeCrowding: z.stringbool().exactOptional(),
  }),
  response: TflApiPresentationEntitiesRouteSequenceSchema,
})

export const getLineIdStopPointsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ tflOperatedNationalRailStationsOnly: z.stringbool().exactOptional() }),
  response: z.array(TflApiPresentationEntitiesStopPointSchema),
})

export const getLineIdTimetableFromStopPointIdHandler = defineHandler({
  param: z.object({ fromStopPointId: z.string(), id: z.string() }),
  response: TflApiPresentationEntitiesTimetableResponseSchema,
})

export const getLineIdTimetableFromStopPointIdToToStopPointIdHandler = defineHandler({
  param: z.object({ fromStopPointId: z.string(), id: z.string(), toStopPointId: z.string() }),
  response: TflApiPresentationEntitiesTimetableResponseSchema,
})

export const getModeActiveServiceTypesHandler = defineHandler({
  response: z.array(TflApiPresentationEntitiesActiveServiceTypeSchema),
})

export const getModeModeArrivalsHandler = defineHandler({
  param: z.object({ mode: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesPredictionSchema),
})

export const getOccupancyBikePointsIdsHandler = defineHandler({
  param: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(TflApiPresentationEntitiesBikePointOccupancySchema),
})

export const getOccupancyCarParkHandler = defineHandler({
  response: z.array(TflApiPresentationEntitiesCarParkOccupancySchema),
})

export const getOccupancyCarParkIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: TflApiPresentationEntitiesCarParkOccupancySchema,
})

export const getOccupancyChargeConnectorHandler = defineHandler({
  response: z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
})

export const getOccupancyChargeConnectorIdsHandler = defineHandler({
  param: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
})

export const getPlaceHandler = defineHandler({
  query: z.object({
    radius: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    categories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    includeChildren: z.stringbool().exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    activeOnly: z.stringbool().exactOptional(),
    numberOfPlacesToReturn: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'placeGeo.swLat': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'placeGeo.swLon': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'placeGeo.neLat': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'placeGeo.neLon': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'placeGeo.lat': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'placeGeo.lon': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesStopPointSchema),
})

export const getPlaceAddressStreetsPostcodeHandler = defineHandler({
  param: z.object({ Postcode: z.string() }),
  query: z.object({
    postcode: z.string(),
    'postcodeInput.postcode': z
      .string()
      .regex(
        /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
      )
      .exactOptional(),
  }),
  response: SystemObjectSchema,
})

export const getPlaceMetaCategoriesHandler = defineHandler({
  response: z.array(TflApiPresentationEntitiesPlaceCategorySchema),
})

export const getPlaceMetaPlaceTypesHandler = defineHandler({
  response: z.array(TflApiPresentationEntitiesPlaceCategorySchema),
})

export const getPlaceSearchHandler = defineHandler({
  query: z.object({
    name: z.string(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getPlaceTypeTypesHandler = defineHandler({
  param: z.object({
    types: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  query: z.object({ activeOnly: z.stringbool().exactOptional() }),
  response: z.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getPlaceIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ includeChildren: z.stringbool().exactOptional() }),
  response: z.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getPlaceTypeAtLatLonHandler = defineHandler({
  param: z.object({
    type: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    Lat: z.string(),
    Lon: z.string(),
  }),
  query: z.object({
    lat: z.string(),
    lon: z.string(),
    'location.lat': z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    'location.lon': z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: SystemObjectSchema,
})

export const getPlaceTypeOverlayZLatLonWidthHeightHandler = defineHandler({
  param: z.object({
    z: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    type: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    width: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    height: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    Lat: z.string(),
    Lon: z.string(),
  }),
  query: z.object({
    lat: z.string(),
    lon: z.string(),
    'location.lat': z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    'location.lon': z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: SystemObjectSchema,
})

export const getRoadHandler = defineHandler({
  response: z.array(TflApiPresentationEntitiesRoadCorridorSchema),
})

export const getRoadMetaCategoriesHandler = defineHandler({ response: z.array(z.string()) })

export const getRoadMetaSeveritiesHandler = defineHandler({
  response: z.array(TflApiPresentationEntitiesStatusSeveritySchema),
})

export const getRoadAllDisruptionDisruptionIdsHandler = defineHandler({
  param: z.object({
    disruptionIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  query: z.object({ stripContent: z.stringbool().exactOptional() }),
  response: TflApiPresentationEntitiesRoadDisruptionSchema,
})

export const getRoadAllStreetDisruptionHandler = defineHandler({
  query: z.object({
    startDate: z.iso.datetime({ offset: true }),
    endDate: z.iso.datetime({ offset: true }),
  }),
  response: SystemObjectSchema,
})

export const getRoadIdsHandler = defineHandler({
  param: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(TflApiPresentationEntitiesRoadCorridorSchema),
})

export const getRoadIdsDisruptionHandler = defineHandler({
  param: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  query: z.object({
    stripContent: z.stringbool().exactOptional(),
    severities: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    categories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    closures: z.stringbool().exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesRoadDisruptionSchema),
})

export const getRoadIdsStatusHandler = defineHandler({
  param: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  query: z.object({
    'dateRangeNullable.startDate': z.iso.datetime({ offset: true }).exactOptional(),
    'dateRangeNullable.endDate': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesRoadCorridorSchema),
})

export const getSearchHandler = defineHandler({
  query: z.object({ query: z.string() }),
  response: TflApiPresentationEntitiesSearchResponseSchema,
})

export const getSearchBusSchedulesHandler = defineHandler({
  query: z.object({ query: z.string() }),
  response: TflApiPresentationEntitiesSearchResponseSchema,
})

export const getSearchMetaCategoriesHandler = defineHandler({ response: z.array(z.string()) })

export const getSearchMetaSearchProvidersHandler = defineHandler({ response: z.array(z.string()) })

export const getSearchMetaSortsHandler = defineHandler({ response: z.array(z.string()) })

export const getStopPointHandler = defineHandler({
  query: z.object({
    stopTypes: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    useStopPointHierarchy: z.stringbool().exactOptional(),
    modes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    categories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    returnLines: z.stringbool().exactOptional(),
    'location.lat': z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    'location.lon': z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: TflApiPresentationEntitiesStopPointsResponseSchema,
})

export const getStopPointMetaCategoriesHandler = defineHandler({
  response: z.array(TflApiPresentationEntitiesStopPointCategorySchema),
})

export const getStopPointMetaModesHandler = defineHandler({
  response: z.array(TflApiPresentationEntitiesModeSchema),
})

export const getStopPointMetaStopTypesHandler = defineHandler({ response: z.array(z.string()) })

export const getStopPointModeModesHandler = defineHandler({
  param: z.object({
    modes: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: TflApiPresentationEntitiesStopPointsResponseSchema,
})

export const getStopPointModeModesDisruptionHandler = defineHandler({
  param: z.object({
    modes: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  query: z.object({ includeRouteBlockedStops: z.stringbool().exactOptional() }),
  response: z.array(TflApiPresentationEntitiesDisruptedPointSchema),
})

export const getStopPointSearchHandler = defineHandler({
  query: z.object({
    query: z.string(),
    modes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    faresOnly: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    lines: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    includeHubs: z.stringbool().exactOptional(),
    tflOperatedNationalRailStationsOnly: z.stringbool().exactOptional(),
  }),
  response: TflApiPresentationEntitiesSearchResponseSchema,
})

export const getStopPointSearchQueryHandler = defineHandler({
  param: z.object({ query: z.string() }),
  query: z.object({
    modes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    faresOnly: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    lines: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    includeHubs: z.stringbool().exactOptional(),
    tflOperatedNationalRailStationsOnly: z.stringbool().exactOptional(),
  }),
  response: TflApiPresentationEntitiesSearchResponseSchema,
})

export const getStopPointServiceTypesHandler = defineHandler({
  query: z.object({
    id: z.string(),
    lineIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    modes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesLineServiceTypeSchema),
})

export const getStopPointSmsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ output: z.string().exactOptional() }),
  response: SystemObjectSchema,
})

export const getStopPointTypeTypesHandler = defineHandler({
  param: z.object({
    types: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(TflApiPresentationEntitiesStopPointSchema),
})

export const getStopPointTypeTypesPagePageHandler = defineHandler({
  param: z.object({
    types: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    page: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(TflApiPresentationEntitiesStopPointSchema),
})

export const getStopPointIdsHandler = defineHandler({
  param: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  query: z.object({ includeCrowdingData: z.stringbool().exactOptional() }),
  response: z.array(TflApiPresentationEntitiesStopPointSchema),
})

export const getStopPointIdsDisruptionHandler = defineHandler({
  param: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  query: z.object({
    getFamily: z.stringbool().exactOptional(),
    includeRouteBlockedStops: z.stringbool().exactOptional(),
    flattenResponse: z.stringbool().exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesDisruptedPointSchema),
})

export const getStopPointIdArrivalDeparturesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    lineIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(TflApiPresentationEntitiesArrivalDepartureSchema),
})

export const getStopPointIdArrivalsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(TflApiPresentationEntitiesPredictionSchema),
})

export const getStopPointIdCanReachOnLineLineIdHandler = defineHandler({
  param: z.object({ id: z.string(), lineId: z.string() }),
  query: z.object({
    serviceTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['Regular', 'Night'])),
      )
      .exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesStopPointSchema),
})

export const getStopPointIdCrowdingLineHandler = defineHandler({
  param: z.object({ id: z.string(), line: z.string() }),
  query: z.object({ direction: z.enum(['inbound', 'outbound', 'all']) }),
  response: z.array(TflApiPresentationEntitiesStopPointSchema),
})

export const getStopPointIdDirectionToToStopPointIdHandler = defineHandler({
  param: z.object({ id: z.string(), toStopPointId: z.string() }),
  query: z.object({ lineId: z.string().exactOptional() }),
  response: z.string(),
})

export const getStopPointIdRouteHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    serviceTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['Regular', 'Night'])),
      )
      .exactOptional(),
  }),
  response: z.array(TflApiPresentationEntitiesStopPointRouteSectionSchema),
})

export const getStopPointIdPlaceTypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    placeTypes: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getStopPointStopPointIdCarParksHandler = defineHandler({
  param: z.object({ stopPointId: z.string() }),
  response: z.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getStopPointStopPointIdTaxiRanksHandler = defineHandler({
  param: z.object({ stopPointId: z.string() }),
  response: z.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightHandler =
  defineHandler({
    param: z.object({
      z: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      pinLat: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      pinLon: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      mapCenterLat: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      mapCenterLon: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      width: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      height: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    query: z.object({
      scenarioTitle: z.string(),
      timeOfDayId: z.string(),
      modeId: z.string(),
      direction: z.enum(['Average', 'From', 'To']),
      travelTimeInterval: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      compareType: z.string(),
      compareValue: z.string(),
    }),
    response: SystemObjectSchema,
  })

export const getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightHandler =
  defineHandler({
    param: z.object({
      z: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      pinLat: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      pinLon: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      mapCenterLat: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      mapCenterLon: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      width: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      height: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    query: z.object({
      scenarioTitle: z.string(),
      timeOfDayId: z.string(),
      modeId: z.string(),
      direction: z.enum(['Average', 'From', 'To']),
      travelTimeInterval: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: SystemObjectSchema,
  })

export const getVehicleIdsArrivalsHandler = defineHandler({
  param: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(TflApiPresentationEntitiesPredictionSchema),
})
