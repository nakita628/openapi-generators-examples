import { t, type UnwrapSchema } from 'elysia'

export const MapModel = {
  map_map_getQuery: t.Object({
    tile_x: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Tile X',
        description: 'The X coordinate of Google Maps tile',
      }),
    ),
    tile_y: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Tile Y',
        description: 'The Y coordinate of Google Maps tile',
      }),
    ),
    tile_zoom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Tile Zoom',
        description: 'The zoom level of Google Maps tile',
      }),
    ),
    min_lat: t.Optional(
      t.String({
        title: 'Min Lat',
        description: 'Minimal latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.2\n',
      }),
    ),
    min_lon: t.Optional(
      t.String({
        title: 'Min Lon',
        description: 'Minimal longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.2\n',
      }),
    ),
    max_lat: t.Optional(
      t.String({
        title: 'Max Lat',
        description: 'Maximal latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.2.\n',
      }),
    ),
    max_lon: t.Optional(
      t.String({
        title: 'Max Lon',
        description: 'Maximal longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.2\n',
      }),
    ),
    variable: t.String({
      title: 'Variable',
      description:
        'Name of the variable for your map. Available values are:\n\n* `temperature`: Temperature 2 metres above ground\n* `feels_like_temperature`: Feels like temperature\n* `clouds`: Percentage of sky covered by clouds\n* `precipitation`: Total precipitation amount accumulated since last hour\n* `wind_speed`: Wind speed 10 metres above the ground\n* `wind_gust`: Wind gust speed\n* `pressure`: Atmospheric pressure at mean sea level\n* `humidity`: Relative humidity\n* `wave_height`: Wave height\n* `wave_period`: Wave period\n* `sea_temperature`: Sea temperature (available only for +-24 hours)\n* `air_quality`: Air quality index\n* `ozone_surface`: Ozone at surface level\n* `ozone_total`: Total column ozone\n* `no2`: Nitrogen dioxide at surface level\n* `pm2.5`: Particulate matter d < 2.5 µm (PM2.5)\n',
    }),
    datetime: t.String({
      title: 'Datetime',
      description:
        'There are two ways to specify date and time for your map:\n\n1. Datetime in `YYYY-MM-DDTHH:MM` format and `UTC` timezone, e.g. `2021-08-24T12:00`\n2. Offset from current time in `[+-]<minutes|hours|days>` format, e.g. `+10minutes`, `-2hours` or `+1days`\n',
    }),
    key: t.Optional(
      t.String({
        title: 'Key',
        description:
          'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
      }),
    ),
  }),
} as const

export type MapModel = { [k in keyof typeof MapModel]: UnwrapSchema<(typeof MapModel)[k]> }
