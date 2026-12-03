import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AirQualityPointHourlyDataSchema = v.partial(
  v.object({
    aerosol_550: v.pipe(
      v.number(),
      v.description('Total aerosol optical depth at 550 nm.\nUnit: dimensionless'),
    ),
    air_quality: v.pipe(
      v.number(),
      v.description(
        'Air quality index. The following values can appear:\n\n* 1 - Very good\n* 2 - Good\n* 3 - Medium\n* 4 - Poor\n* 5 - Very poor\n* 6 - Extremely poor\n\nUnit: index',
      ),
    ),
    co_surface: v.pipe(v.number(), v.description('Carbon monoxide at surface level.\nUnit: µg/m3')),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Datetime in YYYY-MM-DDTHH:MM:SS format.'),
      v.metadata({ examples: ['2022-03-30T18:00:00'] }),
    ),
    dust_550nm: v.pipe(
      v.number(),
      v.description('Dust aerosol optical depth at 550 nm.\nUnit: dimensionless'),
    ),
    dust_mixing_ratio_05: v.pipe(
      v.number(),
      v.description('Dust aerosol (0.55 - 0.9 µm) mixing ratio.\nUnit: kg/kg'),
    ),
    no2_surface: v.pipe(
      v.number(),
      v.description('Nitrogen dioxide at surface level.\nUnit: µg/m3'),
    ),
    no_surface: v.pipe(
      v.number(),
      v.description('Nitrogen monoxide at surface level.\nUnit: µg/m3'),
    ),
    ozone_surface: v.pipe(v.number(), v.description('Ozone.\nUnit: µg/m3')),
    ozone_total: v.pipe(v.number(), v.description('Total column ozone.\nUnit: Dobson')),
    pm10: v.pipe(v.number(), v.description('Particulate matter d < 10 µm (PM10).\nUnit: µg/m3')),
    pm25: v.pipe(v.number(), v.description('Particulate matter d < 2.5 µm (PM2.5).\nUnit: µg/m3')),
    so2_surface: v.pipe(
      v.number(),
      v.description('Sulphur dioxide at surface level.\nUnit: µg/m3'),
    ),
  }),
)

export type AirQualityPointHourlyData = v.InferOutput<typeof AirQualityPointHourlyDataSchema>

export const AirQualityPointDataSchema = v.object({
  data: v.array(AirQualityPointHourlyDataSchema),
  elevation: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
    ),
  ),
  lat: v.pipe(
    v.string(),
    v.description(
      'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
    ),
  ),
  lon: v.pipe(
    v.string(),
    v.description(
      'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
    ),
  ),
  timezone: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
      ),
    ),
  ),
})

export type AirQualityPointData = v.InferOutput<typeof AirQualityPointDataSchema>

export const FindPlacesModelSchema = v.object({
  adm_area1: v.pipe(
    v.optional(v.string(), 'England'),
    v.description('first-level administrative area (a US state, for example)'),
  ),
  adm_area2: v.pipe(
    v.optional(v.string(), 'Greater London'),
    v.description('second-level administrative area (a US county, for example)'),
  ),
  country: v.pipe(v.optional(v.string(), 'United Kingdom'), v.description('name of the country')),
  lat: v.pipe(
    v.optional(v.string(), '23.2N'),
    v.description(
      'Latitude of the point, always in the format \\<float><N/S>, for example ``23.5S``',
    ),
  ),
  lon: v.pipe(
    v.optional(v.string(), '15.3E'),
    v.description('Longitude of the point, always in format \\<float><E/W>, for example ``23.5W``'),
  ),
  name: v.pipe(v.optional(v.string(), 'London'), v.description('name of the place')),
  place_id: v.pipe(
    v.optional(v.string(), 'london'),
    v.description('unique identifier of the place, which can be used in /point and /map endpoints'),
  ),
  timezone: v.pipe(
    v.optional(v.string(), 'Europe/London'),
    v.description('Timezone of the point in tzinfo format.'),
  ),
  type: v.pipe(
    v.optional(v.string(), 'settlement'),
    v.description(
      'The character of the place. May be one of the following values:\n\n* administrative areas (states, counties, districts...): ``administrative_area``\n* country: ``country``\n* a different political entity from a country (for example, a dependent teritory): ``political_entity``\n* villages, towns and cities: ``settlement``\n* air industry locations: ``airbase``, ``airfield``, ``heliport``, ``airport``, ``airport_terminal``\n* places related to water: ``bay``, ``channel``, ``fjord``, ``lake``, ``pond``, ``falls``, ``gulf``,\n    ``harbor``, ``reservoir``, ``sea``, ``dam``, ``cape``, ``island``, ``peninsula``\n* places related to mountain areas: ``hill``, ``mountain``, ``peak``, ``valley``, ``volcano``, ``canyon``\n* other places related to nature: ``park``, ``reserve``, ``resort``, ``desert``\n* places based on postcodes: ``postcode``\n        ',
    ),
  ),
})

export type FindPlacesModel = v.InferOutput<typeof FindPlacesModelSchema>

export const GeneralRequestErrorSchema = v.object({ detail: v.string() })

export type GeneralRequestError = v.InferOutput<typeof GeneralRequestErrorSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
  msg: v.string(),
  type: v.string(),
})

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const LanguageSchema = v.pipe(
  v.picklist(['cs', 'en', 'de', 'es', 'fr', 'pl', 'pt']),
  v.description('An enumeration.'),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const PointPointAlertsSchema = v.partial(v.object({ data: v.string() }))

export type PointPointAlerts = v.InferOutput<typeof PointPointAlertsSchema>

export const PointPointCurrentPrecipitationDataSchema = v.partial(
  v.object({
    total: v.pipe(
      v.number(),
      v.description(
        'Current amount of precipitation.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      ),
    ),
    type: v.pipe(
      v.file(),
      v.description(
        'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: prec_str',
      ),
    ),
  }),
)

export type PointPointCurrentPrecipitationData = v.InferOutput<
  typeof PointPointCurrentPrecipitationDataSchema
>

export const PointPointCurrentWindDataSchema = v.partial(
  v.object({
    angle: v.pipe(
      v.number(),
      v.description(
        'Wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      ),
    ),
    dir: v.pipe(
      v.file(),
      v.description('Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir'),
    ),
    gusts: v.pipe(
      v.number(),
      v.description('Wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h'),
    ),
    speed: v.pipe(
      v.number(),
      v.description(
        'Wind speed 10 metres above the ground.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      ),
    ),
  }),
)

export type PointPointCurrentWindData = v.InferOutput<typeof PointPointCurrentWindDataSchema>

export const PointPointCurrentDataSchema = v.object({
  cloud_cover: v.optional(
    v.pipe(v.number(), v.description('Percentage of sky covered by clouds.\nUnit: \\%')),
  ),
  dew_point: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Current dew point temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  ),
  feels_like: v.optional(
    v.pipe(
      v.number(),
      v.description('Feels like temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C'),
    ),
  ),
  humidity: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Relative humidity.\nUnit: \\%')),
  ),
  icon: v.optional(
    v.pipe(
      v.string(),
      v.description('String identifier of current weather icon, e.g. `light_rain`.'),
    ),
  ),
  icon_num: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Numeric identifier of current weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: weather_ico0_36',
      ),
    ),
  ),
  irradiance: v.optional(
    v.pipe(v.number(), v.description('Global downward short-wave radiation flux.\nUnit: W/m2')),
  ),
  ozone: v.optional(v.pipe(v.number(), v.description('Total column of ozone.\nUnit: Dobson'))),
  precipitation: PointPointCurrentPrecipitationDataSchema,
  pressure: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      ),
    ),
  ),
  summary: v.optional(
    v.pipe(v.string(), v.description('Short text summary of current weather, e.g. `Light rain`.')),
  ),
  temperature: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Current temperature 2 metres above ground.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  ),
  uv_index: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'UV index, values from zero (low risk of harm) to 11+ (extreme risk of harm).\nUnit: uv_index',
      ),
    ),
  ),
  visibility: v.optional(
    v.pipe(v.number(), v.description('Visibility.\nUnits: metric = km, us = mi, uk = mi, ca = km')),
  ),
  wind: PointPointCurrentWindDataSchema,
  wind_chill: v.optional(
    v.pipe(
      v.number(),
      v.description('Windchill temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C'),
    ),
  ),
})

export type PointPointCurrentData = v.InferOutput<typeof PointPointCurrentDataSchema>

export const PointPointDailyAfternoonCloudCoverDataSchema = v.partial(
  v.object({
    high: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by high clouds. (afternoon avg)\nUnit: \\%'),
    ),
    low: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by low clouds. (afternoon avg)\nUnit: \\%'),
    ),
    middle: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by middle clouds. (afternoon avg)\nUnit: \\%'),
    ),
    total: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by clouds. (afternoon avg)\nUnit: \\%'),
    ),
  }),
)

export type PointPointDailyAfternoonCloudCoverData = v.InferOutput<
  typeof PointPointDailyAfternoonCloudCoverDataSchema
>

export const PointPointDailyAfternoonPrecipitationDataSchema = v.partial(
  v.object({
    total: v.pipe(
      v.number(),
      v.description(
        'Total precipitation amount accumulated since last hour. (afternoon sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      ),
    ),
    type: v.pipe(
      v.file(),
      v.description(
        'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      ),
    ),
  }),
)

export type PointPointDailyAfternoonPrecipitationData = v.InferOutput<
  typeof PointPointDailyAfternoonPrecipitationDataSchema
>

export const PointPointDailyAfternoonProbDataSchema = v.partial(
  v.object({
    freeze: v.pipe(
      v.number(),
      v.description('Probability the temperature drops below 0 °C. (afternoon avg)\nUnit: %'),
    ),
    precipitation: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Probability of non-zero precipitation.\nUnit: \\%'),
    ),
    storm: v.pipe(
      v.number(),
      v.description('Total precipitation amount accumulated since last hour.\nUnit: mm/h'),
    ),
  }),
)

export type PointPointDailyAfternoonProbData = v.InferOutput<
  typeof PointPointDailyAfternoonProbDataSchema
>

export const PointPointDailyAfternoonWindDataSchema = v.partial(
  v.object({
    angle: v.pipe(
      v.number(),
      v.description(
        'Afternoon wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      ),
    ),
    dir: v.pipe(
      v.file(),
      v.description(
        'Afternoon wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      ),
    ),
    gusts: v.pipe(
      v.number(),
      v.description(
        'Wind gust speed. (afternoon max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      ),
    ),
    speed: v.pipe(v.number(), v.description('Units: metric = m/s, us = mph, uk = mph, ca = km/h')),
  }),
)

export type PointPointDailyAfternoonWindData = v.InferOutput<
  typeof PointPointDailyAfternoonWindDataSchema
>

export const PointPointDailyAfternoonDataSchema = v.object({
  cloud_cover: PointPointDailyAfternoonCloudCoverDataSchema,
  dew_point: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  feels_like: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  humidity: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Relative humidity. (afternoon avg)\nUnit: \\%'),
    ),
  ),
  icon: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Afternoon umeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      ),
    ),
  ),
  ozone: v.optional(
    v.pipe(v.number(), v.description('Total column of ozone. (afternoon avg)\nUnit: Dobson')),
  ),
  precipitation: PointPointDailyAfternoonPrecipitationDataSchema,
  pressure: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Atmospheric pressure at mean sea level. (afternoon avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      ),
    ),
  ),
  probability: PointPointDailyAfternoonProbDataSchema,
  snow_depth: v.optional(
    v.pipe(
      v.number(),
      v.description('Snow depth. (afternoon avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm'),
    ),
  ),
  soil_temperature: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  surface_temperature: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  temperature: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Temperature 2 metres above ground. (afternoon avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  ),
  visibility: v.optional(
    v.pipe(
      v.number(),
      v.description('Visibility. (afternoon avg)\nUnits: metric = km, us = mi, uk = mi, ca = km'),
    ),
  ),
  weather: v.optional(
    v.pipe(
      v.string(),
      v.description('Afternoon day string identifier of the weather icon, e.g. `light_rain`.'),
    ),
  ),
  wind: PointPointDailyAfternoonWindDataSchema,
  wind_chill: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Temperature 2 metres above ground. (afternoon avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  ),
})

export type PointPointDailyAfternoonData = v.InferOutput<typeof PointPointDailyAfternoonDataSchema>

export const PointPointDailyAllDayCloudCoverDataSchema = v.partial(
  v.object({
    high: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by high clouds. (allday avg)\nUnit: \\%'),
    ),
    low: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by low clouds. (allday avg)\nUnit: \\%'),
    ),
    middle: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by middle clouds. (allday avg)\nUnit: \\%'),
    ),
    total: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by clouds. (allday avg)\nUnit: \\%'),
    ),
  }),
)

export type PointPointDailyAllDayCloudCoverData = v.InferOutput<
  typeof PointPointDailyAllDayCloudCoverDataSchema
>

export const PointPointDailyAllDayPrecipitationDataSchema = v.partial(
  v.object({
    total: v.pipe(
      v.number(),
      v.description(
        'Total precipitation amount accumulated since last hour. (allday sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      ),
    ),
    type: v.pipe(
      v.file(),
      v.description(
        'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      ),
    ),
  }),
)

export type PointPointDailyAllDayPrecipitationData = v.InferOutput<
  typeof PointPointDailyAllDayPrecipitationDataSchema
>

export const PointPointDailyAllDayProbDataSchema = v.partial(
  v.object({
    freeze: v.pipe(
      v.number(),
      v.description('Probability the temperature drops below 0 °C. (allday avg)\nUnit: %'),
    ),
    precipitation: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Probability of non-zero precipitation.\nUnit: \\%'),
    ),
    storm: v.pipe(
      v.number(),
      v.description('Total precipitation amount accumulated since last hour.\nUnit: mm/h'),
    ),
  }),
)

export type PointPointDailyAllDayProbData = v.InferOutput<
  typeof PointPointDailyAllDayProbDataSchema
>

export const PointPointDailyAllDayWindDataSchema = v.partial(
  v.object({
    angle: v.pipe(
      v.number(),
      v.description(
        'All day wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      ),
    ),
    dir: v.pipe(
      v.file(),
      v.description('All day wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir'),
    ),
    gusts: v.pipe(
      v.number(),
      v.description(
        'Wind gust speed. (allday max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      ),
    ),
    speed: v.pipe(v.number(), v.description('Units: metric = m/s, us = mph, uk = mph, ca = km/h')),
  }),
)

export type PointPointDailyAllDayWindData = v.InferOutput<
  typeof PointPointDailyAllDayWindDataSchema
>

export const PointPointDailyAllDayDataSchema = v.object({
  cloud_cover: PointPointDailyAllDayCloudCoverDataSchema,
  dew_point: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  dew_point_max: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  dew_point_min: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  feels_like: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  feels_like_max: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  feels_like_min: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  humidity: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Relative humidity. (allday avg)\nUnit: \\%'),
    ),
  ),
  icon: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      ),
    ),
  ),
  ozone: v.optional(
    v.pipe(v.number(), v.description('Total column of ozone. (allday avg)\nUnit: Dobson')),
  ),
  precipitation: PointPointDailyAllDayPrecipitationDataSchema,
  pressure: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Atmospheric pressure at mean sea level. (allday avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      ),
    ),
  ),
  probability: PointPointDailyAllDayProbDataSchema,
  snow_depth: v.optional(
    v.pipe(
      v.number(),
      v.description('Snow depth. (allday avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm'),
    ),
  ),
  soil_temperature: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  soil_temperature_max: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  soil_temperature_min: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  surface_temperature: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  surface_temperature_max: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  surface_temperature_min: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  temperature: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Temperature 2 metres above ground. (allday avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  ),
  temperature_max: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Temperature 2 metres above ground. (allday max)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  ),
  temperature_min: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Temperature 2 metres above ground. (allday min)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  ),
  visibility: v.optional(
    v.pipe(
      v.number(),
      v.description('Visibility. (allday avg)\nUnits: metric = km, us = mi, uk = mi, ca = km'),
    ),
  ),
  weather: v.optional(
    v.pipe(
      v.string(),
      v.description('All day string identifier of the weather icon, e.g. `light_rain`.'),
    ),
  ),
  wind: PointPointDailyAllDayWindDataSchema,
  wind_chill: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Temperature 2 metres above ground. (allday avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  ),
  wind_chill_max: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Temperature 2 metres above ground. (allday max)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  ),
  wind_chill_min: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Temperature 2 metres above ground. (allday min)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  ),
})

export type PointPointDailyAllDayData = v.InferOutput<typeof PointPointDailyAllDayDataSchema>

export const PointPointDailyMoonDataSchema = v.partial(
  v.object({
    always_down: v.pipe(
      v.boolean(),
      v.description('True if the moon never rises on given day, false otherwise.'),
    ),
    always_up: v.pipe(
      v.boolean(),
      v.description('True if the moon never sets on given day, false otherwise.'),
    ),
    phase: v.pipe(
      v.file(),
      v.description(
        "Name of the moon phase, one of 'new_moon', 'first_quarter', 'full_moon', 'last_quarter'.",
      ),
    ),
    rise: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Datetime of the moonrise or null if the moon does not rise on given day.'),
      v.metadata({ examples: ['2022-03-30T18:00:00'] }),
    ),
    set: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Datetime of the moonset or null if the moon does not set on given day.'),
      v.metadata({ examples: ['2022-03-30T18:00:00'] }),
    ),
  }),
)

export type PointPointDailyMoonData = v.InferOutput<typeof PointPointDailyMoonDataSchema>

export const PointPointDailySunDataSchema = v.partial(
  v.object({
    always_down: v.pipe(
      v.boolean(),
      v.description('True if the sun never rises on given day (polar night), false otherwise.'),
    ),
    always_up: v.pipe(
      v.boolean(),
      v.description('True if the sun never sets on given day (polar day), false otherwise.'),
    ),
    rise: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Datetime of the sunrise or null during polar day/night.'),
      v.metadata({ examples: ['2022-03-30T18:00:00'] }),
    ),
    set: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Datetime of the sunset or null during polar day/night.'),
      v.metadata({ examples: ['2022-03-30T18:00:00'] }),
    ),
  }),
)

export type PointPointDailySunData = v.InferOutput<typeof PointPointDailySunDataSchema>

export const PointPointDailyAstroDataSchema = v.object({
  moon: PointPointDailyMoonDataSchema,
  sun: PointPointDailySunDataSchema,
})

export type PointPointDailyAstroData = v.InferOutput<typeof PointPointDailyAstroDataSchema>

export const PointPointDailyEveningCloudCoverDataSchema = v.partial(
  v.object({
    high: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by high clouds. (evening avg)\nUnit: \\%'),
    ),
    low: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by low clouds. (evening avg)\nUnit: \\%'),
    ),
    middle: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by middle clouds. (evening avg)\nUnit: \\%'),
    ),
    total: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by clouds. (evening avg)\nUnit: \\%'),
    ),
  }),
)

export type PointPointDailyEveningCloudCoverData = v.InferOutput<
  typeof PointPointDailyEveningCloudCoverDataSchema
>

export const PointPointDailyEveningPrecipitationDataSchema = v.partial(
  v.object({
    total: v.pipe(
      v.number(),
      v.description(
        'Total precipitation amount accumulated since last hour. (evening sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      ),
    ),
    type: v.pipe(
      v.file(),
      v.description(
        'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      ),
    ),
  }),
)

export type PointPointDailyEveningPrecipitationData = v.InferOutput<
  typeof PointPointDailyEveningPrecipitationDataSchema
>

export const PointPointDailyEveningProbDataSchema = v.partial(
  v.object({
    freeze: v.pipe(
      v.number(),
      v.description('Probability the temperature drops below 0 °C. (evening avg)\nUnit: %'),
    ),
    precipitation: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Probability of non-zero precipitation.\nUnit: \\%'),
    ),
    storm: v.pipe(
      v.number(),
      v.description('Total precipitation amount accumulated since last hour.\nUnit: mm/h'),
    ),
  }),
)

export type PointPointDailyEveningProbData = v.InferOutput<
  typeof PointPointDailyEveningProbDataSchema
>

export const PointPointDailyEveningWindDataSchema = v.partial(
  v.object({
    angle: v.pipe(
      v.number(),
      v.description(
        'Evening wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      ),
    ),
    dir: v.pipe(
      v.file(),
      v.description('Evening wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir'),
    ),
    gusts: v.pipe(
      v.number(),
      v.description(
        'Wind gust speed. (evening max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      ),
    ),
    speed: v.pipe(v.number(), v.description('Units: metric = m/s, us = mph, uk = mph, ca = km/h')),
  }),
)

export type PointPointDailyEveningWindData = v.InferOutput<
  typeof PointPointDailyEveningWindDataSchema
>

export const PointPointDailyEveningDataSchema = v.object({
  cloud_cover: PointPointDailyEveningCloudCoverDataSchema,
  dew_point: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  feels_like: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  humidity: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Relative humidity. (evening avg)\nUnit: \\%'),
    ),
  ),
  icon: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Evening numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      ),
    ),
  ),
  ozone: v.optional(
    v.pipe(v.number(), v.description('Total column of ozone. (evening avg)\nUnit: Dobson')),
  ),
  precipitation: PointPointDailyEveningPrecipitationDataSchema,
  pressure: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Atmospheric pressure at mean sea level. (evening avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      ),
    ),
  ),
  probability: PointPointDailyEveningProbDataSchema,
  snow_depth: v.optional(
    v.pipe(
      v.number(),
      v.description('Snow depth. (evening avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm'),
    ),
  ),
  soil_temperature: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  surface_temperature: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  temperature: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Temperature 2 metres above ground. (evening avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  ),
  visibility: v.optional(
    v.pipe(
      v.number(),
      v.description('Visibility. (evening avg)\nUnits: metric = km, us = mi, uk = mi, ca = km'),
    ),
  ),
  weather: v.optional(
    v.pipe(
      v.string(),
      v.description('Evening day string identifier of the weather icon, e.g. `light_rain`.'),
    ),
  ),
  wind: PointPointDailyEveningWindDataSchema,
  wind_chill: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Temperature 2 metres above ground. (evening avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  ),
})

export type PointPointDailyEveningData = v.InferOutput<typeof PointPointDailyEveningDataSchema>

export const PointPointDailyMorningCloudCoverDataSchema = v.partial(
  v.object({
    high: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by high clouds. (morning avg)\nUnit: \\%'),
    ),
    low: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by low clouds. (morning avg)\nUnit: \\%'),
    ),
    middle: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by middle clouds. (morning avg)\nUnit: \\%'),
    ),
    total: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by clouds. (morning avg)\nUnit: \\%'),
    ),
  }),
)

export type PointPointDailyMorningCloudCoverData = v.InferOutput<
  typeof PointPointDailyMorningCloudCoverDataSchema
>

export const PointPointDailyMorningPrecipitationDataSchema = v.partial(
  v.object({
    total: v.pipe(
      v.number(),
      v.description(
        'Total precipitation amount accumulated since last hour. (morning sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      ),
    ),
    type: v.pipe(
      v.file(),
      v.description(
        'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      ),
    ),
  }),
)

export type PointPointDailyMorningPrecipitationData = v.InferOutput<
  typeof PointPointDailyMorningPrecipitationDataSchema
>

export const PointPointDailyMorningProbDataSchema = v.partial(
  v.object({
    freeze: v.pipe(
      v.number(),
      v.description('Probability the temperature drops below 0 °C. (morning avg)\nUnit: %'),
    ),
    precipitation: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Probability of non-zero precipitation.\nUnit: \\%'),
    ),
    storm: v.pipe(
      v.number(),
      v.description('Total precipitation amount accumulated since last hour.\nUnit: mm/h'),
    ),
  }),
)

export type PointPointDailyMorningProbData = v.InferOutput<
  typeof PointPointDailyMorningProbDataSchema
>

export const PointPointDailyMorningWindDataSchema = v.partial(
  v.object({
    angle: v.pipe(
      v.number(),
      v.description(
        'Morning wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      ),
    ),
    dir: v.pipe(
      v.file(),
      v.description('Morning wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir'),
    ),
    gusts: v.pipe(
      v.number(),
      v.description(
        'Wind gust speed. (morning max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      ),
    ),
    speed: v.pipe(v.number(), v.description('Units: metric = m/s, us = mph, uk = mph, ca = km/h')),
  }),
)

export type PointPointDailyMorningWindData = v.InferOutput<
  typeof PointPointDailyMorningWindDataSchema
>

export const PointPointDailyMorningDataSchema = v.object({
  cloud_cover: PointPointDailyMorningCloudCoverDataSchema,
  dew_point: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  feels_like: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  humidity: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Relative humidity. (morning avg)\nUnit: \\%'),
    ),
  ),
  icon: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Morning numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      ),
    ),
  ),
  ozone: v.optional(
    v.pipe(v.number(), v.description('Total column of ozone. (morning avg)\nUnit: Dobson')),
  ),
  precipitation: PointPointDailyMorningPrecipitationDataSchema,
  pressure: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Atmospheric pressure at mean sea level. (morning avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      ),
    ),
  ),
  probability: PointPointDailyMorningProbDataSchema,
  snow_depth: v.optional(
    v.pipe(
      v.number(),
      v.description('Snow depth. (morning avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm'),
    ),
  ),
  soil_temperature: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  surface_temperature: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  temperature: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Temperature 2 metres above ground. (morning avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  ),
  visibility: v.optional(
    v.pipe(
      v.number(),
      v.description('Visibility. (morning avg)\nUnits: metric = km, us = mi, uk = mi, ca = km'),
    ),
  ),
  weather: v.optional(
    v.pipe(
      v.string(),
      v.description('Morning day string identifier of the weather icon, e.g. `light_rain`.'),
    ),
  ),
  wind: PointPointDailyMorningWindDataSchema,
  wind_chill: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Temperature 2 metres above ground. (morning avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  ),
})

export type PointPointDailyMorningData = v.InferOutput<typeof PointPointDailyMorningDataSchema>

export const PointPointDailyStatsPrecipitationDataSchema = v.partial(
  v.object({
    avg: v.pipe(
      v.number(),
      v.description(
        'Long-term average daily precipitation amount.\nUnits: metric = mm/day, us = inches per day, uk = mm/day, ca = mm/day',
      ),
    ),
    probability: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Long-term average precipitation probability.\nUnit: \\%'),
    ),
  }),
)

export type PointPointDailyStatsPrecipitationData = v.InferOutput<
  typeof PointPointDailyStatsPrecipitationDataSchema
>

export const PointPointDailyStatsTemperatureDataSchema = v.partial(
  v.object({
    avg: v.pipe(
      v.number(),
      v.description(
        'Long-term temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
    avg_max: v.pipe(
      v.number(),
      v.description(
        'Long-term daily maximum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
    avg_min: v.pipe(
      v.number(),
      v.description(
        'Long-term daily minimum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
    record_max: v.pipe(
      v.number(),
      v.description('Historical daily maximum.\nUnits: metric = °C, us = °F, uk = °C, ca = °C'),
    ),
    record_min: v.pipe(
      v.number(),
      v.description(
        'Historical daily minimum temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  }),
)

export type PointPointDailyStatsTemperatureData = v.InferOutput<
  typeof PointPointDailyStatsTemperatureDataSchema
>

export const PointPointDailyStatsWindDataSchema = v.partial(
  v.object({
    avg_angle: v.pipe(v.number(), v.description('Long-term average wind angle.\nUnit: deg')),
    avg_dir: v.pipe(
      v.file(),
      v.description(
        "Long-term average wind direction in 'N', 'NNE', 'NE', ... 'NNW' format.\nUnit: 16dir",
      ),
    ),
    avg_speed: v.pipe(
      v.number(),
      v.description(
        'Long-term average wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      ),
    ),
    max_gust: v.pipe(
      v.number(),
      v.description(
        'Historical daily maximum wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      ),
    ),
    max_speed: v.pipe(
      v.number(),
      v.description(
        'Historical daily maximum wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      ),
    ),
  }),
)

export type PointPointDailyStatsWindData = v.InferOutput<typeof PointPointDailyStatsWindDataSchema>

export const PointPointDailyStatsDataSchema = v.object({
  precipitation: PointPointDailyStatsPrecipitationDataSchema,
  temperature: PointPointDailyStatsTemperatureDataSchema,
  wind: PointPointDailyStatsWindDataSchema,
})

export type PointPointDailyStatsData = v.InferOutput<typeof PointPointDailyStatsDataSchema>

export const PointPointDailyDataSchema = v.object({
  afternoon: v.optional(PointPointDailyAfternoonDataSchema),
  all_day: PointPointDailyAllDayDataSchema,
  astro: PointPointDailyAstroDataSchema,
  day: v.optional(v.pipe(v.file(), v.description('Datetime in YYYY-MM-DDTHH:MM:SS format.'))),
  evening: v.optional(PointPointDailyEveningDataSchema),
  icon: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      ),
    ),
  ),
  morning: v.optional(PointPointDailyMorningDataSchema),
  predictability: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Weather predictability. Values from 1 (very high predictability) to 5 (very low predictability).\nUnit: 1-5',
      ),
    ),
  ),
  statistics: PointPointDailyStatsDataSchema,
  summary: v.optional(
    v.pipe(v.string(), v.description('Short text summary of the weather, e.g. `Light rain`.')),
  ),
  weather: v.optional(
    v.pipe(
      v.string(),
      v.description('All day string identifier of the weather icon, e.g. `light_rain`.'),
    ),
  ),
})

export type PointPointDailyData = v.InferOutput<typeof PointPointDailyDataSchema>

export const PointPointDailySchema = v.object({ data: v.array(PointPointDailyDataSchema) })

export type PointPointDaily = v.InferOutput<typeof PointPointDailySchema>

export const PointPointHourlyCloudCoverDataSchema = v.partial(
  v.object({
    high: v.pipe(v.number(), v.description('Percentage of sky covered by high clouds.\nUnit: \\%')),
    low: v.pipe(v.number(), v.description('Percentage of sky covered by low clouds.\nUnit: \\%')),
    middle: v.pipe(
      v.number(),
      v.description('Percentage of sky covered by middle clouds.\nUnit: \\%'),
    ),
    total: v.pipe(v.number(), v.description('Unit: \\%')),
  }),
)

export type PointPointHourlyCloudCoverData = v.InferOutput<
  typeof PointPointHourlyCloudCoverDataSchema
>

export const PointPointHourlyPrecipitationDataSchema = v.partial(
  v.object({
    convective: v.pipe(
      v.number(),
      v.description(
        'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      ),
    ),
    rainspot: v.pipe(
      v.file(),
      v.description(
        'Precipitation in the surrounding of queried location. The data is 7x7 ASCII art string, queried location being in the center. Character `#` means there is precipitation, `.` means no precipitation. The distance between neighboring cells is 0.25°.\nUnit: rainspot',
      ),
    ),
    total: v.pipe(
      v.number(),
      v.description(
        'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      ),
    ),
    type: v.pipe(
      v.file(),
      v.description(
        'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      ),
    ),
  }),
)

export type PointPointHourlyPrecipitationData = v.InferOutput<
  typeof PointPointHourlyPrecipitationDataSchema
>

export const PointPointHourlyProbDataSchema = v.partial(
  v.object({
    freeze: v.pipe(v.number(), v.description('Unit: \\%')),
    precipitation: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Probability of non-zero precipitation.\nUnit: \\%'),
    ),
    storm: v.pipe(
      v.number(),
      v.description('Total precipitation amount accumulated since last hour.\nUnit: mm/h'),
    ),
  }),
)

export type PointPointHourlyProbData = v.InferOutput<typeof PointPointHourlyProbDataSchema>

export const PointPointHourlyWindDataSchema = v.partial(
  v.object({
    angle: v.pipe(
      v.number(),
      v.description(
        'Wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      ),
    ),
    dir: v.pipe(
      v.file(),
      v.description('Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir'),
    ),
    gusts: v.pipe(v.number(), v.description('Units: metric = m/s, us = mph, uk = mph, ca = km/h')),
    speed: v.pipe(v.number(), v.description('Units: metric = m/s, us = mph, uk = mph, ca = km/h')),
  }),
)

export type PointPointHourlyWindData = v.InferOutput<typeof PointPointHourlyWindDataSchema>

export const PointPointHourlyDataSchema = v.object({
  cape: v.optional(
    v.pipe(v.number(), v.description('Convective available potential energy.\nUnit: J/kg')),
  ),
  cloud_cover: PointPointHourlyCloudCoverDataSchema,
  date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Datetime in YYYY-MM-DDTHH:MM:SS format.'),
      v.metadata({ examples: ['2022-03-30T18:00:00'] }),
    ),
  ),
  dew_point: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  evaporation: v.optional(
    v.pipe(v.number(), v.description('Evaporation of liquid water into water vapor.\nUnit: mm/h')),
  ),
  feels_like: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  humidity: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Relative humidity.\nUnit: \\%')),
  ),
  icon: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: weather_ico0_36',
      ),
    ),
  ),
  irradiance: v.optional(
    v.pipe(v.number(), v.description('Global downward short-wave radiation flux.\nUnit: W/m2')),
  ),
  lftx: v.optional(v.pipe(v.number(), v.description('Surface lifted index.\nUnit: K'))),
  ozone: v.optional(v.pipe(v.number(), v.description('Total column of ozone.\nUnit: Dobson'))),
  precipitation: PointPointHourlyPrecipitationDataSchema,
  pressure: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      ),
    ),
  ),
  probability: PointPointHourlyProbDataSchema,
  snow_depth: v.optional(
    v.pipe(
      v.number(),
      v.description('Snow depth.\nUnits: metric = cm, us = inch, uk = cm, ca = cm'),
    ),
  ),
  soil_temperature: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  summary: v.optional(
    v.pipe(v.string(), v.description('Short text summary of the weather, e.g. `Light rain`.')),
  ),
  sunshine_duration: v.optional(
    v.pipe(v.number(), v.description('Sunshine duration since start of previous hour.\nUnit: s')),
  ),
  surface_temperature: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  temperature: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  uv_index: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'UV index, values from zero (low risk of harm) to 11+ (extreme risk of harm).\nUnit: uv_index',
      ),
    ),
  ),
  visibility: v.optional(
    v.pipe(v.number(), v.description('Visibility.\nUnits: metric = km, us = mi, uk = mi, ca = km')),
  ),
  weather: v.optional(
    v.pipe(v.string(), v.description('String identifier of the weather icon, e.g. `light_rain`.')),
  ),
  wind: PointPointHourlyWindDataSchema,
  wind_chill: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
})

export type PointPointHourlyData = v.InferOutput<typeof PointPointHourlyDataSchema>

export const PointPointHourlySchema = v.object({ data: v.array(PointPointHourlyDataSchema) })

export type PointPointHourly = v.InferOutput<typeof PointPointHourlySchema>

export const PointPointMinutelyPrecipitationDataSchema = v.partial(
  v.object({
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Datetime in YYYY-MM-DDTHH:MM:SS format.'),
      v.metadata({ examples: ['2022-03-30T18:00:00'] }),
    ),
    precipitation: v.pipe(
      v.number(),
      v.description(
        'Minutely precipitation amount (per hour). For the startup tier, showing one value per 10 minutes.\nFor other tiers, showing one value per each minute.\n\nUnit: mm/h',
      ),
    ),
  }),
)

export type PointPointMinutelyPrecipitationData = v.InferOutput<
  typeof PointPointMinutelyPrecipitationDataSchema
>

export const PointPointMinutelySchema = v.object({
  data: v.array(PointPointMinutelyPrecipitationDataSchema),
  summary: v.optional(
    v.pipe(v.string(), v.description('Text summary about upcoming precipitation.\nUnit: summary')),
  ),
})

export type PointPointMinutely = v.InferOutput<typeof PointPointMinutelySchema>

export const PointPointDataSchema = v.object({
  alerts: PointPointAlertsSchema,
  current: v.optional(PointPointCurrentDataSchema),
  daily: v.optional(PointPointDailySchema),
  elevation: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
    ),
  ),
  hourly: v.optional(PointPointHourlySchema),
  lat: v.pipe(
    v.string(),
    v.description(
      'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
    ),
  ),
  lon: v.pipe(
    v.string(),
    v.description(
      'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
    ),
  ),
  minutely: v.optional(PointPointMinutelySchema),
  timezone: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
      ),
    ),
  ),
  units: v.pipe(v.string(), v.description('Unit system (metric, uk, ca or us)')),
})

export type PointPointData = v.InferOutput<typeof PointPointDataSchema>

export const TimeMachinePointDailyStatsPrecipitationDataSchema = v.partial(
  v.object({
    avg: v.pipe(
      v.number(),
      v.description(
        'Long-term average daily precipitation amount.\nUnits: metric = mm/day, us = inches per day, uk = mm/day, ca = mm/day',
      ),
    ),
    probability: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Long-term average precipitation probability.\nUnit: \\%'),
    ),
  }),
)

export type TimeMachinePointDailyStatsPrecipitationData = v.InferOutput<
  typeof TimeMachinePointDailyStatsPrecipitationDataSchema
>

export const TimeMachinePointDailyStatsTemperatureDataSchema = v.partial(
  v.object({
    avg: v.pipe(
      v.number(),
      v.description(
        'Long-term temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
    avg_max: v.pipe(
      v.number(),
      v.description(
        'Long-term daily maximum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
    avg_min: v.pipe(
      v.number(),
      v.description(
        'Long-term daily minimum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
    record_max: v.pipe(
      v.number(),
      v.description('Historical daily maximum.\nUnits: metric = °C, us = °F, uk = °C, ca = °C'),
    ),
    record_min: v.pipe(
      v.number(),
      v.description(
        'Historical daily minimum temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      ),
    ),
  }),
)

export type TimeMachinePointDailyStatsTemperatureData = v.InferOutput<
  typeof TimeMachinePointDailyStatsTemperatureDataSchema
>

export const TimeMachinePointDailyStatsWindDataSchema = v.partial(
  v.object({
    avg_angle: v.pipe(v.number(), v.description('Long-term average wind angle.\nUnit: deg')),
    avg_dir: v.pipe(
      v.file(),
      v.description(
        "Long-term average wind direction in 'N', 'NNE', 'NE', ... 'NNW' format.\nUnit: 16dir",
      ),
    ),
    avg_speed: v.pipe(
      v.number(),
      v.description(
        'Long-term average wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      ),
    ),
    max_gust: v.pipe(
      v.number(),
      v.description(
        'Historical daily maximum wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      ),
    ),
    max_speed: v.pipe(
      v.number(),
      v.description(
        'Historical daily maximum wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      ),
    ),
  }),
)

export type TimeMachinePointDailyStatsWindData = v.InferOutput<
  typeof TimeMachinePointDailyStatsWindDataSchema
>

export const TimeMachinePointDailyStatsDataSchema = v.object({
  precipitation: TimeMachinePointDailyStatsPrecipitationDataSchema,
  temperature: TimeMachinePointDailyStatsTemperatureDataSchema,
  wind: TimeMachinePointDailyStatsWindDataSchema,
})

export type TimeMachinePointDailyStatsData = v.InferOutput<
  typeof TimeMachinePointDailyStatsDataSchema
>

export const TimeMachineTimeMachineCloudCoverDataSchema = v.partial(
  v.object({
    high: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Percentage of sky covered by high clouds.\nUnit: %'),
    ),
    low: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Percentage of sky covered by low clouds.\nUnit: %'),
    ),
    middle: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Percentage of sky covered by middle clouds.\nUnit: %'),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Percentage of sky covered by clouds.\nUnit: %'),
    ),
  }),
)

export type TimeMachineTimeMachineCloudCoverData = v.InferOutput<
  typeof TimeMachineTimeMachineCloudCoverDataSchema
>

export const TimeMachineTimeMachinePrecipitationDataSchema = v.partial(
  v.object({
    total: v.pipe(
      v.number(),
      v.description(
        'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      ),
    ),
    type: v.pipe(
      v.file(),
      v.description(
        'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      ),
    ),
  }),
)

export type TimeMachineTimeMachinePrecipitationData = v.InferOutput<
  typeof TimeMachineTimeMachinePrecipitationDataSchema
>

export const TimeMachineTimeMachineWindDataSchema = v.partial(
  v.object({
    angle: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: deg'),
    ),
    dir: v.pipe(
      v.file(),
      v.description('Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir'),
    ),
    gusts: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h'),
    ),
    speed: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Wind speed 10 metres above the ground.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      ),
    ),
  }),
)

export type TimeMachineTimeMachineWindData = v.InferOutput<
  typeof TimeMachineTimeMachineWindDataSchema
>

export const TimeMachineTimeMachineHourlyDataSchema = v.object({
  cape: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Convective available potential energy.\nUnit: J/kg'),
    ),
  ),
  cloud_cover: TimeMachineTimeMachineCloudCoverDataSchema,
  date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Datetime in YYYY-MM-DDTHH:MM:SS format.'),
      v.metadata({ examples: ['2022-03-30T18:00:00'] }),
    ),
  ),
  dew_point: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  evaporation: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Evaporation of liquid water into water vapor.\nUnit: mm/h'),
    ),
  ),
  feels_like: v.optional(
    v.pipe(
      v.number(),
      v.description('Feels like temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C'),
    ),
  ),
  humidity: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Relative humidity.\nUnit: \\%')),
  ),
  icon: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: N/A',
      ),
    ),
  ),
  irradiance: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Global downward short-wave radiation flux.\nUnit: W/m2'),
    ),
  ),
  ozone: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Total column of ozone.\nUnit: Dobson')),
  ),
  precipitation: TimeMachineTimeMachinePrecipitationDataSchema,
  pressure: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      ),
    ),
  ),
  soil_temperature: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  surface_temperature: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  temperature: v.optional(
    v.pipe(v.number(), v.description('Units: metric = °C, us = °F, uk = °C, ca = °C')),
  ),
  weather: v.optional(
    v.pipe(v.string(), v.description('String identifier of the weather icon, e.g. `light_rain`.')),
  ),
  wind: TimeMachineTimeMachineWindDataSchema,
  wind_chill: v.optional(
    v.pipe(
      v.number(),
      v.description('Windchill temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C'),
    ),
  ),
})

export type TimeMachineTimeMachineHourlyData = v.InferOutput<
  typeof TimeMachineTimeMachineHourlyDataSchema
>

export const TimeMachineTimeMachineSchema = v.object({
  data: v.array(TimeMachineTimeMachineHourlyDataSchema),
  elevation: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
    ),
  ),
  lat: v.pipe(
    v.string(),
    v.description(
      'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
    ),
  ),
  lon: v.pipe(
    v.string(),
    v.description(
      'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
    ),
  ),
  statistics: TimeMachinePointDailyStatsDataSchema,
  timezone: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
      ),
    ),
  ),
  units: v.pipe(v.string(), v.description('Unit system (metric, uk, ca or us)')),
})

export type TimeMachineTimeMachine = v.InferOutput<typeof TimeMachineTimeMachineSchema>

export const UnitsSchema = v.pipe(
  v.picklist(['auto', 'metric', 'us', 'uk', 'ca']),
  v.description('An enumeration.'),
)

export type Units = v.InferOutput<typeof UnitsSchema>

export const APIKeyHeaderSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }

export const getAirQualityHandler = defineHandler({
  query: v.partial(
    v.object({
      place_id: v.pipe(
        v.string(),
        v.description(
          'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
        ),
      ),
      lat: v.pipe(
        v.string(),
        v.description('Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4'),
      ),
      lon: v.pipe(
        v.string(),
        v.description('Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4'),
      ),
      timezone: v.pipe(
        v.string(),
        v.description(
          'Timezone to be used for the date fields. If not specified, local timezone of the forecast location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
        ),
      ),
    }),
  ),
  response: AirQualityPointDataSchema,
})

export const getFindPlacesHandler = defineHandler({
  query: v.object({
    text: v.pipe(v.string(), v.description('Place name or ZIP code')),
    language: v.pipe(
      v.optional(LanguageSchema, 'en'),
      v.description(
        'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
      ),
    ),
    key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
        ),
      ),
    ),
  }),
  response: v.array(FindPlacesModelSchema),
})

export const getFindPlacesPrefixHandler = defineHandler({
  query: v.object({
    text: v.pipe(v.string(), v.description('Place name or ZIP code')),
    language: v.pipe(
      v.optional(LanguageSchema, 'en'),
      v.description(
        'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
      ),
    ),
    key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
        ),
      ),
    ),
  }),
  response: v.array(FindPlacesModelSchema),
})

export const getMapHandler = defineHandler({
  query: v.object({
    tile_x: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The X coordinate of Google Maps tile'),
      ),
    ),
    tile_y: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The Y coordinate of Google Maps tile'),
      ),
    ),
    tile_zoom: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The zoom level of Google Maps tile'),
      ),
    ),
    min_lat: v.optional(
      v.pipe(
        v.string(),
        v.description('Minimal latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.2\n'),
      ),
    ),
    min_lon: v.optional(
      v.pipe(
        v.string(),
        v.description('Minimal longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.2\n'),
      ),
    ),
    max_lat: v.optional(
      v.pipe(
        v.string(),
        v.description('Maximal latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.2.\n'),
      ),
    ),
    max_lon: v.optional(
      v.pipe(
        v.string(),
        v.description('Maximal longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.2\n'),
      ),
    ),
    variable: v.pipe(
      v.string(),
      v.description(
        'Name of the variable for your map. Available values are:\n\n* `temperature`: Temperature 2 metres above ground\n* `feels_like_temperature`: Feels like temperature\n* `clouds`: Percentage of sky covered by clouds\n* `precipitation`: Total precipitation amount accumulated since last hour\n* `wind_speed`: Wind speed 10 metres above the ground\n* `wind_gust`: Wind gust speed\n* `pressure`: Atmospheric pressure at mean sea level\n* `humidity`: Relative humidity\n* `wave_height`: Wave height\n* `wave_period`: Wave period\n* `sea_temperature`: Sea temperature (available only for +-24 hours)\n* `air_quality`: Air quality index\n* `ozone_surface`: Ozone at surface level\n* `ozone_total`: Total column ozone\n* `no2`: Nitrogen dioxide at surface level\n* `pm2.5`: Particulate matter d < 2.5 µm (PM2.5)\n',
      ),
    ),
    datetime: v.pipe(
      v.string(),
      v.description(
        'There are two ways to specify date and time for your map:\n\n1. Datetime in `YYYY-MM-DDTHH:MM` format and `UTC` timezone, e.g. `2021-08-24T12:00`\n2. Offset from current time in `[+-]<minutes|hours|days>` format, e.g. `+10minutes`, `-2hours` or `+1days`\n',
      ),
    ),
    key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
        ),
      ),
    ),
  }),
})

export const getNearestPlaceHandler = defineHandler({
  query: v.object({
    lat: v.pipe(
      v.string(),
      v.description('Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4'),
    ),
    lon: v.pipe(
      v.string(),
      v.description('Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4'),
    ),
    language: v.pipe(
      v.optional(LanguageSchema, 'en'),
      v.description(
        'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
      ),
    ),
    key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
        ),
      ),
    ),
  }),
  response: FindPlacesModelSchema,
})

export const getPointHandler = defineHandler({
  query: v.object({
    place_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
        ),
      ),
    ),
    lat: v.optional(
      v.pipe(
        v.string(),
        v.description('Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4'),
      ),
    ),
    lon: v.optional(
      v.pipe(
        v.string(),
        v.description('Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4'),
      ),
    ),
    sections: v.pipe(
      v.optional(v.string(), 'current,hourly'),
      v.description(
        'Sections to be included in the response. You can specify more section by separating the values with a comma. The available values are:\n\n* ``current``: Current weather situation\n* ``daily``: Forecasts for each whole day, without the daily parts\n* ``daily-parts``: Forecasts for each whole day, morning, afternoon and evening\n    * Important: forecast for the morning, afternoon and evening is available only for the first\n      7 days in the forecast\n* ``hourly``: Forecasts with hourly resolution\n* ``minutely``: Precipitation forecast with 1 minute resolution\n* ``alerts``: The weather alerts\n* ``all``: All sections\n',
      ),
    ),
    timezone: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Timezone to be used for the date fields. If not specified, local timezone of the forecast location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
        ),
      ),
    ),
    language: v.pipe(
      v.optional(LanguageSchema, 'en'),
      v.description(
        'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
      ),
    ),
    units: v.pipe(
      v.optional(UnitsSchema, 'auto'),
      v.description(
        'Unit system to be used. The available values are:\n\n* `auto`: Select the system automatically, based on the forecast location.\n* `metric`: Metric (SI) units (`°C`, `mm/h`, `m/s`, `cm`, `km`, `hPa`).\n* `us`: Imperial units (`°F`, `in/h`, `mph`, `in`, `mi`, `Hg`).\n* `uk`: Same as ``metric``, except that visibility is in `miles` and wind speeds are in `mph`.\n* `ca`: Same as ``metric``, except that wind speeds are in `km/h` and pressure is in `kPa`.\n',
      ),
    ),
    key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
        ),
      ),
    ),
  }),
  response: PointPointDataSchema,
})

export const getTimeMachineHandler = defineHandler({
  query: v.object({
    place_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
        ),
      ),
    ),
    lat: v.optional(
      v.pipe(
        v.string(),
        v.description('Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4'),
      ),
    ),
    lon: v.optional(
      v.pipe(
        v.string(),
        v.description('Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4'),
      ),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The UTC day of the data in the past. Specify in `YYYY-MM-DD` format, e.g. `2021-08-24`.\n',
      ),
    ),
    timezone: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Timezone to be used for the date fields. If not specified, local timezone of the location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
        ),
      ),
    ),
    units: v.pipe(
      v.optional(UnitsSchema, 'auto'),
      v.description(
        'Unit system to be used. The available values are:\n\n* `auto`: Select the system automatically, based on the forecast location.\n* `metric`: Metric (SI) units (`°C`, `mm/h`, `m/s`, `cm`, `km`, `hPa`).\n* `us`: Imperial units (`°F`, `in/h`, `mph`, `in`, `mi`, `Hg`).\n* `uk`: Same as ``metric``, except that visibility is in `miles` and wind speeds are in `mph`.\n* `ca`: Same as ``metric``, except that wind speeds are in `km/h` and pressure is in `kPa`.\n',
      ),
    ),
    key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
        ),
      ),
    ),
  }),
  response: TimeMachineTimeMachineSchema,
})
