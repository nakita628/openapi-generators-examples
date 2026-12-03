import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getDirectionsOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const postDirectionsOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const getDistanceOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const postDistanceOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const getDistanceBetweenPairsOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'html']), 'json') }),
  query: v.object({
    fromPoints: v.string(),
    toPoints: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
    maxPairs: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const postDistanceBetweenPairsOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'html']), 'json') }),
  query: v.object({
    fromPoints: v.string(),
    toPoints: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
    maxPairs: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const getOptimalDirectionsOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const postOptimalDirectionsOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const getOptimalRouteOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const postOptimalRouteOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const getRouteOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const postRouteOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const getTruckDirectionsOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    truckRouteMultiplier: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '9',
      ),
      v.metadata({ default: 9 }),
    ),
    partition: v.optional(v.string(), ''),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const postTruckDirectionsOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    truckRouteMultiplier: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '9',
      ),
      v.metadata({ default: 9 }),
    ),
    partition: v.optional(v.string(), ''),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const getTruckDistanceOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    truckRouteMultiplier: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '9',
      ),
      v.metadata({ default: 9 }),
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const postTruckDistanceOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const getTruckDistanceBetweenPairsOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'html']), 'json') }),
  query: v.object({
    fromPoints: v.string(),
    toPoints: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
    maxPairs: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const postTruckDistanceBetweenPairsOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'html']), 'json') }),
  query: v.object({
    fromPoints: v.string(),
    toPoints: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
    maxPairs: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const getTruckOptimalDirectionsOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    truckRouteMultiplier: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '9',
      ),
      v.metadata({ default: 9 }),
    ),
    partition: v.optional(v.string(), ''),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const postTruckOptimalDirectionsOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    truckRouteMultiplier: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '9',
      ),
      v.metadata({ default: 9 }),
    ),
    partition: v.optional(v.string(), ''),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const getTruckOptimalRouteOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    truckRouteMultiplier: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '9',
      ),
      v.metadata({ default: 9 }),
    ),
    partition: v.optional(v.string(), ''),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const postTruckOptimalRouteOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    truckRouteMultiplier: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '9',
      ),
      v.metadata({ default: 9 }),
    ),
    partition: v.optional(v.string(), ''),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const getTruckRouteOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    truckRouteMultiplier: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '9',
      ),
      v.metadata({ default: 9 }),
    ),
    partition: v.optional(v.string(), ''),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})

export const postTruckRouteOutputFormatHandler = defineHandler({
  param: v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
  query: v.object({
    points: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    criteria: v.optional(v.picklist(['shortest', 'fastest']), 'shortest'),
    distanceUnit: v.optional(v.picklist(['km', 'mi']), 'km'),
    roundTrip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    departure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    correctSide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    truckRouteMultiplier: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '9',
      ),
      v.metadata({ default: 9 }),
    ),
    partition: v.optional(v.string(), ''),
    disable: v.optional(v.string(), 'sc,tf,ev,td'),
    routeDescription: v.optional(v.string(), 'Routing results'),
  }),
})
