import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const SystemDataSpatialDbGeographyWellKnownValueSchema = type({
  'coordinateSystemId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wellKnownBinary?': 'string',
  'wellKnownText?': 'string',
})

export type SystemDataSpatialDbGeographyWellKnownValue =
  typeof SystemDataSpatialDbGeographyWellKnownValueSchema.infer

export const SystemDataSpatialDbGeographySchema = type({
  'geography?': SystemDataSpatialDbGeographyWellKnownValueSchema,
})

export type SystemDataSpatialDbGeography = typeof SystemDataSpatialDbGeographySchema.infer

export const SystemObjectSchema = type({})

export type SystemObject = typeof SystemObjectSchema.infer

export const TflApiCommonApiVersionInfoSchema = type({
  'assemblies?': 'string[]',
  'label?': 'string',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'version?': 'string',
})

export type TflApiCommonApiVersionInfo = typeof TflApiCommonApiVersionInfoSchema.infer

export const TflApiCommonDateRangeSchema = type({
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type TflApiCommonDateRange = typeof TflApiCommonDateRangeSchema.infer

export const TflApiCommonDateRangeNullableSchema = type({
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type TflApiCommonDateRangeNullable = typeof TflApiCommonDateRangeNullableSchema.infer

export const TflApiCommonGeoPointSchema = type({ lat: 'number', lon: 'number' })

export type TflApiCommonGeoPoint = typeof TflApiCommonGeoPointSchema.infer

export const TflApiCommonJourneyPlannerJpElevationSchema = type({
  'distance?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'endLat?': 'number',
  'endLon?': 'number',
  'gradient?': 'number',
  'heightFromPreviousPoint?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startLat?': 'number',
  'startLon?': 'number',
})

export type TflApiCommonJourneyPlannerJpElevation =
  typeof TflApiCommonJourneyPlannerJpElevationSchema.infer

export const TflApiCommonPlaceGeoSchema = type({
  'lat?': 'number',
  'lon?': 'number',
  'neLat?': 'number',
  'neLon?': 'number',
  'swLat?': 'number',
  'swLon?': 'number',
})

export type TflApiCommonPlaceGeo = typeof TflApiCommonPlaceGeoSchema.infer

export const TflApiCommonPostcodeInputSchema = type({
  'postcode?': type('string').and(
    /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
  ),
})

export type TflApiCommonPostcodeInput = typeof TflApiCommonPostcodeInputSchema.infer

export const TflApiPresentationEntitiesAccidentStatsCasualtySchema = type({
  'age?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ageBand?': 'string',
  'class?': 'string',
  'mode?': 'string',
  'severity?': 'string',
})

export type TflApiPresentationEntitiesAccidentStatsCasualty =
  typeof TflApiPresentationEntitiesAccidentStatsCasualtySchema.infer

export const TflApiPresentationEntitiesAccidentStatsVehicleSchema = type({ 'type?': 'string' })

export type TflApiPresentationEntitiesAccidentStatsVehicle =
  typeof TflApiPresentationEntitiesAccidentStatsVehicleSchema.infer

export const TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema = type({
  'borough?': 'string',
  'casualties?': type(TflApiPresentationEntitiesAccidentStatsCasualtySchema).array(),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lat?': 'number',
  'location?': 'string',
  'lon?': 'number',
  'severity?': 'string',
  'vehicles?': type(TflApiPresentationEntitiesAccidentStatsVehicleSchema).array(),
})

export type TflApiPresentationEntitiesAccidentStatsAccidentDetail =
  typeof TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema.infer

export const TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummarySchema = type({
  'accidents?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'borough?': 'string',
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummary =
  typeof TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummarySchema.infer

export const TflApiPresentationEntitiesActiveServiceTypeSchema = type({
  'mode?': 'string',
  'serviceType?': 'string',
})

export type TflApiPresentationEntitiesActiveServiceType =
  typeof TflApiPresentationEntitiesActiveServiceTypeSchema.infer

export const TflApiPresentationEntitiesAdditionalPropertiesSchema = type({
  'category?': 'string',
  'key?': 'string',
  'modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'sourceSystemKey?': 'string',
  'value?': 'string',
})

export type TflApiPresentationEntitiesAdditionalProperties =
  typeof TflApiPresentationEntitiesAdditionalPropertiesSchema.infer

export const TflApiPresentationEntitiesPredictionTimingSchema = type({
  'countdownServerAdjustment?': 'string',
  'insert?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'read?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'received?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'sent?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'source?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type TflApiPresentationEntitiesPredictionTiming =
  typeof TflApiPresentationEntitiesPredictionTimingSchema.infer

export const TflApiPresentationEntitiesArrivalDepartureSchema = type({
  'cause?': type('string').describe('Reason for cancellation or delay'),
  'departureStatus?': type("'OnTime' | 'Delayed' | 'Cancelled' | 'NotStoppingAtStation'").describe(
    'Status of departure',
  ),
  'destinationName?': type('string').describe('Name of the destination'),
  'destinationNaptanId?': type('string').describe(
    "Naptan Identifier for the prediction's destination",
  ),
  'estimatedTimeOfArrival?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Estimated time of arrival'),
  'estimatedTimeOfDeparture?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Estimated time of arrival'),
  'minutesAndSecondsToArrival?': type('string').describe('Estimated time of arrival'),
  'minutesAndSecondsToDeparture?': type('string').describe('Estimated time of arrival'),
  'naptanId?': type('string').describe('Identifier for the prediction'),
  'platformName?': type('string').describe('Platform name (for bus, this is the stop letter)'),
  'scheduledTimeOfArrival?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Estimated time of arrival'),
  'scheduledTimeOfDeparture?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Estimated time of arrival'),
  'stationName?': type('string').describe('Station name'),
  'timing?': TflApiPresentationEntitiesPredictionTimingSchema,
}).describe('DTO to capture the prediction details')

export type TflApiPresentationEntitiesArrivalDeparture =
  typeof TflApiPresentationEntitiesArrivalDepartureSchema.infer

export const TflApiPresentationEntitiesArrivalDepartureWithLineSchema = type({
  'cause?': type('string').describe('Reason for cancellation or delay'),
  'departureStatus?': type("'OnTime' | 'Delayed' | 'Cancelled' | 'NotStoppingAtStation'").describe(
    'Status of departure',
  ),
  'destinationName?': type('string').describe('Name of the destination'),
  'destinationNaptanId?': type('string').describe(
    "Naptan Identifier for the prediction's destination",
  ),
  'estimatedTimeOfArrival?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Estimated time of arrival'),
  'estimatedTimeOfDeparture?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Estimated time of arrival'),
  'lineId?': type('string').describe('Train operating company name'),
  'lineName?': type('string').describe('Train operating company code'),
  'minutesAndSecondsToArrival?': type('string').describe('Estimated time of arrival'),
  'minutesAndSecondsToDeparture?': type('string').describe('Estimated time of arrival'),
  'naptanId?': type('string').describe('Identifier for the prediction'),
  'platformName?': type('string').describe('Platform name (for bus, this is the stop letter)'),
  'scheduledTimeOfArrival?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Estimated time of arrival'),
  'scheduledTimeOfDeparture?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Estimated time of arrival'),
  'stationName?': type('string').describe('Station name'),
  'timing?': TflApiPresentationEntitiesPredictionTimingSchema,
}).describe('DTO to capture the prediction details')

export type TflApiPresentationEntitiesArrivalDepartureWithLine =
  typeof TflApiPresentationEntitiesArrivalDepartureWithLineSchema.infer

export const TflApiPresentationEntitiesBaySchema = type({
  'bayCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bayType?': 'string',
  'free?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'occupied?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TflApiPresentationEntitiesBay = typeof TflApiPresentationEntitiesBaySchema.infer

export const TflApiPresentationEntitiesBikePointOccupancySchema = type({
  'bikesCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total bike counts',
  ),
  'eBikesCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total ebikes count',
  ),
  'emptyDocks?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Empty docks',
  ),
  'id?': type('string').describe('Id of the bike point such as BikePoints_1'),
  'name?': type('string').describe('Name / Common name of the bike point'),
  'standardBikesCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total standard bikes count'),
  'totalDocks?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total docks available',
  ),
}).describe('Bike point occupancy')

export type TflApiPresentationEntitiesBikePointOccupancy =
  typeof TflApiPresentationEntitiesBikePointOccupancySchema.infer

export const TflApiPresentationEntitiesCarParkOccupancySchema = type({
  'bays?': type(TflApiPresentationEntitiesBaySchema).array(),
  'carParkDetailsUrl?': 'string',
  'id?': 'string',
  'name?': 'string',
})

export type TflApiPresentationEntitiesCarParkOccupancy =
  typeof TflApiPresentationEntitiesCarParkOccupancySchema.infer

export const TflApiPresentationEntitiesChargeConnectorOccupancySchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'sourceSystemPlaceId?': type('string').describe(''),
  'status?': type('string').describe(''),
}).describe('')

export type TflApiPresentationEntitiesChargeConnectorOccupancy =
  typeof TflApiPresentationEntitiesChargeConnectorOccupancySchema.infer

export const TflApiPresentationEntitiesCoordinateSchema = type({
  'easting?': 'number',
  'latitude?': 'number',
  'longitude?': 'number',
  'northing?': 'number',
  'xCoord?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'yCoord?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TflApiPresentationEntitiesCoordinate =
  typeof TflApiPresentationEntitiesCoordinateSchema.infer

export const TflApiPresentationEntitiesPassengerFlowSchema = type({
  'timeSlice?': type('string').describe(
    'Time in 24hr format with 15 minute intervals e.g. 0500-0515, 0515-0530 etc.',
  ),
  'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Count of passenger flow towards a platform',
  ),
})

export type TflApiPresentationEntitiesPassengerFlow =
  typeof TflApiPresentationEntitiesPassengerFlowSchema.infer

export const TflApiPresentationEntitiesTrainLoadingSchema = type({
  'direction?': type('string').describe(
    'Direction in regards to Journey Planner i.e. inbound or outbound',
  ),
  'line?': type('string').describe('The Line Name e.g. "Victoria"'),
  'lineDirection?': type('string').describe('Direction of the Line e.g. NB, SB, WB etc.'),
  'naptanTo?': type('string').describe('Naptan of the adjacent station'),
  'platformDirection?': type('string').describe(
    'Direction displayed on the platform e.g. NB, SB, WB etc.',
  ),
  'timeSlice?': type('string').describe(
    'Time in 24hr format with 15 minute intervals e.g. 0500-0515, 0515-0530 etc.',
  ),
  'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Scale between 1-6, \r\n             1 = Very quiet, 2 = Quiet, 3 = Fairly busy, 4 = Busy, 5 = Very busy, 6 = Exceptionally busy',
  ),
})

export type TflApiPresentationEntitiesTrainLoading =
  typeof TflApiPresentationEntitiesTrainLoadingSchema.infer

export const TflApiPresentationEntitiesCrowdingSchema = type({
  'passengerFlows?': type(TflApiPresentationEntitiesPassengerFlowSchema)
    .array()
    .describe('Busiest times at a station (static information)'),
  'trainLoadings?': type(TflApiPresentationEntitiesTrainLoadingSchema)
    .array()
    .describe(
      'Train Loading on a scale 1-6, 1 being "Very quiet" and 6 being "Exceptionally busy" (static information)',
    ),
})

export type TflApiPresentationEntitiesCrowding =
  typeof TflApiPresentationEntitiesCrowdingSchema.infer

export const TflApiPresentationEntitiesCycleSuperhighwaySchema = type({
  'geography?': SystemDataSpatialDbGeographySchema,
  'id?': type('string').describe('The Id'),
  'label?': type('string').describe('The long label to show on maps when zoomed in'),
  'labelShort?': type('string').describe('The short label to show on maps'),
  'modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the data was last updated'),
  'routeType?': type(
    "'Unknown' | 'All' | 'Cycle Superhighways' | 'Quietways' | 'Cycleways' | 'Mini-Hollands' | 'Central London Grid' | 'Streetspace Route'",
  ).describe('Type of cycle route e.g CycleSuperhighways, Quietways, MiniHollands etc'),
  'segmented?': type('boolean').describe('True if the route is split into segments'),
  'status?': type(
    "'Unknown' | 'All' | 'Open' | 'In Progress' | 'Planned' | 'Planned - Subject to feasibility and consultation.' | 'Not Open'",
  ).describe('Cycle route status i.e Proposed, Existing etc'),
}).describe('')

export type TflApiPresentationEntitiesCycleSuperhighway =
  typeof TflApiPresentationEntitiesCycleSuperhighwaySchema.infer

export const TflApiPresentationEntitiesDisruptedPointSchema = type({
  'additionalInformation?': 'string',
  'appearance?': 'string',
  'atcoCode?': 'string',
  'commonName?': 'string',
  'description?': 'string',
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'mode?': 'string',
  'stationAtcoCode?': 'string',
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'type?': 'string',
})

export type TflApiPresentationEntitiesDisruptedPoint =
  typeof TflApiPresentationEntitiesDisruptedPointSchema.infer

export const TflApiPresentationEntitiesPlaceSchema = scope({
  TflApiPresentationEntitiesAdditionalPropertiesSchema:
    TflApiPresentationEntitiesAdditionalPropertiesSchema,
  TflApiPresentationEntitiesPlaceSchema: {
    'additionalProperties?': [
      'TflApiPresentationEntitiesAdditionalPropertiesSchema[]',
      '@',
      'A bag of additional key/value pairs with extra information about this place.',
    ],
    'children?': 'TflApiPresentationEntitiesPlaceSchema[]',
    'childrenUrls?': 'string[]',
    'commonName?': ['string', '@', 'A human readable name.'],
    'distance?': [
      'number',
      '@',
      'The distance of the place from its search point, if this is the result\r\n            of a geographical search, otherwise zero.',
    ],
    'id?': ['string', '@', 'A unique identifier.'],
    'lat?': ['number', '@', 'WGS84 latitude of the location.'],
    'lon?': ['number', '@', 'WGS84 longitude of the location.'],
    'placeType?': [
      'string',
      '@',
      'The type of Place. See /Place/Meta/placeTypes for possible values.',
    ],
    'url?': ['string', '@', 'The unique location of this resource.'],
  },
}).export().TflApiPresentationEntitiesPlaceSchema

export type TflApiPresentationEntitiesPlace = typeof TflApiPresentationEntitiesPlaceSchema.infer

export const TflApiPresentationEntitiesLineGroupSchema = type({
  'lineIdentifier?': 'string[]',
  'naptanIdReference?': 'string',
  'stationAtcoCode?': 'string',
})

export type TflApiPresentationEntitiesLineGroup =
  typeof TflApiPresentationEntitiesLineGroupSchema.infer

export const TflApiPresentationEntitiesLineModeGroupSchema = type({
  'lineIdentifier?': 'string[]',
  'modeName?': 'string',
})

export type TflApiPresentationEntitiesLineModeGroup =
  typeof TflApiPresentationEntitiesLineModeGroupSchema.infer

export const TflApiPresentationEntitiesIdentifierSchema = type({
  'crowding?': TflApiPresentationEntitiesCrowdingSchema,
  'fullName?': 'string',
  'id?': 'string',
  'motType?': 'string',
  'name?': 'string',
  'network?': 'string',
  'routeType?':
    "'Unknown' | 'All' | 'Cycle Superhighways' | 'Quietways' | 'Cycleways' | 'Mini-Hollands' | 'Central London Grid' | 'Streetspace Route'",
  'status?':
    "'Unknown' | 'All' | 'Open' | 'In Progress' | 'Planned' | 'Planned - Subject to feasibility and consultation.' | 'Not Open'",
  'type?': 'string',
  'uri?': 'string',
})

export type TflApiPresentationEntitiesIdentifier =
  typeof TflApiPresentationEntitiesIdentifierSchema.infer

export const TflApiPresentationEntitiesStopPointSchema = type({
  'accessibilitySummary?': 'string',
  'additionalProperties?': type(TflApiPresentationEntitiesAdditionalPropertiesSchema)
    .array()
    .describe('A bag of additional key/value pairs with extra information about this place.'),
  'children?': type(TflApiPresentationEntitiesPlaceSchema).array(),
  'childrenUrls?': 'string[]',
  'commonName?': type('string').describe('A human readable name.'),
  'distance?': type('number').describe(
    'The distance of the place from its search point, if this is the result\r\n            of a geographical search, otherwise zero.',
  ),
  'fullName?': 'string',
  'hubNaptanCode?': 'string',
  'icsCode?': 'string',
  'id?': type('string').describe('A unique identifier.'),
  'indicator?': type('string').describe('The indicator of the stop point e.g. "Stop K"'),
  'individualStopId?': 'string',
  'lat?': type('number').describe('WGS84 latitude of the location.'),
  'lineGroup?': type(TflApiPresentationEntitiesLineGroupSchema).array(),
  'lineModeGroups?': type(TflApiPresentationEntitiesLineModeGroupSchema).array(),
  'lines?': type(TflApiPresentationEntitiesIdentifierSchema).array(),
  'lon?': type('number').describe('WGS84 longitude of the location.'),
  'modes?': 'string[]',
  'naptanId?': 'string',
  'naptanMode?': 'string',
  'placeType?': type('string').describe(
    'The type of Place. See /Place/Meta/placeTypes for possible values.',
  ),
  'platformName?': 'string',
  'smsCode?': 'string',
  'stationNaptan?': 'string',
  'status?': 'boolean',
  'stopLetter?': type('string').describe(
    'The stop letter, if it could be cleansed from the Indicator e.g. "K"',
  ),
  'stopType?': 'string',
  'url?': type('string').describe('The unique location of this resource.'),
})

export type TflApiPresentationEntitiesStopPoint =
  typeof TflApiPresentationEntitiesStopPointSchema.infer

export const TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema = type({
  'ordinal?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'stopPoint?': TflApiPresentationEntitiesStopPointSchema,
})

export type TflApiPresentationEntitiesRouteSectionNaptanEntrySequence =
  typeof TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema.infer

export const TflApiPresentationEntitiesDisruptedRouteSchema = type({
  'destinationName?': type('string').describe('The name of the Destination StopPoint'),
  'direction?': type('string').describe('Inbound or Outbound'),
  'id?': type('string').describe('The Id of the route'),
  'isEntireRouteSection?': type('boolean').describe(
    'Whether this represents the entire route section',
  ),
  'lineId?': type('string').describe('The Id of the Line'),
  'lineString?': type('string').describe(
    "The co-ordinates of the route's path as a geoJSON lineString",
  ),
  'name?': type('string').describe('Name such as "72"'),
  'originationName?': type('string').describe('The name of the Origin StopPoint'),
  'routeCode?': type('string').describe('The route code'),
  'routeSectionNaptanEntrySequence?': type(
    TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema,
  ).array(),
  'validFrom?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The DateTime that the Service containing this Route is valid from.'),
  'validTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The DateTime that the Service containing this Route is valid until.'),
  'via?': TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema,
}).describe('keep old RouteSection name so as not to break contract')

export type TflApiPresentationEntitiesDisruptedRoute =
  typeof TflApiPresentationEntitiesDisruptedRouteSchema.infer

export const TflApiPresentationEntitiesDisruptionSchema = type({
  'additionalInfo?': type('string').describe('Gets or sets the additionaInfo of this disruption.'),
  'affectedRoutes?': type(TflApiPresentationEntitiesDisruptedRouteSchema)
    .array()
    .describe('Gets or sets the routes affected by this disruption'),
  'affectedStops?': type(TflApiPresentationEntitiesStopPointSchema)
    .array()
    .describe('Gets or sets the stops affected by this disruption'),
  'category?': type(
    "'Undefined' | 'RealTime' | 'PlannedWork' | 'Information' | 'Event' | 'Crowding' | 'StatusAlert'",
  ).describe('Gets or sets the category of this dispruption.'),
  'categoryDescription?': type('string').describe('Gets or sets the description of the category.'),
  'closureText?': type('string').describe('Text describing the closure type'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date/time when this disruption was created.'),
  'description?': type('string').describe('Gets or sets the description of this disruption.'),
  'lastUpdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date/time when this disruption was last updated.'),
  'summary?': type('string').describe('Gets or sets the summary of this disruption.'),
  'type?': type('string').describe('Gets or sets the disruption type of this dispruption.'),
}).describe('Represents a disruption to a route within the transport network.')

export type TflApiPresentationEntitiesDisruption =
  typeof TflApiPresentationEntitiesDisruptionSchema.infer

export const TflApiPresentationEntitiesFaresFareSchema = type({
  'cap?': 'number',
  'cost?': 'string',
  'description?': 'string',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mode?': 'string',
  'passengerType?': 'string',
  'ticketTime?': 'string',
  'ticketType?': 'string',
  'validFrom?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'validUntil?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'zone?': 'string',
})

export type TflApiPresentationEntitiesFaresFare =
  typeof TflApiPresentationEntitiesFaresFareSchema.infer

export const TflApiPresentationEntitiesMessageSchema = type({
  'bulletOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'header?': 'boolean',
  'linkText?': 'string',
  'messageText?': 'string',
  'url?': 'string',
})

export type TflApiPresentationEntitiesMessage = typeof TflApiPresentationEntitiesMessageSchema.infer

export const TflApiPresentationEntitiesFaresFareBoundsSchema = type({
  'description?': 'string',
  'displayName?': 'string',
  'displayOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'from?': 'string',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isPopularFare?': 'boolean',
  'isPopularTravelCard?': 'boolean',
  'isTour?': 'boolean',
  'messages?': type(TflApiPresentationEntitiesMessageSchema).array(),
  'operator?': 'string',
  'routeCode?': 'string',
  'to?': 'string',
  'via?': 'string',
})

export type TflApiPresentationEntitiesFaresFareBounds =
  typeof TflApiPresentationEntitiesFaresFareBoundsSchema.infer

export const TflApiPresentationEntitiesFaresTicketTimeSchema = type({
  'description?': 'string',
  'type?': 'string',
})

export type TflApiPresentationEntitiesFaresTicketTime =
  typeof TflApiPresentationEntitiesFaresTicketTimeSchema.infer

export const TflApiPresentationEntitiesFaresTicketTypeSchema = type({
  'description?': 'string',
  'type?': 'string',
})

export type TflApiPresentationEntitiesFaresTicketType =
  typeof TflApiPresentationEntitiesFaresTicketTypeSchema.infer

export const TflApiPresentationEntitiesFaresTicketSchema = type({
  'cost?': 'string',
  'description?': 'string',
  'displayOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'messages?': type(TflApiPresentationEntitiesMessageSchema).array(),
  'mode?': 'string',
  'passengerType?': 'string',
  'ticketTime?': TflApiPresentationEntitiesFaresTicketTimeSchema,
  'ticketType?': TflApiPresentationEntitiesFaresTicketTypeSchema,
})

export type TflApiPresentationEntitiesFaresTicket =
  typeof TflApiPresentationEntitiesFaresTicketSchema.infer

export const TflApiPresentationEntitiesFaresFareDetailsSchema = type({
  'boundsId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'contactlessPAYGOnlyFare?': 'boolean',
  'displayName?': 'string',
  'displayOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'from?': 'string',
  'fromStation?': 'string',
  'isTour?': 'boolean',
  'messages?': type(TflApiPresentationEntitiesMessageSchema).array(),
  'mode?': 'string',
  'operator?': 'string',
  'passengerType?': 'string',
  'routeCode?': 'string',
  'routeDescription?': 'string',
  'specialFare?': 'boolean',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'throughFare?': 'boolean',
  'ticketsAvailable?': type(TflApiPresentationEntitiesFaresTicketSchema).array(),
  'to?': 'string',
  'toStation?': 'string',
  'validatorInformation?': 'string',
  'via?': 'string',
})

export type TflApiPresentationEntitiesFaresFareDetails =
  typeof TflApiPresentationEntitiesFaresFareDetailsSchema.infer

export const TflApiPresentationEntitiesFaresFareStationSchema = type({
  'atcoCode?': 'string',
  'commonName?': 'string',
  'fareCategory?': "'Cash' | 'Oyster' | 'Contactless' | 'ContactlessOnly' | 'All'",
})

export type TflApiPresentationEntitiesFaresFareStation =
  typeof TflApiPresentationEntitiesFaresFareStationSchema.infer

export const TflApiPresentationEntitiesFaresFaresModeSchema = type({
  'description?': 'string',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
})

export type TflApiPresentationEntitiesFaresFaresMode =
  typeof TflApiPresentationEntitiesFaresFaresModeSchema.infer

export const TflApiPresentationEntitiesFaresFaresPeriodSchema = type({
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isFuture?': 'boolean',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'viewableDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type TflApiPresentationEntitiesFaresFaresPeriod =
  typeof TflApiPresentationEntitiesFaresFaresPeriodSchema.infer

export const TflApiPresentationEntitiesFaresJourneySchema = type({
  'fromStation?': TflApiPresentationEntitiesFaresFareStationSchema,
  'toStation?': TflApiPresentationEntitiesFaresFareStationSchema,
})

export type TflApiPresentationEntitiesFaresJourney =
  typeof TflApiPresentationEntitiesFaresJourneySchema.infer

export const TflApiPresentationEntitiesFaresFaresSectionSchema = type({
  'header?': 'string',
  'index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'journey?': TflApiPresentationEntitiesFaresJourneySchema,
  'messages?': type(TflApiPresentationEntitiesMessageSchema).array(),
  'rows?': type(TflApiPresentationEntitiesFaresFareDetailsSchema).array(),
})

export type TflApiPresentationEntitiesFaresFaresSection =
  typeof TflApiPresentationEntitiesFaresFaresSectionSchema.infer

export const TflApiPresentationEntitiesFaresPassengerTypeSchema = type({
  'description?': 'string',
  'displayName?': 'string',
  'displayOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': 'string',
})

export type TflApiPresentationEntitiesFaresPassengerType =
  typeof TflApiPresentationEntitiesFaresPassengerTypeSchema.infer

export const TflApiPresentationEntitiesFaresRecommendationSchema = type({
  'cost?': 'string',
  'discountCard?': 'string',
  'fareType?': 'string',
  'gettingYourTicket?': type(TflApiPresentationEntitiesMessageSchema).array(),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'keyFeatures?': type(TflApiPresentationEntitiesMessageSchema).array(),
  'notes?': type(TflApiPresentationEntitiesMessageSchema).array(),
  'priceComparison?': 'string',
  'priceDescription?': 'string',
  'product?': 'string',
  'productType?': 'string',
  'rank?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'recommendedTopUp?': 'string',
  'rule?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'singleFare?': 'number',
  'ticketTime?': 'string',
  'ticketType?': 'string',
  'zones?': 'string',
})

export type TflApiPresentationEntitiesFaresRecommendation =
  typeof TflApiPresentationEntitiesFaresRecommendationSchema.infer

export const TflApiPresentationEntitiesFaresRecommendationResponseSchema = type({
  'recommendations?': type(TflApiPresentationEntitiesFaresRecommendationSchema).array(),
})

export type TflApiPresentationEntitiesFaresRecommendationResponse =
  typeof TflApiPresentationEntitiesFaresRecommendationResponseSchema.infer

export const TflApiPresentationEntitiesGeoCodeSearchMatchSchema = type({
  'address?': type('string').describe(
    "A string describing the formatted address of the place. Adds additional context to the place's Name.",
  ),
  'id?': 'string',
  'lat?': 'number',
  'lon?': 'number',
  'name?': 'string',
  'types?': type('string[]').describe('The type of the place e.g. "street_address"'),
  'url?': 'string',
})

export type TflApiPresentationEntitiesGeoCodeSearchMatch =
  typeof TflApiPresentationEntitiesGeoCodeSearchMatchSchema.infer

export const TflApiPresentationEntitiesPathAttributeSchema = type({
  'name?': 'string',
  'value?': 'string',
})

export type TflApiPresentationEntitiesPathAttribute =
  typeof TflApiPresentationEntitiesPathAttributeSchema.infer

export const TflApiPresentationEntitiesInstructionStepSchema = type({
  'cumulativeDistance?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cumulativeTravelTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'description?': 'string',
  'descriptionHeading?': 'string',
  'distance?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'latitude?': 'number',
  'longitude?': 'number',
  'pathAttribute?': TflApiPresentationEntitiesPathAttributeSchema,
  'skyDirection?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'skyDirectionDescription?':
    "'North' | 'NorthEast' | 'East' | 'SouthEast' | 'South' | 'SouthWest' | 'West' | 'NorthWest'",
  'streetName?': 'string',
  'trackType?':
    "'CycleSuperHighway' | 'CanalTowpath' | 'QuietRoad' | 'ProvisionForCyclists' | 'BusyRoads' | 'None' | 'PushBike' | 'Quietway'",
  'turnDirection?': 'string',
})

export type TflApiPresentationEntitiesInstructionStep =
  typeof TflApiPresentationEntitiesInstructionStepSchema.infer

export const TflApiPresentationEntitiesInstructionSchema = type({
  'detailed?': 'string',
  'steps?': type(TflApiPresentationEntitiesInstructionStepSchema).array(),
  'summary?': 'string',
})

export type TflApiPresentationEntitiesInstruction =
  typeof TflApiPresentationEntitiesInstructionSchema.infer

export const TflApiPresentationEntitiesIntervalSchema = type({
  'stopId?': 'string',
  'timeToArrival?': 'number',
})

export type TflApiPresentationEntitiesInterval =
  typeof TflApiPresentationEntitiesIntervalSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema = type({
  'busRouteId?': 'string',
  'hostDeviceType?': 'string',
  'modeType?': 'string',
  'nationalLocationCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tapTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'validationType?': 'string',
})

export type TflApiPresentationEntitiesJourneyPlannerFareTapDetails =
  typeof TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerFareTapSchema = type({
  'atcoCode?': 'string',
  'tapDetails?': TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema,
})

export type TflApiPresentationEntitiesJourneyPlannerFareTap =
  typeof TflApiPresentationEntitiesJourneyPlannerFareTapSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerFareSchema = type({
  'chargeLevel?': 'string',
  'chargeProfileName?': 'string',
  'cost?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'highZone?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isHopperFare?': 'boolean',
  'lowZone?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'offPeak?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'peak?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'taps?': type(TflApiPresentationEntitiesJourneyPlannerFareTapSchema).array(),
})

export type TflApiPresentationEntitiesJourneyPlannerFare =
  typeof TflApiPresentationEntitiesJourneyPlannerFareSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema = type({
  'text?': 'string',
  'type?': 'string',
})

export type TflApiPresentationEntitiesJourneyPlannerFareCaveat =
  typeof TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema =
  type({
    'destinationId?': 'string',
    'destinationNumberOfBikes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'destinationNumberOfEmptySlots?':
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    'originId?': 'string',
    'originNumberOfBikes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'originNumberOfEmptySlots?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  })

export type TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationData =
  typeof TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema = type({
  'from?': 'string',
  'to?': 'string',
  'uri?': 'string',
  'via?': 'string',
})

export type TflApiPresentationEntitiesJourneyPlannerJourneyVector =
  typeof TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema = type({
  'caveats?': type(TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema).array(),
  'fares?': type(TflApiPresentationEntitiesJourneyPlannerFareSchema).array(),
  'totalCost?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TflApiPresentationEntitiesJourneyPlannerJourneyFare =
  typeof TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema.infer

export const TflApiPresentationEntitiesPointSchema = type({
  'lat?': type('number').describe('WGS84 latitude of the location.'),
  'lon?': type('number').describe('WGS84 longitude of the location.'),
}).describe(
  'Represents a point located at a latitude and longitude using the WGS84 co-ordinate system.',
)

export type TflApiPresentationEntitiesPoint = typeof TflApiPresentationEntitiesPointSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerObstacleSchema = type({
  'incline?': 'string',
  'position?': 'string',
  'stopId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': 'string',
})

export type TflApiPresentationEntitiesJourneyPlannerObstacle =
  typeof TflApiPresentationEntitiesJourneyPlannerObstacleSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerPathSchema = type({
  'elevation?': type(TflApiCommonJourneyPlannerJpElevationSchema).array(),
  'lineString?': 'string',
  'stopPoints?': type(TflApiPresentationEntitiesIdentifierSchema).array(),
})

export type TflApiPresentationEntitiesJourneyPlannerPath =
  typeof TflApiPresentationEntitiesJourneyPlannerPathSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema = type({
  'createdDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'id?': 'string',
  'lastUpdateDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type TflApiPresentationEntitiesJourneyPlannerPlannedWork =
  typeof TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema = type({
  'direction?': type('string').describe('The direction of the route, i.e. outbound or inbound.'),
  'directions?': 'string[]',
  'id?': type('string').describe('The Id of the route'),
  'lineIdentifier?': TflApiPresentationEntitiesIdentifierSchema,
  'name?': type('string').describe('Name such as "72"'),
})

export type TflApiPresentationEntitiesJourneyPlannerRouteOption =
  typeof TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerLegSchema = type({
  'arrivalPoint?': TflApiPresentationEntitiesPointSchema,
  'arrivalTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'departurePoint?': TflApiPresentationEntitiesPointSchema,
  'departureTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'disruptions?': type(TflApiPresentationEntitiesDisruptionSchema).array(),
  'distance?': 'number',
  'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hasFixedLocations?': 'boolean',
  'instruction?': TflApiPresentationEntitiesInstructionSchema,
  'interChangeDuration?': 'string',
  'interChangePosition?': 'string',
  'isDisrupted?': 'boolean',
  'mode?': TflApiPresentationEntitiesIdentifierSchema,
  'obstacles?': type(TflApiPresentationEntitiesJourneyPlannerObstacleSchema).array(),
  'path?': TflApiPresentationEntitiesJourneyPlannerPathSchema,
  'plannedWorks?': type(TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema).array(),
  'routeOptions?': type(TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema).array(),
  'scheduledArrivalTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'scheduledDepartureTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'speed?': 'string',
})

export type TflApiPresentationEntitiesJourneyPlannerLeg =
  typeof TflApiPresentationEntitiesJourneyPlannerLegSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerJourneySchema = type({
  'arrivalDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fare?': TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema,
  'legs?': type(TflApiPresentationEntitiesJourneyPlannerLegSchema).array(),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Object that represents an end to end journey (see schematic).')

export type TflApiPresentationEntitiesJourneyPlannerJourney =
  typeof TflApiPresentationEntitiesJourneyPlannerJourneySchema.infer

export const TflApiPresentationEntitiesValidityPeriodSchema = type({
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the start date.'),
  'isNow?': type('boolean').describe('If true is a realtime status rather than planned or info'),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the end date.'),
}).describe('Represents a period for which a planned works is valid.')

export type TflApiPresentationEntitiesValidityPeriod =
  typeof TflApiPresentationEntitiesValidityPeriodSchema.infer

export const TflApiPresentationEntitiesLineStatusSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'disruption?': TflApiPresentationEntitiesDisruptionSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lineId?': 'string',
  'modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'reason?': 'string',
  'statusSeverity?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'statusSeverityDescription?': 'string',
  'validityPeriods?': type(TflApiPresentationEntitiesValidityPeriodSchema).array(),
})

export type TflApiPresentationEntitiesLineStatus =
  typeof TflApiPresentationEntitiesLineStatusSchema.infer

export const TflApiPresentationEntitiesMatchedRouteSchema = type({
  'destination?': type('string').describe('The Id (NaPTAN code) or the Destination StopPoint'),
  'destinationName?': type('string').describe('The name of the Destination StopPoint'),
  'direction?': type('string').describe('Inbound or Outbound'),
  'name?': type('string').describe('Name such as "72"'),
  'originationName?': type('string').describe('The name of the Origin StopPoint'),
  'originator?': type('string').describe('The Id (NaPTAN code) of the Origin StopPoint'),
  'routeCode?': type('string').describe('The route code'),
  'serviceType?': type('string').describe('Regular or Night'),
  'validFrom?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The DateTime that the Service containing this Route is valid from.'),
  'validTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The DateTime that the Service containing this Route is valid until.'),
}).describe('Description of a Route used in Route search results.')

export type TflApiPresentationEntitiesMatchedRoute =
  typeof TflApiPresentationEntitiesMatchedRouteSchema.infer

export const TflApiPresentationEntitiesLineServiceTypeInfoSchema = type({
  'name?': 'string',
  'uri?': 'string',
})

export type TflApiPresentationEntitiesLineServiceTypeInfo =
  typeof TflApiPresentationEntitiesLineServiceTypeInfoSchema.infer

export const TflApiPresentationEntitiesLineSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'crowding?': TflApiPresentationEntitiesCrowdingSchema,
  'disruptions?': type(TflApiPresentationEntitiesDisruptionSchema).array(),
  'id?': 'string',
  'lineStatuses?': type(TflApiPresentationEntitiesLineStatusSchema).array(),
  'modeName?': 'string',
  'modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'name?': 'string',
  'routeSections?': type(TflApiPresentationEntitiesMatchedRouteSchema).array(),
  'serviceTypes?': type(TflApiPresentationEntitiesLineServiceTypeInfoSchema).array(),
})

export type TflApiPresentationEntitiesLine = typeof TflApiPresentationEntitiesLineSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema = type({
  'date?': 'string',
  'time?': 'string',
  'timeIs?': 'string',
  'uri?': 'string',
})

export type TflApiPresentationEntitiesJourneyPlannerTimeAdjustment =
  typeof TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema = type({
  'earlier?': TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema,
  'earliest?': TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema,
  'later?': TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema,
  'latest?': TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema,
})

export type TflApiPresentationEntitiesJourneyPlannerTimeAdjustments =
  typeof TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema = type({
  'dateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateTimeType?': "'Arriving' | 'Departing'",
  'timeAdjustments?': TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema,
})

export type TflApiPresentationEntitiesJourneyPlannerSearchCriteria =
  typeof TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema.infer

export const TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema = type({
  'cycleHireDockingStationData?':
    TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema,
  'journeyVector?': TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema,
  'journeys?': type(TflApiPresentationEntitiesJourneyPlannerJourneySchema).array(),
  'lines?': type(TflApiPresentationEntitiesLineSchema).array(),
  'recommendedMaxAgeMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'searchCriteria?': TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema,
  'stopMessages?': 'string[]',
}).describe('A DTO representing a list of possible journeys.')

export type TflApiPresentationEntitiesJourneyPlannerItineraryResult =
  typeof TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema.infer

export const TflApiPresentationEntitiesKnownJourneySchema = type({
  'hour?': 'string',
  'intervalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minute?': 'string',
})

export type TflApiPresentationEntitiesKnownJourney =
  typeof TflApiPresentationEntitiesKnownJourneySchema.infer

export const TflApiPresentationEntitiesLineRouteSectionSchema = type({
  'destination?': 'string',
  'direction?': 'string',
  'fromStation?': 'string',
  'routeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'serviceType?': 'string',
  'toStation?': 'string',
  'vehicleDestinationText?': 'string',
})

export type TflApiPresentationEntitiesLineRouteSection =
  typeof TflApiPresentationEntitiesLineRouteSectionSchema.infer

export const TflApiPresentationEntitiesLineSpecificServiceTypeSchema = type({
  'serviceType?': TflApiPresentationEntitiesLineServiceTypeInfoSchema,
  'stopServesServiceType?': 'boolean',
})

export type TflApiPresentationEntitiesLineSpecificServiceType =
  typeof TflApiPresentationEntitiesLineSpecificServiceTypeSchema.infer

export const TflApiPresentationEntitiesLineServiceTypeSchema = type({
  'lineName?': 'string',
  'lineSpecificServiceTypes?': type(
    TflApiPresentationEntitiesLineSpecificServiceTypeSchema,
  ).array(),
})

export type TflApiPresentationEntitiesLineServiceType =
  typeof TflApiPresentationEntitiesLineServiceTypeSchema.infer

export const TflApiPresentationEntitiesMatchedRouteSectionsSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TflApiPresentationEntitiesMatchedRouteSections =
  typeof TflApiPresentationEntitiesMatchedRouteSectionsSchema.infer

export const TflApiPresentationEntitiesMatchedStopSchema = type({
  'accessibilitySummary?': 'string',
  'direction?': 'string',
  'hasDisruption?': 'boolean',
  'icsId?': 'string',
  'id?': 'string',
  'lat?': 'number',
  'lines?': type(TflApiPresentationEntitiesIdentifierSchema).array(),
  'lon?': 'number',
  'modes?': 'string[]',
  'name?': 'string',
  'parentId?': 'string',
  'routeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'stationId?': 'string',
  'status?': 'boolean',
  'stopLetter?': 'string',
  'stopType?': 'string',
  'topMostParentId?': 'string',
  'towards?': 'string',
  'url?': 'string',
  'zone?': 'string',
})

export type TflApiPresentationEntitiesMatchedStop =
  typeof TflApiPresentationEntitiesMatchedStopSchema.infer

export const TflApiPresentationEntitiesModeSchema = type({
  'isFarePaying?': 'boolean',
  'isScheduledService?': 'boolean',
  'isTflService?': 'boolean',
  'modeName?': 'string',
  'motType?': 'string',
  'network?': 'string',
})

export type TflApiPresentationEntitiesMode = typeof TflApiPresentationEntitiesModeSchema.infer

export const TflApiPresentationEntitiesNetworkStatusSchema = type({
  'message?': 'string',
  'operator?': 'string',
  'status?': 'string',
  'statusLevel?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe('Represent travel network status')

export type TflApiPresentationEntitiesNetworkStatus =
  typeof TflApiPresentationEntitiesNetworkStatusSchema.infer

export const TflApiPresentationEntitiesOrderedRouteSchema = type({
  'name?': 'string',
  'naptanIds?': 'string[]',
  'serviceType?': 'string',
})

export type TflApiPresentationEntitiesOrderedRoute =
  typeof TflApiPresentationEntitiesOrderedRouteSchema.infer

export const TflApiPresentationEntitiesServiceFrequencySchema = type({
  'highestFrequency?': 'number',
  'lowestFrequency?': 'number',
})

export type TflApiPresentationEntitiesServiceFrequency =
  typeof TflApiPresentationEntitiesServiceFrequencySchema.infer

export const TflApiPresentationEntitiesTwentyFourHourClockTimeSchema = type({
  'hour?': 'string',
  'minute?': 'string',
})

export type TflApiPresentationEntitiesTwentyFourHourClockTime =
  typeof TflApiPresentationEntitiesTwentyFourHourClockTimeSchema.infer

export const TflApiPresentationEntitiesPeriodSchema = type({
  'frequency?': TflApiPresentationEntitiesServiceFrequencySchema,
  'fromTime?': TflApiPresentationEntitiesTwentyFourHourClockTimeSchema,
  'toTime?': TflApiPresentationEntitiesTwentyFourHourClockTimeSchema,
  'type?': "'Normal' | 'FrequencyHours' | 'FrequencyMinutes' | 'Unknown'",
})

export type TflApiPresentationEntitiesPeriod = typeof TflApiPresentationEntitiesPeriodSchema.infer

export const TflApiPresentationEntitiesPlaceCategorySchema = type({
  'availableKeys?': 'string[]',
  'category?': 'string',
})

export type TflApiPresentationEntitiesPlaceCategory =
  typeof TflApiPresentationEntitiesPlaceCategorySchema.infer

export const TflApiPresentationEntitiesPlacePolygonSchema = type({
  'commonName?': 'string',
  'geoPoints?': type(TflApiCommonGeoPointSchema).array(),
})

export type TflApiPresentationEntitiesPlacePolygon =
  typeof TflApiPresentationEntitiesPlacePolygonSchema.infer

export const TflApiPresentationEntitiesPredictionSchema = type({
  'bearing?': type('string').describe('Bearing (between 0 to 359)'),
  'currentLocation?': type('string').describe('The current location of the vehicle.'),
  'destinationName?': type('string').describe('Name of the destination'),
  'destinationNaptanId?': type('string').describe(
    "Naptan Identifier for the prediction's destination",
  ),
  'direction?': type('string').describe('Direction (unified to inbound/outbound)'),
  'expectedArrival?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expected arrival time of the vehicle at the stop/station'),
  'id?': type('string').describe('The identitier for the prediction'),
  'lineId?': type('string').describe('Unique identifier for the Line'),
  'lineName?': type('string').describe('Line Name'),
  'modeName?': type('string').describe(
    'The mode name of the station/line the prediction relates to',
  ),
  'naptanId?': type('string').describe('Identifier for the prediction'),
  'operationType?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The type of the operation (1: is new or has been updated, 2: should be deleted from any client cache)',
  ),
  'platformName?': type('string').describe('Platform name (for bus, this is the stop letter)'),
  'stationName?': type('string').describe('Station name'),
  'timeToLive?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expiry time for the prediction'),
  'timeToStation?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Prediction of the Time to station in seconds',
  ),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp for when the prediction was inserted/modified (source column drives what objects are broadcast on each iteration)',
  ),
  'timing?': TflApiPresentationEntitiesPredictionTimingSchema,
  'towards?': type('string').describe(
    'Routing information or other descriptive text about the path of the vehicle towards the destination',
  ),
  'vehicleId?': type('string').describe(
    'The actual vehicle in transit (for train modes, the leading car of the rolling set)',
  ),
}).describe('DTO to capture the prediction details')

export type TflApiPresentationEntitiesPrediction =
  typeof TflApiPresentationEntitiesPredictionSchema.infer

export const TflApiPresentationEntitiesRedirectSchema = type({
  'active?': 'boolean',
  'longUrl?': 'string',
  'shortUrl?': 'string',
})

export type TflApiPresentationEntitiesRedirect =
  typeof TflApiPresentationEntitiesRedirectSchema.infer

export const TflApiPresentationEntitiesRoadCorridorSchema = type({
  'bounds?': type('string').describe(
    'The Bounds of the Corridor, given by the south-east followed by the north-west co-ordinate\r\n            pair in geoJSON format e.g. "[[-1.241531,51.242151],[1.641223,53.765721]]"',
  ),
  'displayName?': type('string').describe(
    'The display name of the Corridor e.g. "North Circular (A406)". This\r\n            may be identical to the Id.',
  ),
  'envelope?': type('string').describe(
    'The Envelope of the Corridor, given by the corner co-ordinates of a rectangular (four-point) polygon\r\n            in geoJSON format e.g. "[[-1.241531,51.242151],[-1.241531,53.765721],[1.641223,53.765721],[1.641223,51.242151]]"',
  ),
  'group?': type('string').describe(
    'The group name of the Corridor e.g. "Central London". Most corridors are not grouped, in which case this field can be null.',
  ),
  'id?': type('string').describe('The Id of the Corridor e.g. "A406"'),
  'statusAggregationEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The end of the period over which status has been aggregated, or null if this is the current corridor status.',
  ),
  'statusAggregationStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start of the period over which status has been aggregated, or null if this is the current corridor status.',
  ),
  'statusSeverity?': type('string').describe('Standard multi-mode status severity code'),
  'statusSeverityDescription?': type('string').describe(
    'Description of the status severity as applied to RoadCorridors',
  ),
  'url?': type('string').describe('URL to retrieve this Corridor.'),
})

export type TflApiPresentationEntitiesRoadCorridor =
  typeof TflApiPresentationEntitiesRoadCorridorSchema.infer

export const TflApiPresentationEntitiesRoadDisruptionScheduleSchema = type({
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type TflApiPresentationEntitiesRoadDisruptionSchedule =
  typeof TflApiPresentationEntitiesRoadDisruptionScheduleSchema.infer

export const TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema = type({
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'endTime?': 'string',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'polygon?': SystemDataSpatialDbGeographySchema,
  'roadDisruptionId?': 'string',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'startTime?': 'string',
})

export type TflApiPresentationEntitiesRoadDisruptionImpactArea =
  typeof TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema.infer

export const TflApiPresentationEntitiesRoadDisruptionLineSchema = type({
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'endTime?': 'string',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isDiversion?': 'boolean',
  'multiLineString?': SystemDataSpatialDbGeographySchema,
  'roadDisruptionId?': 'string',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'startTime?': 'string',
})

export type TflApiPresentationEntitiesRoadDisruptionLine =
  typeof TflApiPresentationEntitiesRoadDisruptionLineSchema.infer

export const TflApiPresentationEntitiesRoadProjectSchema = type({
  'boroughsBenefited?': 'string[]',
  'constructionEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'constructionStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'consultationEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'consultationPageUrl?': 'string',
  'consultationStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'contactEmail?': 'string',
  'contactName?': 'string',
  'cycleSuperhighwayId?': 'string',
  'externalPageUrl?': 'string',
  'phase?':
    "'Unscoped' | 'Concept' | 'ConsultationEnded' | 'Consultation' | 'Construction' | 'Complete'",
  'projectDescription?': 'string',
  'projectId?': 'string',
  'projectName?': 'string',
  'projectPageUrl?': 'string',
  'projectSummaryPageUrl?': 'string',
  'schemeName?': 'string',
})

export type TflApiPresentationEntitiesRoadProject =
  typeof TflApiPresentationEntitiesRoadProjectSchema.infer

export const TflApiPresentationEntitiesStreetSegmentSchema = type({
  'lineString?': type('string').describe(
    'geoJSON formatted LineString containing two latitude/longitude (WGS84) pairs that identify the start and end points of the street segment.',
  ),
  'sourceSystemId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID from the source system of the disruption that this street belongs to.'),
  'sourceSystemKey?': type('string').describe(
    'The key of the source system of the disruption that this street belongs to.',
  ),
  'toid?': type('string').describe(
    'A 16 digit unique integer identifying a OS ITN (Ordnance Survey Integrated Transport Network) road link.',
  ),
})

export type TflApiPresentationEntitiesStreetSegment =
  typeof TflApiPresentationEntitiesStreetSegmentSchema.infer

export const TflApiPresentationEntitiesStreetSchema = type({
  'closure?': type('string').describe(
    'Type of road closure. Some example values:\r\n            Open = road is open, not blocked, not closed, not restricted. It maybe that the disruption has been moved out of the carriageway.\r\n            Partial Closure = road is partially blocked, closed or restricted. \r\n            Full Closure = road is fully blocked or closed.',
  ),
  'directions?': type('string').describe(
    'The direction of the disruption on the street. Some example values:\r\n            All Directions\r\n            All Approaches\r\n            Clockwise\r\n            Anti-Clockwise\r\n            Northbound\r\n            Eastbound\r\n            Southbound\r\n            Westbound\r\n            Both Directions',
  ),
  'name?': type('string').describe('Street name'),
  'segments?': type(TflApiPresentationEntitiesStreetSegmentSchema)
    .array()
    .describe('Geographic description of the sections of this street that are affected.'),
  'sourceSystemId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID from the source system of the disruption that this street belongs to.'),
  'sourceSystemKey?': type('string').describe(
    'The key of the source system of the disruption that this street belongs to.',
  ),
})

export type TflApiPresentationEntitiesStreet = typeof TflApiPresentationEntitiesStreetSchema.infer

export const TflApiPresentationEntitiesRoadDisruptionSchema = type({
  'category?': type('string').describe(
    'Describes the nature of disruption e.g. Traffic Incidents, Works',
  ),
  'comments?': type('string').describe(
    'Full text of comments describing the disruption, including details of any road closures and diversions, where appropriate.',
  ),
  'corridorIds?': type('string[]').describe('The Ids of affected corridors, if any.'),
  'currentUpdate?': type('string').describe(
    'Text of the most recent update from the LSTCC on the state of the\r\n             disruption, including the current traffic impact and any advice to\r\n             road users.',
  ),
  'currentUpdateDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time when the last CurrentUpdate description was recorded, \r\n            or null if no CurrentUpdate has been applied.',
  ),
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time on which the disruption ended. For planned disruptions, this date will have a valid value. For unplanned \r\n            disruptions in progress, this field will be omitted.',
  ),
  'geography?': SystemDataSpatialDbGeographySchema,
  'geometry?': SystemDataSpatialDbGeographySchema,
  'hasClosures?': type('boolean').describe(
    'True if any of the affected Streets have a "Full Closure" status, false otherwise. A RoadDisruption that has HasClosures is considered a \r\n            Severe or Serious disruption for severity filtering purposes.',
  ),
  'id?': type('string').describe('Unique identifier for the road disruption'),
  'isProvisional?': type('boolean').describe(
    'True if the disruption is planned on a future date that is open to change',
  ),
  'lastModifiedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time on which the disruption was last modified in the system. This information can reliably be used by a developer to quickly\r\n            compare two instances of the same disruption to determine if it has been changed.',
  ),
  'levelOfInterest?': type('string').describe(
    'This describes the level of potential impact on traffic operations of the disruption. \r\n            High = e.g. a one-off disruption on a major or high profile route which will require a high level of operational attention \r\n            Medium = This is the default value \r\n            Low = e.g. a frequently occurring disruption which is well known',
  ),
  'linkText?': type('string').describe('The text of any associated link'),
  'linkUrl?': type('string').describe('The url of any associated link'),
  'location?': type('string').describe(
    'Main road name / number (borough) or preset area name where the disruption is located. This might be useful for a map popup where space is limited.',
  ),
  'ordinal?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An ordinal of the disruption based on severity, level of interest and corridor.',
  ),
  'point?': type('string').describe(
    'Latitude and longitude (WGS84) of the centroid of the disruption, stored in a geoJSON-formatted string.',
  ),
  'publishEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'publishStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('TDM Additional properties'),
  'recurringSchedules?': type(TflApiPresentationEntitiesRoadDisruptionScheduleSchema).array(),
  'roadDisruptionImpactAreas?': type(
    TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema,
  ).array(),
  'roadDisruptionLines?': type(TflApiPresentationEntitiesRoadDisruptionLineSchema).array(),
  'roadProject?': TflApiPresentationEntitiesRoadProjectSchema,
  'severity?': type('string').describe('A description of the severity of the disruption.'),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time which the disruption started. For a planned disruption (i.e. planned road works) this date will be in the future.\r\n            For unplanned disruptions, this will default to the date on which the disruption was first recorded, but may be adjusted by the operator.',
  ),
  'status?': type('string').describe(
    'This describes the status of the disruption.  \r\n            Active = currently in progress \r\n            Active Long Term = currently in progress and long term\r\n            Scheduled = scheduled to start within the next 180 days\r\n            Recurring Works = planned maintenance works that follow a regular routine or pattern and whose next occurrence is to start within the next 180 days.\r\n            Recently Cleared = recently cleared in the last 24 hours\r\n            Note that the status of Scheduled or Recurring Works disruptions will change to Active when they start, and will change status again when they end.',
  ),
  'streets?': type(TflApiPresentationEntitiesStreetSchema)
    .array()
    .describe('A collection of zero or more streets affected by the disruption.'),
  'subCategory?': type('string').describe(
    'Describes the sub-category of disruption e.g. Collapsed Manhole, Abnormal Load',
  ),
  'timeFrame?': 'string',
  'url?': type('string').describe('URL to retrieve this road disruption'),
})

export type TflApiPresentationEntitiesRoadDisruption =
  typeof TflApiPresentationEntitiesRoadDisruptionSchema.infer

export const TflApiPresentationEntitiesRouteSearchMatchSchema = type({
  'id?': 'string',
  'lat?': 'number',
  'lineId?': 'string',
  'lineName?': 'string',
  'lineRouteSection?': type(TflApiPresentationEntitiesLineRouteSectionSchema).array(),
  'lon?': 'number',
  'matchedRouteSections?': type(TflApiPresentationEntitiesMatchedRouteSectionsSchema).array(),
  'matchedStops?': type(TflApiPresentationEntitiesMatchedStopSchema).array(),
  'mode?': 'string',
  'name?': 'string',
  'url?': 'string',
})

export type TflApiPresentationEntitiesRouteSearchMatch =
  typeof TflApiPresentationEntitiesRouteSearchMatchSchema.infer

export const TflApiPresentationEntitiesRouteSearchResponseSchema = type({
  'input?': 'string',
  'searchMatches?': type(TflApiPresentationEntitiesRouteSearchMatchSchema).array(),
})

export type TflApiPresentationEntitiesRouteSearchResponse =
  typeof TflApiPresentationEntitiesRouteSearchResponseSchema.infer

export const TflApiPresentationEntitiesStopPointSequenceSchema = type({
  'branchId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of this branch.',
  ),
  'direction?': 'string',
  'lineId?': 'string',
  'lineName?': 'string',
  'nextBranchIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'The ids of the next branch(es) in the sequence. Note that the next and previous branch id can be\r\n            identical in the case of a looped route e.g. the Circle line.',
    ),
  'prevBranchIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'The ids of the previous branch(es) in the sequence. Note that the next and previous branch id can be\r\n            identical in the case of a looped route e.g. the Circle line.',
    ),
  'serviceType?': "'Regular' | 'Night'",
  'stopPoint?': type(TflApiPresentationEntitiesMatchedStopSchema).array(),
})

export type TflApiPresentationEntitiesStopPointSequence =
  typeof TflApiPresentationEntitiesStopPointSequenceSchema.infer

export const TflApiPresentationEntitiesRouteSequenceSchema = type({
  'direction?': 'string',
  'isOutboundOnly?': 'boolean',
  'lineId?': 'string',
  'lineName?': 'string',
  'lineStrings?': 'string[]',
  'mode?': 'string',
  'orderedLineRoutes?': type(TflApiPresentationEntitiesOrderedRouteSchema).array(),
  'stations?': type(TflApiPresentationEntitiesMatchedStopSchema).array(),
  'stopPointSequences?': type(TflApiPresentationEntitiesStopPointSequenceSchema).array(),
})

export type TflApiPresentationEntitiesRouteSequence =
  typeof TflApiPresentationEntitiesRouteSequenceSchema.infer

export const TflApiPresentationEntitiesScheduleSchema = type({
  'firstJourney?': TflApiPresentationEntitiesKnownJourneySchema,
  'knownJourneys?': type(TflApiPresentationEntitiesKnownJourneySchema).array(),
  'lastJourney?': TflApiPresentationEntitiesKnownJourneySchema,
  'name?': 'string',
  'periods?': type(TflApiPresentationEntitiesPeriodSchema).array(),
})

export type TflApiPresentationEntitiesSchedule =
  typeof TflApiPresentationEntitiesScheduleSchema.infer

export const TflApiPresentationEntitiesSearchMatchSchema = type({
  'id?': 'string',
  'lat?': 'number',
  'lon?': 'number',
  'name?': 'string',
  'url?': 'string',
})

export type TflApiPresentationEntitiesSearchMatch =
  typeof TflApiPresentationEntitiesSearchMatchSchema.infer

export const TflApiPresentationEntitiesSearchResponseSchema = type({
  'from?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'matches?': type(TflApiPresentationEntitiesSearchMatchSchema).array(),
  'maxScore?': 'number',
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'provider?': 'string',
  'query?': 'string',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TflApiPresentationEntitiesSearchResponse =
  typeof TflApiPresentationEntitiesSearchResponseSchema.infer

export const TflApiPresentationEntitiesStationIntervalSchema = type({
  'id?': 'string',
  'intervals?': type(TflApiPresentationEntitiesIntervalSchema).array(),
})

export type TflApiPresentationEntitiesStationInterval =
  typeof TflApiPresentationEntitiesStationIntervalSchema.infer

export const TflApiPresentationEntitiesStatusSeveritySchema = type({
  'description?': 'string',
  'modeName?': 'string',
  'severityLevel?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TflApiPresentationEntitiesStatusSeverity =
  typeof TflApiPresentationEntitiesStatusSeveritySchema.infer

export const TflApiPresentationEntitiesStopPointCategorySchema = type({
  'availableKeys?': 'string[]',
  'category?': 'string',
})

export type TflApiPresentationEntitiesStopPointCategory =
  typeof TflApiPresentationEntitiesStopPointCategorySchema.infer

export const TflApiPresentationEntitiesStopPointRouteSectionSchema = type({
  'destinationName?': 'string',
  'direction?': 'string',
  'isActive?': 'boolean',
  'lineId?': 'string',
  'lineString?': 'string',
  'mode?': 'string',
  'naptanId?': 'string',
  'routeSectionName?': 'string',
  'serviceType?': 'string',
  'validFrom?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'validTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'vehicleDestinationText?': 'string',
})

export type TflApiPresentationEntitiesStopPointRouteSection =
  typeof TflApiPresentationEntitiesStopPointRouteSectionSchema.infer

export const TflApiPresentationEntitiesStopPointsResponseSchema = type({
  'centrePoint?': type('number[]').describe(
    'The centre latitude/longitude of this list of StopPoints',
  ),
  'page?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of this page',
  ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum size of the page in this response i.e. the maximum number of StopPoints',
  ),
  'stopPoints?': type(TflApiPresentationEntitiesStopPointSchema)
    .array()
    .describe('Collection of stop points'),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of StopPoints available across all pages',
  ),
}).describe('A paged response containing StopPoints')

export type TflApiPresentationEntitiesStopPointsResponse =
  typeof TflApiPresentationEntitiesStopPointsResponseSchema.infer

export const TflApiPresentationEntitiesTimetableRouteSchema = type({
  'schedules?': type(TflApiPresentationEntitiesScheduleSchema).array(),
  'stationIntervals?': type(TflApiPresentationEntitiesStationIntervalSchema).array(),
})

export type TflApiPresentationEntitiesTimetableRoute =
  typeof TflApiPresentationEntitiesTimetableRouteSchema.infer

export const TflApiPresentationEntitiesTimetableSchema = type({
  'departureStopId?': 'string',
  'routes?': type(TflApiPresentationEntitiesTimetableRouteSchema).array(),
})

export type TflApiPresentationEntitiesTimetable =
  typeof TflApiPresentationEntitiesTimetableSchema.infer

export const TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema = type({
  'description?': 'string',
  'uri?': 'string',
})

export type TflApiPresentationEntitiesTimetablesDisambiguationOption =
  typeof TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema.infer

export const TflApiPresentationEntitiesTimetablesDisambiguationSchema = type({
  'disambiguationOptions?': type(
    TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema,
  ).array(),
})

export type TflApiPresentationEntitiesTimetablesDisambiguation =
  typeof TflApiPresentationEntitiesTimetablesDisambiguationSchema.infer

export const TflApiPresentationEntitiesTimetableResponseSchema = type({
  'direction?': 'string',
  'disambiguation?': TflApiPresentationEntitiesTimetablesDisambiguationSchema,
  'lineId?': 'string',
  'lineName?': 'string',
  'pdfUrl?': 'string',
  'stations?': type(TflApiPresentationEntitiesMatchedStopSchema).array(),
  'statusErrorMessage?': 'string',
  'stops?': type(TflApiPresentationEntitiesMatchedStopSchema).array(),
  'timetable?': TflApiPresentationEntitiesTimetableSchema,
})

export type TflApiPresentationEntitiesTimetableResponse =
  typeof TflApiPresentationEntitiesTimetableResponseSchema.infer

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
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema).array()[
      '~standard'
    ],
  },
})

export const getAirQualityHandler = defineHandler({
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getBikePointHandler = defineHandler({
  response: { '~standard': type(TflApiPresentationEntitiesPlaceSchema).array()['~standard'] },
})

export const getBikePointSearchHandler = defineHandler({
  query: { '~standard': type({ query: 'string' })['~standard'] },
  response: { '~standard': type(TflApiPresentationEntitiesPlaceSchema).array()['~standard'] },
})

export const getBikePointIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TflApiPresentationEntitiesPlaceSchema['~standard'] },
})

export const getCabwiseSearchHandler = defineHandler({
  query: {
    '~standard': type({
      lat: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      lon: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'optype?': 'string',
      'wc?': 'string',
      'radius?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'name?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'legacyFormat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'forceXml?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'twentyFourSevenOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getJourneyJourneyResultsFromToToHandler = defineHandler({
  param: { '~standard': type({ from: 'string', to: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'via?': 'string',
      'nationalSearch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'date?': 'string',
      'time?': 'string',
      'timeIs?': "'Arriving' | 'Departing'",
      'journeyPreference?': "'LeastInterchange' | 'LeastTime' | 'LeastWalking'",
      'mode?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'accessibilityPreference?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'NoRequirements' | 'NoSolidStairs' | 'NoEscalators' | 'NoElevators' | 'StepFreeToVehicle' | 'StepFreeToPlatform'",
        ).array(),
      ),
      'fromName?': 'string',
      'toName?': 'string',
      'viaName?': 'string',
      'maxTransferMinutes?': 'string',
      'maxWalkingMinutes?': 'string',
      'walkingSpeed?': "'Slow' | 'Average' | 'Fast'",
      'cyclePreference?':
        "'None' | 'LeaveAtStation' | 'TakeOnTransport' | 'AllTheWay' | 'CycleHire'",
      'adjustment?': 'string',
      'bikeProficiency?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Easy' | 'Moderate' | 'Fast'").array(),
      ),
      'alternativeCycle?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'alternativeWalking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'applyHtmlMarkup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useMultiModalCall?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'walkingOptimization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'taxiOnlyTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'routeBetweenEntrances?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'useRealTimeLiveArrivals?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'calcOneDirection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema['~standard'],
  },
})

export const getJourneyMetaModesHandler = defineHandler({
  response: { '~standard': type(TflApiPresentationEntitiesModeSchema).array()['~standard'] },
})

export const getLineMetaDisruptionCategoriesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getLineMetaModesHandler = defineHandler({
  response: { '~standard': type(TflApiPresentationEntitiesModeSchema).array()['~standard'] },
})

export const getLineMetaServiceTypesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getLineMetaSeverityHandler = defineHandler({
  response: {
    '~standard': type(TflApiPresentationEntitiesStatusSeveritySchema).array()['~standard'],
  },
})

export const getLineModeModesHandler = defineHandler({
  param: {
    '~standard': type({
      modes: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesLineSchema).array()['~standard'] },
})

export const getLineModeModesDisruptionHandler = defineHandler({
  param: {
    '~standard': type({
      modes: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesDisruptionSchema).array()['~standard'] },
})

export const getLineModeModesRouteHandler = defineHandler({
  param: {
    '~standard': type({
      modes: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'serviceTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Regular' | 'Night'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesLineSchema).array()['~standard'] },
})

export const getLineModeModesStatusHandler = defineHandler({
  param: {
    '~standard': type({
      modes: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'severityLevel?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesLineSchema).array()['~standard'] },
})

export const getLineRouteHandler = defineHandler({
  query: {
    '~standard': type({
      'serviceTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Regular' | 'Night'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesLineSchema).array()['~standard'] },
})

export const getLineSearchQueryHandler = defineHandler({
  param: { '~standard': type({ query: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'modes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'serviceTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Regular' | 'Night'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': TflApiPresentationEntitiesRouteSearchResponseSchema['~standard'] },
})

export const getLineStatusSeverityHandler = defineHandler({
  param: {
    '~standard': type({
      severity: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesLineSchema).array()['~standard'] },
})

export const getLineIdsHandler = defineHandler({
  param: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesLineSchema).array()['~standard'] },
})

export const getLineIdsArrivalsStopPointIdHandler = defineHandler({
  param: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      stopPointId: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'direction?': "'inbound' | 'outbound' | 'all'",
      'destinationStationId?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesPredictionSchema).array()['~standard'] },
})

export const getLineIdsDisruptionHandler = defineHandler({
  param: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesDisruptionSchema).array()['~standard'] },
})

export const getLineIdsRouteHandler = defineHandler({
  param: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'serviceTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Regular' | 'Night'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesLineSchema).array()['~standard'] },
})

export const getLineIdsStatusHandler = defineHandler({
  param: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesLineSchema).array()['~standard'] },
})

export const getLineIdsStatusStartDateToEndDateHandler = defineHandler({
  param: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      StartDate: 'string',
      EndDate: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      startDate: 'string',
      endDate: 'string',
      'dateRange.startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'dateRange.endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesLineSchema).array()['~standard'] },
})

export const getLineIdRouteSequenceDirectionHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', direction: "'inbound' | 'outbound' | 'all'" })['~standard'],
  },
  query: {
    '~standard': type({
      'serviceTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Regular' | 'Night'").array(),
      ),
      'excludeCrowding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': TflApiPresentationEntitiesRouteSequenceSchema['~standard'] },
})

export const getLineIdStopPointsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'tflOperatedNationalRailStationsOnly?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesStopPointSchema).array()['~standard'] },
})

export const getLineIdTimetableFromStopPointIdHandler = defineHandler({
  param: { '~standard': type({ fromStopPointId: 'string', id: 'string' })['~standard'] },
  response: { '~standard': TflApiPresentationEntitiesTimetableResponseSchema['~standard'] },
})

export const getLineIdTimetableFromStopPointIdToToStopPointIdHandler = defineHandler({
  param: {
    '~standard': type({ fromStopPointId: 'string', id: 'string', toStopPointId: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': TflApiPresentationEntitiesTimetableResponseSchema['~standard'] },
})

export const getModeActiveServiceTypesHandler = defineHandler({
  response: {
    '~standard': type(TflApiPresentationEntitiesActiveServiceTypeSchema).array()['~standard'],
  },
})

export const getModeModeArrivalsHandler = defineHandler({
  param: { '~standard': type({ mode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesPredictionSchema).array()['~standard'] },
})

export const getOccupancyBikePointsIdsHandler = defineHandler({
  param: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type(TflApiPresentationEntitiesBikePointOccupancySchema).array()['~standard'],
  },
})

export const getOccupancyCarParkHandler = defineHandler({
  response: {
    '~standard': type(TflApiPresentationEntitiesCarParkOccupancySchema).array()['~standard'],
  },
})

export const getOccupancyCarParkIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TflApiPresentationEntitiesCarParkOccupancySchema['~standard'] },
})

export const getOccupancyChargeConnectorHandler = defineHandler({
  response: {
    '~standard': type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array()[
      '~standard'
    ],
  },
})

export const getOccupancyChargeConnectorIdsHandler = defineHandler({
  param: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array()[
      '~standard'
    ],
  },
})

export const getPlaceHandler = defineHandler({
  query: {
    '~standard': type({
      'radius?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'categories?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'includeChildren?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'activeOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'numberOfPlacesToReturn?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'placeGeo.swLat?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'placeGeo.swLon?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'placeGeo.neLat?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'placeGeo.neLon?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'placeGeo.lat?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'placeGeo.lon?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesStopPointSchema).array()['~standard'] },
})

export const getPlaceAddressStreetsPostcodeHandler = defineHandler({
  param: { '~standard': type({ Postcode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      postcode: 'string',
      'postcodeInput.postcode?': type('string').and(
        /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getPlaceMetaCategoriesHandler = defineHandler({
  response: {
    '~standard': type(TflApiPresentationEntitiesPlaceCategorySchema).array()['~standard'],
  },
})

export const getPlaceMetaPlaceTypesHandler = defineHandler({
  response: {
    '~standard': type(TflApiPresentationEntitiesPlaceCategorySchema).array()['~standard'],
  },
})

export const getPlaceSearchHandler = defineHandler({
  query: {
    '~standard': type({
      name: 'string',
      'types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesPlaceSchema).array()['~standard'] },
})

export const getPlaceTypeTypesHandler = defineHandler({
  param: {
    '~standard': type({
      types: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'activeOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesPlaceSchema).array()['~standard'] },
})

export const getPlaceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeChildren?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesPlaceSchema).array()['~standard'] },
})

export const getPlaceTypeAtLatLonHandler = defineHandler({
  param: {
    '~standard': type({
      type: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      Lat: 'string',
      Lon: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      lat: 'string',
      lon: 'string',
      'location.lat': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'location.lon': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getPlaceTypeOverlayZLatLonWidthHeightHandler = defineHandler({
  param: {
    '~standard': type({
      z: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      type: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      width: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      height: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      Lat: 'string',
      Lon: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      lat: 'string',
      lon: 'string',
      'location.lat': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'location.lon': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getRoadHandler = defineHandler({
  response: {
    '~standard': type(TflApiPresentationEntitiesRoadCorridorSchema).array()['~standard'],
  },
})

export const getRoadMetaCategoriesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getRoadMetaSeveritiesHandler = defineHandler({
  response: {
    '~standard': type(TflApiPresentationEntitiesStatusSeveritySchema).array()['~standard'],
  },
})

export const getRoadAllDisruptionDisruptionIdsHandler = defineHandler({
  param: {
    '~standard': type({
      disruptionIds: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'stripContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': TflApiPresentationEntitiesRoadDisruptionSchema['~standard'] },
})

export const getRoadAllStreetDisruptionHandler = defineHandler({
  query: {
    '~standard': type({
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getRoadIdsHandler = defineHandler({
  param: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type(TflApiPresentationEntitiesRoadCorridorSchema).array()['~standard'],
  },
})

export const getRoadIdsDisruptionHandler = defineHandler({
  param: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'stripContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'severities?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'categories?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'closures?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(TflApiPresentationEntitiesRoadDisruptionSchema).array()['~standard'],
  },
})

export const getRoadIdsStatusHandler = defineHandler({
  param: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'dateRangeNullable.startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'dateRangeNullable.endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(TflApiPresentationEntitiesRoadCorridorSchema).array()['~standard'],
  },
})

export const getSearchHandler = defineHandler({
  query: { '~standard': type({ query: 'string' })['~standard'] },
  response: { '~standard': TflApiPresentationEntitiesSearchResponseSchema['~standard'] },
})

export const getSearchBusSchedulesHandler = defineHandler({
  query: { '~standard': type({ query: 'string' })['~standard'] },
  response: { '~standard': TflApiPresentationEntitiesSearchResponseSchema['~standard'] },
})

export const getSearchMetaCategoriesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getSearchMetaSearchProvidersHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getSearchMetaSortsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getStopPointHandler = defineHandler({
  query: {
    '~standard': type({
      stopTypes: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'useStopPointHierarchy?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'modes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'categories?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'returnLines?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'location.lat': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'location.lon': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': TflApiPresentationEntitiesStopPointsResponseSchema['~standard'] },
})

export const getStopPointMetaCategoriesHandler = defineHandler({
  response: {
    '~standard': type(TflApiPresentationEntitiesStopPointCategorySchema).array()['~standard'],
  },
})

export const getStopPointMetaModesHandler = defineHandler({
  response: { '~standard': type(TflApiPresentationEntitiesModeSchema).array()['~standard'] },
})

export const getStopPointMetaStopTypesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getStopPointModeModesHandler = defineHandler({
  param: {
    '~standard': type({
      modes: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TflApiPresentationEntitiesStopPointsResponseSchema['~standard'] },
})

export const getStopPointModeModesDisruptionHandler = defineHandler({
  param: {
    '~standard': type({
      modes: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'includeRouteBlockedStops?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: {
    '~standard': type(TflApiPresentationEntitiesDisruptedPointSchema).array()['~standard'],
  },
})

export const getStopPointSearchHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'modes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'faresOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'lines?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'includeHubs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tflOperatedNationalRailStationsOnly?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': TflApiPresentationEntitiesSearchResponseSchema['~standard'] },
})

export const getStopPointSearchQueryHandler = defineHandler({
  param: { '~standard': type({ query: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'modes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'faresOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'lines?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'includeHubs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tflOperatedNationalRailStationsOnly?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': TflApiPresentationEntitiesSearchResponseSchema['~standard'] },
})

export const getStopPointServiceTypesHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'lineIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'modes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type(TflApiPresentationEntitiesLineServiceTypeSchema).array()['~standard'],
  },
})

export const getStopPointSmsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'output?': 'string' })['~standard'] },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getStopPointTypeTypesHandler = defineHandler({
  param: {
    '~standard': type({
      types: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesStopPointSchema).array()['~standard'] },
})

export const getStopPointTypeTypesPagePageHandler = defineHandler({
  param: {
    '~standard': type({
      types: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      page: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesStopPointSchema).array()['~standard'] },
})

export const getStopPointIdsHandler = defineHandler({
  param: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'includeCrowdingData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesStopPointSchema).array()['~standard'] },
})

export const getStopPointIdsDisruptionHandler = defineHandler({
  param: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'getFamily?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeRouteBlockedStops?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'flattenResponse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(TflApiPresentationEntitiesDisruptedPointSchema).array()['~standard'],
  },
})

export const getStopPointIdArrivalDeparturesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      lineIds: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type(TflApiPresentationEntitiesArrivalDepartureSchema).array()['~standard'],
  },
})

export const getStopPointIdArrivalsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(TflApiPresentationEntitiesPredictionSchema).array()['~standard'] },
})

export const getStopPointIdCanReachOnLineLineIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', lineId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'serviceTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Regular' | 'Night'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesStopPointSchema).array()['~standard'] },
})

export const getStopPointIdCrowdingLineHandler = defineHandler({
  param: { '~standard': type({ id: 'string', line: 'string' })['~standard'] },
  query: { '~standard': type({ direction: "'inbound' | 'outbound' | 'all'" })['~standard'] },
  response: { '~standard': type(TflApiPresentationEntitiesStopPointSchema).array()['~standard'] },
})

export const getStopPointIdDirectionToToStopPointIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', toStopPointId: 'string' })['~standard'] },
  query: { '~standard': type({ 'lineId?': 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getStopPointIdRouteHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'serviceTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Regular' | 'Night'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(TflApiPresentationEntitiesStopPointRouteSectionSchema).array()['~standard'],
  },
})

export const getStopPointIdPlaceTypesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      placeTypes: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesPlaceSchema).array()['~standard'] },
})

export const getStopPointStopPointIdCarParksHandler = defineHandler({
  param: { '~standard': type({ stopPointId: 'string' })['~standard'] },
  response: { '~standard': type(TflApiPresentationEntitiesPlaceSchema).array()['~standard'] },
})

export const getStopPointStopPointIdTaxiRanksHandler = defineHandler({
  param: { '~standard': type({ stopPointId: 'string' })['~standard'] },
  response: { '~standard': type(TflApiPresentationEntitiesPlaceSchema).array()['~standard'] },
})

export const getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightHandler =
  defineHandler({
    param: {
      '~standard': type({
        z: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        pinLat: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        pinLon: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        mapCenterLat: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        mapCenterLon: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        width: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        height: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        scenarioTitle: 'string',
        timeOfDayId: 'string',
        modeId: 'string',
        direction: "'Average' | 'From' | 'To'",
        travelTimeInterval: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        compareType: 'string',
        compareValue: 'string',
      })['~standard'],
    },
    response: { '~standard': SystemObjectSchema['~standard'] },
  })

export const getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightHandler =
  defineHandler({
    param: {
      '~standard': type({
        z: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        pinLat: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        pinLon: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        mapCenterLat: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        mapCenterLon: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        width: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        height: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        scenarioTitle: 'string',
        timeOfDayId: 'string',
        modeId: 'string',
        direction: "'Average' | 'From' | 'To'",
        travelTimeInterval: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': SystemObjectSchema['~standard'] },
  })

export const getVehicleIdsArrivalsHandler = defineHandler({
  param: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(TflApiPresentationEntitiesPredictionSchema).array()['~standard'] },
})
