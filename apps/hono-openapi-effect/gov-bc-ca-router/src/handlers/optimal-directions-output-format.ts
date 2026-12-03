import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const optimalDirectionsOutputFormatHandler = new Hono()
  .get(
    '/optimalDirections.:outputFormat',
    describeRoute({
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between a start point and a series of end points which are reordered to minimize distance/time',
      responses: {
        '200': {
          description:
            'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time.',
        },
      },
      summary:
        'Get the directions, optimal path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time.',
      tags: ['directions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          points: Schema.String,
          outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(
              Schema.decodeTo(
                Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
          criteria: Schema.Literals(['shortest', 'fastest']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('shortest')),
          ),
          distanceUnit: Schema.Literals(['km', 'mi']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('km')),
          ),
          roundTrip: Schema.String.check(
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
          departure: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          correctSide: Schema.String.check(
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
          disable: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td')),
          ),
          routeDescription: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/optimalDirections.:outputFormat',
    describeRoute({
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between a start point and one or more end points which are reordered to minimize distance or time.',
      responses: {
        '200': {
          description:
            'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time.',
        },
      },
      summary:
        'Get the directions, optimal path, distance and travel time between a start point and one or more end points which are reordered to minimize total distance or time.',
      tags: ['directions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          points: Schema.String,
          outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(
              Schema.decodeTo(
                Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
          criteria: Schema.Literals(['shortest', 'fastest']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('shortest')),
          ),
          distanceUnit: Schema.Literals(['km', 'mi']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('km')),
          ),
          roundTrip: Schema.String.check(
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
          departure: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          correctSide: Schema.String.check(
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
          disable: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td')),
          ),
          routeDescription: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
