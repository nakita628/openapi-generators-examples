import * as z from 'zod'

export const AirQualityPointHourlyDataSchema = z
  .object({
    aerosol_550: z
      .number()
      .meta({ description: 'Total aerosol optical depth at 550 nm.\nUnit: dimensionless' })
      .exactOptional(),
    air_quality: z
      .number()
      .meta({
        description:
          'Air quality index. The following values can appear:\n\n* 1 - Very good\n* 2 - Good\n* 3 - Medium\n* 4 - Poor\n* 5 - Very poor\n* 6 - Extremely poor\n\nUnit: index',
      })
      .exactOptional(),
    co_surface: z
      .number()
      .meta({ description: 'Carbon monoxide at surface level.\nUnit: µg/m3' })
      .exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
        examples: ['2022-03-30T18:00:00'],
      })
      .exactOptional(),
    dust_550nm: z
      .number()
      .meta({ description: 'Dust aerosol optical depth at 550 nm.\nUnit: dimensionless' })
      .exactOptional(),
    dust_mixing_ratio_05: z
      .number()
      .meta({ description: 'Dust aerosol (0.55 - 0.9 µm) mixing ratio.\nUnit: kg/kg' })
      .exactOptional(),
    no2_surface: z
      .number()
      .meta({ description: 'Nitrogen dioxide at surface level.\nUnit: µg/m3' })
      .exactOptional(),
    no_surface: z
      .number()
      .meta({ description: 'Nitrogen monoxide at surface level.\nUnit: µg/m3' })
      .exactOptional(),
    ozone_surface: z.number().meta({ description: 'Ozone.\nUnit: µg/m3' }).exactOptional(),
    ozone_total: z
      .number()
      .meta({ description: 'Total column ozone.\nUnit: Dobson' })
      .exactOptional(),
    pm10: z
      .number()
      .meta({ description: 'Particulate matter d < 10 µm (PM10).\nUnit: µg/m3' })
      .exactOptional(),
    pm25: z
      .number()
      .meta({ description: 'Particulate matter d < 2.5 µm (PM2.5).\nUnit: µg/m3' })
      .exactOptional(),
    so2_surface: z
      .number()
      .meta({ description: 'Sulphur dioxide at surface level.\nUnit: µg/m3' })
      .exactOptional(),
  })
  .meta({ ref: 'AirQuality_PointHourlyData' })

export type AirQualityPointHourlyData = z.infer<typeof AirQualityPointHourlyDataSchema>

export const AirQualityPointDataSchema = z
  .object({
    data: z.array(AirQualityPointHourlyDataSchema),
    elevation: z
      .int()
      .meta({
        description:
          "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
      }),
    lat: z
      .string()
      .meta({
        description:
          'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
      }),
    lon: z
      .string()
      .meta({
        description:
          'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
      }),
    timezone: z
      .string()
      .meta({
        description:
          "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'AirQuality_PointData' })

export type AirQualityPointData = z.infer<typeof AirQualityPointDataSchema>

export const FindPlacesModelSchema = z
  .object({
    adm_area1: z
      .string()
      .default('England')
      .meta({ description: 'first-level administrative area (a US state, for example)' })
      .exactOptional(),
    adm_area2: z
      .string()
      .default('Greater London')
      .meta({ description: 'second-level administrative area (a US county, for example)' })
      .exactOptional(),
    country: z
      .string()
      .default('United Kingdom')
      .meta({ description: 'name of the country' })
      .exactOptional(),
    lat: z
      .string()
      .default('23.2N')
      .meta({
        description:
          'Latitude of the point, always in the format \\<float><N/S>, for example ``23.5S``',
      })
      .exactOptional(),
    lon: z
      .string()
      .default('15.3E')
      .meta({
        description:
          'Longitude of the point, always in format \\<float><E/W>, for example ``23.5W``',
      })
      .exactOptional(),
    name: z.string().default('London').meta({ description: 'name of the place' }).exactOptional(),
    place_id: z
      .string()
      .default('london')
      .meta({
        description:
          'unique identifier of the place, which can be used in /point and /map endpoints',
      })
      .exactOptional(),
    timezone: z
      .string()
      .default('Europe/London')
      .meta({ description: 'Timezone of the point in tzinfo format.' })
      .exactOptional(),
    type: z
      .string()
      .default('settlement')
      .meta({
        description:
          'The character of the place. May be one of the following values:\n\n* administrative areas (states, counties, districts...): ``administrative_area``\n* country: ``country``\n* a different political entity from a country (for example, a dependent teritory): ``political_entity``\n* villages, towns and cities: ``settlement``\n* air industry locations: ``airbase``, ``airfield``, ``heliport``, ``airport``, ``airport_terminal``\n* places related to water: ``bay``, ``channel``, ``fjord``, ``lake``, ``pond``, ``falls``, ``gulf``,\n    ``harbor``, ``reservoir``, ``sea``, ``dam``, ``cape``, ``island``, ``peninsula``\n* places related to mountain areas: ``hill``, ``mountain``, ``peak``, ``valley``, ``volcano``, ``canyon``\n* other places related to nature: ``park``, ``reserve``, ``resort``, ``desert``\n* places based on postcodes: ``postcode``\n        ',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FindPlacesModel' })

export type FindPlacesModel = z.infer<typeof FindPlacesModelSchema>

export const GeneralRequestErrorSchema = z
  .object({ detail: z.string() })
  .meta({ ref: 'GeneralRequestError' })

export type GeneralRequestError = z.infer<typeof GeneralRequestErrorSchema>

export const ValidationErrorSchema = z
  .object({ loc: z.array(z.union([z.string(), z.int()])), msg: z.string(), type: z.string() })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z
  .object({ detail: z.array(ValidationErrorSchema).exactOptional() })
  .meta({ ref: 'HTTPValidationError' })

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const LanguageSchema = z
  .enum(['cs', 'en', 'de', 'es', 'fr', 'pl', 'pt'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'Language' })

export type Language = z.infer<typeof LanguageSchema>

export const PointPointAlertsSchema = z
  .object({ data: z.string().exactOptional() })
  .meta({ ref: 'Point_PointAlerts' })

export type PointPointAlerts = z.infer<typeof PointPointAlertsSchema>

export const PointPointCurrentPrecipitationDataSchema = z
  .object({
    total: z
      .number()
      .meta({
        description:
          'Current amount of precipitation.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      })
      .exactOptional(),
    type: z
      .file()
      .meta({
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: prec_str',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointCurrentPrecipitationData' })

export type PointPointCurrentPrecipitationData = z.infer<
  typeof PointPointCurrentPrecipitationDataSchema
>

export const PointPointCurrentWindDataSchema = z
  .object({
    angle: z
      .number()
      .meta({
        description:
          'Wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      })
      .exactOptional(),
    dir: z
      .file()
      .meta({ description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir' })
      .exactOptional(),
    gusts: z
      .number()
      .meta({ description: 'Wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h' })
      .exactOptional(),
    speed: z
      .number()
      .meta({
        description:
          'Wind speed 10 metres above the ground.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointCurrentWindData' })

export type PointPointCurrentWindData = z.infer<typeof PointPointCurrentWindDataSchema>

export const PointPointCurrentDataSchema = z
  .object({
    cloud_cover: z
      .number()
      .meta({ description: 'Percentage of sky covered by clouds.\nUnit: \\%' })
      .exactOptional(),
    dew_point: z
      .number()
      .meta({
        description:
          'Current dew point temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    feels_like: z
      .number()
      .meta({
        description: 'Feels like temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    humidity: z.int().meta({ description: 'Relative humidity.\nUnit: \\%' }).exactOptional(),
    icon: z
      .string()
      .meta({ description: 'String identifier of current weather icon, e.g. `light_rain`.' })
      .exactOptional(),
    icon_num: z
      .int()
      .meta({
        description:
          'Numeric identifier of current weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: weather_ico0_36',
      })
      .exactOptional(),
    irradiance: z
      .number()
      .meta({ description: 'Global downward short-wave radiation flux.\nUnit: W/m2' })
      .exactOptional(),
    ozone: z.number().meta({ description: 'Total column of ozone.\nUnit: Dobson' }).exactOptional(),
    precipitation: PointPointCurrentPrecipitationDataSchema,
    pressure: z
      .number()
      .meta({
        description:
          'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      })
      .exactOptional(),
    summary: z
      .string()
      .meta({ description: 'Short text summary of current weather, e.g. `Light rain`.' })
      .exactOptional(),
    temperature: z
      .number()
      .meta({
        description:
          'Current temperature 2 metres above ground.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    uv_index: z
      .number()
      .meta({
        description:
          'UV index, values from zero (low risk of harm) to 11+ (extreme risk of harm).\nUnit: uv_index',
      })
      .exactOptional(),
    visibility: z
      .number()
      .meta({ description: 'Visibility.\nUnits: metric = km, us = mi, uk = mi, ca = km' })
      .exactOptional(),
    wind: PointPointCurrentWindDataSchema,
    wind_chill: z
      .number()
      .meta({
        description: 'Windchill temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointCurrentData' })

export type PointPointCurrentData = z.infer<typeof PointPointCurrentDataSchema>

export const PointPointDailyAfternoonCloudCoverDataSchema = z
  .object({
    high: z
      .number()
      .meta({ description: 'Percentage of sky covered by high clouds. (afternoon avg)\nUnit: \\%' })
      .exactOptional(),
    low: z
      .number()
      .meta({ description: 'Percentage of sky covered by low clouds. (afternoon avg)\nUnit: \\%' })
      .exactOptional(),
    middle: z
      .number()
      .meta({
        description: 'Percentage of sky covered by middle clouds. (afternoon avg)\nUnit: \\%',
      })
      .exactOptional(),
    total: z
      .number()
      .meta({ description: 'Percentage of sky covered by clouds. (afternoon avg)\nUnit: \\%' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyAfternoonCloudCoverData' })

export type PointPointDailyAfternoonCloudCoverData = z.infer<
  typeof PointPointDailyAfternoonCloudCoverDataSchema
>

export const PointPointDailyAfternoonPrecipitationDataSchema = z
  .object({
    total: z
      .number()
      .meta({
        description:
          'Total precipitation amount accumulated since last hour. (afternoon sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      })
      .exactOptional(),
    type: z
      .file()
      .meta({
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyAfternoonPrecipitationData' })

export type PointPointDailyAfternoonPrecipitationData = z.infer<
  typeof PointPointDailyAfternoonPrecipitationDataSchema
>

export const PointPointDailyAfternoonProbDataSchema = z
  .object({
    freeze: z
      .number()
      .meta({
        description: 'Probability the temperature drops below 0 °C. (afternoon avg)\nUnit: %',
      })
      .exactOptional(),
    precipitation: z
      .int()
      .meta({ description: 'Probability of non-zero precipitation.\nUnit: \\%' })
      .exactOptional(),
    storm: z
      .number()
      .meta({ description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyAfternoonProbData' })

export type PointPointDailyAfternoonProbData = z.infer<
  typeof PointPointDailyAfternoonProbDataSchema
>

export const PointPointDailyAfternoonWindDataSchema = z
  .object({
    angle: z
      .number()
      .meta({
        description:
          'Afternoon wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      })
      .exactOptional(),
    dir: z
      .file()
      .meta({
        description:
          'Afternoon wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      })
      .exactOptional(),
    gusts: z
      .number()
      .meta({
        description:
          'Wind gust speed. (afternoon max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      })
      .exactOptional(),
    speed: z
      .number()
      .meta({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyAfternoonWindData' })

export type PointPointDailyAfternoonWindData = z.infer<
  typeof PointPointDailyAfternoonWindDataSchema
>

export const PointPointDailyAfternoonDataSchema = z
  .object({
    cloud_cover: PointPointDailyAfternoonCloudCoverDataSchema,
    dew_point: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    feels_like: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    humidity: z
      .int()
      .meta({ description: 'Relative humidity. (afternoon avg)\nUnit: \\%' })
      .exactOptional(),
    icon: z
      .int()
      .meta({
        description:
          'Afternoon umeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      })
      .exactOptional(),
    ozone: z
      .number()
      .meta({ description: 'Total column of ozone. (afternoon avg)\nUnit: Dobson' })
      .exactOptional(),
    precipitation: PointPointDailyAfternoonPrecipitationDataSchema,
    pressure: z
      .number()
      .meta({
        description:
          'Atmospheric pressure at mean sea level. (afternoon avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      })
      .exactOptional(),
    probability: PointPointDailyAfternoonProbDataSchema,
    snow_depth: z
      .number()
      .meta({
        description: 'Snow depth. (afternoon avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
      })
      .exactOptional(),
    soil_temperature: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    surface_temperature: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    temperature: z
      .number()
      .meta({
        description:
          'Temperature 2 metres above ground. (afternoon avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    visibility: z
      .number()
      .meta({
        description: 'Visibility. (afternoon avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
      })
      .exactOptional(),
    weather: z
      .string()
      .meta({
        description: 'Afternoon day string identifier of the weather icon, e.g. `light_rain`.',
      })
      .exactOptional(),
    wind: PointPointDailyAfternoonWindDataSchema,
    wind_chill: z
      .number()
      .meta({
        description:
          'Temperature 2 metres above ground. (afternoon avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyAfternoonData' })

export type PointPointDailyAfternoonData = z.infer<typeof PointPointDailyAfternoonDataSchema>

export const PointPointDailyAllDayCloudCoverDataSchema = z
  .object({
    high: z
      .number()
      .meta({ description: 'Percentage of sky covered by high clouds. (allday avg)\nUnit: \\%' })
      .exactOptional(),
    low: z
      .number()
      .meta({ description: 'Percentage of sky covered by low clouds. (allday avg)\nUnit: \\%' })
      .exactOptional(),
    middle: z
      .number()
      .meta({ description: 'Percentage of sky covered by middle clouds. (allday avg)\nUnit: \\%' })
      .exactOptional(),
    total: z
      .number()
      .meta({ description: 'Percentage of sky covered by clouds. (allday avg)\nUnit: \\%' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyAllDayCloudCoverData' })

export type PointPointDailyAllDayCloudCoverData = z.infer<
  typeof PointPointDailyAllDayCloudCoverDataSchema
>

export const PointPointDailyAllDayPrecipitationDataSchema = z
  .object({
    total: z
      .number()
      .meta({
        description:
          'Total precipitation amount accumulated since last hour. (allday sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      })
      .exactOptional(),
    type: z
      .file()
      .meta({
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyAllDayPrecipitationData' })

export type PointPointDailyAllDayPrecipitationData = z.infer<
  typeof PointPointDailyAllDayPrecipitationDataSchema
>

export const PointPointDailyAllDayProbDataSchema = z
  .object({
    freeze: z
      .number()
      .meta({ description: 'Probability the temperature drops below 0 °C. (allday avg)\nUnit: %' })
      .exactOptional(),
    precipitation: z
      .int()
      .meta({ description: 'Probability of non-zero precipitation.\nUnit: \\%' })
      .exactOptional(),
    storm: z
      .number()
      .meta({ description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyAllDayProbData' })

export type PointPointDailyAllDayProbData = z.infer<typeof PointPointDailyAllDayProbDataSchema>

export const PointPointDailyAllDayWindDataSchema = z
  .object({
    angle: z
      .number()
      .meta({
        description:
          'All day wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      })
      .exactOptional(),
    dir: z
      .file()
      .meta({
        description: 'All day wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      })
      .exactOptional(),
    gusts: z
      .number()
      .meta({
        description:
          'Wind gust speed. (allday max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      })
      .exactOptional(),
    speed: z
      .number()
      .meta({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyAllDayWindData' })

export type PointPointDailyAllDayWindData = z.infer<typeof PointPointDailyAllDayWindDataSchema>

export const PointPointDailyAllDayDataSchema = z
  .object({
    cloud_cover: PointPointDailyAllDayCloudCoverDataSchema,
    dew_point: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    dew_point_max: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    dew_point_min: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    feels_like: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    feels_like_max: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    feels_like_min: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    humidity: z
      .int()
      .meta({ description: 'Relative humidity. (allday avg)\nUnit: \\%' })
      .exactOptional(),
    icon: z
      .int()
      .meta({
        description:
          'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      })
      .exactOptional(),
    ozone: z
      .number()
      .meta({ description: 'Total column of ozone. (allday avg)\nUnit: Dobson' })
      .exactOptional(),
    precipitation: PointPointDailyAllDayPrecipitationDataSchema,
    pressure: z
      .number()
      .meta({
        description:
          'Atmospheric pressure at mean sea level. (allday avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      })
      .exactOptional(),
    probability: PointPointDailyAllDayProbDataSchema,
    snow_depth: z
      .number()
      .meta({
        description: 'Snow depth. (allday avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
      })
      .exactOptional(),
    soil_temperature: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    soil_temperature_max: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    soil_temperature_min: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    surface_temperature: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    surface_temperature_max: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    surface_temperature_min: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    temperature: z
      .number()
      .meta({
        description:
          'Temperature 2 metres above ground. (allday avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    temperature_max: z
      .number()
      .meta({
        description:
          'Temperature 2 metres above ground. (allday max)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    temperature_min: z
      .number()
      .meta({
        description:
          'Temperature 2 metres above ground. (allday min)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    visibility: z
      .number()
      .meta({
        description: 'Visibility. (allday avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
      })
      .exactOptional(),
    weather: z
      .string()
      .meta({ description: 'All day string identifier of the weather icon, e.g. `light_rain`.' })
      .exactOptional(),
    wind: PointPointDailyAllDayWindDataSchema,
    wind_chill: z
      .number()
      .meta({
        description:
          'Temperature 2 metres above ground. (allday avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    wind_chill_max: z
      .number()
      .meta({
        description:
          'Temperature 2 metres above ground. (allday max)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    wind_chill_min: z
      .number()
      .meta({
        description:
          'Temperature 2 metres above ground. (allday min)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyAllDayData' })

export type PointPointDailyAllDayData = z.infer<typeof PointPointDailyAllDayDataSchema>

export const PointPointDailyMoonDataSchema = z
  .object({
    always_down: z
      .boolean()
      .meta({ description: 'True if the moon never rises on given day, false otherwise.' })
      .exactOptional(),
    always_up: z
      .boolean()
      .meta({ description: 'True if the moon never sets on given day, false otherwise.' })
      .exactOptional(),
    phase: z
      .file()
      .meta({
        description:
          "Name of the moon phase, one of 'new_moon', 'first_quarter', 'full_moon', 'last_quarter'.",
      })
      .exactOptional(),
    rise: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Datetime of the moonrise or null if the moon does not rise on given day.',
        examples: ['2022-03-30T18:00:00'],
      })
      .exactOptional(),
    set: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Datetime of the moonset or null if the moon does not set on given day.',
        examples: ['2022-03-30T18:00:00'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyMoonData' })

export type PointPointDailyMoonData = z.infer<typeof PointPointDailyMoonDataSchema>

export const PointPointDailySunDataSchema = z
  .object({
    always_down: z
      .boolean()
      .meta({
        description: 'True if the sun never rises on given day (polar night), false otherwise.',
      })
      .exactOptional(),
    always_up: z
      .boolean()
      .meta({
        description: 'True if the sun never sets on given day (polar day), false otherwise.',
      })
      .exactOptional(),
    rise: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Datetime of the sunrise or null during polar day/night.',
        examples: ['2022-03-30T18:00:00'],
      })
      .exactOptional(),
    set: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Datetime of the sunset or null during polar day/night.',
        examples: ['2022-03-30T18:00:00'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailySunData' })

export type PointPointDailySunData = z.infer<typeof PointPointDailySunDataSchema>

export const PointPointDailyAstroDataSchema = z
  .object({ moon: PointPointDailyMoonDataSchema, sun: PointPointDailySunDataSchema })
  .meta({ ref: 'Point_PointDailyAstroData' })

export type PointPointDailyAstroData = z.infer<typeof PointPointDailyAstroDataSchema>

export const PointPointDailyEveningCloudCoverDataSchema = z
  .object({
    high: z
      .number()
      .meta({ description: 'Percentage of sky covered by high clouds. (evening avg)\nUnit: \\%' })
      .exactOptional(),
    low: z
      .number()
      .meta({ description: 'Percentage of sky covered by low clouds. (evening avg)\nUnit: \\%' })
      .exactOptional(),
    middle: z
      .number()
      .meta({ description: 'Percentage of sky covered by middle clouds. (evening avg)\nUnit: \\%' })
      .exactOptional(),
    total: z
      .number()
      .meta({ description: 'Percentage of sky covered by clouds. (evening avg)\nUnit: \\%' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyEveningCloudCoverData' })

export type PointPointDailyEveningCloudCoverData = z.infer<
  typeof PointPointDailyEveningCloudCoverDataSchema
>

export const PointPointDailyEveningPrecipitationDataSchema = z
  .object({
    total: z
      .number()
      .meta({
        description:
          'Total precipitation amount accumulated since last hour. (evening sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      })
      .exactOptional(),
    type: z
      .file()
      .meta({
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyEveningPrecipitationData' })

export type PointPointDailyEveningPrecipitationData = z.infer<
  typeof PointPointDailyEveningPrecipitationDataSchema
>

export const PointPointDailyEveningProbDataSchema = z
  .object({
    freeze: z
      .number()
      .meta({ description: 'Probability the temperature drops below 0 °C. (evening avg)\nUnit: %' })
      .exactOptional(),
    precipitation: z
      .int()
      .meta({ description: 'Probability of non-zero precipitation.\nUnit: \\%' })
      .exactOptional(),
    storm: z
      .number()
      .meta({ description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyEveningProbData' })

export type PointPointDailyEveningProbData = z.infer<typeof PointPointDailyEveningProbDataSchema>

export const PointPointDailyEveningWindDataSchema = z
  .object({
    angle: z
      .number()
      .meta({
        description:
          'Evening wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      })
      .exactOptional(),
    dir: z
      .file()
      .meta({
        description: 'Evening wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      })
      .exactOptional(),
    gusts: z
      .number()
      .meta({
        description:
          'Wind gust speed. (evening max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      })
      .exactOptional(),
    speed: z
      .number()
      .meta({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyEveningWindData' })

export type PointPointDailyEveningWindData = z.infer<typeof PointPointDailyEveningWindDataSchema>

export const PointPointDailyEveningDataSchema = z
  .object({
    cloud_cover: PointPointDailyEveningCloudCoverDataSchema,
    dew_point: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    feels_like: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    humidity: z
      .int()
      .meta({ description: 'Relative humidity. (evening avg)\nUnit: \\%' })
      .exactOptional(),
    icon: z
      .int()
      .meta({
        description:
          'Evening numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      })
      .exactOptional(),
    ozone: z
      .number()
      .meta({ description: 'Total column of ozone. (evening avg)\nUnit: Dobson' })
      .exactOptional(),
    precipitation: PointPointDailyEveningPrecipitationDataSchema,
    pressure: z
      .number()
      .meta({
        description:
          'Atmospheric pressure at mean sea level. (evening avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      })
      .exactOptional(),
    probability: PointPointDailyEveningProbDataSchema,
    snow_depth: z
      .number()
      .meta({
        description: 'Snow depth. (evening avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
      })
      .exactOptional(),
    soil_temperature: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    surface_temperature: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    temperature: z
      .number()
      .meta({
        description:
          'Temperature 2 metres above ground. (evening avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    visibility: z
      .number()
      .meta({
        description: 'Visibility. (evening avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
      })
      .exactOptional(),
    weather: z
      .string()
      .meta({
        description: 'Evening day string identifier of the weather icon, e.g. `light_rain`.',
      })
      .exactOptional(),
    wind: PointPointDailyEveningWindDataSchema,
    wind_chill: z
      .number()
      .meta({
        description:
          'Temperature 2 metres above ground. (evening avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyEveningData' })

export type PointPointDailyEveningData = z.infer<typeof PointPointDailyEveningDataSchema>

export const PointPointDailyMorningCloudCoverDataSchema = z
  .object({
    high: z
      .number()
      .meta({ description: 'Percentage of sky covered by high clouds. (morning avg)\nUnit: \\%' })
      .exactOptional(),
    low: z
      .number()
      .meta({ description: 'Percentage of sky covered by low clouds. (morning avg)\nUnit: \\%' })
      .exactOptional(),
    middle: z
      .number()
      .meta({ description: 'Percentage of sky covered by middle clouds. (morning avg)\nUnit: \\%' })
      .exactOptional(),
    total: z
      .number()
      .meta({ description: 'Percentage of sky covered by clouds. (morning avg)\nUnit: \\%' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyMorningCloudCoverData' })

export type PointPointDailyMorningCloudCoverData = z.infer<
  typeof PointPointDailyMorningCloudCoverDataSchema
>

export const PointPointDailyMorningPrecipitationDataSchema = z
  .object({
    total: z
      .number()
      .meta({
        description:
          'Total precipitation amount accumulated since last hour. (morning sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      })
      .exactOptional(),
    type: z
      .file()
      .meta({
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyMorningPrecipitationData' })

export type PointPointDailyMorningPrecipitationData = z.infer<
  typeof PointPointDailyMorningPrecipitationDataSchema
>

export const PointPointDailyMorningProbDataSchema = z
  .object({
    freeze: z
      .number()
      .meta({ description: 'Probability the temperature drops below 0 °C. (morning avg)\nUnit: %' })
      .exactOptional(),
    precipitation: z
      .int()
      .meta({ description: 'Probability of non-zero precipitation.\nUnit: \\%' })
      .exactOptional(),
    storm: z
      .number()
      .meta({ description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyMorningProbData' })

export type PointPointDailyMorningProbData = z.infer<typeof PointPointDailyMorningProbDataSchema>

export const PointPointDailyMorningWindDataSchema = z
  .object({
    angle: z
      .number()
      .meta({
        description:
          'Morning wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      })
      .exactOptional(),
    dir: z
      .file()
      .meta({
        description: 'Morning wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      })
      .exactOptional(),
    gusts: z
      .number()
      .meta({
        description:
          'Wind gust speed. (morning max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      })
      .exactOptional(),
    speed: z
      .number()
      .meta({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyMorningWindData' })

export type PointPointDailyMorningWindData = z.infer<typeof PointPointDailyMorningWindDataSchema>

export const PointPointDailyMorningDataSchema = z
  .object({
    cloud_cover: PointPointDailyMorningCloudCoverDataSchema,
    dew_point: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    feels_like: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    humidity: z
      .int()
      .meta({ description: 'Relative humidity. (morning avg)\nUnit: \\%' })
      .exactOptional(),
    icon: z
      .int()
      .meta({
        description:
          'Morning numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      })
      .exactOptional(),
    ozone: z
      .number()
      .meta({ description: 'Total column of ozone. (morning avg)\nUnit: Dobson' })
      .exactOptional(),
    precipitation: PointPointDailyMorningPrecipitationDataSchema,
    pressure: z
      .number()
      .meta({
        description:
          'Atmospheric pressure at mean sea level. (morning avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      })
      .exactOptional(),
    probability: PointPointDailyMorningProbDataSchema,
    snow_depth: z
      .number()
      .meta({
        description: 'Snow depth. (morning avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
      })
      .exactOptional(),
    soil_temperature: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    surface_temperature: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    temperature: z
      .number()
      .meta({
        description:
          'Temperature 2 metres above ground. (morning avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    visibility: z
      .number()
      .meta({
        description: 'Visibility. (morning avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
      })
      .exactOptional(),
    weather: z
      .string()
      .meta({
        description: 'Morning day string identifier of the weather icon, e.g. `light_rain`.',
      })
      .exactOptional(),
    wind: PointPointDailyMorningWindDataSchema,
    wind_chill: z
      .number()
      .meta({
        description:
          'Temperature 2 metres above ground. (morning avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyMorningData' })

export type PointPointDailyMorningData = z.infer<typeof PointPointDailyMorningDataSchema>

export const PointPointDailyStatsPrecipitationDataSchema = z
  .object({
    avg: z
      .number()
      .meta({
        description:
          'Long-term average daily precipitation amount.\nUnits: metric = mm/day, us = inches per day, uk = mm/day, ca = mm/day',
      })
      .exactOptional(),
    probability: z
      .int()
      .meta({ description: 'Long-term average precipitation probability.\nUnit: \\%' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyStatsPrecipitationData' })

export type PointPointDailyStatsPrecipitationData = z.infer<
  typeof PointPointDailyStatsPrecipitationDataSchema
>

export const PointPointDailyStatsTemperatureDataSchema = z
  .object({
    avg: z
      .number()
      .meta({
        description:
          'Long-term temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    avg_max: z
      .number()
      .meta({
        description:
          'Long-term daily maximum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    avg_min: z
      .number()
      .meta({
        description:
          'Long-term daily minimum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    record_max: z
      .number()
      .meta({
        description: 'Historical daily maximum.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    record_min: z
      .number()
      .meta({
        description:
          'Historical daily minimum temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyStatsTemperatureData' })

export type PointPointDailyStatsTemperatureData = z.infer<
  typeof PointPointDailyStatsTemperatureDataSchema
>

export const PointPointDailyStatsWindDataSchema = z
  .object({
    avg_angle: z
      .number()
      .meta({ description: 'Long-term average wind angle.\nUnit: deg' })
      .exactOptional(),
    avg_dir: z
      .file()
      .meta({
        description:
          "Long-term average wind direction in 'N', 'NNE', 'NE', ... 'NNW' format.\nUnit: 16dir",
      })
      .exactOptional(),
    avg_speed: z
      .number()
      .meta({
        description:
          'Long-term average wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      })
      .exactOptional(),
    max_gust: z
      .number()
      .meta({
        description:
          'Historical daily maximum wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      })
      .exactOptional(),
    max_speed: z
      .number()
      .meta({
        description:
          'Historical daily maximum wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyStatsWindData' })

export type PointPointDailyStatsWindData = z.infer<typeof PointPointDailyStatsWindDataSchema>

export const PointPointDailyStatsDataSchema = z
  .object({
    precipitation: PointPointDailyStatsPrecipitationDataSchema,
    temperature: PointPointDailyStatsTemperatureDataSchema,
    wind: PointPointDailyStatsWindDataSchema,
  })
  .meta({ ref: 'Point_PointDailyStatsData' })

export type PointPointDailyStatsData = z.infer<typeof PointPointDailyStatsDataSchema>

export const PointPointDailyDataSchema = z
  .object({
    afternoon: PointPointDailyAfternoonDataSchema.exactOptional(),
    all_day: PointPointDailyAllDayDataSchema,
    astro: PointPointDailyAstroDataSchema,
    day: z.file().meta({ description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.' }).exactOptional(),
    evening: PointPointDailyEveningDataSchema.exactOptional(),
    icon: z
      .int()
      .meta({
        description:
          'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      })
      .exactOptional(),
    morning: PointPointDailyMorningDataSchema.exactOptional(),
    predictability: z
      .int()
      .meta({
        description:
          'Weather predictability. Values from 1 (very high predictability) to 5 (very low predictability).\nUnit: 1-5',
      })
      .exactOptional(),
    statistics: PointPointDailyStatsDataSchema,
    summary: z
      .string()
      .meta({ description: 'Short text summary of the weather, e.g. `Light rain`.' })
      .exactOptional(),
    weather: z
      .string()
      .meta({ description: 'All day string identifier of the weather icon, e.g. `light_rain`.' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointDailyData' })

export type PointPointDailyData = z.infer<typeof PointPointDailyDataSchema>

export const PointPointDailySchema = z
  .object({ data: z.array(PointPointDailyDataSchema) })
  .meta({ ref: 'Point_PointDaily' })

export type PointPointDaily = z.infer<typeof PointPointDailySchema>

export const PointPointHourlyCloudCoverDataSchema = z
  .object({
    high: z
      .number()
      .meta({ description: 'Percentage of sky covered by high clouds.\nUnit: \\%' })
      .exactOptional(),
    low: z
      .number()
      .meta({ description: 'Percentage of sky covered by low clouds.\nUnit: \\%' })
      .exactOptional(),
    middle: z
      .number()
      .meta({ description: 'Percentage of sky covered by middle clouds.\nUnit: \\%' })
      .exactOptional(),
    total: z.number().meta({ description: 'Unit: \\%' }).exactOptional(),
  })
  .meta({ ref: 'Point_PointHourlyCloudCoverData' })

export type PointPointHourlyCloudCoverData = z.infer<typeof PointPointHourlyCloudCoverDataSchema>

export const PointPointHourlyPrecipitationDataSchema = z
  .object({
    convective: z
      .number()
      .meta({
        description:
          'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      })
      .exactOptional(),
    rainspot: z
      .file()
      .meta({
        description:
          'Precipitation in the surrounding of queried location. The data is 7x7 ASCII art string, queried location being in the center. Character `#` means there is precipitation, `.` means no precipitation. The distance between neighboring cells is 0.25°.\nUnit: rainspot',
      })
      .exactOptional(),
    total: z
      .number()
      .meta({
        description:
          'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      })
      .exactOptional(),
    type: z
      .file()
      .meta({
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointHourlyPrecipitationData' })

export type PointPointHourlyPrecipitationData = z.infer<
  typeof PointPointHourlyPrecipitationDataSchema
>

export const PointPointHourlyProbDataSchema = z
  .object({
    freeze: z.number().meta({ description: 'Unit: \\%' }).exactOptional(),
    precipitation: z
      .int()
      .meta({ description: 'Probability of non-zero precipitation.\nUnit: \\%' })
      .exactOptional(),
    storm: z
      .number()
      .meta({ description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointHourlyProbData' })

export type PointPointHourlyProbData = z.infer<typeof PointPointHourlyProbDataSchema>

export const PointPointHourlyWindDataSchema = z
  .object({
    angle: z
      .number()
      .meta({
        description:
          'Wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      })
      .exactOptional(),
    dir: z
      .file()
      .meta({ description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir' })
      .exactOptional(),
    gusts: z
      .number()
      .meta({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' })
      .exactOptional(),
    speed: z
      .number()
      .meta({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointHourlyWindData' })

export type PointPointHourlyWindData = z.infer<typeof PointPointHourlyWindDataSchema>

export const PointPointHourlyDataSchema = z
  .object({
    cape: z
      .number()
      .meta({ description: 'Convective available potential energy.\nUnit: J/kg' })
      .exactOptional(),
    cloud_cover: PointPointHourlyCloudCoverDataSchema,
    date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
        examples: ['2022-03-30T18:00:00'],
      })
      .exactOptional(),
    dew_point: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    evaporation: z
      .number()
      .meta({ description: 'Evaporation of liquid water into water vapor.\nUnit: mm/h' })
      .exactOptional(),
    feels_like: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    humidity: z.int().meta({ description: 'Relative humidity.\nUnit: \\%' }).exactOptional(),
    icon: z
      .int()
      .meta({
        description:
          'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: weather_ico0_36',
      })
      .exactOptional(),
    irradiance: z
      .number()
      .meta({ description: 'Global downward short-wave radiation flux.\nUnit: W/m2' })
      .exactOptional(),
    lftx: z.number().meta({ description: 'Surface lifted index.\nUnit: K' }).exactOptional(),
    ozone: z.number().meta({ description: 'Total column of ozone.\nUnit: Dobson' }).exactOptional(),
    precipitation: PointPointHourlyPrecipitationDataSchema,
    pressure: z
      .number()
      .meta({
        description:
          'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      })
      .exactOptional(),
    probability: PointPointHourlyProbDataSchema,
    snow_depth: z
      .number()
      .meta({ description: 'Snow depth.\nUnits: metric = cm, us = inch, uk = cm, ca = cm' })
      .exactOptional(),
    soil_temperature: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    summary: z
      .string()
      .meta({ description: 'Short text summary of the weather, e.g. `Light rain`.' })
      .exactOptional(),
    sunshine_duration: z
      .number()
      .meta({ description: 'Sunshine duration since start of previous hour.\nUnit: s' })
      .exactOptional(),
    surface_temperature: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    temperature: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    uv_index: z
      .number()
      .meta({
        description:
          'UV index, values from zero (low risk of harm) to 11+ (extreme risk of harm).\nUnit: uv_index',
      })
      .exactOptional(),
    visibility: z
      .number()
      .meta({ description: 'Visibility.\nUnits: metric = km, us = mi, uk = mi, ca = km' })
      .exactOptional(),
    weather: z
      .string()
      .meta({ description: 'String identifier of the weather icon, e.g. `light_rain`.' })
      .exactOptional(),
    wind: PointPointHourlyWindDataSchema,
    wind_chill: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointHourlyData' })

export type PointPointHourlyData = z.infer<typeof PointPointHourlyDataSchema>

export const PointPointHourlySchema = z
  .object({ data: z.array(PointPointHourlyDataSchema) })
  .meta({ ref: 'Point_PointHourly' })

export type PointPointHourly = z.infer<typeof PointPointHourlySchema>

export const PointPointMinutelyPrecipitationDataSchema = z
  .object({
    date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
        examples: ['2022-03-30T18:00:00'],
      })
      .exactOptional(),
    precipitation: z
      .number()
      .meta({
        description:
          'Minutely precipitation amount (per hour). For the startup tier, showing one value per 10 minutes.\nFor other tiers, showing one value per each minute.\n\nUnit: mm/h',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointMinutelyPrecipitationData' })

export type PointPointMinutelyPrecipitationData = z.infer<
  typeof PointPointMinutelyPrecipitationDataSchema
>

export const PointPointMinutelySchema = z
  .object({
    data: z.array(PointPointMinutelyPrecipitationDataSchema),
    summary: z
      .string()
      .meta({ description: 'Text summary about upcoming precipitation.\nUnit: summary' })
      .exactOptional(),
  })
  .meta({ ref: 'Point_PointMinutely' })

export type PointPointMinutely = z.infer<typeof PointPointMinutelySchema>

export const PointPointDataSchema = z
  .object({
    alerts: PointPointAlertsSchema,
    current: PointPointCurrentDataSchema.exactOptional(),
    daily: PointPointDailySchema.exactOptional(),
    elevation: z
      .int()
      .meta({
        description:
          "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
      }),
    hourly: PointPointHourlySchema.exactOptional(),
    lat: z
      .string()
      .meta({
        description:
          'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
      }),
    lon: z
      .string()
      .meta({
        description:
          'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
      }),
    minutely: PointPointMinutelySchema.exactOptional(),
    timezone: z
      .string()
      .meta({
        description:
          "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
      })
      .exactOptional(),
    units: z.string().meta({ description: 'Unit system (metric, uk, ca or us)' }),
  })
  .meta({ ref: 'Point_PointData' })

export type PointPointData = z.infer<typeof PointPointDataSchema>

export const TimeMachinePointDailyStatsPrecipitationDataSchema = z
  .object({
    avg: z
      .number()
      .meta({
        description:
          'Long-term average daily precipitation amount.\nUnits: metric = mm/day, us = inches per day, uk = mm/day, ca = mm/day',
      })
      .exactOptional(),
    probability: z
      .int()
      .meta({ description: 'Long-term average precipitation probability.\nUnit: \\%' })
      .exactOptional(),
  })
  .meta({ ref: 'TimeMachine_PointDailyStatsPrecipitationData' })

export type TimeMachinePointDailyStatsPrecipitationData = z.infer<
  typeof TimeMachinePointDailyStatsPrecipitationDataSchema
>

export const TimeMachinePointDailyStatsTemperatureDataSchema = z
  .object({
    avg: z
      .number()
      .meta({
        description:
          'Long-term temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    avg_max: z
      .number()
      .meta({
        description:
          'Long-term daily maximum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    avg_min: z
      .number()
      .meta({
        description:
          'Long-term daily minimum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    record_max: z
      .number()
      .meta({
        description: 'Historical daily maximum.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    record_min: z
      .number()
      .meta({
        description:
          'Historical daily minimum temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TimeMachine_PointDailyStatsTemperatureData' })

export type TimeMachinePointDailyStatsTemperatureData = z.infer<
  typeof TimeMachinePointDailyStatsTemperatureDataSchema
>

export const TimeMachinePointDailyStatsWindDataSchema = z
  .object({
    avg_angle: z
      .number()
      .meta({ description: 'Long-term average wind angle.\nUnit: deg' })
      .exactOptional(),
    avg_dir: z
      .file()
      .meta({
        description:
          "Long-term average wind direction in 'N', 'NNE', 'NE', ... 'NNW' format.\nUnit: 16dir",
      })
      .exactOptional(),
    avg_speed: z
      .number()
      .meta({
        description:
          'Long-term average wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      })
      .exactOptional(),
    max_gust: z
      .number()
      .meta({
        description:
          'Historical daily maximum wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      })
      .exactOptional(),
    max_speed: z
      .number()
      .meta({
        description:
          'Historical daily maximum wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TimeMachine_PointDailyStatsWindData' })

export type TimeMachinePointDailyStatsWindData = z.infer<
  typeof TimeMachinePointDailyStatsWindDataSchema
>

export const TimeMachinePointDailyStatsDataSchema = z
  .object({
    precipitation: TimeMachinePointDailyStatsPrecipitationDataSchema,
    temperature: TimeMachinePointDailyStatsTemperatureDataSchema,
    wind: TimeMachinePointDailyStatsWindDataSchema,
  })
  .meta({ ref: 'TimeMachine_PointDailyStatsData' })

export type TimeMachinePointDailyStatsData = z.infer<typeof TimeMachinePointDailyStatsDataSchema>

export const TimeMachineTimeMachineCloudCoverDataSchema = z
  .object({
    high: z
      .int()
      .meta({ description: 'Percentage of sky covered by high clouds.\nUnit: %' })
      .exactOptional(),
    low: z
      .int()
      .meta({ description: 'Percentage of sky covered by low clouds.\nUnit: %' })
      .exactOptional(),
    middle: z
      .int()
      .meta({ description: 'Percentage of sky covered by middle clouds.\nUnit: %' })
      .exactOptional(),
    total: z
      .int()
      .meta({ description: 'Percentage of sky covered by clouds.\nUnit: %' })
      .exactOptional(),
  })
  .meta({ ref: 'TimeMachine_TimeMachineCloudCoverData' })

export type TimeMachineTimeMachineCloudCoverData = z.infer<
  typeof TimeMachineTimeMachineCloudCoverDataSchema
>

export const TimeMachineTimeMachinePrecipitationDataSchema = z
  .object({
    total: z
      .number()
      .meta({
        description:
          'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      })
      .exactOptional(),
    type: z
      .file()
      .meta({
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TimeMachine_TimeMachinePrecipitationData' })

export type TimeMachineTimeMachinePrecipitationData = z.infer<
  typeof TimeMachineTimeMachinePrecipitationDataSchema
>

export const TimeMachineTimeMachineWindDataSchema = z
  .object({
    angle: z
      .int()
      .meta({ description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: deg' })
      .exactOptional(),
    dir: z
      .file()
      .meta({ description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir' })
      .exactOptional(),
    gusts: z
      .int()
      .meta({ description: 'Wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h' })
      .exactOptional(),
    speed: z
      .int()
      .meta({
        description:
          'Wind speed 10 metres above the ground.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TimeMachine_TimeMachineWindData' })

export type TimeMachineTimeMachineWindData = z.infer<typeof TimeMachineTimeMachineWindDataSchema>

export const TimeMachineTimeMachineHourlyDataSchema = z
  .object({
    cape: z
      .int()
      .meta({ description: 'Convective available potential energy.\nUnit: J/kg' })
      .exactOptional(),
    cloud_cover: TimeMachineTimeMachineCloudCoverDataSchema,
    date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
        examples: ['2022-03-30T18:00:00'],
      })
      .exactOptional(),
    dew_point: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    evaporation: z
      .int()
      .meta({ description: 'Evaporation of liquid water into water vapor.\nUnit: mm/h' })
      .exactOptional(),
    feels_like: z
      .number()
      .meta({
        description: 'Feels like temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
    humidity: z.int().meta({ description: 'Relative humidity.\nUnit: \\%' }).exactOptional(),
    icon: z
      .int()
      .meta({
        description:
          'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: N/A',
      })
      .exactOptional(),
    irradiance: z
      .int()
      .meta({ description: 'Global downward short-wave radiation flux.\nUnit: W/m2' })
      .exactOptional(),
    ozone: z.int().meta({ description: 'Total column of ozone.\nUnit: Dobson' }).exactOptional(),
    precipitation: TimeMachineTimeMachinePrecipitationDataSchema,
    pressure: z
      .number()
      .meta({
        description:
          'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      })
      .exactOptional(),
    soil_temperature: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    surface_temperature: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    temperature: z
      .number()
      .meta({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' })
      .exactOptional(),
    weather: z
      .string()
      .meta({ description: 'String identifier of the weather icon, e.g. `light_rain`.' })
      .exactOptional(),
    wind: TimeMachineTimeMachineWindDataSchema,
    wind_chill: z
      .number()
      .meta({
        description: 'Windchill temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TimeMachine_TimeMachineHourlyData' })

export type TimeMachineTimeMachineHourlyData = z.infer<
  typeof TimeMachineTimeMachineHourlyDataSchema
>

export const TimeMachineTimeMachineSchema = z
  .object({
    data: z.array(TimeMachineTimeMachineHourlyDataSchema),
    elevation: z
      .int()
      .meta({
        description:
          "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
      }),
    lat: z
      .string()
      .meta({
        description:
          'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
      }),
    lon: z
      .string()
      .meta({
        description:
          'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
      }),
    statistics: TimeMachinePointDailyStatsDataSchema,
    timezone: z
      .string()
      .meta({
        description:
          "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
      })
      .exactOptional(),
    units: z.string().meta({ description: 'Unit system (metric, uk, ca or us)' }),
  })
  .meta({ ref: 'TimeMachine_TimeMachine' })

export type TimeMachineTimeMachine = z.infer<typeof TimeMachineTimeMachineSchema>

export const UnitsSchema = z
  .enum(['auto', 'metric', 'us', 'uk', 'ca'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'Units' })

export type Units = z.infer<typeof UnitsSchema>

export const APIKeyHeaderSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
