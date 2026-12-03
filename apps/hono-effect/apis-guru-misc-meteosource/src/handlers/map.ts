import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const mapHandler = new Hono().get(
  '/map',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        tile_x: Schema.optionalKey(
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
            .check(Schema.isInt())
            .annotate({ description: 'The X coordinate of Google Maps tile' }),
        ),
        tile_y: Schema.optionalKey(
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
            .check(Schema.isInt())
            .annotate({ description: 'The Y coordinate of Google Maps tile' }),
        ),
        tile_zoom: Schema.optionalKey(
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
            .check(Schema.isInt())
            .annotate({ description: 'The zoom level of Google Maps tile' }),
        ),
        min_lat: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Minimal latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.2\n',
          }),
        ),
        min_lon: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Minimal longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.2\n',
          }),
        ),
        max_lat: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Maximal latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.2.\n',
          }),
        ),
        max_lon: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Maximal longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.2\n',
          }),
        ),
        variable: Schema.String.annotate({
          description:
            'Name of the variable for your map. Available values are:\n\n* `temperature`: Temperature 2 metres above ground\n* `feels_like_temperature`: Feels like temperature\n* `clouds`: Percentage of sky covered by clouds\n* `precipitation`: Total precipitation amount accumulated since last hour\n* `wind_speed`: Wind speed 10 metres above the ground\n* `wind_gust`: Wind gust speed\n* `pressure`: Atmospheric pressure at mean sea level\n* `humidity`: Relative humidity\n* `wave_height`: Wave height\n* `wave_period`: Wave period\n* `sea_temperature`: Sea temperature (available only for +-24 hours)\n* `air_quality`: Air quality index\n* `ozone_surface`: Ozone at surface level\n* `ozone_total`: Total column ozone\n* `no2`: Nitrogen dioxide at surface level\n* `pm2.5`: Particulate matter d < 2.5 µm (PM2.5)\n',
        }),
        datetime: Schema.String.annotate({
          description:
            'There are two ways to specify date and time for your map:\n\n1. Datetime in `YYYY-MM-DDTHH:MM` format and `UTC` timezone, e.g. `2021-08-24T12:00`\n2. Offset from current time in `[+-]<minutes|hours|days>` format, e.g. `+10minutes`, `-2hours` or `+1days`\n',
        }),
        key: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
