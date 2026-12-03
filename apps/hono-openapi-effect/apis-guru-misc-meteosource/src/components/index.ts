import { Effect, Schema } from 'effect'

export const AirQualityPointHourlyDataSchema = Schema.Struct({
  aerosol_550: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total aerosol optical depth at 550 nm.\nUnit: dimensionless',
    }),
  ),
  air_quality: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Air quality index. The following values can appear:\n\n* 1 - Very good\n* 2 - Good\n* 3 - Medium\n* 4 - Poor\n* 5 - Very poor\n* 6 - Extremely poor\n\nUnit: index',
    }),
  ),
  co_surface: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Carbon monoxide at surface level.\nUnit: µg/m3' }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
      jsonSchemaExamples: ['2022-03-30T18:00:00'],
    }),
  ),
  dust_550nm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Dust aerosol optical depth at 550 nm.\nUnit: dimensionless',
    }),
  ),
  dust_mixing_ratio_05: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Dust aerosol (0.55 - 0.9 µm) mixing ratio.\nUnit: kg/kg',
    }),
  ),
  no2_surface: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Nitrogen dioxide at surface level.\nUnit: µg/m3' }),
  ),
  no_surface: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Nitrogen monoxide at surface level.\nUnit: µg/m3' }),
  ),
  ozone_surface: Schema.optionalKey(Schema.Number.annotate({ description: 'Ozone.\nUnit: µg/m3' })),
  ozone_total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total column ozone.\nUnit: Dobson' }),
  ),
  pm10: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Particulate matter d < 10 µm (PM10).\nUnit: µg/m3' }),
  ),
  pm25: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Particulate matter d < 2.5 µm (PM2.5).\nUnit: µg/m3' }),
  ),
  so2_surface: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Sulphur dioxide at surface level.\nUnit: µg/m3' }),
  ),
}).annotate({ identifier: 'AirQuality_PointHourlyData' })

export type AirQualityPointHourlyData = Schema.Schema.Type<typeof AirQualityPointHourlyDataSchema>

export const AirQualityPointDataSchema = Schema.Struct({
  data: Schema.Array(AirQualityPointHourlyDataSchema),
  elevation: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
  }),
  lat: Schema.String.annotate({
    description: 'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
  }),
  lon: Schema.String.annotate({
    description: 'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
  }),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
    }),
  ),
}).annotate({ identifier: 'AirQuality_PointData' })

export type AirQualityPointData = Schema.Schema.Type<typeof AirQualityPointDataSchema>

export const FindPlacesModelSchema = Schema.Struct({
  adm_area1: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('England'))).annotate({
    description: 'first-level administrative area (a US state, for example)',
  }),
  adm_area2: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Greater London')),
  ).annotate({ description: 'second-level administrative area (a US county, for example)' }),
  country: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('United Kingdom')),
  ).annotate({ description: 'name of the country' }),
  lat: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('23.2N'))).annotate({
    description:
      'Latitude of the point, always in the format \\<float><N/S>, for example ``23.5S``',
  }),
  lon: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('15.3E'))).annotate({
    description: 'Longitude of the point, always in format \\<float><E/W>, for example ``23.5W``',
  }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('London'))).annotate({
    description: 'name of the place',
  }),
  place_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('london'))).annotate({
    description: 'unique identifier of the place, which can be used in /point and /map endpoints',
  }),
  timezone: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Europe/London')),
  ).annotate({ description: 'Timezone of the point in tzinfo format.' }),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('settlement'))).annotate({
    description:
      'The character of the place. May be one of the following values:\n\n* administrative areas (states, counties, districts...): ``administrative_area``\n* country: ``country``\n* a different political entity from a country (for example, a dependent teritory): ``political_entity``\n* villages, towns and cities: ``settlement``\n* air industry locations: ``airbase``, ``airfield``, ``heliport``, ``airport``, ``airport_terminal``\n* places related to water: ``bay``, ``channel``, ``fjord``, ``lake``, ``pond``, ``falls``, ``gulf``,\n    ``harbor``, ``reservoir``, ``sea``, ``dam``, ``cape``, ``island``, ``peninsula``\n* places related to mountain areas: ``hill``, ``mountain``, ``peak``, ``valley``, ``volcano``, ``canyon``\n* other places related to nature: ``park``, ``reserve``, ``resort``, ``desert``\n* places based on postcodes: ``postcode``\n        ',
  }),
}).annotate({ identifier: 'FindPlacesModel' })

export type FindPlacesModel = Schema.Schema.Type<typeof FindPlacesModelSchema>

export const GeneralRequestErrorSchema = Schema.Struct({ detail: Schema.String }).annotate({
  identifier: 'GeneralRequestError',
})

export type GeneralRequestError = Schema.Schema.Type<typeof GeneralRequestErrorSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  msg: Schema.String,
  type: Schema.String,
}).annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
}).annotate({ identifier: 'HTTPValidationError' })

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const LanguageSchema = Schema.Literals(['cs', 'en', 'de', 'es', 'fr', 'pl', 'pt'])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'Language' })

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const PointPointAlertsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Point_PointAlerts' })

export type PointPointAlerts = Schema.Schema.Type<typeof PointPointAlertsSchema>

export const PointPointCurrentPrecipitationDataSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Current amount of precipitation.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
    }),
  ),
  type: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: prec_str',
    }),
  ),
}).annotate({ identifier: 'Point_PointCurrentPrecipitationData' })

export type PointPointCurrentPrecipitationData = Schema.Schema.Type<
  typeof PointPointCurrentPrecipitationDataSchema
>

export const PointPointCurrentWindDataSchema = Schema.Struct({
  angle: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
    }),
  ),
  dir: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
    }),
  ),
  gusts: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
    }),
  ),
  speed: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Wind speed 10 metres above the ground.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
    }),
  ),
}).annotate({ identifier: 'Point_PointCurrentWindData' })

export type PointPointCurrentWindData = Schema.Schema.Type<typeof PointPointCurrentWindDataSchema>

export const PointPointCurrentDataSchema = Schema.Struct({
  cloud_cover: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Percentage of sky covered by clouds.\nUnit: \\%' }),
  ),
  dew_point: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current dew point temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  feels_like: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Feels like temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  humidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Relative humidity.\nUnit: \\%' }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String identifier of current weather icon, e.g. `light_rain`.',
    }),
  ),
  icon_num: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Numeric identifier of current weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: weather_ico0_36',
    }),
  ),
  irradiance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Global downward short-wave radiation flux.\nUnit: W/m2',
    }),
  ),
  ozone: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total column of ozone.\nUnit: Dobson' }),
  ),
  precipitation: PointPointCurrentPrecipitationDataSchema,
  pressure: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
    }),
  ),
  summary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short text summary of current weather, e.g. `Light rain`.',
    }),
  ),
  temperature: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Current temperature 2 metres above ground.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  uv_index: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'UV index, values from zero (low risk of harm) to 11+ (extreme risk of harm).\nUnit: uv_index',
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Visibility.\nUnits: metric = km, us = mi, uk = mi, ca = km',
    }),
  ),
  wind: PointPointCurrentWindDataSchema,
  wind_chill: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Windchill temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
}).annotate({ identifier: 'Point_PointCurrentData' })

export type PointPointCurrentData = Schema.Schema.Type<typeof PointPointCurrentDataSchema>

export const PointPointDailyAfternoonCloudCoverDataSchema = Schema.Struct({
  high: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by high clouds. (afternoon avg)\nUnit: \\%',
    }),
  ),
  low: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by low clouds. (afternoon avg)\nUnit: \\%',
    }),
  ),
  middle: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by middle clouds. (afternoon avg)\nUnit: \\%',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by clouds. (afternoon avg)\nUnit: \\%',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyAfternoonCloudCoverData' })

export type PointPointDailyAfternoonCloudCoverData = Schema.Schema.Type<
  typeof PointPointDailyAfternoonCloudCoverDataSchema
>

export const PointPointDailyAfternoonPrecipitationDataSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total precipitation amount accumulated since last hour. (afternoon sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
    }),
  ),
  type: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyAfternoonPrecipitationData' })

export type PointPointDailyAfternoonPrecipitationData = Schema.Schema.Type<
  typeof PointPointDailyAfternoonPrecipitationDataSchema
>

export const PointPointDailyAfternoonProbDataSchema = Schema.Struct({
  freeze: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Probability the temperature drops below 0 °C. (afternoon avg)\nUnit: %',
    }),
  ),
  precipitation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Probability of non-zero precipitation.\nUnit: \\%',
    }),
  ),
  storm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyAfternoonProbData' })

export type PointPointDailyAfternoonProbData = Schema.Schema.Type<
  typeof PointPointDailyAfternoonProbDataSchema
>

export const PointPointDailyAfternoonWindDataSchema = Schema.Struct({
  angle: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Afternoon wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
    }),
  ),
  dir: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Afternoon wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
    }),
  ),
  gusts: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Wind gust speed. (afternoon max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
    }),
  ),
  speed: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' }),
  ),
}).annotate({ identifier: 'Point_PointDailyAfternoonWindData' })

export type PointPointDailyAfternoonWindData = Schema.Schema.Type<
  typeof PointPointDailyAfternoonWindDataSchema
>

export const PointPointDailyAfternoonDataSchema = Schema.Struct({
  cloud_cover: PointPointDailyAfternoonCloudCoverDataSchema,
  dew_point: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  feels_like: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  humidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Relative humidity. (afternoon avg)\nUnit: \\%',
    }),
  ),
  icon: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Afternoon umeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
    }),
  ),
  ozone: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total column of ozone. (afternoon avg)\nUnit: Dobson' }),
  ),
  precipitation: PointPointDailyAfternoonPrecipitationDataSchema,
  pressure: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Atmospheric pressure at mean sea level. (afternoon avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
    }),
  ),
  probability: PointPointDailyAfternoonProbDataSchema,
  snow_depth: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Snow depth. (afternoon avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
    }),
  ),
  soil_temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  surface_temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  temperature: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Temperature 2 metres above ground. (afternoon avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Visibility. (afternoon avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
    }),
  ),
  weather: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Afternoon day string identifier of the weather icon, e.g. `light_rain`.',
    }),
  ),
  wind: PointPointDailyAfternoonWindDataSchema,
  wind_chill: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Temperature 2 metres above ground. (afternoon avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyAfternoonData' })

export type PointPointDailyAfternoonData = Schema.Schema.Type<
  typeof PointPointDailyAfternoonDataSchema
>

export const PointPointDailyAllDayCloudCoverDataSchema = Schema.Struct({
  high: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by high clouds. (allday avg)\nUnit: \\%',
    }),
  ),
  low: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by low clouds. (allday avg)\nUnit: \\%',
    }),
  ),
  middle: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by middle clouds. (allday avg)\nUnit: \\%',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by clouds. (allday avg)\nUnit: \\%',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyAllDayCloudCoverData' })

export type PointPointDailyAllDayCloudCoverData = Schema.Schema.Type<
  typeof PointPointDailyAllDayCloudCoverDataSchema
>

export const PointPointDailyAllDayPrecipitationDataSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total precipitation amount accumulated since last hour. (allday sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
    }),
  ),
  type: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyAllDayPrecipitationData' })

export type PointPointDailyAllDayPrecipitationData = Schema.Schema.Type<
  typeof PointPointDailyAllDayPrecipitationDataSchema
>

export const PointPointDailyAllDayProbDataSchema = Schema.Struct({
  freeze: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Probability the temperature drops below 0 °C. (allday avg)\nUnit: %',
    }),
  ),
  precipitation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Probability of non-zero precipitation.\nUnit: \\%',
    }),
  ),
  storm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyAllDayProbData' })

export type PointPointDailyAllDayProbData = Schema.Schema.Type<
  typeof PointPointDailyAllDayProbDataSchema
>

export const PointPointDailyAllDayWindDataSchema = Schema.Struct({
  angle: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'All day wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
    }),
  ),
  dir: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'All day wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
    }),
  ),
  gusts: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Wind gust speed. (allday max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
    }),
  ),
  speed: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' }),
  ),
}).annotate({ identifier: 'Point_PointDailyAllDayWindData' })

export type PointPointDailyAllDayWindData = Schema.Schema.Type<
  typeof PointPointDailyAllDayWindDataSchema
>

export const PointPointDailyAllDayDataSchema = Schema.Struct({
  cloud_cover: PointPointDailyAllDayCloudCoverDataSchema,
  dew_point: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  dew_point_max: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  dew_point_min: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  feels_like: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  feels_like_max: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  feels_like_min: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  humidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Relative humidity. (allday avg)\nUnit: \\%',
    }),
  ),
  icon: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
    }),
  ),
  ozone: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total column of ozone. (allday avg)\nUnit: Dobson' }),
  ),
  precipitation: PointPointDailyAllDayPrecipitationDataSchema,
  pressure: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Atmospheric pressure at mean sea level. (allday avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
    }),
  ),
  probability: PointPointDailyAllDayProbDataSchema,
  snow_depth: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Snow depth. (allday avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
    }),
  ),
  soil_temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  soil_temperature_max: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  soil_temperature_min: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  surface_temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  surface_temperature_max: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  surface_temperature_min: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  temperature: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Temperature 2 metres above ground. (allday avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  temperature_max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Temperature 2 metres above ground. (allday max)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  temperature_min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Temperature 2 metres above ground. (allday min)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Visibility. (allday avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
    }),
  ),
  weather: Schema.optionalKey(
    Schema.String.annotate({
      description: 'All day string identifier of the weather icon, e.g. `light_rain`.',
    }),
  ),
  wind: PointPointDailyAllDayWindDataSchema,
  wind_chill: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Temperature 2 metres above ground. (allday avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  wind_chill_max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Temperature 2 metres above ground. (allday max)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  wind_chill_min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Temperature 2 metres above ground. (allday min)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyAllDayData' })

export type PointPointDailyAllDayData = Schema.Schema.Type<typeof PointPointDailyAllDayDataSchema>

export const PointPointDailyMoonDataSchema = Schema.Struct({
  always_down: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the moon never rises on given day, false otherwise.',
    }),
  ),
  always_up: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the moon never sets on given day, false otherwise.',
    }),
  ),
  phase: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        "Name of the moon phase, one of 'new_moon', 'first_quarter', 'full_moon', 'last_quarter'.",
    }),
  ),
  rise: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Datetime of the moonrise or null if the moon does not rise on given day.',
      jsonSchemaExamples: ['2022-03-30T18:00:00'],
    }),
  ),
  set: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Datetime of the moonset or null if the moon does not set on given day.',
      jsonSchemaExamples: ['2022-03-30T18:00:00'],
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyMoonData' })

export type PointPointDailyMoonData = Schema.Schema.Type<typeof PointPointDailyMoonDataSchema>

export const PointPointDailySunDataSchema = Schema.Struct({
  always_down: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the sun never rises on given day (polar night), false otherwise.',
    }),
  ),
  always_up: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the sun never sets on given day (polar day), false otherwise.',
    }),
  ),
  rise: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Datetime of the sunrise or null during polar day/night.',
      jsonSchemaExamples: ['2022-03-30T18:00:00'],
    }),
  ),
  set: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Datetime of the sunset or null during polar day/night.',
      jsonSchemaExamples: ['2022-03-30T18:00:00'],
    }),
  ),
}).annotate({ identifier: 'Point_PointDailySunData' })

export type PointPointDailySunData = Schema.Schema.Type<typeof PointPointDailySunDataSchema>

export const PointPointDailyAstroDataSchema = Schema.Struct({
  moon: PointPointDailyMoonDataSchema,
  sun: PointPointDailySunDataSchema,
}).annotate({ identifier: 'Point_PointDailyAstroData' })

export type PointPointDailyAstroData = Schema.Schema.Type<typeof PointPointDailyAstroDataSchema>

export const PointPointDailyEveningCloudCoverDataSchema = Schema.Struct({
  high: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by high clouds. (evening avg)\nUnit: \\%',
    }),
  ),
  low: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by low clouds. (evening avg)\nUnit: \\%',
    }),
  ),
  middle: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by middle clouds. (evening avg)\nUnit: \\%',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by clouds. (evening avg)\nUnit: \\%',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyEveningCloudCoverData' })

export type PointPointDailyEveningCloudCoverData = Schema.Schema.Type<
  typeof PointPointDailyEveningCloudCoverDataSchema
>

export const PointPointDailyEveningPrecipitationDataSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total precipitation amount accumulated since last hour. (evening sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
    }),
  ),
  type: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyEveningPrecipitationData' })

export type PointPointDailyEveningPrecipitationData = Schema.Schema.Type<
  typeof PointPointDailyEveningPrecipitationDataSchema
>

export const PointPointDailyEveningProbDataSchema = Schema.Struct({
  freeze: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Probability the temperature drops below 0 °C. (evening avg)\nUnit: %',
    }),
  ),
  precipitation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Probability of non-zero precipitation.\nUnit: \\%',
    }),
  ),
  storm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyEveningProbData' })

export type PointPointDailyEveningProbData = Schema.Schema.Type<
  typeof PointPointDailyEveningProbDataSchema
>

export const PointPointDailyEveningWindDataSchema = Schema.Struct({
  angle: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Evening wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
    }),
  ),
  dir: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Evening wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
    }),
  ),
  gusts: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Wind gust speed. (evening max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
    }),
  ),
  speed: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' }),
  ),
}).annotate({ identifier: 'Point_PointDailyEveningWindData' })

export type PointPointDailyEveningWindData = Schema.Schema.Type<
  typeof PointPointDailyEveningWindDataSchema
>

export const PointPointDailyEveningDataSchema = Schema.Struct({
  cloud_cover: PointPointDailyEveningCloudCoverDataSchema,
  dew_point: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  feels_like: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  humidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Relative humidity. (evening avg)\nUnit: \\%',
    }),
  ),
  icon: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Evening numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
    }),
  ),
  ozone: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total column of ozone. (evening avg)\nUnit: Dobson' }),
  ),
  precipitation: PointPointDailyEveningPrecipitationDataSchema,
  pressure: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Atmospheric pressure at mean sea level. (evening avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
    }),
  ),
  probability: PointPointDailyEveningProbDataSchema,
  snow_depth: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Snow depth. (evening avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
    }),
  ),
  soil_temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  surface_temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  temperature: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Temperature 2 metres above ground. (evening avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Visibility. (evening avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
    }),
  ),
  weather: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Evening day string identifier of the weather icon, e.g. `light_rain`.',
    }),
  ),
  wind: PointPointDailyEveningWindDataSchema,
  wind_chill: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Temperature 2 metres above ground. (evening avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyEveningData' })

export type PointPointDailyEveningData = Schema.Schema.Type<typeof PointPointDailyEveningDataSchema>

export const PointPointDailyMorningCloudCoverDataSchema = Schema.Struct({
  high: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by high clouds. (morning avg)\nUnit: \\%',
    }),
  ),
  low: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by low clouds. (morning avg)\nUnit: \\%',
    }),
  ),
  middle: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by middle clouds. (morning avg)\nUnit: \\%',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by clouds. (morning avg)\nUnit: \\%',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyMorningCloudCoverData' })

export type PointPointDailyMorningCloudCoverData = Schema.Schema.Type<
  typeof PointPointDailyMorningCloudCoverDataSchema
>

export const PointPointDailyMorningPrecipitationDataSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total precipitation amount accumulated since last hour. (morning sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
    }),
  ),
  type: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyMorningPrecipitationData' })

export type PointPointDailyMorningPrecipitationData = Schema.Schema.Type<
  typeof PointPointDailyMorningPrecipitationDataSchema
>

export const PointPointDailyMorningProbDataSchema = Schema.Struct({
  freeze: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Probability the temperature drops below 0 °C. (morning avg)\nUnit: %',
    }),
  ),
  precipitation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Probability of non-zero precipitation.\nUnit: \\%',
    }),
  ),
  storm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyMorningProbData' })

export type PointPointDailyMorningProbData = Schema.Schema.Type<
  typeof PointPointDailyMorningProbDataSchema
>

export const PointPointDailyMorningWindDataSchema = Schema.Struct({
  angle: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Morning wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
    }),
  ),
  dir: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Morning wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
    }),
  ),
  gusts: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Wind gust speed. (morning max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
    }),
  ),
  speed: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' }),
  ),
}).annotate({ identifier: 'Point_PointDailyMorningWindData' })

export type PointPointDailyMorningWindData = Schema.Schema.Type<
  typeof PointPointDailyMorningWindDataSchema
>

export const PointPointDailyMorningDataSchema = Schema.Struct({
  cloud_cover: PointPointDailyMorningCloudCoverDataSchema,
  dew_point: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  feels_like: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  humidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Relative humidity. (morning avg)\nUnit: \\%',
    }),
  ),
  icon: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Morning numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
    }),
  ),
  ozone: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total column of ozone. (morning avg)\nUnit: Dobson' }),
  ),
  precipitation: PointPointDailyMorningPrecipitationDataSchema,
  pressure: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Atmospheric pressure at mean sea level. (morning avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
    }),
  ),
  probability: PointPointDailyMorningProbDataSchema,
  snow_depth: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Snow depth. (morning avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
    }),
  ),
  soil_temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  surface_temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  temperature: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Temperature 2 metres above ground. (morning avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Visibility. (morning avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
    }),
  ),
  weather: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Morning day string identifier of the weather icon, e.g. `light_rain`.',
    }),
  ),
  wind: PointPointDailyMorningWindDataSchema,
  wind_chill: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Temperature 2 metres above ground. (morning avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyMorningData' })

export type PointPointDailyMorningData = Schema.Schema.Type<typeof PointPointDailyMorningDataSchema>

export const PointPointDailyStatsPrecipitationDataSchema = Schema.Struct({
  avg: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Long-term average daily precipitation amount.\nUnits: metric = mm/day, us = inches per day, uk = mm/day, ca = mm/day',
    }),
  ),
  probability: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Long-term average precipitation probability.\nUnit: \\%',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyStatsPrecipitationData' })

export type PointPointDailyStatsPrecipitationData = Schema.Schema.Type<
  typeof PointPointDailyStatsPrecipitationDataSchema
>

export const PointPointDailyStatsTemperatureDataSchema = Schema.Struct({
  avg: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Long-term temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  avg_max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Long-term daily maximum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  avg_min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Long-term daily minimum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  record_max: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Historical daily maximum.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  record_min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Historical daily minimum temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyStatsTemperatureData' })

export type PointPointDailyStatsTemperatureData = Schema.Schema.Type<
  typeof PointPointDailyStatsTemperatureDataSchema
>

export const PointPointDailyStatsWindDataSchema = Schema.Struct({
  avg_angle: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Long-term average wind angle.\nUnit: deg' }),
  ),
  avg_dir: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        "Long-term average wind direction in 'N', 'NNE', 'NE', ... 'NNW' format.\nUnit: 16dir",
    }),
  ),
  avg_speed: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Long-term average wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
    }),
  ),
  max_gust: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Historical daily maximum wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
    }),
  ),
  max_speed: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Historical daily maximum wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyStatsWindData' })

export type PointPointDailyStatsWindData = Schema.Schema.Type<
  typeof PointPointDailyStatsWindDataSchema
>

export const PointPointDailyStatsDataSchema = Schema.Struct({
  precipitation: PointPointDailyStatsPrecipitationDataSchema,
  temperature: PointPointDailyStatsTemperatureDataSchema,
  wind: PointPointDailyStatsWindDataSchema,
}).annotate({ identifier: 'Point_PointDailyStatsData' })

export type PointPointDailyStatsData = Schema.Schema.Type<typeof PointPointDailyStatsDataSchema>

export const PointPointDailyDataSchema = Schema.Struct({
  afternoon: Schema.optionalKey(PointPointDailyAfternoonDataSchema),
  all_day: PointPointDailyAllDayDataSchema,
  astro: PointPointDailyAstroDataSchema,
  day: Schema.optionalKey(
    Schema.instanceOf(File).annotate({ description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.' }),
  ),
  evening: Schema.optionalKey(PointPointDailyEveningDataSchema),
  icon: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
    }),
  ),
  morning: Schema.optionalKey(PointPointDailyMorningDataSchema),
  predictability: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Weather predictability. Values from 1 (very high predictability) to 5 (very low predictability).\nUnit: 1-5',
    }),
  ),
  statistics: PointPointDailyStatsDataSchema,
  summary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short text summary of the weather, e.g. `Light rain`.',
    }),
  ),
  weather: Schema.optionalKey(
    Schema.String.annotate({
      description: 'All day string identifier of the weather icon, e.g. `light_rain`.',
    }),
  ),
}).annotate({ identifier: 'Point_PointDailyData' })

export type PointPointDailyData = Schema.Schema.Type<typeof PointPointDailyDataSchema>

export const PointPointDailySchema = Schema.Struct({
  data: Schema.Array(PointPointDailyDataSchema),
}).annotate({ identifier: 'Point_PointDaily' })

export type PointPointDaily = Schema.Schema.Type<typeof PointPointDailySchema>

export const PointPointHourlyCloudCoverDataSchema = Schema.Struct({
  high: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Percentage of sky covered by high clouds.\nUnit: \\%' }),
  ),
  low: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Percentage of sky covered by low clouds.\nUnit: \\%' }),
  ),
  middle: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of sky covered by middle clouds.\nUnit: \\%',
    }),
  ),
  total: Schema.optionalKey(Schema.Number.annotate({ description: 'Unit: \\%' })),
}).annotate({ identifier: 'Point_PointHourlyCloudCoverData' })

export type PointPointHourlyCloudCoverData = Schema.Schema.Type<
  typeof PointPointHourlyCloudCoverDataSchema
>

export const PointPointHourlyPrecipitationDataSchema = Schema.Struct({
  convective: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
    }),
  ),
  rainspot: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Precipitation in the surrounding of queried location. The data is 7x7 ASCII art string, queried location being in the center. Character `#` means there is precipitation, `.` means no precipitation. The distance between neighboring cells is 0.25°.\nUnit: rainspot',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
    }),
  ),
  type: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
    }),
  ),
}).annotate({ identifier: 'Point_PointHourlyPrecipitationData' })

export type PointPointHourlyPrecipitationData = Schema.Schema.Type<
  typeof PointPointHourlyPrecipitationDataSchema
>

export const PointPointHourlyProbDataSchema = Schema.Struct({
  freeze: Schema.optionalKey(Schema.Number.annotate({ description: 'Unit: \\%' })),
  precipitation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Probability of non-zero precipitation.\nUnit: \\%',
    }),
  ),
  storm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
    }),
  ),
}).annotate({ identifier: 'Point_PointHourlyProbData' })

export type PointPointHourlyProbData = Schema.Schema.Type<typeof PointPointHourlyProbDataSchema>

export const PointPointHourlyWindDataSchema = Schema.Struct({
  angle: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
    }),
  ),
  dir: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
    }),
  ),
  gusts: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' }),
  ),
  speed: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' }),
  ),
}).annotate({ identifier: 'Point_PointHourlyWindData' })

export type PointPointHourlyWindData = Schema.Schema.Type<typeof PointPointHourlyWindDataSchema>

export const PointPointHourlyDataSchema = Schema.Struct({
  cape: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Convective available potential energy.\nUnit: J/kg' }),
  ),
  cloud_cover: PointPointHourlyCloudCoverDataSchema,
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
      jsonSchemaExamples: ['2022-03-30T18:00:00'],
    }),
  ),
  dew_point: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  evaporation: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Evaporation of liquid water into water vapor.\nUnit: mm/h',
    }),
  ),
  feels_like: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  humidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Relative humidity.\nUnit: \\%' }),
  ),
  icon: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: weather_ico0_36',
    }),
  ),
  irradiance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Global downward short-wave radiation flux.\nUnit: W/m2',
    }),
  ),
  lftx: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Surface lifted index.\nUnit: K' }),
  ),
  ozone: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total column of ozone.\nUnit: Dobson' }),
  ),
  precipitation: PointPointHourlyPrecipitationDataSchema,
  pressure: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
    }),
  ),
  probability: PointPointHourlyProbDataSchema,
  snow_depth: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Snow depth.\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
    }),
  ),
  soil_temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  summary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short text summary of the weather, e.g. `Light rain`.',
    }),
  ),
  sunshine_duration: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Sunshine duration since start of previous hour.\nUnit: s',
    }),
  ),
  surface_temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  uv_index: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'UV index, values from zero (low risk of harm) to 11+ (extreme risk of harm).\nUnit: uv_index',
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Visibility.\nUnits: metric = km, us = mi, uk = mi, ca = km',
    }),
  ),
  weather: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String identifier of the weather icon, e.g. `light_rain`.',
    }),
  ),
  wind: PointPointHourlyWindDataSchema,
  wind_chill: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
}).annotate({ identifier: 'Point_PointHourlyData' })

export type PointPointHourlyData = Schema.Schema.Type<typeof PointPointHourlyDataSchema>

export const PointPointHourlySchema = Schema.Struct({
  data: Schema.Array(PointPointHourlyDataSchema),
}).annotate({ identifier: 'Point_PointHourly' })

export type PointPointHourly = Schema.Schema.Type<typeof PointPointHourlySchema>

export const PointPointMinutelyPrecipitationDataSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
      jsonSchemaExamples: ['2022-03-30T18:00:00'],
    }),
  ),
  precipitation: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Minutely precipitation amount (per hour). For the startup tier, showing one value per 10 minutes.\nFor other tiers, showing one value per each minute.\n\nUnit: mm/h',
    }),
  ),
}).annotate({ identifier: 'Point_PointMinutelyPrecipitationData' })

export type PointPointMinutelyPrecipitationData = Schema.Schema.Type<
  typeof PointPointMinutelyPrecipitationDataSchema
>

export const PointPointMinutelySchema = Schema.Struct({
  data: Schema.Array(PointPointMinutelyPrecipitationDataSchema),
  summary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text summary about upcoming precipitation.\nUnit: summary',
    }),
  ),
}).annotate({ identifier: 'Point_PointMinutely' })

export type PointPointMinutely = Schema.Schema.Type<typeof PointPointMinutelySchema>

export const PointPointDataSchema = Schema.Struct({
  alerts: PointPointAlertsSchema,
  current: Schema.optionalKey(PointPointCurrentDataSchema),
  daily: Schema.optionalKey(PointPointDailySchema),
  elevation: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
  }),
  hourly: Schema.optionalKey(PointPointHourlySchema),
  lat: Schema.String.annotate({
    description: 'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
  }),
  lon: Schema.String.annotate({
    description: 'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
  }),
  minutely: Schema.optionalKey(PointPointMinutelySchema),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
    }),
  ),
  units: Schema.String.annotate({ description: 'Unit system (metric, uk, ca or us)' }),
}).annotate({ identifier: 'Point_PointData' })

export type PointPointData = Schema.Schema.Type<typeof PointPointDataSchema>

export const TimeMachinePointDailyStatsPrecipitationDataSchema = Schema.Struct({
  avg: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Long-term average daily precipitation amount.\nUnits: metric = mm/day, us = inches per day, uk = mm/day, ca = mm/day',
    }),
  ),
  probability: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Long-term average precipitation probability.\nUnit: \\%',
    }),
  ),
}).annotate({ identifier: 'TimeMachine_PointDailyStatsPrecipitationData' })

export type TimeMachinePointDailyStatsPrecipitationData = Schema.Schema.Type<
  typeof TimeMachinePointDailyStatsPrecipitationDataSchema
>

export const TimeMachinePointDailyStatsTemperatureDataSchema = Schema.Struct({
  avg: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Long-term temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  avg_max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Long-term daily maximum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  avg_min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Long-term daily minimum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  record_max: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Historical daily maximum.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  record_min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Historical daily minimum temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
}).annotate({ identifier: 'TimeMachine_PointDailyStatsTemperatureData' })

export type TimeMachinePointDailyStatsTemperatureData = Schema.Schema.Type<
  typeof TimeMachinePointDailyStatsTemperatureDataSchema
>

export const TimeMachinePointDailyStatsWindDataSchema = Schema.Struct({
  avg_angle: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Long-term average wind angle.\nUnit: deg' }),
  ),
  avg_dir: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        "Long-term average wind direction in 'N', 'NNE', 'NE', ... 'NNW' format.\nUnit: 16dir",
    }),
  ),
  avg_speed: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Long-term average wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
    }),
  ),
  max_gust: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Historical daily maximum wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
    }),
  ),
  max_speed: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Historical daily maximum wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
    }),
  ),
}).annotate({ identifier: 'TimeMachine_PointDailyStatsWindData' })

export type TimeMachinePointDailyStatsWindData = Schema.Schema.Type<
  typeof TimeMachinePointDailyStatsWindDataSchema
>

export const TimeMachinePointDailyStatsDataSchema = Schema.Struct({
  precipitation: TimeMachinePointDailyStatsPrecipitationDataSchema,
  temperature: TimeMachinePointDailyStatsTemperatureDataSchema,
  wind: TimeMachinePointDailyStatsWindDataSchema,
}).annotate({ identifier: 'TimeMachine_PointDailyStatsData' })

export type TimeMachinePointDailyStatsData = Schema.Schema.Type<
  typeof TimeMachinePointDailyStatsDataSchema
>

export const TimeMachineTimeMachineCloudCoverDataSchema = Schema.Struct({
  high: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Percentage of sky covered by high clouds.\nUnit: %',
    }),
  ),
  low: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Percentage of sky covered by low clouds.\nUnit: %',
    }),
  ),
  middle: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Percentage of sky covered by middle clouds.\nUnit: %',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Percentage of sky covered by clouds.\nUnit: %',
    }),
  ),
}).annotate({ identifier: 'TimeMachine_TimeMachineCloudCoverData' })

export type TimeMachineTimeMachineCloudCoverData = Schema.Schema.Type<
  typeof TimeMachineTimeMachineCloudCoverDataSchema
>

export const TimeMachineTimeMachinePrecipitationDataSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
    }),
  ),
  type: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
    }),
  ),
}).annotate({ identifier: 'TimeMachine_TimeMachinePrecipitationData' })

export type TimeMachineTimeMachinePrecipitationData = Schema.Schema.Type<
  typeof TimeMachineTimeMachinePrecipitationDataSchema
>

export const TimeMachineTimeMachineWindDataSchema = Schema.Struct({
  angle: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: deg',
    }),
  ),
  dir: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
    }),
  ),
  gusts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
    }),
  ),
  speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Wind speed 10 metres above the ground.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
    }),
  ),
}).annotate({ identifier: 'TimeMachine_TimeMachineWindData' })

export type TimeMachineTimeMachineWindData = Schema.Schema.Type<
  typeof TimeMachineTimeMachineWindDataSchema
>

export const TimeMachineTimeMachineHourlyDataSchema = Schema.Struct({
  cape: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Convective available potential energy.\nUnit: J/kg',
    }),
  ),
  cloud_cover: TimeMachineTimeMachineCloudCoverDataSchema,
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
      jsonSchemaExamples: ['2022-03-30T18:00:00'],
    }),
  ),
  dew_point: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  evaporation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Evaporation of liquid water into water vapor.\nUnit: mm/h',
    }),
  ),
  feels_like: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Feels like temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
  humidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Relative humidity.\nUnit: \\%' }),
  ),
  icon: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: N/A',
    }),
  ),
  irradiance: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Global downward short-wave radiation flux.\nUnit: W/m2',
    }),
  ),
  ozone: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total column of ozone.\nUnit: Dobson',
    }),
  ),
  precipitation: TimeMachineTimeMachinePrecipitationDataSchema,
  pressure: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
    }),
  ),
  soil_temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  surface_temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
  ),
  weather: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String identifier of the weather icon, e.g. `light_rain`.',
    }),
  ),
  wind: TimeMachineTimeMachineWindDataSchema,
  wind_chill: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Windchill temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
    }),
  ),
}).annotate({ identifier: 'TimeMachine_TimeMachineHourlyData' })

export type TimeMachineTimeMachineHourlyData = Schema.Schema.Type<
  typeof TimeMachineTimeMachineHourlyDataSchema
>

export const TimeMachineTimeMachineSchema = Schema.Struct({
  data: Schema.Array(TimeMachineTimeMachineHourlyDataSchema),
  elevation: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
  }),
  lat: Schema.String.annotate({
    description: 'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
  }),
  lon: Schema.String.annotate({
    description: 'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
  }),
  statistics: TimeMachinePointDailyStatsDataSchema,
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
    }),
  ),
  units: Schema.String.annotate({ description: 'Unit system (metric, uk, ca or us)' }),
}).annotate({ identifier: 'TimeMachine_TimeMachine' })

export type TimeMachineTimeMachine = Schema.Schema.Type<typeof TimeMachineTimeMachineSchema>

export const UnitsSchema = Schema.Literals(['auto', 'metric', 'us', 'uk', 'ca'])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'Units' })

export type Units = Schema.Schema.Type<typeof UnitsSchema>

export const APIKeyHeaderSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
