import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const bng2latlongHandler = new Hono().get(
  '/bng2latlong/:easting/:northing',
  describeRoute({
    description:
      'Takes an OSGB36 easting and northing (British National Grid) and returns the geographically equivalent WGS84 latitude and longitude.\n#### A successful request returns the following fields:\n* status - this will be `ok`\n* easting - the easting provided in the request\n* northing - the northing provided in the request\n* latitude - the latitude of the converted coordinates\n* longitude - the longitude of the converted coordinates\n#### An unsuccessful request returns the following fields:\n* status - this will be `error`\n* error - an error message\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  easting: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [326897] }),
                  ),
                  error: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'Both <easting> and <northing> must be provided, must be positive integers, and must be within range.',
                      ],
                    }),
                  ),
                  latitude: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [55.95271] }),
                  ),
                  longitude: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [-3.17227] }),
                  ),
                  northing: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [673919] }),
                  ),
                  status: Schema.optionalKey(Schema.Literals(['ok', 'error'])),
                }),
              ),
            ),
          },
        },
        description:
          'A JSON object containing the original easting and northing, and the converted latitude and longitude.',
      },
    },
    summary: 'Returns latitude and longitude for the given easting and northing.',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        easting: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        northing: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
