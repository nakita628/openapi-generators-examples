import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    validator('param', z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') })),
    validator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
        distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
        roundTrip: z.stringbool().default(false).exactOptional(),
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
    validator('param', z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') })),
    validator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
        distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
        roundTrip: z.stringbool().default(false).exactOptional(),
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
    validator('param', z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') })),
    validator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
        distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
        roundTrip: z.stringbool().default(false).exactOptional(),
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
    validator('param', z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') })),
    validator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
        distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
        roundTrip: z.stringbool().default(false).exactOptional(),
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
    validator('param', z.object({ outputFormat: z.enum(['json', 'html']).default('json') })),
    validator(
      'query',
      z.object({
        fromPoints: z.string(),
        toPoints: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
        distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
        maxPairs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator('param', z.object({ outputFormat: z.enum(['json', 'html']).default('json') })),
    validator(
      'query',
      z.object({
        fromPoints: z.string(),
        toPoints: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
        distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
        maxPairs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator('param', z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') })),
    validator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
        distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
        roundTrip: z.stringbool().default(false).exactOptional(),
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
    validator('param', z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') })),
    validator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
        distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
        roundTrip: z.stringbool().default(false).exactOptional(),
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
    validator('param', z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') })),
    validator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
        distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
        roundTrip: z.stringbool().default(false).exactOptional(),
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
    validator('param', z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') })),
    validator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
        distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
        roundTrip: z.stringbool().default(false).exactOptional(),
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
    validator('param', z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') })),
    validator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
        distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
        roundTrip: z.stringbool().default(false).exactOptional(),
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
    validator('param', z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') })),
    validator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
        distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
        roundTrip: z.stringbool().default(false).exactOptional(),
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
