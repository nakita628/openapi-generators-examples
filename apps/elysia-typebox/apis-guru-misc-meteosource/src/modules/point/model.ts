import { t, type UnwrapSchema } from 'elysia'

export const PointModel = {
  point_point_getQuery: t.Object({
    place_id: t.Optional(
      t.String({
        title: 'Place Id',
        description:
          'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
      }),
    ),
    lat: t.Optional(
      t.String({
        title: 'Lat',
        description: 'Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4',
      }),
    ),
    lon: t.Optional(
      t.String({
        title: 'Lon',
        description: 'Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4',
      }),
    ),
    sections: t.Optional(
      t.String({
        title: 'Sections',
        description:
          'Sections to be included in the response. You can specify more section by separating the values with a comma. The available values are:\n\n* ``current``: Current weather situation\n* ``daily``: Forecasts for each whole day, without the daily parts\n* ``daily-parts``: Forecasts for each whole day, morning, afternoon and evening\n    * Important: forecast for the morning, afternoon and evening is available only for the first\n      7 days in the forecast\n* ``hourly``: Forecasts with hourly resolution\n* ``minutely``: Precipitation forecast with 1 minute resolution\n* ``alerts``: The weather alerts\n* ``all``: All sections\n',
        default: 'current,hourly',
      }),
    ),
    timezone: t.Optional(
      t.String({
        title: 'Timezone',
        description:
          'Timezone to be used for the date fields. If not specified, local timezone of the forecast location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
      }),
    ),
    language: t.Optional(
      t.UnionEnum(['cs', 'en', 'de', 'es', 'fr', 'pl', 'pt'], {
        title: 'Language',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    units: t.Optional(
      t.UnionEnum(['auto', 'metric', 'us', 'uk', 'ca'], {
        title: 'Units',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    key: t.Optional(
      t.String({
        title: 'Key',
        description:
          'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
      }),
    ),
  }),
} as const

export type PointModel = { [k in keyof typeof PointModel]: UnwrapSchema<(typeof PointModel)[k]> }
