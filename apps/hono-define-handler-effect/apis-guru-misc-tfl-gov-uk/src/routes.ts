import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const SystemDataSpatialDbGeographyWellKnownValueSchema = Schema.Struct({
  coordinateSystemId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  wellKnownBinary: Schema.optionalKey(Schema.String),
  wellKnownText: Schema.optionalKey(Schema.String),
})

export type SystemDataSpatialDbGeographyWellKnownValue = Schema.Schema.Type<
  typeof SystemDataSpatialDbGeographyWellKnownValueSchema
>

export const SystemDataSpatialDbGeographySchema = Schema.Struct({
  geography: Schema.optionalKey(SystemDataSpatialDbGeographyWellKnownValueSchema),
})

export type SystemDataSpatialDbGeography = Schema.Schema.Type<
  typeof SystemDataSpatialDbGeographySchema
>

export const SystemObjectSchema = Schema.Struct({})

export type SystemObject = Schema.Schema.Type<typeof SystemObjectSchema>

export const TflApiCommonApiVersionInfoSchema = Schema.Struct({
  assemblies: Schema.optionalKey(Schema.Array(Schema.String)),
  label: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  version: Schema.optionalKey(Schema.String),
})

export type TflApiCommonApiVersionInfo = Schema.Schema.Type<typeof TflApiCommonApiVersionInfoSchema>

export const TflApiCommonDateRangeSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type TflApiCommonDateRange = Schema.Schema.Type<typeof TflApiCommonDateRangeSchema>

export const TflApiCommonDateRangeNullableSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type TflApiCommonDateRangeNullable = Schema.Schema.Type<
  typeof TflApiCommonDateRangeNullableSchema
>

export const TflApiCommonGeoPointSchema = Schema.Struct({ lat: Schema.Number, lon: Schema.Number })

export type TflApiCommonGeoPoint = Schema.Schema.Type<typeof TflApiCommonGeoPointSchema>

export const TflApiCommonJourneyPlannerJpElevationSchema = Schema.Struct({
  distance: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  endLat: Schema.optionalKey(Schema.Number),
  endLon: Schema.optionalKey(Schema.Number),
  gradient: Schema.optionalKey(Schema.Number),
  heightFromPreviousPoint: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  startLat: Schema.optionalKey(Schema.Number),
  startLon: Schema.optionalKey(Schema.Number),
})

export type TflApiCommonJourneyPlannerJpElevation = Schema.Schema.Type<
  typeof TflApiCommonJourneyPlannerJpElevationSchema
>

export const TflApiCommonPlaceGeoSchema = Schema.Struct({
  lat: Schema.optionalKey(Schema.Number),
  lon: Schema.optionalKey(Schema.Number),
  neLat: Schema.optionalKey(Schema.Number),
  neLon: Schema.optionalKey(Schema.Number),
  swLat: Schema.optionalKey(Schema.Number),
  swLon: Schema.optionalKey(Schema.Number),
})

export type TflApiCommonPlaceGeo = Schema.Schema.Type<typeof TflApiCommonPlaceGeoSchema>

export const TflApiCommonPostcodeInputSchema = Schema.Struct({
  postcode: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
      ),
    ),
  ),
})

export type TflApiCommonPostcodeInput = Schema.Schema.Type<typeof TflApiCommonPostcodeInputSchema>

export const TflApiPresentationEntitiesAccidentStatsCasualtySchema = Schema.Struct({
  age: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ageBand: Schema.optionalKey(Schema.String),
  class: Schema.optionalKey(Schema.String),
  mode: Schema.optionalKey(Schema.String),
  severity: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesAccidentStatsCasualty = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesAccidentStatsCasualtySchema
>

export const TflApiPresentationEntitiesAccidentStatsVehicleSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesAccidentStatsVehicle = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesAccidentStatsVehicleSchema
>

export const TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema = Schema.Struct({
  borough: Schema.optionalKey(Schema.String),
  casualties: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesAccidentStatsCasualtySchema),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  lat: Schema.optionalKey(Schema.Number),
  location: Schema.optionalKey(Schema.String),
  lon: Schema.optionalKey(Schema.Number),
  severity: Schema.optionalKey(Schema.String),
  vehicles: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesAccidentStatsVehicleSchema)),
})

export type TflApiPresentationEntitiesAccidentStatsAccidentDetail = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema
>

export const TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummarySchema =
  Schema.Struct({
    accidents: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    borough: Schema.optionalKey(Schema.String),
    year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  })

export type TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummary = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummarySchema
>

export const TflApiPresentationEntitiesActiveServiceTypeSchema = Schema.Struct({
  mode: Schema.optionalKey(Schema.String),
  serviceType: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesActiveServiceType = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesActiveServiceTypeSchema
>

export const TflApiPresentationEntitiesAdditionalPropertiesSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.String),
  modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  sourceSystemKey: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesAdditionalProperties = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesAdditionalPropertiesSchema
>

export const TflApiPresentationEntitiesPredictionTimingSchema = Schema.Struct({
  countdownServerAdjustment: Schema.optionalKey(Schema.String),
  insert: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  read: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  received: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  sent: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  source: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type TflApiPresentationEntitiesPredictionTiming = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesPredictionTimingSchema
>

export const TflApiPresentationEntitiesArrivalDepartureSchema = Schema.Struct({
  cause: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason for cancellation or delay' }),
  ),
  departureStatus: Schema.optionalKey(
    Schema.Literals(['OnTime', 'Delayed', 'Cancelled', 'NotStoppingAtStation']).annotate({
      description: 'Status of departure',
    }),
  ),
  destinationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the destination' }),
  ),
  destinationNaptanId: Schema.optionalKey(
    Schema.String.annotate({ description: "Naptan Identifier for the prediction's destination" }),
  ),
  estimatedTimeOfArrival: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Estimated time of arrival' }),
  ),
  estimatedTimeOfDeparture: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Estimated time of arrival' }),
  ),
  minutesAndSecondsToArrival: Schema.optionalKey(
    Schema.String.annotate({ description: 'Estimated time of arrival' }),
  ),
  minutesAndSecondsToDeparture: Schema.optionalKey(
    Schema.String.annotate({ description: 'Estimated time of arrival' }),
  ),
  naptanId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier for the prediction' }),
  ),
  platformName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Platform name (for bus, this is the stop letter)' }),
  ),
  scheduledTimeOfArrival: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Estimated time of arrival' }),
  ),
  scheduledTimeOfDeparture: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Estimated time of arrival' }),
  ),
  stationName: Schema.optionalKey(Schema.String.annotate({ description: 'Station name' })),
  timing: Schema.optionalKey(TflApiPresentationEntitiesPredictionTimingSchema),
}).annotate({ description: 'DTO to capture the prediction details' })

export type TflApiPresentationEntitiesArrivalDeparture = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesArrivalDepartureSchema
>

export const TflApiPresentationEntitiesArrivalDepartureWithLineSchema = Schema.Struct({
  cause: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason for cancellation or delay' }),
  ),
  departureStatus: Schema.optionalKey(
    Schema.Literals(['OnTime', 'Delayed', 'Cancelled', 'NotStoppingAtStation']).annotate({
      description: 'Status of departure',
    }),
  ),
  destinationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the destination' }),
  ),
  destinationNaptanId: Schema.optionalKey(
    Schema.String.annotate({ description: "Naptan Identifier for the prediction's destination" }),
  ),
  estimatedTimeOfArrival: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Estimated time of arrival' }),
  ),
  estimatedTimeOfDeparture: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Estimated time of arrival' }),
  ),
  lineId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Train operating company name' }),
  ),
  lineName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Train operating company code' }),
  ),
  minutesAndSecondsToArrival: Schema.optionalKey(
    Schema.String.annotate({ description: 'Estimated time of arrival' }),
  ),
  minutesAndSecondsToDeparture: Schema.optionalKey(
    Schema.String.annotate({ description: 'Estimated time of arrival' }),
  ),
  naptanId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier for the prediction' }),
  ),
  platformName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Platform name (for bus, this is the stop letter)' }),
  ),
  scheduledTimeOfArrival: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Estimated time of arrival' }),
  ),
  scheduledTimeOfDeparture: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Estimated time of arrival' }),
  ),
  stationName: Schema.optionalKey(Schema.String.annotate({ description: 'Station name' })),
  timing: Schema.optionalKey(TflApiPresentationEntitiesPredictionTimingSchema),
}).annotate({ description: 'DTO to capture the prediction details' })

export type TflApiPresentationEntitiesArrivalDepartureWithLine = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesArrivalDepartureWithLineSchema
>

export const TflApiPresentationEntitiesBaySchema = Schema.Struct({
  bayCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  bayType: Schema.optionalKey(Schema.String),
  free: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  occupied: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type TflApiPresentationEntitiesBay = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesBaySchema
>

export const TflApiPresentationEntitiesBikePointOccupancySchema = Schema.Struct({
  bikesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Total bike counts' }),
  ),
  eBikesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Total ebikes count' }),
  ),
  emptyDocks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Empty docks' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Id of the bike point such as BikePoints_1' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name / Common name of the bike point' }),
  ),
  standardBikesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Total standard bikes count' }),
  ),
  totalDocks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Total docks available' }),
  ),
}).annotate({ description: 'Bike point occupancy' })

export type TflApiPresentationEntitiesBikePointOccupancy = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesBikePointOccupancySchema
>

export const TflApiPresentationEntitiesCarParkOccupancySchema = Schema.Struct({
  bays: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesBaySchema)),
  carParkDetailsUrl: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesCarParkOccupancy = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesCarParkOccupancySchema
>

export const TflApiPresentationEntitiesChargeConnectorOccupancySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ description: '' })),
  sourceSystemPlaceId: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
}).annotate({ description: '' })

export type TflApiPresentationEntitiesChargeConnectorOccupancy = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesChargeConnectorOccupancySchema
>

export const TflApiPresentationEntitiesCoordinateSchema = Schema.Struct({
  easting: Schema.optionalKey(Schema.Number),
  latitude: Schema.optionalKey(Schema.Number),
  longitude: Schema.optionalKey(Schema.Number),
  northing: Schema.optionalKey(Schema.Number),
  xCoord: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  yCoord: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type TflApiPresentationEntitiesCoordinate = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesCoordinateSchema
>

export const TflApiPresentationEntitiesPassengerFlowSchema = Schema.Struct({
  timeSlice: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time in 24hr format with 15 minute intervals e.g. 0500-0515, 0515-0530 etc.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Count of passenger flow towards a platform',
    }),
  ),
})

export type TflApiPresentationEntitiesPassengerFlow = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesPassengerFlowSchema
>

export const TflApiPresentationEntitiesTrainLoadingSchema = Schema.Struct({
  direction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Direction in regards to Journey Planner i.e. inbound or outbound',
    }),
  ),
  line: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Line Name e.g. "Victoria"' }),
  ),
  lineDirection: Schema.optionalKey(
    Schema.String.annotate({ description: 'Direction of the Line e.g. NB, SB, WB etc.' }),
  ),
  naptanTo: Schema.optionalKey(
    Schema.String.annotate({ description: 'Naptan of the adjacent station' }),
  ),
  platformDirection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Direction displayed on the platform e.g. NB, SB, WB etc.',
    }),
  ),
  timeSlice: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time in 24hr format with 15 minute intervals e.g. 0500-0515, 0515-0530 etc.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Scale between 1-6, \r\n             1 = Very quiet, 2 = Quiet, 3 = Fairly busy, 4 = Busy, 5 = Very busy, 6 = Exceptionally busy',
    }),
  ),
})

export type TflApiPresentationEntitiesTrainLoading = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesTrainLoadingSchema
>

export const TflApiPresentationEntitiesCrowdingSchema = Schema.Struct({
  passengerFlows: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesPassengerFlowSchema).annotate({
      description: 'Busiest times at a station (static information)',
    }),
  ),
  trainLoadings: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesTrainLoadingSchema).annotate({
      description:
        'Train Loading on a scale 1-6, 1 being "Very quiet" and 6 being "Exceptionally busy" (static information)',
    }),
  ),
})

export type TflApiPresentationEntitiesCrowding = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesCrowdingSchema
>

export const TflApiPresentationEntitiesCycleSuperhighwaySchema = Schema.Struct({
  geography: Schema.optionalKey(SystemDataSpatialDbGeographySchema),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id' })),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'The long label to show on maps when zoomed in' }),
  ),
  labelShort: Schema.optionalKey(
    Schema.String.annotate({ description: 'The short label to show on maps' }),
  ),
  modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the data was last updated' }),
  ),
  routeType: Schema.optionalKey(
    Schema.Literals([
      'Unknown',
      'All',
      'Cycle Superhighways',
      'Quietways',
      'Cycleways',
      'Mini-Hollands',
      'Central London Grid',
      'Streetspace Route',
    ]).annotate({
      description: 'Type of cycle route e.g CycleSuperhighways, Quietways, MiniHollands etc',
    }),
  ),
  segmented: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the route is split into segments' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'Unknown',
      'All',
      'Open',
      'In Progress',
      'Planned',
      'Planned - Subject to feasibility and consultation.',
      'Not Open',
    ]).annotate({ description: 'Cycle route status i.e Proposed, Existing etc' }),
  ),
}).annotate({ description: '' })

export type TflApiPresentationEntitiesCycleSuperhighway = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesCycleSuperhighwaySchema
>

export const TflApiPresentationEntitiesDisruptedPointSchema = Schema.Struct({
  additionalInformation: Schema.optionalKey(Schema.String),
  appearance: Schema.optionalKey(Schema.String),
  atcoCode: Schema.optionalKey(Schema.String),
  commonName: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  fromDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  mode: Schema.optionalKey(Schema.String),
  stationAtcoCode: Schema.optionalKey(Schema.String),
  toDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  type: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesDisruptedPoint = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesDisruptedPointSchema
>

type TflApiPresentationEntitiesPlaceType = {
  additionalProperties?: readonly Schema.Schema.Type<
    typeof TflApiPresentationEntitiesAdditionalPropertiesSchema
  >[]
  children?: readonly TflApiPresentationEntitiesPlaceType[]
  childrenUrls?: readonly string[]
  commonName?: string
  distance?: number
  id?: string
  lat?: number
  lon?: number
  placeType?: string
  url?: string
}

export const TflApiPresentationEntitiesPlaceSchema: Schema.Codec<
  TflApiPresentationEntitiesPlaceType,
  unknown
> = Schema.Struct({
  additionalProperties: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesAdditionalPropertiesSchema).annotate({
      description: 'A bag of additional key/value pairs with extra information about this place.',
    }),
  ),
  children: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => TflApiPresentationEntitiesPlaceSchema)),
  ),
  childrenUrls: Schema.optionalKey(Schema.Array(Schema.String)),
  commonName: Schema.optionalKey(Schema.String.annotate({ description: 'A human readable name.' })),
  distance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The distance of the place from its search point, if this is the result\r\n            of a geographical search, otherwise zero.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'A unique identifier.' })),
  lat: Schema.optionalKey(
    Schema.Number.annotate({ description: 'WGS84 latitude of the location.' }),
  ),
  lon: Schema.optionalKey(
    Schema.Number.annotate({ description: 'WGS84 longitude of the location.' }),
  ),
  placeType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of Place. See /Place/Meta/placeTypes for possible values.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique location of this resource.' }),
  ),
})

export type TflApiPresentationEntitiesPlace = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesPlaceSchema
>

export const TflApiPresentationEntitiesLineGroupSchema = Schema.Struct({
  lineIdentifier: Schema.optionalKey(Schema.Array(Schema.String)),
  naptanIdReference: Schema.optionalKey(Schema.String),
  stationAtcoCode: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesLineGroup = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesLineGroupSchema
>

export const TflApiPresentationEntitiesLineModeGroupSchema = Schema.Struct({
  lineIdentifier: Schema.optionalKey(Schema.Array(Schema.String)),
  modeName: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesLineModeGroup = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesLineModeGroupSchema
>

export const TflApiPresentationEntitiesIdentifierSchema = Schema.Struct({
  crowding: Schema.optionalKey(TflApiPresentationEntitiesCrowdingSchema),
  fullName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  motType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  network: Schema.optionalKey(Schema.String),
  routeType: Schema.optionalKey(
    Schema.Literals([
      'Unknown',
      'All',
      'Cycle Superhighways',
      'Quietways',
      'Cycleways',
      'Mini-Hollands',
      'Central London Grid',
      'Streetspace Route',
    ]),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'Unknown',
      'All',
      'Open',
      'In Progress',
      'Planned',
      'Planned - Subject to feasibility and consultation.',
      'Not Open',
    ]),
  ),
  type: Schema.optionalKey(Schema.String),
  uri: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesIdentifier = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesIdentifierSchema
>

export const TflApiPresentationEntitiesStopPointSchema = Schema.Struct({
  accessibilitySummary: Schema.optionalKey(Schema.String),
  additionalProperties: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesAdditionalPropertiesSchema).annotate({
      description: 'A bag of additional key/value pairs with extra information about this place.',
    }),
  ),
  children: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
  childrenUrls: Schema.optionalKey(Schema.Array(Schema.String)),
  commonName: Schema.optionalKey(Schema.String.annotate({ description: 'A human readable name.' })),
  distance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The distance of the place from its search point, if this is the result\r\n            of a geographical search, otherwise zero.',
    }),
  ),
  fullName: Schema.optionalKey(Schema.String),
  hubNaptanCode: Schema.optionalKey(Schema.String),
  icsCode: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'A unique identifier.' })),
  indicator: Schema.optionalKey(
    Schema.String.annotate({ description: 'The indicator of the stop point e.g. "Stop K"' }),
  ),
  individualStopId: Schema.optionalKey(Schema.String),
  lat: Schema.optionalKey(
    Schema.Number.annotate({ description: 'WGS84 latitude of the location.' }),
  ),
  lineGroup: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesLineGroupSchema)),
  lineModeGroups: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesLineModeGroupSchema)),
  lines: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesIdentifierSchema)),
  lon: Schema.optionalKey(
    Schema.Number.annotate({ description: 'WGS84 longitude of the location.' }),
  ),
  modes: Schema.optionalKey(Schema.Array(Schema.String)),
  naptanId: Schema.optionalKey(Schema.String),
  naptanMode: Schema.optionalKey(Schema.String),
  placeType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of Place. See /Place/Meta/placeTypes for possible values.',
    }),
  ),
  platformName: Schema.optionalKey(Schema.String),
  smsCode: Schema.optionalKey(Schema.String),
  stationNaptan: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Boolean),
  stopLetter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The stop letter, if it could be cleansed from the Indicator e.g. "K"',
    }),
  ),
  stopType: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique location of this resource.' }),
  ),
})

export type TflApiPresentationEntitiesStopPoint = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesStopPointSchema
>

export const TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema = Schema.Struct({
  ordinal: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  stopPoint: Schema.optionalKey(TflApiPresentationEntitiesStopPointSchema),
})

export type TflApiPresentationEntitiesRouteSectionNaptanEntrySequence = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema
>

export const TflApiPresentationEntitiesDisruptedRouteSchema = Schema.Struct({
  destinationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Destination StopPoint' }),
  ),
  direction: Schema.optionalKey(Schema.String.annotate({ description: 'Inbound or Outbound' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the route' })),
  isEntireRouteSection: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this represents the entire route section' }),
  ),
  lineId: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the Line' })),
  lineString: Schema.optionalKey(
    Schema.String.annotate({
      description: "The co-ordinates of the route's path as a geoJSON lineString",
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name such as "72"' })),
  originationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Origin StopPoint' }),
  ),
  routeCode: Schema.optionalKey(Schema.String.annotate({ description: 'The route code' })),
  routeSectionNaptanEntrySequence: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema),
  ),
  validFrom: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The DateTime that the Service containing this Route is valid from.',
    }),
  ),
  validTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The DateTime that the Service containing this Route is valid until.',
    }),
  ),
  via: Schema.optionalKey(TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema),
}).annotate({ description: 'keep old RouteSection name so as not to break contract' })

export type TflApiPresentationEntitiesDisruptedRoute = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesDisruptedRouteSchema
>

export const TflApiPresentationEntitiesDisruptionSchema = Schema.Struct({
  additionalInfo: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gets or sets the additionaInfo of this disruption.' }),
  ),
  affectedRoutes: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesDisruptedRouteSchema).annotate({
      description: 'Gets or sets the routes affected by this disruption',
    }),
  ),
  affectedStops: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesStopPointSchema).annotate({
      description: 'Gets or sets the stops affected by this disruption',
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals([
      'Undefined',
      'RealTime',
      'PlannedWork',
      'Information',
      'Event',
      'Crowding',
      'StatusAlert',
    ]).annotate({ description: 'Gets or sets the category of this dispruption.' }),
  ),
  categoryDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gets or sets the description of the category.' }),
  ),
  closureText: Schema.optionalKey(
    Schema.String.annotate({ description: 'Text describing the closure type' }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Gets or sets the date/time when this disruption was created.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gets or sets the description of this disruption.' }),
  ),
  lastUpdate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Gets or sets the date/time when this disruption was last updated.',
    }),
  ),
  summary: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gets or sets the summary of this disruption.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Gets or sets the disruption type of this dispruption.',
    }),
  ),
}).annotate({ description: 'Represents a disruption to a route within the transport network.' })

export type TflApiPresentationEntitiesDisruption = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesDisruptionSchema
>

export const TflApiPresentationEntitiesFaresFareSchema = Schema.Struct({
  cap: Schema.optionalKey(Schema.Number),
  cost: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  mode: Schema.optionalKey(Schema.String),
  passengerType: Schema.optionalKey(Schema.String),
  ticketTime: Schema.optionalKey(Schema.String),
  ticketType: Schema.optionalKey(Schema.String),
  validFrom: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  validUntil: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  zone: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesFaresFare = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesFaresFareSchema
>

export const TflApiPresentationEntitiesMessageSchema = Schema.Struct({
  bulletOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  header: Schema.optionalKey(Schema.Boolean),
  linkText: Schema.optionalKey(Schema.String),
  messageText: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesMessage = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesMessageSchema
>

export const TflApiPresentationEntitiesFaresFareBoundsSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  displayOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  from: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  isPopularFare: Schema.optionalKey(Schema.Boolean),
  isPopularTravelCard: Schema.optionalKey(Schema.Boolean),
  isTour: Schema.optionalKey(Schema.Boolean),
  messages: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesMessageSchema)),
  operator: Schema.optionalKey(Schema.String),
  routeCode: Schema.optionalKey(Schema.String),
  to: Schema.optionalKey(Schema.String),
  via: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesFaresFareBounds = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesFaresFareBoundsSchema
>

export const TflApiPresentationEntitiesFaresTicketTimeSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesFaresTicketTime = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesFaresTicketTimeSchema
>

export const TflApiPresentationEntitiesFaresTicketTypeSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesFaresTicketType = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesFaresTicketTypeSchema
>

export const TflApiPresentationEntitiesFaresTicketSchema = Schema.Struct({
  cost: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  displayOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  messages: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesMessageSchema)),
  mode: Schema.optionalKey(Schema.String),
  passengerType: Schema.optionalKey(Schema.String),
  ticketTime: Schema.optionalKey(TflApiPresentationEntitiesFaresTicketTimeSchema),
  ticketType: Schema.optionalKey(TflApiPresentationEntitiesFaresTicketTypeSchema),
})

export type TflApiPresentationEntitiesFaresTicket = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesFaresTicketSchema
>

export const TflApiPresentationEntitiesFaresFareDetailsSchema = Schema.Struct({
  boundsId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  contactlessPAYGOnlyFare: Schema.optionalKey(Schema.Boolean),
  displayName: Schema.optionalKey(Schema.String),
  displayOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  from: Schema.optionalKey(Schema.String),
  fromStation: Schema.optionalKey(Schema.String),
  isTour: Schema.optionalKey(Schema.Boolean),
  messages: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesMessageSchema)),
  mode: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(Schema.String),
  passengerType: Schema.optionalKey(Schema.String),
  routeCode: Schema.optionalKey(Schema.String),
  routeDescription: Schema.optionalKey(Schema.String),
  specialFare: Schema.optionalKey(Schema.Boolean),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  throughFare: Schema.optionalKey(Schema.Boolean),
  ticketsAvailable: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesFaresTicketSchema)),
  to: Schema.optionalKey(Schema.String),
  toStation: Schema.optionalKey(Schema.String),
  validatorInformation: Schema.optionalKey(Schema.String),
  via: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesFaresFareDetails = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesFaresFareDetailsSchema
>

export const TflApiPresentationEntitiesFaresFareStationSchema = Schema.Struct({
  atcoCode: Schema.optionalKey(Schema.String),
  commonName: Schema.optionalKey(Schema.String),
  fareCategory: Schema.optionalKey(
    Schema.Literals(['Cash', 'Oyster', 'Contactless', 'ContactlessOnly', 'All']),
  ),
})

export type TflApiPresentationEntitiesFaresFareStation = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesFaresFareStationSchema
>

export const TflApiPresentationEntitiesFaresFaresModeSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesFaresFaresMode = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesFaresFaresModeSchema
>

export const TflApiPresentationEntitiesFaresFaresPeriodSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  isFuture: Schema.optionalKey(Schema.Boolean),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  viewableDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type TflApiPresentationEntitiesFaresFaresPeriod = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesFaresFaresPeriodSchema
>

export const TflApiPresentationEntitiesFaresJourneySchema = Schema.Struct({
  fromStation: Schema.optionalKey(TflApiPresentationEntitiesFaresFareStationSchema),
  toStation: Schema.optionalKey(TflApiPresentationEntitiesFaresFareStationSchema),
})

export type TflApiPresentationEntitiesFaresJourney = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesFaresJourneySchema
>

export const TflApiPresentationEntitiesFaresFaresSectionSchema = Schema.Struct({
  header: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  journey: Schema.optionalKey(TflApiPresentationEntitiesFaresJourneySchema),
  messages: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesMessageSchema)),
  rows: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesFaresFareDetailsSchema)),
})

export type TflApiPresentationEntitiesFaresFaresSection = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesFaresFaresSectionSchema
>

export const TflApiPresentationEntitiesFaresPassengerTypeSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  displayOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  type: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesFaresPassengerType = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesFaresPassengerTypeSchema
>

export const TflApiPresentationEntitiesFaresRecommendationSchema = Schema.Struct({
  cost: Schema.optionalKey(Schema.String),
  discountCard: Schema.optionalKey(Schema.String),
  fareType: Schema.optionalKey(Schema.String),
  gettingYourTicket: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesMessageSchema)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  keyFeatures: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesMessageSchema)),
  notes: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesMessageSchema)),
  priceComparison: Schema.optionalKey(Schema.String),
  priceDescription: Schema.optionalKey(Schema.String),
  product: Schema.optionalKey(Schema.String),
  productType: Schema.optionalKey(Schema.String),
  rank: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  recommendedTopUp: Schema.optionalKey(Schema.String),
  rule: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  singleFare: Schema.optionalKey(Schema.Number),
  ticketTime: Schema.optionalKey(Schema.String),
  ticketType: Schema.optionalKey(Schema.String),
  zones: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesFaresRecommendation = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesFaresRecommendationSchema
>

export const TflApiPresentationEntitiesFaresRecommendationResponseSchema = Schema.Struct({
  recommendations: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesFaresRecommendationSchema),
  ),
})

export type TflApiPresentationEntitiesFaresRecommendationResponse = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesFaresRecommendationResponseSchema
>

export const TflApiPresentationEntitiesGeoCodeSearchMatchSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string describing the formatted address of the place. Adds additional context to the place's Name.",
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  lat: Schema.optionalKey(Schema.Number),
  lon: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
  types: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The type of the place e.g. "street_address"',
    }),
  ),
  url: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesGeoCodeSearchMatch = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesGeoCodeSearchMatchSchema
>

export const TflApiPresentationEntitiesPathAttributeSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesPathAttribute = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesPathAttributeSchema
>

export const TflApiPresentationEntitiesInstructionStepSchema = Schema.Struct({
  cumulativeDistance: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  cumulativeTravelTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  description: Schema.optionalKey(Schema.String),
  descriptionHeading: Schema.optionalKey(Schema.String),
  distance: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  latitude: Schema.optionalKey(Schema.Number),
  longitude: Schema.optionalKey(Schema.Number),
  pathAttribute: Schema.optionalKey(TflApiPresentationEntitiesPathAttributeSchema),
  skyDirection: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  skyDirectionDescription: Schema.optionalKey(
    Schema.Literals([
      'North',
      'NorthEast',
      'East',
      'SouthEast',
      'South',
      'SouthWest',
      'West',
      'NorthWest',
    ]),
  ),
  streetName: Schema.optionalKey(Schema.String),
  trackType: Schema.optionalKey(
    Schema.Literals([
      'CycleSuperHighway',
      'CanalTowpath',
      'QuietRoad',
      'ProvisionForCyclists',
      'BusyRoads',
      'None',
      'PushBike',
      'Quietway',
    ]),
  ),
  turnDirection: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesInstructionStep = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesInstructionStepSchema
>

export const TflApiPresentationEntitiesInstructionSchema = Schema.Struct({
  detailed: Schema.optionalKey(Schema.String),
  steps: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesInstructionStepSchema)),
  summary: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesInstruction = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesInstructionSchema
>

export const TflApiPresentationEntitiesIntervalSchema = Schema.Struct({
  stopId: Schema.optionalKey(Schema.String),
  timeToArrival: Schema.optionalKey(Schema.Number),
})

export type TflApiPresentationEntitiesInterval = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesIntervalSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema = Schema.Struct({
  busRouteId: Schema.optionalKey(Schema.String),
  hostDeviceType: Schema.optionalKey(Schema.String),
  modeType: Schema.optionalKey(Schema.String),
  nationalLocationCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  tapTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  validationType: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesJourneyPlannerFareTapDetails = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareTapSchema = Schema.Struct({
  atcoCode: Schema.optionalKey(Schema.String),
  tapDetails: Schema.optionalKey(TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema),
})

export type TflApiPresentationEntitiesJourneyPlannerFareTap = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerFareTapSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareSchema = Schema.Struct({
  chargeLevel: Schema.optionalKey(Schema.String),
  chargeProfileName: Schema.optionalKey(Schema.String),
  cost: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  highZone: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  isHopperFare: Schema.optionalKey(Schema.Boolean),
  lowZone: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  offPeak: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  peak: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  taps: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesJourneyPlannerFareTapSchema)),
})

export type TflApiPresentationEntitiesJourneyPlannerFare = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerFareSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesJourneyPlannerFareCaveat = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema
>

export const TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema =
  Schema.Struct({
    destinationId: Schema.optionalKey(Schema.String),
    destinationNumberOfBikes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    destinationNumberOfEmptySlots: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    originId: Schema.optionalKey(Schema.String),
    originNumberOfBikes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    originNumberOfEmptySlots: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  })

export type TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationData =
  Schema.Schema.Type<
    typeof TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema
  >

export const TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema = Schema.Struct({
  from: Schema.optionalKey(Schema.String),
  to: Schema.optionalKey(Schema.String),
  uri: Schema.optionalKey(Schema.String),
  via: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesJourneyPlannerJourneyVector = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema
>

export const TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema = Schema.Struct({
  caveats: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema),
  ),
  fares: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesJourneyPlannerFareSchema)),
  totalCost: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type TflApiPresentationEntitiesJourneyPlannerJourneyFare = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema
>

export const TflApiPresentationEntitiesPointSchema = Schema.Struct({
  lat: Schema.optionalKey(
    Schema.Number.annotate({ description: 'WGS84 latitude of the location.' }),
  ),
  lon: Schema.optionalKey(
    Schema.Number.annotate({ description: 'WGS84 longitude of the location.' }),
  ),
}).annotate({
  description:
    'Represents a point located at a latitude and longitude using the WGS84 co-ordinate system.',
})

export type TflApiPresentationEntitiesPoint = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesPointSchema
>

export const TflApiPresentationEntitiesJourneyPlannerObstacleSchema = Schema.Struct({
  incline: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(Schema.String),
  stopId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  type: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesJourneyPlannerObstacle = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerObstacleSchema
>

export const TflApiPresentationEntitiesJourneyPlannerPathSchema = Schema.Struct({
  elevation: Schema.optionalKey(Schema.Array(TflApiCommonJourneyPlannerJpElevationSchema)),
  lineString: Schema.optionalKey(Schema.String),
  stopPoints: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesIdentifierSchema)),
})

export type TflApiPresentationEntitiesJourneyPlannerPath = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerPathSchema
>

export const TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema = Schema.Struct({
  createdDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lastUpdateDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type TflApiPresentationEntitiesJourneyPlannerPlannedWork = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema
>

export const TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema = Schema.Struct({
  direction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The direction of the route, i.e. outbound or inbound.',
    }),
  ),
  directions: Schema.optionalKey(Schema.Array(Schema.String)),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the route' })),
  lineIdentifier: Schema.optionalKey(TflApiPresentationEntitiesIdentifierSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name such as "72"' })),
})

export type TflApiPresentationEntitiesJourneyPlannerRouteOption = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema
>

export const TflApiPresentationEntitiesJourneyPlannerLegSchema = Schema.Struct({
  arrivalPoint: Schema.optionalKey(TflApiPresentationEntitiesPointSchema),
  arrivalTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  departurePoint: Schema.optionalKey(TflApiPresentationEntitiesPointSchema),
  departureTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  disruptions: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesDisruptionSchema)),
  distance: Schema.optionalKey(Schema.Number),
  duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  hasFixedLocations: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  instruction: Schema.optionalKey(TflApiPresentationEntitiesInstructionSchema),
  interChangeDuration: Schema.optionalKey(Schema.String),
  interChangePosition: Schema.optionalKey(Schema.String),
  isDisrupted: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  mode: Schema.optionalKey(TflApiPresentationEntitiesIdentifierSchema),
  obstacles: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesJourneyPlannerObstacleSchema),
  ),
  path: Schema.optionalKey(TflApiPresentationEntitiesJourneyPlannerPathSchema),
  plannedWorks: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema),
  ),
  routeOptions: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema),
  ),
  scheduledArrivalTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  scheduledDepartureTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  speed: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesJourneyPlannerLeg = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerLegSchema
>

export const TflApiPresentationEntitiesJourneyPlannerJourneySchema = Schema.Struct({
  arrivalDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  fare: Schema.optionalKey(TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema),
  legs: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesJourneyPlannerLegSchema)),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ description: 'Object that represents an end to end journey (see schematic).' })

export type TflApiPresentationEntitiesJourneyPlannerJourney = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerJourneySchema
>

export const TflApiPresentationEntitiesValidityPeriodSchema = Schema.Struct({
  fromDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Gets or sets the start date.' }),
  ),
  isNow: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true is a realtime status rather than planned or info',
    }),
  ),
  toDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Gets or sets the end date.' }),
  ),
}).annotate({ description: 'Represents a period for which a planned works is valid.' })

export type TflApiPresentationEntitiesValidityPeriod = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesValidityPeriodSchema
>

export const TflApiPresentationEntitiesLineStatusSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  disruption: Schema.optionalKey(TflApiPresentationEntitiesDisruptionSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  lineId: Schema.optionalKey(Schema.String),
  modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  reason: Schema.optionalKey(Schema.String),
  statusSeverity: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  statusSeverityDescription: Schema.optionalKey(Schema.String),
  validityPeriods: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesValidityPeriodSchema)),
})

export type TflApiPresentationEntitiesLineStatus = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesLineStatusSchema
>

export const TflApiPresentationEntitiesMatchedRouteSchema = Schema.Struct({
  destination: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Id (NaPTAN code) or the Destination StopPoint' }),
  ),
  destinationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Destination StopPoint' }),
  ),
  direction: Schema.optionalKey(Schema.String.annotate({ description: 'Inbound or Outbound' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name such as "72"' })),
  originationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Origin StopPoint' }),
  ),
  originator: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Id (NaPTAN code) of the Origin StopPoint' }),
  ),
  routeCode: Schema.optionalKey(Schema.String.annotate({ description: 'The route code' })),
  serviceType: Schema.optionalKey(Schema.String.annotate({ description: 'Regular or Night' })),
  validFrom: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The DateTime that the Service containing this Route is valid from.',
    }),
  ),
  validTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The DateTime that the Service containing this Route is valid until.',
    }),
  ),
}).annotate({ description: 'Description of a Route used in Route search results.' })

export type TflApiPresentationEntitiesMatchedRoute = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesMatchedRouteSchema
>

export const TflApiPresentationEntitiesLineServiceTypeInfoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  uri: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesLineServiceTypeInfo = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesLineServiceTypeInfoSchema
>

export const TflApiPresentationEntitiesLineSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  crowding: Schema.optionalKey(TflApiPresentationEntitiesCrowdingSchema),
  disruptions: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesDisruptionSchema)),
  id: Schema.optionalKey(Schema.String),
  lineStatuses: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesLineStatusSchema)),
  modeName: Schema.optionalKey(Schema.String),
  modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: Schema.optionalKey(Schema.String),
  routeSections: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesMatchedRouteSchema)),
  serviceTypes: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesLineServiceTypeInfoSchema),
  ),
})

export type TflApiPresentationEntitiesLine = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesLineSchema
>

export const TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema = Schema.Struct({
  date: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(Schema.String),
  timeIs: Schema.optionalKey(Schema.String),
  uri: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesJourneyPlannerTimeAdjustment = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema
>

export const TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema = Schema.Struct({
  earlier: Schema.optionalKey(TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema),
  earliest: Schema.optionalKey(TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema),
  later: Schema.optionalKey(TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema),
  latest: Schema.optionalKey(TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema),
})

export type TflApiPresentationEntitiesJourneyPlannerTimeAdjustments = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema
>

export const TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema = Schema.Struct({
  dateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateTimeType: Schema.optionalKey(Schema.Literals(['Arriving', 'Departing'])),
  timeAdjustments: Schema.optionalKey(
    TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema,
  ),
})

export type TflApiPresentationEntitiesJourneyPlannerSearchCriteria = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema
>

export const TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema = Schema.Struct({
  cycleHireDockingStationData: Schema.optionalKey(
    TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema,
  ),
  journeyVector: Schema.optionalKey(TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema),
  journeys: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesJourneyPlannerJourneySchema)),
  lines: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesLineSchema)),
  recommendedMaxAgeMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  searchCriteria: Schema.optionalKey(TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema),
  stopMessages: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: 'A DTO representing a list of possible journeys.' })

export type TflApiPresentationEntitiesJourneyPlannerItineraryResult = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema
>

export const TflApiPresentationEntitiesKnownJourneySchema = Schema.Struct({
  hour: Schema.optionalKey(Schema.String),
  intervalId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  minute: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesKnownJourney = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesKnownJourneySchema
>

export const TflApiPresentationEntitiesLineRouteSectionSchema = Schema.Struct({
  destination: Schema.optionalKey(Schema.String),
  direction: Schema.optionalKey(Schema.String),
  fromStation: Schema.optionalKey(Schema.String),
  routeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  serviceType: Schema.optionalKey(Schema.String),
  toStation: Schema.optionalKey(Schema.String),
  vehicleDestinationText: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesLineRouteSection = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesLineRouteSectionSchema
>

export const TflApiPresentationEntitiesLineSpecificServiceTypeSchema = Schema.Struct({
  serviceType: Schema.optionalKey(TflApiPresentationEntitiesLineServiceTypeInfoSchema),
  stopServesServiceType: Schema.optionalKey(Schema.Boolean),
})

export type TflApiPresentationEntitiesLineSpecificServiceType = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesLineSpecificServiceTypeSchema
>

export const TflApiPresentationEntitiesLineServiceTypeSchema = Schema.Struct({
  lineName: Schema.optionalKey(Schema.String),
  lineSpecificServiceTypes: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesLineSpecificServiceTypeSchema),
  ),
})

export type TflApiPresentationEntitiesLineServiceType = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesLineServiceTypeSchema
>

export const TflApiPresentationEntitiesMatchedRouteSectionsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type TflApiPresentationEntitiesMatchedRouteSections = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesMatchedRouteSectionsSchema
>

export const TflApiPresentationEntitiesMatchedStopSchema = Schema.Struct({
  accessibilitySummary: Schema.optionalKey(Schema.String),
  direction: Schema.optionalKey(Schema.String),
  hasDisruption: Schema.optionalKey(Schema.Boolean),
  icsId: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lat: Schema.optionalKey(Schema.Number),
  lines: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesIdentifierSchema)),
  lon: Schema.optionalKey(Schema.Number),
  modes: Schema.optionalKey(Schema.Array(Schema.String)),
  name: Schema.optionalKey(Schema.String),
  parentId: Schema.optionalKey(Schema.String),
  routeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  stationId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Boolean),
  stopLetter: Schema.optionalKey(Schema.String),
  stopType: Schema.optionalKey(Schema.String),
  topMostParentId: Schema.optionalKey(Schema.String),
  towards: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  zone: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesMatchedStop = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesMatchedStopSchema
>

export const TflApiPresentationEntitiesModeSchema = Schema.Struct({
  isFarePaying: Schema.optionalKey(Schema.Boolean),
  isScheduledService: Schema.optionalKey(Schema.Boolean),
  isTflService: Schema.optionalKey(Schema.Boolean),
  modeName: Schema.optionalKey(Schema.String),
  motType: Schema.optionalKey(Schema.String),
  network: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesMode = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesModeSchema
>

export const TflApiPresentationEntitiesNetworkStatusSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  statusLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ description: 'Represent travel network status' })

export type TflApiPresentationEntitiesNetworkStatus = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesNetworkStatusSchema
>

export const TflApiPresentationEntitiesOrderedRouteSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  naptanIds: Schema.optionalKey(Schema.Array(Schema.String)),
  serviceType: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesOrderedRoute = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesOrderedRouteSchema
>

export const TflApiPresentationEntitiesServiceFrequencySchema = Schema.Struct({
  highestFrequency: Schema.optionalKey(Schema.Number),
  lowestFrequency: Schema.optionalKey(Schema.Number),
})

export type TflApiPresentationEntitiesServiceFrequency = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesServiceFrequencySchema
>

export const TflApiPresentationEntitiesTwentyFourHourClockTimeSchema = Schema.Struct({
  hour: Schema.optionalKey(Schema.String),
  minute: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesTwentyFourHourClockTime = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesTwentyFourHourClockTimeSchema
>

export const TflApiPresentationEntitiesPeriodSchema = Schema.Struct({
  frequency: Schema.optionalKey(TflApiPresentationEntitiesServiceFrequencySchema),
  fromTime: Schema.optionalKey(TflApiPresentationEntitiesTwentyFourHourClockTimeSchema),
  toTime: Schema.optionalKey(TflApiPresentationEntitiesTwentyFourHourClockTimeSchema),
  type: Schema.optionalKey(
    Schema.Literals(['Normal', 'FrequencyHours', 'FrequencyMinutes', 'Unknown']),
  ),
})

export type TflApiPresentationEntitiesPeriod = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesPeriodSchema
>

export const TflApiPresentationEntitiesPlaceCategorySchema = Schema.Struct({
  availableKeys: Schema.optionalKey(Schema.Array(Schema.String)),
  category: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesPlaceCategory = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesPlaceCategorySchema
>

export const TflApiPresentationEntitiesPlacePolygonSchema = Schema.Struct({
  commonName: Schema.optionalKey(Schema.String),
  geoPoints: Schema.optionalKey(Schema.Array(TflApiCommonGeoPointSchema)),
})

export type TflApiPresentationEntitiesPlacePolygon = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesPlacePolygonSchema
>

export const TflApiPresentationEntitiesPredictionSchema = Schema.Struct({
  bearing: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bearing (between 0 to 359)' }),
  ),
  currentLocation: Schema.optionalKey(
    Schema.String.annotate({ description: 'The current location of the vehicle.' }),
  ),
  destinationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the destination' }),
  ),
  destinationNaptanId: Schema.optionalKey(
    Schema.String.annotate({ description: "Naptan Identifier for the prediction's destination" }),
  ),
  direction: Schema.optionalKey(
    Schema.String.annotate({ description: 'Direction (unified to inbound/outbound)' }),
  ),
  expectedArrival: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The expected arrival time of the vehicle at the stop/station' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identitier for the prediction' }),
  ),
  lineId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the Line' }),
  ),
  lineName: Schema.optionalKey(Schema.String.annotate({ description: 'Line Name' })),
  modeName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mode name of the station/line the prediction relates to',
    }),
  ),
  naptanId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier for the prediction' }),
  ),
  operationType: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The type of the operation (1: is new or has been updated, 2: should be deleted from any client cache)',
    }),
  ),
  platformName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Platform name (for bus, this is the stop letter)' }),
  ),
  stationName: Schema.optionalKey(Schema.String.annotate({ description: 'Station name' })),
  timeToLive: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The expiry time for the prediction' }),
  ),
  timeToStation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Prediction of the Time to station in seconds',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Timestamp for when the prediction was inserted/modified (source column drives what objects are broadcast on each iteration)',
    }),
  ),
  timing: Schema.optionalKey(TflApiPresentationEntitiesPredictionTimingSchema),
  towards: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Routing information or other descriptive text about the path of the vehicle towards the destination',
    }),
  ),
  vehicleId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The actual vehicle in transit (for train modes, the leading car of the rolling set)',
    }),
  ),
}).annotate({ description: 'DTO to capture the prediction details' })

export type TflApiPresentationEntitiesPrediction = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesPredictionSchema
>

export const TflApiPresentationEntitiesRedirectSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  longUrl: Schema.optionalKey(Schema.String),
  shortUrl: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesRedirect = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesRedirectSchema
>

export const TflApiPresentationEntitiesRoadCorridorSchema = Schema.Struct({
  bounds: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Bounds of the Corridor, given by the south-east followed by the north-west co-ordinate\r\n            pair in geoJSON format e.g. "[[-1.241531,51.242151],[1.641223,53.765721]]"',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the Corridor e.g. "North Circular (A406)". This\r\n            may be identical to the Id.',
    }),
  ),
  envelope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Envelope of the Corridor, given by the corner co-ordinates of a rectangular (four-point) polygon\r\n            in geoJSON format e.g. "[[-1.241531,51.242151],[-1.241531,53.765721],[1.641223,53.765721],[1.641223,51.242151]]"',
    }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The group name of the Corridor e.g. "Central London". Most corridors are not grouped, in which case this field can be null.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Id of the Corridor e.g. "A406"' }),
  ),
  statusAggregationEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The end of the period over which status has been aggregated, or null if this is the current corridor status.',
    }),
  ),
  statusAggregationStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The start of the period over which status has been aggregated, or null if this is the current corridor status.',
    }),
  ),
  statusSeverity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Standard multi-mode status severity code' }),
  ),
  statusSeverityDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the status severity as applied to RoadCorridors',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to retrieve this Corridor.' }),
  ),
})

export type TflApiPresentationEntitiesRoadCorridor = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesRoadCorridorSchema
>

export const TflApiPresentationEntitiesRoadDisruptionScheduleSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type TflApiPresentationEntitiesRoadDisruptionSchedule = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesRoadDisruptionScheduleSchema
>

export const TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  endTime: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  polygon: Schema.optionalKey(SystemDataSpatialDbGeographySchema),
  roadDisruptionId: Schema.optionalKey(Schema.String),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  startTime: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesRoadDisruptionImpactArea = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema
>

export const TflApiPresentationEntitiesRoadDisruptionLineSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  endTime: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  isDiversion: Schema.optionalKey(Schema.Boolean),
  multiLineString: Schema.optionalKey(SystemDataSpatialDbGeographySchema),
  roadDisruptionId: Schema.optionalKey(Schema.String),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  startTime: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesRoadDisruptionLine = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesRoadDisruptionLineSchema
>

export const TflApiPresentationEntitiesRoadProjectSchema = Schema.Struct({
  boroughsBenefited: Schema.optionalKey(Schema.Array(Schema.String)),
  constructionEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  constructionStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  consultationEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  consultationPageUrl: Schema.optionalKey(Schema.String),
  consultationStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  contactEmail: Schema.optionalKey(Schema.String),
  contactName: Schema.optionalKey(Schema.String),
  cycleSuperhighwayId: Schema.optionalKey(Schema.String),
  externalPageUrl: Schema.optionalKey(Schema.String),
  phase: Schema.optionalKey(
    Schema.Literals([
      'Unscoped',
      'Concept',
      'ConsultationEnded',
      'Consultation',
      'Construction',
      'Complete',
    ]),
  ),
  projectDescription: Schema.optionalKey(Schema.String),
  projectId: Schema.optionalKey(Schema.String),
  projectName: Schema.optionalKey(Schema.String),
  projectPageUrl: Schema.optionalKey(Schema.String),
  projectSummaryPageUrl: Schema.optionalKey(Schema.String),
  schemeName: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesRoadProject = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesRoadProjectSchema
>

export const TflApiPresentationEntitiesStreetSegmentSchema = Schema.Struct({
  lineString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'geoJSON formatted LineString containing two latitude/longitude (WGS84) pairs that identify the start and end points of the street segment.',
    }),
  ),
  sourceSystemId: Schema.optionalKey(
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
      .annotate({
        description: 'The ID from the source system of the disruption that this street belongs to.',
      }),
  ),
  sourceSystemKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The key of the source system of the disruption that this street belongs to.',
    }),
  ),
  toid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A 16 digit unique integer identifying a OS ITN (Ordnance Survey Integrated Transport Network) road link.',
    }),
  ),
})

export type TflApiPresentationEntitiesStreetSegment = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesStreetSegmentSchema
>

export const TflApiPresentationEntitiesStreetSchema = Schema.Struct({
  closure: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of road closure. Some example values:\r\n            Open = road is open, not blocked, not closed, not restricted. It maybe that the disruption has been moved out of the carriageway.\r\n            Partial Closure = road is partially blocked, closed or restricted. \r\n            Full Closure = road is fully blocked or closed.',
    }),
  ),
  directions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The direction of the disruption on the street. Some example values:\r\n            All Directions\r\n            All Approaches\r\n            Clockwise\r\n            Anti-Clockwise\r\n            Northbound\r\n            Eastbound\r\n            Southbound\r\n            Westbound\r\n            Both Directions',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Street name' })),
  segments: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesStreetSegmentSchema).annotate({
      description: 'Geographic description of the sections of this street that are affected.',
    }),
  ),
  sourceSystemId: Schema.optionalKey(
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
      .annotate({
        description: 'The ID from the source system of the disruption that this street belongs to.',
      }),
  ),
  sourceSystemKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The key of the source system of the disruption that this street belongs to.',
    }),
  ),
})

export type TflApiPresentationEntitiesStreet = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesStreetSchema
>

export const TflApiPresentationEntitiesRoadDisruptionSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Describes the nature of disruption e.g. Traffic Incidents, Works',
    }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full text of comments describing the disruption, including details of any road closures and diversions, where appropriate.',
    }),
  ),
  corridorIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The Ids of affected corridors, if any.' }),
  ),
  currentUpdate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text of the most recent update from the LSTCC on the state of the\r\n             disruption, including the current traffic impact and any advice to\r\n             road users.',
    }),
  ),
  currentUpdateDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time when the last CurrentUpdate description was recorded, \r\n            or null if no CurrentUpdate has been applied.',
    }),
  ),
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time on which the disruption ended. For planned disruptions, this date will have a valid value. For unplanned \r\n            disruptions in progress, this field will be omitted.',
    }),
  ),
  geography: Schema.optionalKey(SystemDataSpatialDbGeographySchema),
  geometry: Schema.optionalKey(SystemDataSpatialDbGeographySchema),
  hasClosures: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if any of the affected Streets have a "Full Closure" status, false otherwise. A RoadDisruption that has HasClosures is considered a \r\n            Severe or Serious disruption for severity filtering purposes.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the road disruption' }),
  ),
  isProvisional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the disruption is planned on a future date that is open to change',
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time on which the disruption was last modified in the system. This information can reliably be used by a developer to quickly\r\n            compare two instances of the same disruption to determine if it has been changed.',
    }),
  ),
  levelOfInterest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This describes the level of potential impact on traffic operations of the disruption. \r\n            High = e.g. a one-off disruption on a major or high profile route which will require a high level of operational attention \r\n            Medium = This is the default value \r\n            Low = e.g. a frequently occurring disruption which is well known',
    }),
  ),
  linkText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text of any associated link' }),
  ),
  linkUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url of any associated link' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Main road name / number (borough) or preset area name where the disruption is located. This might be useful for a map popup where space is limited.',
    }),
  ),
  ordinal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An ordinal of the disruption based on severity, level of interest and corridor.',
    }),
  ),
  point: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Latitude and longitude (WGS84) of the centroid of the disruption, stored in a geoJSON-formatted string.',
    }),
  ),
  publishEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  publishStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'TDM Additional properties' }),
  ),
  recurringSchedules: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesRoadDisruptionScheduleSchema),
  ),
  roadDisruptionImpactAreas: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema),
  ),
  roadDisruptionLines: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesRoadDisruptionLineSchema),
  ),
  roadProject: Schema.optionalKey(TflApiPresentationEntitiesRoadProjectSchema),
  severity: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the severity of the disruption.' }),
  ),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time which the disruption started. For a planned disruption (i.e. planned road works) this date will be in the future.\r\n            For unplanned disruptions, this will default to the date on which the disruption was first recorded, but may be adjusted by the operator.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This describes the status of the disruption.  \r\n            Active = currently in progress \r\n            Active Long Term = currently in progress and long term\r\n            Scheduled = scheduled to start within the next 180 days\r\n            Recurring Works = planned maintenance works that follow a regular routine or pattern and whose next occurrence is to start within the next 180 days.\r\n            Recently Cleared = recently cleared in the last 24 hours\r\n            Note that the status of Scheduled or Recurring Works disruptions will change to Active when they start, and will change status again when they end.',
    }),
  ),
  streets: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesStreetSchema).annotate({
      description: 'A collection of zero or more streets affected by the disruption.',
    }),
  ),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Describes the sub-category of disruption e.g. Collapsed Manhole, Abnormal Load',
    }),
  ),
  timeFrame: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to retrieve this road disruption' }),
  ),
})

export type TflApiPresentationEntitiesRoadDisruption = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesRoadDisruptionSchema
>

export const TflApiPresentationEntitiesRouteSearchMatchSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  lat: Schema.optionalKey(Schema.Number),
  lineId: Schema.optionalKey(Schema.String),
  lineName: Schema.optionalKey(Schema.String),
  lineRouteSection: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesLineRouteSectionSchema),
  ),
  lon: Schema.optionalKey(Schema.Number),
  matchedRouteSections: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesMatchedRouteSectionsSchema),
  ),
  matchedStops: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesMatchedStopSchema)),
  mode: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesRouteSearchMatch = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesRouteSearchMatchSchema
>

export const TflApiPresentationEntitiesRouteSearchResponseSchema = Schema.Struct({
  input: Schema.optionalKey(Schema.String),
  searchMatches: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesRouteSearchMatchSchema)),
})

export type TflApiPresentationEntitiesRouteSearchResponse = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesRouteSearchResponseSchema
>

export const TflApiPresentationEntitiesStopPointSequenceSchema = Schema.Struct({
  branchId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The id of this branch.' }),
  ),
  direction: Schema.optionalKey(Schema.String),
  lineId: Schema.optionalKey(Schema.String),
  lineName: Schema.optionalKey(Schema.String),
  nextBranchIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The ids of the next branch(es) in the sequence. Note that the next and previous branch id can be\r\n            identical in the case of a looped route e.g. the Circle line.',
    }),
  ),
  prevBranchIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The ids of the previous branch(es) in the sequence. Note that the next and previous branch id can be\r\n            identical in the case of a looped route e.g. the Circle line.',
    }),
  ),
  serviceType: Schema.optionalKey(Schema.Literals(['Regular', 'Night'])),
  stopPoint: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesMatchedStopSchema)),
})

export type TflApiPresentationEntitiesStopPointSequence = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesStopPointSequenceSchema
>

export const TflApiPresentationEntitiesRouteSequenceSchema = Schema.Struct({
  direction: Schema.optionalKey(Schema.String),
  isOutboundOnly: Schema.optionalKey(Schema.Boolean),
  lineId: Schema.optionalKey(Schema.String),
  lineName: Schema.optionalKey(Schema.String),
  lineStrings: Schema.optionalKey(Schema.Array(Schema.String)),
  mode: Schema.optionalKey(Schema.String),
  orderedLineRoutes: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesOrderedRouteSchema)),
  stations: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesMatchedStopSchema)),
  stopPointSequences: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesStopPointSequenceSchema),
  ),
})

export type TflApiPresentationEntitiesRouteSequence = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesRouteSequenceSchema
>

export const TflApiPresentationEntitiesScheduleSchema = Schema.Struct({
  firstJourney: Schema.optionalKey(TflApiPresentationEntitiesKnownJourneySchema),
  knownJourneys: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesKnownJourneySchema)),
  lastJourney: Schema.optionalKey(TflApiPresentationEntitiesKnownJourneySchema),
  name: Schema.optionalKey(Schema.String),
  periods: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesPeriodSchema)),
})

export type TflApiPresentationEntitiesSchedule = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesScheduleSchema
>

export const TflApiPresentationEntitiesSearchMatchSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  lat: Schema.optionalKey(Schema.Number),
  lon: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesSearchMatch = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesSearchMatchSchema
>

export const TflApiPresentationEntitiesSearchResponseSchema = Schema.Struct({
  from: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  matches: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesSearchMatchSchema)),
  maxScore: Schema.optionalKey(Schema.Number),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  provider: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type TflApiPresentationEntitiesSearchResponse = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesSearchResponseSchema
>

export const TflApiPresentationEntitiesStationIntervalSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  intervals: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesIntervalSchema)),
})

export type TflApiPresentationEntitiesStationInterval = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesStationIntervalSchema
>

export const TflApiPresentationEntitiesStatusSeveritySchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  modeName: Schema.optionalKey(Schema.String),
  severityLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type TflApiPresentationEntitiesStatusSeverity = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesStatusSeveritySchema
>

export const TflApiPresentationEntitiesStopPointCategorySchema = Schema.Struct({
  availableKeys: Schema.optionalKey(Schema.Array(Schema.String)),
  category: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesStopPointCategory = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesStopPointCategorySchema
>

export const TflApiPresentationEntitiesStopPointRouteSectionSchema = Schema.Struct({
  destinationName: Schema.optionalKey(Schema.String),
  direction: Schema.optionalKey(Schema.String),
  isActive: Schema.optionalKey(Schema.Boolean),
  lineId: Schema.optionalKey(Schema.String),
  lineString: Schema.optionalKey(Schema.String),
  mode: Schema.optionalKey(Schema.String),
  naptanId: Schema.optionalKey(Schema.String),
  routeSectionName: Schema.optionalKey(Schema.String),
  serviceType: Schema.optionalKey(Schema.String),
  validFrom: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  validTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  vehicleDestinationText: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesStopPointRouteSection = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesStopPointRouteSectionSchema
>

export const TflApiPresentationEntitiesStopPointsResponseSchema = Schema.Struct({
  centrePoint: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'The centre latitude/longitude of this list of StopPoints',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The index of this page' }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum size of the page in this response i.e. the maximum number of StopPoints',
    }),
  ),
  stopPoints: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesStopPointSchema).annotate({
      description: 'Collection of stop points',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of StopPoints available across all pages',
    }),
  ),
}).annotate({ description: 'A paged response containing StopPoints' })

export type TflApiPresentationEntitiesStopPointsResponse = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesStopPointsResponseSchema
>

export const TflApiPresentationEntitiesTimetableRouteSchema = Schema.Struct({
  schedules: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesScheduleSchema)),
  stationIntervals: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesStationIntervalSchema),
  ),
})

export type TflApiPresentationEntitiesTimetableRoute = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesTimetableRouteSchema
>

export const TflApiPresentationEntitiesTimetableSchema = Schema.Struct({
  departureStopId: Schema.optionalKey(Schema.String),
  routes: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesTimetableRouteSchema)),
})

export type TflApiPresentationEntitiesTimetable = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesTimetableSchema
>

export const TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  uri: Schema.optionalKey(Schema.String),
})

export type TflApiPresentationEntitiesTimetablesDisambiguationOption = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema
>

export const TflApiPresentationEntitiesTimetablesDisambiguationSchema = Schema.Struct({
  disambiguationOptions: Schema.optionalKey(
    Schema.Array(TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema),
  ),
})

export type TflApiPresentationEntitiesTimetablesDisambiguation = Schema.Schema.Type<
  typeof TflApiPresentationEntitiesTimetablesDisambiguationSchema
>

export const TflApiPresentationEntitiesTimetableResponseSchema = Schema.Struct({
  direction: Schema.optionalKey(Schema.String),
  disambiguation: Schema.optionalKey(TflApiPresentationEntitiesTimetablesDisambiguationSchema),
  lineId: Schema.optionalKey(Schema.String),
  lineName: Schema.optionalKey(Schema.String),
  pdfUrl: Schema.optionalKey(Schema.String),
  stations: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesMatchedStopSchema)),
  statusErrorMessage: Schema.optionalKey(Schema.String),
  stops: Schema.optionalKey(Schema.Array(TflApiPresentationEntitiesMatchedStopSchema)),
  timetable: Schema.optionalKey(TflApiPresentationEntitiesTimetableSchema),
})

export type TflApiPresentationEntitiesTimetableResponse = Schema.Schema.Type<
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema),
  ),
})

export const getAirQualityHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemObjectSchema),
})

export const getBikePointHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
})

export const getBikePointSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
})

export const getBikePointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TflApiPresentationEntitiesPlaceSchema),
})

export const getCabwiseSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lat: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      lon: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      optype: Schema.optionalKey(Schema.String),
      wc: Schema.optionalKey(Schema.String),
      radius: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      legacyFormat: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      forceXml: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      twentyFourSevenOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SystemObjectSchema),
})

export const getJourneyJourneyResultsFromToToHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ from: Schema.String, to: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      via: Schema.optionalKey(Schema.String),
      nationalSearch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      date: Schema.optionalKey(Schema.String),
      time: Schema.optionalKey(Schema.String),
      timeIs: Schema.optionalKey(Schema.Literals(['Arriving', 'Departing'])),
      journeyPreference: Schema.optionalKey(
        Schema.Literals(['LeastInterchange', 'LeastTime', 'LeastWalking']),
      ),
      mode: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      accessibilityPreference: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'NoRequirements',
                'NoSolidStairs',
                'NoEscalators',
                'NoElevators',
                'StepFreeToVehicle',
                'StepFreeToPlatform',
              ]),
            ),
          ),
        ),
      ),
      fromName: Schema.optionalKey(Schema.String),
      toName: Schema.optionalKey(Schema.String),
      viaName: Schema.optionalKey(Schema.String),
      maxTransferMinutes: Schema.optionalKey(Schema.String),
      maxWalkingMinutes: Schema.optionalKey(Schema.String),
      walkingSpeed: Schema.optionalKey(Schema.Literals(['Slow', 'Average', 'Fast'])),
      cyclePreference: Schema.optionalKey(
        Schema.Literals(['None', 'LeaveAtStation', 'TakeOnTransport', 'AllTheWay', 'CycleHire']),
      ),
      adjustment: Schema.optionalKey(Schema.String),
      bikeProficiency: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['Easy', 'Moderate', 'Fast']))),
        ),
      ),
      alternativeCycle: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      alternativeWalking: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      applyHtmlMarkup: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      useMultiModalCall: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      walkingOptimization: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      taxiOnlyTrip: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      routeBetweenEntrances: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      useRealTimeLiveArrivals: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      calcOneDirection: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
  ),
})

export const getJourneyMetaModesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
})

export const getLineMetaDisruptionCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getLineMetaModesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
})

export const getLineMetaServiceTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getLineMetaSeverityHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStatusSeveritySchema)),
})

export const getLineModeModesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      modes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
})

export const getLineModeModesDisruptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      modes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptionSchema)),
})

export const getLineModeModesRouteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      modes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      serviceTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['Regular', 'Night']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
})

export const getLineModeModesStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      modes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      detail: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      severityLevel: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
})

export const getLineRouteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      serviceTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['Regular', 'Night']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
})

export const getLineSearchQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      modes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      serviceTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['Regular', 'Night']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TflApiPresentationEntitiesRouteSearchResponseSchema),
})

export const getLineStatusSeverityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      severity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
})

export const getLineIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
})

export const getLineIdsArrivalsStopPointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      stopPointId: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(Schema.Literals(['inbound', 'outbound', 'all'])),
      destinationStationId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
})

export const getLineIdsDisruptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptionSchema)),
})

export const getLineIdsRouteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      serviceTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['Regular', 'Night']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
})

export const getLineIdsStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      detail: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
})

export const getLineIdsStatusStartDateToEndDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      StartDate: Schema.String,
      EndDate: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      detail: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      startDate: Schema.String,
      endDate: Schema.String,
      'dateRange.startDate': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'dateRange.endDate': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
})

export const getLineIdRouteSequenceDirectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      direction: Schema.Literals(['inbound', 'outbound', 'all']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      serviceTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['Regular', 'Night']))),
        ),
      ),
      excludeCrowding: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TflApiPresentationEntitiesRouteSequenceSchema),
})

export const getLineIdStopPointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tflOperatedNationalRailStationsOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
})

export const getLineIdTimetableFromStopPointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fromStopPointId: Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
})

export const getLineIdTimetableFromStopPointIdToToStopPointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromStopPointId: Schema.String,
      id: Schema.String,
      toStopPointId: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
})

export const getModeActiveServiceTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(TflApiPresentationEntitiesActiveServiceTypeSchema),
  ),
})

export const getModeModeArrivalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mode: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
})

export const getOccupancyBikePointsIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(TflApiPresentationEntitiesBikePointOccupancySchema),
  ),
})

export const getOccupancyCarParkHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(TflApiPresentationEntitiesCarParkOccupancySchema),
  ),
})

export const getOccupancyCarParkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TflApiPresentationEntitiesCarParkOccupancySchema),
})

export const getOccupancyChargeConnectorHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
  ),
})

export const getOccupancyChargeConnectorIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
  ),
})

export const getPlaceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      radius: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      categories: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      includeChildren: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      activeOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      numberOfPlacesToReturn: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      'placeGeo.swLat': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      'placeGeo.swLon': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      'placeGeo.neLat': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      'placeGeo.neLon': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      'placeGeo.lat': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      'placeGeo.lon': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
})

export const getPlaceAddressStreetsPostcodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ Postcode: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      postcode: Schema.String,
      'postcodeInput.postcode': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SystemObjectSchema),
})

export const getPlaceMetaCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceCategorySchema)),
})

export const getPlaceMetaPlaceTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceCategorySchema)),
})

export const getPlaceSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
})

export const getPlaceTypeTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      types: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      activeOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
})

export const getPlaceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeChildren: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
})

export const getPlaceTypeAtLatLonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      Lat: Schema.String,
      Lon: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lat: Schema.String,
      lon: Schema.String,
      'location.lat': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      'location.lon': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SystemObjectSchema),
})

export const getPlaceTypeOverlayZLatLonWidthHeightHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      z: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      type: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      Lat: Schema.String,
      Lon: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lat: Schema.String,
      lon: Schema.String,
      'location.lat': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      'location.lon': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SystemObjectSchema),
})

export const getRoadHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
})

export const getRoadMetaCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getRoadMetaSeveritiesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStatusSeveritySchema)),
})

export const getRoadAllDisruptionDisruptionIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      disruptionIds: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      stripContent: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TflApiPresentationEntitiesRoadDisruptionSchema),
})

export const getRoadAllStreetDisruptionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SystemObjectSchema),
})

export const getRoadIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
})

export const getRoadIdsDisruptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      stripContent: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      severities: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      categories: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      closures: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesRoadDisruptionSchema)),
})

export const getRoadIdsStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'dateRangeNullable.startDate': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'dateRangeNullable.endDate': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
})

export const getSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  response: Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
})

export const getSearchBusSchedulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  response: Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
})

export const getSearchMetaCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getSearchMetaSearchProvidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getSearchMetaSortsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getStopPointHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      stopTypes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      radius: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      useStopPointHierarchy: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      modes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      categories: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      returnLines: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'location.lat': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      'location.lon': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TflApiPresentationEntitiesStopPointsResponseSchema),
})

export const getStopPointMetaCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(TflApiPresentationEntitiesStopPointCategorySchema),
  ),
})

export const getStopPointMetaModesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
})

export const getStopPointMetaStopTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getStopPointModeModesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      modes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TflApiPresentationEntitiesStopPointsResponseSchema),
})

export const getStopPointModeModesDisruptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      modes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeRouteBlockedStops: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptedPointSchema)),
})

export const getStopPointSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      modes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      faresOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      lines: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      includeHubs: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      tflOperatedNationalRailStationsOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
})

export const getStopPointSearchQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      modes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      faresOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      lines: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      includeHubs: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      tflOperatedNationalRailStationsOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
})

export const getStopPointServiceTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      lineIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      modes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(TflApiPresentationEntitiesLineServiceTypeSchema),
  ),
})

export const getStopPointSmsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ output: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(SystemObjectSchema),
})

export const getStopPointTypeTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      types: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
})

export const getStopPointTypeTypesPagePageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      types: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
})

export const getStopPointIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeCrowdingData: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
})

export const getStopPointIdsDisruptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      getFamily: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeRouteBlockedStops: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      flattenResponse: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptedPointSchema)),
})

export const getStopPointIdArrivalDeparturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lineIds: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(TflApiPresentationEntitiesArrivalDepartureSchema),
  ),
})

export const getStopPointIdArrivalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
})

export const getStopPointIdCanReachOnLineLineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, lineId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      serviceTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['Regular', 'Night']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
})

export const getStopPointIdCrowdingLineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, line: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ direction: Schema.Literals(['inbound', 'outbound', 'all']) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
})

export const getStopPointIdDirectionToToStopPointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, toStopPointId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lineId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getStopPointIdRouteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      serviceTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['Regular', 'Night']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(TflApiPresentationEntitiesStopPointRouteSectionSchema),
  ),
})

export const getStopPointIdPlaceTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      placeTypes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
})

export const getStopPointStopPointIdCarParksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stopPointId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
})

export const getStopPointStopPointIdTaxiRanksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stopPointId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
})

export const getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        z: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        pinLat: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        pinLon: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        mapCenterLat: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        mapCenterLon: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        scenarioTitle: Schema.String,
        timeOfDayId: Schema.String,
        modeId: Schema.String,
        direction: Schema.Literals(['Average', 'From', 'To']),
        travelTimeInterval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        compareType: Schema.String,
        compareValue: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(SystemObjectSchema),
  })

export const getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        z: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        pinLat: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        pinLon: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        mapCenterLat: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        mapCenterLon: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        scenarioTitle: Schema.String,
        timeOfDayId: Schema.String,
        modeId: Schema.String,
        direction: Schema.Literals(['Average', 'From', 'To']),
        travelTimeInterval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(SystemObjectSchema),
  })

export const getVehicleIdsArrivalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
})
