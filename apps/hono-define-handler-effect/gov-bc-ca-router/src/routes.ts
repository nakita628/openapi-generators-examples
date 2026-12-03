import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getDirectionsOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const postDirectionsOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const getDistanceOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const postDistanceOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const getDistanceBetweenPairsOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromPoints: Schema.String,
      toPoints: Schema.String,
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      criteria: Schema.Literals(['shortest', 'fastest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('shortest')),
      ),
      distanceUnit: Schema.Literals(['km', 'mi']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('km')),
      ),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
      maxPairs: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const postDistanceBetweenPairsOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromPoints: Schema.String,
      toPoints: Schema.String,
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      criteria: Schema.Literals(['shortest', 'fastest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('shortest')),
      ),
      distanceUnit: Schema.Literals(['km', 'mi']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('km')),
      ),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
      maxPairs: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getOptimalDirectionsOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const postOptimalDirectionsOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const getOptimalRouteOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const postOptimalRouteOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const getRouteOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const postRouteOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const getTruckDirectionsOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      truckRouteMultiplier: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
      partition: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const postTruckDirectionsOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      truckRouteMultiplier: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
      partition: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const getTruckDistanceOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      truckRouteMultiplier: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const postTruckDistanceOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const getTruckDistanceBetweenPairsOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromPoints: Schema.String,
      toPoints: Schema.String,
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      criteria: Schema.Literals(['shortest', 'fastest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('shortest')),
      ),
      distanceUnit: Schema.Literals(['km', 'mi']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('km')),
      ),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
      maxPairs: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const postTruckDistanceBetweenPairsOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromPoints: Schema.String,
      toPoints: Schema.String,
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      criteria: Schema.Literals(['shortest', 'fastest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('shortest')),
      ),
      distanceUnit: Schema.Literals(['km', 'mi']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('km')),
      ),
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
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
      maxPairs: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getTruckOptimalDirectionsOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      truckRouteMultiplier: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
      partition: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const postTruckOptimalDirectionsOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      truckRouteMultiplier: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
      partition: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const getTruckOptimalRouteOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      truckRouteMultiplier: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
      partition: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const postTruckOptimalRouteOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      truckRouteMultiplier: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
      partition: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const getTruckRouteOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      truckRouteMultiplier: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
      partition: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})

export const postTruckRouteOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'kml', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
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
      truckRouteMultiplier: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
      partition: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      disable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sc,tf,ev,td'))),
      routeDescription: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Routing results')),
      ),
    }),
  ),
})
