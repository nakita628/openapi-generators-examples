import { t } from 'elysia'

export const AirQualityPointHourlyDataSchema = t.Object(
  {
    aerosol_550: t.Optional(
      t.Number({
        title: 'Aerosol 550',
        description: 'Total aerosol optical depth at 550 nm.\nUnit: dimensionless',
      }),
    ),
    air_quality: t.Optional(
      t.Number({
        title: 'Air Quality',
        description:
          'Air quality index. The following values can appear:\n\n* 1 - Very good\n* 2 - Good\n* 3 - Medium\n* 4 - Poor\n* 5 - Very poor\n* 6 - Extremely poor\n\nUnit: index',
      }),
    ),
    co_surface: t.Optional(
      t.Number({
        title: 'Co Surface',
        description: 'Carbon monoxide at surface level.\nUnit: µg/m3',
      }),
    ),
    date: t.Optional(
      t.Date({
        example: '2022-03-30T18:00:00',
        title: 'Date',
        description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
      }),
    ),
    dust_550nm: t.Optional(
      t.Number({
        title: 'Dust 550Nm',
        description: 'Dust aerosol optical depth at 550 nm.\nUnit: dimensionless',
      }),
    ),
    dust_mixing_ratio_05: t.Optional(
      t.Number({
        title: 'Dust Mixing Ratio 05',
        description: 'Dust aerosol (0.55 - 0.9 µm) mixing ratio.\nUnit: kg/kg',
      }),
    ),
    no2_surface: t.Optional(
      t.Number({
        title: 'No2 Surface',
        description: 'Nitrogen dioxide at surface level.\nUnit: µg/m3',
      }),
    ),
    no_surface: t.Optional(
      t.Number({
        title: 'No Surface',
        description: 'Nitrogen monoxide at surface level.\nUnit: µg/m3',
      }),
    ),
    ozone_surface: t.Optional(
      t.Number({ title: 'Ozone Surface', description: 'Ozone.\nUnit: µg/m3' }),
    ),
    ozone_total: t.Optional(
      t.Number({ title: 'Ozone Total', description: 'Total column ozone.\nUnit: Dobson' }),
    ),
    pm10: t.Optional(
      t.Number({ title: 'Pm10', description: 'Particulate matter d < 10 µm (PM10).\nUnit: µg/m3' }),
    ),
    pm25: t.Optional(
      t.Number({
        title: 'Pm25',
        description: 'Particulate matter d < 2.5 µm (PM2.5).\nUnit: µg/m3',
      }),
    ),
    so2_surface: t.Optional(
      t.Number({
        title: 'So2 Surface',
        description: 'Sulphur dioxide at surface level.\nUnit: µg/m3',
      }),
    ),
  },
  { title: 'AirQuality_PointHourlyData' },
)

export const AirQualityPointDataSchema = t.Object(
  {
    data: t.Array(AirQualityPointHourlyDataSchema, { title: 'Data' }),
    elevation: t.Integer({
      maximum: 9007199254740991,
      title: 'Elevation',
      description:
        "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
    }),
    lat: t.String({
      title: 'Lat',
      description:
        'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
    }),
    lon: t.String({
      title: 'Lon',
      description:
        'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
    }),
    timezone: t.Optional(
      t.String({
        title: 'Timezone',
        description:
          "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
      }),
    ),
  },
  { title: 'AirQuality_PointData' },
)

export const FindPlacesModelSchema = t.Object(
  {
    adm_area1: t.Optional(
      t.String({
        title: 'Adm Area1',
        description: 'first-level administrative area (a US state, for example)',
        default: 'England',
      }),
    ),
    adm_area2: t.Optional(
      t.String({
        title: 'Adm Area2',
        description: 'second-level administrative area (a US county, for example)',
        default: 'Greater London',
      }),
    ),
    country: t.Optional(
      t.String({ title: 'Country', description: 'name of the country', default: 'United Kingdom' }),
    ),
    lat: t.Optional(
      t.String({
        title: 'Lat',
        description:
          'Latitude of the point, always in the format \\<float><N/S>, for example ``23.5S``',
        default: '23.2N',
      }),
    ),
    lon: t.Optional(
      t.String({
        title: 'Lon',
        description:
          'Longitude of the point, always in format \\<float><E/W>, for example ``23.5W``',
        default: '15.3E',
      }),
    ),
    name: t.Optional(
      t.String({ title: 'Name', description: 'name of the place', default: 'London' }),
    ),
    place_id: t.Optional(
      t.String({
        title: 'Place Id',
        description:
          'unique identifier of the place, which can be used in /point and /map endpoints',
        default: 'london',
      }),
    ),
    timezone: t.Optional(
      t.String({
        title: 'Timezone',
        description: 'Timezone of the point in tzinfo format.',
        default: 'Europe/London',
      }),
    ),
    type: t.Optional(
      t.String({
        title: 'Type',
        description:
          'The character of the place. May be one of the following values:\n\n* administrative areas (states, counties, districts...): ``administrative_area``\n* country: ``country``\n* a different political entity from a country (for example, a dependent teritory): ``political_entity``\n* villages, towns and cities: ``settlement``\n* air industry locations: ``airbase``, ``airfield``, ``heliport``, ``airport``, ``airport_terminal``\n* places related to water: ``bay``, ``channel``, ``fjord``, ``lake``, ``pond``, ``falls``, ``gulf``,\n    ``harbor``, ``reservoir``, ``sea``, ``dam``, ``cape``, ``island``, ``peninsula``\n* places related to mountain areas: ``hill``, ``mountain``, ``peak``, ``valley``, ``volcano``, ``canyon``\n* other places related to nature: ``park``, ``reserve``, ``resort``, ``desert``\n* places based on postcodes: ``postcode``\n        ',
        default: 'settlement',
      }),
    ),
  },
  { title: 'FindPlacesModel' },
)

export const GeneralRequestErrorSchema = t.Object(
  { detail: t.String({ title: 'Detail' }) },
  { title: 'GeneralRequestError' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
      title: 'Location',
    }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const LanguageSchema = t.UnionEnum(['cs', 'en', 'de', 'es', 'fr', 'pl', 'pt'], {
  title: 'Language',
  description: 'An enumeration.',
  default: undefined,
})

export const PointPointAlertsSchema = t.Object(
  { data: t.Optional(t.String({ title: 'Data' })) },
  { title: 'Point_PointAlerts' },
)

export const PointPointCurrentPrecipitationDataSchema = t.Object(
  {
    total: t.Optional(
      t.Number({
        title: 'Total',
        description:
          'Current amount of precipitation.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    type: t.Optional(
      t.File({
        title: 'Type',
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: prec_str',
      }),
    ),
  },
  { title: 'Point_PointCurrentPrecipitationData' },
)

export const PointPointCurrentWindDataSchema = t.Object(
  {
    angle: t.Optional(
      t.Number({
        title: 'Angle',
        description:
          'Wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      }),
    ),
    dir: t.Optional(
      t.File({
        title: 'Dir',
        description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      }),
    ),
    gusts: t.Optional(
      t.Number({
        title: 'Gusts',
        description: 'Wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    speed: t.Optional(
      t.Number({
        title: 'Speed',
        description:
          'Wind speed 10 metres above the ground.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
  },
  { title: 'Point_PointCurrentWindData' },
)

export const PointPointCurrentDataSchema = t.Object(
  {
    cloud_cover: t.Optional(
      t.Number({
        title: 'Cloud Cover',
        description: 'Percentage of sky covered by clouds.\nUnit: \\%',
      }),
    ),
    dew_point: t.Optional(
      t.Number({
        title: 'Dew Point',
        description:
          'Current dew point temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    feels_like: t.Optional(
      t.Number({
        title: 'Feels Like',
        description: 'Feels like temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    humidity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Humidity',
        description: 'Relative humidity.\nUnit: \\%',
      }),
    ),
    icon: t.Optional(
      t.String({
        title: 'Icon',
        description: 'String identifier of current weather icon, e.g. `light_rain`.',
      }),
    ),
    icon_num: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Icon Num',
        description:
          'Numeric identifier of current weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: weather_ico0_36',
      }),
    ),
    irradiance: t.Optional(
      t.Number({
        title: 'Irradiance',
        description: 'Global downward short-wave radiation flux.\nUnit: W/m2',
      }),
    ),
    ozone: t.Optional(
      t.Number({ title: 'Ozone', description: 'Total column of ozone.\nUnit: Dobson' }),
    ),
    precipitation: PointPointCurrentPrecipitationDataSchema,
    pressure: t.Optional(
      t.Number({
        title: 'Pressure',
        description:
          'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      }),
    ),
    summary: t.Optional(
      t.String({
        title: 'Summary',
        description: 'Short text summary of current weather, e.g. `Light rain`.',
      }),
    ),
    temperature: t.Optional(
      t.Number({
        title: 'Temperature',
        description:
          'Current temperature 2 metres above ground.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    uv_index: t.Optional(
      t.Number({
        title: 'Uv Index',
        description:
          'UV index, values from zero (low risk of harm) to 11+ (extreme risk of harm).\nUnit: uv_index',
      }),
    ),
    visibility: t.Optional(
      t.Number({
        title: 'Visibility',
        description: 'Visibility.\nUnits: metric = km, us = mi, uk = mi, ca = km',
      }),
    ),
    wind: PointPointCurrentWindDataSchema,
    wind_chill: t.Optional(
      t.Number({
        title: 'Wind Chill',
        description: 'Windchill temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { title: 'Point_PointCurrentData' },
)

export const PointPointDailyAfternoonCloudCoverDataSchema = t.Object(
  {
    high: t.Optional(
      t.Number({
        title: 'High',
        description: 'Percentage of sky covered by high clouds. (afternoon avg)\nUnit: \\%',
      }),
    ),
    low: t.Optional(
      t.Number({
        title: 'Low',
        description: 'Percentage of sky covered by low clouds. (afternoon avg)\nUnit: \\%',
      }),
    ),
    middle: t.Optional(
      t.Number({
        title: 'Middle',
        description: 'Percentage of sky covered by middle clouds. (afternoon avg)\nUnit: \\%',
      }),
    ),
    total: t.Optional(
      t.Number({
        title: 'Total',
        description: 'Percentage of sky covered by clouds. (afternoon avg)\nUnit: \\%',
      }),
    ),
  },
  { title: 'Point_PointDailyAfternoonCloudCoverData' },
)

export const PointPointDailyAfternoonPrecipitationDataSchema = t.Object(
  {
    total: t.Optional(
      t.Number({
        title: 'Total',
        description:
          'Total precipitation amount accumulated since last hour. (afternoon sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    type: t.Optional(
      t.File({
        title: 'Type',
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      }),
    ),
  },
  { title: 'Point_PointDailyAfternoonPrecipitationData' },
)

export const PointPointDailyAfternoonProbDataSchema = t.Object(
  {
    freeze: t.Optional(
      t.Number({
        title: 'Freeze',
        description: 'Probability the temperature drops below 0 °C. (afternoon avg)\nUnit: %',
      }),
    ),
    precipitation: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Precipitation',
        description: 'Probability of non-zero precipitation.\nUnit: \\%',
      }),
    ),
    storm: t.Optional(
      t.Number({
        title: 'Storm',
        description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
      }),
    ),
  },
  { title: 'Point_PointDailyAfternoonProbData' },
)

export const PointPointDailyAfternoonWindDataSchema = t.Object(
  {
    angle: t.Optional(
      t.Number({
        title: 'Angle',
        description:
          'Afternoon wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      }),
    ),
    dir: t.Optional(
      t.File({
        title: 'Dir',
        description:
          'Afternoon wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      }),
    ),
    gusts: t.Optional(
      t.Number({
        title: 'Gusts',
        description:
          'Wind gust speed. (afternoon max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    speed: t.Optional(
      t.Number({
        title: 'Speed',
        description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
  },
  { title: 'Point_PointDailyAfternoonWindData' },
)

export const PointPointDailyAfternoonDataSchema = t.Object(
  {
    cloud_cover: PointPointDailyAfternoonCloudCoverDataSchema,
    dew_point: t.Optional(
      t.Number({
        title: 'Dew Point',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    feels_like: t.Optional(
      t.Number({
        title: 'Feels Like',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    humidity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Humidity',
        description: 'Relative humidity. (afternoon avg)\nUnit: \\%',
      }),
    ),
    icon: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Icon',
        description:
          'Afternoon umeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      }),
    ),
    ozone: t.Optional(
      t.Number({
        title: 'Ozone',
        description: 'Total column of ozone. (afternoon avg)\nUnit: Dobson',
      }),
    ),
    precipitation: PointPointDailyAfternoonPrecipitationDataSchema,
    pressure: t.Optional(
      t.Number({
        title: 'Pressure',
        description:
          'Atmospheric pressure at mean sea level. (afternoon avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      }),
    ),
    probability: PointPointDailyAfternoonProbDataSchema,
    snow_depth: t.Optional(
      t.Number({
        title: 'Snow Depth',
        description: 'Snow depth. (afternoon avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
      }),
    ),
    soil_temperature: t.Optional(
      t.Number({
        title: 'Soil Temperature',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    surface_temperature: t.Optional(
      t.Number({
        title: 'Surface Temperature',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    temperature: t.Optional(
      t.Number({
        title: 'Temperature',
        description:
          'Temperature 2 metres above ground. (afternoon avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    visibility: t.Optional(
      t.Number({
        title: 'Visibility',
        description: 'Visibility. (afternoon avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
      }),
    ),
    weather: t.Optional(
      t.String({
        title: 'Weather',
        description: 'Afternoon day string identifier of the weather icon, e.g. `light_rain`.',
      }),
    ),
    wind: PointPointDailyAfternoonWindDataSchema,
    wind_chill: t.Optional(
      t.Number({
        title: 'Wind Chill',
        description:
          'Temperature 2 metres above ground. (afternoon avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { title: 'Point_PointDailyAfternoonData' },
)

export const PointPointDailyAllDayCloudCoverDataSchema = t.Object(
  {
    high: t.Optional(
      t.Number({
        title: 'High',
        description: 'Percentage of sky covered by high clouds. (allday avg)\nUnit: \\%',
      }),
    ),
    low: t.Optional(
      t.Number({
        title: 'Low',
        description: 'Percentage of sky covered by low clouds. (allday avg)\nUnit: \\%',
      }),
    ),
    middle: t.Optional(
      t.Number({
        title: 'Middle',
        description: 'Percentage of sky covered by middle clouds. (allday avg)\nUnit: \\%',
      }),
    ),
    total: t.Optional(
      t.Number({
        title: 'Total',
        description: 'Percentage of sky covered by clouds. (allday avg)\nUnit: \\%',
      }),
    ),
  },
  { title: 'Point_PointDailyAllDayCloudCoverData' },
)

export const PointPointDailyAllDayPrecipitationDataSchema = t.Object(
  {
    total: t.Optional(
      t.Number({
        title: 'Total',
        description:
          'Total precipitation amount accumulated since last hour. (allday sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    type: t.Optional(
      t.File({
        title: 'Type',
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      }),
    ),
  },
  { title: 'Point_PointDailyAllDayPrecipitationData' },
)

export const PointPointDailyAllDayProbDataSchema = t.Object(
  {
    freeze: t.Optional(
      t.Number({
        title: 'Freeze',
        description: 'Probability the temperature drops below 0 °C. (allday avg)\nUnit: %',
      }),
    ),
    precipitation: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Precipitation',
        description: 'Probability of non-zero precipitation.\nUnit: \\%',
      }),
    ),
    storm: t.Optional(
      t.Number({
        title: 'Storm',
        description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
      }),
    ),
  },
  { title: 'Point_PointDailyAllDayProbData' },
)

export const PointPointDailyAllDayWindDataSchema = t.Object(
  {
    angle: t.Optional(
      t.Number({
        title: 'Angle',
        description:
          'All day wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      }),
    ),
    dir: t.Optional(
      t.File({
        title: 'Dir',
        description: 'All day wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      }),
    ),
    gusts: t.Optional(
      t.Number({
        title: 'Gusts',
        description:
          'Wind gust speed. (allday max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    speed: t.Optional(
      t.Number({
        title: 'Speed',
        description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
  },
  { title: 'Point_PointDailyAllDayWindData' },
)

export const PointPointDailyAllDayDataSchema = t.Object(
  {
    cloud_cover: PointPointDailyAllDayCloudCoverDataSchema,
    dew_point: t.Optional(
      t.Number({
        title: 'Dew Point',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    dew_point_max: t.Optional(
      t.Number({
        title: 'Dew Point Max',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    dew_point_min: t.Optional(
      t.Number({
        title: 'Dew Point Min',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    feels_like: t.Optional(
      t.Number({
        title: 'Feels Like',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    feels_like_max: t.Optional(
      t.Number({
        title: 'Feels Like Max',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    feels_like_min: t.Optional(
      t.Number({
        title: 'Feels Like Min',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    humidity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Humidity',
        description: 'Relative humidity. (allday avg)\nUnit: \\%',
      }),
    ),
    icon: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Icon',
        description:
          'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      }),
    ),
    ozone: t.Optional(
      t.Number({
        title: 'Ozone',
        description: 'Total column of ozone. (allday avg)\nUnit: Dobson',
      }),
    ),
    precipitation: PointPointDailyAllDayPrecipitationDataSchema,
    pressure: t.Optional(
      t.Number({
        title: 'Pressure',
        description:
          'Atmospheric pressure at mean sea level. (allday avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      }),
    ),
    probability: PointPointDailyAllDayProbDataSchema,
    snow_depth: t.Optional(
      t.Number({
        title: 'Snow Depth',
        description: 'Snow depth. (allday avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
      }),
    ),
    soil_temperature: t.Optional(
      t.Number({
        title: 'Soil Temperature',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    soil_temperature_max: t.Optional(
      t.Number({
        title: 'Soil Temperature Max',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    soil_temperature_min: t.Optional(
      t.Number({
        title: 'Soil Temperature Min',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    surface_temperature: t.Optional(
      t.Number({
        title: 'Surface Temperature',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    surface_temperature_max: t.Optional(
      t.Number({
        title: 'Surface Temperature Max',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    surface_temperature_min: t.Optional(
      t.Number({
        title: 'Surface Temperature Min',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    temperature: t.Optional(
      t.Number({
        title: 'Temperature',
        description:
          'Temperature 2 metres above ground. (allday avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    temperature_max: t.Optional(
      t.Number({
        title: 'Temperature Max',
        description:
          'Temperature 2 metres above ground. (allday max)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    temperature_min: t.Optional(
      t.Number({
        title: 'Temperature Min',
        description:
          'Temperature 2 metres above ground. (allday min)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    visibility: t.Optional(
      t.Number({
        title: 'Visibility',
        description: 'Visibility. (allday avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
      }),
    ),
    weather: t.Optional(
      t.String({
        title: 'Weather',
        description: 'All day string identifier of the weather icon, e.g. `light_rain`.',
      }),
    ),
    wind: PointPointDailyAllDayWindDataSchema,
    wind_chill: t.Optional(
      t.Number({
        title: 'Wind Chill',
        description:
          'Temperature 2 metres above ground. (allday avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    wind_chill_max: t.Optional(
      t.Number({
        title: 'Wind Chill Max',
        description:
          'Temperature 2 metres above ground. (allday max)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    wind_chill_min: t.Optional(
      t.Number({
        title: 'Wind Chill Min',
        description:
          'Temperature 2 metres above ground. (allday min)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { title: 'Point_PointDailyAllDayData' },
)

export const PointPointDailyMoonDataSchema = t.Object(
  {
    always_down: t.Optional(
      t.Boolean({
        title: 'Always Down',
        description: 'True if the moon never rises on given day, false otherwise.',
      }),
    ),
    always_up: t.Optional(
      t.Boolean({
        title: 'Always Up',
        description: 'True if the moon never sets on given day, false otherwise.',
      }),
    ),
    phase: t.Optional(
      t.File({
        title: 'Phase',
        description:
          "Name of the moon phase, one of 'new_moon', 'first_quarter', 'full_moon', 'last_quarter'.",
      }),
    ),
    rise: t.Optional(
      t.Date({
        example: '2022-03-30T18:00:00',
        title: 'Rise',
        description: 'Datetime of the moonrise or null if the moon does not rise on given day.',
      }),
    ),
    set: t.Optional(
      t.Date({
        example: '2022-03-30T18:00:00',
        title: 'Set',
        description: 'Datetime of the moonset or null if the moon does not set on given day.',
      }),
    ),
  },
  { title: 'Point_PointDailyMoonData' },
)

export const PointPointDailySunDataSchema = t.Object(
  {
    always_down: t.Optional(
      t.Boolean({
        title: 'Always Down',
        description: 'True if the sun never rises on given day (polar night), false otherwise.',
      }),
    ),
    always_up: t.Optional(
      t.Boolean({
        title: 'Always Up',
        description: 'True if the sun never sets on given day (polar day), false otherwise.',
      }),
    ),
    rise: t.Optional(
      t.Date({
        example: '2022-03-30T18:00:00',
        title: 'Rise',
        description: 'Datetime of the sunrise or null during polar day/night.',
      }),
    ),
    set: t.Optional(
      t.Date({
        example: '2022-03-30T18:00:00',
        title: 'Set',
        description: 'Datetime of the sunset or null during polar day/night.',
      }),
    ),
  },
  { title: 'Point_PointDailySunData' },
)

export const PointPointDailyAstroDataSchema = t.Object(
  { moon: PointPointDailyMoonDataSchema, sun: PointPointDailySunDataSchema },
  { title: 'Point_PointDailyAstroData' },
)

export const PointPointDailyEveningCloudCoverDataSchema = t.Object(
  {
    high: t.Optional(
      t.Number({
        title: 'High',
        description: 'Percentage of sky covered by high clouds. (evening avg)\nUnit: \\%',
      }),
    ),
    low: t.Optional(
      t.Number({
        title: 'Low',
        description: 'Percentage of sky covered by low clouds. (evening avg)\nUnit: \\%',
      }),
    ),
    middle: t.Optional(
      t.Number({
        title: 'Middle',
        description: 'Percentage of sky covered by middle clouds. (evening avg)\nUnit: \\%',
      }),
    ),
    total: t.Optional(
      t.Number({
        title: 'Total',
        description: 'Percentage of sky covered by clouds. (evening avg)\nUnit: \\%',
      }),
    ),
  },
  { title: 'Point_PointDailyEveningCloudCoverData' },
)

export const PointPointDailyEveningPrecipitationDataSchema = t.Object(
  {
    total: t.Optional(
      t.Number({
        title: 'Total',
        description:
          'Total precipitation amount accumulated since last hour. (evening sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    type: t.Optional(
      t.File({
        title: 'Type',
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      }),
    ),
  },
  { title: 'Point_PointDailyEveningPrecipitationData' },
)

export const PointPointDailyEveningProbDataSchema = t.Object(
  {
    freeze: t.Optional(
      t.Number({
        title: 'Freeze',
        description: 'Probability the temperature drops below 0 °C. (evening avg)\nUnit: %',
      }),
    ),
    precipitation: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Precipitation',
        description: 'Probability of non-zero precipitation.\nUnit: \\%',
      }),
    ),
    storm: t.Optional(
      t.Number({
        title: 'Storm',
        description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
      }),
    ),
  },
  { title: 'Point_PointDailyEveningProbData' },
)

export const PointPointDailyEveningWindDataSchema = t.Object(
  {
    angle: t.Optional(
      t.Number({
        title: 'Angle',
        description:
          'Evening wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      }),
    ),
    dir: t.Optional(
      t.File({
        title: 'Dir',
        description: 'Evening wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      }),
    ),
    gusts: t.Optional(
      t.Number({
        title: 'Gusts',
        description:
          'Wind gust speed. (evening max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    speed: t.Optional(
      t.Number({
        title: 'Speed',
        description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
  },
  { title: 'Point_PointDailyEveningWindData' },
)

export const PointPointDailyEveningDataSchema = t.Object(
  {
    cloud_cover: PointPointDailyEveningCloudCoverDataSchema,
    dew_point: t.Optional(
      t.Number({
        title: 'Dew Point',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    feels_like: t.Optional(
      t.Number({
        title: 'Feels Like',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    humidity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Humidity',
        description: 'Relative humidity. (evening avg)\nUnit: \\%',
      }),
    ),
    icon: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Icon',
        description:
          'Evening numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      }),
    ),
    ozone: t.Optional(
      t.Number({
        title: 'Ozone',
        description: 'Total column of ozone. (evening avg)\nUnit: Dobson',
      }),
    ),
    precipitation: PointPointDailyEveningPrecipitationDataSchema,
    pressure: t.Optional(
      t.Number({
        title: 'Pressure',
        description:
          'Atmospheric pressure at mean sea level. (evening avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      }),
    ),
    probability: PointPointDailyEveningProbDataSchema,
    snow_depth: t.Optional(
      t.Number({
        title: 'Snow Depth',
        description: 'Snow depth. (evening avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
      }),
    ),
    soil_temperature: t.Optional(
      t.Number({
        title: 'Soil Temperature',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    surface_temperature: t.Optional(
      t.Number({
        title: 'Surface Temperature',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    temperature: t.Optional(
      t.Number({
        title: 'Temperature',
        description:
          'Temperature 2 metres above ground. (evening avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    visibility: t.Optional(
      t.Number({
        title: 'Visibility',
        description: 'Visibility. (evening avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
      }),
    ),
    weather: t.Optional(
      t.String({
        title: 'Weather',
        description: 'Evening day string identifier of the weather icon, e.g. `light_rain`.',
      }),
    ),
    wind: PointPointDailyEveningWindDataSchema,
    wind_chill: t.Optional(
      t.Number({
        title: 'Wind Chill',
        description:
          'Temperature 2 metres above ground. (evening avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { title: 'Point_PointDailyEveningData' },
)

export const PointPointDailyMorningCloudCoverDataSchema = t.Object(
  {
    high: t.Optional(
      t.Number({
        title: 'High',
        description: 'Percentage of sky covered by high clouds. (morning avg)\nUnit: \\%',
      }),
    ),
    low: t.Optional(
      t.Number({
        title: 'Low',
        description: 'Percentage of sky covered by low clouds. (morning avg)\nUnit: \\%',
      }),
    ),
    middle: t.Optional(
      t.Number({
        title: 'Middle',
        description: 'Percentage of sky covered by middle clouds. (morning avg)\nUnit: \\%',
      }),
    ),
    total: t.Optional(
      t.Number({
        title: 'Total',
        description: 'Percentage of sky covered by clouds. (morning avg)\nUnit: \\%',
      }),
    ),
  },
  { title: 'Point_PointDailyMorningCloudCoverData' },
)

export const PointPointDailyMorningPrecipitationDataSchema = t.Object(
  {
    total: t.Optional(
      t.Number({
        title: 'Total',
        description:
          'Total precipitation amount accumulated since last hour. (morning sum)\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    type: t.Optional(
      t.File({
        title: 'Type',
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      }),
    ),
  },
  { title: 'Point_PointDailyMorningPrecipitationData' },
)

export const PointPointDailyMorningProbDataSchema = t.Object(
  {
    freeze: t.Optional(
      t.Number({
        title: 'Freeze',
        description: 'Probability the temperature drops below 0 °C. (morning avg)\nUnit: %',
      }),
    ),
    precipitation: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Precipitation',
        description: 'Probability of non-zero precipitation.\nUnit: \\%',
      }),
    ),
    storm: t.Optional(
      t.Number({
        title: 'Storm',
        description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
      }),
    ),
  },
  { title: 'Point_PointDailyMorningProbData' },
)

export const PointPointDailyMorningWindDataSchema = t.Object(
  {
    angle: t.Optional(
      t.Number({
        title: 'Angle',
        description:
          'Morning wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      }),
    ),
    dir: t.Optional(
      t.File({
        title: 'Dir',
        description: 'Morning wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      }),
    ),
    gusts: t.Optional(
      t.Number({
        title: 'Gusts',
        description:
          'Wind gust speed. (morning max)\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    speed: t.Optional(
      t.Number({
        title: 'Speed',
        description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
  },
  { title: 'Point_PointDailyMorningWindData' },
)

export const PointPointDailyMorningDataSchema = t.Object(
  {
    cloud_cover: PointPointDailyMorningCloudCoverDataSchema,
    dew_point: t.Optional(
      t.Number({
        title: 'Dew Point',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    feels_like: t.Optional(
      t.Number({
        title: 'Feels Like',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    humidity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Humidity',
        description: 'Relative humidity. (morning avg)\nUnit: \\%',
      }),
    ),
    icon: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Icon',
        description:
          'Morning numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      }),
    ),
    ozone: t.Optional(
      t.Number({
        title: 'Ozone',
        description: 'Total column of ozone. (morning avg)\nUnit: Dobson',
      }),
    ),
    precipitation: PointPointDailyMorningPrecipitationDataSchema,
    pressure: t.Optional(
      t.Number({
        title: 'Pressure',
        description:
          'Atmospheric pressure at mean sea level. (morning avg)\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      }),
    ),
    probability: PointPointDailyMorningProbDataSchema,
    snow_depth: t.Optional(
      t.Number({
        title: 'Snow Depth',
        description: 'Snow depth. (morning avg)\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
      }),
    ),
    soil_temperature: t.Optional(
      t.Number({
        title: 'Soil Temperature',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    surface_temperature: t.Optional(
      t.Number({
        title: 'Surface Temperature',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    temperature: t.Optional(
      t.Number({
        title: 'Temperature',
        description:
          'Temperature 2 metres above ground. (morning avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    visibility: t.Optional(
      t.Number({
        title: 'Visibility',
        description: 'Visibility. (morning avg)\nUnits: metric = km, us = mi, uk = mi, ca = km',
      }),
    ),
    weather: t.Optional(
      t.String({
        title: 'Weather',
        description: 'Morning day string identifier of the weather icon, e.g. `light_rain`.',
      }),
    ),
    wind: PointPointDailyMorningWindDataSchema,
    wind_chill: t.Optional(
      t.Number({
        title: 'Wind Chill',
        description:
          'Temperature 2 metres above ground. (morning avg)\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { title: 'Point_PointDailyMorningData' },
)

export const PointPointDailyStatsPrecipitationDataSchema = t.Object(
  {
    avg: t.Optional(
      t.Number({
        title: 'Avg',
        description:
          'Long-term average daily precipitation amount.\nUnits: metric = mm/day, us = inches per day, uk = mm/day, ca = mm/day',
      }),
    ),
    probability: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Probability',
        description: 'Long-term average precipitation probability.\nUnit: \\%',
      }),
    ),
  },
  { title: 'Point_PointDailyStatsPrecipitationData' },
)

export const PointPointDailyStatsTemperatureDataSchema = t.Object(
  {
    avg: t.Optional(
      t.Number({
        title: 'Avg',
        description:
          'Long-term temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    avg_max: t.Optional(
      t.Number({
        title: 'Avg Max',
        description:
          'Long-term daily maximum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    avg_min: t.Optional(
      t.Number({
        title: 'Avg Min',
        description:
          'Long-term daily minimum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    record_max: t.Optional(
      t.Number({
        title: 'Record Max',
        description: 'Historical daily maximum.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    record_min: t.Optional(
      t.Number({
        title: 'Record Min',
        description:
          'Historical daily minimum temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { title: 'Point_PointDailyStatsTemperatureData' },
)

export const PointPointDailyStatsWindDataSchema = t.Object(
  {
    avg_angle: t.Optional(
      t.Number({ title: 'Avg Angle', description: 'Long-term average wind angle.\nUnit: deg' }),
    ),
    avg_dir: t.Optional(
      t.File({
        title: 'Avg Dir',
        description:
          "Long-term average wind direction in 'N', 'NNE', 'NE', ... 'NNW' format.\nUnit: 16dir",
      }),
    ),
    avg_speed: t.Optional(
      t.Number({
        title: 'Avg Speed',
        description:
          'Long-term average wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    max_gust: t.Optional(
      t.Number({
        title: 'Max Gust',
        description:
          'Historical daily maximum wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    max_speed: t.Optional(
      t.Number({
        title: 'Max Speed',
        description:
          'Historical daily maximum wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
  },
  { title: 'Point_PointDailyStatsWindData' },
)

export const PointPointDailyStatsDataSchema = t.Object(
  {
    precipitation: PointPointDailyStatsPrecipitationDataSchema,
    temperature: PointPointDailyStatsTemperatureDataSchema,
    wind: PointPointDailyStatsWindDataSchema,
  },
  { title: 'Point_PointDailyStatsData' },
)

export const PointPointDailyDataSchema = t.Object(
  {
    afternoon: t.Optional(PointPointDailyAfternoonDataSchema),
    all_day: PointPointDailyAllDayDataSchema,
    astro: PointPointDailyAstroDataSchema,
    day: t.Optional(
      t.File({ title: 'Day', description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.' }),
    ),
    evening: t.Optional(PointPointDailyEveningDataSchema),
    icon: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Icon',
        description:
          'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: icon',
      }),
    ),
    morning: t.Optional(PointPointDailyMorningDataSchema),
    predictability: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Predictability',
        description:
          'Weather predictability. Values from 1 (very high predictability) to 5 (very low predictability).\nUnit: 1-5',
      }),
    ),
    statistics: PointPointDailyStatsDataSchema,
    summary: t.Optional(
      t.String({
        title: 'Summary',
        description: 'Short text summary of the weather, e.g. `Light rain`.',
      }),
    ),
    weather: t.Optional(
      t.String({
        title: 'Weather',
        description: 'All day string identifier of the weather icon, e.g. `light_rain`.',
      }),
    ),
  },
  { title: 'Point_PointDailyData' },
)

export const PointPointDailySchema = t.Object(
  { data: t.Array(PointPointDailyDataSchema, { title: 'Data' }) },
  { title: 'Point_PointDaily' },
)

export const PointPointHourlyCloudCoverDataSchema = t.Object(
  {
    high: t.Optional(
      t.Number({
        title: 'High',
        description: 'Percentage of sky covered by high clouds.\nUnit: \\%',
      }),
    ),
    low: t.Optional(
      t.Number({
        title: 'Low',
        description: 'Percentage of sky covered by low clouds.\nUnit: \\%',
      }),
    ),
    middle: t.Optional(
      t.Number({
        title: 'Middle',
        description: 'Percentage of sky covered by middle clouds.\nUnit: \\%',
      }),
    ),
    total: t.Optional(t.Number({ title: 'Total', description: 'Unit: \\%' })),
  },
  { title: 'Point_PointHourlyCloudCoverData' },
)

export const PointPointHourlyPrecipitationDataSchema = t.Object(
  {
    convective: t.Optional(
      t.Number({
        title: 'Convective',
        description:
          'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    rainspot: t.Optional(
      t.File({
        title: 'Rainspot',
        description:
          'Precipitation in the surrounding of queried location. The data is 7x7 ASCII art string, queried location being in the center. Character `#` means there is precipitation, `.` means no precipitation. The distance between neighboring cells is 0.25°.\nUnit: rainspot',
      }),
    ),
    total: t.Optional(
      t.Number({
        title: 'Total',
        description:
          'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    type: t.Optional(
      t.File({
        title: 'Type',
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      }),
    ),
  },
  { title: 'Point_PointHourlyPrecipitationData' },
)

export const PointPointHourlyProbDataSchema = t.Object(
  {
    freeze: t.Optional(t.Number({ title: 'Freeze', description: 'Unit: \\%' })),
    precipitation: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Precipitation',
        description: 'Probability of non-zero precipitation.\nUnit: \\%',
      }),
    ),
    storm: t.Optional(
      t.Number({
        title: 'Storm',
        description: 'Total precipitation amount accumulated since last hour.\nUnit: mm/h',
      }),
    ),
  },
  { title: 'Point_PointHourlyProbData' },
)

export const PointPointHourlyWindDataSchema = t.Object(
  {
    angle: t.Optional(
      t.Number({
        title: 'Angle',
        description:
          'Wind direction angle in degrees, 180° means wind from the south.\nUnit: degrees',
      }),
    ),
    dir: t.Optional(
      t.File({
        title: 'Dir',
        description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      }),
    ),
    gusts: t.Optional(
      t.Number({
        title: 'Gusts',
        description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    speed: t.Optional(
      t.Number({
        title: 'Speed',
        description: 'Units: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
  },
  { title: 'Point_PointHourlyWindData' },
)

export const PointPointHourlyDataSchema = t.Object(
  {
    cape: t.Optional(
      t.Number({
        title: 'Cape',
        description: 'Convective available potential energy.\nUnit: J/kg',
      }),
    ),
    cloud_cover: PointPointHourlyCloudCoverDataSchema,
    date: t.Optional(
      t.Date({
        example: '2022-03-30T18:00:00',
        title: 'Date',
        description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
      }),
    ),
    dew_point: t.Optional(
      t.Number({
        title: 'Dew Point',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    evaporation: t.Optional(
      t.Number({
        title: 'Evaporation',
        description: 'Evaporation of liquid water into water vapor.\nUnit: mm/h',
      }),
    ),
    feels_like: t.Optional(
      t.Number({
        title: 'Feels Like',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    humidity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Humidity',
        description: 'Relative humidity.\nUnit: \\%',
      }),
    ),
    icon: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Icon',
        description:
          'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: weather_ico0_36',
      }),
    ),
    irradiance: t.Optional(
      t.Number({
        title: 'Irradiance',
        description: 'Global downward short-wave radiation flux.\nUnit: W/m2',
      }),
    ),
    lftx: t.Optional(t.Number({ title: 'Lftx', description: 'Surface lifted index.\nUnit: K' })),
    ozone: t.Optional(
      t.Number({ title: 'Ozone', description: 'Total column of ozone.\nUnit: Dobson' }),
    ),
    precipitation: PointPointHourlyPrecipitationDataSchema,
    pressure: t.Optional(
      t.Number({
        title: 'Pressure',
        description:
          'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      }),
    ),
    probability: PointPointHourlyProbDataSchema,
    snow_depth: t.Optional(
      t.Number({
        title: 'Snow Depth',
        description: 'Snow depth.\nUnits: metric = cm, us = inch, uk = cm, ca = cm',
      }),
    ),
    soil_temperature: t.Optional(
      t.Number({
        title: 'Soil Temperature',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    summary: t.Optional(
      t.String({
        title: 'Summary',
        description: 'Short text summary of the weather, e.g. `Light rain`.',
      }),
    ),
    sunshine_duration: t.Optional(
      t.Number({
        title: 'Sunshine Duration',
        description: 'Sunshine duration since start of previous hour.\nUnit: s',
      }),
    ),
    surface_temperature: t.Optional(
      t.Number({
        title: 'Surface Temperature',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    temperature: t.Optional(
      t.Number({
        title: 'Temperature',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    uv_index: t.Optional(
      t.Number({
        title: 'Uv Index',
        description:
          'UV index, values from zero (low risk of harm) to 11+ (extreme risk of harm).\nUnit: uv_index',
      }),
    ),
    visibility: t.Optional(
      t.Number({
        title: 'Visibility',
        description: 'Visibility.\nUnits: metric = km, us = mi, uk = mi, ca = km',
      }),
    ),
    weather: t.Optional(
      t.String({
        title: 'Weather',
        description: 'String identifier of the weather icon, e.g. `light_rain`.',
      }),
    ),
    wind: PointPointHourlyWindDataSchema,
    wind_chill: t.Optional(
      t.Number({
        title: 'Wind Chill',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { title: 'Point_PointHourlyData' },
)

export const PointPointHourlySchema = t.Object(
  { data: t.Array(PointPointHourlyDataSchema, { title: 'Data' }) },
  { title: 'Point_PointHourly' },
)

export const PointPointMinutelyPrecipitationDataSchema = t.Object(
  {
    date: t.Optional(
      t.Date({
        example: '2022-03-30T18:00:00',
        title: 'Date',
        description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
      }),
    ),
    precipitation: t.Optional(
      t.Number({
        title: 'Precipitation',
        description:
          'Minutely precipitation amount (per hour). For the startup tier, showing one value per 10 minutes.\nFor other tiers, showing one value per each minute.\n\nUnit: mm/h',
      }),
    ),
  },
  { title: 'Point_PointMinutelyPrecipitationData' },
)

export const PointPointMinutelySchema = t.Object(
  {
    data: t.Array(PointPointMinutelyPrecipitationDataSchema, { title: 'Data' }),
    summary: t.Optional(
      t.String({
        title: 'Summary',
        description: 'Text summary about upcoming precipitation.\nUnit: summary',
      }),
    ),
  },
  { title: 'Point_PointMinutely' },
)

export const PointPointDataSchema = t.Object(
  {
    alerts: PointPointAlertsSchema,
    current: t.Optional(PointPointCurrentDataSchema),
    daily: t.Optional(PointPointDailySchema),
    elevation: t.Integer({
      maximum: 9007199254740991,
      title: 'Elevation',
      description:
        "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
    }),
    hourly: t.Optional(PointPointHourlySchema),
    lat: t.String({
      title: 'Lat',
      description:
        'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
    }),
    lon: t.String({
      title: 'Lon',
      description:
        'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
    }),
    minutely: t.Optional(PointPointMinutelySchema),
    timezone: t.Optional(
      t.String({
        title: 'Timezone',
        description:
          "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
      }),
    ),
    units: t.String({ title: 'Units', description: 'Unit system (metric, uk, ca or us)' }),
  },
  { title: 'Point_PointData' },
)

export const TimeMachinePointDailyStatsPrecipitationDataSchema = t.Object(
  {
    avg: t.Optional(
      t.Number({
        title: 'Avg',
        description:
          'Long-term average daily precipitation amount.\nUnits: metric = mm/day, us = inches per day, uk = mm/day, ca = mm/day',
      }),
    ),
    probability: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Probability',
        description: 'Long-term average precipitation probability.\nUnit: \\%',
      }),
    ),
  },
  { title: 'TimeMachine_PointDailyStatsPrecipitationData' },
)

export const TimeMachinePointDailyStatsTemperatureDataSchema = t.Object(
  {
    avg: t.Optional(
      t.Number({
        title: 'Avg',
        description:
          'Long-term temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    avg_max: t.Optional(
      t.Number({
        title: 'Avg Max',
        description:
          'Long-term daily maximum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    avg_min: t.Optional(
      t.Number({
        title: 'Avg Min',
        description:
          'Long-term daily minimum temperature average.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    record_max: t.Optional(
      t.Number({
        title: 'Record Max',
        description: 'Historical daily maximum.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    record_min: t.Optional(
      t.Number({
        title: 'Record Min',
        description:
          'Historical daily minimum temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { title: 'TimeMachine_PointDailyStatsTemperatureData' },
)

export const TimeMachinePointDailyStatsWindDataSchema = t.Object(
  {
    avg_angle: t.Optional(
      t.Number({ title: 'Avg Angle', description: 'Long-term average wind angle.\nUnit: deg' }),
    ),
    avg_dir: t.Optional(
      t.File({
        title: 'Avg Dir',
        description:
          "Long-term average wind direction in 'N', 'NNE', 'NE', ... 'NNW' format.\nUnit: 16dir",
      }),
    ),
    avg_speed: t.Optional(
      t.Number({
        title: 'Avg Speed',
        description:
          'Long-term average wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    max_gust: t.Optional(
      t.Number({
        title: 'Max Gust',
        description:
          'Historical daily maximum wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    max_speed: t.Optional(
      t.Number({
        title: 'Max Speed',
        description:
          'Historical daily maximum wind speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
  },
  { title: 'TimeMachine_PointDailyStatsWindData' },
)

export const TimeMachinePointDailyStatsDataSchema = t.Object(
  {
    precipitation: TimeMachinePointDailyStatsPrecipitationDataSchema,
    temperature: TimeMachinePointDailyStatsTemperatureDataSchema,
    wind: TimeMachinePointDailyStatsWindDataSchema,
  },
  { title: 'TimeMachine_PointDailyStatsData' },
)

export const TimeMachineTimeMachineCloudCoverDataSchema = t.Object(
  {
    high: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'High',
        description: 'Percentage of sky covered by high clouds.\nUnit: %',
      }),
    ),
    low: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Low',
        description: 'Percentage of sky covered by low clouds.\nUnit: %',
      }),
    ),
    middle: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Middle',
        description: 'Percentage of sky covered by middle clouds.\nUnit: %',
      }),
    ),
    total: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Total',
        description: 'Percentage of sky covered by clouds.\nUnit: %',
      }),
    ),
  },
  { title: 'TimeMachine_TimeMachineCloudCoverData' },
)

export const TimeMachineTimeMachinePrecipitationDataSchema = t.Object(
  {
    total: t.Optional(
      t.Number({
        title: 'Total',
        description:
          'Total precipitation amount accumulated since last hour.\nUnits: metric = mm/h, us = inches per hour, uk = mm/h, ca = mm/h',
      }),
    ),
    type: t.Optional(
      t.File({
        title: 'Type',
        description:
          'Precipitation type, may be one of:\n\n* `none`, it there is no precipitation\n* `rain`\n* `snow`\n* `rain_snow`\n* `ice pellets`\n* `frozen rain`\n\nUnit: precipitation type',
      }),
    ),
  },
  { title: 'TimeMachine_TimeMachinePrecipitationData' },
)

export const TimeMachineTimeMachineWindDataSchema = t.Object(
  {
    angle: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Angle',
        description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: deg',
      }),
    ),
    dir: t.Optional(
      t.File({
        title: 'Dir',
        description: 'Wind direction in `N`, `NNE`, `NE`, ..., `NNW` format.\nUnit: 16dir',
      }),
    ),
    gusts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Gusts',
        description: 'Wind gust speed.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
    speed: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Speed',
        description:
          'Wind speed 10 metres above the ground.\nUnits: metric = m/s, us = mph, uk = mph, ca = km/h',
      }),
    ),
  },
  { title: 'TimeMachine_TimeMachineWindData' },
)

export const TimeMachineTimeMachineHourlyDataSchema = t.Object(
  {
    cape: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Cape',
        description: 'Convective available potential energy.\nUnit: J/kg',
      }),
    ),
    cloud_cover: TimeMachineTimeMachineCloudCoverDataSchema,
    date: t.Optional(
      t.Date({
        example: '2022-03-30T18:00:00',
        title: 'Date',
        description: 'Datetime in YYYY-MM-DDTHH:MM:SS format.',
      }),
    ),
    dew_point: t.Optional(
      t.Number({
        title: 'Dew Point',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    evaporation: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Evaporation',
        description: 'Evaporation of liquid water into water vapor.\nUnit: mm/h',
      }),
    ),
    feels_like: t.Optional(
      t.Number({
        title: 'Feels Like',
        description: 'Feels like temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    humidity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Humidity',
        description: 'Relative humidity.\nUnit: \\%',
      }),
    ),
    icon: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Icon',
        description:
          'Numeric identifier of the weather icon. The following values can appear:\n\n* 1 - Not available\n* 2 - Sunny\n* 3 - Mostly sunny\n* 4 - Partly sunny\n* 5 - Mostly cloudy\n* 6 - Cloudy\n* 7 - Overcast\n* 8 - Overcast with low clouds\n* 9 - Fog\n* 10 - Light rain\n* 11 - Rain\n* 12 - Possible rain\n* 13 - Rain shower\n* 14 - Thunderstorm\n* 15 - Local thunderstorms\n* 16 - Light snow\n* 17 - Snow\n* 18 - Possible snow\n* 19 - Snow shower\n* 20 - Rain and snow\n* 21 - Possible rain and snow\n* 22 - Rain and snow\n* 23 - Freezing rain\n* 24 - Possible freezing rain\n* 25 - Hail\n* 26 - Clear (night)\n* 27 - Mostly clear (night)\n* 28 - Partly clear (night)\n* 29 - Mostly cloudy (night)\n* 30 - Cloudy (night)\n* 31 - Overcast with low clouds (night)\n* 32 - Rain shower (night)\n* 33 - Local thunderstorms (night)\n* 34 - Snow shower (night)\n* 35 - Rain and snow (night)\n* 36 - Possible freezing rain (night)\n\nUnit: N/A',
      }),
    ),
    irradiance: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Irradiance',
        description: 'Global downward short-wave radiation flux.\nUnit: W/m2',
      }),
    ),
    ozone: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Ozone',
        description: 'Total column of ozone.\nUnit: Dobson',
      }),
    ),
    precipitation: TimeMachineTimeMachinePrecipitationDataSchema,
    pressure: t.Optional(
      t.Number({
        title: 'Pressure',
        description:
          'Atmospheric pressure at mean sea level.\nUnits: metric = hPa, us = Hg, uk = hPa, ca = kPa',
      }),
    ),
    soil_temperature: t.Optional(
      t.Number({
        title: 'Soil Temperature',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    surface_temperature: t.Optional(
      t.Number({
        title: 'Surface Temperature',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    temperature: t.Optional(
      t.Number({
        title: 'Temperature',
        description: 'Units: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
    weather: t.Optional(
      t.String({
        title: 'Weather',
        description: 'String identifier of the weather icon, e.g. `light_rain`.',
      }),
    ),
    wind: TimeMachineTimeMachineWindDataSchema,
    wind_chill: t.Optional(
      t.Number({
        title: 'Wind Chill',
        description: 'Windchill temperature.\nUnits: metric = °C, us = °F, uk = °C, ca = °C',
      }),
    ),
  },
  { title: 'TimeMachine_TimeMachineHourlyData' },
)

export const TimeMachineTimeMachineSchema = t.Object(
  {
    data: t.Array(TimeMachineTimeMachineHourlyDataSchema, { title: 'Data' }),
    elevation: t.Integer({
      maximum: 9007199254740991,
      title: 'Elevation',
      description:
        "Elevation above sea level in metres (for units 'metric', 'uk', 'ca') or feet (for units 'us')",
    }),
    lat: t.String({
      title: 'Lat',
      description:
        'Latitude of the point, always in the format <float><N/S>, for example ``23.5S``',
    }),
    lon: t.String({
      title: 'Lon',
      description:
        'Longitude of the point, always in the format <float><E/W>, for example ``23.5W``',
    }),
    statistics: TimeMachinePointDailyStatsDataSchema,
    timezone: t.Optional(
      t.String({
        title: 'Timezone',
        description:
          "Name of the timezone in format like 'Europe/London'. Available only when the place is specified through place ID.",
      }),
    ),
    units: t.String({ title: 'Units', description: 'Unit system (metric, uk, ca or us)' }),
  },
  { title: 'TimeMachine_TimeMachine' },
)

export const UnitsSchema = t.UnionEnum(['auto', 'metric', 'us', 'uk', 'ca'], {
  title: 'Units',
  description: 'An enumeration.',
  default: undefined,
})
