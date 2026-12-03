import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AirQualityPointHourlyDataSchema = type({
  'aerosol_550?': type('number').describe(
    'Total aerosol optical depth at 550 nm.\nUnit: dimensionless',
  ),
  'air_quality?': type('number').describe(
    'Air quality index. The following values can appear:\n\n* 1 - Very good\n* 2 - Good\n* 3 - Medium\n* 4 - Poor\n* 5 - Very poor\n* 6 - Extremely poor\n\nUnit: index',
  ),
  'co_surface?': type('number').describe('Carbon monoxide at surface level.\nUnit: µg/m3'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime in YYYY-MM-DDTHH:MM:SS format.'),
  'dust_550nm?': type('number').describe(
    'Dust aerosol optical depth at 550 nm.\nUnit: dimensionless',
  ),
  'dust_mixing_ratio_05?': type('number').describe(
    'Dust aerosol (0.55 - 0.9 µm) mixing ratio.\nUnit: kg/kg',
  ),
  'no2_surface?': type('number').describe('Nitrogen dioxide at surface level.\nUnit: µg/m3'),
  'no_surface?': type('number').describe('Nitrogen monoxide at surface level.\nUnit: µg/m3'),
  'ozone_surface?': type('number').describe('Ozone.\nUnit: µg/m3'),
  'ozone_total?': type('number').describe('Total column ozone.\nUnit: Dobson'),
  'pm10?': type('number').describe('Particulate matter d < 10 µm (PM10).\nUnit: µg/m3'),
  'pm25?': type('number').describe('Particulate matter d < 2.5 µm (PM2.5).\nUnit: µg/m3'),
  'so2_surface?': type('number').describe('Sulphur dioxide at surface level.\nUnit: µg/m3'),
})

export type AirQualityPointHourlyData = typeof AirQualityPointHourlyDataSchema.infer

export const AirQualityPointDataSchema = type({
  data: type(AirQualityPointHourlyDataSchema).array(),
  elevation: type('number.integer').describe(
    "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
  ),
  lat: type('string').describe(
    'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
  ),
  lon: type('string').describe(
    'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
  ),
  'timezone?': type('string').describe(
    "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
  ),
})

export type AirQualityPointData = typeof AirQualityPointDataSchema.infer

export const FindPlacesModelSchema = type({
  'adm_area1?': type('string').describe(
    'first-level administrative area (a US state, for example)',
  ),
  'adm_area2?': type('string').describe(
    'second-level administrative area (a US county, for example)',
  ),
  'country?': type('string').describe('name of the country'),
  'lat?': type('string').describe(
    'Latitude of the point, always in the format \\<float><N/S>, for example ``23.5S``',
  ),
  'lon?': type('string').describe(
    'Longitude of the point, always in format \\<float><E/W>, for example ``23.5W``',
  ),
  'name?': type('string').describe('name of the place'),
  'place_id?': type('string').describe(
    'unique identifier of the place, which can be used in /point and /map endpoints',
  ),
  'timezone?': type('string').describe('Timezone of the point in tzinfo format.'),
  'type?': type('string').describe(
    'The character of the place. May be one of the following values:\n\n* administrative areas (states, counties, districts...): ``administrative_area``\n* country: ``country``\n* a different political entity from a country (for example, a dependent teritory): ``political_entity``\n* villages, towns and cities: ``settlement``\n* air industry locations: ``airbase``, ``airfield``, ``heliport``, ``airport``, ``airport_terminal``\n* places related to water: ``bay``, ``channel``, ``fjord``, ``lake``, ``pond``, ``falls``, ``gulf``,\n    ``harbor``, ``reservoir``, ``sea``, ``dam``, ``cape``, ``island``, ``peninsula``\n* places related to mountain areas: ``hill``, ``mountain``, ``peak``, ``valley``, ``volcano``, ``canyon``\n* other places related to nature: ``park``, ``reserve``, ``resort``, ``desert``\n* places based on postcodes: ``postcode``\n        ',
  ),
})

export type FindPlacesModel = typeof FindPlacesModelSchema.infer

export const GeneralRequestErrorSchema = type({ detail: 'string' })

export type GeneralRequestError = typeof GeneralRequestErrorSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
})

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const LanguageSchema = type("'cs' | 'en' | 'de' | 'es' | 'fr' | 'pl' | 'pt'").describe(
  'An enumeration.',
)

export type Language = typeof LanguageSchema.infer

export const PointPointAlertsSchema = type({ 'data?': 'string' })

export type PointPointAlerts = typeof PointPointAlertsSchema.infer

export const PointPointCurrentPrecipitationDataSchema = type({
  'total?': type('number').describe(
    'Current amount of precipitation.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
  ),
  'type?': type('File').describe(
    'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: prec_str',
  ),
})

export type PointPointCurrentPrecipitationData =
  typeof PointPointCurrentPrecipitationDataSchema.infer

export const PointPointCurrentWindDataSchema = type({
  'angle?': type('number').describe(
    'Wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
  ),
  'dir?': type('File').describe(
    'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
  ),
  'gusts?': type('number').describe(
    'Wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
  ),
  'speed?': type('number').describe(
    'Wind speed 10 metres above the ground.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
  ),
})

export type PointPointCurrentWindData = typeof PointPointCurrentWindDataSchema.infer

export const PointPointCurrentDataSchema = type({
  'cloud_cover?': type('number').describe('Percentage of sky covered by clouds.\nUnit: \\%'),
  'dew_point?': type('number').describe(
    'Current dew point temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'feels_like?': type('number').describe(
    'Feels like temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'humidity?': type('number.integer').describe('Relative humidity.\nUnit: \\%'),
  'icon?': type('string').describe('String identifier of current weather icon, e.g. `light_rain`.'),
  'icon_num?': type('number.integer').describe(
    'Numeric identifier of current weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: weather_ico0_36',
  ),
  'irradiance?': type('number').describe('Global downward short-wave radiation flux.\nUnit: W/m2'),
  'ozone?': type('number').describe('Total column of ozone.\nUnit: Dobson'),
  precipitation: PointPointCurrentPrecipitationDataSchema,
  'pressure?': type('number').describe(
    'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
  ),
  'summary?': type('string').describe('Short text summary of current weather, e.g. `Light rain`.'),
  'temperature?': type('number').describe(
    'Current temperature 2 metres above ground.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'uv_index?': type('number').describe(
    'UV index, values from zero (low risk of harm) to 11+ (extreme risk of harm).\nUnit: uv_index',
  ),
  'visibility?': type('number').describe(
    'Visibility.\nUnits: metric = km, us = mi, uk = mi, ca = km',
  ),
  wind: PointPointCurrentWindDataSchema,
  'wind_chill?': type('number').describe(
    'Windchill temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
})

export type PointPointCurrentData = typeof PointPointCurrentDataSchema.infer

export const PointPointDailyAfternoonCloudCoverDataSchema = type({
  'high?': type('number').describe(
    'Percentage of sky covered by high clouds. (afternoon avg)\nUnit: \\%',
  ),
  'low?': type('number').describe(
    'Percentage of sky covered by low clouds. (afternoon avg)\nUnit: \\%',
  ),
  'middle?': type('number').describe(
    'Percentage of sky covered by middle clouds. (afternoon avg)\nUnit: \\%',
  ),
  'total?': type('number').describe(
    'Percentage of sky covered by clouds. (afternoon avg)\nUnit: \\%',
  ),
})

export type PointPointDailyAfternoonCloudCoverData =
  typeof PointPointDailyAfternoonCloudCoverDataSchema.infer

export const PointPointDailyAfternoonPrecipitationDataSchema = type({
  'total?': type('number').describe(
    'Total precipitation amount accumulated since last hour. (afternoon sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
  ),
  'type?': type('File').describe(
    'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
  ),
})

export type PointPointDailyAfternoonPrecipitationData =
  typeof PointPointDailyAfternoonPrecipitationDataSchema.infer

export const PointPointDailyAfternoonProbDataSchema = type({
  'freeze?': type('number').describe(
    'Probability the temperature drops below 0 °C. (afternoon avg)\nUnit: %',
  ),
  'precipitation?': type('number.integer').describe(
    'Probability of non-zero precipitation.\nUnit: \\%',
  ),
  'storm?': type('number').describe(
    'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
  ),
})

export type PointPointDailyAfternoonProbData = typeof PointPointDailyAfternoonProbDataSchema.infer

export const PointPointDailyAfternoonWindDataSchema = type({
  'angle?': type('number').describe(
    'Afternoon wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
  ),
  'dir?': type('File').describe(
    'Afternoon wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
  ),
  'gusts?': type('number').describe(
    'Wind gust speed. (afternoon max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
  ),
  'speed?': type('number').describe('Units: metric = m/s, us = mph, uk = mph, ca = km/h'),
})

export type PointPointDailyAfternoonWindData = typeof PointPointDailyAfternoonWindDataSchema.infer

export const PointPointDailyAfternoonDataSchema = type({
  cloud_cover: PointPointDailyAfternoonCloudCoverDataSchema,
  'dew_point?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'feels_like?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'humidity?': type('number.integer').describe('Relative humidity. (afternoon avg)\nUnit: \\%'),
  'icon?': type('number.integer').describe(
    'Afternoon umeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
  ),
  'ozone?': type('number').describe('Total column of ozone. (afternoon avg)\nUnit: Dobson'),
  precipitation: PointPointDailyAfternoonPrecipitationDataSchema,
  'pressure?': type('number').describe(
    'Atmospheric pressure at mean sea level. (afternoon avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
  ),
  probability: PointPointDailyAfternoonProbDataSchema,
  'snow_depth?': type('number').describe(
    'Snow depth. (afternoon avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
  ),
  'soil_temperature?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'surface_temperature?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'temperature?': type('number').describe(
    'Temperature 2 metres above ground. (afternoon avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'visibility?': type('number').describe(
    'Visibility. (afternoon avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
  ),
  'weather?': type('string').describe(
    'Afternoon day string identifier of the weather icon, e.g. `light_rain`.',
  ),
  wind: PointPointDailyAfternoonWindDataSchema,
  'wind_chill?': type('number').describe(
    'Temperature 2 metres above ground. (afternoon avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
})

export type PointPointDailyAfternoonData = typeof PointPointDailyAfternoonDataSchema.infer

export const PointPointDailyAllDayCloudCoverDataSchema = type({
  'high?': type('number').describe(
    'Percentage of sky covered by high clouds. (allday avg)\nUnit: \\%',
  ),
  'low?': type('number').describe(
    'Percentage of sky covered by low clouds. (allday avg)\nUnit: \\%',
  ),
  'middle?': type('number').describe(
    'Percentage of sky covered by middle clouds. (allday avg)\nUnit: \\%',
  ),
  'total?': type('number').describe('Percentage of sky covered by clouds. (allday avg)\nUnit: \\%'),
})

export type PointPointDailyAllDayCloudCoverData =
  typeof PointPointDailyAllDayCloudCoverDataSchema.infer

export const PointPointDailyAllDayPrecipitationDataSchema = type({
  'total?': type('number').describe(
    'Total precipitation amount accumulated since last hour. (allday sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
  ),
  'type?': type('File').describe(
    'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
  ),
})

export type PointPointDailyAllDayPrecipitationData =
  typeof PointPointDailyAllDayPrecipitationDataSchema.infer

export const PointPointDailyAllDayProbDataSchema = type({
  'freeze?': type('number').describe(
    'Probability the temperature drops below 0 °C. (allday avg)\nUnit: %',
  ),
  'precipitation?': type('number.integer').describe(
    'Probability of non-zero precipitation.\nUnit: \\%',
  ),
  'storm?': type('number').describe(
    'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
  ),
})

export type PointPointDailyAllDayProbData = typeof PointPointDailyAllDayProbDataSchema.infer

export const PointPointDailyAllDayWindDataSchema = type({
  'angle?': type('number').describe(
    'All day wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
  ),
  'dir?': type('File').describe(
    'All day wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
  ),
  'gusts?': type('number').describe(
    'Wind gust speed. (allday max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
  ),
  'speed?': type('number').describe('Units: metric = m/s, us = mph, uk = mph, ca = km/h'),
})

export type PointPointDailyAllDayWindData = typeof PointPointDailyAllDayWindDataSchema.infer

export const PointPointDailyAllDayDataSchema = type({
  cloud_cover: PointPointDailyAllDayCloudCoverDataSchema,
  'dew_point?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'dew_point_max?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'dew_point_min?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'feels_like?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'feels_like_max?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'feels_like_min?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'humidity?': type('number.integer').describe('Relative humidity. (allday avg)\nUnit: \\%'),
  'icon?': type('number.integer').describe(
    'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
  ),
  'ozone?': type('number').describe('Total column of ozone. (allday avg)\nUnit: Dobson'),
  precipitation: PointPointDailyAllDayPrecipitationDataSchema,
  'pressure?': type('number').describe(
    'Atmospheric pressure at mean sea level. (allday avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
  ),
  probability: PointPointDailyAllDayProbDataSchema,
  'snow_depth?': type('number').describe(
    'Snow depth. (allday avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
  ),
  'soil_temperature?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'soil_temperature_max?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'soil_temperature_min?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'surface_temperature?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'surface_temperature_max?': type('number').describe(
    'Units: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'surface_temperature_min?': type('number').describe(
    'Units: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'temperature?': type('number').describe(
    'Temperature 2 metres above ground. (allday avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'temperature_max?': type('number').describe(
    'Temperature 2 metres above ground. (allday max)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'temperature_min?': type('number').describe(
    'Temperature 2 metres above ground. (allday min)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'visibility?': type('number').describe(
    'Visibility. (allday avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
  ),
  'weather?': type('string').describe(
    'All day string identifier of the weather icon, e.g. `light_rain`.',
  ),
  wind: PointPointDailyAllDayWindDataSchema,
  'wind_chill?': type('number').describe(
    'Temperature 2 metres above ground. (allday avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'wind_chill_max?': type('number').describe(
    'Temperature 2 metres above ground. (allday max)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'wind_chill_min?': type('number').describe(
    'Temperature 2 metres above ground. (allday min)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
})

export type PointPointDailyAllDayData = typeof PointPointDailyAllDayDataSchema.infer

export const PointPointDailyMoonDataSchema = type({
  'always_down?': type('boolean').describe(
    'True if the moon never rises on given day, false otherwise.',
  ),
  'always_up?': type('boolean').describe(
    'True if the moon never sets on given day, false otherwise.',
  ),
  'phase?': type('File').describe(
    "Name of the moon phase, one of 'new_moon', 'first_quarter', 'full_moon', 'last_quarter'.",
  ),
  'rise?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime of the moonrise or null if the moon does not rise on given day.'),
  'set?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime of the moonset or null if the moon does not set on given day.'),
})

export type PointPointDailyMoonData = typeof PointPointDailyMoonDataSchema.infer

export const PointPointDailySunDataSchema = type({
  'always_down?': type('boolean').describe(
    'True if the sun never rises on given day (polar night), false otherwise.',
  ),
  'always_up?': type('boolean').describe(
    'True if the sun never sets on given day (polar day), false otherwise.',
  ),
  'rise?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime of the sunrise or null during polar day/night.'),
  'set?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime of the sunset or null during polar day/night.'),
})

export type PointPointDailySunData = typeof PointPointDailySunDataSchema.infer

export const PointPointDailyAstroDataSchema = type({
  moon: PointPointDailyMoonDataSchema,
  sun: PointPointDailySunDataSchema,
})

export type PointPointDailyAstroData = typeof PointPointDailyAstroDataSchema.infer

export const PointPointDailyEveningCloudCoverDataSchema = type({
  'high?': type('number').describe(
    'Percentage of sky covered by high clouds. (evening avg)\nUnit: \\%',
  ),
  'low?': type('number').describe(
    'Percentage of sky covered by low clouds. (evening avg)\nUnit: \\%',
  ),
  'middle?': type('number').describe(
    'Percentage of sky covered by middle clouds. (evening avg)\nUnit: \\%',
  ),
  'total?': type('number').describe(
    'Percentage of sky covered by clouds. (evening avg)\nUnit: \\%',
  ),
})

export type PointPointDailyEveningCloudCoverData =
  typeof PointPointDailyEveningCloudCoverDataSchema.infer

export const PointPointDailyEveningPrecipitationDataSchema = type({
  'total?': type('number').describe(
    'Total precipitation amount accumulated since last hour. (evening sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
  ),
  'type?': type('File').describe(
    'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
  ),
})

export type PointPointDailyEveningPrecipitationData =
  typeof PointPointDailyEveningPrecipitationDataSchema.infer

export const PointPointDailyEveningProbDataSchema = type({
  'freeze?': type('number').describe(
    'Probability the temperature drops below 0 °C. (evening avg)\nUnit: %',
  ),
  'precipitation?': type('number.integer').describe(
    'Probability of non-zero precipitation.\nUnit: \\%',
  ),
  'storm?': type('number').describe(
    'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
  ),
})

export type PointPointDailyEveningProbData = typeof PointPointDailyEveningProbDataSchema.infer

export const PointPointDailyEveningWindDataSchema = type({
  'angle?': type('number').describe(
    'Evening wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
  ),
  'dir?': type('File').describe(
    'Evening wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
  ),
  'gusts?': type('number').describe(
    'Wind gust speed. (evening max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
  ),
  'speed?': type('number').describe('Units: metric = m/s, us = mph, uk = mph, ca = km/h'),
})

export type PointPointDailyEveningWindData = typeof PointPointDailyEveningWindDataSchema.infer

export const PointPointDailyEveningDataSchema = type({
  cloud_cover: PointPointDailyEveningCloudCoverDataSchema,
  'dew_point?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'feels_like?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'humidity?': type('number.integer').describe('Relative humidity. (evening avg)\nUnit: \\%'),
  'icon?': type('number.integer').describe(
    'Evening numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
  ),
  'ozone?': type('number').describe('Total column of ozone. (evening avg)\nUnit: Dobson'),
  precipitation: PointPointDailyEveningPrecipitationDataSchema,
  'pressure?': type('number').describe(
    'Atmospheric pressure at mean sea level. (evening avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
  ),
  probability: PointPointDailyEveningProbDataSchema,
  'snow_depth?': type('number').describe(
    'Snow depth. (evening avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
  ),
  'soil_temperature?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'surface_temperature?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'temperature?': type('number').describe(
    'Temperature 2 metres above ground. (evening avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'visibility?': type('number').describe(
    'Visibility. (evening avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
  ),
  'weather?': type('string').describe(
    'Evening day string identifier of the weather icon, e.g. `light_rain`.',
  ),
  wind: PointPointDailyEveningWindDataSchema,
  'wind_chill?': type('number').describe(
    'Temperature 2 metres above ground. (evening avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
})

export type PointPointDailyEveningData = typeof PointPointDailyEveningDataSchema.infer

export const PointPointDailyMorningCloudCoverDataSchema = type({
  'high?': type('number').describe(
    'Percentage of sky covered by high clouds. (morning avg)\nUnit: \\%',
  ),
  'low?': type('number').describe(
    'Percentage of sky covered by low clouds. (morning avg)\nUnit: \\%',
  ),
  'middle?': type('number').describe(
    'Percentage of sky covered by middle clouds. (morning avg)\nUnit: \\%',
  ),
  'total?': type('number').describe(
    'Percentage of sky covered by clouds. (morning avg)\nUnit: \\%',
  ),
})

export type PointPointDailyMorningCloudCoverData =
  typeof PointPointDailyMorningCloudCoverDataSchema.infer

export const PointPointDailyMorningPrecipitationDataSchema = type({
  'total?': type('number').describe(
    'Total precipitation amount accumulated since last hour. (morning sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
  ),
  'type?': type('File').describe(
    'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
  ),
})

export type PointPointDailyMorningPrecipitationData =
  typeof PointPointDailyMorningPrecipitationDataSchema.infer

export const PointPointDailyMorningProbDataSchema = type({
  'freeze?': type('number').describe(
    'Probability the temperature drops below 0 °C. (morning avg)\nUnit: %',
  ),
  'precipitation?': type('number.integer').describe(
    'Probability of non-zero precipitation.\nUnit: \\%',
  ),
  'storm?': type('number').describe(
    'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
  ),
})

export type PointPointDailyMorningProbData = typeof PointPointDailyMorningProbDataSchema.infer

export const PointPointDailyMorningWindDataSchema = type({
  'angle?': type('number').describe(
    'Morning wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
  ),
  'dir?': type('File').describe(
    'Morning wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
  ),
  'gusts?': type('number').describe(
    'Wind gust speed. (morning max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
  ),
  'speed?': type('number').describe('Units: metric = m/s, us = mph, uk = mph, ca = km/h'),
})

export type PointPointDailyMorningWindData = typeof PointPointDailyMorningWindDataSchema.infer

export const PointPointDailyMorningDataSchema = type({
  cloud_cover: PointPointDailyMorningCloudCoverDataSchema,
  'dew_point?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'feels_like?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'humidity?': type('number.integer').describe('Relative humidity. (morning avg)\nUnit: \\%'),
  'icon?': type('number.integer').describe(
    'Morning numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
  ),
  'ozone?': type('number').describe('Total column of ozone. (morning avg)\nUnit: Dobson'),
  precipitation: PointPointDailyMorningPrecipitationDataSchema,
  'pressure?': type('number').describe(
    'Atmospheric pressure at mean sea level. (morning avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
  ),
  probability: PointPointDailyMorningProbDataSchema,
  'snow_depth?': type('number').describe(
    'Snow depth. (morning avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
  ),
  'soil_temperature?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'surface_temperature?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'temperature?': type('number').describe(
    'Temperature 2 metres above ground. (morning avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'visibility?': type('number').describe(
    'Visibility. (morning avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
  ),
  'weather?': type('string').describe(
    'Morning day string identifier of the weather icon, e.g. `light_rain`.',
  ),
  wind: PointPointDailyMorningWindDataSchema,
  'wind_chill?': type('number').describe(
    'Temperature 2 metres above ground. (morning avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
})

export type PointPointDailyMorningData = typeof PointPointDailyMorningDataSchema.infer

export const PointPointDailyStatsPrecipitationDataSchema = type({
  'avg?': type('number').describe(
    'Long-term average daily precipitation amount.\nUnits: metric = mm/day, us = inches per day, uk = mm/day, ca = mm/day',
  ),
  'probability?': type('number.integer').describe(
    'Long-term average precipitation probability.\nUnit: \\%',
  ),
})

export type PointPointDailyStatsPrecipitationData =
  typeof PointPointDailyStatsPrecipitationDataSchema.infer

export const PointPointDailyStatsTemperatureDataSchema = type({
  'avg?': type('number').describe(
    'Long-term temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'avg_max?': type('number').describe(
    'Long-term daily maximum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'avg_min?': type('number').describe(
    'Long-term daily minimum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'record_max?': type('number').describe(
    'Historical daily maximum.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'record_min?': type('number').describe(
    'Historical daily minimum temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
})

export type PointPointDailyStatsTemperatureData =
  typeof PointPointDailyStatsTemperatureDataSchema.infer

export const PointPointDailyStatsWindDataSchema = type({
  'avg_angle?': type('number').describe('Long-term average wind angle.\nUnit: deg'),
  'avg_dir?': type('File').describe(
    "Long-term average wind direction in 'N', 'NNE', 'NE', ... 'NNW' format.\nUnit: 16dir",
  ),
  'avg_speed?': type('number').describe(
    'Long-term average wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
  ),
  'max_gust?': type('number').describe(
    'Historical daily maximum wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
  ),
  'max_speed?': type('number').describe(
    'Historical daily maximum wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
  ),
})

export type PointPointDailyStatsWindData = typeof PointPointDailyStatsWindDataSchema.infer

export const PointPointDailyStatsDataSchema = type({
  precipitation: PointPointDailyStatsPrecipitationDataSchema,
  temperature: PointPointDailyStatsTemperatureDataSchema,
  wind: PointPointDailyStatsWindDataSchema,
})

export type PointPointDailyStatsData = typeof PointPointDailyStatsDataSchema.infer

export const PointPointDailyDataSchema = type({
  'afternoon?': PointPointDailyAfternoonDataSchema,
  all_day: PointPointDailyAllDayDataSchema,
  astro: PointPointDailyAstroDataSchema,
  'day?': type('File').describe('Datetime in YYYY-MM-DDTHH:MM:SS format.'),
  'evening?': PointPointDailyEveningDataSchema,
  'icon?': type('number.integer').describe(
    'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
  ),
  'morning?': PointPointDailyMorningDataSchema,
  'predictability?': type('number.integer').describe(
    'Weather predictability. Values from 1 (very high predictability) to 5 (very low predictability).\nUnit: 1-5',
  ),
  statistics: PointPointDailyStatsDataSchema,
  'summary?': type('string').describe('Short text summary of the weather, e.g. `Light rain`.'),
  'weather?': type('string').describe(
    'All day string identifier of the weather icon, e.g. `light_rain`.',
  ),
})

export type PointPointDailyData = typeof PointPointDailyDataSchema.infer

export const PointPointDailySchema = type({ data: type(PointPointDailyDataSchema).array() })

export type PointPointDaily = typeof PointPointDailySchema.infer

export const PointPointHourlyCloudCoverDataSchema = type({
  'high?': type('number').describe('Percentage of sky covered by high clouds.\nUnit: \\%'),
  'low?': type('number').describe('Percentage of sky covered by low clouds.\nUnit: \\%'),
  'middle?': type('number').describe('Percentage of sky covered by middle clouds.\nUnit: \\%'),
  'total?': type('number').describe('Unit: \\%'),
})

export type PointPointHourlyCloudCoverData = typeof PointPointHourlyCloudCoverDataSchema.infer

export const PointPointHourlyPrecipitationDataSchema = type({
  'convective?': type('number').describe(
    'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
  ),
  'rainspot?': type('File').describe(
    'Precipitation in the surrounding of queried location. The data is 7x7 ASCII art string, queried location being in the center. Character `#` means there is precipitation, `.` means no precipitation. The distance between neighboring cells is 0.25°.\nUnit: rainspot',
  ),
  'total?': type('number').describe(
    'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
  ),
  'type?': type('File').describe(
    'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
  ),
})

export type PointPointHourlyPrecipitationData = typeof PointPointHourlyPrecipitationDataSchema.infer

export const PointPointHourlyProbDataSchema = type({
  'freeze?': type('number').describe('Unit: \\%'),
  'precipitation?': type('number.integer').describe(
    'Probability of non-zero precipitation.\nUnit: \\%',
  ),
  'storm?': type('number').describe(
    'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
  ),
})

export type PointPointHourlyProbData = typeof PointPointHourlyProbDataSchema.infer

export const PointPointHourlyWindDataSchema = type({
  'angle?': type('number').describe(
    'Wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
  ),
  'dir?': type('File').describe(
    'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
  ),
  'gusts?': type('number').describe('Units: metric = m/s, us = mph, uk = mph, ca = km/h'),
  'speed?': type('number').describe('Units: metric = m/s, us = mph, uk = mph, ca = km/h'),
})

export type PointPointHourlyWindData = typeof PointPointHourlyWindDataSchema.infer

export const PointPointHourlyDataSchema = type({
  'cape?': type('number').describe('Convective available potential energy.\nUnit: J/kg'),
  cloud_cover: PointPointHourlyCloudCoverDataSchema,
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime in YYYY-MM-DDTHH:MM:SS format.'),
  'dew_point?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'evaporation?': type('number').describe(
    'Evaporation of liquid water into water vapor.\nUnit: mm/h',
  ),
  'feels_like?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'humidity?': type('number.integer').describe('Relative humidity.\nUnit: \\%'),
  'icon?': type('number.integer').describe(
    'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: weather_ico0_36',
  ),
  'irradiance?': type('number').describe('Global downward short-wave radiation flux.\nUnit: W/m2'),
  'lftx?': type('number').describe('Surface lifted index.\nUnit: K'),
  'ozone?': type('number').describe('Total column of ozone.\nUnit: Dobson'),
  precipitation: PointPointHourlyPrecipitationDataSchema,
  'pressure?': type('number').describe(
    'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
  ),
  probability: PointPointHourlyProbDataSchema,
  'snow_depth?': type('number').describe(
    'Snow depth.\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
  ),
  'soil_temperature?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'summary?': type('string').describe('Short text summary of the weather, e.g. `Light rain`.'),
  'sunshine_duration?': type('number').describe(
    'Sunshine duration since start of previous hour.\nUnit: s',
  ),
  'surface_temperature?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'temperature?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'uv_index?': type('number').describe(
    'UV index, values from zero (low risk of harm) to 11+ (extreme risk of harm).\nUnit: uv_index',
  ),
  'visibility?': type('number').describe(
    'Visibility.\nUnits: metric = km, us = mi, uk = mi, ca = km',
  ),
  'weather?': type('string').describe('String identifier of the weather icon, e.g. `light_rain`.'),
  wind: PointPointHourlyWindDataSchema,
  'wind_chill?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
})

export type PointPointHourlyData = typeof PointPointHourlyDataSchema.infer

export const PointPointHourlySchema = type({ data: type(PointPointHourlyDataSchema).array() })

export type PointPointHourly = typeof PointPointHourlySchema.infer

export const PointPointMinutelyPrecipitationDataSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime in YYYY-MM-DDTHH:MM:SS format.'),
  'precipitation?': type('number').describe(
    'Minutely precipitation amount (per hour). For the startup tier, showing one value per 10 minutes.\nFor other tiers, showing one value per each minute.\n\nUnit: mm/h',
  ),
})

export type PointPointMinutelyPrecipitationData =
  typeof PointPointMinutelyPrecipitationDataSchema.infer

export const PointPointMinutelySchema = type({
  data: type(PointPointMinutelyPrecipitationDataSchema).array(),
  'summary?': type('string').describe('Text summary about upcoming precipitation.\nUnit: summary'),
})

export type PointPointMinutely = typeof PointPointMinutelySchema.infer

export const PointPointDataSchema = type({
  alerts: PointPointAlertsSchema,
  'current?': PointPointCurrentDataSchema,
  'daily?': PointPointDailySchema,
  elevation: type('number.integer').describe(
    "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
  ),
  'hourly?': PointPointHourlySchema,
  lat: type('string').describe(
    'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
  ),
  lon: type('string').describe(
    'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
  ),
  'minutely?': PointPointMinutelySchema,
  'timezone?': type('string').describe(
    "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
  ),
  units: type('string').describe('Unit system (metric, uk, ca or us)'),
})

export type PointPointData = typeof PointPointDataSchema.infer

export const TimeMachinePointDailyStatsPrecipitationDataSchema = type({
  'avg?': type('number').describe(
    'Long-term average daily precipitation amount.\nUnits: metric = mm/day, us = inches per day, uk = mm/day, ca = mm/day',
  ),
  'probability?': type('number.integer').describe(
    'Long-term average precipitation probability.\nUnit: \\%',
  ),
})

export type TimeMachinePointDailyStatsPrecipitationData =
  typeof TimeMachinePointDailyStatsPrecipitationDataSchema.infer

export const TimeMachinePointDailyStatsTemperatureDataSchema = type({
  'avg?': type('number').describe(
    'Long-term temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'avg_max?': type('number').describe(
    'Long-term daily maximum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'avg_min?': type('number').describe(
    'Long-term daily minimum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'record_max?': type('number').describe(
    'Historical daily maximum.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'record_min?': type('number').describe(
    'Historical daily minimum temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
})

export type TimeMachinePointDailyStatsTemperatureData =
  typeof TimeMachinePointDailyStatsTemperatureDataSchema.infer

export const TimeMachinePointDailyStatsWindDataSchema = type({
  'avg_angle?': type('number').describe('Long-term average wind angle.\nUnit: deg'),
  'avg_dir?': type('File').describe(
    "Long-term average wind direction in 'N', 'NNE', 'NE', ... 'NNW' format.\nUnit: 16dir",
  ),
  'avg_speed?': type('number').describe(
    'Long-term average wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
  ),
  'max_gust?': type('number').describe(
    'Historical daily maximum wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
  ),
  'max_speed?': type('number').describe(
    'Historical daily maximum wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
  ),
})

export type TimeMachinePointDailyStatsWindData =
  typeof TimeMachinePointDailyStatsWindDataSchema.infer

export const TimeMachinePointDailyStatsDataSchema = type({
  precipitation: TimeMachinePointDailyStatsPrecipitationDataSchema,
  temperature: TimeMachinePointDailyStatsTemperatureDataSchema,
  wind: TimeMachinePointDailyStatsWindDataSchema,
})

export type TimeMachinePointDailyStatsData = typeof TimeMachinePointDailyStatsDataSchema.infer

export const TimeMachineTimeMachineCloudCoverDataSchema = type({
  'high?': type('number.integer').describe('Percentage of sky covered by high clouds.\nUnit: %'),
  'low?': type('number.integer').describe('Percentage of sky covered by low clouds.\nUnit: %'),
  'middle?': type('number.integer').describe(
    'Percentage of sky covered by middle clouds.\nUnit: %',
  ),
  'total?': type('number.integer').describe('Percentage of sky covered by clouds.\nUnit: %'),
})

export type TimeMachineTimeMachineCloudCoverData =
  typeof TimeMachineTimeMachineCloudCoverDataSchema.infer

export const TimeMachineTimeMachinePrecipitationDataSchema = type({
  'total?': type('number').describe(
    'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
  ),
  'type?': type('File').describe(
    'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
  ),
})

export type TimeMachineTimeMachinePrecipitationData =
  typeof TimeMachineTimeMachinePrecipitationDataSchema.infer

export const TimeMachineTimeMachineWindDataSchema = type({
  'angle?': type('number.integer').describe(
    'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: deg',
  ),
  'dir?': type('File').describe(
    'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
  ),
  'gusts?': type('number.integer').describe(
    'Wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
  ),
  'speed?': type('number.integer').describe(
    'Wind speed 10 metres above the ground.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
  ),
})

export type TimeMachineTimeMachineWindData = typeof TimeMachineTimeMachineWindDataSchema.infer

export const TimeMachineTimeMachineHourlyDataSchema = type({
  'cape?': type('number.integer').describe('Convective available potential energy.\nUnit: J/kg'),
  cloud_cover: TimeMachineTimeMachineCloudCoverDataSchema,
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime in YYYY-MM-DDTHH:MM:SS format.'),
  'dew_point?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'evaporation?': type('number.integer').describe(
    'Evaporation of liquid water into water vapor.\nUnit: mm/h',
  ),
  'feels_like?': type('number').describe(
    'Feels like temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
  'humidity?': type('number.integer').describe('Relative humidity.\nUnit: \\%'),
  'icon?': type('number.integer').describe(
    'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: N/A',
  ),
  'irradiance?': type('number.integer').describe(
    'Global downward short-wave radiation flux.\nUnit: W/m2',
  ),
  'ozone?': type('number.integer').describe('Total column of ozone.\nUnit: Dobson'),
  precipitation: TimeMachineTimeMachinePrecipitationDataSchema,
  'pressure?': type('number').describe(
    'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
  ),
  'soil_temperature?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'surface_temperature?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'temperature?': type('number').describe('Units: metric = °C, us = °F, uk = °C, ca = °C'),
  'weather?': type('string').describe('String identifier of the weather icon, e.g. `light_rain`.'),
  wind: TimeMachineTimeMachineWindDataSchema,
  'wind_chill?': type('number').describe(
    'Windchill temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
  ),
})

export type TimeMachineTimeMachineHourlyData = typeof TimeMachineTimeMachineHourlyDataSchema.infer

export const TimeMachineTimeMachineSchema = type({
  data: type(TimeMachineTimeMachineHourlyDataSchema).array(),
  elevation: type('number.integer').describe(
    "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
  ),
  lat: type('string').describe(
    'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
  ),
  lon: type('string').describe(
    'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
  ),
  statistics: TimeMachinePointDailyStatsDataSchema,
  'timezone?': type('string').describe(
    "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
  ),
  units: type('string').describe('Unit system (metric, uk, ca or us)'),
})

export type TimeMachineTimeMachine = typeof TimeMachineTimeMachineSchema.infer

export const UnitsSchema = type("'auto' | 'metric' | 'us' | 'uk' | 'ca'").describe(
  'An enumeration.',
)

export type Units = typeof UnitsSchema.infer

export const APIKeyHeaderSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }

export const getAirQualityHandler = defineHandler({
  query: {
    '~standard': type({
      'place_id?': type('string').describe(
        'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
      ),
      'lat?': type('string').describe('Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4'),
      'lon?': type('string').describe('Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4'),
      'timezone?': type('string').describe(
        'Timezone to be used for the date fields. If not specified, local timezone of the forecast location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
      ),
      'key?': type('string').describe(
        'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
      ),
    })['~standard'],
  },
  response: { '~standard': AirQualityPointDataSchema['~standard'] },
})

export const getFindPlacesHandler = defineHandler({
  query: {
    '~standard': type({
      text: type('string').describe('Place name or ZIP code'),
      'language?': LanguageSchema.describe(
        'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
      ),
      'key?': type('string').describe(
        'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
      ),
    })['~standard'],
  },
  response: { '~standard': type(FindPlacesModelSchema).array()['~standard'] },
})

export const getFindPlacesPrefixHandler = defineHandler({
  query: {
    '~standard': type({
      text: type('string').describe('Place name or ZIP code'),
      'language?': LanguageSchema.describe(
        'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
      ),
      'key?': type('string').describe(
        'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
      ),
    })['~standard'],
  },
  response: { '~standard': type(FindPlacesModelSchema).array()['~standard'] },
})

export const getMapHandler = defineHandler({
  query: {
    '~standard': type({
      'tile_x?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The X coordinate of Google Maps tile'),
      'tile_y?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The Y coordinate of Google Maps tile'),
      'tile_zoom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The zoom level of Google Maps tile'),
      'min_lat?': type('string').describe(
        'Minimal latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.2\n',
      ),
      'min_lon?': type('string').describe(
        'Minimal longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.2\n',
      ),
      'max_lat?': type('string').describe(
        'Maximal latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.2.\n',
      ),
      'max_lon?': type('string').describe(
        'Maximal longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.2\n',
      ),
      variable: type('string').describe(
        'Name of the variable for your map. Available values are:\n\n* `temperature`: Temperature 2 metres above ground\n* `feels_like_temperature`: Feels like temperature\n* `clouds`: Percentage of sky covered by clouds\n* `precipitation`: Total precipitation amount accumulated since last hour\n* `wind_speed`: Wind speed 10 metres above the ground\n* `wind_gust`: Wind gust speed\n* `pressure`: Atmospheric pressure at mean sea level\n* `humidity`: Relative humidity\n* `wave_height`: Wave height\n* `wave_period`: Wave period\n* `sea_temperature`: Sea temperature (available only for +-24 hours)\n* `air_quality`: Air quality index\n* `ozone_surface`: Ozone at surface level\n* `ozone_total`: Total column ozone\n* `no2`: Nitrogen dioxide at surface level\n* `pm2.5`: Particulate matter d < 2.5 µm (PM2.5)\n',
      ),
      datetime: type('string').describe(
        'There are two ways to specify date and time for your map:\n\n1. Datetime in `YYYY-MM-DDTHH:MM` format and `UTC` timezone, e.g. `2021-08-24T12:00`\n2. Offset from current time in `[+-]<minutes|hours|days>` format, e.g. `+10minutes`, `-2hours` or `+1days`\n',
      ),
      'key?': type('string').describe(
        'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
      ),
    })['~standard'],
  },
})

export const getNearestPlaceHandler = defineHandler({
  query: {
    '~standard': type({
      lat: type('string').describe('Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4'),
      lon: type('string').describe('Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4'),
      'language?': LanguageSchema.describe(
        'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
      ),
      'key?': type('string').describe(
        'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
      ),
    })['~standard'],
  },
  response: { '~standard': FindPlacesModelSchema['~standard'] },
})

export const getPointHandler = defineHandler({
  query: {
    '~standard': type({
      'place_id?': type('string').describe(
        'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
      ),
      'lat?': type('string').describe('Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4'),
      'lon?': type('string').describe('Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4'),
      'sections?': type('string').describe(
        'Sections to be included in the response. You can specify more section by separating the values with a comma. The available values are:\n\n* ``current``: Current weather situation\n* ``daily``: Forecasts for each whole day, without the daily parts\n* ``daily-parts``: Forecasts for each whole day, morning, afternoon and evening\n    * Important: forecast for the morning, afternoon and evening is available only for the first\n      7 days in the forecast\n* ``hourly``: Forecasts with hourly resolution\n* ``minutely``: Precipitation forecast with 1 minute resolution\n* ``alerts``: The weather alerts\n* ``all``: All sections\n',
      ),
      'timezone?': type('string').describe(
        'Timezone to be used for the date fields. If not specified, local timezone of the forecast location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
      ),
      'language?': LanguageSchema.describe(
        'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
      ),
      'units?': UnitsSchema.describe(
        'Unit system to be used. The available values are:\n\n* `auto`: Select the system automatically, based on the forecast location.\n* `metric`: Metric (SI) units (`°C`, `mm/h`, `m/s`, `cm`, `km`, `hPa`).\n* `us`: Imperial units (`°F`, `in/h`, `mph`, `in`, `mi`, `Hg`).\n* `uk`: Same as ``metric``, except that visibility is in `miles` and wind speeds are in `mph`.\n* `ca`: Same as ``metric``, except that wind speeds are in `km/h` and pressure is in `kPa`.\n',
      ),
      'key?': type('string').describe(
        'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
      ),
    })['~standard'],
  },
  response: { '~standard': PointPointDataSchema['~standard'] },
})

export const getTimeMachineHandler = defineHandler({
  query: {
    '~standard': type({
      'place_id?': type('string').describe(
        'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
      ),
      'lat?': type('string').describe('Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4'),
      'lon?': type('string').describe('Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe(
        'The UTC day of the data in the past. Specify in `YYYY-MM-DD` format, e.g. `2021-08-24`.\n',
      ),
      'timezone?': type('string').describe(
        'Timezone to be used for the date fields. If not specified, local timezone of the location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
      ),
      'units?': UnitsSchema.describe(
        'Unit system to be used. The available values are:\n\n* `auto`: Select the system automatically, based on the forecast location.\n* `metric`: Metric (SI) units (`°C`, `mm/h`, `m/s`, `cm`, `km`, `hPa`).\n* `us`: Imperial units (`°F`, `in/h`, `mph`, `in`, `mi`, `Hg`).\n* `uk`: Same as ``metric``, except that visibility is in `miles` and wind speeds are in `mph`.\n* `ca`: Same as ``metric``, except that wind speeds are in `km/h` and pressure is in `kPa`.\n',
      ),
      'key?': type('string').describe(
        'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
      ),
    })['~standard'],
  },
  response: { '~standard': TimeMachineTimeMachineSchema['~standard'] },
})
