import { Type, type Static } from 'typebox'

export const AirQualityPointHourlyDataSchema = Type.Object(
  {
    aerosol_550: Type.Optional(
      Type.Number({ description: 'Total aerosol optical depth at 550 nm.\nUnit: dimensionless' }),
    ),
    air_quality: Type.Optional(
      Type.Number({
        description:
          'Air quality index. The following values can appear:\n\n* 1 - Very good\n* 2 - Good\n* 3 - Medium\n* 4 - Poor\n* 5 - Very poor\n* 6 - Extremely poor\n\nUnit: index',
      }),
    ),
    co_surface: Type.Optional(
      Type.Number({ description: 'Carbon monoxide at surface level.\nUnit: µg/m3' }),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
        examples: ['2022-03-30T18:00:00'],
      }),
    ),
    dust_550nm: Type.Optional(
      Type.Number({ description: 'Dust aerosol optical depth at 550 nm.\nUnit: dimensionless' }),
    ),
    dust_mixing_ratio_05: Type.Optional(
      Type.Number({ description: 'Dust aerosol (0.55 - 0.9 µm) mixing ratio.\nUnit: kg/kg' }),
    ),
    no2_surface: Type.Optional(
      Type.Number({ description: 'Nitrogen dioxide at surface level.\nUnit: µg/m3' }),
    ),
    no_surface: Type.Optional(
      Type.Number({ description: 'Nitrogen monoxide at surface level.\nUnit: µg/m3' }),
    ),
    ozone_surface: Type.Optional(Type.Number({ description: 'Ozone.\nUnit: µg/m3' })),
    ozone_total: Type.Optional(Type.Number({ description: 'Total column ozone.\nUnit: Dobson' })),
    pm10: Type.Optional(
      Type.Number({ description: 'Particulate matter d < 10 µm (PM10).\nUnit: µg/m3' }),
    ),
    pm25: Type.Optional(
      Type.Number({ description: 'Particulate matter d < 2.5 µm (PM2.5).\nUnit: µg/m3' }),
    ),
    so2_surface: Type.Optional(
      Type.Number({ description: 'Sulphur dioxide at surface level.\nUnit: µg/m3' }),
    ),
  },
  { ref: 'AirQuality_PointHourlyData' },
)

export type AirQualityPointHourlyData = Static<typeof AirQualityPointHourlyDataSchema>

export const AirQualityPointDataSchema = Type.Object(
  {
    data: Type.Array(AirQualityPointHourlyDataSchema),
    elevation: Type.Integer({
      description:
        "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
    }),
    lat: Type.String({
      description:
        'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
    }),
    lon: Type.String({
      description:
        'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
    }),
    timezone: Type.Optional(
      Type.String({
        description:
          "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
      }),
    ),
  },
  { ref: 'AirQuality_PointData' },
)

export type AirQualityPointData = Static<typeof AirQualityPointDataSchema>

export const FindPlacesModelSchema = Type.Object(
  {
    adm_area1: Type.Optional(
      Type.String({
        description: 'first-level administrative area (a US state, for example)',
        default: 'England',
      }),
    ),
    adm_area2: Type.Optional(
      Type.String({
        description: 'second-level administrative area (a US county, for example)',
        default: 'Greater London',
      }),
    ),
    country: Type.Optional(
      Type.String({ description: 'name of the country', default: 'United Kingdom' }),
    ),
    lat: Type.Optional(
      Type.String({
        description:
          'Latitude of the point, always in the format \\<float><N/S>, for example ``23.5S``',
        default: '23.2N',
      }),
    ),
    lon: Type.Optional(
      Type.String({
        description:
          'Longitude of the point, always in format \\<float><E/W>, for example ``23.5W``',
        default: '15.3E',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'name of the place', default: 'London' })),
    place_id: Type.Optional(
      Type.String({
        description:
          'unique identifier of the place, which can be used in /point and /map endpoints',
        default: 'london',
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description: 'Timezone of the point in tzinfo format.',
        default: 'Europe/London',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The character of the place. May be one of the following values:\n\n* administrative areas (states, counties, districts...): ``administrative_area``\n* country: ``country``\n* a different political entity from a country (for example, a dependent teritory): ``political_entity``\n* villages, towns and cities: ``settlement``\n* air industry locations: ``airbase``, ``airfield``, ``heliport``, ``airport``, ``airport_terminal``\n* places related to water: ``bay``, ``channel``, ``fjord``, ``lake``, ``pond``, ``falls``, ``gulf``,\n    ``harbor``, ``reservoir``, ``sea``, ``dam``, ``cape``, ``island``, ``peninsula``\n* places related to mountain areas: ``hill``, ``mountain``, ``peak``, ``valley``, ``volcano``, ``canyon``\n* other places related to nature: ``park``, ``reserve``, ``resort``, ``desert``\n* places based on postcodes: ``postcode``\n        ',
        default: 'settlement',
      }),
    ),
  },
  { ref: 'FindPlacesModel' },
)

export type FindPlacesModel = Static<typeof FindPlacesModelSchema>

export const GeneralRequestErrorSchema = Type.Object(
  { detail: Type.String() },
  { ref: 'GeneralRequestError' },
)

export type GeneralRequestError = Static<typeof GeneralRequestErrorSchema>

export const ValidationErrorSchema = Type.Object(
  {
    loc: Type.Array(Type.Union([Type.String(), Type.Integer()])),
    msg: Type.String(),
    type: Type.String(),
  },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const LanguageSchema = Type.Union(
  [
    Type.Literal('cs'),
    Type.Literal('en'),
    Type.Literal('de'),
    Type.Literal('es'),
    Type.Literal('fr'),
    Type.Literal('pl'),
    Type.Literal('pt'),
  ],
  { ref: 'Language', description: 'An enumeration.' },
)

export type Language = Static<typeof LanguageSchema>

export const PointPointAlertsSchema = Type.Object(
  { data: Type.Optional(Type.String()) },
  { ref: 'Point_PointAlerts' },
)

export type PointPointAlerts = Static<typeof PointPointAlertsSchema>

export const PointPointCurrentPrecipitationDataSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Number({
        description:
          'Current amount of precipitation.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: prec_str',
      }),
    ),
  },
  { ref: 'Point_PointCurrentPrecipitationData' },
)

export type PointPointCurrentPrecipitationData = Static<
  typeof PointPointCurrentPrecipitationDataSchema
>

export const PointPointCurrentWindDataSchema = Type.Object(
  {
    angle: Type.Optional(
      Type.Number({
        description:
          'Wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      }),
    ),
    dir: Type.Optional(
      Type.String({
        description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      }),
    ),
    gusts: Type.Optional(
      Type.Number({
        description: 'Wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    speed: Type.Optional(
      Type.Number({
        description:
          'Wind speed 10 metres above the ground.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
  },
  { ref: 'Point_PointCurrentWindData' },
)

export type PointPointCurrentWindData = Static<typeof PointPointCurrentWindDataSchema>

export const PointPointCurrentDataSchema = Type.Object(
  {
    cloud_cover: Type.Optional(
      Type.Number({ description: 'Percentage of sky covered by clouds.\nUnit: \\%' }),
    ),
    dew_point: Type.Optional(
      Type.Number({
        description:
          'Current dew point temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    feels_like: Type.Optional(
      Type.Number({
        description: 'Feels like temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    humidity: Type.Optional(Type.Integer({ description: 'Relative humidity.\nUnit: \\%' })),
    icon: Type.Optional(
      Type.String({ description: 'String identifier of current weather icon, e.g. `light_rain`.' }),
    ),
    icon_num: Type.Optional(
      Type.Integer({
        description:
          'Numeric identifier of current weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: weather_ico0_36',
      }),
    ),
    irradiance: Type.Optional(
      Type.Number({ description: 'Global downward short-wave radiation flux.\nUnit: W/m2' }),
    ),
    ozone: Type.Optional(Type.Number({ description: 'Total column of ozone.\nUnit: Dobson' })),
    precipitation: PointPointCurrentPrecipitationDataSchema,
    pressure: Type.Optional(
      Type.Number({
        description:
          'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      }),
    ),
    summary: Type.Optional(
      Type.String({ description: 'Short text summary of current weather, e.g. `Light rain`.' }),
    ),
    temperature: Type.Optional(
      Type.Number({
        description:
          'Current temperature 2 metres above ground.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    uv_index: Type.Optional(
      Type.Number({
        description:
          'UV index, values from zero (low risk of harm) to 11+ (extreme risk of harm).\nUnit: uv_index',
      }),
    ),
    visibility: Type.Optional(
      Type.Number({ description: 'Visibility.\nUnits: metric = km, us = mi, uk = mi, ca = km' }),
    ),
    wind: PointPointCurrentWindDataSchema,
    wind_chill: Type.Optional(
      Type.Number({
        description: 'Windchill temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { ref: 'Point_PointCurrentData' },
)

export type PointPointCurrentData = Static<typeof PointPointCurrentDataSchema>

export const PointPointDailyAfternoonCloudCoverDataSchema = Type.Object(
  {
    high: Type.Optional(
      Type.Number({
        description: 'Percentage of sky covered by high clouds. (afternoon avg)\nUnit: \\%',
      }),
    ),
    low: Type.Optional(
      Type.Number({
        description: 'Percentage of sky covered by low clouds. (afternoon avg)\nUnit: \\%',
      }),
    ),
    middle: Type.Optional(
      Type.Number({
        description: 'Percentage of sky covered by middle clouds. (afternoon avg)\nUnit: \\%',
      }),
    ),
    total: Type.Optional(
      Type.Number({
        description: 'Percentage of sky covered by clouds. (afternoon avg)\nUnit: \\%',
      }),
    ),
  },
  { ref: 'Point_PointDailyAfternoonCloudCoverData' },
)

export type PointPointDailyAfternoonCloudCoverData = Static<
  typeof PointPointDailyAfternoonCloudCoverDataSchema
>

export const PointPointDailyAfternoonPrecipitationDataSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Number({
        description:
          'Total precipitation amount accumulated since last hour. (afternoon sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      }),
    ),
  },
  { ref: 'Point_PointDailyAfternoonPrecipitationData' },
)

export type PointPointDailyAfternoonPrecipitationData = Static<
  typeof PointPointDailyAfternoonPrecipitationDataSchema
>

export const PointPointDailyAfternoonProbDataSchema = Type.Object(
  {
    freeze: Type.Optional(
      Type.Number({
        description: 'Probability the temperature drops below 0 °C. (afternoon avg)\nUnit: %',
      }),
    ),
    precipitation: Type.Optional(
      Type.Integer({ description: 'Probability of non-zero precipitation.\nUnit: \\%' }),
    ),
    storm: Type.Optional(
      Type.Number({
        description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
      }),
    ),
  },
  { ref: 'Point_PointDailyAfternoonProbData' },
)

export type PointPointDailyAfternoonProbData = Static<typeof PointPointDailyAfternoonProbDataSchema>

export const PointPointDailyAfternoonWindDataSchema = Type.Object(
  {
    angle: Type.Optional(
      Type.Number({
        description:
          'Afternoon wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      }),
    ),
    dir: Type.Optional(
      Type.String({
        description:
          'Afternoon wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      }),
    ),
    gusts: Type.Optional(
      Type.Number({
        description:
          'Wind gust speed. (afternoon max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    speed: Type.Optional(
      Type.Number({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' }),
    ),
  },
  { ref: 'Point_PointDailyAfternoonWindData' },
)

export type PointPointDailyAfternoonWindData = Static<typeof PointPointDailyAfternoonWindDataSchema>

export const PointPointDailyAfternoonDataSchema = Type.Object(
  {
    cloud_cover: PointPointDailyAfternoonCloudCoverDataSchema,
    dew_point: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    feels_like: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    humidity: Type.Optional(
      Type.Integer({ description: 'Relative humidity. (afternoon avg)\nUnit: \\%' }),
    ),
    icon: Type.Optional(
      Type.Integer({
        description:
          'Afternoon umeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      }),
    ),
    ozone: Type.Optional(
      Type.Number({ description: 'Total column of ozone. (afternoon avg)\nUnit: Dobson' }),
    ),
    precipitation: PointPointDailyAfternoonPrecipitationDataSchema,
    pressure: Type.Optional(
      Type.Number({
        description:
          'Atmospheric pressure at mean sea level. (afternoon avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      }),
    ),
    probability: PointPointDailyAfternoonProbDataSchema,
    snow_depth: Type.Optional(
      Type.Number({
        description: 'Snow depth. (afternoon avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
      }),
    ),
    soil_temperature: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    surface_temperature: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    temperature: Type.Optional(
      Type.Number({
        description:
          'Temperature 2 metres above ground. (afternoon avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    visibility: Type.Optional(
      Type.Number({
        description: 'Visibility. (afternoon avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
      }),
    ),
    weather: Type.Optional(
      Type.String({
        description: 'Afternoon day string identifier of the weather icon, e.g. `light_rain`.',
      }),
    ),
    wind: PointPointDailyAfternoonWindDataSchema,
    wind_chill: Type.Optional(
      Type.Number({
        description:
          'Temperature 2 metres above ground. (afternoon avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { ref: 'Point_PointDailyAfternoonData' },
)

export type PointPointDailyAfternoonData = Static<typeof PointPointDailyAfternoonDataSchema>

export const PointPointDailyAllDayCloudCoverDataSchema = Type.Object(
  {
    high: Type.Optional(
      Type.Number({
        description: 'Percentage of sky covered by high clouds. (allday avg)\nUnit: \\%',
      }),
    ),
    low: Type.Optional(
      Type.Number({
        description: 'Percentage of sky covered by low clouds. (allday avg)\nUnit: \\%',
      }),
    ),
    middle: Type.Optional(
      Type.Number({
        description: 'Percentage of sky covered by middle clouds. (allday avg)\nUnit: \\%',
      }),
    ),
    total: Type.Optional(
      Type.Number({ description: 'Percentage of sky covered by clouds. (allday avg)\nUnit: \\%' }),
    ),
  },
  { ref: 'Point_PointDailyAllDayCloudCoverData' },
)

export type PointPointDailyAllDayCloudCoverData = Static<
  typeof PointPointDailyAllDayCloudCoverDataSchema
>

export const PointPointDailyAllDayPrecipitationDataSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Number({
        description:
          'Total precipitation amount accumulated since last hour. (allday sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      }),
    ),
  },
  { ref: 'Point_PointDailyAllDayPrecipitationData' },
)

export type PointPointDailyAllDayPrecipitationData = Static<
  typeof PointPointDailyAllDayPrecipitationDataSchema
>

export const PointPointDailyAllDayProbDataSchema = Type.Object(
  {
    freeze: Type.Optional(
      Type.Number({
        description: 'Probability the temperature drops below 0 °C. (allday avg)\nUnit: %',
      }),
    ),
    precipitation: Type.Optional(
      Type.Integer({ description: 'Probability of non-zero precipitation.\nUnit: \\%' }),
    ),
    storm: Type.Optional(
      Type.Number({
        description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
      }),
    ),
  },
  { ref: 'Point_PointDailyAllDayProbData' },
)

export type PointPointDailyAllDayProbData = Static<typeof PointPointDailyAllDayProbDataSchema>

export const PointPointDailyAllDayWindDataSchema = Type.Object(
  {
    angle: Type.Optional(
      Type.Number({
        description:
          'All day wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      }),
    ),
    dir: Type.Optional(
      Type.String({
        description: 'All day wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      }),
    ),
    gusts: Type.Optional(
      Type.Number({
        description:
          'Wind gust speed. (allday max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    speed: Type.Optional(
      Type.Number({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' }),
    ),
  },
  { ref: 'Point_PointDailyAllDayWindData' },
)

export type PointPointDailyAllDayWindData = Static<typeof PointPointDailyAllDayWindDataSchema>

export const PointPointDailyAllDayDataSchema = Type.Object(
  {
    cloud_cover: PointPointDailyAllDayCloudCoverDataSchema,
    dew_point: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    dew_point_max: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    dew_point_min: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    feels_like: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    feels_like_max: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    feels_like_min: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    humidity: Type.Optional(
      Type.Integer({ description: 'Relative humidity. (allday avg)\nUnit: \\%' }),
    ),
    icon: Type.Optional(
      Type.Integer({
        description:
          'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      }),
    ),
    ozone: Type.Optional(
      Type.Number({ description: 'Total column of ozone. (allday avg)\nUnit: Dobson' }),
    ),
    precipitation: PointPointDailyAllDayPrecipitationDataSchema,
    pressure: Type.Optional(
      Type.Number({
        description:
          'Atmospheric pressure at mean sea level. (allday avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      }),
    ),
    probability: PointPointDailyAllDayProbDataSchema,
    snow_depth: Type.Optional(
      Type.Number({
        description: 'Snow depth. (allday avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
      }),
    ),
    soil_temperature: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    soil_temperature_max: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    soil_temperature_min: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    surface_temperature: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    surface_temperature_max: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    surface_temperature_min: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    temperature: Type.Optional(
      Type.Number({
        description:
          'Temperature 2 metres above ground. (allday avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    temperature_max: Type.Optional(
      Type.Number({
        description:
          'Temperature 2 metres above ground. (allday max)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    temperature_min: Type.Optional(
      Type.Number({
        description:
          'Temperature 2 metres above ground. (allday min)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    visibility: Type.Optional(
      Type.Number({
        description: 'Visibility. (allday avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
      }),
    ),
    weather: Type.Optional(
      Type.String({
        description: 'All day string identifier of the weather icon, e.g. `light_rain`.',
      }),
    ),
    wind: PointPointDailyAllDayWindDataSchema,
    wind_chill: Type.Optional(
      Type.Number({
        description:
          'Temperature 2 metres above ground. (allday avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    wind_chill_max: Type.Optional(
      Type.Number({
        description:
          'Temperature 2 metres above ground. (allday max)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    wind_chill_min: Type.Optional(
      Type.Number({
        description:
          'Temperature 2 metres above ground. (allday min)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { ref: 'Point_PointDailyAllDayData' },
)

export type PointPointDailyAllDayData = Static<typeof PointPointDailyAllDayDataSchema>

export const PointPointDailyMoonDataSchema = Type.Object(
  {
    always_down: Type.Optional(
      Type.Boolean({ description: 'True if the moon never rises on given day, false otherwise.' }),
    ),
    always_up: Type.Optional(
      Type.Boolean({ description: 'True if the moon never sets on given day, false otherwise.' }),
    ),
    phase: Type.Optional(
      Type.String({
        description:
          "Name of the moon phase, one of 'new_moon', 'first_quarter', 'full_moon', 'last_quarter'.",
      }),
    ),
    rise: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime of the moonrise or null if the moon does not rise on given day.',
        examples: ['2022-03-30T18:00:00'],
      }),
    ),
    set: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime of the moonset or null if the moon does not set on given day.',
        examples: ['2022-03-30T18:00:00'],
      }),
    ),
  },
  { ref: 'Point_PointDailyMoonData' },
)

export type PointPointDailyMoonData = Static<typeof PointPointDailyMoonDataSchema>

export const PointPointDailySunDataSchema = Type.Object(
  {
    always_down: Type.Optional(
      Type.Boolean({
        description: 'True if the sun never rises on given day (polar night), false otherwise.',
      }),
    ),
    always_up: Type.Optional(
      Type.Boolean({
        description: 'True if the sun never sets on given day (polar day), false otherwise.',
      }),
    ),
    rise: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime of the sunrise or null during polar day/night.',
        examples: ['2022-03-30T18:00:00'],
      }),
    ),
    set: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime of the sunset or null during polar day/night.',
        examples: ['2022-03-30T18:00:00'],
      }),
    ),
  },
  { ref: 'Point_PointDailySunData' },
)

export type PointPointDailySunData = Static<typeof PointPointDailySunDataSchema>

export const PointPointDailyAstroDataSchema = Type.Object(
  { moon: PointPointDailyMoonDataSchema, sun: PointPointDailySunDataSchema },
  { ref: 'Point_PointDailyAstroData' },
)

export type PointPointDailyAstroData = Static<typeof PointPointDailyAstroDataSchema>

export const PointPointDailyEveningCloudCoverDataSchema = Type.Object(
  {
    high: Type.Optional(
      Type.Number({
        description: 'Percentage of sky covered by high clouds. (evening avg)\nUnit: \\%',
      }),
    ),
    low: Type.Optional(
      Type.Number({
        description: 'Percentage of sky covered by low clouds. (evening avg)\nUnit: \\%',
      }),
    ),
    middle: Type.Optional(
      Type.Number({
        description: 'Percentage of sky covered by middle clouds. (evening avg)\nUnit: \\%',
      }),
    ),
    total: Type.Optional(
      Type.Number({ description: 'Percentage of sky covered by clouds. (evening avg)\nUnit: \\%' }),
    ),
  },
  { ref: 'Point_PointDailyEveningCloudCoverData' },
)

export type PointPointDailyEveningCloudCoverData = Static<
  typeof PointPointDailyEveningCloudCoverDataSchema
>

export const PointPointDailyEveningPrecipitationDataSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Number({
        description:
          'Total precipitation amount accumulated since last hour. (evening sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      }),
    ),
  },
  { ref: 'Point_PointDailyEveningPrecipitationData' },
)

export type PointPointDailyEveningPrecipitationData = Static<
  typeof PointPointDailyEveningPrecipitationDataSchema
>

export const PointPointDailyEveningProbDataSchema = Type.Object(
  {
    freeze: Type.Optional(
      Type.Number({
        description: 'Probability the temperature drops below 0 °C. (evening avg)\nUnit: %',
      }),
    ),
    precipitation: Type.Optional(
      Type.Integer({ description: 'Probability of non-zero precipitation.\nUnit: \\%' }),
    ),
    storm: Type.Optional(
      Type.Number({
        description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
      }),
    ),
  },
  { ref: 'Point_PointDailyEveningProbData' },
)

export type PointPointDailyEveningProbData = Static<typeof PointPointDailyEveningProbDataSchema>

export const PointPointDailyEveningWindDataSchema = Type.Object(
  {
    angle: Type.Optional(
      Type.Number({
        description:
          'Evening wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      }),
    ),
    dir: Type.Optional(
      Type.String({
        description: 'Evening wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      }),
    ),
    gusts: Type.Optional(
      Type.Number({
        description:
          'Wind gust speed. (evening max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    speed: Type.Optional(
      Type.Number({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' }),
    ),
  },
  { ref: 'Point_PointDailyEveningWindData' },
)

export type PointPointDailyEveningWindData = Static<typeof PointPointDailyEveningWindDataSchema>

export const PointPointDailyEveningDataSchema = Type.Object(
  {
    cloud_cover: PointPointDailyEveningCloudCoverDataSchema,
    dew_point: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    feels_like: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    humidity: Type.Optional(
      Type.Integer({ description: 'Relative humidity. (evening avg)\nUnit: \\%' }),
    ),
    icon: Type.Optional(
      Type.Integer({
        description:
          'Evening numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      }),
    ),
    ozone: Type.Optional(
      Type.Number({ description: 'Total column of ozone. (evening avg)\nUnit: Dobson' }),
    ),
    precipitation: PointPointDailyEveningPrecipitationDataSchema,
    pressure: Type.Optional(
      Type.Number({
        description:
          'Atmospheric pressure at mean sea level. (evening avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      }),
    ),
    probability: PointPointDailyEveningProbDataSchema,
    snow_depth: Type.Optional(
      Type.Number({
        description: 'Snow depth. (evening avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
      }),
    ),
    soil_temperature: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    surface_temperature: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    temperature: Type.Optional(
      Type.Number({
        description:
          'Temperature 2 metres above ground. (evening avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    visibility: Type.Optional(
      Type.Number({
        description: 'Visibility. (evening avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
      }),
    ),
    weather: Type.Optional(
      Type.String({
        description: 'Evening day string identifier of the weather icon, e.g. `light_rain`.',
      }),
    ),
    wind: PointPointDailyEveningWindDataSchema,
    wind_chill: Type.Optional(
      Type.Number({
        description:
          'Temperature 2 metres above ground. (evening avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { ref: 'Point_PointDailyEveningData' },
)

export type PointPointDailyEveningData = Static<typeof PointPointDailyEveningDataSchema>

export const PointPointDailyMorningCloudCoverDataSchema = Type.Object(
  {
    high: Type.Optional(
      Type.Number({
        description: 'Percentage of sky covered by high clouds. (morning avg)\nUnit: \\%',
      }),
    ),
    low: Type.Optional(
      Type.Number({
        description: 'Percentage of sky covered by low clouds. (morning avg)\nUnit: \\%',
      }),
    ),
    middle: Type.Optional(
      Type.Number({
        description: 'Percentage of sky covered by middle clouds. (morning avg)\nUnit: \\%',
      }),
    ),
    total: Type.Optional(
      Type.Number({ description: 'Percentage of sky covered by clouds. (morning avg)\nUnit: \\%' }),
    ),
  },
  { ref: 'Point_PointDailyMorningCloudCoverData' },
)

export type PointPointDailyMorningCloudCoverData = Static<
  typeof PointPointDailyMorningCloudCoverDataSchema
>

export const PointPointDailyMorningPrecipitationDataSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Number({
        description:
          'Total precipitation amount accumulated since last hour. (morning sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      }),
    ),
  },
  { ref: 'Point_PointDailyMorningPrecipitationData' },
)

export type PointPointDailyMorningPrecipitationData = Static<
  typeof PointPointDailyMorningPrecipitationDataSchema
>

export const PointPointDailyMorningProbDataSchema = Type.Object(
  {
    freeze: Type.Optional(
      Type.Number({
        description: 'Probability the temperature drops below 0 °C. (morning avg)\nUnit: %',
      }),
    ),
    precipitation: Type.Optional(
      Type.Integer({ description: 'Probability of non-zero precipitation.\nUnit: \\%' }),
    ),
    storm: Type.Optional(
      Type.Number({
        description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
      }),
    ),
  },
  { ref: 'Point_PointDailyMorningProbData' },
)

export type PointPointDailyMorningProbData = Static<typeof PointPointDailyMorningProbDataSchema>

export const PointPointDailyMorningWindDataSchema = Type.Object(
  {
    angle: Type.Optional(
      Type.Number({
        description:
          'Morning wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      }),
    ),
    dir: Type.Optional(
      Type.String({
        description: 'Morning wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      }),
    ),
    gusts: Type.Optional(
      Type.Number({
        description:
          'Wind gust speed. (morning max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    speed: Type.Optional(
      Type.Number({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' }),
    ),
  },
  { ref: 'Point_PointDailyMorningWindData' },
)

export type PointPointDailyMorningWindData = Static<typeof PointPointDailyMorningWindDataSchema>

export const PointPointDailyMorningDataSchema = Type.Object(
  {
    cloud_cover: PointPointDailyMorningCloudCoverDataSchema,
    dew_point: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    feels_like: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    humidity: Type.Optional(
      Type.Integer({ description: 'Relative humidity. (morning avg)\nUnit: \\%' }),
    ),
    icon: Type.Optional(
      Type.Integer({
        description:
          'Morning numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      }),
    ),
    ozone: Type.Optional(
      Type.Number({ description: 'Total column of ozone. (morning avg)\nUnit: Dobson' }),
    ),
    precipitation: PointPointDailyMorningPrecipitationDataSchema,
    pressure: Type.Optional(
      Type.Number({
        description:
          'Atmospheric pressure at mean sea level. (morning avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      }),
    ),
    probability: PointPointDailyMorningProbDataSchema,
    snow_depth: Type.Optional(
      Type.Number({
        description: 'Snow depth. (morning avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
      }),
    ),
    soil_temperature: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    surface_temperature: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    temperature: Type.Optional(
      Type.Number({
        description:
          'Temperature 2 metres above ground. (morning avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    visibility: Type.Optional(
      Type.Number({
        description: 'Visibility. (morning avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
      }),
    ),
    weather: Type.Optional(
      Type.String({
        description: 'Morning day string identifier of the weather icon, e.g. `light_rain`.',
      }),
    ),
    wind: PointPointDailyMorningWindDataSchema,
    wind_chill: Type.Optional(
      Type.Number({
        description:
          'Temperature 2 metres above ground. (morning avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { ref: 'Point_PointDailyMorningData' },
)

export type PointPointDailyMorningData = Static<typeof PointPointDailyMorningDataSchema>

export const PointPointDailyStatsPrecipitationDataSchema = Type.Object(
  {
    avg: Type.Optional(
      Type.Number({
        description:
          'Long-term average daily precipitation amount.\nUnits: metric = mm/day, us = inches per day, uk = mm/day, ca = mm/day',
      }),
    ),
    probability: Type.Optional(
      Type.Integer({ description: 'Long-term average precipitation probability.\nUnit: \\%' }),
    ),
  },
  { ref: 'Point_PointDailyStatsPrecipitationData' },
)

export type PointPointDailyStatsPrecipitationData = Static<
  typeof PointPointDailyStatsPrecipitationDataSchema
>

export const PointPointDailyStatsTemperatureDataSchema = Type.Object(
  {
    avg: Type.Optional(
      Type.Number({
        description:
          'Long-term temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    avg_max: Type.Optional(
      Type.Number({
        description:
          'Long-term daily maximum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    avg_min: Type.Optional(
      Type.Number({
        description:
          'Long-term daily minimum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    record_max: Type.Optional(
      Type.Number({
        description: 'Historical daily maximum.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    record_min: Type.Optional(
      Type.Number({
        description:
          'Historical daily minimum temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { ref: 'Point_PointDailyStatsTemperatureData' },
)

export type PointPointDailyStatsTemperatureData = Static<
  typeof PointPointDailyStatsTemperatureDataSchema
>

export const PointPointDailyStatsWindDataSchema = Type.Object(
  {
    avg_angle: Type.Optional(
      Type.Number({ description: 'Long-term average wind angle.\nUnit: deg' }),
    ),
    avg_dir: Type.Optional(
      Type.String({
        description:
          "Long-term average wind direction in 'N', 'NNE', 'NE', ... 'NNW' format.\nUnit: 16dir",
      }),
    ),
    avg_speed: Type.Optional(
      Type.Number({
        description:
          'Long-term average wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    max_gust: Type.Optional(
      Type.Number({
        description:
          'Historical daily maximum wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    max_speed: Type.Optional(
      Type.Number({
        description:
          'Historical daily maximum wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
  },
  { ref: 'Point_PointDailyStatsWindData' },
)

export type PointPointDailyStatsWindData = Static<typeof PointPointDailyStatsWindDataSchema>

export const PointPointDailyStatsDataSchema = Type.Object(
  {
    precipitation: PointPointDailyStatsPrecipitationDataSchema,
    temperature: PointPointDailyStatsTemperatureDataSchema,
    wind: PointPointDailyStatsWindDataSchema,
  },
  { ref: 'Point_PointDailyStatsData' },
)

export type PointPointDailyStatsData = Static<typeof PointPointDailyStatsDataSchema>

export const PointPointDailyDataSchema = Type.Object(
  {
    afternoon: Type.Optional(PointPointDailyAfternoonDataSchema),
    all_day: PointPointDailyAllDayDataSchema,
    astro: PointPointDailyAstroDataSchema,
    day: Type.Optional(Type.String({ description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.' })),
    evening: Type.Optional(PointPointDailyEveningDataSchema),
    icon: Type.Optional(
      Type.Integer({
        description:
          'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      }),
    ),
    morning: Type.Optional(PointPointDailyMorningDataSchema),
    predictability: Type.Optional(
      Type.Integer({
        description:
          'Weather predictability. Values from 1 (very high predictability) to 5 (very low predictability).\nUnit: 1-5',
      }),
    ),
    statistics: PointPointDailyStatsDataSchema,
    summary: Type.Optional(
      Type.String({ description: 'Short text summary of the weather, e.g. `Light rain`.' }),
    ),
    weather: Type.Optional(
      Type.String({
        description: 'All day string identifier of the weather icon, e.g. `light_rain`.',
      }),
    ),
  },
  { ref: 'Point_PointDailyData' },
)

export type PointPointDailyData = Static<typeof PointPointDailyDataSchema>

export const PointPointDailySchema = Type.Object(
  { data: Type.Array(PointPointDailyDataSchema) },
  { ref: 'Point_PointDaily' },
)

export type PointPointDaily = Static<typeof PointPointDailySchema>

export const PointPointHourlyCloudCoverDataSchema = Type.Object(
  {
    high: Type.Optional(
      Type.Number({ description: 'Percentage of sky covered by high clouds.\nUnit: \\%' }),
    ),
    low: Type.Optional(
      Type.Number({ description: 'Percentage of sky covered by low clouds.\nUnit: \\%' }),
    ),
    middle: Type.Optional(
      Type.Number({ description: 'Percentage of sky covered by middle clouds.\nUnit: \\%' }),
    ),
    total: Type.Optional(Type.Number({ description: 'Unit: \\%' })),
  },
  { ref: 'Point_PointHourlyCloudCoverData' },
)

export type PointPointHourlyCloudCoverData = Static<typeof PointPointHourlyCloudCoverDataSchema>

export const PointPointHourlyPrecipitationDataSchema = Type.Object(
  {
    convective: Type.Optional(
      Type.Number({
        description:
          'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    rainspot: Type.Optional(
      Type.String({
        description:
          'Precipitation in the surrounding of queried location. The data is 7x7 ASCII art string, queried location being in the center. Character `#` means there is precipitation, `.` means no precipitation. The distance between neighboring cells is 0.25°.\nUnit: rainspot',
      }),
    ),
    total: Type.Optional(
      Type.Number({
        description:
          'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      }),
    ),
  },
  { ref: 'Point_PointHourlyPrecipitationData' },
)

export type PointPointHourlyPrecipitationData = Static<
  typeof PointPointHourlyPrecipitationDataSchema
>

export const PointPointHourlyProbDataSchema = Type.Object(
  {
    freeze: Type.Optional(Type.Number({ description: 'Unit: \\%' })),
    precipitation: Type.Optional(
      Type.Integer({ description: 'Probability of non-zero precipitation.\nUnit: \\%' }),
    ),
    storm: Type.Optional(
      Type.Number({
        description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
      }),
    ),
  },
  { ref: 'Point_PointHourlyProbData' },
)

export type PointPointHourlyProbData = Static<typeof PointPointHourlyProbDataSchema>

export const PointPointHourlyWindDataSchema = Type.Object(
  {
    angle: Type.Optional(
      Type.Number({
        description:
          'Wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      }),
    ),
    dir: Type.Optional(
      Type.String({
        description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      }),
    ),
    gusts: Type.Optional(
      Type.Number({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' }),
    ),
    speed: Type.Optional(
      Type.Number({ description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h' }),
    ),
  },
  { ref: 'Point_PointHourlyWindData' },
)

export type PointPointHourlyWindData = Static<typeof PointPointHourlyWindDataSchema>

export const PointPointHourlyDataSchema = Type.Object(
  {
    cape: Type.Optional(
      Type.Number({ description: 'Convective available potential energy.\nUnit: J/kg' }),
    ),
    cloud_cover: PointPointHourlyCloudCoverDataSchema,
    date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
        examples: ['2022-03-30T18:00:00'],
      }),
    ),
    dew_point: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    evaporation: Type.Optional(
      Type.Number({ description: 'Evaporation of liquid water into water vapor.\nUnit: mm/h' }),
    ),
    feels_like: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    humidity: Type.Optional(Type.Integer({ description: 'Relative humidity.\nUnit: \\%' })),
    icon: Type.Optional(
      Type.Integer({
        description:
          'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: weather_ico0_36',
      }),
    ),
    irradiance: Type.Optional(
      Type.Number({ description: 'Global downward short-wave radiation flux.\nUnit: W/m2' }),
    ),
    lftx: Type.Optional(Type.Number({ description: 'Surface lifted index.\nUnit: K' })),
    ozone: Type.Optional(Type.Number({ description: 'Total column of ozone.\nUnit: Dobson' })),
    precipitation: PointPointHourlyPrecipitationDataSchema,
    pressure: Type.Optional(
      Type.Number({
        description:
          'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      }),
    ),
    probability: PointPointHourlyProbDataSchema,
    snow_depth: Type.Optional(
      Type.Number({ description: 'Snow depth.\nUnits: metric = cm, us = inch, uk = cm, ca = cm' }),
    ),
    soil_temperature: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    summary: Type.Optional(
      Type.String({ description: 'Short text summary of the weather, e.g. `Light rain`.' }),
    ),
    sunshine_duration: Type.Optional(
      Type.Number({ description: 'Sunshine duration since start of previous hour.\nUnit: s' }),
    ),
    surface_temperature: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    temperature: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    uv_index: Type.Optional(
      Type.Number({
        description:
          'UV index, values from zero (low risk of harm) to 11+ (extreme risk of harm).\nUnit: uv_index',
      }),
    ),
    visibility: Type.Optional(
      Type.Number({ description: 'Visibility.\nUnits: metric = km, us = mi, uk = mi, ca = km' }),
    ),
    weather: Type.Optional(
      Type.String({ description: 'String identifier of the weather icon, e.g. `light_rain`.' }),
    ),
    wind: PointPointHourlyWindDataSchema,
    wind_chill: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
  },
  { ref: 'Point_PointHourlyData' },
)

export type PointPointHourlyData = Static<typeof PointPointHourlyDataSchema>

export const PointPointHourlySchema = Type.Object(
  { data: Type.Array(PointPointHourlyDataSchema) },
  { ref: 'Point_PointHourly' },
)

export type PointPointHourly = Static<typeof PointPointHourlySchema>

export const PointPointMinutelyPrecipitationDataSchema = Type.Object(
  {
    date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
        examples: ['2022-03-30T18:00:00'],
      }),
    ),
    precipitation: Type.Optional(
      Type.Number({
        description:
          'Minutely precipitation amount (per hour). For the startup tier, showing one value per 10 minutes.\nFor other tiers, showing one value per each minute.\n\nUnit: mm/h',
      }),
    ),
  },
  { ref: 'Point_PointMinutelyPrecipitationData' },
)

export type PointPointMinutelyPrecipitationData = Static<
  typeof PointPointMinutelyPrecipitationDataSchema
>

export const PointPointMinutelySchema = Type.Object(
  {
    data: Type.Array(PointPointMinutelyPrecipitationDataSchema),
    summary: Type.Optional(
      Type.String({ description: 'Text summary about upcoming precipitation.\nUnit: summary' }),
    ),
  },
  { ref: 'Point_PointMinutely' },
)

export type PointPointMinutely = Static<typeof PointPointMinutelySchema>

export const PointPointDataSchema = Type.Object(
  {
    alerts: PointPointAlertsSchema,
    current: Type.Optional(PointPointCurrentDataSchema),
    daily: Type.Optional(PointPointDailySchema),
    elevation: Type.Integer({
      description:
        "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
    }),
    hourly: Type.Optional(PointPointHourlySchema),
    lat: Type.String({
      description:
        'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
    }),
    lon: Type.String({
      description:
        'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
    }),
    minutely: Type.Optional(PointPointMinutelySchema),
    timezone: Type.Optional(
      Type.String({
        description:
          "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
      }),
    ),
    units: Type.String({ description: 'Unit system (metric, uk, ca or us)' }),
  },
  { ref: 'Point_PointData' },
)

export type PointPointData = Static<typeof PointPointDataSchema>

export const TimeMachinePointDailyStatsPrecipitationDataSchema = Type.Object(
  {
    avg: Type.Optional(
      Type.Number({
        description:
          'Long-term average daily precipitation amount.\nUnits: metric = mm/day, us = inches per day, uk = mm/day, ca = mm/day',
      }),
    ),
    probability: Type.Optional(
      Type.Integer({ description: 'Long-term average precipitation probability.\nUnit: \\%' }),
    ),
  },
  { ref: 'TimeMachine_PointDailyStatsPrecipitationData' },
)

export type TimeMachinePointDailyStatsPrecipitationData = Static<
  typeof TimeMachinePointDailyStatsPrecipitationDataSchema
>

export const TimeMachinePointDailyStatsTemperatureDataSchema = Type.Object(
  {
    avg: Type.Optional(
      Type.Number({
        description:
          'Long-term temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    avg_max: Type.Optional(
      Type.Number({
        description:
          'Long-term daily maximum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    avg_min: Type.Optional(
      Type.Number({
        description:
          'Long-term daily minimum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    record_max: Type.Optional(
      Type.Number({
        description: 'Historical daily maximum.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    record_min: Type.Optional(
      Type.Number({
        description:
          'Historical daily minimum temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { ref: 'TimeMachine_PointDailyStatsTemperatureData' },
)

export type TimeMachinePointDailyStatsTemperatureData = Static<
  typeof TimeMachinePointDailyStatsTemperatureDataSchema
>

export const TimeMachinePointDailyStatsWindDataSchema = Type.Object(
  {
    avg_angle: Type.Optional(
      Type.Number({ description: 'Long-term average wind angle.\nUnit: deg' }),
    ),
    avg_dir: Type.Optional(
      Type.String({
        description:
          "Long-term average wind direction in 'N', 'NNE', 'NE', ... 'NNW' format.\nUnit: 16dir",
      }),
    ),
    avg_speed: Type.Optional(
      Type.Number({
        description:
          'Long-term average wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    max_gust: Type.Optional(
      Type.Number({
        description:
          'Historical daily maximum wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    max_speed: Type.Optional(
      Type.Number({
        description:
          'Historical daily maximum wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
  },
  { ref: 'TimeMachine_PointDailyStatsWindData' },
)

export type TimeMachinePointDailyStatsWindData = Static<
  typeof TimeMachinePointDailyStatsWindDataSchema
>

export const TimeMachinePointDailyStatsDataSchema = Type.Object(
  {
    precipitation: TimeMachinePointDailyStatsPrecipitationDataSchema,
    temperature: TimeMachinePointDailyStatsTemperatureDataSchema,
    wind: TimeMachinePointDailyStatsWindDataSchema,
  },
  { ref: 'TimeMachine_PointDailyStatsData' },
)

export type TimeMachinePointDailyStatsData = Static<typeof TimeMachinePointDailyStatsDataSchema>

export const TimeMachineTimeMachineCloudCoverDataSchema = Type.Object(
  {
    high: Type.Optional(
      Type.Integer({ description: 'Percentage of sky covered by high clouds.\nUnit: %' }),
    ),
    low: Type.Optional(
      Type.Integer({ description: 'Percentage of sky covered by low clouds.\nUnit: %' }),
    ),
    middle: Type.Optional(
      Type.Integer({ description: 'Percentage of sky covered by middle clouds.\nUnit: %' }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'Percentage of sky covered by clouds.\nUnit: %' }),
    ),
  },
  { ref: 'TimeMachine_TimeMachineCloudCoverData' },
)

export type TimeMachineTimeMachineCloudCoverData = Static<
  typeof TimeMachineTimeMachineCloudCoverDataSchema
>

export const TimeMachineTimeMachinePrecipitationDataSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Number({
        description:
          'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      }),
    ),
  },
  { ref: 'TimeMachine_TimeMachinePrecipitationData' },
)

export type TimeMachineTimeMachinePrecipitationData = Static<
  typeof TimeMachineTimeMachinePrecipitationDataSchema
>

export const TimeMachineTimeMachineWindDataSchema = Type.Object(
  {
    angle: Type.Optional(
      Type.Integer({
        description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: deg',
      }),
    ),
    dir: Type.Optional(
      Type.String({
        description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      }),
    ),
    gusts: Type.Optional(
      Type.Integer({
        description: 'Wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    speed: Type.Optional(
      Type.Integer({
        description:
          'Wind speed 10 metres above the ground.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
  },
  { ref: 'TimeMachine_TimeMachineWindData' },
)

export type TimeMachineTimeMachineWindData = Static<typeof TimeMachineTimeMachineWindDataSchema>

export const TimeMachineTimeMachineHourlyDataSchema = Type.Object(
  {
    cape: Type.Optional(
      Type.Integer({ description: 'Convective available potential energy.\nUnit: J/kg' }),
    ),
    cloud_cover: TimeMachineTimeMachineCloudCoverDataSchema,
    date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
        examples: ['2022-03-30T18:00:00'],
      }),
    ),
    dew_point: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    evaporation: Type.Optional(
      Type.Integer({ description: 'Evaporation of liquid water into water vapor.\nUnit: mm/h' }),
    ),
    feels_like: Type.Optional(
      Type.Number({
        description: 'Feels like temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    humidity: Type.Optional(Type.Integer({ description: 'Relative humidity.\nUnit: \\%' })),
    icon: Type.Optional(
      Type.Integer({
        description:
          'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: N/A',
      }),
    ),
    irradiance: Type.Optional(
      Type.Integer({ description: 'Global downward short-wave radiation flux.\nUnit: W/m2' }),
    ),
    ozone: Type.Optional(Type.Integer({ description: 'Total column of ozone.\nUnit: Dobson' })),
    precipitation: TimeMachineTimeMachinePrecipitationDataSchema,
    pressure: Type.Optional(
      Type.Number({
        description:
          'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      }),
    ),
    soil_temperature: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    surface_temperature: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    temperature: Type.Optional(
      Type.Number({ description: 'Units: metric = °C, us = °F, uk = °C, ca = °C' }),
    ),
    weather: Type.Optional(
      Type.String({ description: 'String identifier of the weather icon, e.g. `light_rain`.' }),
    ),
    wind: TimeMachineTimeMachineWindDataSchema,
    wind_chill: Type.Optional(
      Type.Number({
        description: 'Windchill temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { ref: 'TimeMachine_TimeMachineHourlyData' },
)

export type TimeMachineTimeMachineHourlyData = Static<typeof TimeMachineTimeMachineHourlyDataSchema>

export const TimeMachineTimeMachineSchema = Type.Object(
  {
    data: Type.Array(TimeMachineTimeMachineHourlyDataSchema),
    elevation: Type.Integer({
      description:
        "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
    }),
    lat: Type.String({
      description:
        'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
    }),
    lon: Type.String({
      description:
        'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
    }),
    statistics: TimeMachinePointDailyStatsDataSchema,
    timezone: Type.Optional(
      Type.String({
        description:
          "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
      }),
    ),
    units: Type.String({ description: 'Unit system (metric, uk, ca or us)' }),
  },
  { ref: 'TimeMachine_TimeMachine' },
)

export type TimeMachineTimeMachine = Static<typeof TimeMachineTimeMachineSchema>

export const UnitsSchema = Type.Union(
  [
    Type.Literal('auto'),
    Type.Literal('metric'),
    Type.Literal('us'),
    Type.Literal('uk'),
    Type.Literal('ca'),
  ],
  { ref: 'Units', description: 'An enumeration.' },
)

export type Units = Static<typeof UnitsSchema>

export const APIKeyHeaderSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
