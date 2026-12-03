import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { GHErrorSchema, IsochroneResponseSchema } from '../components'

export const isochroneHandler = new Hono().get(
  '/isochrone',
  describeRoute({
    description:
      "### Example\nYou can get an example response via:\n\n```\ncurl \"https://graphhopper.com/api/1/isochrone?point=51.131108,12.414551&key=[YOUR_KEY]\"\n```\n\nDon't forget to replace the placeholder with your own key.\n\n### Introduction\n![Isochrone screenshot](./img/isochrone-example.png)\n\nAn isochrone of a location is ''a line connecting points at which a vehicle arrives at the same time'', see Wikipedia.\nWith the same API you can also calculate isodistances, just use the parameter distance_limit instead of time_limit`.\n\n### Use Cases\nSome possible areas in which this API may be useful to you:\n\n- real estate analysis\n- realtors\n- vehicle scheduling\n- geomarketing\n- reach of electric vehicles\n- transport planning\n- logistics (distribution and retail network planning)\n\n### API Clients and Examples\nSee the [clients](#section/API-Clients) section in the main documentation, and [live examples](https://graphhopper.com/api/1/examples/#isochrone).\n",
    operationId: 'getIsochrone',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IsochroneResponseSchema)),
          },
        },
        description: 'Isochrone Result',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(GHErrorSchema)) },
        },
        description: 'Unexpected Error',
      },
    },
    summary: 'Isochrone Endpoint',
    tags: ['Isochrone API'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        point: Schema.String,
        time_limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(600))),
        distance_limit: Schema.optionalKey(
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
            .check(Schema.isInt32()),
        ),
        vehicle: Schema.Literals([
          'car',
          'bike',
          'foot',
          'hike',
          'mtb',
          'racingbike',
          'scooter',
          'truck',
          'small_truck',
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('car'))),
        buckets: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        reverse_flow: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        weighting: Schema.Literals(['fastest', 'shortest']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('fastest')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
