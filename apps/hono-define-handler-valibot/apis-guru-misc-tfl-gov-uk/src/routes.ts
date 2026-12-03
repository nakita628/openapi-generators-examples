import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SystemDataSpatialDbGeographyWellKnownValueSchema = v.partial(
  v.object({
    coordinateSystemId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    wellKnownBinary: v.string(),
    wellKnownText: v.string(),
  }),
)

export type SystemDataSpatialDbGeographyWellKnownValue = v.InferOutput<
  typeof SystemDataSpatialDbGeographyWellKnownValueSchema
>

export const SystemDataSpatialDbGeographySchema = v.partial(
  v.object({ geography: SystemDataSpatialDbGeographyWellKnownValueSchema }),
)

export type SystemDataSpatialDbGeography = v.InferOutput<typeof SystemDataSpatialDbGeographySchema>

export const SystemObjectSchema = v.partial(v.object({}))

export type SystemObject = v.InferOutput<typeof SystemObjectSchema>

export const TflApiCommonApiVersionInfoSchema = v.partial(
  v.object({
    assemblies: v.array(v.string()),
    label: v.string(),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    version: v.string(),
  }),
)

export type TflApiCommonApiVersionInfo = v.InferOutput<typeof TflApiCommonApiVersionInfoSchema>

export const TflApiCommonDateRangeSchema = v.partial(
  v.object({
    endDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TflApiCommonDateRange = v.InferOutput<typeof TflApiCommonDateRangeSchema>

export const TflApiCommonDateRangeNullableSchema = v.partial(
  v.object({
    endDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TflApiCommonDateRangeNullable = v.InferOutput<
  typeof TflApiCommonDateRangeNullableSchema
>

export const TflApiCommonGeoPointSchema = v.object({ lat: v.number(), lon: v.number() })

export type TflApiCommonGeoPoint = v.InferOutput<typeof TflApiCommonGeoPointSchema>

export const TflApiCommonJourneyPlannerJpElevationSchema = v.partial(
  v.object({
    distance: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    endLat: v.number(),
    endLon: v.number(),
    gradient: v.number(),
    heightFromPreviousPoint: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    startLat: v.number(),
    startLon: v.number(),
  }),
)

export type TflApiCommonJourneyPlannerJpElevation = v.InferOutput<
  typeof TflApiCommonJourneyPlannerJpElevationSchema
>

export const TflApiCommonPlaceGeoSchema = v.partial(
  v.object({
    lat: v.number(),
    lon: v.number(),
    neLat: v.number(),
    neLon: v.number(),
    swLat: v.number(),
    swLon: v.number(),
  }),
)

export type TflApiCommonPlaceGeo = v.InferOutput<typeof TflApiCommonPlaceGeoSchema>

export const TflApiCommonPostcodeInputSchema = v.partial(
  v.object({
    postcode: v.pipe(
      v.string(),
      v.regex(
        /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
      ),
    ),
  }),
)

export type TflApiCommonPostcodeInput = v.InferOutput<typeof TflApiCommonPostcodeInputSchema>

export const TflApiPresentationEntitiesAccidentStatsCasualtySchema = v.partial(
  v.object({
    age: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ageBand: v.string(),
    class: v.string(),
    mode: v.string(),
    severity: v.string(),
  }),
)

export type TflApiPresentationEntitiesAccidentStatsCasualty = v.InferOutput<
  typeof TflApiPresentationEntitiesAccidentStatsCasualtySchema
>

export const TflApiPresentationEntitiesAccidentStatsVehicleSchema = v.partial(
  v.object({ type: v.string() }),
)

export type TflApiPresentationEntitiesAccidentStatsVehicle = v.InferOutput<
  typeof TflApiPresentationEntitiesAccidentStatsVehicleSchema
>

export const TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema = v.partial(
  v.object({
    borough: v.string(),
    casualties: v.array(TflApiPresentationEntitiesAccidentStatsCasualtySchema),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lat: v.number(),
    location: v.string(),
    lon: v.number(),
    severity: v.string(),
    vehicles: v.array(TflApiPresentationEntitiesAccidentStatsVehicleSchema),
  }),
)

export type TflApiPresentationEntitiesAccidentStatsAccidentDetail = v.InferOutput<
  typeof TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema
>

export const TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummarySchema = v.partial(
  v.object({
    accidents: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    borough: v.string(),
    year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummary = v.InferOutput<
  typeof TflApiPresentationEntitiesAccidentStatsAccidentStatsOrderedSummarySchema
>

export const TflApiPresentationEntitiesActiveServiceTypeSchema = v.partial(
  v.object({ mode: v.string(), serviceType: v.string() }),
)

export type TflApiPresentationEntitiesActiveServiceType = v.InferOutput<
  typeof TflApiPresentationEntitiesActiveServiceTypeSchema
>

export const TflApiPresentationEntitiesAdditionalPropertiesSchema = v.partial(
  v.object({
    category: v.string(),
    key: v.string(),
    modified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    sourceSystemKey: v.string(),
    value: v.string(),
  }),
)

export type TflApiPresentationEntitiesAdditionalProperties = v.InferOutput<
  typeof TflApiPresentationEntitiesAdditionalPropertiesSchema
>

export const TflApiPresentationEntitiesPredictionTimingSchema = v.partial(
  v.object({
    countdownServerAdjustment: v.string(),
    insert: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    read: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    received: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    sent: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    source: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TflApiPresentationEntitiesPredictionTiming = v.InferOutput<
  typeof TflApiPresentationEntitiesPredictionTimingSchema
>

export const TflApiPresentationEntitiesArrivalDepartureSchema = v.pipe(
  v.partial(
    v.object({
      cause: v.pipe(v.string(), v.description('Reason for cancellation or delay')),
      departureStatus: v.pipe(
        v.picklist(['OnTime', 'Delayed', 'Cancelled', 'NotStoppingAtStation']),
        v.description('Status of departure'),
      ),
      destinationName: v.pipe(v.string(), v.description('Name of the destination')),
      destinationNaptanId: v.pipe(
        v.string(),
        v.description("Naptan Identifier for the prediction's destination"),
      ),
      estimatedTimeOfArrival: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Estimated time of arrival'),
      ),
      estimatedTimeOfDeparture: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Estimated time of arrival'),
      ),
      minutesAndSecondsToArrival: v.pipe(v.string(), v.description('Estimated time of arrival')),
      minutesAndSecondsToDeparture: v.pipe(v.string(), v.description('Estimated time of arrival')),
      naptanId: v.pipe(v.string(), v.description('Identifier for the prediction')),
      platformName: v.pipe(
        v.string(),
        v.description('Platform name (for bus, this is the stop letter)'),
      ),
      scheduledTimeOfArrival: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Estimated time of arrival'),
      ),
      scheduledTimeOfDeparture: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Estimated time of arrival'),
      ),
      stationName: v.pipe(v.string(), v.description('Station name')),
      timing: TflApiPresentationEntitiesPredictionTimingSchema,
    }),
  ),
  v.description('DTO to capture the prediction details'),
)

export type TflApiPresentationEntitiesArrivalDeparture = v.InferOutput<
  typeof TflApiPresentationEntitiesArrivalDepartureSchema
>

export const TflApiPresentationEntitiesArrivalDepartureWithLineSchema = v.pipe(
  v.partial(
    v.object({
      cause: v.pipe(v.string(), v.description('Reason for cancellation or delay')),
      departureStatus: v.pipe(
        v.picklist(['OnTime', 'Delayed', 'Cancelled', 'NotStoppingAtStation']),
        v.description('Status of departure'),
      ),
      destinationName: v.pipe(v.string(), v.description('Name of the destination')),
      destinationNaptanId: v.pipe(
        v.string(),
        v.description("Naptan Identifier for the prediction's destination"),
      ),
      estimatedTimeOfArrival: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Estimated time of arrival'),
      ),
      estimatedTimeOfDeparture: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Estimated time of arrival'),
      ),
      lineId: v.pipe(v.string(), v.description('Train operating company name')),
      lineName: v.pipe(v.string(), v.description('Train operating company code')),
      minutesAndSecondsToArrival: v.pipe(v.string(), v.description('Estimated time of arrival')),
      minutesAndSecondsToDeparture: v.pipe(v.string(), v.description('Estimated time of arrival')),
      naptanId: v.pipe(v.string(), v.description('Identifier for the prediction')),
      platformName: v.pipe(
        v.string(),
        v.description('Platform name (for bus, this is the stop letter)'),
      ),
      scheduledTimeOfArrival: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Estimated time of arrival'),
      ),
      scheduledTimeOfDeparture: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Estimated time of arrival'),
      ),
      stationName: v.pipe(v.string(), v.description('Station name')),
      timing: TflApiPresentationEntitiesPredictionTimingSchema,
    }),
  ),
  v.description('DTO to capture the prediction details'),
)

export type TflApiPresentationEntitiesArrivalDepartureWithLine = v.InferOutput<
  typeof TflApiPresentationEntitiesArrivalDepartureWithLineSchema
>

export const TflApiPresentationEntitiesBaySchema = v.partial(
  v.object({
    bayCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bayType: v.string(),
    free: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    occupied: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TflApiPresentationEntitiesBay = v.InferOutput<
  typeof TflApiPresentationEntitiesBaySchema
>

export const TflApiPresentationEntitiesBikePointOccupancySchema = v.pipe(
  v.partial(
    v.object({
      bikesCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total bike counts'),
      ),
      eBikesCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total ebikes count'),
      ),
      emptyDocks: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Empty docks'),
      ),
      id: v.pipe(v.string(), v.description('Id of the bike point such as BikePoints_1')),
      name: v.pipe(v.string(), v.description('Name / Common name of the bike point')),
      standardBikesCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total standard bikes count'),
      ),
      totalDocks: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total docks available'),
      ),
    }),
  ),
  v.description('Bike point occupancy'),
)

export type TflApiPresentationEntitiesBikePointOccupancy = v.InferOutput<
  typeof TflApiPresentationEntitiesBikePointOccupancySchema
>

export const TflApiPresentationEntitiesCarParkOccupancySchema = v.partial(
  v.object({
    bays: v.array(TflApiPresentationEntitiesBaySchema),
    carParkDetailsUrl: v.string(),
    id: v.string(),
    name: v.string(),
  }),
)

export type TflApiPresentationEntitiesCarParkOccupancy = v.InferOutput<
  typeof TflApiPresentationEntitiesCarParkOccupancySchema
>

export const TflApiPresentationEntitiesChargeConnectorOccupancySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(''),
      ),
      sourceSystemPlaceId: v.pipe(v.string(), v.description('')),
      status: v.pipe(v.string(), v.description('')),
    }),
  ),
  v.description(''),
)

export type TflApiPresentationEntitiesChargeConnectorOccupancy = v.InferOutput<
  typeof TflApiPresentationEntitiesChargeConnectorOccupancySchema
>

export const TflApiPresentationEntitiesCoordinateSchema = v.partial(
  v.object({
    easting: v.number(),
    latitude: v.number(),
    longitude: v.number(),
    northing: v.number(),
    xCoord: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    yCoord: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TflApiPresentationEntitiesCoordinate = v.InferOutput<
  typeof TflApiPresentationEntitiesCoordinateSchema
>

export const TflApiPresentationEntitiesPassengerFlowSchema = v.partial(
  v.object({
    timeSlice: v.pipe(
      v.string(),
      v.description('Time in 24hr format with 15 minute intervals e.g. 0500-0515, 0515-0530 etc.'),
    ),
    value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Count of passenger flow towards a platform'),
    ),
  }),
)

export type TflApiPresentationEntitiesPassengerFlow = v.InferOutput<
  typeof TflApiPresentationEntitiesPassengerFlowSchema
>

export const TflApiPresentationEntitiesTrainLoadingSchema = v.partial(
  v.object({
    direction: v.pipe(
      v.string(),
      v.description('Direction in regards to Journey Planner i.e. inbound or outbound'),
    ),
    line: v.pipe(v.string(), v.description('The Line Name e.g. "Victoria"')),
    lineDirection: v.pipe(v.string(), v.description('Direction of the Line e.g. NB, SB, WB etc.')),
    naptanTo: v.pipe(v.string(), v.description('Naptan of the adjacent station')),
    platformDirection: v.pipe(
      v.string(),
      v.description('Direction displayed on the platform e.g. NB, SB, WB etc.'),
    ),
    timeSlice: v.pipe(
      v.string(),
      v.description('Time in 24hr format with 15 minute intervals e.g. 0500-0515, 0515-0530 etc.'),
    ),
    value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Scale between 1-6, \r\n             1 = Very quiet, 2 = Quiet, 3 = Fairly busy, 4 = Busy, 5 = Very busy, 6 = Exceptionally busy',
      ),
    ),
  }),
)

export type TflApiPresentationEntitiesTrainLoading = v.InferOutput<
  typeof TflApiPresentationEntitiesTrainLoadingSchema
>

export const TflApiPresentationEntitiesCrowdingSchema = v.partial(
  v.object({
    passengerFlows: v.pipe(
      v.array(TflApiPresentationEntitiesPassengerFlowSchema),
      v.description('Busiest times at a station (static information)'),
    ),
    trainLoadings: v.pipe(
      v.array(TflApiPresentationEntitiesTrainLoadingSchema),
      v.description(
        'Train Loading on a scale 1-6, 1 being "Very quiet" and 6 being "Exceptionally busy" (static information)',
      ),
    ),
  }),
)

export type TflApiPresentationEntitiesCrowding = v.InferOutput<
  typeof TflApiPresentationEntitiesCrowdingSchema
>

export const TflApiPresentationEntitiesCycleSuperhighwaySchema = v.pipe(
  v.partial(
    v.object({
      geography: SystemDataSpatialDbGeographySchema,
      id: v.pipe(v.string(), v.description('The Id')),
      label: v.pipe(v.string(), v.description('The long label to show on maps when zoomed in')),
      labelShort: v.pipe(v.string(), v.description('The short label to show on maps')),
      modified: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the data was last updated'),
      ),
      routeType: v.pipe(
        v.picklist([
          'Unknown',
          'All',
          'Cycle Superhighways',
          'Quietways',
          'Cycleways',
          'Mini-Hollands',
          'Central London Grid',
          'Streetspace Route',
        ]),
        v.description('Type of cycle route e.g CycleSuperhighways, Quietways, MiniHollands etc'),
      ),
      segmented: v.pipe(v.boolean(), v.description('True if the route is split into segments')),
      status: v.pipe(
        v.picklist([
          'Unknown',
          'All',
          'Open',
          'In Progress',
          'Planned',
          'Planned - Subject to feasibility and consultation.',
          'Not Open',
        ]),
        v.description('Cycle route status i.e Proposed, Existing etc'),
      ),
    }),
  ),
  v.description(''),
)

export type TflApiPresentationEntitiesCycleSuperhighway = v.InferOutput<
  typeof TflApiPresentationEntitiesCycleSuperhighwaySchema
>

export const TflApiPresentationEntitiesDisruptedPointSchema = v.partial(
  v.object({
    additionalInformation: v.string(),
    appearance: v.string(),
    atcoCode: v.string(),
    commonName: v.string(),
    description: v.string(),
    fromDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    mode: v.string(),
    stationAtcoCode: v.string(),
    toDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: v.string(),
  }),
)

export type TflApiPresentationEntitiesDisruptedPoint = v.InferOutput<
  typeof TflApiPresentationEntitiesDisruptedPointSchema
>

type TflApiPresentationEntitiesPlaceType = {
  additionalProperties?:
    | v.InferOutput<typeof TflApiPresentationEntitiesAdditionalPropertiesSchema>[]
    | undefined
  children?: TflApiPresentationEntitiesPlaceType[] | undefined
  childrenUrls?: string[] | undefined
  commonName?: string | undefined
  distance?: number | undefined
  id?: string | undefined
  lat?: number | undefined
  lon?: number | undefined
  placeType?: string | undefined
  url?: string | undefined
}

export const TflApiPresentationEntitiesPlaceSchema: v.GenericSchema<TflApiPresentationEntitiesPlaceType> =
  v.partial(
    v.object({
      additionalProperties: v.pipe(
        v.array(TflApiPresentationEntitiesAdditionalPropertiesSchema),
        v.description(
          'A bag of additional key/value pairs with extra information about this place.',
        ),
      ),
      children: v.array(v.lazy(() => TflApiPresentationEntitiesPlaceSchema)),
      childrenUrls: v.array(v.string()),
      commonName: v.pipe(v.string(), v.description('A human readable name.')),
      distance: v.pipe(
        v.number(),
        v.description(
          'The distance of the place from its search point, if this is the result\r\n            of a geographical search, otherwise zero.',
        ),
      ),
      id: v.pipe(v.string(), v.description('A unique identifier.')),
      lat: v.pipe(v.number(), v.description('WGS84 latitude of the location.')),
      lon: v.pipe(v.number(), v.description('WGS84 longitude of the location.')),
      placeType: v.pipe(
        v.string(),
        v.description('The type of Place. See /Place/Meta/placeTypes for possible values.'),
      ),
      url: v.pipe(v.string(), v.description('The unique location of this resource.')),
    }),
  )

export type TflApiPresentationEntitiesPlace = v.InferOutput<
  typeof TflApiPresentationEntitiesPlaceSchema
>

export const TflApiPresentationEntitiesLineGroupSchema = v.partial(
  v.object({
    lineIdentifier: v.array(v.string()),
    naptanIdReference: v.string(),
    stationAtcoCode: v.string(),
  }),
)

export type TflApiPresentationEntitiesLineGroup = v.InferOutput<
  typeof TflApiPresentationEntitiesLineGroupSchema
>

export const TflApiPresentationEntitiesLineModeGroupSchema = v.partial(
  v.object({ lineIdentifier: v.array(v.string()), modeName: v.string() }),
)

export type TflApiPresentationEntitiesLineModeGroup = v.InferOutput<
  typeof TflApiPresentationEntitiesLineModeGroupSchema
>

export const TflApiPresentationEntitiesIdentifierSchema = v.partial(
  v.object({
    crowding: TflApiPresentationEntitiesCrowdingSchema,
    fullName: v.string(),
    id: v.string(),
    motType: v.string(),
    name: v.string(),
    network: v.string(),
    routeType: v.picklist([
      'Unknown',
      'All',
      'Cycle Superhighways',
      'Quietways',
      'Cycleways',
      'Mini-Hollands',
      'Central London Grid',
      'Streetspace Route',
    ]),
    status: v.picklist([
      'Unknown',
      'All',
      'Open',
      'In Progress',
      'Planned',
      'Planned - Subject to feasibility and consultation.',
      'Not Open',
    ]),
    type: v.string(),
    uri: v.string(),
  }),
)

export type TflApiPresentationEntitiesIdentifier = v.InferOutput<
  typeof TflApiPresentationEntitiesIdentifierSchema
>

export const TflApiPresentationEntitiesStopPointSchema = v.partial(
  v.object({
    accessibilitySummary: v.string(),
    additionalProperties: v.pipe(
      v.array(TflApiPresentationEntitiesAdditionalPropertiesSchema),
      v.description('A bag of additional key/value pairs with extra information about this place.'),
    ),
    children: v.array(TflApiPresentationEntitiesPlaceSchema),
    childrenUrls: v.array(v.string()),
    commonName: v.pipe(v.string(), v.description('A human readable name.')),
    distance: v.pipe(
      v.number(),
      v.description(
        'The distance of the place from its search point, if this is the result\r\n            of a geographical search, otherwise zero.',
      ),
    ),
    fullName: v.string(),
    hubNaptanCode: v.string(),
    icsCode: v.string(),
    id: v.pipe(v.string(), v.description('A unique identifier.')),
    indicator: v.pipe(v.string(), v.description('The indicator of the stop point e.g. "Stop K"')),
    individualStopId: v.string(),
    lat: v.pipe(v.number(), v.description('WGS84 latitude of the location.')),
    lineGroup: v.array(TflApiPresentationEntitiesLineGroupSchema),
    lineModeGroups: v.array(TflApiPresentationEntitiesLineModeGroupSchema),
    lines: v.array(TflApiPresentationEntitiesIdentifierSchema),
    lon: v.pipe(v.number(), v.description('WGS84 longitude of the location.')),
    modes: v.array(v.string()),
    naptanId: v.string(),
    naptanMode: v.string(),
    placeType: v.pipe(
      v.string(),
      v.description('The type of Place. See /Place/Meta/placeTypes for possible values.'),
    ),
    platformName: v.string(),
    smsCode: v.string(),
    stationNaptan: v.string(),
    status: v.boolean(),
    stopLetter: v.pipe(
      v.string(),
      v.description('The stop letter, if it could be cleansed from the Indicator e.g. "K"'),
    ),
    stopType: v.string(),
    url: v.pipe(v.string(), v.description('The unique location of this resource.')),
  }),
)

export type TflApiPresentationEntitiesStopPoint = v.InferOutput<
  typeof TflApiPresentationEntitiesStopPointSchema
>

export const TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema = v.partial(
  v.object({
    ordinal: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    stopPoint: TflApiPresentationEntitiesStopPointSchema,
  }),
)

export type TflApiPresentationEntitiesRouteSectionNaptanEntrySequence = v.InferOutput<
  typeof TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema
>

export const TflApiPresentationEntitiesDisruptedRouteSchema = v.pipe(
  v.partial(
    v.object({
      destinationName: v.pipe(v.string(), v.description('The name of the Destination StopPoint')),
      direction: v.pipe(v.string(), v.description('Inbound or Outbound')),
      id: v.pipe(v.string(), v.description('The Id of the route')),
      isEntireRouteSection: v.pipe(
        v.boolean(),
        v.description('Whether this represents the entire route section'),
      ),
      lineId: v.pipe(v.string(), v.description('The Id of the Line')),
      lineString: v.pipe(
        v.string(),
        v.description("The co-ordinates of the route's path as a geoJSON lineString"),
      ),
      name: v.pipe(v.string(), v.description('Name such as "72"')),
      originationName: v.pipe(v.string(), v.description('The name of the Origin StopPoint')),
      routeCode: v.pipe(v.string(), v.description('The route code')),
      routeSectionNaptanEntrySequence: v.array(
        TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema,
      ),
      validFrom: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The DateTime that the Service containing this Route is valid from.'),
      ),
      validTo: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The DateTime that the Service containing this Route is valid until.'),
      ),
      via: TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema,
    }),
  ),
  v.description('keep old RouteSection name so as not to break contract'),
)

export type TflApiPresentationEntitiesDisruptedRoute = v.InferOutput<
  typeof TflApiPresentationEntitiesDisruptedRouteSchema
>

export const TflApiPresentationEntitiesDisruptionSchema = v.pipe(
  v.partial(
    v.object({
      additionalInfo: v.pipe(
        v.string(),
        v.description('Gets or sets the additionaInfo of this disruption.'),
      ),
      affectedRoutes: v.pipe(
        v.array(TflApiPresentationEntitiesDisruptedRouteSchema),
        v.description('Gets or sets the routes affected by this disruption'),
      ),
      affectedStops: v.pipe(
        v.array(TflApiPresentationEntitiesStopPointSchema),
        v.description('Gets or sets the stops affected by this disruption'),
      ),
      category: v.pipe(
        v.picklist([
          'Undefined',
          'RealTime',
          'PlannedWork',
          'Information',
          'Event',
          'Crowding',
          'StatusAlert',
        ]),
        v.description('Gets or sets the category of this dispruption.'),
      ),
      categoryDescription: v.pipe(
        v.string(),
        v.description('Gets or sets the description of the category.'),
      ),
      closureText: v.pipe(v.string(), v.description('Text describing the closure type')),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the date/time when this disruption was created.'),
      ),
      description: v.pipe(
        v.string(),
        v.description('Gets or sets the description of this disruption.'),
      ),
      lastUpdate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the date/time when this disruption was last updated.'),
      ),
      summary: v.pipe(v.string(), v.description('Gets or sets the summary of this disruption.')),
      type: v.pipe(
        v.string(),
        v.description('Gets or sets the disruption type of this dispruption.'),
      ),
    }),
  ),
  v.description('Represents a disruption to a route within the transport network.'),
)

export type TflApiPresentationEntitiesDisruption = v.InferOutput<
  typeof TflApiPresentationEntitiesDisruptionSchema
>

export const TflApiPresentationEntitiesFaresFareSchema = v.partial(
  v.object({
    cap: v.number(),
    cost: v.string(),
    description: v.string(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mode: v.string(),
    passengerType: v.string(),
    ticketTime: v.string(),
    ticketType: v.string(),
    validFrom: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    validUntil: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    zone: v.string(),
  }),
)

export type TflApiPresentationEntitiesFaresFare = v.InferOutput<
  typeof TflApiPresentationEntitiesFaresFareSchema
>

export const TflApiPresentationEntitiesMessageSchema = v.partial(
  v.object({
    bulletOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    header: v.boolean(),
    linkText: v.string(),
    messageText: v.string(),
    url: v.string(),
  }),
)

export type TflApiPresentationEntitiesMessage = v.InferOutput<
  typeof TflApiPresentationEntitiesMessageSchema
>

export const TflApiPresentationEntitiesFaresFareBoundsSchema = v.partial(
  v.object({
    description: v.string(),
    displayName: v.string(),
    displayOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    from: v.string(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isPopularFare: v.boolean(),
    isPopularTravelCard: v.boolean(),
    isTour: v.boolean(),
    messages: v.array(TflApiPresentationEntitiesMessageSchema),
    operator: v.string(),
    routeCode: v.string(),
    to: v.string(),
    via: v.string(),
  }),
)

export type TflApiPresentationEntitiesFaresFareBounds = v.InferOutput<
  typeof TflApiPresentationEntitiesFaresFareBoundsSchema
>

export const TflApiPresentationEntitiesFaresTicketTimeSchema = v.partial(
  v.object({ description: v.string(), type: v.string() }),
)

export type TflApiPresentationEntitiesFaresTicketTime = v.InferOutput<
  typeof TflApiPresentationEntitiesFaresTicketTimeSchema
>

export const TflApiPresentationEntitiesFaresTicketTypeSchema = v.partial(
  v.object({ description: v.string(), type: v.string() }),
)

export type TflApiPresentationEntitiesFaresTicketType = v.InferOutput<
  typeof TflApiPresentationEntitiesFaresTicketTypeSchema
>

export const TflApiPresentationEntitiesFaresTicketSchema = v.partial(
  v.object({
    cost: v.string(),
    description: v.string(),
    displayOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    messages: v.array(TflApiPresentationEntitiesMessageSchema),
    mode: v.string(),
    passengerType: v.string(),
    ticketTime: TflApiPresentationEntitiesFaresTicketTimeSchema,
    ticketType: TflApiPresentationEntitiesFaresTicketTypeSchema,
  }),
)

export type TflApiPresentationEntitiesFaresTicket = v.InferOutput<
  typeof TflApiPresentationEntitiesFaresTicketSchema
>

export const TflApiPresentationEntitiesFaresFareDetailsSchema = v.partial(
  v.object({
    boundsId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    contactlessPAYGOnlyFare: v.boolean(),
    displayName: v.string(),
    displayOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    endDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    from: v.string(),
    fromStation: v.string(),
    isTour: v.boolean(),
    messages: v.array(TflApiPresentationEntitiesMessageSchema),
    mode: v.string(),
    operator: v.string(),
    passengerType: v.string(),
    routeCode: v.string(),
    routeDescription: v.string(),
    specialFare: v.boolean(),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    throughFare: v.boolean(),
    ticketsAvailable: v.array(TflApiPresentationEntitiesFaresTicketSchema),
    to: v.string(),
    toStation: v.string(),
    validatorInformation: v.string(),
    via: v.string(),
  }),
)

export type TflApiPresentationEntitiesFaresFareDetails = v.InferOutput<
  typeof TflApiPresentationEntitiesFaresFareDetailsSchema
>

export const TflApiPresentationEntitiesFaresFareStationSchema = v.partial(
  v.object({
    atcoCode: v.string(),
    commonName: v.string(),
    fareCategory: v.picklist(['Cash', 'Oyster', 'Contactless', 'ContactlessOnly', 'All']),
  }),
)

export type TflApiPresentationEntitiesFaresFareStation = v.InferOutput<
  typeof TflApiPresentationEntitiesFaresFareStationSchema
>

export const TflApiPresentationEntitiesFaresFaresModeSchema = v.partial(
  v.object({
    description: v.string(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.string(),
  }),
)

export type TflApiPresentationEntitiesFaresFaresMode = v.InferOutput<
  typeof TflApiPresentationEntitiesFaresFaresModeSchema
>

export const TflApiPresentationEntitiesFaresFaresPeriodSchema = v.partial(
  v.object({
    endDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isFuture: v.boolean(),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    viewableDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TflApiPresentationEntitiesFaresFaresPeriod = v.InferOutput<
  typeof TflApiPresentationEntitiesFaresFaresPeriodSchema
>

export const TflApiPresentationEntitiesFaresJourneySchema = v.partial(
  v.object({
    fromStation: TflApiPresentationEntitiesFaresFareStationSchema,
    toStation: TflApiPresentationEntitiesFaresFareStationSchema,
  }),
)

export type TflApiPresentationEntitiesFaresJourney = v.InferOutput<
  typeof TflApiPresentationEntitiesFaresJourneySchema
>

export const TflApiPresentationEntitiesFaresFaresSectionSchema = v.partial(
  v.object({
    header: v.string(),
    index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    journey: TflApiPresentationEntitiesFaresJourneySchema,
    messages: v.array(TflApiPresentationEntitiesMessageSchema),
    rows: v.array(TflApiPresentationEntitiesFaresFareDetailsSchema),
  }),
)

export type TflApiPresentationEntitiesFaresFaresSection = v.InferOutput<
  typeof TflApiPresentationEntitiesFaresFaresSectionSchema
>

export const TflApiPresentationEntitiesFaresPassengerTypeSchema = v.partial(
  v.object({
    description: v.string(),
    displayName: v.string(),
    displayOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    type: v.string(),
  }),
)

export type TflApiPresentationEntitiesFaresPassengerType = v.InferOutput<
  typeof TflApiPresentationEntitiesFaresPassengerTypeSchema
>

export const TflApiPresentationEntitiesFaresRecommendationSchema = v.partial(
  v.object({
    cost: v.string(),
    discountCard: v.string(),
    fareType: v.string(),
    gettingYourTicket: v.array(TflApiPresentationEntitiesMessageSchema),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    keyFeatures: v.array(TflApiPresentationEntitiesMessageSchema),
    notes: v.array(TflApiPresentationEntitiesMessageSchema),
    priceComparison: v.string(),
    priceDescription: v.string(),
    product: v.string(),
    productType: v.string(),
    rank: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    recommendedTopUp: v.string(),
    rule: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    singleFare: v.number(),
    ticketTime: v.string(),
    ticketType: v.string(),
    zones: v.string(),
  }),
)

export type TflApiPresentationEntitiesFaresRecommendation = v.InferOutput<
  typeof TflApiPresentationEntitiesFaresRecommendationSchema
>

export const TflApiPresentationEntitiesFaresRecommendationResponseSchema = v.partial(
  v.object({ recommendations: v.array(TflApiPresentationEntitiesFaresRecommendationSchema) }),
)

export type TflApiPresentationEntitiesFaresRecommendationResponse = v.InferOutput<
  typeof TflApiPresentationEntitiesFaresRecommendationResponseSchema
>

export const TflApiPresentationEntitiesGeoCodeSearchMatchSchema = v.partial(
  v.object({
    address: v.pipe(
      v.string(),
      v.description(
        "A string describing the formatted address of the place. Adds additional context to the place's Name.",
      ),
    ),
    id: v.string(),
    lat: v.number(),
    lon: v.number(),
    name: v.string(),
    types: v.pipe(
      v.array(v.string()),
      v.description('The type of the place e.g. "street_address"'),
    ),
    url: v.string(),
  }),
)

export type TflApiPresentationEntitiesGeoCodeSearchMatch = v.InferOutput<
  typeof TflApiPresentationEntitiesGeoCodeSearchMatchSchema
>

export const TflApiPresentationEntitiesPathAttributeSchema = v.partial(
  v.object({ name: v.string(), value: v.string() }),
)

export type TflApiPresentationEntitiesPathAttribute = v.InferOutput<
  typeof TflApiPresentationEntitiesPathAttributeSchema
>

export const TflApiPresentationEntitiesInstructionStepSchema = v.partial(
  v.object({
    cumulativeDistance: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    cumulativeTravelTime: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    description: v.string(),
    descriptionHeading: v.string(),
    distance: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    latitude: v.number(),
    longitude: v.number(),
    pathAttribute: TflApiPresentationEntitiesPathAttributeSchema,
    skyDirection: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    skyDirectionDescription: v.picklist([
      'North',
      'NorthEast',
      'East',
      'SouthEast',
      'South',
      'SouthWest',
      'West',
      'NorthWest',
    ]),
    streetName: v.string(),
    trackType: v.picklist([
      'CycleSuperHighway',
      'CanalTowpath',
      'QuietRoad',
      'ProvisionForCyclists',
      'BusyRoads',
      'None',
      'PushBike',
      'Quietway',
    ]),
    turnDirection: v.string(),
  }),
)

export type TflApiPresentationEntitiesInstructionStep = v.InferOutput<
  typeof TflApiPresentationEntitiesInstructionStepSchema
>

export const TflApiPresentationEntitiesInstructionSchema = v.partial(
  v.object({
    detailed: v.string(),
    steps: v.array(TflApiPresentationEntitiesInstructionStepSchema),
    summary: v.string(),
  }),
)

export type TflApiPresentationEntitiesInstruction = v.InferOutput<
  typeof TflApiPresentationEntitiesInstructionSchema
>

export const TflApiPresentationEntitiesIntervalSchema = v.partial(
  v.object({ stopId: v.string(), timeToArrival: v.number() }),
)

export type TflApiPresentationEntitiesInterval = v.InferOutput<
  typeof TflApiPresentationEntitiesIntervalSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema = v.partial(
  v.object({
    busRouteId: v.string(),
    hostDeviceType: v.string(),
    modeType: v.string(),
    nationalLocationCode: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    tapTimestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    validationType: v.string(),
  }),
)

export type TflApiPresentationEntitiesJourneyPlannerFareTapDetails = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareTapSchema = v.partial(
  v.object({
    atcoCode: v.string(),
    tapDetails: TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema,
  }),
)

export type TflApiPresentationEntitiesJourneyPlannerFareTap = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerFareTapSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareSchema = v.partial(
  v.object({
    chargeLevel: v.string(),
    chargeProfileName: v.string(),
    cost: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    highZone: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isHopperFare: v.boolean(),
    lowZone: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    offPeak: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    peak: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    taps: v.array(TflApiPresentationEntitiesJourneyPlannerFareTapSchema),
  }),
)

export type TflApiPresentationEntitiesJourneyPlannerFare = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerFareSchema
>

export const TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema = v.partial(
  v.object({ text: v.string(), type: v.string() }),
)

export type TflApiPresentationEntitiesJourneyPlannerFareCaveat = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema
>

export const TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema =
  v.partial(
    v.object({
      destinationId: v.string(),
      destinationNumberOfBikes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      destinationNumberOfEmptySlots: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      originId: v.string(),
      originNumberOfBikes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      originNumberOfEmptySlots: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )

export type TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationData =
  v.InferOutput<
    typeof TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema
  >

export const TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema = v.partial(
  v.object({ from: v.string(), to: v.string(), uri: v.string(), via: v.string() }),
)

export type TflApiPresentationEntitiesJourneyPlannerJourneyVector = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema
>

export const TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema = v.partial(
  v.object({
    caveats: v.array(TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema),
    fares: v.array(TflApiPresentationEntitiesJourneyPlannerFareSchema),
    totalCost: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TflApiPresentationEntitiesJourneyPlannerJourneyFare = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema
>

export const TflApiPresentationEntitiesPointSchema = v.pipe(
  v.partial(
    v.object({
      lat: v.pipe(v.number(), v.description('WGS84 latitude of the location.')),
      lon: v.pipe(v.number(), v.description('WGS84 longitude of the location.')),
    }),
  ),
  v.description(
    'Represents a point located at a latitude and longitude using the WGS84 co-ordinate system.',
  ),
)

export type TflApiPresentationEntitiesPoint = v.InferOutput<
  typeof TflApiPresentationEntitiesPointSchema
>

export const TflApiPresentationEntitiesJourneyPlannerObstacleSchema = v.partial(
  v.object({
    incline: v.string(),
    position: v.string(),
    stopId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    type: v.string(),
  }),
)

export type TflApiPresentationEntitiesJourneyPlannerObstacle = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerObstacleSchema
>

export const TflApiPresentationEntitiesJourneyPlannerPathSchema = v.partial(
  v.object({
    elevation: v.array(TflApiCommonJourneyPlannerJpElevationSchema),
    lineString: v.string(),
    stopPoints: v.array(TflApiPresentationEntitiesIdentifierSchema),
  }),
)

export type TflApiPresentationEntitiesJourneyPlannerPath = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerPathSchema
>

export const TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema = v.partial(
  v.object({
    createdDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.string(),
    id: v.string(),
    lastUpdateDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TflApiPresentationEntitiesJourneyPlannerPlannedWork = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema
>

export const TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema = v.partial(
  v.object({
    direction: v.pipe(
      v.string(),
      v.description('The direction of the route, i.e. outbound or inbound.'),
    ),
    directions: v.array(v.string()),
    id: v.pipe(v.string(), v.description('The Id of the route')),
    lineIdentifier: TflApiPresentationEntitiesIdentifierSchema,
    name: v.pipe(v.string(), v.description('Name such as "72"')),
  }),
)

export type TflApiPresentationEntitiesJourneyPlannerRouteOption = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema
>

export const TflApiPresentationEntitiesJourneyPlannerLegSchema = v.partial(
  v.object({
    arrivalPoint: TflApiPresentationEntitiesPointSchema,
    arrivalTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    departurePoint: TflApiPresentationEntitiesPointSchema,
    departureTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    disruptions: v.array(TflApiPresentationEntitiesDisruptionSchema),
    distance: v.number(),
    duration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hasFixedLocations: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    instruction: TflApiPresentationEntitiesInstructionSchema,
    interChangeDuration: v.string(),
    interChangePosition: v.string(),
    isDisrupted: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    mode: TflApiPresentationEntitiesIdentifierSchema,
    obstacles: v.array(TflApiPresentationEntitiesJourneyPlannerObstacleSchema),
    path: TflApiPresentationEntitiesJourneyPlannerPathSchema,
    plannedWorks: v.array(TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema),
    routeOptions: v.array(TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema),
    scheduledArrivalTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    scheduledDepartureTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    speed: v.string(),
  }),
)

export type TflApiPresentationEntitiesJourneyPlannerLeg = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerLegSchema
>

export const TflApiPresentationEntitiesJourneyPlannerJourneySchema = v.pipe(
  v.partial(
    v.object({
      arrivalDateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      duration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      fare: TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema,
      legs: v.array(TflApiPresentationEntitiesJourneyPlannerLegSchema),
      startDateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.description('Object that represents an end to end journey (see schematic).'),
)

export type TflApiPresentationEntitiesJourneyPlannerJourney = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerJourneySchema
>

export const TflApiPresentationEntitiesValidityPeriodSchema = v.pipe(
  v.partial(
    v.object({
      fromDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the start date.'),
      ),
      isNow: v.pipe(
        v.boolean(),
        v.description('If true is a realtime status rather than planned or info'),
      ),
      toDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the end date.'),
      ),
    }),
  ),
  v.description('Represents a period for which a planned works is valid.'),
)

export type TflApiPresentationEntitiesValidityPeriod = v.InferOutput<
  typeof TflApiPresentationEntitiesValidityPeriodSchema
>

export const TflApiPresentationEntitiesLineStatusSchema = v.partial(
  v.object({
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    disruption: TflApiPresentationEntitiesDisruptionSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lineId: v.string(),
    modified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    reason: v.string(),
    statusSeverity: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    statusSeverityDescription: v.string(),
    validityPeriods: v.array(TflApiPresentationEntitiesValidityPeriodSchema),
  }),
)

export type TflApiPresentationEntitiesLineStatus = v.InferOutput<
  typeof TflApiPresentationEntitiesLineStatusSchema
>

export const TflApiPresentationEntitiesMatchedRouteSchema = v.pipe(
  v.partial(
    v.object({
      destination: v.pipe(
        v.string(),
        v.description('The Id (NaPTAN code) or the Destination StopPoint'),
      ),
      destinationName: v.pipe(v.string(), v.description('The name of the Destination StopPoint')),
      direction: v.pipe(v.string(), v.description('Inbound or Outbound')),
      name: v.pipe(v.string(), v.description('Name such as "72"')),
      originationName: v.pipe(v.string(), v.description('The name of the Origin StopPoint')),
      originator: v.pipe(v.string(), v.description('The Id (NaPTAN code) of the Origin StopPoint')),
      routeCode: v.pipe(v.string(), v.description('The route code')),
      serviceType: v.pipe(v.string(), v.description('Regular or Night')),
      validFrom: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The DateTime that the Service containing this Route is valid from.'),
      ),
      validTo: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The DateTime that the Service containing this Route is valid until.'),
      ),
    }),
  ),
  v.description('Description of a Route used in Route search results.'),
)

export type TflApiPresentationEntitiesMatchedRoute = v.InferOutput<
  typeof TflApiPresentationEntitiesMatchedRouteSchema
>

export const TflApiPresentationEntitiesLineServiceTypeInfoSchema = v.partial(
  v.object({ name: v.string(), uri: v.string() }),
)

export type TflApiPresentationEntitiesLineServiceTypeInfo = v.InferOutput<
  typeof TflApiPresentationEntitiesLineServiceTypeInfoSchema
>

export const TflApiPresentationEntitiesLineSchema = v.partial(
  v.object({
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    crowding: TflApiPresentationEntitiesCrowdingSchema,
    disruptions: v.array(TflApiPresentationEntitiesDisruptionSchema),
    id: v.string(),
    lineStatuses: v.array(TflApiPresentationEntitiesLineStatusSchema),
    modeName: v.string(),
    modified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    routeSections: v.array(TflApiPresentationEntitiesMatchedRouteSchema),
    serviceTypes: v.array(TflApiPresentationEntitiesLineServiceTypeInfoSchema),
  }),
)

export type TflApiPresentationEntitiesLine = v.InferOutput<
  typeof TflApiPresentationEntitiesLineSchema
>

export const TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema = v.partial(
  v.object({ date: v.string(), time: v.string(), timeIs: v.string(), uri: v.string() }),
)

export type TflApiPresentationEntitiesJourneyPlannerTimeAdjustment = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema
>

export const TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema = v.partial(
  v.object({
    earlier: TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema,
    earliest: TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema,
    later: TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema,
    latest: TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema,
  }),
)

export type TflApiPresentationEntitiesJourneyPlannerTimeAdjustments = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema
>

export const TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema = v.partial(
  v.object({
    dateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateTimeType: v.picklist(['Arriving', 'Departing']),
    timeAdjustments: TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema,
  }),
)

export type TflApiPresentationEntitiesJourneyPlannerSearchCriteria = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema
>

export const TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema = v.pipe(
  v.partial(
    v.object({
      cycleHireDockingStationData:
        TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema,
      journeyVector: TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema,
      journeys: v.array(TflApiPresentationEntitiesJourneyPlannerJourneySchema),
      lines: v.array(TflApiPresentationEntitiesLineSchema),
      recommendedMaxAgeMinutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      searchCriteria: TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema,
      stopMessages: v.array(v.string()),
    }),
  ),
  v.description('A DTO representing a list of possible journeys.'),
)

export type TflApiPresentationEntitiesJourneyPlannerItineraryResult = v.InferOutput<
  typeof TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema
>

export const TflApiPresentationEntitiesKnownJourneySchema = v.partial(
  v.object({
    hour: v.string(),
    intervalId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    minute: v.string(),
  }),
)

export type TflApiPresentationEntitiesKnownJourney = v.InferOutput<
  typeof TflApiPresentationEntitiesKnownJourneySchema
>

export const TflApiPresentationEntitiesLineRouteSectionSchema = v.partial(
  v.object({
    destination: v.string(),
    direction: v.string(),
    fromStation: v.string(),
    routeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    serviceType: v.string(),
    toStation: v.string(),
    vehicleDestinationText: v.string(),
  }),
)

export type TflApiPresentationEntitiesLineRouteSection = v.InferOutput<
  typeof TflApiPresentationEntitiesLineRouteSectionSchema
>

export const TflApiPresentationEntitiesLineSpecificServiceTypeSchema = v.partial(
  v.object({
    serviceType: TflApiPresentationEntitiesLineServiceTypeInfoSchema,
    stopServesServiceType: v.boolean(),
  }),
)

export type TflApiPresentationEntitiesLineSpecificServiceType = v.InferOutput<
  typeof TflApiPresentationEntitiesLineSpecificServiceTypeSchema
>

export const TflApiPresentationEntitiesLineServiceTypeSchema = v.partial(
  v.object({
    lineName: v.string(),
    lineSpecificServiceTypes: v.array(TflApiPresentationEntitiesLineSpecificServiceTypeSchema),
  }),
)

export type TflApiPresentationEntitiesLineServiceType = v.InferOutput<
  typeof TflApiPresentationEntitiesLineServiceTypeSchema
>

export const TflApiPresentationEntitiesMatchedRouteSectionsSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TflApiPresentationEntitiesMatchedRouteSections = v.InferOutput<
  typeof TflApiPresentationEntitiesMatchedRouteSectionsSchema
>

export const TflApiPresentationEntitiesMatchedStopSchema = v.partial(
  v.object({
    accessibilitySummary: v.string(),
    direction: v.string(),
    hasDisruption: v.boolean(),
    icsId: v.string(),
    id: v.string(),
    lat: v.number(),
    lines: v.array(TflApiPresentationEntitiesIdentifierSchema),
    lon: v.number(),
    modes: v.array(v.string()),
    name: v.string(),
    parentId: v.string(),
    routeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    stationId: v.string(),
    status: v.boolean(),
    stopLetter: v.string(),
    stopType: v.string(),
    topMostParentId: v.string(),
    towards: v.string(),
    url: v.string(),
    zone: v.string(),
  }),
)

export type TflApiPresentationEntitiesMatchedStop = v.InferOutput<
  typeof TflApiPresentationEntitiesMatchedStopSchema
>

export const TflApiPresentationEntitiesModeSchema = v.partial(
  v.object({
    isFarePaying: v.boolean(),
    isScheduledService: v.boolean(),
    isTflService: v.boolean(),
    modeName: v.string(),
    motType: v.string(),
    network: v.string(),
  }),
)

export type TflApiPresentationEntitiesMode = v.InferOutput<
  typeof TflApiPresentationEntitiesModeSchema
>

export const TflApiPresentationEntitiesNetworkStatusSchema = v.pipe(
  v.partial(
    v.object({
      message: v.string(),
      operator: v.string(),
      status: v.string(),
      statusLevel: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.description('Represent travel network status'),
)

export type TflApiPresentationEntitiesNetworkStatus = v.InferOutput<
  typeof TflApiPresentationEntitiesNetworkStatusSchema
>

export const TflApiPresentationEntitiesOrderedRouteSchema = v.partial(
  v.object({ name: v.string(), naptanIds: v.array(v.string()), serviceType: v.string() }),
)

export type TflApiPresentationEntitiesOrderedRoute = v.InferOutput<
  typeof TflApiPresentationEntitiesOrderedRouteSchema
>

export const TflApiPresentationEntitiesServiceFrequencySchema = v.partial(
  v.object({ highestFrequency: v.number(), lowestFrequency: v.number() }),
)

export type TflApiPresentationEntitiesServiceFrequency = v.InferOutput<
  typeof TflApiPresentationEntitiesServiceFrequencySchema
>

export const TflApiPresentationEntitiesTwentyFourHourClockTimeSchema = v.partial(
  v.object({ hour: v.string(), minute: v.string() }),
)

export type TflApiPresentationEntitiesTwentyFourHourClockTime = v.InferOutput<
  typeof TflApiPresentationEntitiesTwentyFourHourClockTimeSchema
>

export const TflApiPresentationEntitiesPeriodSchema = v.partial(
  v.object({
    frequency: TflApiPresentationEntitiesServiceFrequencySchema,
    fromTime: TflApiPresentationEntitiesTwentyFourHourClockTimeSchema,
    toTime: TflApiPresentationEntitiesTwentyFourHourClockTimeSchema,
    type: v.picklist(['Normal', 'FrequencyHours', 'FrequencyMinutes', 'Unknown']),
  }),
)

export type TflApiPresentationEntitiesPeriod = v.InferOutput<
  typeof TflApiPresentationEntitiesPeriodSchema
>

export const TflApiPresentationEntitiesPlaceCategorySchema = v.partial(
  v.object({ availableKeys: v.array(v.string()), category: v.string() }),
)

export type TflApiPresentationEntitiesPlaceCategory = v.InferOutput<
  typeof TflApiPresentationEntitiesPlaceCategorySchema
>

export const TflApiPresentationEntitiesPlacePolygonSchema = v.partial(
  v.object({ commonName: v.string(), geoPoints: v.array(TflApiCommonGeoPointSchema) }),
)

export type TflApiPresentationEntitiesPlacePolygon = v.InferOutput<
  typeof TflApiPresentationEntitiesPlacePolygonSchema
>

export const TflApiPresentationEntitiesPredictionSchema = v.pipe(
  v.partial(
    v.object({
      bearing: v.pipe(v.string(), v.description('Bearing (between 0 to 359)')),
      currentLocation: v.pipe(v.string(), v.description('The current location of the vehicle.')),
      destinationName: v.pipe(v.string(), v.description('Name of the destination')),
      destinationNaptanId: v.pipe(
        v.string(),
        v.description("Naptan Identifier for the prediction's destination"),
      ),
      direction: v.pipe(v.string(), v.description('Direction (unified to inbound/outbound)')),
      expectedArrival: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The expected arrival time of the vehicle at the stop/station'),
      ),
      id: v.pipe(v.string(), v.description('The identitier for the prediction')),
      lineId: v.pipe(v.string(), v.description('Unique identifier for the Line')),
      lineName: v.pipe(v.string(), v.description('Line Name')),
      modeName: v.pipe(
        v.string(),
        v.description('The mode name of the station/line the prediction relates to'),
      ),
      naptanId: v.pipe(v.string(), v.description('Identifier for the prediction')),
      operationType: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The type of the operation (1: is new or has been updated, 2: should be deleted from any client cache)',
        ),
      ),
      platformName: v.pipe(
        v.string(),
        v.description('Platform name (for bus, this is the stop letter)'),
      ),
      stationName: v.pipe(v.string(), v.description('Station name')),
      timeToLive: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The expiry time for the prediction'),
      ),
      timeToStation: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Prediction of the Time to station in seconds'),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Timestamp for when the prediction was inserted/modified (source column drives what objects are broadcast on each iteration)',
        ),
      ),
      timing: TflApiPresentationEntitiesPredictionTimingSchema,
      towards: v.pipe(
        v.string(),
        v.description(
          'Routing information or other descriptive text about the path of the vehicle towards the destination',
        ),
      ),
      vehicleId: v.pipe(
        v.string(),
        v.description(
          'The actual vehicle in transit (for train modes, the leading car of the rolling set)',
        ),
      ),
    }),
  ),
  v.description('DTO to capture the prediction details'),
)

export type TflApiPresentationEntitiesPrediction = v.InferOutput<
  typeof TflApiPresentationEntitiesPredictionSchema
>

export const TflApiPresentationEntitiesRedirectSchema = v.partial(
  v.object({ active: v.boolean(), longUrl: v.string(), shortUrl: v.string() }),
)

export type TflApiPresentationEntitiesRedirect = v.InferOutput<
  typeof TflApiPresentationEntitiesRedirectSchema
>

export const TflApiPresentationEntitiesRoadCorridorSchema = v.partial(
  v.object({
    bounds: v.pipe(
      v.string(),
      v.description(
        'The Bounds of the Corridor, given by the south-east followed by the north-west co-ordinate\r\n            pair in geoJSON format e.g. "[[-1.241531,51.242151],[1.641223,53.765721]]"',
      ),
    ),
    displayName: v.pipe(
      v.string(),
      v.description(
        'The display name of the Corridor e.g. "North Circular (A406)". This\r\n            may be identical to the Id.',
      ),
    ),
    envelope: v.pipe(
      v.string(),
      v.description(
        'The Envelope of the Corridor, given by the corner co-ordinates of a rectangular (four-point) polygon\r\n            in geoJSON format e.g. "[[-1.241531,51.242151],[-1.241531,53.765721],[1.641223,53.765721],[1.641223,51.242151]]"',
      ),
    ),
    group: v.pipe(
      v.string(),
      v.description(
        'The group name of the Corridor e.g. "Central London". Most corridors are not grouped, in which case this field can be null.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The Id of the Corridor e.g. "A406"')),
    statusAggregationEndDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The end of the period over which status has been aggregated, or null if this is the current corridor status.',
      ),
    ),
    statusAggregationStartDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The start of the period over which status has been aggregated, or null if this is the current corridor status.',
      ),
    ),
    statusSeverity: v.pipe(v.string(), v.description('Standard multi-mode status severity code')),
    statusSeverityDescription: v.pipe(
      v.string(),
      v.description('Description of the status severity as applied to RoadCorridors'),
    ),
    url: v.pipe(v.string(), v.description('URL to retrieve this Corridor.')),
  }),
)

export type TflApiPresentationEntitiesRoadCorridor = v.InferOutput<
  typeof TflApiPresentationEntitiesRoadCorridorSchema
>

export const TflApiPresentationEntitiesRoadDisruptionScheduleSchema = v.partial(
  v.object({
    endTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    startTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TflApiPresentationEntitiesRoadDisruptionSchedule = v.InferOutput<
  typeof TflApiPresentationEntitiesRoadDisruptionScheduleSchema
>

export const TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema = v.partial(
  v.object({
    endDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endTime: v.string(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    polygon: SystemDataSpatialDbGeographySchema,
    roadDisruptionId: v.string(),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    startTime: v.string(),
  }),
)

export type TflApiPresentationEntitiesRoadDisruptionImpactArea = v.InferOutput<
  typeof TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema
>

export const TflApiPresentationEntitiesRoadDisruptionLineSchema = v.partial(
  v.object({
    endDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endTime: v.string(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isDiversion: v.boolean(),
    multiLineString: SystemDataSpatialDbGeographySchema,
    roadDisruptionId: v.string(),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    startTime: v.string(),
  }),
)

export type TflApiPresentationEntitiesRoadDisruptionLine = v.InferOutput<
  typeof TflApiPresentationEntitiesRoadDisruptionLineSchema
>

export const TflApiPresentationEntitiesRoadProjectSchema = v.partial(
  v.object({
    boroughsBenefited: v.array(v.string()),
    constructionEndDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    constructionStartDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    consultationEndDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    consultationPageUrl: v.string(),
    consultationStartDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    contactEmail: v.string(),
    contactName: v.string(),
    cycleSuperhighwayId: v.string(),
    externalPageUrl: v.string(),
    phase: v.picklist([
      'Unscoped',
      'Concept',
      'ConsultationEnded',
      'Consultation',
      'Construction',
      'Complete',
    ]),
    projectDescription: v.string(),
    projectId: v.string(),
    projectName: v.string(),
    projectPageUrl: v.string(),
    projectSummaryPageUrl: v.string(),
    schemeName: v.string(),
  }),
)

export type TflApiPresentationEntitiesRoadProject = v.InferOutput<
  typeof TflApiPresentationEntitiesRoadProjectSchema
>

export const TflApiPresentationEntitiesStreetSegmentSchema = v.partial(
  v.object({
    lineString: v.pipe(
      v.string(),
      v.description(
        'geoJSON formatted LineString containing two latitude/longitude (WGS84) pairs that identify the start and end points of the street segment.',
      ),
    ),
    sourceSystemId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID from the source system of the disruption that this street belongs to.'),
    ),
    sourceSystemKey: v.pipe(
      v.string(),
      v.description('The key of the source system of the disruption that this street belongs to.'),
    ),
    toid: v.pipe(
      v.string(),
      v.description(
        'A 16 digit unique integer identifying a OS ITN (Ordnance Survey Integrated Transport Network) road link.',
      ),
    ),
  }),
)

export type TflApiPresentationEntitiesStreetSegment = v.InferOutput<
  typeof TflApiPresentationEntitiesStreetSegmentSchema
>

export const TflApiPresentationEntitiesStreetSchema = v.partial(
  v.object({
    closure: v.pipe(
      v.string(),
      v.description(
        'Type of road closure. Some example values:\r\n            Open = road is open, not blocked, not closed, not restricted. It maybe that the disruption has been moved out of the carriageway.\r\n            Partial Closure = road is partially blocked, closed or restricted. \r\n            Full Closure = road is fully blocked or closed.',
      ),
    ),
    directions: v.pipe(
      v.string(),
      v.description(
        'The direction of the disruption on the street. Some example values:\r\n            All Directions\r\n            All Approaches\r\n            Clockwise\r\n            Anti-Clockwise\r\n            Northbound\r\n            Eastbound\r\n            Southbound\r\n            Westbound\r\n            Both Directions',
      ),
    ),
    name: v.pipe(v.string(), v.description('Street name')),
    segments: v.pipe(
      v.array(TflApiPresentationEntitiesStreetSegmentSchema),
      v.description('Geographic description of the sections of this street that are affected.'),
    ),
    sourceSystemId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID from the source system of the disruption that this street belongs to.'),
    ),
    sourceSystemKey: v.pipe(
      v.string(),
      v.description('The key of the source system of the disruption that this street belongs to.'),
    ),
  }),
)

export type TflApiPresentationEntitiesStreet = v.InferOutput<
  typeof TflApiPresentationEntitiesStreetSchema
>

export const TflApiPresentationEntitiesRoadDisruptionSchema = v.partial(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('Describes the nature of disruption e.g. Traffic Incidents, Works'),
    ),
    comments: v.pipe(
      v.string(),
      v.description(
        'Full text of comments describing the disruption, including details of any road closures and diversions, where appropriate.',
      ),
    ),
    corridorIds: v.pipe(
      v.array(v.string()),
      v.description('The Ids of affected corridors, if any.'),
    ),
    currentUpdate: v.pipe(
      v.string(),
      v.description(
        'Text of the most recent update from the LSTCC on the state of the\r\n             disruption, including the current traffic impact and any advice to\r\n             road users.',
      ),
    ),
    currentUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time when the last CurrentUpdate description was recorded, \r\n            or null if no CurrentUpdate has been applied.',
      ),
    ),
    endDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time on which the disruption ended. For planned disruptions, this date will have a valid value. For unplanned \r\n            disruptions in progress, this field will be omitted.',
      ),
    ),
    geography: SystemDataSpatialDbGeographySchema,
    geometry: SystemDataSpatialDbGeographySchema,
    hasClosures: v.pipe(
      v.boolean(),
      v.description(
        'True if any of the affected Streets have a "Full Closure" status, false otherwise. A RoadDisruption that has HasClosures is considered a \r\n            Severe or Serious disruption for severity filtering purposes.',
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier for the road disruption')),
    isProvisional: v.pipe(
      v.boolean(),
      v.description('True if the disruption is planned on a future date that is open to change'),
    ),
    lastModifiedTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time on which the disruption was last modified in the system. This information can reliably be used by a developer to quickly\r\n            compare two instances of the same disruption to determine if it has been changed.',
      ),
    ),
    levelOfInterest: v.pipe(
      v.string(),
      v.description(
        'This describes the level of potential impact on traffic operations of the disruption. \r\n            High = e.g. a one-off disruption on a major or high profile route which will require a high level of operational attention \r\n            Medium = This is the default value \r\n            Low = e.g. a frequently occurring disruption which is well known',
      ),
    ),
    linkText: v.pipe(v.string(), v.description('The text of any associated link')),
    linkUrl: v.pipe(v.string(), v.description('The url of any associated link')),
    location: v.pipe(
      v.string(),
      v.description(
        'Main road name / number (borough) or preset area name where the disruption is located. This might be useful for a map popup where space is limited.',
      ),
    ),
    ordinal: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An ordinal of the disruption based on severity, level of interest and corridor.',
      ),
    ),
    point: v.pipe(
      v.string(),
      v.description(
        'Latitude and longitude (WGS84) of the centroid of the disruption, stored in a geoJSON-formatted string.',
      ),
    ),
    publishEndDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    publishStartDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('TDM Additional properties'),
    ),
    recurringSchedules: v.array(TflApiPresentationEntitiesRoadDisruptionScheduleSchema),
    roadDisruptionImpactAreas: v.array(TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema),
    roadDisruptionLines: v.array(TflApiPresentationEntitiesRoadDisruptionLineSchema),
    roadProject: TflApiPresentationEntitiesRoadProjectSchema,
    severity: v.pipe(v.string(), v.description('A description of the severity of the disruption.')),
    startDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time which the disruption started. For a planned disruption (i.e. planned road works) this date will be in the future.\r\n            For unplanned disruptions, this will default to the date on which the disruption was first recorded, but may be adjusted by the operator.',
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'This describes the status of the disruption.  \r\n            Active = currently in progress \r\n            Active Long Term = currently in progress and long term\r\n            Scheduled = scheduled to start within the next 180 days\r\n            Recurring Works = planned maintenance works that follow a regular routine or pattern and whose next occurrence is to start within the next 180 days.\r\n            Recently Cleared = recently cleared in the last 24 hours\r\n            Note that the status of Scheduled or Recurring Works disruptions will change to Active when they start, and will change status again when they end.',
      ),
    ),
    streets: v.pipe(
      v.array(TflApiPresentationEntitiesStreetSchema),
      v.description('A collection of zero or more streets affected by the disruption.'),
    ),
    subCategory: v.pipe(
      v.string(),
      v.description(
        'Describes the sub-category of disruption e.g. Collapsed Manhole, Abnormal Load',
      ),
    ),
    timeFrame: v.string(),
    url: v.pipe(v.string(), v.description('URL to retrieve this road disruption')),
  }),
)

export type TflApiPresentationEntitiesRoadDisruption = v.InferOutput<
  typeof TflApiPresentationEntitiesRoadDisruptionSchema
>

export const TflApiPresentationEntitiesRouteSearchMatchSchema = v.partial(
  v.object({
    id: v.string(),
    lat: v.number(),
    lineId: v.string(),
    lineName: v.string(),
    lineRouteSection: v.array(TflApiPresentationEntitiesLineRouteSectionSchema),
    lon: v.number(),
    matchedRouteSections: v.array(TflApiPresentationEntitiesMatchedRouteSectionsSchema),
    matchedStops: v.array(TflApiPresentationEntitiesMatchedStopSchema),
    mode: v.string(),
    name: v.string(),
    url: v.string(),
  }),
)

export type TflApiPresentationEntitiesRouteSearchMatch = v.InferOutput<
  typeof TflApiPresentationEntitiesRouteSearchMatchSchema
>

export const TflApiPresentationEntitiesRouteSearchResponseSchema = v.partial(
  v.object({
    input: v.string(),
    searchMatches: v.array(TflApiPresentationEntitiesRouteSearchMatchSchema),
  }),
)

export type TflApiPresentationEntitiesRouteSearchResponse = v.InferOutput<
  typeof TflApiPresentationEntitiesRouteSearchResponseSchema
>

export const TflApiPresentationEntitiesStopPointSequenceSchema = v.partial(
  v.object({
    branchId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The id of this branch.'),
    ),
    direction: v.string(),
    lineId: v.string(),
    lineName: v.string(),
    nextBranchIds: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'The ids of the next branch(es) in the sequence. Note that the next and previous branch id can be\r\n            identical in the case of a looped route e.g. the Circle line.',
      ),
    ),
    prevBranchIds: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'The ids of the previous branch(es) in the sequence. Note that the next and previous branch id can be\r\n            identical in the case of a looped route e.g. the Circle line.',
      ),
    ),
    serviceType: v.picklist(['Regular', 'Night']),
    stopPoint: v.array(TflApiPresentationEntitiesMatchedStopSchema),
  }),
)

export type TflApiPresentationEntitiesStopPointSequence = v.InferOutput<
  typeof TflApiPresentationEntitiesStopPointSequenceSchema
>

export const TflApiPresentationEntitiesRouteSequenceSchema = v.partial(
  v.object({
    direction: v.string(),
    isOutboundOnly: v.boolean(),
    lineId: v.string(),
    lineName: v.string(),
    lineStrings: v.array(v.string()),
    mode: v.string(),
    orderedLineRoutes: v.array(TflApiPresentationEntitiesOrderedRouteSchema),
    stations: v.array(TflApiPresentationEntitiesMatchedStopSchema),
    stopPointSequences: v.array(TflApiPresentationEntitiesStopPointSequenceSchema),
  }),
)

export type TflApiPresentationEntitiesRouteSequence = v.InferOutput<
  typeof TflApiPresentationEntitiesRouteSequenceSchema
>

export const TflApiPresentationEntitiesScheduleSchema = v.partial(
  v.object({
    firstJourney: TflApiPresentationEntitiesKnownJourneySchema,
    knownJourneys: v.array(TflApiPresentationEntitiesKnownJourneySchema),
    lastJourney: TflApiPresentationEntitiesKnownJourneySchema,
    name: v.string(),
    periods: v.array(TflApiPresentationEntitiesPeriodSchema),
  }),
)

export type TflApiPresentationEntitiesSchedule = v.InferOutput<
  typeof TflApiPresentationEntitiesScheduleSchema
>

export const TflApiPresentationEntitiesSearchMatchSchema = v.partial(
  v.object({ id: v.string(), lat: v.number(), lon: v.number(), name: v.string(), url: v.string() }),
)

export type TflApiPresentationEntitiesSearchMatch = v.InferOutput<
  typeof TflApiPresentationEntitiesSearchMatchSchema
>

export const TflApiPresentationEntitiesSearchResponseSchema = v.partial(
  v.object({
    from: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    matches: v.array(TflApiPresentationEntitiesSearchMatchSchema),
    maxScore: v.number(),
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    provider: v.string(),
    query: v.string(),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TflApiPresentationEntitiesSearchResponse = v.InferOutput<
  typeof TflApiPresentationEntitiesSearchResponseSchema
>

export const TflApiPresentationEntitiesStationIntervalSchema = v.partial(
  v.object({ id: v.string(), intervals: v.array(TflApiPresentationEntitiesIntervalSchema) }),
)

export type TflApiPresentationEntitiesStationInterval = v.InferOutput<
  typeof TflApiPresentationEntitiesStationIntervalSchema
>

export const TflApiPresentationEntitiesStatusSeveritySchema = v.partial(
  v.object({
    description: v.string(),
    modeName: v.string(),
    severityLevel: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TflApiPresentationEntitiesStatusSeverity = v.InferOutput<
  typeof TflApiPresentationEntitiesStatusSeveritySchema
>

export const TflApiPresentationEntitiesStopPointCategorySchema = v.partial(
  v.object({ availableKeys: v.array(v.string()), category: v.string() }),
)

export type TflApiPresentationEntitiesStopPointCategory = v.InferOutput<
  typeof TflApiPresentationEntitiesStopPointCategorySchema
>

export const TflApiPresentationEntitiesStopPointRouteSectionSchema = v.partial(
  v.object({
    destinationName: v.string(),
    direction: v.string(),
    isActive: v.boolean(),
    lineId: v.string(),
    lineString: v.string(),
    mode: v.string(),
    naptanId: v.string(),
    routeSectionName: v.string(),
    serviceType: v.string(),
    validFrom: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    validTo: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    vehicleDestinationText: v.string(),
  }),
)

export type TflApiPresentationEntitiesStopPointRouteSection = v.InferOutput<
  typeof TflApiPresentationEntitiesStopPointRouteSectionSchema
>

export const TflApiPresentationEntitiesStopPointsResponseSchema = v.pipe(
  v.partial(
    v.object({
      centrePoint: v.pipe(
        v.array(v.number()),
        v.description('The centre latitude/longitude of this list of StopPoints'),
      ),
      page: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of this page'),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum size of the page in this response i.e. the maximum number of StopPoints',
        ),
      ),
      stopPoints: v.pipe(
        v.array(TflApiPresentationEntitiesStopPointSchema),
        v.description('Collection of stop points'),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of StopPoints available across all pages'),
      ),
    }),
  ),
  v.description('A paged response containing StopPoints'),
)

export type TflApiPresentationEntitiesStopPointsResponse = v.InferOutput<
  typeof TflApiPresentationEntitiesStopPointsResponseSchema
>

export const TflApiPresentationEntitiesTimetableRouteSchema = v.partial(
  v.object({
    schedules: v.array(TflApiPresentationEntitiesScheduleSchema),
    stationIntervals: v.array(TflApiPresentationEntitiesStationIntervalSchema),
  }),
)

export type TflApiPresentationEntitiesTimetableRoute = v.InferOutput<
  typeof TflApiPresentationEntitiesTimetableRouteSchema
>

export const TflApiPresentationEntitiesTimetableSchema = v.partial(
  v.object({
    departureStopId: v.string(),
    routes: v.array(TflApiPresentationEntitiesTimetableRouteSchema),
  }),
)

export type TflApiPresentationEntitiesTimetable = v.InferOutput<
  typeof TflApiPresentationEntitiesTimetableSchema
>

export const TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema = v.partial(
  v.object({ description: v.string(), uri: v.string() }),
)

export type TflApiPresentationEntitiesTimetablesDisambiguationOption = v.InferOutput<
  typeof TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema
>

export const TflApiPresentationEntitiesTimetablesDisambiguationSchema = v.partial(
  v.object({
    disambiguationOptions: v.array(TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema),
  }),
)

export type TflApiPresentationEntitiesTimetablesDisambiguation = v.InferOutput<
  typeof TflApiPresentationEntitiesTimetablesDisambiguationSchema
>

export const TflApiPresentationEntitiesTimetableResponseSchema = v.partial(
  v.object({
    direction: v.string(),
    disambiguation: TflApiPresentationEntitiesTimetablesDisambiguationSchema,
    lineId: v.string(),
    lineName: v.string(),
    pdfUrl: v.string(),
    stations: v.array(TflApiPresentationEntitiesMatchedStopSchema),
    statusErrorMessage: v.string(),
    stops: v.array(TflApiPresentationEntitiesMatchedStopSchema),
    timetable: TflApiPresentationEntitiesTimetableSchema,
  }),
)

export type TflApiPresentationEntitiesTimetableResponse = v.InferOutput<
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
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema),
})

export const getAirQualityHandler = defineHandler({ response: SystemObjectSchema })

export const getBikePointHandler = defineHandler({
  response: v.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getBikePointSearchHandler = defineHandler({
  query: v.object({ query: v.string() }),
  response: v.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getBikePointIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: TflApiPresentationEntitiesPlaceSchema,
})

export const getCabwiseSearchHandler = defineHandler({
  query: v.object({
    lat: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    lon: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    optype: v.optional(v.string()),
    wc: v.optional(v.string()),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    name: v.optional(v.string()),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    legacyFormat: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    forceXml: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    twentyFourSevenOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: SystemObjectSchema,
})

export const getJourneyJourneyResultsFromToToHandler = defineHandler({
  param: v.object({ from: v.string(), to: v.string() }),
  query: v.partial(
    v.object({
      via: v.string(),
      nationalSearch: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      date: v.string(),
      time: v.string(),
      timeIs: v.picklist(['Arriving', 'Departing']),
      journeyPreference: v.picklist(['LeastInterchange', 'LeastTime', 'LeastWalking']),
      mode: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      accessibilityPreference: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'NoRequirements',
            'NoSolidStairs',
            'NoEscalators',
            'NoElevators',
            'StepFreeToVehicle',
            'StepFreeToPlatform',
          ]),
        ),
      ),
      fromName: v.string(),
      toName: v.string(),
      viaName: v.string(),
      maxTransferMinutes: v.string(),
      maxWalkingMinutes: v.string(),
      walkingSpeed: v.picklist(['Slow', 'Average', 'Fast']),
      cyclePreference: v.picklist([
        'None',
        'LeaveAtStation',
        'TakeOnTransport',
        'AllTheWay',
        'CycleHire',
      ]),
      adjustment: v.string(),
      bikeProficiency: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['Easy', 'Moderate', 'Fast'])),
      ),
      alternativeCycle: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      alternativeWalking: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      applyHtmlMarkup: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      useMultiModalCall: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      walkingOptimization: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      taxiOnlyTrip: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      routeBetweenEntrances: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      useRealTimeLiveArrivals: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      calcOneDirection: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
})

export const getJourneyMetaModesHandler = defineHandler({
  response: v.array(TflApiPresentationEntitiesModeSchema),
})

export const getLineMetaDisruptionCategoriesHandler = defineHandler({
  response: v.array(v.string()),
})

export const getLineMetaModesHandler = defineHandler({
  response: v.array(TflApiPresentationEntitiesModeSchema),
})

export const getLineMetaServiceTypesHandler = defineHandler({ response: v.array(v.string()) })

export const getLineMetaSeverityHandler = defineHandler({
  response: v.array(TflApiPresentationEntitiesStatusSeveritySchema),
})

export const getLineModeModesHandler = defineHandler({
  param: v.object({
    modes: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineModeModesDisruptionHandler = defineHandler({
  param: v.object({
    modes: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesDisruptionSchema),
})

export const getLineModeModesRouteHandler = defineHandler({
  param: v.object({
    modes: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  query: v.partial(
    v.object({
      serviceTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['Regular', 'Night'])),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineModeModesStatusHandler = defineHandler({
  param: v.object({
    modes: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  query: v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      severityLevel: v.string(),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineRouteHandler = defineHandler({
  query: v.partial(
    v.object({
      serviceTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['Regular', 'Night'])),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineSearchQueryHandler = defineHandler({
  param: v.object({ query: v.string() }),
  query: v.partial(
    v.object({
      modes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      serviceTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['Regular', 'Night'])),
      ),
    }),
  ),
  response: TflApiPresentationEntitiesRouteSearchResponseSchema,
})

export const getLineStatusSeverityHandler = defineHandler({
  param: v.object({
    severity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineIdsHandler = defineHandler({
  param: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineIdsArrivalsStopPointIdHandler = defineHandler({
  param: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    stopPointId: v.string(),
  }),
  query: v.partial(
    v.object({
      direction: v.picklist(['inbound', 'outbound', 'all']),
      destinationStationId: v.string(),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesPredictionSchema),
})

export const getLineIdsDisruptionHandler = defineHandler({
  param: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesDisruptionSchema),
})

export const getLineIdsRouteHandler = defineHandler({
  param: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  query: v.partial(
    v.object({
      serviceTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['Regular', 'Night'])),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineIdsStatusHandler = defineHandler({
  param: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  query: v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineIdsStatusStartDateToEndDateHandler = defineHandler({
  param: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    StartDate: v.string(),
    EndDate: v.string(),
  }),
  query: v.object({
    detail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    startDate: v.string(),
    endDate: v.string(),
    'dateRange.startDate': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'dateRange.endDate': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesLineSchema),
})

export const getLineIdRouteSequenceDirectionHandler = defineHandler({
  param: v.object({ id: v.string(), direction: v.picklist(['inbound', 'outbound', 'all']) }),
  query: v.partial(
    v.object({
      serviceTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['Regular', 'Night'])),
      ),
      excludeCrowding: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: TflApiPresentationEntitiesRouteSequenceSchema,
})

export const getLineIdStopPointsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      tflOperatedNationalRailStationsOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesStopPointSchema),
})

export const getLineIdTimetableFromStopPointIdHandler = defineHandler({
  param: v.object({ fromStopPointId: v.string(), id: v.string() }),
  response: TflApiPresentationEntitiesTimetableResponseSchema,
})

export const getLineIdTimetableFromStopPointIdToToStopPointIdHandler = defineHandler({
  param: v.object({ fromStopPointId: v.string(), id: v.string(), toStopPointId: v.string() }),
  response: TflApiPresentationEntitiesTimetableResponseSchema,
})

export const getModeActiveServiceTypesHandler = defineHandler({
  response: v.array(TflApiPresentationEntitiesActiveServiceTypeSchema),
})

export const getModeModeArrivalsHandler = defineHandler({
  param: v.object({ mode: v.string() }),
  query: v.partial(
    v.object({
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesPredictionSchema),
})

export const getOccupancyBikePointsIdsHandler = defineHandler({
  param: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesBikePointOccupancySchema),
})

export const getOccupancyCarParkHandler = defineHandler({
  response: v.array(TflApiPresentationEntitiesCarParkOccupancySchema),
})

export const getOccupancyCarParkIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: TflApiPresentationEntitiesCarParkOccupancySchema,
})

export const getOccupancyChargeConnectorHandler = defineHandler({
  response: v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
})

export const getOccupancyChargeConnectorIdsHandler = defineHandler({
  param: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
})

export const getPlaceHandler = defineHandler({
  query: v.partial(
    v.object({
      radius: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      categories: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      includeChildren: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      type: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      activeOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      numberOfPlacesToReturn: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'placeGeo.swLat': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      'placeGeo.swLon': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      'placeGeo.neLat': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      'placeGeo.neLon': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      'placeGeo.lat': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      'placeGeo.lon': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesStopPointSchema),
})

export const getPlaceAddressStreetsPostcodeHandler = defineHandler({
  param: v.object({ Postcode: v.string() }),
  query: v.object({
    postcode: v.string(),
    'postcodeInput.postcode': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
        ),
      ),
    ),
  }),
  response: SystemObjectSchema,
})

export const getPlaceMetaCategoriesHandler = defineHandler({
  response: v.array(TflApiPresentationEntitiesPlaceCategorySchema),
})

export const getPlaceMetaPlaceTypesHandler = defineHandler({
  response: v.array(TflApiPresentationEntitiesPlaceCategorySchema),
})

export const getPlaceSearchHandler = defineHandler({
  query: v.object({
    name: v.string(),
    types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getPlaceTypeTypesHandler = defineHandler({
  param: v.object({
    types: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  query: v.partial(
    v.object({
      activeOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getPlaceIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      includeChildren: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getPlaceTypeAtLatLonHandler = defineHandler({
  param: v.object({
    type: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    Lat: v.string(),
    Lon: v.string(),
  }),
  query: v.object({
    lat: v.string(),
    lon: v.string(),
    'location.lat': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    'location.lon': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: SystemObjectSchema,
})

export const getPlaceTypeOverlayZLatLonWidthHeightHandler = defineHandler({
  param: v.object({
    z: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    type: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    width: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    height: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    Lat: v.string(),
    Lon: v.string(),
  }),
  query: v.object({
    lat: v.string(),
    lon: v.string(),
    'location.lat': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    'location.lon': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: SystemObjectSchema,
})

export const getRoadHandler = defineHandler({
  response: v.array(TflApiPresentationEntitiesRoadCorridorSchema),
})

export const getRoadMetaCategoriesHandler = defineHandler({ response: v.array(v.string()) })

export const getRoadMetaSeveritiesHandler = defineHandler({
  response: v.array(TflApiPresentationEntitiesStatusSeveritySchema),
})

export const getRoadAllDisruptionDisruptionIdsHandler = defineHandler({
  param: v.object({
    disruptionIds: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  query: v.partial(
    v.object({
      stripContent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: TflApiPresentationEntitiesRoadDisruptionSchema,
})

export const getRoadAllStreetDisruptionHandler = defineHandler({
  query: v.object({
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  response: SystemObjectSchema,
})

export const getRoadIdsHandler = defineHandler({
  param: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesRoadCorridorSchema),
})

export const getRoadIdsDisruptionHandler = defineHandler({
  param: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  query: v.partial(
    v.object({
      stripContent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      severities: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      categories: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      closures: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesRoadDisruptionSchema),
})

export const getRoadIdsStatusHandler = defineHandler({
  param: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  query: v.partial(
    v.object({
      'dateRangeNullable.startDate': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'dateRangeNullable.endDate': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesRoadCorridorSchema),
})

export const getSearchHandler = defineHandler({
  query: v.object({ query: v.string() }),
  response: TflApiPresentationEntitiesSearchResponseSchema,
})

export const getSearchBusSchedulesHandler = defineHandler({
  query: v.object({ query: v.string() }),
  response: TflApiPresentationEntitiesSearchResponseSchema,
})

export const getSearchMetaCategoriesHandler = defineHandler({ response: v.array(v.string()) })

export const getSearchMetaSearchProvidersHandler = defineHandler({ response: v.array(v.string()) })

export const getSearchMetaSortsHandler = defineHandler({ response: v.array(v.string()) })

export const getStopPointHandler = defineHandler({
  query: v.object({
    stopTypes: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    useStopPointHierarchy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    modes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    categories: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    returnLines: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'location.lat': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    'location.lon': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: TflApiPresentationEntitiesStopPointsResponseSchema,
})

export const getStopPointMetaCategoriesHandler = defineHandler({
  response: v.array(TflApiPresentationEntitiesStopPointCategorySchema),
})

export const getStopPointMetaModesHandler = defineHandler({
  response: v.array(TflApiPresentationEntitiesModeSchema),
})

export const getStopPointMetaStopTypesHandler = defineHandler({ response: v.array(v.string()) })

export const getStopPointModeModesHandler = defineHandler({
  param: v.object({
    modes: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: TflApiPresentationEntitiesStopPointsResponseSchema,
})

export const getStopPointModeModesDisruptionHandler = defineHandler({
  param: v.object({
    modes: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  query: v.partial(
    v.object({
      includeRouteBlockedStops: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesDisruptedPointSchema),
})

export const getStopPointSearchHandler = defineHandler({
  query: v.object({
    query: v.string(),
    modes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    faresOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    lines: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    includeHubs: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    tflOperatedNationalRailStationsOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: TflApiPresentationEntitiesSearchResponseSchema,
})

export const getStopPointSearchQueryHandler = defineHandler({
  param: v.object({ query: v.string() }),
  query: v.partial(
    v.object({
      modes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      faresOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      lines: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      includeHubs: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      tflOperatedNationalRailStationsOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: TflApiPresentationEntitiesSearchResponseSchema,
})

export const getStopPointServiceTypesHandler = defineHandler({
  query: v.object({
    id: v.string(),
    lineIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    modes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesLineServiceTypeSchema),
})

export const getStopPointSmsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ output: v.string() })),
  response: SystemObjectSchema,
})

export const getStopPointTypeTypesHandler = defineHandler({
  param: v.object({
    types: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesStopPointSchema),
})

export const getStopPointTypeTypesPagePageHandler = defineHandler({
  param: v.object({
    types: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    page: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesStopPointSchema),
})

export const getStopPointIdsHandler = defineHandler({
  param: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  query: v.partial(
    v.object({
      includeCrowdingData: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesStopPointSchema),
})

export const getStopPointIdsDisruptionHandler = defineHandler({
  param: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  query: v.partial(
    v.object({
      getFamily: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeRouteBlockedStops: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      flattenResponse: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesDisruptedPointSchema),
})

export const getStopPointIdArrivalDeparturesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    lineIds: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesArrivalDepartureSchema),
})

export const getStopPointIdArrivalsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(TflApiPresentationEntitiesPredictionSchema),
})

export const getStopPointIdCanReachOnLineLineIdHandler = defineHandler({
  param: v.object({ id: v.string(), lineId: v.string() }),
  query: v.partial(
    v.object({
      serviceTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['Regular', 'Night'])),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesStopPointSchema),
})

export const getStopPointIdCrowdingLineHandler = defineHandler({
  param: v.object({ id: v.string(), line: v.string() }),
  query: v.object({ direction: v.picklist(['inbound', 'outbound', 'all']) }),
  response: v.array(TflApiPresentationEntitiesStopPointSchema),
})

export const getStopPointIdDirectionToToStopPointIdHandler = defineHandler({
  param: v.object({ id: v.string(), toStopPointId: v.string() }),
  query: v.partial(v.object({ lineId: v.string() })),
  response: v.string(),
})

export const getStopPointIdRouteHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      serviceTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['Regular', 'Night'])),
      ),
    }),
  ),
  response: v.array(TflApiPresentationEntitiesStopPointRouteSectionSchema),
})

export const getStopPointIdPlaceTypesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    placeTypes: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getStopPointStopPointIdCarParksHandler = defineHandler({
  param: v.object({ stopPointId: v.string() }),
  response: v.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getStopPointStopPointIdTaxiRanksHandler = defineHandler({
  param: v.object({ stopPointId: v.string() }),
  response: v.array(TflApiPresentationEntitiesPlaceSchema),
})

export const getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightHandler =
  defineHandler({
    param: v.object({
      z: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pinLat: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      pinLon: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      mapCenterLat: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      mapCenterLon: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
    query: v.object({
      scenarioTitle: v.string(),
      timeOfDayId: v.string(),
      modeId: v.string(),
      direction: v.picklist(['Average', 'From', 'To']),
      travelTimeInterval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      compareType: v.string(),
      compareValue: v.string(),
    }),
    response: SystemObjectSchema,
  })

export const getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightHandler =
  defineHandler({
    param: v.object({
      z: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pinLat: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      pinLon: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      mapCenterLat: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      mapCenterLon: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
    query: v.object({
      scenarioTitle: v.string(),
      timeOfDayId: v.string(),
      modeId: v.string(),
      direction: v.picklist(['Average', 'From', 'To']),
      travelTimeInterval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
    response: SystemObjectSchema,
  })

export const getVehicleIdsArrivalsHandler = defineHandler({
  param: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.array(TflApiPresentationEntitiesPredictionSchema),
})
