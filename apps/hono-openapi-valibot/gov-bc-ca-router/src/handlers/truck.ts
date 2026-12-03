import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const truckHandler = new Hono()
  .get(
    '/truck/directions.:outputFormat',
    describeRoute({
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between given start and end points for a commercial vehicle',
      responses: {
        '200': {
          description:
            'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route',
        },
      },
      summary:
        'Get the directions, path, distance and travel time between a series of geographic points for a commercial vehicle',
      tags: ['directions'],
    }),
    validator(
      'param',
      v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
    ),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/directions.:outputFormat',
    describeRoute({
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between given start and end points',
      responses: {
        '200': {
          description:
            'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route',
        },
      },
      summary:
        'Get the directions, path, distance and travel time between a series of geographic points',
      tags: ['directions'],
    }),
    validator(
      'param',
      v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
    ),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/distance.:outputFormat',
    describeRoute({
      description:
        'Represents the distance and time of the shortest or fastest path between given start and end points.',
      responses: { '200': { description: 'Distance and time of the shortest or fastest route' } },
      summary:
        'Get distance and travel time between two geographic points for a commercial vehicle',
      tags: ['distance'],
    }),
    validator(
      'param',
      v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
    ),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/distance.:outputFormat',
    describeRoute({
      description:
        'Represents the distance and time of the shortest or fastest path between given start and end points.',
      responses: { '200': { description: 'Distance and time of the shortest or fastest route' } },
      summary: 'Get distance and travel time between two geographic points',
      tags: ['distance'],
    }),
    validator(
      'param',
      v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
    ),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/distance/betweenPairs.:outputFormat',
    describeRoute({
      description:
        'Represents the distance and time of the shortest or fastest paths between all pairs of fromPoints and toPoints for a commercial vehicle. The number of fromPoints times the number of toPoints should not exceed 100 or the request will time out.',
      responses: { '200': { description: 'A list of routes and their route distances/times.' } },
      summary:
        'Get distance and travel time between each pair of geographic points for a commercial vehicle',
      tags: ['distance'],
    }),
    validator(
      'param',
      v.object({ outputFormat: v.optional(v.picklist(['json', 'html']), 'json') }),
    ),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/distance/betweenPairs.:outputFormat',
    describeRoute({
      description:
        'Represents the distance and time of the shortest or fastest paths between all pairs of fromPoints and toPoints. The number of fromPoints times the number of toPoints should not exceed 100 or the request will time out.',
      responses: { '200': { description: 'A list of routes and their route distances/times.' } },
      summary: 'Get distance and travel time between each pair of geographic points',
      tags: ['distance'],
    }),
    validator(
      'param',
      v.object({ outputFormat: v.optional(v.picklist(['json', 'html']), 'json') }),
    ),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/optimalDirections.:outputFormat',
    describeRoute({
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between a start point and a series of end points which are reordered to minimize distance/time for a commercial vehicle.',
      responses: {
        '200': {
          description:
            'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time.',
        },
      },
      summary:
        'Get the directions, optimal path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time for a commercial vehicle',
      tags: ['directions'],
    }),
    validator(
      'param',
      v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
    ),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/optimalDirections.:outputFormat',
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
      v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
    ),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/optimalRoute.:outputFormat',
    describeRoute({
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between a start point and a series of end points which are reordered to minimize distance or time for a commercial vehicle.',
      responses: {
        '200': {
          description:
            'Geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time',
        },
      },
      summary:
        'Get the optimal path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time for a commercial vehicle',
      tags: ['route'],
    }),
    validator(
      'param',
      v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
    ),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/optimalRoute.:outputFormat',
    describeRoute({
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between a start point and a series of end points which are reordered to minimize total distance or time.',
      responses: {
        '200': {
          description:
            'Geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time.',
        },
      },
      summary:
        'Get the path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time.',
      tags: ['route'],
    }),
    validator(
      'param',
      v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
    ),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/route.:outputFormat',
    describeRoute({
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between given start and end points for a commercial vehicle.',
      responses: {
        '200': { description: 'Geometry, distance, and time of the shortest or fastest route' },
      },
      summary:
        'Get the path, distance and travel time between a series of geographic points for a commercial vehicle',
      tags: ['route'],
    }),
    validator(
      'param',
      v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
    ),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/route.:outputFormat',
    describeRoute({
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between given start and end points.',
      responses: {
        '200': { description: 'Geometry, distance, and time of the shortest or fastest route' },
      },
      summary: 'Get the path, distance and travel time between a series of geographic points',
      tags: ['route'],
    }),
    validator(
      'param',
      v.object({ outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json') }),
    ),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
